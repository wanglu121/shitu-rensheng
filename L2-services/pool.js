/* ============================================================================
 * L2-services/pool.js —— 事件池与投放资格（M2-3 的上半）
 * ----------------------------------------------------------------------------
 * 3.5.5 的原意是「按需投放」，不是「一次性生成一大批」：
 *
 *   pushable = 角色位匹配 ∩ 阶段在闸门内 ∩ 还没被玩够 的模板数
 *   只在 pushable 不足时才补，且补的是**当前能推的**，不是「池子里总数」。
 *
 * 三条出池规则（3.5.12，只有这三条，不引入按龄淘汰）：
 *   ① 玩过（达到 maxPlays）
 *   ② 调部门（换条线后旧线全部出池）
 *   ③ 本局不适用（角色位/阶段不匹配）
 *
 * 另一条硬约束（用户 m10175④：「食品腐坏连出几个月」）：
 *   同一张模板出场后要隔 P.COOL 个月才允许再排（跨月冷却），
 *   池子见底时按「最久没出现」优先，而不是把整库倒回来重复。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = {};

  P.maxPlays = 2;          // 适当放宽，每张模板最多玩2次，缓解极薄条线的重复感
  /* 跨月冷却（用户 2026-11-14 事件更新机制定稿）：同一模板（同类事件实例）
   * 两个月内只能出现一次——本月出过，下月必不出，最早隔一个月（第 2 个月）再上。
   * 原 m10175④ 口径为至少隔 3 个月，本条按新机制收严为 2。 */
  P.COOL = 2;

  /* 月度来源配额（2026-11-12 用户定稿：8 张待办按 本部门:跨部门:上级:民生 = 4:1:1:2）。
   * own＝本部门本线事务、cross＝跨部门、bureau＝上级交办、people＝民生。
   * key 等非四类来源不在配平口径内，用默认上限 ceil(n/3)。 */
  P.SRC_QUOTA = { own: 4, cross: 1, bureau: 1, people: 2 };
  /* 月度形势（第四步）：传入 s 且当月有主题时，配额读主题表（supply.S.THEMES）；
   * 主题配额允许真 0（如民生集中月 bureau=0）——宁缺不硬凑，缺额由兜底链从
   * 别源补上；未传 s 或无主题时回落常量，行为与定稿版逐字一致。 */
  P.srcCap = function (source, n, s) {
    var base = null;
    var SUP = ST.svc.supply;
    if (s && SUP && SUP.themeOf) {
      var th = SUP.themeOf(s);
      if (th && th.quota && th.quota[source] != null) base = th.quota[source];
    }
    if (base == null) base = P.SRC_QUOTA[source];
    if (base == null) return Math.max(1, Math.ceil(n / 3));
    var cap = Math.round(base * n / 8);
    if (cap < 1 && base > 0) cap = 1;
    return cap;
  };
  /* 月度来源配额共享账本：整月八张卡都从同一份上限里扣，避免「每次抽几张各算各的上限」
   * 导致跨部门/上级被反复抽超（用户 2026-11-12：跨部门比例明显过高）。 */
  P.initMonthSrc = function (s) { s._monthSrcUsed = {}; };
  P._srcUsed = function (s, k) { return (s._monthSrcUsed && s._monthSrcUsed[k]) || 0; };
  P._bumpSrc = function (s, k) { s._monthSrcUsed = s._monthSrcUsed || {}; s._monthSrcUsed[k] = (s._monthSrcUsed[k] || 0) + 1; };
  /* 按当前身份读取生效变体的来源，与实例徽章和结算一致。
   * pid：调用方可传 describe(s) 结果（性能，见 instantiate.roleOf 注）。 */
  P.sourceOf = function (s, t, pid) {
    var I = ST.svc.inst;
    var v = t && t.variants && I && I.variantOf ? I.variantOf(t, s, pid) : null;
    return v && v.source || t && t.source || 'bureau';
  };

  /* ---- 绝对月序：用于冷却判断 ---- */
  P.monthIndex = function (s) {
    var d = (s && s.date) || {};
    return ((d.y || 1) * 12) + (d.m || 1);
  };

  /* ---- 已玩次数表：s.evPlayed = { tplId: n }；s.evLast = { tplId: 绝对月序 } ---- */
  P.played = function (s, tplId) {
    return (s.evPlayed && s.evPlayed[tplId]) || 0;
  };

  P.lastSeen = function (s, tplId) {
    var v = s.evLast && s.evLast[tplId];
    return (v == null) ? null : v;
  };

  /* ---- 露面表：s.evShow = { tplId: 绝对月序 } ----
   * evLast 记的是「办完/放掉」的月份，但池子里反复被推上台面的那件事并没有被办，
   * 于是「食品腐坏连续几个月都出」正是这么来的（用户 m10175④）。
   * 露面即登记，冷却按「最近一次露面」算，不按「最近一次办完」算。 */
  P.shownAt = function (s, tplId) {
    var v = s.evShow && s.evShow[tplId];
    return (v == null) ? null : v;
  };

  P.markShown = function (s, tplId) {
    s.evShow = s.evShow || {};
    s.evShow[tplId] = P.monthIndex(s);
  };

  /* cool 可选：薄条线（本线 lv0 可推模板 < 14 张）把冷却降到 1 个月，
   * 只保「不连出两月」这条硬底线，否则候选被抽空、当月事件数掉到 5 件
   * （repro 种子 2026 的 m16/m18/m20）。由 generate.js 的 coolOf() 传入。 */
  P.inCool = function (s, tplId, cool) {
    var a = P.lastSeen(s, tplId), b = P.shownAt(s, tplId);
    var L = null;
    if (a != null) L = a;
    if (b != null && (L == null || b > L)) L = b;
    if (L == null) return false;
    var C = (cool == null) ? P.COOL : cool;
    return (P.monthIndex(s) - L) < C;
  };

  /* ---- 硬底线：同一模板不许连出两个月 ----
   * 薄条线（具名 28 线条各 8 张，再经角色位/阶段过滤只剩个位数）凑不满 6 件/月时，
   * 宁可只隔一个月再上，也不能让「食品腐坏」这件连出三个月（用户 m10175④）。 */
  P.wasLast = function (s, tplId) {
    var a = P.lastSeen(s, tplId), b = P.shownAt(s, tplId);
    var L = null;
    if (a != null) L = a;
    if (b != null && (L == null || b > L)) L = b;
    if (L == null) return false;
    return L >= (P.monthIndex(s) - 1);
  };

  P.markPlayed = function (s, tplId) {
    s.evPlayed = s.evPlayed || {};
    s.evPlayed[tplId] = (s.evPlayed[tplId] || 0) + 1;
    s.evLast = s.evLast || {};
    s.evLast[tplId] = P.monthIndex(s);
    P.markShown(s, tplId);
  };

  /* ---- fp 级露面表：s.fpShow = { fp: 绝对月序 }
   * 用户 m18422：模板≠具体事件。同一模板换槽位（地名/金额/期限）就是另一件事，
   * 可以再演；但同一个具体事件（fp 相同）不许短期内重现——这是「一模一样」的根。
   * fp 冷却比模板冷却更严（G.FP_COOL 个月），薄条线把模板冷却降到 1 也不许破。 */
  P.fpShownAt = function (s, fp) {
    var v = s.fpShow && s.fpShow[fp];
    return (v == null) ? null : v;
  };
  /* fp 冷却：同一个「具体事件」短期不许重现。
   * 槽位全空的模板（fp 形如 `dev.C1.d||||||`）无论换多少次都是同一段文字，
   * 3 个月后照样「一模一样」——这类按 SLOTLESS_COOL 拉长冷却（调度那条
   * 「宁滥勿缺」兜底仍会在真的没货时放行，不会把每月 6 件饿死）。 */
  var SLOTLESS_COOL = 8;
  /* fp 是 hash，看不出槽位是否为空 —— 由 generate.js 在建条目时用原始串判一次，
   * 记进 s.fpNoSlot。这里同时兼容「直接把原始串当 fp」的调用。 */
  function isSlotless(s, fp) {
    var key = String(fp || '');
    if (s && s.fpNoSlot && s.fpNoSlot[key]) return true;
    return /[|]{6}$/.test(key);
  }
  P.isSlotless = function (s, fp) { return isSlotless(s, fp); };
  /* 一局一次表：s.fpRun = { fp: 1 }
   * 用户 m18422「不应该一模一样」的收口（m22263）：槽位全空的模板，换多少次都是
   * 同一段文字，拉长冷却只是拖延。这类模板一局只演一次——注意 fpRun **不随调部门
   * 清空**（P.purge 不清它），因为「这局已经看过」是整局的记忆，不是本条线的记忆。
   * 真正的货源荒仍由名额兜底的「冷 fp 最后放行」兜住，不会把每月 6 件饿死。 */
  P.fpRunSeen = function (s, fp) { return !!(fp && s.fpRun && s.fpRun[fp]); };
  P.markFpRun = function (s, fp) {
    if (!fp) return;
    s.fpRun = s.fpRun || {};
    s.fpRun[fp] = 1;
  };
  P.fpInCool = function (s, fp, cool) {
    if (!fp) return false;
    if (isSlotless(s, fp) && P.fpRunSeen(s, fp)) return true;   /* 一局只演一次 */
    var L = P.fpShownAt(s, fp);
    if (L == null) return false;
    var c = (cool == null ? 3 : cool);
    if (isSlotless(s, fp)) c = Math.max(c, SLOTLESS_COOL);
    return (P.monthIndex(s) - L) < c;
  };
  P.markFpShown = function (s, fp, t) {
    if (!fp) return;
    s.fpShow = s.fpShow || {};
    s.fpShow[fp] = P.monthIndex(s);
    /* 无槽位模板「一局只演一次」（m22263）。变体模板豁免：同一件事按
     * C/D/E/M/P 分档给不同处理文案，其价值正在于复演——科员时办过的
     * 事，升官后再遇到要能看到处理方式随职级变形（用户 2026-11-16
     * 「升官后处理方式与科员没区别」）。同档位内的重复感仍由 fp 常规
     * 冷却（FP_COOL=3）+ maxPlays=2 封顶约束，不会回到「连出数月」。 */
    var isVar = !!(t && t.variants && Object.keys(t.variants).length);
    if (isSlotless(s, fp) && !isVar) P.markFpRun(s, fp);
  };

  /* ---- 场景（scene）级去重与冷却（2026-11-17 用户反馈）----
   * gen-batch 生成的 35 个条线文件内嵌同一套框架模板（「服务大厅吵起来了」
   * 「系统瘫了半小时」「补偿方案按户籍还是按居住上会」……），每线一份、
   * tplId 各不相同；同一条线内同一框架还有多份 phase 副本。同模板去重、
   * fp 冷却、wasLast 全部按 tplId/指纹判定，拦不住「不同 tplId 的同一场景」，
   * 同月清单能并排 2~3 张同一场景的卡（用户实测：双补偿 ×2-3、服务大厅 ×2-3）。
   * 场景键取模板标题原文——同框架副本的标题逐字相同（含占位符）；
   * 手写模板标题撞车即视为同场景，也符合玩家观感。
   * 约束：① 同月清单同场景最多 1 张（generate.monthly 去重）；
   *       ② 同场景露面后 SCENE_COOL 个月内不再上台面（严格口径）；
   *       ③ 池内同场景最多 MAX_PER_TPL 份（refill 限流）。
   * sceneShow 是整局记忆：跨线副本同属一个场景，调部门净化（purge）不清它。 */
  P.SCENE_COOL = 2;
  /* 同场景整局出现上限（2026-11-17 用户反馈：领导关注/两个方案类「出了很多次」）：
   * 跨线框架副本冷却 2 个月后仍会换个条线再演，玩家体感还是重复。
   * 同一场景（标题原文）整局最多露面 SCENE_CAP 次，到顶即永久冷却。 */
  P.SCENE_CAP = 3;
  /* 决策/上会类框架（两个方案、要上会先过你这一关、上会材料没齐等）：
   * 玩家每个月都在办这类事，冷却按普通场景 2 个月远远不够——单独拉长到 6 个月。 */
  P.FOLLOW_SCENE_RE = /的两个方案|要上会，先过你这一关|上会材料会前一天还没齐|领导关注/;
  P.FOLLOW_SCENE_COOL = 6;
  /* factFill 同族跨月冷却（2026-12-12 用户发话「那你调吧」）：六个状态共用一条
   * 事实句，标题只差状态短语——按标题冷却拦不住「同一件事换个说法」（5 年实测
   * 同标题二刷以上占 85.9%，最热一族 5 年露面 27 次）。同族露面后
   * FF_FAMILY_COOL 个月内整族不再上台面；整局上限维持只管非填充模板——
   * 族级封顶会顶死薄条线。
   * 取值受供给宽度硬约束（实测开局岗位可推 factFill 仅 41 张 / 11 族，月需求
   * 约 6 件）：COOL=3 时月供给 11/3≈3.7 族 < 4.7（非填充 maxPlays=2 封顶后的
   * 不可再低需求），兜底通道必然常态化击穿、冷却形同虚设；COOL=2 时月供给
   * 5.5 ≥ 需求，是数学上咬得住的上限。兜底档（fillShortfall）不受限，
   * 月度 8 件保供优先于族级去重。
   * 自适应（eventyeartest seed11/77 实测）：族数 < 16 的薄条线连 COOL=2 都
   * 供不起——兜底被击穿后「同月同模板」反扑（间隔 0 重复，比连月更伤）。
   * 故按 线×职级 缓存可用族数：≥16 用 FF_FAMILY_COOL，薄线退 1（只禁连月）。 */
  P.FF_FAMILY_COOL = 2;
  P.FF_FAMILY_COOL_MIN = 16;
  function ffCoolOf(s) {
    var I = ST.svc.inst;
    var key = ((I && I.lineOf ? I.lineOf(s) : '?') || '?') + '|' + (s.lv || 0);
    if (s._ffCoolKey === key) return s._ffCool;
    var n = 0, fams = {};
    try {
      var all = (ST.content && ST.content.all) ? ST.content.all() : [];
      (I ? I.pickable(s, all) : []).forEach(function (t) {
        if (t.factFill && ST.content.scenarioFill) fams[ST.content.scenarioFill.core(t)] = 1;
      });
      n = Object.keys(fams).length;
    } catch (e) { n = 0; }
    s._ffCoolKey = key;
    s._ffCool = n >= P.FF_FAMILY_COOL_MIN ? P.FF_FAMILY_COOL : 1;
    return s._ffCool;
  }
  P.sceneKey = function (t) {
    return (t && t.title) ? 's|' + t.title : null;
  };
  /* 露面登记键：factFill 按族（六状态同键），其余按标题原文。
   * sceneInCool 与 markSceneShown 必须用同一把键，冷却才咬得住。 */
  P.famSceneKey = function (t) {
    if (t && t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
    return P.sceneKey(t);
  };
  P.sceneShownAt = function (s, key) {
    var v = s.sceneShow && s.sceneShow[key];
    return (v == null) ? null : v;
  };
  P.sceneCount = function (s, key) {
    var v = s.sceneShow && s.sceneShow[key];
    return (v && v.c) || 0;
  };
  P.sceneInCool = function (s, t, cool) {
    var key = P.famSceneKey(t);
    if (!key) return false;
    /* 整局上限：同场景已露面 SCENE_CAP 次后不再上台面（跨线副本合并计数） */
    // 条件填充已有实际情境指纹；模板标题不再按“三次”封死其余新条件。
    if (!t.factFill && P.sceneCount(s, key) >= P.SCENE_CAP) return true;
    var L = P.sceneShownAt(s, key);
    if (L == null) return false;
    /* 决策/上会类框架用更长的冷却（FOLLOW_SCENE_COOL），factFill 按族冷却
     * （自适应：族厚的线 FF_FAMILY_COOL，薄线退 1），其余按调用方给的档 */
    var C;
    if (cool === 'follow') C = P.FOLLOW_SCENE_COOL;
    else if (t.factFill) C = ffCoolOf(s);
    else C = (cool == null) ? P.SCENE_COOL : cool;
    var last = (typeof L === 'object') ? L.m : L;
    return (P.monthIndex(s) - last) < C;
  };
  P.markSceneShown = function (s, t) {
    var key = P.famSceneKey(t);
    if (!key) return;
    s.sceneShow = s.sceneShow || {};
    var prev = s.sceneShow[key];
    var c = (prev && prev.c) || 0;
    s.sceneShow[key] = { m: P.monthIndex(s), c: c + 1 };
  };

  /* ---- 调部门即净化：整张已玩表清空（换条线了，旧线的事不该再演）---- */
  P.purge = function (s) {
    s.evPlayed = {};
    s.evSkip = {};
    s.evLast = {};
    s.evShow = {};
    s.fpShow = {};
    /* s.sceneShow 刻意不清：场景是跨条线的整局记忆（见上注释） */
  };

  /* ---- 可推池（未玩够 + 角色位/阶段匹配）----
   * 冷却（P.COOL）只约束「什么时候能端到台面上」，不约束「能不能补进池子」。
   * 若这里也挡冷却，池子会被补不满：可推模板只有十来张时，6 件/月 × 冷却 2 月
   * 需求 18 张，池子逐月枯竭，最后每月只剩保底 1 件反复重播（用户 m10175④ 的真问题）。
   * 补池用全部未玩够的模板，端上台面时由 generate.pickFromPool 判冷却。 */
  P.pushable = function (s, list, pid) {
    var pool = ST.svc.inst.pickable(s, list, pid);
    /* 立项入口卡豁免 maxPlays（2026-12-13）：政绩唯一来源是项目链（DAILY_POL=0），
     * 入口卡玩满 2 次后永久退出可推池；题材扩容后 refill 的 fresh 名额被
     * factFill 大军占据，入口卡再难回池——实测立项入口 1.7→1.0 次/局（-40%）。
     * 入口卡案情随槽位变化，重复感低，豁免上限让供给回到扩容前水平。 */
    return pool.filter(function (t) {
      if (t.factFill || P.isEntryTpl(t)) return true;
      return P.played(s, t.id) < P.maxPlays;
    });
  };

  /* 立项入口卡：选项带 startProject.approved 的模板（政绩链唯一入口） */
  P.isEntryTpl = function (t) {
    return !!(t && (t.opts || []).some(function (o) { return o.startProject && o.startProject.approved; }));
  };

  /* ---- 「放一放」加权出池（用户 m01260）----
   * 放一放之后结合事件类型加权，增加出池概率：
   *   p = min(0.85, 1 − (1 − base)^k)，base 按来源域取，k＝被放次数。
   * 用户 2026-11-11：重要度折减——重点事（priority≥1）上面盯着，
   * 没那么容易「放没」，base × priDrop[priority]（1: 0.8 / 2: 0.6）。 */
  P.dropRate = function (t, k) {
    var base = { incident: 0.40, bureau: 0.35, people: 0.25, cross: 0.30, own: 0.30, key: 0 }[t.source || 'bureau'];
    if (base == null) base = 0.30;
    var TG = ST.cfg.effect && ST.cfg.effect.tag;
    var pri = (typeof t.priority === 'number') ? t.priority : 0;
    if (TG && TG.priDrop && TG.priDrop[pri] != null) base *= TG.priDrop[pri];
    var p = 1 - Math.pow(1 - base, k);
    return Math.min(0.85, p);
  };

  /* ===================== 变体族曝光保底（2026-11-16 升官差异修复）=====================
   * 用户反馈「升官后事件处理方式与科员没区别」。诊断：全库只有极少数模板带 variants
   * （同一件事按 C/D/E/M/P 分档给不同决策文案），普通模板一套 opts 走天下；且变体族
   * 在 draw 里没有任何专属权重，高层月清单里几乎碰不到真正会随职级变形的事件
   * （探针 60 月：科员 3.9% / 局长 36% / 副省长 0.8%）。
   *
   * 两层修复（都在内容/权重层，不动结算机制）：
   *   ① 高频普通模板补 role variants（见 L5-content/lines/ 下 10 张，tier/mods 不变→结算零改动）；
   *   ② 这里给变体族一个「加权提升 + 每轮保底席位」：draw 每轮至少带 1 张变体族模板进
   *      可推池/现生成候选，且变体族权重 ×VARIANT_BOOST。
   * 两条硬约束都不破：
   *   · 来源配额：保底席位从「还有额度」的来源里挑，满额则不占（srcCap 照判）；
   *   · 冷却：draw 只决定「哪张模板进池/进候选」，上台面仍由 generate.pickFromPool 的
   *     COOL / wasLast / fpInCool 硬过滤，冷却逻辑一行未动。
   * 注：每月「最终 8 张清单」里至少 1 件变体族的**硬**保底需 generate.pickFromPool 预留席位，
   * 那在 generate.js 里；本函数只保证「进池的候选里一定有」，已足以把曝光从个位数拉到
   * 每月稳定命中（见 _dev/variantcovtest.js 的 60 月仿真）。 */
  P.VARIANT_BOOST = 20;
  P.isVariant = function (t) {
    return !!(t && t.variants && Object.keys(t.variants).length);
  };

  /* ---- 跨级开放档降权（2026-11-16 通用性开放）--------------------------
   * instantiate.roleAllows 判 'derived' 的模板（非本角色原生、但 fitness.matrix
   * 允许）现在可入池，但权重乘 DERIVED_W：月度构成仍以本角色原生事务为主，
   * 跨级事务少量穿插——科员偶尔碰到处长/局长视角的同一件事，
   * 处置方式随姿态句变化（用户原话「同一个事务，不同级别都能做」）。 */
  P.DERIVED_W = 0.10;
  P.isDerived = function (s, t, pid) {
    var I2 = ST.svc && ST.svc.inst;
    return !!(I2 && I2.roleAllows && I2.roleAllows(s, t, pid) === 'derived');
  };
  /* 模板出池总权重：变体族提升 × 跨级降权（抽卡、保底席位、兜底补回统一用它） */
  P.weightOf = function (s, t, pid) {
    var w = P.isVariant(t) ? P.VARIANT_BOOST : 1;
    /* 跨月业务与合法立项入口提高抽取机会，仍通过原有职责、冷却和来源闸门。 */
    w *= P.crossMonthWeight(t, s);
    if (t.situationPilot) w *= ({ county: 3, city: 5, province: 5, central: 12 }[(s.post && s.post.band) || 'county'] || 3);
    /* 项目状态权重（第五步第二层）：停滞越久越容易被推上台面。 */
    w *= P.projStateWeight(t, s);
    if (P.isDerived(s, t, pid)) w *= P.DERIVED_W;
    /* 科室取向系数（配比池）：本职题材抬高、其余按配比摊、层级越高越平。
     * 只乘权重不改资格——与来源配额、冷却、角色闸门全部正交。 */
    var SEC = ST.cfg.secRatio;
    if (SEC) w *= SEC.coefOf(s, t);
    return w;
  };
  P.CROSS_MONTH_BOOST = 2;
  P.PROJECT_ENTRY_BOOST = 4; /* 合法立项每个适岗条线只有一个入口，单独提高机会 */
  P.crossMonthWeight = function (t, s) {
    if (t && (t.opts || []).some(function (o) { return o.startProject && o.startProject.approved; }))
      return P.PROJECT_ENTRY_BOOST * ST.svc.project.opportunity(s).entryWeight;
    return t && t.crossMonthRoot ? P.CROSS_MONTH_BOOST : 1;
  };

  /* ---- 项目状态权重（第五步第二层：分支事件）--------------------------
   * 声明 projState 的模板按项目状态给抽取权重：
   *   · stagnant：停滞越久权重越高——attempt 每多一次 ×1.5，封顶 ×3
   *     （世界对「拖着不办」的反应要能被玩家感知到）；
   *   · risky/solid/poorSettle：状态存在即给 1，不额外加压——
   *     它们的出现本身由闸门保证，不该挤占日常构成。 */
  P.projStateWeight = function (t, s) {
    if (!t || !t.projState || t.projState !== 'stagnant') return 1;
    var PJ = ST.svc && ST.svc.project;
    if (!PJ) return 1;
    var p = PJ.stateFor(s, t.projState, t.projFamily);
    if (!p) return 1;
    return Math.min(3, 1 + 0.5 * Math.max(0, (p.attempt || 2) - 2));
  };

  /* ---- 抽 n 张：纯随机 + 防重复 + 来源配额（用户 2026-11-10）----
   * 删策略权重（来源 1/sqrt 回拉、职级偏置、世界轴、分管加权、近期惩罚）——
   * 用户口径「除衍生/关联外纯随机，被搁置的增加一点被选中的概率，不要策略填充」。
   * 保留三样：① 放一放出池（dropRate）；② 少玩优先（防重复，非策略）；
   * ③ 单来源硬上限 ≤ 1/3（6 席 → 每来源最多 2 件，用户 2026-11-10 定稿）。
   * ④ 变体族加权提升 + 保底席位（2026-11-16，见上）。 */
  P.draw = function (s, n, list, pid) {
    n = n || 6;
    var rng = ST.svc.rng.stream(s, 'draw');
    /* 投放循环入口算一次身份，循环内逐模板不再重算 describe（性能） */
    var id = pid || (ST.svc.office && ST.svc.office.describe(s));
    var pool = P.pushable(s, list, id);

    /* 跨级开放档每轮上限（2026-11-16 通用性开放配套）：
     * 本角色原生事务始终是月度主体，跨级档少量穿插。与「单来源 ≤ 1/3」
     * 同一设计哲学：draw(s,n) 一轮内 derived 最多 max(1, ⌊n/4⌋) 件
     * （8 张抽 2 件；drawByScope 分两路各算各的，月度合计仍 ≤ ~1/4）。 */
    var derCap = Math.max(1, Math.floor(n / 4));
    var isDer = function (t) { return P.isDerived(s, t, id); };

    /* 原生档推量不足即触发回收：按「最久没出现」排，**原生档排前、跨级档垫底**——
     * 先回收本角色原生模板（含已玩满的），跨级档只补余量。
     * 否则原生池小（县长仅 31 张×maxPlays2）会先耗尽，派生档把月度构成整个带偏
     * （60 月仿真实测：不设防时县长跨级档占比冲到 75.8%）。 */
    var natPush = 0;
    pool.forEach(function (t) { if (!isDer(t)) natPush++; });
    if (pool.length < n || natPush < n - derCap) {
      var all = ST.svc.inst.pickable(s, list, id);
      var now = P.monthIndex(s);
      var lastOf = function (t) {
        var v = P.lastSeen(s, t.id);
        return (v == null) ? -99999 : v;
      };
      var fresh = all.filter(function (t) { return (now - lastOf(t)) >= P.COOL; });
      var src = (fresh.length >= n ? fresh : all).slice();
      var natL = src.filter(function (t) { return !isDer(t); });
      var derL = src.filter(function (t) { return isDer(t); });
      var byLast = function (a, b) { return lastOf(a) - lastOf(b); };
      natL.sort(byLast); derL.sort(byLast);
      var ranked = natL.concat(derL);
      if (ranked.length) pool = ranked;
    }

    /* 单来源上限：按用户 2026-11-12 定稿的 4:1:1:2 配额（本部门4/跨部门1/上级1/民生2，
     * 合计 8）。上游来源池真的只剩一种时才放行，不会把名额饿空。 */
    var scored = pool.map(function (t) {
      var k = (s.evSkip && s.evSkip[t.id]) || 0;
      if (k > 0 && rng.next() < P.dropRate(t, k)) return null;      // 被放掉的这次不出
      var rarity = (t.factFill || P.isEntryTpl(t)) ? 1 : 1 / (1 + P.played(s, t.id));  // 入口卡同 factFill：不因复用衰减（政绩唯一入口，2026-12-13）
      return { t: t, w: rarity * (0.85 + 0.3 * rng.next()) * P.weightOf(s, t, id), _der: isDer(t) };
    }).filter(Boolean);

    if (scored.length < n) {
      /* 放一放把池子放空了，兜底补回（原生档优先） */
      var rest = pool.filter(function (t) {
        return !scored.some(function (x) { return x.t.id === t.id; });
      });
      rest.sort(function (a, b) { return (isDer(a) ? 1 : 0) - (isDer(b) ? 1 : 0); });
      rest.forEach(function (t) {
        if (scored.length >= n) return;
        scored.push({ t: t, w: 0.5 * P.weightOf(s, t, id), _der: isDer(t) });
      });
    }

    /* 加权不重复抽样（带单来源上限 + 跨级档上限） */
    var picks = [];
    var srcUsed = {};
    var derUsed = 0;
    /* 保底席位：候选里有变体族时先锁定 1 张（仍守来源额度），再走常规加权抽其余。
     * 只在 n>=1 且确有变体族候选且该来源未达本轮上限时生效，绝不挤占 4:1:1:2 配额。 */
    if (n >= 1) {
      var vCands = scored.filter(function (x) {
        var kk = P.sourceOf(s, x.t, id);
        return P.isVariant(x.t) && (srcUsed[kk] || 0) < P.srcCap(kk, n, s);
      });
      if (vCands.length) {
        var vTot = vCands.reduce(function (a, x) { return a + x.w; }, 0);
        var vr = rng.next() * (vTot || 1), vAcc = 0, vPick = vCands[vCands.length - 1];
        for (var vi = 0; vi < vCands.length; vi++) {
          vAcc += vCands[vi].w;
          if (vr <= vAcc) { vPick = vCands[vi]; break; }
        }
        picks.push(vPick.t);
        if (vPick._der) derUsed++;
        var vSource = P.sourceOf(s, vPick.t, id);
        srcUsed[vSource] = (srcUsed[vSource] || 0) + 1;
        var vAt = scored.indexOf(vPick);
        if (vAt >= 0) scored.splice(vAt, 1);
      }
    }
    while (picks.length < n && scored.length) {
      /* 已达上限的来源先从候选里摘出去；若摘完就空了（本轮候选里再没有
       * 「还有额度」的来源），宁可少抽几张——绝不退回全量候选硬抽超上限来源
       * （那正是跨部门/上级被反复抽超的根因：来源池偏科时兜底会把跨部门撑过量）。
       * 缺的由补池/月度名额兜底从别的来源补上。
       * 跨级档同理：达 derCap 后只在原生候选里续抽；原生候选真的没有了
       * 才放行跨级档（饿死兜底，宁多勿缺）。 */
      var hasNat = scored.some(function (x) { return !x._der; });
      var cands = scored.filter(function (x) {
        var k = P.sourceOf(s, x.t, id);
        if ((srcUsed[k] || 0) >= P.srcCap(k, n, s)) return false;
        if (x._der && derUsed >= derCap && hasNat) return false;
        return true;
      });
      if (!cands.length) break;
      var tot = cands.reduce(function (a, x) { return a + x.w; }, 0);
      var r = rng.next() * tot, acc = 0, pick = cands[cands.length - 1];
      for (var i = 0; i < cands.length; i++) {
        acc += cands[i].w;
        if (r <= acc) { pick = cands[i]; break; }
      }
      picks.push(pick.t);
      if (pick._der) derUsed++;
      var pickSource = P.sourceOf(s, pick.t, id);
      srcUsed[pickSource] = (srcUsed[pickSource] || 0) + 1;
      var at = scored.indexOf(pick);
      if (at >= 0) scored.splice(at, 1);
    }
    return picks;
  };

  /* ---- 覆盖度诊断（跑批用）---- */
  P.diag = function (s, list) {
    var all = ST.svc.inst.pickable(s, list);
    var push = P.pushable(s, list);
    return {
      role: ST.svc.inst.roleOf(s),
      lv: s.lv,
      gate: ST.svc.inst.gateOf(s.lv || 0),
      pickable: all.length,
      pushable: push.length,
      played: Object.keys(s.evPlayed || {}).length
    };
  };

  ST.svc = ST.svc || {};
  ST.svc.pool = P;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
