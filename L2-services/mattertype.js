/* ============================================================================
 * L2-services / mattertype.js —— 统一事务模型：类型定义层（重构第一波·第 2 步）
 * ----------------------------------------------------------------------------
 * 设计稿《事务系统重构设计稿》（定稿 2026-12-11）第二节：
 *   事务类型 = 节点序列 + 实情先验 + 线索词汇 + 事件钩子；
 *   实例 = 类型 + 掷出的实情 + 选择史；单节点事务（一次性事件）是多节点事务的退化。
 *
 * 本模块只立「结构层」，不含任何具体文案：
 *   · define/get：类型注册与校验；类型可只写差异，未写字段继承族级默认（高频写全、长尾兜底）。
 *   · rollTruth：实情先验掷点。对事实情三维——测算成色 calc、资金真实度 fund、执行成色 build，
 *     立项时按 类型×层级×规模 掷先验；种子取项目编号（确定性，读档不重掷、同局可复现）。
 *     联动先验：虚测算常伴虚资金（linkage 规则按声明顺序生效）。
 *   · cluesFor：线索词汇读取。玩家看不见真值，只读线索（可研措辞、审计苗头、群众来没来过）；
 *     槽位按 节点×维度×成色档 归档，内容由 L5-content 类型定义填充（第 3 步），本层只管取用。
 *   · MATRIX：结算矩阵（动作 × 实情 → 结果），设计稿第三节定稿表的原样数据化。
 *     第 4 步结算重写时 P.settle 改读这里，旧档位判决路径整段删除。
 *   · exposure：暴露度读写。从零起，虚项目被抢推、折中就累加；事件闸门与年终审计读它。
 *   · hooksOf：事件钩子声明（第一波只落数据结构，闸门换读数在第 4 步接线）。
 *
 * 层级与规模（层级管切面）：先验支持 byBand / bySize 修正表；类型不写则用族默认。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var M = ST.svc.mattertype = {};
  var rng = function () { return ST.svc.rng; };

  /* ---------------- 动作集 ----------------
   * 选项从「判决」改成「动作」。五个动作贯穿所有节点：
   *   verify 核 / condition 折中 / defer 拖 / push 抢推 / conceal 瞒报。
   * conceal 仅在重考卡（blocked 重验）出现，常规节点不给。 */
  var ACTS_BASE = ['verify', 'condition', 'defer', 'push'];
  var ACTS_ALL = ACTS_BASE.concat(['conceal']);
  M.ACTS_BASE = ACTS_BASE;
  M.ACTS_ALL = ACTS_ALL;

  /* 实情三维与成色档：0..1 连续值，阈值切三档。结算矩阵只读 好/差 两列，
   * mid 档落列规则见 matrixColumn。 */
  M.DIMS = ['calc', 'fund', 'build'];
  M.DIM_NAME = { calc: '测算成色', fund: '资金真实度', build: '执行成色' };
  var GOOD_AT = 0.6, BAD_AT = 0.4;

  /* ---------------- 族级默认 ----------------
   * 族按项目 cluster 归类（与 project.js familyOf 同一套映射，第 4 步接线后统一取用）。
   * 族默认只定结构与先验基准，不含文案；类型定义覆盖同名键。 */
  var FAMILY_DEFAULTS = {
    /* 工程基建：执行成色方差大（征地、迁改、施工组织是常见变量） */
    eng: {
      priors: {
        calc: { base: 0.70, spread: 0.18 },
        fund: { base: 0.62, spread: 0.22 },
        build: { base: 0.66, spread: 0.26 }
      }
    },
    /* 产业经济：测算成色最虚（收益按最好情形写是通病） */
    ind: {
      priors: {
        calc: { base: 0.60, spread: 0.26 },
        fund: { base: 0.64, spread: 0.20 },
        build: { base: 0.70, spread: 0.18 }
      }
    },
    /* 民生服务：资金真实度基准偏低（配套资金容易挂在纸上） */
    liv: {
      priors: {
        calc: { base: 0.70, spread: 0.18 },
        fund: { base: 0.56, spread: 0.24 },
        build: { base: 0.70, spread: 0.20 }
      }
    },
    /* 默认（其余簇）：均衡兜底 */
    gen: {
      priors: {
        calc: { base: 0.68, spread: 0.20 },
        fund: { base: 0.64, spread: 0.20 },
        build: { base: 0.68, spread: 0.20 }
      }
    }
  };

  /* 项目链四节点的默认实情维度：立项看测算与资金，建设看资金与执行，
   * 投产看执行，达产看执行与测算（收益兑现）。 */
  var CHAIN_NODES = [
    { id: 'init', label: '立项', dims: ['calc', 'fund'] },
    { id: 'build', label: '开工建设', dims: ['fund', 'build'] },
    { id: 'done', label: '建成投产', dims: ['build'] },
    { id: 'yield', label: '达产见效', dims: ['build', 'calc'] }
  ];

  /* ---------------- 结算矩阵（设计稿第三节定稿表） ----------------
   * 键：动作 → 实情档（good/bad）。结果字段：
   *   advance   true 当月推进 / 'partial' 部分推进 / false 不推进
   *   tier      当期政绩档（poor/pass/good/great）；省略 = 第 4 步按既有口径接线
   *   gapDelta  下一节点间隔修正（月）；省略 = 走基准
   *   exposure  暴露度增量
   *   riskyEvent  冒进事件排队（分支事件闸门换读暴露度前的过渡标记）
   *   idle      白核一月（记不作为苗头）
   *   defused   排雷成功（可修复后重报）
   *   auditRisk 审计风险挂着（远期账单，不随当期政结清）
   *   collapse  直接进烂尾管道
   * conceal 不在常规动作集里，仅重考卡可出，矩阵仍全量给出防漏。 */
  var MATRIX = {
    push: {
      good: { advance: true, tier: 'good', gapDelta: -1, exposure: 0 },
      bad: { advance: true, tier: 'pass', exposure: 2, riskyEvent: true }
    },
    condition: {
      good: { advance: true, tier: 'good', exposure: 0 },
      bad: { advance: 'partial', exposure: 1 }
    },
    verify: {
      good: { advance: false, idle: true },
      bad: { advance: false, defused: true, tier: 'good' }
    },
    defer: {
      good: { advance: false, baseline: true },
      bad: { advance: false, baseline: true }
    },
    conceal: {
      good: { advance: true, exposure: 3, auditRisk: true },
      bad: { advance: false, collapse: true }
    }
  };
  M.MATRIX = MATRIX;

  /* 矩阵解析单一入口（第五波收拢）：动作×落列 → 结算格。
   * 瞒报侥幸推进（conceal×好侧）矩阵未给政绩档，在此统一记差档——
   * 瞒报不该给好政绩。项目链 matrixResult 与一次性事件 oneOffOf 都走这里，
   * 结算语义只此一份；未知动作按拖处理（baseline），不炸。 */
  M.matrixResolve = function (act, col) {
    var res = MATRIX[act] && MATRIX[act][col] || { advance: false, baseline: true };
    if (act === 'conceal' && res.advance === true && !res.tier) {
      res = Object.assign({}, res, { tier: 'poor' });
    }
    return res;
  };

  /* ---------------- 注册与校验 ---------------- */
  var TYPES = {};

  function err(msg) { throw new Error('mattertype: ' + msg); }

  /* 结构校验：缺键、未知动作、未知维度、节点序列为空都当场报错，不静默吞。 */
  function validate(def) {
    if (!def || !def.key) err('类型缺少 key');
    if (TYPES[def.key]) err('类型重复注册：' + def.key);
    if (def.family && !FAMILY_DEFAULTS[def.family]) err('未知族：' + def.family);
    if (def.nodes) {
      if (!(def.nodes.length > 0)) err('节点序列为空：' + def.key);
      var seen = {};
      def.nodes.forEach(function (n) {
        if (!n || !n.id) err('节点缺少 id：' + def.key);
        if (seen[n.id]) err('节点重复：' + def.key + '.' + n.id);
        seen[n.id] = 1;
        if (n.dims) n.dims.forEach(function (d) {
          if (M.DIMS.indexOf(d) < 0) err('节点 ' + n.id + ' 未知实情维度：' + d);
        });
        if (n.acts) n.acts.forEach(function (a) {
          if (ACTS_ALL.indexOf(a) < 0) err('节点 ' + n.id + ' 未知动作：' + a);
        });
      });
    }
    if (def.priors) {
      M.DIMS.forEach(function (d) {
        var pr = def.priors[d];
        if (pr === undefined) return;
        if (typeof pr !== 'object') err('先验须为对象：' + def.key + '.' + d);
        if (pr.base !== undefined && (pr.base < 0 || pr.base > 1)) err('先验 base 越界：' + def.key + '.' + d);
        if (pr.spread !== undefined && (pr.spread < 0 || pr.spread > 0.5)) err('先验 spread 越界：' + def.key + '.' + d);
      });
      (def.priors.linkage || []).forEach(function (lk, i) {
        if (M.DIMS.indexOf(lk.from) < 0 || M.DIMS.indexOf(lk.to) < 0) err('联动维度未知：' + def.key + '.linkage[' + i + ']');
        if (lk.below === undefined || lk.shift === undefined) err('联动缺 below/shift：' + def.key + '.linkage[' + i + ']');
      });
    }
  }

  /* 注册类型。def 可只写差异：nodes/priors/clues/hooks 未写的键逐项继承族默认。 */
  M.define = function (def) {
    validate(def);
    TYPES[def.key] = def;
    return def;
  };

  M.has = function (key) { return !!TYPES[key]; };
  M.list = function () { return Object.keys(TYPES); };

  /* 取类型（已合并族默认）。未注册的类型回落族默认（familyOf 由调用方给出），
   * 保证长尾簇在类型收割完成前也能走新结算。 */
  M.get = function (key, family) {
    var def = TYPES[key];
    var fam = FAMILY_DEFAULTS[(def && def.family) || family || 'gen'] || FAMILY_DEFAULTS.gen;
    if (!def) {
      return {
        key: key || '(族默认)', family: family || 'gen', inherited: true,
        nodes: CHAIN_NODES.map(function (n) { return { id: n.id, label: n.label, dims: n.dims.slice() }; }),
        priors: copyPriors(fam.priors), clues: {}, hooks: {}
      };
    }
    /* 先验逐维合并：类型写了该维用类型的，没写的继承族默认；联动规则整表继承或覆盖 */
    var merged = copyPriors(fam.priors);
    if (def.priors) {
      M.DIMS.forEach(function (d) {
        if (def.priors[d]) merged[d] = {
          base: def.priors[d].base, spread: def.priors[d].spread,
          byBand: def.priors[d].byBand || null, bySize: def.priors[d].bySize || null
        };
      });
      if (def.priors.linkage) merged.linkage = def.priors.linkage.map(function (lk) {
        return { from: lk.from, to: lk.to, below: lk.below, shift: lk.shift };
      });
    }
    return {
      key: def.key, family: def.family || family || 'gen',
      session: def.session || '',
      nodes: def.nodes || CHAIN_NODES.map(function (n) { return { id: n.id, label: n.label, dims: n.dims.slice() }; }),
      priors: merged,
      clues: def.clues || {},
      hooks: def.hooks || {}
    };
  };

  function copyPriors(p) {
    var out = {};
    M.DIMS.forEach(function (d) {
      if (p[d]) out[d] = { base: p[d].base, spread: p[d].spread,
        byBand: p[d].byBand || null, bySize: p[d][ 'bySize' ] || null };
    });
    out.linkage = (p.linkage || []).map(function (lk) {
      return { from: lk.from, to: lk.to, below: lk.below, shift: lk.shift };
    });
    return out;
  }

  /* ---------------- 实情先验掷点 ----------------
   * 种子 = hash(项目编号 | 类型键)：同项目同类型永远同实情；读档、重开均复现。
   * 层级与规模修正（层级管切面）：byBand/bySize 给出的是 base 平移量，缺省为 0。 */
  M.rollTruth = function (typeKey, projectId, opts) {
    opts = opts || {};
    var def = M.get(typeKey, opts.family);
    var seed = rng().hash((projectId || '') + '|' + (typeKey || ''));
    var r = rng().at(seed, 'matterTruth');
    var band = opts.band || 'county';
    var sizeKey = Number(opts.size) >= 2 ? '2.0' : '1.5';
    var truth = {};
    M.DIMS.forEach(function (d) {
      var pr = def.priors[d] || { base: 0.66, spread: 0.2 };
      var base = pr.base;
      if (pr.byBand && pr.byBand[band] !== undefined) base += pr.byBand[band];
      if (pr.bySize && pr.bySize[sizeKey] !== undefined) base += pr.bySize[sizeKey];
      /* 均匀离散：base ± spread，越界截断到 0..1 */
      var v = base + (r.next() * 2 - 1) * pr.spread;
      truth[d] = Math.max(0, Math.min(1, v));
    });
    /* 联动先验：按声明顺序生效（虚测算常伴虚资金） */
    (def.priors.linkage || []).forEach(function (lk) {
      if (truth[lk.from] < lk.below) {
        truth[lk.to] = Math.max(0, Math.min(1, truth[lk.to] + lk.shift));
      }
    });
    return truth;
  };

  /* 成色档：≥0.6 好 / ≤0.4 差 / 其余中。 */
  M.bandOf = function (v) { return v >= GOOD_AT ? 'good' : v <= BAD_AT ? 'bad' : 'mid'; };

  /* 结算矩阵落列：矩阵只有 好/差 两列，mid 档按动作分流——
   *   push 抢推对 mid 按实情差处理（成色平平还抢推，虚的部分照样埋雷）；
   *   其余动作 mid 走好侧（不吃暴露加成，也不给抢推绿灯）。 */
  M.matrixColumn = function (act, band) {
    if (band === 'bad') return 'bad';
    if (act === 'push' && band === 'mid') return 'bad';
    return 'good';
  };

  /* ---------------- 压的传导链（第四波）：领导催办 → 赶工折损实情 ----------------
   * 设计稿第四节：领导催进度→承办者赶工→工序质量降→项目实情变差→暴露度涨→烂尾等着。
   * 催办把「工序质量降」折算成实情折损：有效真值 = 声明真值 − pressShift
   * （各维同减，夹到 0..1）。项目链 matrixResult 读有效真值——催得越狠，
   * 实情档越差，矩阵自己把暴露和烂尾算出来，不需要另写一套判决。 */
  M.effectiveTruth = function (truth, shift) {
    if (!shift) return truth;
    var out = {};
    M.DIMS.forEach(function (d) {
      out[d] = Math.max(0, Math.min(1, ((truth && truth[d]) || 0) - shift));
    });
    return out;
  };

  /* 节点实情档：取该节点相关维度中最差的一档（一条短板就足以出事）。 */
  M.truthBandAt = function (def, nodeId, truth) {
    var node = null;
    (def.nodes || []).forEach(function (n) { if (n.id === nodeId) node = n; });
    var dims = node && node.dims && node.dims.length ? node.dims : M.DIMS;
    var worst = 'good', rank = { good: 0, mid: 1, bad: 2 };
    dims.forEach(function (d) {
      if (rank[M.bandOf(truth[d] || 0)] > rank[worst]) worst = M.bandOf(truth[d] || 0);
    });
    return worst;
  };

  /* ---------------- 线索词汇 ----------------
   * 槽位结构：clues[节点id][维度][成色档] = [线索文案…]。玩家只见线索不见真值。
   * 内容由 L5-content 填充（第 3 步）；本层只按档取用，空槽返回空数组。 */
  M.cluesFor = function (def, nodeId, dim, truthBand) {
    var node = def.clues && def.clues[nodeId];
    var pool = node && node[dim] && node[dim][truthBand];
    return pool || [];
  };

  /* ---------------- 动作集 ----------------
   * 常规节点四动作；重考卡（blocked）追加 conceal。类型可按节点收窄动作集。 */
  M.actsOf = function (def, nodeId, blocked) {
    var node = null;
    (def.nodes || []).forEach(function (n) { if (n.id === nodeId) node = n; });
    var acts = (node && node.acts) ? node.acts.slice() : ACTS_BASE.slice();
    if (blocked && acts.indexOf('conceal') < 0) acts.push('conceal');
    return acts;
  };

  /* ---------------- 动作↔档位反推（第四波收拢为单一真源） ----------------
   * 选项未显式声明动作时，按旧四档语义反推：verify=守规矩(great)/
   * condition=折中(good)/defer=拖(pass)/push=冒进(poor)/conceal=瞒报(poor)。
   * 项目链与一次性事件共用同一张表，不再各写一份。 */
  M.TIER_ACT = { great: 'verify', good: 'condition', pass: 'defer', poor: 'push' };
  M.ACT_TIER = { verify: 'great', condition: 'good', defer: 'pass', push: 'poor', conceal: 'poor' };

  /* ---------------- 一次性事件结算（第四波：单节点退化情形） ----------------
   * 与项目链 matrixResult 同一套矩阵，投到单节点上：
   *   实情按 实例编号×类型键 确定性掷（同实例各选项共享同一真值，重开不重掷），
   *   实情档取办理节点相关维度最差档；动作×实情档查矩阵得结果。
   * 结果档映射（对齐设计稿第三节矩阵的一次性事件退化；2026-12-13 用户裁定：
   *   政绩随事件按决定类型结算，矩阵不再清零/折减政绩）：
   *   verify×好侧 → 白核 idle（合格档，不作为苗头已撤——核实没问题不是不作为）；
   *   verify×差侧 → 排雷 defused（良好档，可修复后重报）；
   *   condition×好侧 → 良好档；×差侧 → 部分推进 partial（合格档、暴露+1、审查+1）；
   *   defer → 基准 baseline（合格档，停滞拉长口径不变）；
   *   push×好侧 → 良好档；×差侧（含 mid）→ 合格档、暴露+2、冒进事件排队；
   *   conceal×好侧 → 侥幸推进记差档（瞒报不给好政绩）、暴露+3、审计风险挂着；
   *   conceal×差侧 → 烂尾 collapse（差档+纪律，纪律由既有违规流程记）。
   * 暴露度对一次性事件映射为审查风险增量（远期账单口径），结果随 Δ 记档备查。
   * 返回 { act, band, col, truth, tier, exposure, review, idle, defused, partial,
   *        baseline, riskyEvent, auditRisk, collapse }。 */
  M.oneOffOf = function (typeKey, uid, act, opts) {
    opts = opts || {};
    var def = M.get(typeKey, opts.family);
    var truth = M.rollTruth(typeKey, uid, { family: opts.family, band: opts.band, size: opts.size });
    /* 实情修正（领导端·交办）：僚属靠谱度折算的执行修正，各维同加——靠谱的人
     * 办得细，实情向好看；不靠谱的反之。与项目链 pressShift 同族：都是
     * 「有效真值 = 声明真值 ± 修正」，矩阵自己把暴露和烂尾算出来。 */
    if (typeof opts.shift === 'number' && opts.shift) {
      M.DIMS.forEach(function (dm) {
        truth[dm] = Math.max(0, Math.min(1, truth[dm] + opts.shift));
      });
    }
    var nodeId = opts.node || 'handle', node = null;
    (def.nodes || []).forEach(function (n) { if (n.id === nodeId) node = n; });
    if (!node && def.nodes && def.nodes.length) node = def.nodes[def.nodes.length - 1];
    var band = M.truthBandAt(def, node && node.id, truth);
    var col = M.matrixColumn(act, band);
    /* 结算语义查矩阵单一入口（第五波收拢）：tier/exposure/各结果标记全部
     * 来自 matrixResolve，本函数只补一次性事件自己的审查线索记账。 */
    var cell = M.matrixResolve(act, col);
    var out = { act: act, band: band, col: col, truth: truth,
      tier: cell.tier || 'pass', exposure: cell.exposure || 0, review: 0,
      idle: !!cell.idle, defused: !!cell.defused, partial: cell.advance === 'partial',
      baseline: !!cell.baseline,
      riskyEvent: !!cell.riskyEvent, auditRisk: !!cell.auditRisk, collapse: !!cell.collapse };
    /* 审查线索记账（一次性事件口径）：部分推进记苗头；白核不记（2026-12-13
     * 用户裁定：核实没问题不是不作为）。冒进、瞒报侥幸递增不变。 */
    if (out.partial) out.review = 1;
    if (out.riskyEvent) out.review = 2;
    if (out.auditRisk) out.review = 3;
    return out;
  };

  /* ---------------- 拟稿实情（第三波：会议审议的承办端） ----------------
   * 审议类事务进会前，先按 实例编号×类型键 掷拟稿节点的 calc 先验（确定性，
   * 同一事务重开预览不重掷），再按所选动作修正：
   *   verify 核实上浮（真问题被提前摆上台面）、condition 折中略降、
   *   defer 不动、push 抢推大幅下浮（写虚赶工是通病）。
   * 返回 {act, band, truth, clue}：clue 是拟稿端线索（玩家只见线索不见真值），
   * 供会议上下文与追责引用；类型未声明 draft 线索时 clue 为空串。 */
  var DRAFT_ADJ = { verify: 0.12, condition: -0.04, defer: 0, push: -0.14 };
  M.draftOf = function (s, ins, opt) {
    var typeKey = (ST.content.eventTypeOf && ST.content.eventTypeOf(ins.tplId)) || '';
    var def = M.get(typeKey, 'gen');
    /* 只对声明会议程序的类型生效（第三波：deliberation）；其余类型返回 null。 */
    if (!def.session) return null;
    var seed = rng().hash((ins.uid || '') + '|draft|' + (typeKey || ''));
    var r = rng().at(seed, 'draftTruth');
    var pr = def.priors.calc || { base: 0.66, spread: 0.2 };
    var act = (opt && opt.act) || '';
    var truth = Math.max(0, Math.min(1,
      pr.base + (r.next() * 2 - 1) * pr.spread + (DRAFT_ADJ[act] || 0)));
    var band = M.bandOf(truth);
    var pool = M.cluesFor(def, 'draft', 'calc', band);
    return { act: act, band: band, truth: truth, clue: pool.length ? pool[0] : '' };
  };

  /* ---------------- 暴露度 ----------------
   * 挂在项目对象上（p.exposure），从零起、只增不减（排雷走 defused，不回退暴露）。 */
  M.exposureOf = function (p) { return p && p.exposure || 0; };
  M.addExposure = function (p, n) {
    if (!p) return 0;
    p.exposure = M.exposureOf(p) + (n || 0);
    return p.exposure;
  };

  /* ---------------- 事件钩子 ----------------
   * 第一波只落数据结构：exposureGate 冒进/审计阈值（分支事件闸门换读数在第 4 步接线）。
   * 类型未声明时用族默认阈值。 */
  var HOOK_DEFAULTS = { exposureGate: { risky: 4, audit: 6 } };
  M.hooksOf = function (def) {
    var gate = (def && def.hooks && def.hooks.exposureGate) || HOOK_DEFAULTS.exposureGate;
    return { exposureGate: { risky: gate.risky, audit: gate.audit } };
  };

})(typeof window !== 'undefined' ? window.ST : global.ST);
