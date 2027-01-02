/* ============================================================================
 * L2-services / matter.js —— 事项（Matter）编排器骨架
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线」「关注方模型」「三源生成」+
 *      REDESIGN 5.1 Matter 协议（title/domain/stages/cast/slices/transitions）
 * 2026-12-07 批次3-1 落地。绞杀式：新通道并存，存量三协议(link/derive/follow)不动。
 *
 * 一个 Matter = 一条完整故事线，不是一张卡：
 *   · 多阶段 stages：玩家在不同阶段身份不同（拍板/执行/被调查）；
 *   · 格位 cast：role@sysCls.seat（复用 template.variantFor 同一套键）；
 *   · 切片 slices：职责骨架（affair×seat 动作原型）× 事实血肉（本事项人/钱/地/时限）；
 *   · 转移表 transitions：档位/属性 → 下一阶段或分支（follow/项目链/危机链归并特例）。
 *
 * 三源发生学（事件从世界状态长出来）：
 *   mechanism 机制互动后果 / threshold 状态阈值突破 / stage 事项推进到阶段。
 * 关注方结算学（后果从谁在盯算，不是从标签算）：
 *   发起方 initiator + 关注方 watchers[{type,strength}] + 责任归属 liability；
 *   旧 effect.js 的 source 固定系数降级为兜底基线（信息不足才查）。
 *
 * 世界真理（不得丢）：事项自主生命（玩家不办也按月推进）、处境改变不改写已发生
 * 事实（调动后以新格位继续/退居背景）、条线硬闸/分层/P格等仍由既有模块守。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 架构正位（2026-12-09）：注册表已拆到 L0-config/matter-registry.js（ST.matter），
   * 编排器与注册表共享同一份 matters/order 对象；parseCast/define/check 亦在 L0。
   * 本文件只保留编排逻辑（begin/sliceFor/tick/advance/consequence/generation）。 */
  var R = ST.matter;
  if (!R) throw new Error('L2/matter.js 需要 L0-config/matter-registry.js 先加载');
  var M = ST.svc.matter = ST.svc.matter || {};
  M.matters = R.matters;   /* 共享引用，不拷贝 */
  M.order = R.order;
  M.parseCast = R.parseCast;
  M.define = R.define;
  M.check = R.check;

  function ym(s) { var d = (s && s.date) || { y: 1, m: 1 }; return (d.y || 1) * 12 + (d.m || 1); }

  /* 条线专属 Matter 的岗位守卫（M4 2027-01-02 用户授权加 L2 line 守卫）：
   * 未声明 def.line 的既有 Matter 一律 true（keep 与取片行为和旧版完全一致）；
   * 声明 def.line 的事项只在 lineOf(s)===def.line（且声明 def.sysCls 时
   * sysClsOf(s)===def.sysCls）继续出片。调离→background 退居背景（仍 tick 推进，
   * 不改写已发生事实），调回本条线→onTransfer 自动恢复 background=false。 */
  function lineKeep(s, def) {
    if (!def || !def.line) return true;
    var I = ST.svc && ST.svc.inst;
    if (!I || typeof I.lineOf !== 'function') return true;
    if (I.lineOf(s) !== def.line) return false;
    if (def.sysCls && typeof I.sysClsOf === 'function' && I.sysClsOf(s) !== def.sysCls) return false;
    return true;
  }

  /* ---- 运行时实例：落在 s.matterState，随存档走 ---- */
  M.begin = function (s, id, opt) {
    var def = M.matters[id];
    if (!def) throw new Error('未注册的 Matter：' + id);
    opt = opt || {};
    s.matterState = s.matterState || {};
    s.matterState[id] = {
      stage: def.stages[0],
      at: ym(s),
      tier: {},                 /* 已办切片档位（跨切片共享进度） */
      watchers: (def.watchers || []).map(function (w) { return { type: w.type, strength: w.strength }; }),
      source: def.source,
      domain: def.domain || [],
      background: false,        /* 玩家调动后是否退居背景 */
      initiator: def.initiator || null,
      liability: def.liability || null
    };
    return s.matterState[id];
  };

  M.active = function (s, id) {
    return !!(s && s.matterState && s.matterState[id]);
  };

  /* 取片：按玩家当前格位（role/sysCls/seat）从当前阶段取最贴的切片。
   * 逐级退回：完整键 → 去 seat → 去 sysCls → 仅 role → null（该格位本阶段无切面）。
   * 与 template.variantFor 同构，保证格位语义单一真源。 */
  M.sliceFor = function (s, id, actor) {
    var def = M.matters[id], inst = s && s.matterState && s.matterState[id];
    if (!def || !inst) return null;
    actor = actor || {};
    var stage = inst.stage;
    var tries = [];
    if (actor.role && actor.sysCls && actor.seat) tries.push(stage + '|' + actor.role + '@' + actor.sysCls + '.' + actor.seat);
    if (actor.role && actor.sysCls) tries.push(stage + '|' + actor.role + '@' + actor.sysCls);
    if (actor.role) tries.push(stage + '|' + actor.role);
    for (var i = 0; i < tries.length; i++) {
      if (def.slices[tries[i]]) return { key: tries[i], slice: def.slices[tries[i]], matter: id, stage: stage };
    }
    return null;
  };

  /* ---- 归档（M2-5）：事项收束时留一条案底，供事项页"历史事项归档" ----
   * 真源 REDESIGN 6.2「历史事项归档」。内核原有口径是收束即删实例、不留档
   * （_probe_mattersettle 断言"advance 已收束删除事项"）——此处**不改删除语义**，
   * 只在删除前把一条**轻量摘要**追加到 s.matterLog：活跃判定、取片、结算一律仍读
   * matterState，玩法零影响；归档是纯旁挂记录，丢了也只影响历史展示。
   * 容量上限 LOG_MAX，超限丢最旧——长局（360 月）事项会反复起落，不设上限存档必胀。 */
  M.LOG_MAX = 40;
  M.archive = function (s, id, inst, opt) {
    if (!s || !inst) return null;
    opt = opt || {};
    var def = M.matters[id] || {};
    var stages = def.stages || [];
    var idx = stages.indexOf(inst.stage);
    s.matterLog = s.matterLog || [];
    /* inst.at 缺失（异常老档）时按当前月兜底，避免算出几百个月的假时长 */
    var sinceYm = (typeof inst.at === 'number') ? inst.at : ym(s);
    var entry = {
      id: id,
      title: (typeof def.title === 'string') ? def.title : id,
      stage: inst.stage || '',
      stageIdx: idx,
      stageTotal: stages.length,
      since: sinceYm,
      endY: (s.date && s.date.y) || 1,
      endM: (s.date && s.date.m) || 1,
      months: Math.max(0, ym(s) - sinceYm),
      tier: opt.tier || null,          /* 收束那一步的处置档位；null=非玩家办结 */
      cause: opt.cause || 'concluded',
      watchers: (inst.watchers || []).map(function (w) {
        return { type: w.type, strength: w.strength };
      }),
      source: inst.source || null,
      liability: inst.liability || null,
      domains: (inst.domain || []).slice()
    };
    s.matterLog.push(entry);
    if (s.matterLog.length > M.LOG_MAX) {
      s.matterLog.splice(0, s.matterLog.length - M.LOG_MAX);
    }
    return entry;
  };

  /* ---- M4 A① 文本层记忆（零新数值，2026-12-26 拍板）-----------------------
   * 真源：DESIGN-GAMEPLAY 4.1「态度必须在事件文本里显形」、DESIGN-PERSON 5.3。
   * 口径：不新增好感度/态度值/记忆条目数组，不改 s.people 与 attrs；
   *   只把既有事实——具名人物（s.people）与既往事项（s.matterLog）——
   *   写进当前事项切面的正文，让「有记忆的人」在文本里看得见。
   * 只读纯函数：不消费 rng、不写 state；同局面同事项必得同一句。
   * 无具名人物时返回空串；无既往事项时只写在场句，绝不虚构未发生的事。 */
  function hashStr(x) {
    var h = 5381, i;
    for (i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  var REL_BY_WATCH = {
    upper: ['leader', 'mentor', 'tongmen', 'kin', 'tongxiang', 'friend'],
    peer: ['peer', 'subordinate', 'friend', 'tongxiang'],
    mass: ['subordinate', 'friend', 'tongmen'],
    disc: ['leader', 'subordinate'],
    sub: ['subordinate'],
    self: ['subordinate']
  };
  var REL_LABEL = {
    leader: '领导', mentor: '师长', tongmen: '同门', tongxiang: '同乡',
    friend: '旧友', kin: '亲戚', subordinate: '僚属', peer: '同僚'
  };
  var TIER_MEMO = {
    great: '办得利落', good: '办得稳妥',
    pass: '按规矩过了手', poor: '办得不太顺',
    idle: '搁了一阵'
  };
  M.memoryLine = function (s, matterId) {
    if (!s || !matterId) return '';
    var def = M.matters[matterId], inst = s.matterState && s.matterState[matterId];
    if (!def || !inst) return '';
    var types = {};
    (inst.watchers || def.watchers || []).forEach(function (w) {
      if (w && w.strength > 0) types[w.type] = w.strength;
    });
    var pool = (s.people || []).filter(function (p) {
      return p && p.name && p.alive !== false && !p.fallen;
    });
    if (!pool.length) return '';
    /* 谁在盯 → 优先从对应关系里挑既有 NPC；同强度按声明顺序定，不碰 rng 流 */
    var pref = null, best = -1;
    Object.keys(types).forEach(function (t) {
      var r = REL_BY_WATCH[t] || [];
      if (!r.length || types[t] <= best) return;
      if (pool.some(function (p) { return r.indexOf(p.rel) >= 0; })) {
        pref = r; best = types[t];
      }
    });
    var cand = pref ? pool.filter(function (p) { return pref.indexOf(p.rel) >= 0; }) : pool;
    if (!cand.length) cand = pool;
    var key = String(matterId) + '|' + (s.seed || 1) + '|';
    var who = cand[hashStr(key + cand.map(function (p) { return p.name; }).join(',')) % cand.length];
    var whoTxt = (who.label || REL_LABEL[who.rel] || '关系人') + who.name +
      (who.post ? '（' + who.post + '）' : '');
    /* 既往事项优先取关注方或领域与当前事项重叠的（记忆要对得上人/事），否则取最近一条 */
    var log = Array.isArray(s.matterLog) ? s.matterLog : [];
    var prev = null, latest = null;
    for (var i = log.length - 1; i >= 0; i--) {
      var e = log[i];
      if (!e || e.id === matterId || !e.title) continue;
      if (!latest) latest = e;
      var overlap = (e.watchers || []).some(function (w) { return types[w.type]; }) ||
        (e.domains || []).some(function (d) { return (def.domain || []).indexOf(d) >= 0; });
      if (overlap) { prev = e; break; }
    }
    if (!prev) prev = latest;
    if (prev) {
      return whoTxt + '对「' + prev.title + '」那回' + (TIER_MEMO[prev.tier] || '收了尾') +
        '还记得，这回仍盯着' + def.title + '。';
    }
    return whoTxt + '这回盯着' + def.title + '。';
  };

  /* 推进：按转移表把当前阶段推向下一阶段/分支。
   * tier 为玩家该切面的处置档位（great/good/pass/poor）；转移表用 outcome 键，
   * 支持 'any' 兜底。无转移即事项自然收束（生命周期走完）。 */
  M.advance = function (s, id, tier) {
    var def = M.matters[id], inst = s && s.matterState && s.matterState[id];
    if (!inst || !def) return null;
    var table = def.transitions[inst.stage] || {};
    var next = table[tier] || table.any;
    if (!next) {
      /* 收束前留档（旁挂，不改删除语义）——顺序不可颠倒：删了就读不到实例关注方了。 */
      M.archive(s, id, inst, { tier: tier, cause: 'concluded' });
      delete s.matterState[id];
      return null;
    }
    inst.tier[inst.stage] = tier;
    inst.stage = (typeof next === 'string') ? next : (next.stage || inst.stage);
    if (next && next.watchers) {
      next.watchers.forEach(function (w) {
        var found = inst.watchers.filter(function (x) { return x.type === w.type; })[0];
        if (found) found.strength = w.strength;
        else inst.watchers.push({ type: w.type, strength: w.strength });
      });
    }
    inst.at = ym(s);
    return inst.stage;
  };

  /* 放一放：事项自主推进——玩家不办，切面不再递到面前，但事项仍在世界里走。
   * 按 idle advance 转移（无则自然推进到下一阶段，强度衰减），不结算代价。
   * STAGE_GAP 控制阶段推进节奏（类似 link 链 GAP_MONTHS）：事项不是每月跳一阶段，
   * 否则生命周期太短、玩家的格位窗口还没到事就走完了（真源"事项有自主生命"≠瞬移）。 */
  M.STAGE_GAP = 2;
  M.tick = function (s, id, months) {
    var def = M.matters[id], inst = s && s.matterState && s.matterState[id];
    if (!inst || !def) return null;
    var n = months || 1;
    var now = ym(s);
    /* 间隔按"累计经过月数"算：真实调度每月调一次（n=1）看日期差；
     * 探针/回放直传 n>1 时按 n 累计，便于一次验证多步推进。 */
    var elapsed = (n > 1) ? n : (now - (inst.lastTick || inst.at));
    if (elapsed < M.STAGE_GAP) return inst.stage;
    inst.lastTick = now;
    for (var i = 0; i < n; i++) {
      var table = def.transitions[inst.stage] || {};
      var next = table.idle || table.any;
      inst.watchers.forEach(function (w) { w.strength = Math.max(0, w.strength - 0.05); });
      if (next) {
        inst.tier[inst.stage] = inst.tier[inst.stage] || 'idle';
        inst.stage = (typeof next === 'string') ? next : (next.stage || inst.stage);
      }
    }
    return inst.stage;
  };

  /* 处境改变：调动/晋升后同一事项以新格位继续或退居背景——不改写已发生事实。 */
  M.onTransfer = function (s) {
    if (!s || !s.matterState) return;
    Object.keys(s.matterState).forEach(function (id) {
      var inst = s.matterState[id], def = M.matters[id];
      if (!def || !inst) return;
      /* 新格位若还在 cast 里且满足条线守卫（声明了 line 的事项）→ 继续；
       * 否则退居背景（仍按月推进，只是不取片；调回后本函数重算可恢复） */
      var keep = !!(def.domain && def.domain.length) && lineKeep(s, def);
      inst.background = !keep;
    });
  };

  /* 后果从关注方算（结算学）：谁在盯、盯多紧 → 后果权重，不是标签决定。
   * 真源 DESIGN-MATTER 第18节：上级盯紧→人脉、群众意见→口碑、纪检介入→风险；
   * 强度决定后果权重。旧 effect.js 的 source 固定系数降级为信息不足时的兜底。
   *
   * 量纲（满额，对齐 L0-config/effect.js SRC 表既有量级，不另拍比例）：
   *   upper→net 1.5（bureau.good .7 ~ key.great 1.4）· mass→rep 1.6（people.great 1.6）
   *   peer→net 0.9（cross.good .9）· sub→sub 0.9（own.pass .9）
   *   disc→risk 2.0（key.poor risk 2.0）· self→sub 0.9（本职责任=僚属配合；政绩由选项/项目链产出）
   * 档位方向：poor 负向按真源 poor/great 比（1.33~1.7）取 -1.5，pass +0.2，good/great +1。 */
  var WATCH_MOD = {
    upper: { attr: 'net', full: 1.5 }, mass: { attr: 'rep', full: 1.6 },
    peer: { attr: 'net', full: 0.9 },  sub: { attr: 'sub', full: 0.9 },
    disc: { attr: 'risk', full: 2.0 },  self: { attr: 'sub', full: 0.9 }
  };
  M.WATCH_MOD = WATCH_MOD;   /* 供 lint/探针取用，避免口径两处写 */
  M.consequence = function (s, id, tier, fallback) {
    var inst = s && s.matterState && s.matterState[id];
    var mods = {};
    var sign = (tier === 'poor') ? -1.5 : (tier === 'pass' ? 0.2 : 1);
    if (inst) {
      inst.watchers.forEach(function (w) {
        var m = WATCH_MOD[w.type];
        if (!m || !w.strength) return;
        mods[m.attr] = (mods[m.attr] || 0) + sign * w.strength * m.full;
      });
    }
    /* 四舍五入到 0.01，避免浮点尾数进存档/回执 */
    Object.keys(mods).forEach(function (k) { mods[k] = Math.round(mods[k] * 100) / 100; });
    /* 无关注方建模信息时查兜底表（effect.js source 系数由调用方传入） */
    if (!Object.keys(mods).length && fallback) return fallback;
    return mods;
  };

  /* 三源查询：某 Matter 的发生学类别（机制/阈值/阶段） */
  M.sourceOf = function (id) {
    var def = M.matters[id];
    return def ? def.source : null;
  };

  /* 本月投放： Matter 事项走到玩家格位面前，取一个可投切面。
   * 与 linkage.nextFor 同构、共享"每月至多 1 张额外必办卡"的席位（由 generate 协调）。
   * 概率 MATTER_ODDS 控制节奏（不是每月必有——事项推进有呼吸感）；
   * 玩家格位由 instantiate 的 roleOf/sysClsOf/seatOf 取，格位语义单一真源。 */
  M.MATTER_ODDS = 0.35;
  M.nextFor = function (s) {
    if (!s || !s.matterState || !ST.svc.inst) return null;
    var ids = Object.keys(s.matterState);
    if (!ids.length) return null;
    var I = ST.svc.inst;
    var actor = { role: I.roleOf(s), sysCls: I.sysClsOf(s), seat: I.seatOf(s) };
    /* 公平轮询：多链同时活跃时共享那 1 个额外席，固定遍历顺序会让先 begin 的链
     * 永远先掷骰、后几条饿死（实测 8 链同时 begin 时后 4 条 0 命中）。按月份轮转
     * 起点，让每条链轮流先掷；不改概率、不改卡数，只是机会均分。 */
    var start = ym(s) % ids.length;
    for (var j = 0; j < ids.length; j++) {
      var id = ids[(start + j) % ids.length], inst = s.matterState[id];
      if (!inst || inst.background) continue;   /* 退居背景的不取片 */
      /* 双保险：直改 post / 读档未触发 onTransfer 时也不向非本条线岗位投片 */
      if (!lineKeep(s, M.matters[id])) continue;
      var got = M.sliceFor(s, id, actor);
      if (!got || !got.slice || !got.slice.ref) continue;
      var key = 'matter-roll|' + (s.seed || 1) + '|' + (s.date ? s.date.y : 1) + '|' + (s.date ? s.date.m : 1) + '|' + id;
      var rng = ST.svc.rng ? ST.svc.rng.at(ST.svc.rng.hash(key), 'matter-odds') : null;
      if (rng && rng.next() >= M.MATTER_ODDS) continue;
      /* 同月同事项只投一次 */
      if (s._matterShown === ym(s) + '|' + id) continue;
      return { matterId: id, stage: inst.stage, cast: actor, tplId: got.slice.ref, sliceKey: got.key };
    }
    return null;
  };
  M.markShown = function (s, id) {
    s._matterShown = ym(s) + '|' + id;
  };

  /* ============================================================================
   * 两源生成（真源 DESIGN-MATTER「事件从世界状态长出来」）：
   *   ① mechanism 机制互动后果——玩家做事（办项目/考察干部/结亲）积累信号，达阈值起事项；
   *   ② threshold 世界状态阈值——风险/审查/家庭不睦/地方财政越线，起对应事项。
   * stage 源已由 begin/tick/advance 实现（事项自主推进），此处补齐另两源。
   * 绞杀式：只新增"起事项"的生成入口，不改存量模板/卡数；现有 8 条链作候选载体。
   * 保护：同 Matter 活跃时不重起；每条规则有冷却（月），避免同一状态反复触发。
   * ========================================================================== */
  var GEN = M.generation = {};
  /* 规则表：when(s) 为纯读状态的触发条件；signal 规则另需 kind 匹配；
   * matterId 指向已注册 Matter；cooldown 为月数；minGap 是同类信号起事项的累积阈值。 */
  GEN.rules = [
    /* —— 机制互动后果：玩家办结特定事项 → 世界起新的相关事项 —— */
    { source: 'mechanism', id: 'sup-by-project', kind: 'project', matterId: 'sup-cycle',
      cooldown: 18, minGap: 2 },
    { source: 'mechanism', id: 'cms-by-examine', kind: 'examine', matterId: 'cms-cycle',
      cooldown: 18, minGap: 2 },
    { source: 'mechanism', id: 'criminal-by-justice', kind: 'justice', matterId: 'criminal-cycle',
      cooldown: 24, minGap: 2 },
    /* M1 #5：theme-chain 三示范的两条新 Matter——不造新信号，挂既有机制信号：
     * 一宗地从城建/项目信号长出（land），一次专题议事从上级交办信号长出（meeting）。
     * cooldown 取 24/18 月，确保同一主题不会月月霸占那一个额外必办席。 */
    { source: 'mechanism', id: 'land-by-project', kind: 'project', matterId: 'land-cycle',
      cooldown: 24, minGap: 3 },
    { source: 'mechanism', id: 'meeting-by-examine', kind: 'examine', matterId: 'meeting-cycle',
      cooldown: 18, minGap: 3 },
    /* —— 世界状态阈值：内部量越线 → 爆发为事项 —— */
    /* 阈值经真实跑批校准（60 月实测：risk 12~25、review ~22、env 78、debt/fin≈1）：
     * 线设在正常波动上沿之外、但可达处——避免"永不触发"或"月月触发"两种失衡。 */
    { source: 'threshold', id: 'jsd-by-risk', matterId: 'jsd-cycle', cooldown: 24,
      /* 120 月实测 risk/review 峰值约 30、常态 12~25；线设 26 使长局后期偶发越线
       * （真源"内部量积累过线才爆发"），不会开局即触发、也不会永不触发。 */
      when: function (s) { return (s.attrs && s.attrs.risk >= 26) ||
        (typeof s.reviewRisk === 'number' && s.reviewRisk >= 26); } },
    { source: 'threshold', id: 'pet-by-unrest', matterId: 'pet-cycle', cooldown: 18,
      /* 家庭字段真源在 family.js：quarrel（争吵次数）/ love（配偶感情），无 tension/members */
      when: function (s) { var f = s.family;
        return !!(f && ((f.quarrel || 0) >= 2 || (f.spouse && (f.love || 100) <= 30))); } },
    { source: 'threshold', id: 'pil-by-env', matterId: 'pil-cycle', cooldown: 18,
      /* env 是环境指数，越线是"恶化"=下降（实测常态 78），不是上升 */
      when: function (s) { var e = s.panels && s.panels.env;
        return typeof e === 'number' && e <= 60; } },
    { source: 'threshold', id: 'budget-by-debt', matterId: 'budget-cycle', cooldown: 18,
      /* 债务率口径见 panel.js：县区债务≈财政收入 1~5 倍，越线取 4 倍 */
      when: function (s) { var d = s.panels && s.panels.debt, f = s.panels && s.panels.fin;
        return typeof d === 'number' && typeof f === 'number' && f > 0 && d / f >= 4; } }
  ];

  GEN.check = function () {
    var errs = [], seen = {};
    GEN.rules.forEach(function (r) {
      if (r.source !== 'mechanism' && r.source !== 'threshold')
        errs.push('生成规则 source 非法：' + r.id);
      if (!M.matters[r.matterId]) errs.push('生成规则指向未注册 Matter：' + r.id);
      if (seen[r.id]) errs.push('生成规则 id 重复：' + r.id);
      seen[r.id] = 1;
      if (r.source === 'mechanism' && !r.kind) errs.push('机制规则缺 kind：' + r.id);
      if (r.source === 'mechanism' && typeof r.minGap !== 'number') errs.push('机制规则缺 minGap：' + r.id);
      if (r.source === 'threshold' && typeof r.when !== 'function') errs.push('阈值规则缺 when：' + r.id);
      if (typeof r.cooldown !== 'number') errs.push('生成规则缺 cooldown：' + r.id);
    });
    return errs;
  };

  /* 机制信号：由 markDone 办结时打，累积在 s.matterSignals[kind]。 */
  GEN.signal = function (s, kind) {
    if (!s || !kind) return;
    s.matterSignals = s.matterSignals || {};
    s.matterSignals[kind] = (s.matterSignals[kind] || 0) + 1;
  };

  function canStart(s, r) {
    if (s.matterState && s.matterState[r.matterId]) return false;   /* 活跃不重起 */
    s.matterGenerated = s.matterGenerated || {};
    var last = s.matterGenerated[r.id];
    return typeof last !== 'number' || (ym(s) - last) >= r.cooldown;
  }
  function fire(s, r) {
    M.begin(s, r.matterId);
    /* 发生学标签写进实例：声明的 source 是该事项的"典型来路"，实际由哪源生成
     * 要如实记录（真源"一件事同时有两维标签：怎么来的 + 谁在盯"）。 */
    s.matterState[r.matterId].source = r.source;
    s.matterState[r.matterId].generatedBy = r.id;
    s.matterGenerated = s.matterGenerated || {};
    s.matterGenerated[r.id] = ym(s);
    return r.matterId;
  }

  /* 月度统一生成入口：跑两源，返回本次新起的事项 id 列表。 */
  GEN.generate = function (s) {
    if (!s) return [];
    var out = [];
    /* ① 机制源：信号累积达阈值 → 起事项，并清零该信号。
     * 注意（2026-12-12 体感探针验证后保留原口径）：信号按 kind 共享、先到先得，
     * 同 kind 多链（project→sup/land，examine→cms/meeting）天然互斥轮换——
     * 曾试改为"按规则 id 独立记账"，虽让 meeting 撞见 1→3 次，却使主线链月月活跃、
     * 纯日常蛰伏月归零，破坏四层呼吸感（真源"有蛰伏、机遇、危机、跃迁"）。
     * 按四句准则"好坏而非新旧"，恢复经 67 版验证、体感更优的原机制。 */
    GEN.rules.forEach(function (r) {
      if (r.source !== 'mechanism') return;
      var sig = s.matterSignals && s.matterSignals[r.kind];
      if (typeof sig === 'number' && sig >= r.minGap && canStart(s, r)) {
        out.push(fire(s, r));
        s.matterSignals[r.kind] = 0;
      }
    });
    /* ② 阈值源：状态越线 → 起事项 */
    GEN.rules.forEach(function (r) {
      if (r.source !== 'threshold') return;
      if (r.when(s) && canStart(s, r)) out.push(fire(s, r));
    });
    return out;
  };

  ST.svc = ST.svc || {};
  ST.svc.matter = M;
})((typeof window !== 'undefined' ? window : global).ST =
   (typeof window !== 'undefined' ? window : global).ST || {});
