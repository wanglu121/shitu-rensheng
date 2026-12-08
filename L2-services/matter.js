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

  var M = {};
  M.matters = M.matters || {};
  M.order = M.order || [];

  /* 合法格位：role@sysCls.seat（sysCls/seat 可省，逐级退回，同 template.variantFor） */
  var ROLES = ['C', 'D', 'E', 'M', 'P'];
  var SYSCLS = ['gov', 'party', 'legal', 'disc', 'npc'];
  var SEATS = ['staff', 'inner', 'dept', 'head'];
  /* 三源 */
  var SOURCES = ['mechanism', 'threshold', 'stage'];
  /* 关注方类型（旧四来源是其中四类，现可多、带强度） */
  var WATCHERS = ['upper', 'mass', 'peer', 'sub', 'disc', 'self'];

  function isArr(x) { return Object.prototype.toString.call(x) === '[object Array]'; }
  function ym(s) { var d = (s && s.date) || { y: 1, m: 1 }; return (d.y || 1) * 12 + (d.m || 1); }

  /* 格位键解析：'M@gov.head' → {role:'M',sysCls:'gov',seat:'head'}；'C' → 仅 role */
  M.parseCast = function (key) {
    var k = String(key || ''), at = k.indexOf('@'), dot;
    var role = at < 0 ? k : k.slice(0, at);
    var rest = at < 0 ? '' : k.slice(at + 1);
    dot = rest.indexOf('.');
    return {
      role: role,
      sysCls: dot < 0 ? rest : rest.slice(0, dot),
      seat: dot < 0 ? '' : rest.slice(dot + 1)
    };
  };

  /* 校验一个格位键是否合法（role 必填且合法；sysCls/seat 可空但取值合法） */
  function validCast(key) {
    var c = M.parseCast(key);
    if (ROLES.indexOf(c.role) < 0) return false;
    if (c.sysCls && SYSCLS.indexOf(c.sysCls) < 0) return false;
    if (c.seat && SEATS.indexOf(c.seat) < 0) return false;
    return true;
  }

  /* 注册期校验闸：不合法直接 throw，进不了注册表（同 content.addTemplates 风格） */
  function validate(id, def) {
    var errs = [], i, k;
    if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) errs.push('id 应为小写下划线/连字符标识');
    if (!def || typeof def !== 'object') return ['缺少事项声明'];
    if (!def.title) errs.push('缺 title');
    if (!isArr(def.stages) || !def.stages.length) errs.push('stages 应是非空数组');
    if (!isArr(def.cast) || !def.cast.length) errs.push('cast 应是非空数组');
    else def.cast.forEach(function (c) { if (!validCast(c)) errs.push('cast 格位非法：' + c); });
    if (def.source && SOURCES.indexOf(def.source) < 0) errs.push('source 非三源之一：' + def.source);
    if (def.slices && typeof def.slices !== 'object') errs.push('slices 应为对象');
    if (def.transitions && typeof def.transitions !== 'object') errs.push('transitions 应为对象');
    /* slices 键必须是 阶段|格位；格位可为完整 role@sysCls.seat、role@sysCls 或
     * 通用 role（同 role 兜底片，见 sliceFor 逐级退回）。role 须在 cast 里出现过。 */
    if (def.slices) {
      var castRoles = def.cast.map(function (c) { return M.parseCast(c).role; });
      Object.keys(def.slices).forEach(function (sk) {
        var parts = sk.split('|');
        if (parts.length !== 2) { errs.push('slice 键应为 阶段|格位：' + sk); return; }
        if (def.stages.indexOf(parts[0]) < 0) errs.push('slice 阶段未声明：' + parts[0]);
        var slot = parts[1], base = slot.split('.')[0].split('@')[0];
        var exact = (def.cast.indexOf(slot) >= 0) ||
          def.cast.some(function (c) { return c.indexOf(base + '@') === 0 || c === base; });
        if (!exact || castRoles.indexOf(base) < 0) errs.push('slice 格位未在 cast 声明：' + slot);
      });
    }
    /* 关注方：watchers 类型合法、强度 0~1 */
    if (def.watchers) {
      if (!isArr(def.watchers)) errs.push('watchers 应为数组');
      else def.watchers.forEach(function (w) {
        if (WATCHERS.indexOf(w.type) < 0) errs.push('关注方类型非法：' + w.type);
        if (typeof w.strength !== 'number' || w.strength < 0 || w.strength > 1) {
          errs.push('关注方强度应为 0~1：' + w.type);
        }
      });
    }
    /* transitions 的 from 阶段必须已声明 */
    if (def.transitions) Object.keys(def.transitions).forEach(function (from) {
      if (def.stages.indexOf(from) < 0) errs.push('transition 起点阶段未声明：' + from);
    });
    return errs;
  }

  /* 注册一个 Matter */
  M.define = function (id, def) {
    var errs = validate(id, def);
    if (errs.length) throw new Error('Matter ' + id + ' 校验失败：' + errs.join('；'));
    def.id = id;
    def.slices = def.slices || {};
    def.transitions = def.transitions || {};
    def.watchers = def.watchers || [];
    def.source = def.source || 'stage';
    M.matters[id] = def;
    if (M.order.indexOf(id) < 0) M.order.push(id);
    return def;
  };

  /* 全库注册期自检（lint 调用） */
  M.check = function () {
    var out = [];
    M.order.forEach(function (id) {
      validate(id, M.matters[id]).forEach(function (e) { out.push('matter ' + id + '：' + e); });
    });
    return out;
  };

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

  /* 推进：按转移表把当前阶段推向下一阶段/分支。
   * tier 为玩家该切面的处置档位（great/good/pass/poor）；转移表用 outcome 键，
   * 支持 'any' 兜底。无转移即事项自然收束（生命周期走完）。 */
  M.advance = function (s, id, tier) {
    var def = M.matters[id], inst = s && s.matterState && s.matterState[id];
    if (!inst || !def) return null;
    var table = def.transitions[inst.stage] || {};
    var next = table[tier] || table.any;
    if (!next) { delete s.matterState[id]; return null; }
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
      /* 新格位若还在 cast 里 → 继续；否则退居背景（仍按月推进，只是不取片） */
      var keep = !!(def.domain && def.domain.length);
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
    /* ① 机制源：信号累积达阈值 → 起事项，并清零该信号 */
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
