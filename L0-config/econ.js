/* ============================================================================
 * L0-config / econ.js —— 经济档 T1/T2/T3 定义、地区系数、金额基准、健康恢复花费
 * _src:
 *   · 3.4.3 / P0165、P0167 区域分档（强市强县 T1／普通 T2／欠发达弱势县 T3）与两套系数
 *   · 3.4.6 / P0174（T5）经济档产业画像与开局差异
 *   · 4.3 / P0562（T-salary）年终补贴：地区系数原 全国1.6／T1 1.3／T2 1.0／T3 0.7 三档，2026-12-22 起地方改按经济指标连续映射（真源 salary.yearEnd.regionCoefCont），本表为锚点
 *   · 3.5.13（四）/ P0466（T16）涉案与廉政金额档（按职级三/四档，随经济档缩放）
 *   · 3.5.13（三）/ P0468 发达地区 T1 校准招商投资额
 *   · 3.1.1 / P0061 健康恢复四途径费用（3000／15000）与恢复量
 * ----------------------------------------------------------------------------
 * 口径说明：
 *   · panelCoef 与 salaryCoef 是两套系数（P0167 明文「务必分名，勿混用」）：
 *     panelCoef 缩放面板初值/事件金额/规模，salaryCoef 只缩放月薪基数。
 *   · 金额统一量纲：万元。
 *   · 年终补贴地区系数与上面两套系数都不同：地方按 s.panels 收入/财政连续映射钳[0.65,1.45]，全国部委恒 1.6（真源 salary.js）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 3.4.6 T5：三档产业画像（文字为规格原文，供事件池/模板筛选挂接） */
  var TIERS = [
    {
      key: 'T1',
      label: '发达',
      alias: '经济强市、强县',
      panelCoef: [2, 4],
      salaryCoef: 1.3,
      subsidyRegionCoef: 1.3,
      envTendency: '偏低（工业化·人口密·环保标准高）',
      industry: '先进制造·数字经济·总部与金融·超大型主题乐园与文旅旗舰·高新科创',
      fiscal: '财政充裕·地价高·融资成本低但绝对债额大',
      eventStyle: '体量多而大·外资合规·围猎密集·创新与治理并重',
      startExp: '节奏快·专业强·资金大·晋升资源多但竞争激烈·易出彩也易踩线'
    },
    {
      key: 'T2',
      label: '中等',
      alias: '一般地区',
      panelCoef: [1, 1],
      salaryCoef: 1.0,
      subsidyRegionCoef: 1.0,
      envTendency: '中等',
      industry: '传统产业·区域商贸·中型文旅·承接部分产业转移',
      fiscal: '财政一般·地价中·债务可控',
      eventStyle: '常规部门事件为主·增长与民生并重',
      startExp: '均衡·既有增长也有兜底'
    },
    {
      key: 'T3',
      label: '欠发达',
      alias: '欠发达、弱势县',
      panelCoef: [0.3, 0.6],
      salaryCoef: 0.8,
      subsidyRegionCoef: 0.7,
      envTendency: '偏高但生态脆弱',
      industry: '资源与劳动密集型·承接转移的重污染（需环境权衡）·小型特色文旅（地方美食·乡村旅游式）·脱贫兜底',
      fiscal: '财政弱·地价低·依赖转移支付·融资成本高',
      eventStyle: '民生救助·争取转移支付·生态与承接矛盾·人才外流',
      startExp: '事件偏兜底·资金小但刚性·增长天花板低·口碑易积累'
    }
  ];

  ST.cfg.econ = {
    _src: '3.4.3 P0165/P0167；3.4.6 P0174/T5；4.3 P0562（地区系数）；3.5.13（四）P0466/T16；3.5.13（三）P0468；3.1.1 P0061',

    tiers: TIERS,
    count: TIERS.length,

    /* 抽样权重：3.4.6「发达为少数、中等为多数、欠发达次多」→ 与 scale.sampleWeight 同口径 */
    sampleWeight: { T1: 0.2, T2: 0.5, T3: 0.3 },   // ⚠待定：规格未给数值

    /* 地区系数（三套口径分名，勿混用）：
     *  - panelCoef / salaryCoef：见各 tier 与 scale.js
     *  - subsidyRegionCoef：年终补贴地区系数档位锚点（连续映射真源 salary.yearEnd.regionCoefCont，全国部委 1.6）
     */
    regionCoef: {
      panel: { T1: [2, 4], T2: [1, 1], T3: [0.3, 0.6] },
      /* #面板地域化（2026-11-25 用户反馈「欠发达省 GDP 10 几万亿、欠发达市近万亿」）：
       * initPanels 逐格应用的地域系数表（键＝面板格）。市县层级强市强县可达
       * 普通档 2~4 倍（深圳/昆山量级）；省级以上收敛——发达省约占全国一成，
       * 不得出现 T2 上限再翻 4 倍的 48 万亿。全国盘（national）不应用地域系数。 */
      panelByBand: {
        townCountyCity: {
          gdp:       { T1: [2, 4],      T2: [1, 1], T3: [0.3, 0.6] },
          pop:       { T1: [1.3, 1.8],  T2: [1, 1], T3: [0.6, 0.9] },
          income:    { T1: [1.2, 1.5],  T2: [1, 1], T3: [0.6, 0.8] },
          landPrice: { T1: [1.5, 3.0],  T2: [1, 1], T3: [0.5, 0.8] },
          finCost:   { T1: [0.85, 1.0], T2: [1, 1], T3: [1.1, 1.4] }
        },
        provinceNational: {
          gdp:       { T1: [1.1, 1.4],  T2: [1, 1], T3: [0.4, 0.7] },
          pop:       { T1: [1.2, 1.5],  T2: [1, 1], T3: [0.6, 0.9] },
          income:    { T1: [1.15, 1.35], T2: [1, 1], T3: [0.7, 0.85] },
          landPrice: { T1: [1.3, 1.8],  T2: [1, 1], T3: [0.6, 0.85] },
          finCost:   { T1: [0.9, 1.0],  T2: [1, 1], T3: [1.05, 1.3] }
        }
      },
      salary: { T1: 1.3, T2: 1.0, T3: 0.8 },
      subsidy: { central: 1.6, T1: 1.3, T2: 1.0, T3: 0.7 }
    },

    /* 金额基准（万元）。
     * bribeByRank：3.5.13（四）涉案与廉政金额档（非法所得），键＝职级档，值＝{T2,T1,T3} 区间。
     * t1CalibratedInvest：P0468 发达地区 T1 招商投资额校准值，键＝层级。 */
    amounts: {
      bribeByRank: {
        clerkToSection: { T2: [0.5, 50],   T1: [1, 200],      T3: [0.15, 30] },   // 科员至科级
        division:       { T2: [30, 500],   T1: [60, 2000],    T3: [10, 300] },    // 处级
        bureau:         { T2: [100, 1000], T1: [200, 4000],   T3: [30, 600] },    // 厅级
        higher:         { T2: [1000, 10000], T1: [2000, 40000], T3: [300, 6000] }  // 更高层级（1亿/4亿/6000万）
      },
      t1CalibratedInvest: {
        town: [400, 3600],        // 乡镇 约400万–3600万
        county: [6000, 200000],   // 县区 约6000万–20亿
        city: [60000, 2000000],   // 地市 约6亿–200亿
        province: [600000, 12000000] // 省/全国 约60亿–1200亿
      }
    },

    /* A5 两轴耦合（P0178-P0180 / m16562⑤）：
     * 风味轴（地域风味，与地名同源）× 发展档成因轴（正交派生项）。
     * 事件出池权重 = 上手度档基础 × f × g；仅调概率与量级，不碰 pv/核心度/上手度（P0180）。
     * f：风味契合 1.3 / 中性 1.0 / 弱契合 0.7；g：命中本地治理议题 1.2 / 中性 1.0 / 与禀赋冲突 0.8。
     * flavors/causes 由开局种子派生（engine.newRun），每局可复现。 */
    coupling: {
      flavors: ['coastal', 'plains', 'hills', 'river', 'grassland', 'oldind'],
      causes: ['location', 'policy', 'resource', 'industry', 'legacy', 'population'],
      fDefault: { fit: 1.3, neutral: 1.0, weak: 0.7 },
      gDefault: { hit: 1.2, neutral: 1.0, conflict: 0.8 },
      /* 风味 → 契合条线（f=fit）；其余条线中性，冲突条线 f=weak */
      flavorFit: {
        coastal: ['dev', 'transport', 'culture'],
        plains: ['agri', 'dev', 'fin'],
        hills: ['natres', 'mem', 'mee', 'culture'],
        river: ['transport', 'mee', 'culture', 'housing'],
        grassland: ['agri', 'tech', 'mee'],
        oldind: ['mem', 'mee', 'hrss', 'fsr']
      },
      /* 发展档成因 → 议题富集条线（g=hit）；与禀赋冲突条线 g=conflict（如 T3 欠发达×高新） */
      causeHit: {
        location: ['dev', 'transport'],
        policy: ['dev', 'tech'],
        resource: ['natres', 'mem', 'power'],
        industry: ['tech', 'dev'],
        legacy: ['hrss', 'mee', 'fin'],
        population: ['mca', 'edu', 'health']
      },
      /* 经济档议题修正（P0177 总表）：T1 创新治理/外资合规/城市病/围猎密集；
       * T2 增长与民生并重；T3 脱贫兜底/争转移支付/人才外流/生态权衡 */
      g: {
        T1: { hit: ['dev', 'cyber', 'prop', 'fsr', 'natres'], conflict: ['agri', 'mca'] },
        T2: { hit: ['dev', 'fin', 'edu', 'health', 'mca'], conflict: [] },
        T3: { hit: ['mca', 'agri', 'fin', 'mee', 'hrss'], conflict: ['fsr', 'cyber'] }
      },
      note: 'P0180：合计约 0.56–1.56 倍；不改变 pv、不构成硬绑定；规格可编辑数值'
    },

    /* 3.1.1 健康恢复三途径：费用（元）与恢复量（点）。itemCost 为费用明细入口。
     * 每月限量（2026-11-12）：免费运动一次 + 付费（修养/疗养）一次 + 至多两次，
     * 不再「请假一周」无限次保命（旧档不限次 → 干事的人被迫月月请假）。 */
    itemCost: {
      sportFree: 0,      // ①免费运动：不花钱，健康 +3，每月一次
      rest: 3000,        // ②修养：花费 3000，健康 +8
      sanatorium: 15000  // ③疗养：花费 15000，健康 +20
    },

    healthRecover: {
      sportFree: { cost: 0, health: 3, monthlyLimit: 1, slots: 3 },
      rest: { cost: 3000, health: 8, monthlyLimit: null, slots: 3 },
      sanatorium: { cost: 15000, health: 20, monthlyLimit: null, slots: 3 }
    }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.econ = function () {
    var U = ST.cfg.util, e = [], E = ST.cfg.econ, i, k, r;

    e = e.concat(U.len(E.tiers, 3, '经济档'));
    if (E.count !== 3) e.push('count 应为 3');
    var seen = {};
    for (i = 0; i < E.tiers.length; i++) {
      var t = E.tiers[i];
      if (['T1', 'T2', 'T3'].indexOf(t.key) < 0) e.push('非法经济档 key：' + t.key);
      if (seen[t.key]) e.push('经济档 key 重复：' + t.key);
      seen[t.key] = true;
      if (!t.label) e.push('经济档 ' + t.key + ' 缺少 label');
      if (!Array.isArray(t.panelCoef) || t.panelCoef.length !== 2 || t.panelCoef[0] > t.panelCoef[1]) {
        e.push('经济档 ' + t.key + ' panelCoef 区间非法');
      }
      e = e.concat(U.num(t, 'salaryCoef', 0.1, 10, 'econ.' + t.key + '.salaryCoef'));
      e = e.concat(U.num(t, 'subsidyRegionCoef', 0.1, 10, 'econ.' + t.key + '.subsidyRegionCoef'));
    }
    ['T1', 'T2', 'T3'].forEach(function (k2) { if (!seen[k2]) e.push('缺少经济档 ' + k2); });

    /* 三套系数分名且与规格一致 */
    if (E.regionCoef.salary.T1 !== 1.3 || E.regionCoef.salary.T2 !== 1.0 || E.regionCoef.salary.T3 !== 0.8) {
      e.push('regionCoef.salary 应为 1.3/1.0/0.8');
    }
    if (E.regionCoef.subsidy.central !== 1.6) e.push('regionCoef.subsidy.central 应为 1.6');
    if (E.regionCoef.subsidy.T1 !== 1.3) e.push('regionCoef.subsidy.T1 应为 1.3');
    if (E.regionCoef.subsidy.T2 !== 1.0) e.push('regionCoef.subsidy.T2 应为 1.0');
    if (E.regionCoef.subsidy.T3 !== 0.7) e.push('regionCoef.subsidy.T3 应为 0.7');
    if (E.regionCoef.panel.T1[0] !== 2 || E.regionCoef.panel.T1[1] !== 4) e.push('regionCoef.panel.T1 应为 [2,4]');
    if (E.regionCoef.panel.T3[0] !== 0.3 || E.regionCoef.panel.T3[1] !== 0.6) e.push('regionCoef.panel.T3 应为 [0.3,0.6]');

    /* 3.1.1 健康恢复费用：规格明文 3000 / 15000 */
    if (E.itemCost.rest !== 3000) e.push('itemCost.rest 应为 3000，实为 ' + E.itemCost.rest);
    if (E.itemCost.sanatorium !== 15000) e.push('itemCost.sanatorium 应为 15000，实为 ' + E.itemCost.sanatorium);
    if (E.itemCost.sportFree !== 0) e.push('itemCost.sportFree 应为 0（免费运动）');
    if (E.healthRecover.rest.cost !== E.itemCost.rest) e.push('healthRecover.rest.cost 与 itemCost.rest 不一致');
    if (E.healthRecover.sanatorium.cost !== E.itemCost.sanatorium) e.push('healthRecover.sanatorium.cost 与 itemCost.sanatorium 不一致');
    /* 用户 m10175①：免费运动恢复量口径为 +3（规格未给数值，按口述定档） */
    if (E.healthRecover.sportFree.health !== 3) e.push('免费运动健康恢复应为 +3，实为 ' + E.healthRecover.sportFree.health);
    if (E.healthRecover.sportFree.cost !== 0) e.push('免费运动不应花钱');
    if (E.healthRecover.sportFree.monthlyLimit !== 1) e.push('免费运动每月限一次');

    /* amounts 内无「负数/零元」异常：所有区间必须 0 < lo ≤ hi
     * bribeByRank: 职级 → 经济档 → [lo,hi]；t1CalibratedInvest: 层级 → [lo,hi] */
    var A = E.amounts, m = 0;
    var LEGAL_RANGE = function (v, label) {
      m++;
      if (!Array.isArray(v) || v.length !== 2) { e.push(label + ' 区间格式错误'); return false; }
      if (!(typeof v[0] === 'number' && typeof v[1] === 'number')) { e.push(label + ' 非数字'); return false; }
      if (!(v[0] > 0)) { e.push(label + ' 出现零元/负值下界：' + v[0]); return false; }
      if (!(v[1] >= v[0])) { e.push(label + ' 上界小于下界'); return false; }
      return true;
    };

    for (k in A.bribeByRank) {
      if (!Object.prototype.hasOwnProperty.call(A.bribeByRank, k)) continue;
      for (var d in A.bribeByRank[k]) {
        if (!Object.prototype.hasOwnProperty.call(A.bribeByRank[k], d)) continue;
        LEGAL_RANGE(A.bribeByRank[k][d], 'amounts.bribeByRank.' + k + '.' + d);
      }
    }
    for (k in A.t1CalibratedInvest) {
      if (!Object.prototype.hasOwnProperty.call(A.t1CalibratedInvest, k)) continue;
      LEGAL_RANGE(A.t1CalibratedInvest[k], 'amounts.t1CalibratedInvest.' + k);
    }
    if (m === 0) e.push('amounts 为空');

    /* 涉案金额随经济档缩放方向正确：T2 基准，T1≥T2，T3≤T2（逐档对下界比较） */
    for (k in A.bribeByRank) {
      if (!Object.prototype.hasOwnProperty.call(A.bribeByRank, k)) continue;
      r = A.bribeByRank[k];
      if (!(r.T1[0] >= r.T2[0] && r.T3[0] <= r.T2[0])) e.push('bribeByRank.' + k + ' 未按 T1≥T2≥T3 缩放');
    }
    /* 校准招商额应随层级递增 */
    var TIER_ORDER = ['town', 'county', 'city', 'province'];
    for (i = 1; i < TIER_ORDER.length; i++) {
      var prev = A.t1CalibratedInvest[TIER_ORDER[i - 1]];
      var cur = A.t1CalibratedInvest[TIER_ORDER[i]];
      /* 规格 P0468 的区间本身相邻层级有重叠（如县区上限 20 亿 > 地市下界 6 亿），
       * 故只断言上下界逐级抬升，不断言区间不重叠。 */
      if (prev && cur && !(cur[0] > prev[0] && cur[1] > prev[1])) e.push('t1CalibratedInvest 未随层级递增：' + TIER_ORDER[i]);
    }

    /* ---- A5 两轴耦合（P0178-P0180 / m16562⑤）：风味轴 + 发展档成因轴 + f/g 矩阵 ---- */
    if (E.coupling) {
      if (E.coupling.flavors.length !== 6) e.push('coupling.flavors 应为 6 风味（P0178）');
      if (E.coupling.causes.length !== 6) e.push('coupling.causes 应为 6 成因因子（P0176）');
      if (E.coupling.g && ['T1', 'T2', 'T3'].some(function (k) { return !E.coupling.g[k]; })) e.push('coupling.g 应含 T1/T2/T3 三档');
      if (E.coupling.fDefault && E.coupling.fDefault.fit !== 1.3 && E.coupling.fDefault.neutral !== 1.0 && E.coupling.fDefault.weak !== 0.7) e.push('f 默认应为 1.3/1.0/0.7（P0180）');
      if (E.coupling.gDefault && E.coupling.gDefault.hit !== 1.2 && E.coupling.gDefault.neutral !== 1.0 && E.coupling.gDefault.conflict !== 0.8) e.push('g 默认应为 1.2/1.0/0.8（P0180）');
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
