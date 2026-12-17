/* ============================================================================
 * L2-services/supply.js —— 事件供给策略（第二步：自 generate.js 抽出）
 * ----------------------------------------------------------------------------
 * 只做「选谁」，不碰文本：每月从池里挑哪些事务上台面、不够时找谁补位。
 *   · 出池资格：pushableOne —— 角色位、阶段闸门、条线匹配
 *   · 进池：refill —— 按一年名义供给（TARGET=96）滚动补池，指纹查重
 *   · 出池：pickFromPool —— 资格管道（S.eligible，档位 0/1/2）+ 来源配额
 *           4:1:1:2（账本与上限在 pool.js：P.SRC_QUOTA / srcCap）
 *           + 同族月内去重 + 搁置恶化加权
 *   · 兜底：fillShortfall —— 名额兜底 → 现生成补位 → 最后防线
 *           （池内同族三档递降 → 现生成同族两档），保每月 8 件
 * 资格管道（第三步重构）：「一条卡能否上台面」的判定只在 RULES 声明一次，
 *   档位只是规则子集——0 严格（原 cands(true)）、1 放宽（原 cands(false)）、
 *   2 兜底（原最后防线/fillShortfall 分桶口径）。谓词不消耗随机数、不改状态，
 *   抽取器的 rng 调用序不受影响；记账动作（来源账本、候选移除）留在抽取器。
 *   调试：S.eligibleWhy(s,it,tier) 返回拦下该卡的规则 id（null=放行）。
 * 常量 SLOTS / TARGET / THETA / MAX_PER_TPL / FP_COOL 在此定义，
 * generate.js 以 G.* 别名引用；模板冷却 COOL 与场景冷却 SCENE_COOL 在 pool.js。
 * generate.js 加载完成时调用 S.bind 注入共享工具（模板查找、指纹、月条目构造）。
 * 本模块不产生、不修改任何文案；caseFacts 只读（shownCase 查重）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var S = {};

  /* ---- 供给硬目标与冷却常量（自 generate.js 迁入）---- */
  S.SLOTS = 8;          // 一月八件事（八选四）
  S.MAX_PER_TPL = 2;    // 同模板在池内最多 2 个实例（用户 m03324）
  /* 具体事件（fp）跨月冷却：同一模板换槽位可以再演（模板≠具体事件，
   * 用户 m18422），但同一个具体事件（六槽位指纹全同）不许短期内重现——
   * 这正是「一模一样的重复感」的根。3 个月与模板冷却解耦，薄条线降模板
   * 冷却也破不了这条底线。 */
  S.FP_COOL = 3;
  S.THETA = 12;         // 可推送下限（3.5.5：P×2）
  /* 补足目标（用户 2026-11-14 事件更新机制）：一年名义供给 = 每月 8 张 × 12 月 = 96。
   * 开局选定职位后生成 1 年实例（E.newRun / entry.resyncLine 走 G.ensureYear(s,true)）；
   * 此后每月滚动补足——调动计算结果「不变」则继续生成；结果「变化」（职位/地区/级别
   * 变了）则由 offers.apply / 培训转岗 / 轮岗·平调兜底调 G.ensureYear(s,true) 清空
   * 事件池、按新职位/地区/级别重建。实际池量受 MAX_PER_TPL 与可推模板数封顶，
   * 薄条线由现生成/名额兜底保每月 8 件。 */
  S.TARGET = 96;

  /* generate.js 注入的共享工具：tplById 模板查找、list 模板清单、monthItem 月条目
   * 构造、newSlotVals 槽位取值、fpParts 指纹原文、markNoSlot 无槽位登记、
   * isFollowTpl follow 模板判定。函数体在 bind 内逐字接管，rng 流与调用序不变。 */
  S.bind = function (deps) {
    var tplById = deps.tplById, list = deps.list, monthItem = deps.monthItem,
        newSlotVals = deps.newSlotVals, fpParts = deps.fpParts,
        markNoSlot = deps.markNoSlot, isFollowTpl = deps.isFollowTpl;

    /* ===== 以下函数自 generate.js 逐字迁入（仅 G.常量 → S.常量）===== */

  function shownCase(s,it) {
    if(!it.caseFacts)return false;
    var key=ST.content.scenarioFill.core({id:it.tplId})+'|'+ST.content.scenarioFill.key(it.caseFacts);
    var at=s.caseFactShown && s.caseFactShown[key];
    return at != null && ST.svc.pool.monthIndex(s)-at<60;
  }
  /* 题材族键（2026-12-11 用户反馈「重复的概率有点高」）：factFill 模板同一题材
   * 的六个状态共用一条事实句，标题只差状态短语——同月并排两三张，观感就是
   * 「同一件事换个说法」。月内去重按族取键（gov.F4.2.0~5 → gov.F4.2）；
   * 跨月冷却（sceneInCool）仍按标题场景，避免薄条线被族级冷却抽干。 */
  function familyKey(t) {
    if (!t) return null;
    if (t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
    return (ST.svc.pool && ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t)) || t.id;
  }

  /* 通用部门事务线（dept / gov）＝会务、行文、归档、报销、督查这类
   * 「哪个部门都说得通」的事，不是本部门业务。
   * 用户 m10955③：县市场监管局财务股开局 6 张卡里 5 张是通用事务，
   * 专业事务（食品抽检、无证加工、执法报表）只有 3 张反复轮，
   * 观感就是「全是通用事务，跟我这个部门没关系」。故对通用事务封顶。 */
  function isGenTpl(s, tplId) {
    var t = tplById(tplId);
    if (!t) return true;
    var l = t.line || 'gov';
    return l === 'dept' || l === 'gov';
  }
  /* 每月 n 件里通用事务最多几件（本部门专业事务占多数） */
  function genCap(n) {
    return Math.max(1, Math.min(2, Math.floor(n * 0.4)));
  }

  /* 池里这条事务「当前能不能推」：角色位、阶段闸门、条线都要匹配
   * id：调用方在循环入口算好的 describe(s) 结果（性能，见 instantiate.roleOf 注） */
  function pushableOne(s, it, id) {
    var t = tplById(it.tplId);
    if (!t) return false;
    if (it.person) return ST.svc.inst.authorized(s, t, 'personal', id);
    if (!ST.svc.inst.authorized(s, t, it.person ? 'personal' : 'daily', id)) return false;
    /* 注意：事务已在池里，就不再受「模板玩过次数」限制——
     * maxPlays 管的是「要不要再生成一条新事务」，不是「已在池里的能不能推」。 */
    var gate = ST.svc.inst.gateOf(s.lv || 0);
    /* 主题族：按「等级 × 系统口」取生效变体，闸门用该变体自己的 phase。
     * 顶层 phase 只是注册时的代表值，不能拿来粗筛（各变体相位不同）。 */
    if (t.variants) {
      var vv = ST.svc.inst.variantOf(t, s, id);
      if (!vv) return false;
      if (gate.indexOf((typeof vv.phase === 'number') ? vv.phase : t.phase) < 0) return false;
    } else {
      /* 角色开放（2026-11-16）：native/derived 都可推，matrix=no 仍排除 */
      if (!ST.svc.inst.roleAllows(s, t, id)) return false;
      if (gate.indexOf(t.phase) < 0) return false;
    }
    if ((t.line || 'gov') !== ST.svc.inst.lineOf(s, id)) {
      /* 跨条线的只在无本线可选时才推（与 pickable 的兜底口径一致） */
      if (ST.svc.inst.pickable(s, [t], id).length === 0) return false;
    }
    return true;
  }

  function pushable(s, id) {
    var p = s.pool || [];
    var n = 0;
    for (var i = 0; i < p.length; i++) if (!p[i].inMonth && !shownCase(s,p[i]) && pushableOne(s, p[i], id)) n++;
    return n;
  }

  /* ===== 资格管道（第三步重构）：规则只在此声明一次，档位决定启用哪些 =====
   * 档位口径与迁移前逐字对齐：
   *   0 严格 —— 原 cands(true)：全部规则；
   *   1 放宽 —— 原 cands(false)：去掉模板冷却，保留 wasLast/场景冷却/指纹冷却；
   *   2 兜底 —— 原最后防线与 fillShortfall 分桶：只留 wasLast 硬底线。
   * 谓词顺序即判定顺序（先廉价后昂贵），全部为纯判断：不消耗随机数、不改状态。
   * ctx.COOLN 由调用方（pickFromPool）计算一次传入，避免逐卡重算 coolOf。 */
  var RULES = [
    { id: 'inMonth',   tiers: [0, 1, 2], test: function (s, it) { return !it.inMonth; } },
    { id: 'cooling',   tiers: [0, 1],    test: function (s, it) { return !(it.cool > 0); } },
    { id: 'shownCase', tiers: [0, 1, 2], test: function (s, it) { return !shownCase(s, it); } },
    { id: 'esc',       tiers: [0, 1, 2], test: function (s, it) { return !it.esc; } },
    { id: 'pushable',  tiers: [0, 1, 2], test: function (s, it, ctx, id) { return pushableOne(s, it, id); } },
    { id: 'projState', tiers: [0, 1, 2], test: function (s, it) {
      /* 项目状态闸门（第五步第二层）：声明 projState 的模板只在当前部门
       * 存在匹配状态的项目时放行——分支事件是项目「长」出来的，不是抽出来的。
       * 全档位生效：兜底档也不许无状态硬推。 */
      var t = tplById(it.tplId);
      if (!t || !t.projState) return true;
      var PJ = ST.svc.project;
      return !!(PJ && PJ.stateFor(s, t.projState, t.projFamily));
    } },
    { id: 'wasLast',   tiers: [0, 1, 2], test: function (s, it) {
      var PL = ST.svc.pool;
      return !(PL && PL.wasLast && PL.wasLast(s, it.tplId));
    } },
    { id: 'tplCool',   tiers: [0],       test: function (s, it, ctx) {
      var PL = ST.svc.pool;
      return !(PL && PL.inCool && PL.inCool(s, it.tplId, ctx ? ctx.COOLN : coolOf(s)));
    } },
    { id: 'sceneCool', tiers: [0, 1],    test: function (s, it, ctx) {
      var PL = ST.svc.pool, t = tplById(it.tplId);
      if (!(PL && PL.sceneInCool)) return true;
      return !PL.sceneInCool(s, t, (isFollowTpl && isFollowTpl(t)) ? 'follow' : (ctx ? ctx.COOLN : coolOf(s)));
    } },
    { id: 'fpCool',    tiers: [0, 1],    test: function (s, it) {
      var PL = ST.svc.pool;
      if (!(PL && PL.fpInCool && it.fp)) return true;
      var fpt = tplById(it.tplId);
      var fpc = (fpt && fpt.variants && Object.keys(fpt.variants).length) ? 2 : S.FP_COOL;
      return !PL.fpInCool(s, it.fp, fpc);
    } }
  ];

  /* 一条池内实例在某档位下能否上台面（true=放行）。
   * 调试用 eligibleWhy 返回拦下它的规则 id，null=放行——
   * 「这张卡这个月为什么没上」直接看答案，不再靠读代码倒推。 */
  function eligibleWhy(s, it, tier, ctx, id) {
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      if (r.tiers.indexOf(tier) < 0) continue;
      if (!r.test(s, it, ctx, id)) return r.id;
    }
    return null;
  }
  function eligible(s, it, tier, ctx, id) { return eligibleWhy(s, it, tier, ctx, id) == null; }

  /* ===== 月度形势（第四步：来源配额主题化）=====
   * 目标：破掉「每月固定 4:1:1:2」的配方感——波动挂在游戏世界的日历结构上，
   * 配额变化带叙事外壳（玩家看到的是「这个月上面盯得紧」，不是系统抽风）。
   *   · 主题按月由独立 rng 子流（'month-theme'）决定，不扰动主抽取流；
   *     清单定稿后随 monthEvents.themeId 落盘并按月冻结（themeOf 优先读
   *     落盘值）——月末的民生冷落计数更新不会反改本月主题，月中补池、
   *     断言期与生成期读到的配额恒一致。
   *   · 12 月固定「年底收官」；其余月份按权重抽，常规月占大头。
   *   · 行为回响：玩家连续整月没办民生类事务（peopleNeglect 累积，
   *     由 noteMonthSources 在每月清单定稿后更新），「民生集中」权重上升——
   *     玩家怎么玩，世界有回应。
   *   · 配额数值在此（quota），玩家可见文案在 L5-content/corpus.monthThemes——
   *     策略与文案分层，沿用第三步的架构约定。
   * 总开关 S.THEMES_ON：关掉时 themeOf 返回 null，srcCap 回落常量配额，
   * 行为与 4:1:1:2 定稿版逐字一致（迁移验收口径）。 */
  S.THEMES_ON = true;
  S.THEMES = {
    normal:      { weight: 6, quota: { own: 4, cross: 1, bureau: 1, people: 2 } },
    bureauPush:  { weight: 2, quota: { own: 3, cross: 1, bureau: 3, people: 1 } },
    peopleFocus: { weight: 2, quota: { own: 3, cross: 1, bureau: 0, people: 4 } },
    yearEnd:     { weight: 0, quota: { own: 5, cross: 1, bureau: 1, people: 1 } }
  };
  S.themeOf = function (s) {
    if (!S.THEMES_ON || !s || !s.date) return null;
    var id;
    /* 主题按月冻结：当月清单已定稿（s.monthEvents 与当前日期同月）时，
     * 以落盘的 themeId 为权威——monthly 末尾的民生冷落计数更新不得反改
     * 本月主题，否则月中补池/断言期读到的配额与生成期不一致（实测
     * bureauPush 月生成 3 张上级卡后 neglect 归零、主题翻成 normal，
     * 配额校验误报超限）。旧存档没有 themeId 字段时按原纯函数重算。 */
    var me = s.monthEvents;
    if (me && me.y === s.date.y && me.m === s.date.m && me.themeId && S.THEMES[me.themeId]) {
      id = me.themeId;
    } else if (s.date.m === 12) {
      id = 'yearEnd';
    } else {
      var neglect = Math.min(6, s.peopleNeglect || 0);
      var entries = [
        ['normal', S.THEMES.normal.weight],
        ['bureauPush', S.THEMES.bureauPush.weight],
        ['peopleFocus', S.THEMES.peopleFocus.weight + neglect]
      ];
      var total = 0;
      entries.forEach(function (e) { total += e[1]; });
      var key = 'month-theme|' + (s.seed || 1) + '|' + s.date.y + '|' + s.date.m;
      var x = ST.svc.rng.at(ST.svc.rng.hash(key), 'month-theme').next() * total;
      id = entries[entries.length - 1][0];
      for (var i = 0; i < entries.length; i++) {
        x -= entries[i][1];
        if (x <= 0) { id = entries[i][0]; break; }
      }
    }
    var copy = (ST.content && ST.content.corpus && ST.content.corpus.monthThemes) ||
               {};
    var cp = copy[id] || {};
    return { id: id, label: cp.label || id, note: cp.note || '', quota: S.THEMES[id].quota };
  };
  /* 每月清单定稿后调用：数一数本月民生卡，更新冷落计数（供下月主题权重用）。 */
  S.noteMonthSources = function (s, items) {
    if (!S.THEMES_ON || !s) return;
    var PL = ST.svc.pool;
    var people = 0;
    (items || []).forEach(function (x) {
      if (!x || x.incident || !x.tplId || x.chain) return;
      if (PL && PL.sourceOf && PL.sourceOf(s, tplById(x.tplId)) === 'people') people++;
    });
    s.peopleNeglect = people > 0 ? 0 : Math.min(6, (s.peopleNeglect || 0) + 1);
  };

  /* 按需补足：低于 θ 就补到 TARGET，只在可推模板里抽（3.5.5 ④无变化续生成）
   * id：调用方可传循环入口算好的 describe(s)（性能）；未传则入口自算一次。 */
  function refill(s, id) {
    id = id || (ST.svc.office && ST.svc.office.describe(s));
    s.pool = s.pool || [];
    /* 历史池里若有突发事件模板的实例（旧存档），一次性清掉：
     * 它们只能走 G.dueIncident 通道，留在池里永远推不出来 */
    s.pool = s.pool.filter(function (it) {
      var t = tplById(it.tplId);
      return t && t.source !== 'incident';
    });
    /* 卫生清理（性能）：旧职级/旧角色位的事务永远推不出来（pushableOne 判死），
     * 按 3.5.12 它们既不会被端上台面、也不会因搁置而变好，只会让池子无限膨胀——
     * 实测不办事件的极端局面下池子涨到 475，`E.nextMonth` 慢到 1.5s。
     * 处置：挂超过 G.PRUNE_AFTER 个月且推不出来的，直接清掉（在办的、让位中的不碰）。 */
    /* 卫生清理（3.5.12 第三条「本局不适用即出池」，用户 m2564 F 项）：
     * 旧职级/旧角色位永远推不出来的事务（pushableOne 判死）直接清掉——
     * 规格不设「按龄淘汰」，但按 3.5.12③ 不适用的本来就该出池；升上去之后
     * refill 会按需补回来（G.PRUNE_AFTER 常量保留仅作兼容，不再参与判定）。
     * 实测不办事件的极端局面下池子涨到 475，`E.nextMonth` 慢到 1.5s。 */
    s.pool = s.pool.filter(function (it) {
      if (it.inMonth || (it.esc && it.esc > 0)) return true;
      return pushableOne(s, it, id);
    });
    /* 池硬顶（性能兜底）：正常局面 pruning 已把池压在 TARGET 附近；
     * 万一（不办事的极端局面）超出 2×TARGET，从最老的开始挤掉。
     * 注意：上面的卫生清理已经把所有「推不出来」的卡（非 inMonth/非 esc）清掉了，
     * 所以池里剩下的都是可推的——旧的 `!pushableOne` 判定在此恒为假，
     * 硬顶形同虚设（池实测涨到 89）。这里改为按 born 最老顺序挤，与可推性无关。
     * 用户 m18422「宁滥勿缺」：硬顶只在超出 2×TARGET 时才触发，正常补池不受影响。 */
    var POOL_MAX = Math.max(2 * S.TARGET, 60);
    if (s.pool.length > POOL_MAX) {
      var overflow = s.pool.length - POOL_MAX;
      var sorted = s.pool.map(function (it, i) { return i; }).sort(function (a, b) {
        var A = s.pool[a].born, B = s.pool[b].born;
        return ((A && A.y * 12 + A.m) || 0) - ((B && B.y * 12 + B.m) || 0);
      });
      var drop = {};
      for (var di = 0; di < overflow && di < sorted.length; di++) drop[s.pool[sorted[di]].uid] = 1;
      s.pool = s.pool.filter(function (it) { return !drop[it.uid]; });
    }
    var push = pushable(s, id);
    var need = Math.max(0, S.TARGET - s.pool.length);
    /* 池子虽满、但「能推的」不足 θ 时，仍要补——否则会出现有池无用
     * （池里剩的全是旧职级/旧角色位的事务，玩家抽不出东西） */
    if (push < S.THETA) need = Math.max(need, S.THETA - push);
    if (need <= 0) return 0;
    var inPool = {};
    s.pool.forEach(function (it) { inPool[it.tplId] = (inPool[it.tplId] || 0) + 1; });
    var cand = ST.svc.inst.pickable(s, list().filter(function (t) {
      return t.source !== 'incident';   /* 突发事件不入日常池（3.5.1 第 2 类） */
    }), id);
    /* 池里已经有同一模板的少抽些，避免池子被同一件事占满 */
    var fresh = cand.filter(function (t) { return !inPool[t.id]; });
    var src = fresh.length >= need ? fresh : cand;
    /* 用户 2026-11-10：补池改**纯随机**——删 40% 非 bureau 预留与 70% 本线配额
     * （策略填充）。来源平衡由抽取端的单来源 ≤ 1/3 配额保证；模板来源分布
     * 靠内容层扩容自然均衡，不靠补池倾斜。 */
    var picks = ST.svc.pool.draw(s, need, src, id);
    var added = 0;
    var seenFp = {};
    var byTpl = {};
    var byScene = {};
    s.pool.forEach(function (it) {
      if (it.fp) seenFp[it.fp] = 1;
      byTpl[it.tplId] = (byTpl[it.tplId] || 0) + 1;
      var t2 = tplById(it.tplId);
      var sk = (ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t2)) || null;
      if (sk) byScene[sk] = (byScene[sk] || 0) + 1;
    });
    picks.forEach(function (t) {
      if ((byTpl[t.id] || 0) >= S.MAX_PER_TPL) return;   // 同模板池内最多 N 个
      /* 同场景池内最多 MAX_PER_TPL 份（2026-11-17）：框架模板的跨线/跨 phase
       * 副本不再把池子堆满同一场景，抽取面自然分散到别的场景上。
       * 科室配比池（用户口径「配比不一样，不是硬过滤」）：本职题材域的场景
       * 上限放宽一倍——池构成先偏起来，出池加权才有东西可偏；
       * 域外场景上限不变，任何场景都仍能进池上台。 */
      var sk = ST.svc.pool.sceneKey ? ST.svc.pool.sceneKey(t) : null;
      var secCap = S.MAX_PER_TPL;
      if (sk && ST.cfg.secRatio && ST.cfg.secRatio.ownIdxOf(s, t) >= 0) secCap *= 2;
      if (sk && (byScene[sk] || 0) >= secCap) return;
      s.seq = (s.seq || 0) + 1;
      var uid = 't' + s.seq;
      /* 实例指纹：同一个模板，槽位不同才算不同的事务（用户 m03320）
       * 指纹相同的实例视为同一件事，不进池 —— 这是「重复感」的根治法 */
      var fp = '';
      var raw = '';
      try {
        /* 指纹只需要六个槽位值：用轻量 slotVals（同一流、同一步骤），
         * 不做 render/bandFix/optDelta —— 补池是每月热路径，全量 build 一次
         * 要动 6 段文本 × 十余对替换，实测占冒烟总耗时一半以上 */
        var vals = newSlotVals(t, s, uid);
        /* 用户 m08530②：同一件事出了两次。根因是当事人姓名进了指纹——
         * 「小诊所来续许可证」换个人名就成了另一件事，两张卡并排出现。
         * 姓名只是经办人替换位，不改变事情本身，故不计入指纹。 */
        raw = fpParts(t, vals, ST.svc.inst.roleOf(s));
        fp = ST.svc.rng.hash(raw);
      } catch (e) { raw = ''; fp = t.id + '#' + uid; }
      if (seenFp[fp]) return;
      seenFp[fp] = 1;
      markNoSlot(s, fp, t);
      /* 用户 m18422：具体事件（fp）冷却——同一个具体事件不许短期内重现。
       * 补池时也拦一道：刚露过面的指纹不再回填，池子里就不会堆着
       * 一堆「这个月推不出来、下个月又能推」的同款旧事。
       * 但「这局已演过一次的无槽位模板」仍要回填（薄条线全靠它们撑 6 件），
       * 只在抽取时排到最后——否则池子抽干，每月 6 件立刻破功。 */
      if (fpTier(s, fp) === 1) return;
      byTpl[t.id] = (byTpl[t.id] || 0) + 1;
      if (sk) byScene[sk] = (byScene[sk] || 0) + 1;
      var entry={uid:uid,tplId:t.id,fp:fp,born:{y:s.date.y,m:s.date.m},decay:0};
      if(t.factFill && vals)entry.caseFacts=vals.caseFacts;
      if(vals && vals.subFacts)entry.subFacts=vals.subFacts;
      s.pool.push(entry);
      added++;
    });
    return added;
  }

  /* 本线 lv0 可推模板数 —— 决定冷却用几个月。
   * 薄条线（agri/commerce/cyber/health/justice/mca/medins/mem/miit/org/
   * polaff/transport 一度只有 3 张）若坚持 COOL=2，冷却会把候选抽空，
   * 当月事件数掉到 5 件（repro 种子 2026 的 m16/m18/m20）。
   * 口径：本线可推 ≥14 张用 COOL=2；不足则降到 1，只保「不连出两月」。 */
  function coolOf(s, id) {
    var PLy = ST.svc.pool;
    var base = (PLy && PLy.COOL) || 2;
    var n = 0;
    try {
      var all = (ST.content && ST.content.all) ? ST.content.all() : [];
      n = ST.svc.inst.pickable(s, all, id).length;
    } catch (e) { return base; }
    return n >= 14 ? base : 1;
  }

  /* 从池里抽 n 条：搁置越久越容易被推上来（恶化值加权）
   * 用户 m10175④：冷却期内（P.COOL 个月）的模板不许再上台面——池子里那两件
   * 「食品腐坏」没办完，旧实现每月都把它们推回来，观感就是同一件事连出数月。
   * 先按严格口径抽；不够才放宽，且放宽后仍避开最近露面的。 */
  function pickFromPool(s, n, id) {
    var r = ST.svc.rng.stream(s, 'draw');
    var PL = ST.svc.pool;
    /* 投放循环入口算一次身份，循环内逐卡不再重算 describe（性能） */
    id = id || (ST.svc.office && ST.svc.office.describe(s));
    var COOLN = coolOf(s, id);
    var ctx = { COOLN: COOLN };
    /* 档位：0=原 strict（全部规则），1=原放宽（去模板冷却）。判定统一走资格管道。 */
    function cands(tier) {
      return (s.pool || []).filter(function (it) {
        return eligible(s, it, tier, ctx, id);
      });
    }
    /* 用户 2026-11-12：来源配额按 本部门:跨部门:上级:民生 = 4:1:1:2（合计 8）——
     * 在抽取时保证，不做事后替换；配额状态跨 strict/放宽两段、跨整月八张卡共享
     * （s._monthSrcUsed，由 P.initMonthSrc 在每月投放时归零）。池里只剩一种来源时放行。 */
    /* 易恶化档参与出池权重（用户 2026-11-11）：同样拖了一个月，
     * 隐患类（decay=2）权重涨得比摸底类（decay=0）快——越易恶化越容易被推上台面。 */
    var dlCache = {};
    function dlOf(tplId) {
      if (dlCache[tplId] == null) {
        var tt = tplById(tplId);
        dlCache[tplId] = (tt && typeof tt.decay === 'number') ? tt.decay : (tt && tt.decay ? 1 : 1);
      }
      return dlCache[tplId];
    }
    function weigh(cand, want) {
      var out = [];
      cand = cand.slice();
      while (out.length < want && cand.length) {
        /* 用户 2026-11-12：先滤出「来源还有额度」的候选再抽；只有全部来源都满额
         * （池子偏科且冷却把别源抽空）才退回全量兜底（不饿腹）。这保证
         * 本部门:跨部门:上级:民生 = 4:1:1:2 的配额真实成立，不会把跨部门/上级推过量。 */
        var room = cand.filter(function (c) {
          var kk = PL.sourceOf(s, tplById(c.tplId), id);
          /* 月度配额按固定 8 张基数核算（本部门:跨部门:上级:民生 = 4:1:1:2），
           * 不随本次抽卡数 n 缩放——否则补池大批量抽（need 可达 S.TARGET=96）
           * 会把跨部门上限放大到 4，池子被跨部门撑偏（用户 2026-11-12：跨部门过高）。 */
          return PL._srcUsed(s, kk) < PL.srcCap(kk, S.SLOTS, s);
        });
        /* 没有「还有额度」的候选了：直接停手，缺的由 现生成/名额兜底从别源补上，
         * 绝不退回全量兜底硬抽超上限来源（那正是跨部门被反复抽超的根因）。
         * 月度开局账本恒为 0，故本函数起始时 room 必非空（除非 cand 全空，那也该停），
         * 真正空白月由 monthly 末尾的「!poolPicks.length」最后兜底接管，不会饿腹。 */
        if (!room.length) break;
        var total = 0, w = [];
        for (var i = 0; i < room.length; i++) {
          var w0 = 0.6 + 0.3 * dlOf(room[i].tplId);   /* decay=2 → 每月 +1.2 */
          var ww = (1 + room[i].decay * w0) / (1 + 0.15 * room[i].decay);
          /* 只加跨月主题权重，不把既有变体提升在出池时再次相乘。 */
          ww *= PL.crossMonthWeight(tplById(room[i].tplId), s);
          if (tplById(room[i].tplId) && tplById(room[i].tplId).situationPilot)
            ww *= ({ county: 3, city: 5, province: 5, central: 12 }[(s.post && s.post.band) || 'county'] || 3);
          /* 项目状态权重（第五步第二层）：停滞越久越容易被推上台面。 */
          ww *= PL.projStateWeight(tplById(room[i].tplId), s);
          /* 科室取向系数（配比池）：本职题材抬高、其余按配比摊、层级越高越平。
           * 只乘出池权重，不碰资格管道与来源配额（4:1:1:2 照判）。 */
          if (ST.cfg.secRatio) ww *= ST.cfg.secRatio.coefOf(s, tplById(room[i].tplId));
          w.push(ww); total += ww;
        }
        var x = r.next() * total, k = 0;
        for (k = 0; k < room.length; k++) { x -= w[k]; if (x <= 0) break; }
        if (k >= room.length) k = room.length - 1;
        var picked = room[k];
        var pk = PL.sourceOf(s, tplById(picked.tplId), id);
        out.push(picked);
        PL._bumpSrc(s, pk);
        /* 同月不出现同一模板两次：从 cand 移除同模板（含跨来源的同一 tplId）。
         * 场景/题材族月内去重（2026-11-17 / 2026-12-11，第三步合并）：
         * factFill 模板同标题必同族（全库 1554 张零例外，迁移前已验证），
         * 非填充模板 familyKey 回退即 sceneKey——「同场景」恒被「同族」覆盖，
         * 场景分支是冗余判断，统一按族移除：同框架的跨线/跨 phase 副本
         * （标题相同、tplId 不同）与同一事实句的六个状态一并移出候选。 */
        var pFam = familyKey(tplById(picked.tplId));
        for (var j = cand.length - 1; j >= 0; j--) {
          if (cand[j].tplId === picked.tplId) { cand.splice(j, 1); continue; }
          if (familyKey(tplById(cand[j].tplId)) === pFam) cand.splice(j, 1);
        }
      }
      return out;
    }
    var out = weigh(cands(0), n);
    if (out.length < n) {
      /* 放宽段排重必须同时按 uid 和 tplId：严格段已抽走的模板，其「另一个实例」
       * 在放宽池里 uid 不同但 tplId 相同——只按 uid 排会二次抽中同模板，两路各
       * bump 一次来源账本，稍后 seenTpl 去重删卡却不回滚账本 → 名额兜底误判来源
       * 全满而放弃补位，当月停在 6~7 张（事件出不满根因之一）。
       * 2026-12-11：放宽段同样按题材族排重——同族的另一状态抽上来也会被
       * 月末去重删掉，白抽一张就少一件（七件月的根因）。 */
      var used = {}, usedTplP = {}, usedFam = {};
      out.forEach(function (it) {
        used[it.uid] = 1;
        if (it.tplId) {
          usedTplP[it.tplId] = 1;
          usedFam[familyKey(tplById(it.tplId))] = 1;
        }
      });
      var more = cands(1).filter(function (it) {
        return !used[it.uid] && !usedTplP[it.tplId] && !usedFam[familyKey(tplById(it.tplId))];
      });
      out = out.concat(weigh(more, n - out.length));
    }
    /* 通用部门事务封顶（用户 m10955③）：每月 6 件里最多 2 件是 dept/gov 通用事务，
     * 其余必须是本部门专业事务（市场监管局＝食品、抽检、执法报表；教育局＝学籍、
     * 招生、安全）。多出来的通用事务就地换成本线的池内条目；本线实在没有候补，
     * 才允许超出配额——宁可见到通用事务，也不给空白月。 */
    if (out.length > 1 && ST.svc.inst.lineOf(s, id) !== 'dept' && ST.svc.inst.lineOf(s, id) !== 'gov') {
      var cap = genCap(n || S.SLOTS);
      var genIdx = [], ownIdx = [];
      out.forEach(function (it, i) { (isGenTpl(s, it.tplId) ? genIdx : ownIdx).push(i); });
      if (genIdx.length > cap) {
        var drop = genIdx.slice(cap);
        var keep = genIdx.slice(0, cap);
        var taken = {};
        out.forEach(function (it, i) { if (drop.indexOf(i) < 0) taken[it.uid] = 1; });
        var spare = cands(0).concat(cands(1)).filter(function (it) {
          return !taken[it.uid] && !isGenTpl(s, it.tplId);
        });
        var seenU = {}, spareU = [];
        spare.forEach(function (it) {
          if (seenU[it.uid]) return;
          seenU[it.uid] = 1;
          spareU.push(it);
        });
        var joins = weigh(spareU, drop.length);
        /* 本线候补不够就用不满了：把没换掉的那几张通用事务放回去，
         * 宁可这个月有 1~2 件通用事务，也不要凭空少发事件（薄条线常态）。 */
        if (joins.length < drop.length) {
          joins = joins.concat(drop.slice(joins.length).map(function (i) { return out[i]; }));
        }
        var newOut = [];
        out.forEach(function (it, i) { if (drop.indexOf(i) < 0) newOut.push(it); });
        out = newOut.concat(joins);
      }
    }
    /* 第三遍（保底，仅当上面连一件都抽不出来时才用）：可推模板本来就少于「每月名额 ×(冷却+1)」的薄条线（文旅、司法等只有 8 张模板，科员角色还要
     * 再筛掉一半）会被冷却抽干。这种情况宁可这个月少发几件（或重复一件旧事），
     * 也不给玩家一个「无事可做」的空白月。 */
    if (!out.length) {
      /* 口径 = 资格管道 2 档（wasLast 硬底线保留，冷却全放） */
      var rest = (s.pool || []).filter(function (it) {
        return eligible(s, it, 2, null, id);
      });
      rest.sort(function (a, b) {
        return P_lastOf(s, a.tplId) - P_lastOf(s, b.tplId);
      });
      var picked = {}, uniq = [];
      rest.forEach(function (it) {
        if (picked[it.tplId]) return;
        picked[it.tplId] = 1;
        uniq.push(it);
      });
      /* 只补 1 件：宁可见到这个月事件少，也不能把上月刚演过的事再端一遍。 */
      out = uniq.slice(0, 1);
    }
    /* 升官差异硬保底（2026-11-16）：pool.js 的变体族加权只保证「进池」，高层
     * 月清单 8 张仍靠运气抽中，实测副省长 60 月仅 17 月碰到随职级变形的事件——
     * 玩家抱怨「升官后处理方式没变」的主要场景。这里在最终清单上做同来源 1 换 1：
     * 只在本月一张变体族都没抽中时触发，换入条目取自 cands(true)（严格口径，
     * COOL/wasLast/fp 冷却全过），换出必须是同来源的非变体卡——于是不破 4:1:1:2
     * 配额、不减张数、不绕过任何冷却。独立 rng 子流不扰动主抽取。 */
    if (out.length && PL && PL.isVariant) {
      var hasV = out.some(function (it) { return PL.isVariant(tplById(it.tplId)); });
      if (!hasV) {
        var inOut = {};
        out.forEach(function (it) { inOut[it.uid] = 1; });
        var vFilter = function (it) {
          return !inOut[it.uid] && PL.isVariant(tplById(it.tplId));
        };
        /* 两级取卡：先取严格口径（全部冷却全过）；变体实例整池冷却空窗时
         * 退到放宽口径（仍避开 wasLast 隔月硬底线与 fp 冷却）——宁可让
         * 「隔了两个月的具体事件」再上台，也不给玩家一个整月无变体的清单。 */
        var vPool = cands(0).filter(vFilter);
        if (!vPool.length) vPool = cands(1).filter(vFilter);
        if (vPool.length) {
          var vr2 = ST.svc.rng.stream(s, 'variant_guard');
          var vPick = vPool[Math.floor(vr2.next() * vPool.length)] || vPool[0];
          var vSrc = PL.sourceOf(s, tplById(vPick.tplId), id);
          var swapAt = -1;
          for (var si = 0; si < out.length; si++) {
            var sSrc = PL.sourceOf(s, tplById(out[si].tplId), id);
            if (sSrc === vSrc) { swapAt = si; if (isGenTpl(s, out[si].tplId)) break; }
          }
          if (swapAt >= 0) out[swapAt] = vPick;
        }
      }
    }
    /* 用户 2026-11-10：来源再平衡统一放在最终清单上（见下方 G.monthly 末尾）。
     * 这里不再单独压一次——派生/链节点/名额兜底都在本函数之后才并入，
     * 提前做会被后续补位冲掉。 */
    /* 保底旧卡和同来源替换也进入真实来源账，后续现生成不能再次占用同一份额度。 */
    if (PL && PL.initMonthSrc) {
      PL.initMonthSrc(s);
      out.forEach(function (it) { PL._bumpSrc(s, PL.sourceOf(s, tplById(it.tplId), id)); });
    }
    return out;
  }

  /* 具体事件的三档优先级（用户 m18422 + m22263）：
   *   0 冷却期外 —— 首选；
   *   1 冷却期内 —— 「宁滥勿缺」时退而求其次；
   *   2 一局只演过一次的无槽位模板 —— 只在真的没货时才放行。
   * 无槽位模板换槽位也变不出新内容，只能靠这一档兜住「一模一样」。 */
  function fpTier(s, fp) {
    var PL = ST.svc.pool;
    if (!PL || !fp) return 0;
    if (PL.isSlotless && PL.fpRunSeen && PL.isSlotless(s, fp) && PL.fpRunSeen(s, fp)) return 2;
    if (PL.fpInCool && PL.fpInCool(s, fp, S.FP_COOL)) return 1;
    return 0;
  }

  function P_lastOf(s, tplId) {
    var PL = ST.svc.pool;
    if (!PL) return -99999;
    var a = (PL.lastSeen ? PL.lastSeen(s, tplId) : null);
    var b = (PL.shownAt ? PL.shownAt(s, tplId) : null);
    var v = null;
    if (a != null) v = a;
    if (b != null && (v == null || b > v)) v = b;
    return (v == null) ? -99999 : v;
  }

  /* ---- 月度兜底链：名额兜底 → 现生成补位 → 最后防线 ----
   * 自 G.monthly 尾段逐字迁入（第二步）。s / items 由调用方传入；
   * PLy / sceneOf2 / sortFn / famOk 等局部量随函数体一并迁入，var 提升语义不变。 */
  function fillShortfall(s, items, id) {
    /* 名额兜底（用户 m10955③）：池子再薄、冷却再紧，本月清单也不得少于 8 件
     * （派生/链节点照常占位，突发不占）。挑最久没露面、且不是上月刚出过的旧事补上。
     * id：调用方可传循环入口算好的 describe(s)（性能）；未传则入口自算一次。 */
    id = id || (ST.svc.office && ST.svc.office.describe(s));
    var filled = items.filter(function (x) { return x && !x.incident; }).length;
    var needTop = S.SLOTS - filled;
    if (needTop > 0) {
      var PLy = ST.svc.pool;
      var sceneOf2 = function (id) {
        return familyKey(tplById(id));
      };
      var haveTpl2 = {};
      items.forEach(function (x) { if (x && x.tplId && x.tplId !== 'chain' && !x.chain) haveTpl2[sceneOf2(x.tplId)] = 1; });
      var fpOk = [], fpCold = [], fpUsed = [], famOk = [];
      (s.pool || []).forEach(function (it) {
        /* 基础口径 = 资格管道 2 档（inMonth/esc/shownCase/pushable/wasLast） */
        if (!eligible(s, it, 2, null, id)) return;
        /* 用户 m18422 + m22263：先补「具体事件也在冷却期外」的；不够补冷却中的；
         * 最后才放行「这局已经演过一次的无槽位模板」——6 件必须保障（优先级高于
         * 去重），但能避就避。 */
        if (haveTpl2[sceneOf2(it.tplId)]) { famOk.push(it); return; }
        var tr = fpTier(s, it.fp);
        if (tr === 2) fpUsed.push(it);
        else if (tr === 1) fpCold.push(it);
        else fpOk.push(it);
      });
      var sortFn = function (a, b) { return P_lastOf(s, a.tplId) - P_lastOf(s, b.tplId); };
      fpOk.sort(sortFn); fpCold.sort(sortFn); fpUsed.sort(sortFn);
      /* 同族候选留作最后防线（见现生成段之后）：现生成主通道按族去重仍凑不齐时才放行 */
      famOk.sort(function (a, b) {
        return fpTier(s, a.fp) - fpTier(s, b.fp) || sortFn(a, b);
      });
      var restP2 = fpOk.concat(fpCold, fpUsed);
      for (var tp = 0; tp < restP2.length && needTop > 0; tp++) {
        var ti = restP2[tp];
        if (haveTpl2[sceneOf2(ti.tplId)]) continue;
        var tsrc = PLy.sourceOf(s, tplById(ti.tplId), id);
        /* 用户 2026-11-12：名额兜底也要守来源配额（本部门:跨部门:上级:民生 = 4:1:1:2）。
         * 否则池子偏科时，兜底会把跨部门/上级塞过量，破坏比例。
         * 同 pickFromPool.weigh：某来源满额且后面还有别源可补就跳过；
         * 全满才放行（不饿腹）。 */
        if (PLy && PLy._srcUsed && PLy._srcUsed(s, tsrc) >= PLy.srcCap(tsrc, S.SLOTS, s)) {
          /* 超上限来源跳过（同 pickFromPool.weigh）：整池都没替补就当月少几张，
           * 不硬抽跨部门——宁可少发也不破 4:1:1:2（用户 2026-11-12：跨部门过高）。 */
          continue;
        }
        haveTpl2[sceneOf2(ti.tplId)] = 1;
        if (PLy && PLy._bumpSrc) PLy._bumpSrc(s, tsrc);
        ti.inMonth = true;
        ti.seen = (ti.seen || 0) + 1;
        items.push(monthItem(ti));
        needTop--;
      }
    }
    /* 池里没有剩余来源的实例时，从本岗位真实模板补建，仍守来源额度和不连月重现。
     * 候选抽样只拿到已满额来源、或池内实例全在冷却中，都不能把一月少发当作结果。 */
    var missingDaily = S.SLOTS - items.filter(function (x) { return !x.incident; }).length;
    if (missingDaily > 0) {
      var supplyP = ST.svc.pool, supplySeen = {};
      items.forEach(function (it) {
        if (!it.chain) supplySeen[familyKey(tplById(it.tplId))] = true;
      });
      var supply = ST.svc.inst.pickable(s, list(), id).filter(function (t) {
        return t.source !== 'incident' && !isFollowTpl(t) && !supplyP.wasLast(s, t.id);
      });
      supply.sort(function (a, b) {
        return P_lastOf(s, a.id) - P_lastOf(s, b.id) ||
          ST.svc.rng.hash(s.seed + '|supply|' + a.id) - ST.svc.rng.hash(s.seed + '|supply|' + b.id);
      });
      for (var sp = 0; sp < supply.length && missingDaily > 0; sp++) {
        var st = supply[sp], supplySrc = supplyP.sourceOf(s, st, id);
        var supplyScene = familyKey(st);
        if (supplySeen[supplyScene] || supplyP._srcUsed(s, supplySrc) >= supplyP.srcCap(supplySrc, S.SLOTS, s)) continue;
        var supplyItem = { tplId: st.id };
        if (!pushableOne(s, supplyItem, id)) continue;
        s.seq = (s.seq || 0) + 1; supplyItem.uid = 't' + s.seq;
        var supplyVals = newSlotVals(st, s, supplyItem.uid);
        if(st.factFill)supplyItem.caseFacts=supplyVals.caseFacts;
        if(supplyVals.subFacts)supplyItem.subFacts=supplyVals.subFacts;
        supplyItem.fp = ST.svc.rng.hash(fpParts(st, supplyVals, ST.svc.inst.roleOf(s)));
        markNoSlot(s, supplyItem.fp, st);
        supplyItem.born = { y: s.date.y, m: s.date.m };
        supplyItem.inMonth = true; supplyItem.seen = 1; supplyItem.decay = 0;
        s.pool.push(supplyItem);
        items.push(monthItem(supplyItem));
        supplyP._bumpSrc(s, supplySrc); supplySeen[supplyScene] = true; missingDaily--;
      }
      /* 最后防线（2026-12-11）：题材族月内去重不得造成 <8 件月。池主抽与现生成
       * 主通道都按族排重后仍凑不齐，才放行同族第二张——先池内实例，再现生成；
       * 都守 wasLast 硬底线与来源配额，并优先挑事实句变体与同族在月卡不同的。 */
      var famDefect2 = {};
      items.forEach(function (x) {
        if (x && x.caseFacts && x.caseFacts.defect != null) {
          var fk2 = familyKey(tplById(x.tplId));
          if (famDefect2[fk2] == null) famDefect2[fk2] = x.caseFacts.defect;
        }
      });
      /* ① 池内同族实例：三档递降——不同模板且事实句变体不同 > 不同模板 > 任意 */
      if (missingDaily > 0 && famOk && famOk.length) {
        var usedSpare = {}, monthTpl2 = {};
        items.forEach(function (x) { if (x && x.tplId) monthTpl2[x.tplId] = 1; });
        for (var passF = 0; passF < 3 && missingDaily > 0; passF++) {
          for (var tq = 0; tq < famOk.length && missingDaily > 0; tq++) {
            var tj = famOk[tq];
            if (usedSpare[tj.uid]) continue;
            var tsrcF = PLy.sourceOf(s, tplById(tj.tplId), id);
            if (PLy && PLy._srcUsed && PLy._srcUsed(s, tsrcF) >= PLy.srcCap(tsrcF, S.SLOTS, s)) continue;
            if (passF < 2 && monthTpl2[tj.tplId]) continue;
            if (passF === 0 && tj.caseFacts && tj.caseFacts.defect != null &&
                famDefect2[sceneOf2(tj.tplId)] === tj.caseFacts.defect) continue;
            usedSpare[tj.uid] = 1;
            if (PLy && PLy._bumpSrc) PLy._bumpSrc(s, tsrcF);
            tj.inMonth = true;
            tj.seen = (tj.seen || 0) + 1;
            items.push(monthItem(tj));
            missingDaily--;
          }
        }
      }
      /* ② 现生成同族第二张：同样先挑不同模板的 */
      var monthTpl3 = {};
      items.forEach(function (x) { if (x && x.tplId) monthTpl3[x.tplId] = 1; });
      for (var passS = 0; passS < 2 && missingDaily > 0; passS++) {
        for (var sq2 = 0; sq2 < supply.length && missingDaily > 0; sq2++) {
          var st2 = supply[sq2], src2 = supplyP.sourceOf(s, st2, id);
          if (!supplySeen[familyKey(st2)]) continue;
          if (passS === 0 && monthTpl3[st2.id]) continue;
          if (supplyP._srcUsed(s, src2) >= supplyP.srcCap(src2, S.SLOTS, s)) continue;
          var item2 = { tplId: st2.id };
          if (!pushableOne(s, item2, id)) continue;
          var uid2 = 't' + ((s.seq || 0) + 1);
          var vals2 = newSlotVals(st2, s, uid2);
          if (passS === 0 && st2.factFill && vals2.caseFacts &&
              famDefect2[familyKey(st2)] === vals2.caseFacts.defect) continue;
          s.seq = (s.seq || 0) + 1; item2.uid = uid2;
          if (st2.factFill) item2.caseFacts = vals2.caseFacts;
          if (vals2.subFacts) item2.subFacts = vals2.subFacts;
          item2.fp = ST.svc.rng.hash(fpParts(st2, vals2, ST.svc.inst.roleOf(s)));
          markNoSlot(s, item2.fp, st2);
          item2.born = { y: s.date.y, m: s.date.m };
          item2.inMonth = true; item2.seen = 1; item2.decay = 0;
          s.pool.push(item2);
          items.push(monthItem(item2));
          supplyP._bumpSrc(s, src2); missingDaily--;
        }
      }
    }
  }

    S.shownCase = shownCase;
    S.familyKey = familyKey;
    S.eligible = eligible;
    S.eligibleWhy = eligibleWhy;
    S.RULES = RULES;
    S.isGenTpl = isGenTpl;
    S.genCap = genCap;
    S.pushableOne = pushableOne;
    S.pushable = pushable;
    S.refill = refill;
    S.coolOf = coolOf;
    S.pickFromPool = pickFromPool;
    S.fpTier = fpTier;
    S.lastOf = P_lastOf;
    S.fillShortfall = fillShortfall;
  };

  ST.svc = ST.svc || {};
  ST.svc.supply = S;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
