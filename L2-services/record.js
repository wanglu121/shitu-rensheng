/* ============================================================================
 * L2-services / record.js —— 履职档案（账本层 + 履历层）
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-PERSON「履职档案：被世界记住并回收为后果」+ REDESIGN 5.2。
 * 2026-12-09 M1-1 落地。绞杀式第一刀：影子写入，零行为影响。
 *
 * 核心口径（不得违背）：
 *   · 档案 = 现有 s.attrs 的**本体升级、非平行系统**。本刀不造第二套数值——
 *     s.attrs 仍是唯一读点（promote/调动/考核继续读它，零改动）；账本只记录
 *     "效果从哪来、谁在看、什么时候发生、来龙去脉"，供日后按视角投影回读。
 *   · 两层不混：①履历层 = 任职区间（何地何岗位待多久，不记事件流水）；
 *     ②账本层 = 效果的分账/衰减/来源（哪件事让我丢了分，不进履历行）。
 *   · 视角分账：local 本级 / upper 上级 / line 条线——同一效果对不同视角
 *     可有不同归属（真源"谁在看"）；默认 local，调用方可传 opt.lens。
 *   · 时间衰减：条目按发生月衰减，衰减后净值由 projection 查询；本刀不消费，
 *     故对现有结算零影响（M1 后续把考核/晋升/ending 的读点切到 projection）。
 *
 * 事件结算只"发布效果"→ record.post 入账；M1 后续所有系统只读账本投影。
 * 存档向后兼容：老档无 s.record 时由 save.prepare 补空结构，从 postHis 回填履历。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var R = ST.svc.record = {};

  /* 账本条目有效期（月）：超过则投影权重归零，但条目保留（来龙去脉不删）。
   * 真源"时间衰减不是永久一次加减"——半年后的一次加分不该还满额生效。 */
  R.DECAY_MONTHS = 18;
  var LENSES = ['local', 'upper', 'line'];
  var ATTRS = ['pol', 'rep', 'sub', 'net', 'risk', 'health'];

  function ym(s) {
    var d = (s && s.date) || { y: 1, m: 1 };
    return (d.y || 1) * 12 + (d.m || 1);
  }

  /* 初始化：老档补空结构（幂等） */
  R.ensure = function (s) {
    if (!s) return null;
    if (!s.record || typeof s.record !== 'object') {
      s.record = { ledger: [], career: [], annual: [] };
    }
    if (!Array.isArray(s.record.ledger)) s.record.ledger = [];
    if (!Array.isArray(s.record.annual)) s.record.annual = [];
    if (!Array.isArray(s.record.career)) s.record.career = [];
    return s.record;
  };

  /* 发布效果入账（影子写入，不改 s.attrs）。
   * eff: { attr, delta } 或 { attr:delta, ... }；opt: { lens, source, note, tier }。
   * 一次结算的多个属性效果可逐条调，或传对象批量。 */
  R.post = function (s, eff, opt) {
    if (!s || !eff) return 0;
    R.ensure(s);
    opt = opt || {};
    var lens = LENSES.indexOf(opt.lens) >= 0 ? opt.lens : 'local';
    var now = ym(s), n = 0;
    var pairs = [];
    if (typeof eff === 'object' && typeof eff.attr === 'string') {
      pairs.push([eff.attr, eff.delta]);
    } else if (typeof eff === 'object') {
      Object.keys(eff).forEach(function (k) { pairs.push([k, eff[k]]); });
    }
    pairs.forEach(function (p) {
      var attr = p[0], delta = p[1];
      if (ATTRS.indexOf(attr) < 0 || typeof delta !== 'number' || !delta) return;
      s.record.ledger.push({
        at: now, y: (s.date && s.date.y) || 1, m: (s.date && s.date.m) || 1,
        lens: lens, attr: attr, delta: delta,
        source: opt.source || null, note: opt.note || null, tier: opt.tier || null
      });
      n++;
    });
    /* 账本上限：保留最近 600 条（约 50 年 × 12 条），防止长跑无限膨胀 */
    if (s.record.ledger.length > 600) s.record.ledger.splice(0, s.record.ledger.length - 600);
    return n;
  };

  /* 账本投影：按视角聚合、按时间衰减后的净值（未来考核/晋升/ending 的读点）。
   * 衰减系数 = max(0, 1 - (now - at)/DECAY_MONTHS)；不同视角分开算。
   * 本刀只提供查询，不改变任何现有读点。 */
  R.projection = function (s, lens, attr, atYm) {
    if (!s || !s.record || !Array.isArray(s.record.ledger)) return 0;
    var now = typeof atYm === 'number' ? atYm : ym(s), out = 0;
    s.record.ledger.forEach(function (e) {
      if (lens && e.lens !== lens) return;
      if (attr && e.attr !== attr) return;
      var age = Math.max(0, now - e.at);
      var w = Math.max(0, 1 - age / R.DECAY_MONTHS);
      if (w > 0) out += e.delta * w;
    });
    return Math.round(out * 100) / 100;
  };

  /* 开局口碑锚点（M1-2）：出身覆盖完成后由 engine.newRun 调用。
   * 记下真正的起始 rep（含出身差异），供档案口碑计算。 */
  R.setBase = function (s) {
    if (!s) return;
    R.ensure(s);
    s.record.repBase = (s.attrs && typeof s.attrs.rep === 'number') ? s.attrs.rep : 60;
  };

  /* 档案口碑（盖棺定论读数）：开局锚点 + 账本终身累计，与 attrs.rep 同量纲。
   * 老档无 repBase 时以当前 attrs.rep 为锚（唯一回退，避免突然归零/破坏老档）；
   * 真实新档由 setBase 锚定，此后账本累计与 attrs 各自演化——这正是"档案进化"。 */
  R.reputation = function (s) {
    if (!s || !s.attrs) return 0;
    R.ensure(s);
    var base = typeof s.record.repBase === 'number'
      ? s.record.repBase : (typeof s.attrs.rep === 'number' ? s.attrs.rep : 60);
    return Math.max(0, Math.min(100, Math.round((base + R.lifetime(s, null, 'rep')) * 100) / 100));
  };

  /* 终身累计（盖棺定论口径）：不衰减、按视角求和——结局/盖棺用这个，
   * 而非近 18 月的 projection（真源"档案就是结局"，一生写下的东西不该被
   * 最近几年衰减掉；但日常考核/晋升仍用带衰减的 projection）。 */
  R.lifetime = function (s, lens, attr) {
    if (!s || !s.record || !Array.isArray(s.record.ledger)) return 0;
    var out = 0;
    s.record.ledger.forEach(function (e) {
      if (lens && e.lens !== lens) return;
      if (attr && e.attr !== attr) return;
      out += e.delta;
    });
    return Math.round(out * 100) / 100;
  };

  /* 来龙去脉：查某属性近期条目（按时间倒序，带来源），供 UI/事件回收 */
  R.trace = function (s, attr, lens, limit) {
    if (!s || !s.record || !Array.isArray(s.record.ledger)) return [];
    var out = s.record.ledger.filter(function (e) {
      return (!attr || e.attr === attr) && (!lens || e.lens === lens);
    }).slice().reverse();
    return typeof limit === 'number' ? out.slice(0, limit) : out;
  };

  /* ---- 年度节点（M1-4）----
   * 真源 REDESIGN 5.4：年度考核定级 / 会议 / 班子调整在档案可感知，
   * 给调动/晋升稳定叙事节拍。**无定期会议**：会议只是工具，实际发生才记，
   * 不设固定周期、不阻塞晋升（用户 2026-12-12 口径）。
   * 节点 = 已发生的年度事实，两类：
   *   · 'appraisal' 年度考核定级（每年结算写一条，来自 perfLog/engine.yearEnd）；
   *   · 'personnel' 上级发起考核 / 班子调整窗口（personnelWindow 实际发起才写）。
   * 只记结构化事实，不记事件流水、不改任何触发逻辑。 */
  R.annual = function (s, node) {
    if (!s || !node || typeof node.year !== 'number') return 0;
    R.ensure(s);
    if (!Array.isArray(s.record.annual)) s.record.annual = [];
    /* 同一年同类节点只留一条（年度考核/人事窗口每年各一次），重复写覆盖后值 */
    var i = -1;
    for (var k = 0; k < s.record.annual.length; k++) {
      if (s.record.annual[k].year === node.year && s.record.annual[k].kind === node.kind) { i = k; break; }
    }
    var rec = {
      year: node.year, kind: node.kind,
      band: node.band || null, score: (typeof node.score === 'number' ? node.score : null),
      tier: node.tier || null, called: !!node.called, ok: !!node.ok,
      note: node.note || null
    };
    if (i >= 0) s.record.annual[i] = rec; else s.record.annual.push(rec);
    return 1;
  };
  /* 查年度节点：不传 year 返回全部（按年升序），传 year 只返回该年 */
  R.annualOf = function (s, year) {
    if (!s || !s.record || !Array.isArray(s.record.annual)) return [];
    var out = typeof year === 'number'
      ? s.record.annual.filter(function (n) { return n.year === year; })
      : s.record.annual.slice();
    return out.sort(function (a, b) { return a.year - b.year; });
  };

  /* 履历区间：从 postHis（点）+ 当前 post 合并为连续区间（何地何岗位待多久）。
   * 真源"履历只记任职区间，不记事件流水"。连续相同 title/dept 的相邻点合并。 */
  R.career = function (s) {
    if (!s) return [];
    R.ensure(s);
    var pts = (s.postHis || []).slice();
    var cur = s.post || {};
    if (cur.kind && cur.title) {
      pts.push({ y: (s.date && s.date.y) || 1, m: (s.date && s.date.m) || 1,
        lv: s.lv, band: cur.band, kind: cur.kind, title: cur.title,
        dept: cur.deptName, chief: cur.kind === 'chief', current: true });
    }
    var out = [];
    pts.forEach(function (p) {
      var startY = p.y, startM = p.m || 1;
      var last = out[out.length - 1];
      if (last && last.title === p.title && last.dept === p.dept && last.lv === p.lv) {
        last.endY = startY; last.endM = startM;   /* 连续同岗 → 延长区间 */
        if (p.current) last.current = true;
        return;
      }
      out.push({
        startY: startY, startM: startM, endY: startY, endM: startM,
        lv: p.lv, band: p.band, kind: p.kind, title: p.title,
        dept: p.dept || null, chief: !!p.chief, current: !!p.current
      });
    });
    s.record.career = out;
    return out;
  };

  /* 老档回填：账本从既有 attrs/psvHis 无法还原逐条效果，故账本留空（诚实），
   * 履历从 postHis 回填。真源"从旧记录回填"——能回填的回填，不能的不编造。 */
  R.backfill = function (s) {
    R.ensure(s);
    R.career(s);
    /* M1-4：历史年度考核从 perfLog 回填（有据可查的才填；上级考核结果
     * 旧档无结构化留存，不编造 personnel 节点）。 */
    if (Array.isArray(s.perfLog)) {
      s.perfLog.forEach(function (p) {
        if (p && typeof p.year === 'number') {
          R.annual(s, { year: p.year, kind: 'appraisal',
            score: (typeof p.score === 'number' ? p.score : null), tier: p.band || null,
            note: '年度考核定级（历史回填）' });
        }
      });
    }
  };

  ST.svc = ST.svc || {};
  ST.svc.record = R;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
