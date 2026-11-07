/* ============================================================================
 * L0-config / scale.js —— 事件大小 S、分层数量级基准、两套经济档系数
 * _src:
 *   · 3.5.2 P0191（事件大小 S：小0.5／中1.0／大1.5／特大2.0）
 *   · 3.5.13（三）分层数量级基准（P0464，T15「7x5」＝表头+6 行；T2 中等档）
 *   · 3.5.13（二）经济档系数（P0463：T1×2~4／T2×1／T3×0.3~0.6）
 *   · 3.4.3 / P0167 两套经济档系数：panelCoef 与 salaryCoef 务必分名
 *   · 4.3 / P0560 薪酬经济档系数 salaryCoef＝T1×1.3／T2×1.0／T3×0.8
 *   · 3.5.13（一）经济档抽样权重（P0462：发达为少数、中等为多数、欠发达次多）
 * ----------------------------------------------------------------------------
 * 口径说明：
 *   · 分层数量级基准统一量纲：金额＝万元，人数＝人，时限＝工作日。
 *   · T15 的 T2 区间为文字量级（"数百万""数千万–数亿"），换算成数值区间时
 *     "数" 取 1~9、"数十" 取 10~99，再按单位折算（1 亿＝10000 万）。
 *     端点属 ⚠待定（文字量级无精确端点）。
 *   · panelCoef / salaryCoef 的档位取值：规格只给区间，本文件给出采样默认点
 *     （区间中位）与区间表，运行时按区间采样；T2 恒为 1。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 3.5.2：事件大小四档 */
  var S = [0.5, 1.0, 1.5, 2.0];
  var S_NAME = { '0.5': '小', '1': '中', '1.5': '大', '2': '特大' };

  /* 3.5.13（一）经济档抽样权重：发达为少数、中等为多数、欠发达次多。
   * 规格未给具体数值，取 0.2/0.5/0.3 作为默认权重。 */
  var SAMPLE_WEIGHT = { T1: 0.2, T2: 0.5, T3: 0.3 };   // ⚠待定：规格只说"少数/多数/次多"未给数值

  ST.cfg.scale = {
    _src: '3.5.2 P0191（S 四档）；3.5.13 三/二/一（T15 基准、panelCoef）；3.4.3 P0167；4.3 P0560（salaryCoef）',

    /* 事件大小 S 四档 */
    S: S,
    sName: S_NAME,

    /* 3.5.13（二）经济档数量级：分层数量级基准的乘数区间 */
    tier: {
      T1: { label: '发达', range: [2, 4] },
      T2: { label: '中等', range: [1, 1] },
      T3: { label: '欠发达', range: [0.3, 0.6] }
    },

    /* 面板经济档系数 panelCoef：默认采样点 + 规格区间（不可与 salaryCoef 混用） */
    panelCoef: { T1: 3.0, T2: 1.0, T3: 0.45 },            // ⚠待定：区间中位作为默认采样点
    panelCoefRange: { T1: [2, 4], T2: [1, 1], T3: [0.3, 0.6] },

    /* 薪酬经济档系数 salaryCoef（4.3 市场系数：T1 1.3 / T2 1.0 / T3 0.8，全国部委不乘系数） */
    salaryCoef: { T1: 1.3, T2: 1.0, T3: 0.8 },
    salaryCoefExempt: { national: true },   // 4.3：全国部委取自身基数、不乘系数

    /* 3.5.13（一）经济档抽样权重 */
    sampleWeight: SAMPLE_WEIGHT,

    /* 3.5.13（三）分层数量级基准（T2 中等档）。每项＝四层级的 [低,高]。
     * 单位：invest/govInvest/relief/landSale＝万元；people＝人；days＝工作日。 */
    levelBase: {
      invest: {        // 招商引资项目投资额：乡镇 数百万；县区 数千万–数亿；地市 数亿–数十亿；省 数十亿–数百亿；中央 数十亿–千亿（m15063）
        town: [100, 1000], county: [1000, 30000], city: [30000, 300000], province: [300000, 3000000], national: [3000000, 100000000]
      },
      govInvest: {     // 单个政府投资项目：数百万–数千万；数千万–数亿；数亿–数十亿；数十亿以上；中央重大项目百亿量级
        town: [100, 3000], county: [1000, 30000], city: [30000, 300000], province: [300000, 3000000], national: [3000000, 100000000]  // ⚠待定：省"数十亿以上"无上界
      },
      relief: {        // 年度民生救助／专项资金：数十万–数百万；数千万–数亿；数亿–数十亿；百亿量级；中央百亿量级
        town: [30, 300], county: [1000, 30000], city: [30000, 300000], province: [1000000, 3000000], national: [3000000, 30000000]   // ⚠待定：省"百亿量级"无精确区间
      },
      landSale: {      // 国有土地出让收入：数百万–数千万；数亿–数十亿；数十亿–数百亿；千亿–万亿；中央按全国口径
        town: [300, 3000], county: [30000, 300000], city: [300000, 3000000], province: [10000000, 100000000], national: [10000000, 1000000000]
      },
      petty: {         // 零星支出（size≤0.5）：千元级–十万级
        town: [0.2, 1.5], county: [0.3, 4], city: [0.8, 8], province: [1.5, 15], national: [2, 30]
      },
      people: {        // 事件涉及人数：数百–数千；数千–数万；数万–数十万；数十万–数百万；中央政策覆盖人口亿级
        town: [100, 1000], county: [1000, 30000], city: [30000, 300000], province: [300000, 3000000], national: [3000000, 300000000]
      },
      days: {          // 审批／办理时限：5–20；5–20；10–30；15–60；中央 15–90
        town: [5, 20], county: [5, 20], city: [10, 30], province: [15, 60], national: [15, 90]
      }
    },
    levelBaseUnit: { invest: '万元', govInvest: '万元', relief: '万元', landSale: '万元', petty: '万元', people: '人', days: '工作日' },

    /* 零星支出档（size≤0.5 的事件）：办公用品、被褥热水器、差旅、小型装备。
     * 不套 levelBase 的项目量级——否则「值班室被子」会写出 3.7 亿元。 */

    /* 3.5.13（三）采样与取整口径：实际 = 本值 × panelCoef × S；四舍五入到合理精度 */
    round: {
      money: 10000,          // 万级取至万（金额最小取整单位：1 万元）
      moneyYi: 100000000,    // 亿级取至亿（1 亿元）
      moneyQianWan: 10000000,// 亿级亦可取至千万（1 千万元）
      percent: 2,            // 百分比保留 2 位小数
      rule: '亿级取至亿或千万、万级取至万'
    }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.scale = function () {
    var U = ST.cfg.util, e = [], C = ST.cfg.scale, i, k, lv;
    var LEVELS = ['town', 'county', 'city', 'province', 'national'];

    /* S 四档 */
    e = e.concat(U.len(C.S, 4, 'S 四档'));
    if (C.S.join(',') !== '0.5,1,1.5,2') e.push('S 应为 0.5,1,1.5,2，实为 ' + C.S.join(','));
    for (i = 0; i < C.S.length; i++) {
      if (C.sName[String(C.S[i])] === undefined && C.sName[String(+(C.S[i]))] === undefined) {
        e.push('sName 缺少 S=' + C.S[i] + ' 的中文名');
      }
    }

    /* tier 区间与 3.5.13（二）一致 */
    var ranges = { T1: [2, 4], T2: [1, 1], T3: [0.3, 0.6] };
    for (k in ranges) {
      if (!Object.prototype.hasOwnProperty.call(ranges, k)) continue;
      var t = C.tier[k];
      if (!t) { e.push('缺少 tier.' + k); continue; }
      if (!Array.isArray(t.range) || t.range[0] !== ranges[k][0] || t.range[1] !== ranges[k][1]) {
        e.push('tier.' + k + '.range 应为 [' + ranges[k].join(',') + ']');
      }
    }

    /* panelCoef：T1 落在 [2,4]、T3 落在 [0.3,0.6]、T2=1 */
    e = e.concat(U.num(C.panelCoef, 'T1', 2, 4, 'panelCoef.T1'));
    e = e.concat(U.num(C.panelCoef, 'T2', undefined, undefined, 'panelCoef.T2'));
    e = e.concat(U.num(C.panelCoef, 'T3', 0.3, 0.6, 'panelCoef.T3'));
    if (C.panelCoef.T2 !== 1) e.push('panelCoef.T2 应为 1，实为 ' + C.panelCoef.T2);
    /* 区间表也要正确 */
    for (k in ranges) {
      if (!Object.prototype.hasOwnProperty.call(ranges, k)) continue;
      var r = C.panelCoefRange && C.panelCoefRange[k];
      if (!Array.isArray(r) || r[0] !== ranges[k][0] || r[1] !== ranges[k][1]) {
        e.push('panelCoefRange.' + k + ' 应为 [' + ranges[k].join(',') + ']');
      }
    }

    /* salaryCoef：1.3 / 1.0 / 0.8 */
    if (C.salaryCoef.T1 !== 1.3) e.push('salaryCoef.T1 应为 1.3，实为 ' + C.salaryCoef.T1);
    if (C.salaryCoef.T2 !== 1.0) e.push('salaryCoef.T2 应为 1.0，实为 ' + C.salaryCoef.T2);
    if (C.salaryCoef.T3 !== 0.8) e.push('salaryCoef.T3 应为 0.8，实为 ' + C.salaryCoef.T3);

    /* 抽样权重三档齐全、合计为 1 */
    var sw = C.sampleWeight, swSum = 0;
    ['T1', 'T2', 'T3'].forEach(function (kk) {
      var v = sw[kk];
      if (typeof v !== 'number' || v <= 0) e.push('sampleWeight.' + kk + ' 非法');
      else swSum += v;
    });
    if (Math.abs(swSum - 1) > 1e-9) e.push('sampleWeight 合计应为 1，实为 ' + swSum);
    if (!(sw.T1 < sw.T2 && sw.T3 < sw.T2)) e.push('sampleWeight 应满足 中等>发达 且 中等>欠发达');

    /* 分层数量级基准：每项四层级齐全、区间低≤高、均为正数 */
    var keys = ['invest', 'govInvest', 'relief', 'landSale', 'people', 'days'];
    for (i = 0; i < keys.length; i++) {
      var base = C.levelBase[keys[i]];
      if (!base) { e.push('缺少 levelBase.' + keys[i]); continue; }
      if (!C.levelBaseUnit[keys[i]]) e.push('缺少 levelBaseUnit.' + keys[i]);
      for (var j = 0; j < LEVELS.length; j++) {
        lv = LEVELS[j];
        var p = base[lv];
        if (!Array.isArray(p) || p.length !== 2) { e.push('levelBase.' + keys[i] + '.' + lv + ' 区间格式错误'); continue; }
        if (!(typeof p[0] === 'number' && typeof p[1] === 'number')) { e.push('levelBase.' + keys[i] + '.' + lv + ' 非数字'); continue; }
        if (!(p[0] > 0 && p[0] <= p[1])) e.push('levelBase.' + keys[i] + '.' + lv + ' 区间非法：' + p.join('~'));
      }
      /* 层级量级应逐级放大（上界） */
      for (j = 1; j < LEVELS.length; j++) {
        if (base[LEVELS[j]][1] < base[LEVELS[j - 1]][1]) {
          e.push('levelBase.' + keys[i] + ' 上界未随层级放大：' + LEVELS[j]);
        }
      }
    }

    /* 取整口径 */
    if (C.round.percent !== 2) e.push('round.percent 应为 2');
    if (!(C.round.money > 0)) e.push('round.money 应为正数（最小取整单位）');
    if (!(C.round.moneyYi > C.round.money)) e.push('round.moneyYi 应大于 round.money');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
