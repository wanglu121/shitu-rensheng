/* ============================================================================
 * L0-config / asset.js —— 资产：房产 / 汽车 / 股票 / 非法所得
 * _src: 3.1 人物设定（「资产：名下资产分现金、房产汽车、非法所得三部分……可用于购买
 *       房产、汽车，也可用于疗养治病。来源不明收入与非法所得增长会抬高审查风险。」）
 *       3.5.2 决策表（受贿/越权一档「非法所得↑·资产↑·审查风险↑↑」）
 * ----------------------------------------------------------------------------
 * 口径说明：
 *   · 现金就是 s.money（salary/rest/family 一直用它），本表不另立字段。
 *   · 非法所得单列一份（s.asset.illegal），花钱时先花干净的钱，不够才动它 ——
 *     动了就会在年终「财产来源说明」里露头。
 *   · 房价锚定当地月薪（用户 2026-11-17）：最贵一档 = 当地月薪基数×2.5×120㎡，
 *     县直基准 4500×2.5×120 = 135 万，四档 30/50/80/135；地区档系数=各层级月薪
 *     基数比、经济档系数=薪资经济系数（1.3/1.0/0.8），因此任何层级/经济档下
 *     最贵一档都恰好等于「当地月薪×2.5×120」，房价永远贴着当地收入走。
 *     一辆车＝两三年到十几年工资（车价不分地区，全国一个价）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.asset = {
    _src: '3.1 人物设定 / 3.5.2 决策表',

    /* ---- 房产：四档，价格与「显眼程度」同步上升 ---- */
    house: [
      { key: 'flat_old', name: '老城区小两居', priceWan: 30, love: 3, rep: 0, risk: 0,
        desc: '楼龄二十年，没有电梯，胜在离单位近，走路上班十分钟。' },
      { key: 'flat_new', name: '新区三居', priceWan: 50, love: 4, rep: 1, risk: 0,
        desc: '新区的新房，孩子上学有着落，月供不算压手。' },
      { key: 'flat_big', name: '学区电梯四居', priceWan: 80, love: 5, rep: 1, risk: 0,
        desc: '电梯中高层，学区也合适，同事来过都夸体面。' },
      { key: 'villa', name: '城郊带院子的小楼', priceWan: 135, love: 7, rep: 2, risk: 2,
        desc: '带院子的独栋，同事来家里坐过一回，第二天全县都在传。' }
    ],

    /* ---- 汽车：四档（用户 2026-11-17：差距别拉太大，11/24/40/70）---- */
    car: [
      { key: 'car_a', name: '代步小轿车', priceWan: 11, love: 2, rep: 0, risk: 0,
        desc: '国产小车，能遮风挡雨，下乡也敢开。' },
      { key: 'car_b', name: '中档合资车', priceWan: 24, love: 3, rep: 1, risk: 0,
        desc: '二十来万的车，接送领导也不算失礼。' },
      { key: 'car_c', name: '高档行政车', priceWan: 40, love: 4, rep: 1, risk: 0,
        desc: '四十万的车，接待场合也拿得出手。' },
      { key: 'car_d', name: '进口好车', priceWan: 70, love: 5, rep: 2, risk: 2,
        desc: '开进政府大院，门卫多看了两眼。' }
    ],

    /* ---- 地区房价系数（用户 m15064：房价要贴地方；用户 2026-11-17：锚定当地月薪）----
     * 房价 = 基价(县直·T2) × 层级系数 × 经济档系数。
     * 层级系数 = 各层级月薪基数比（town 4000 / county 4500 / city 5500 /
     * province 6500 / ministry 8000，对 county 归一）；经济档系数直接取
     * 薪资经济系数（T1 1.3 / T2 1.0 / T3 0.8）——月薪和房价同乘一个系数，
     * 「最贵房 = 当地月薪×2.5×120」在所有地方都成立。
     * 车价不乘任何系数（一辆车在哪都是一个价），只按车型。 */
    priceCoef: {
      band: { town: 0.89, county: 1.0, city: 1.22, province: 1.44, ministry: 1.78 },
      tier: { T1: 1.3, T2: 1.0, T3: 0.8 },
      carBand: { town: 1.0, county: 1.0, city: 1.0, province: 1.0, ministry: 1.0 }
    },
    stock: {
      list: [
        { code: 'JW', name: '建工' },
        { code: 'NY', name: '能源' },
        { code: 'YY', name: '医药' },
        { code: 'WL', name: '物流' }
      ],
      base: { JW: 12.4, NY: 8.6, YY: 26.5, WL: 6.2 },   /* 每股基准价（元） */
      lot: 1000,             /* 一手 = 1000 股 */
      amp: 0.42,             /* 波动幅度：±42% 以内 */
      launderRisk: 6,        /* 每洗白 10 万元，年终审查风险 +6 */
      favorPrice: 0.8,       /* 「递话」的票：市价八折 */
      favorLots: 5           /* 一次五手（5000 股） */
    },

    /* ---- 贷款：买房买车不必全款（用户 m13901）----
     * 口径：首付三成；房 5/10/15 年、车 3/5/10 年（用户 2026-11-12 定三档）。
     *       月供在每月发薪后自动扣，扣不出来记一次逾期；连逾期三次，东西被收走。
     *       贷款余额计入负债：合计身家 ＝ 现金 ＋ 非法所得 ＋ 市值 － 贷款余额。 */
    loan: {
      house: { down: 0.30, years: [5, 10, 15], rate: 0.042 },
      car:   { down: 0.30, years: [3, 5, 10],  rate: 0.055 },
      overdueLimit: 3,          /* 连逾期几次被收走 */
      overdueRep: 2,            /* 每次逾期口碑 -2 */
      overdueRisk: 1            /* 每次逾期审查风险 +1（催收上门，单位会听见） */
    },

    /* ---- 财产来源说明：超过「累计合法收入×倍数＋基数」就要写说明 ---- */
    incomeLine: {
      ratio: 1.6,
      baseWan: 5,
      riskMin: 3,
      riskMax: 15,
      perWan: 3             /* 每超出 20 万元加 3 点，夹在 min~max */
    },

    /* ---- 受贿一档的非法所得（万元）：按职级 lv 递增，再乘事件大小 ---- */
    corruptWan: [0.8, 1.5, 3.0, 6.0, 12, 24, 50, 90],

    /* ---- 疗养治病（3.1）已由 rest.js 花 s.money 实现，这里只登记门槛 ---- */
    note: '疗养治病走 L2-services/rest.js，扣的是同一份 s.money。'
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.asset = function () {
    var A = ST.cfg.asset, e = [], i, prev;

    ['house', 'car'].forEach(function (kind) {
      var L = A[kind];
      if (!L || !L.length) { e.push(kind + ' 档缺失'); return; }
      prev = -1;
      for (i = 0; i < L.length; i++) {
        var it = L[i];
        if (!it.key || !it.name) e.push(kind + ' 第 ' + (i + 1) + ' 项缺 key/name');
        if (!(it.priceWan > 0)) e.push(kind + ' ' + it.key + ' 价格应为正数');
        if (it.priceWan <= prev) e.push(kind + ' ' + it.key + ' 价格未随档位递增');
        prev = it.priceWan;
        if (typeof it.love !== 'number') e.push(kind + ' ' + it.key + ' 缺 love');
        if (typeof it.risk !== 'number') e.push(kind + ' ' + it.key + ' 缺 risk');
      }
    });

    /* 房价锚（用户 2026-11-17）：最贵一档 = 县直月薪基数×2.5×120㎡（=135 万），
     * 经济档系数与薪资经济系数一致、层级系数=月薪基数比——保证
     * 「最贵房 ≤ 当地月薪×2.5×120」在所有层级/经济档下成立。 */
    if (ST.cfg.salary && ST.cfg.salary.unitBase) {
      var capWan = ST.cfg.salary.unitBase.county * 2.5 * 120 / 10000;
      var topHouse = A.house[A.house.length - 1];
      if (Math.abs(topHouse.priceWan - capWan) > 0.5) {
        e.push('最贵房价 ' + topHouse.priceWan + ' 万应锚定县直月薪×2.5×120 = ' + capWan + ' 万');
      }
      ['T1', 'T2', 'T3'].forEach(function (t) {
        if (A.priceCoef.tier[t] !== ST.cfg.salary.salaryCoef[t]) {
          e.push('房价经济档系数 ' + t + ' 应与薪资经济系数一致（' + ST.cfg.salary.salaryCoef[t] + '）');
        }
      });
      var ub = ST.cfg.salary.unitBase;
      ['town', 'county', 'city', 'province', 'ministry'].forEach(function (b) {
        var want = Math.round(ub[b] / ub.county * 100) / 100;
        if (Math.abs(A.priceCoef.band[b] - want) > 0.01) {
          e.push('房价层级系数 ' + b + ' 应=月薪基数比 ' + want + '（实为 ' + A.priceCoef.band[b] + '）');
        }
      });
    }

    var S = A.stock;
    if (!S || !S.list || S.list.length < 2) e.push('股票列表至少 2 只');
    (S.list || []).forEach(function (x) {
      if (!S.base[x.code]) e.push('股票 ' + x.code + ' 缺基准价');
      else if (!(S.base[x.code] > 0)) e.push('股票 ' + x.code + ' 基准价应为正数');
    });
    if (!(S.lot > 0)) e.push('stock.lot 应为正数');
    if (!(S.amp > 0 && S.amp < 1)) e.push('stock.amp 应在 (0,1)');
    if (!(S.favorPrice > 0 && S.favorPrice < 1)) e.push('stock.favorPrice 应在 (0,1)');

    if (!A.corruptWan || A.corruptWan.length < 8) e.push('corruptWan 至少要覆盖 lv0–lv7');
    for (i = 1; i < (A.corruptWan || []).length; i++) {
      if (A.corruptWan[i] <= A.corruptWan[i - 1]) e.push('corruptWan 应随职级递增');
    }

    var L2 = A.incomeLine;
    if (!(L2.ratio >= 1)) e.push('incomeLine.ratio 不应小于 1');
    if (!(L2.baseWan > 0)) e.push('incomeLine.baseWan 应为正数');
    if (L2.riskMin > L2.riskMax) e.push('incomeLine.riskMin 不应大于 riskMax');

    /* 贷款：两类各自的年限必须是递增的正整数，最长不超过十五年（用户要求「别做太久」） */
    var LN = A.loan || {};
    ['house', 'car'].forEach(function (kind) {
      var c = LN[kind];
      if (!c) { e.push('loan.' + kind + ' 缺配置'); return; }
      if (!(c.down > 0 && c.down < 1)) e.push('loan.' + kind + '.down 应在 (0,1)');
      if (!(c.rate >= 0 && c.rate < 0.3)) e.push('loan.' + kind + '.rate 不合理');
      if (!c.years || !c.years.length) { e.push('loan.' + kind + '.years 为空'); return; }
      for (var j = 0; j < c.years.length; j++) {
        var y = c.years[j];
        if (!(y >= 1 && y <= 15)) e.push('loan.' + kind + ' 年限 ' + y + ' 应在 1~15 年');
        if (j && y <= c.years[j - 1]) e.push('loan.' + kind + ' 年限未递增');
      }
    });
    if (!(LN.overdueLimit >= 1)) e.push('loan.overdueLimit 应不小于 1');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
