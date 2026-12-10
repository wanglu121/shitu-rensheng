/* ============================================================================
 * L0-config / chain.js —— 大项目项目链：四阶段、跨年结算、启动者贡献分
 * ----------------------------------------------------------------------------
 * _src: 3.5.17【项目链推进与跨年结算】（P0509）
 *       3.5.17【调离时的政绩结算】（P0510）
 *       3.5.17【项目链的两条硬约束】（P0511）
 *       3.4 四档结算与面板经济档系数 panelCoef（P0509 引用）
 *
 * 规格原文要点（照录，便于核对）：
 *   · 大项目（S≥1.5）不按「一件事件给一笔分」，而是一条跨年推进的项目链；
 *     链上每个阶段本身是一件独立事件，各自结算一次政绩。
 *   · 大（S=1.5）：立项 → 开工 → 投产，约 2 年走完；
 *     特大（S=2.0）：立项 → 开工 → 建成 → 达产，约 3～4 年走完。
 *   · 每阶段按 3.4 四档结算：差−2／合格+2／良好+6／优秀+11，再乘事件大小 S 与 panelCoef。
 *   · 阶段按顺序解锁；下一阶段最早可推送月 ＝ 上一阶段结算月 ＋ 最小间隔
 *     （最小间隔按项目类型取 1～6 个月）。
 *   · 链上节点必做，占当月四件日常事务的一个名额；不进八件自选列表，不可跳过、
 *     不可搁置、不累积恶化值。
 *   · 启动者贡献分 ＝ 落成阶段结算额 × (0.20 ＋ 0.20×k/n)，落成时结算、永久保留、
 *     不受时效折权；k＝任内推进完成的阶段数，n＝项目总阶段数。
 * ----------------------------------------------------------------------------
 * ⚠待定（规格未直接给，属插值/占位，见文末清单）：
 *   · monthsPerStage（每阶段月数）：规格只给「约 2 年」「约 3～4 年」，未给逐阶段月数；
 *     此处按 大 24 月/3 阶段＝8、特大 44 月/4 阶段≈11 取整，供推演用。
 *   · gapByType（按项目类型的间隔映射）：规格只给「1～6 个月」区间，未给类型→月数表。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.chain = {
    _src: '3.5.17（P0509–P0511）／3.4（四档结算、panelCoef）',

    /* ---- 四阶段（P0509）：立项 → 开工建设 → 建成投产 → 达产见效 ---- */
    stages: [
      { i: 0, id: 'init',  name: '立项',     desc: '立项批复、可研与资金盘子' },
      { i: 1, id: 'build', name: '开工建设', desc: '开工带动投资、建设带动用工' },
      { i: 2, id: 'done',  name: '建成投产', desc: '投产带动就业与财政收入' },
      { i: 3, id: 'yield', name: '达产见效', desc: '达产达效，产能与税基落地' }
    ],

    /* ---- 按事件大小 S 分档（P0509） ----
     * stages 为取用的阶段序号（自 stages 中按序取前几个）；
     * monthsPerStage 与 totalYears 为推演参数，规格只给 totalYears 的量级。 */
    bySize: {
      '1.5': {
        label: '大项目',
        stages: [0, 1, 2],
        monthsPerStage: 8,        /* ⚠待定：24 月 ÷ 3 阶段插值 */
        totalYears: 2,            /* 原文「约 2 年走完」 */
        src: 'P0509'
      },
      '2.0': {
        label: '特大项目',
        stages: [0, 1, 2, 3],
        monthsPerStage: 11,       /* ⚠待定：44 月 ÷ 4 阶段插值（3.5 年取中值） */
        totalYears: 3.5,          /* 原文「约 3～4 年走完」，取中值 */
        totalYearsRange: [3, 4],
        src: 'P0509'
      }
    },

    /* ---- 阶段间最小间隔（P0511 硬约束一） ---- */
    minGapMonths: 1,              /* 全链下限：上一阶段结算月 ＋ 最小间隔 = 最早可推送月 */
    gapRange: { min: 1, max: 6 }, /* 原文「最小间隔按项目类型取 1～6 个月」 */
    gapByType: null,              /* ⚠待定：规格未给项目类型→间隔月数的映射 */
    unlockOrder: true,            /* 阶段按序解锁，前一段结算完成才推送后一段 */
    /* 合法入口仍随机抽取，县→中央增加机会与组织容量，不自动立项或占额外月度名额。 */
    opportunities: {
      town:     {entryWeight:1,   maxActive:2, startChance:0.45},
      county:   {entryWeight:1,   maxActive:2, startChance:0.45},
      city:     {entryWeight:1.5, maxActive:2, startChance:0.55},
      province: {entryWeight:2,   maxActive:3, startChance:0.65},
      central:  {entryWeight:3,   maxActive:3, startChance:0.75}
    },

    /* ---- 每阶段政绩基数（P0509，再乘事件大小 S 与 panelCoef） ---- */
    stagePol: { poor: -2, pass: 2, good: 6, great: 11 },
    stagePolName: { poor: '差', pass: '合格', good: '良好', great: '优秀' },
    /* P0618 表头列「一个完整项目链大致能给多少」：
     * 科员~国家级分别 10 / 30 / 60 / 100 / 160 / 240。下表是按该列反推的链级倍率
     * （一条 4 阶段全优秀链基数 = 44，×倍率后落入对应区间）。 */
    polFactor: [0.30, 0.80, 1.40, 2.20, 3.20, 4.50],
    stagePolRule: {
      multiplyBy: ['S', 'panelCoef'],
      expr: '阶段政绩 = 档位基数 × 事件大小 S × panelCoef'
    },
    /* 原文量级校验锚点（P0509 末句）：中等地区全程优良 —— 特大合计约 +40~+55，大约 +20~+30 */
    totalPolAnchor: { '2.0': [40, 55], '1.5': [20, 30] },

    /* ---- 启动者贡献分（P0510） ---- */
    starter: {
      base: 0.20,
      perStage: 0.20,
      expr: '启动者贡献分 = 落成阶段结算额 × (0.20 + 0.20×k/n)',
      k: '任内推进完成的阶段数',
      n: '项目总阶段数',
      settleAt: '项目落成时',
      decayExempt: true,          /* 永久保留，不受 6.9 政绩时效折权 */
      permanent: true,            /* 记为履历项，永久保留 */
      valueRange: [0.20, 0.40]    /* 原文「按 0.20～0.40 动态取值」 */
    },

    /* ---- 链上节点必做，占当月名额（P0511 硬约束二） ---- */
    occupySlot: true,
    slotPerMonth: 4,              /* 当月四件日常事务（2026-12-08 与 view-events 的 EV.SLOTS 对齐，原为 3），链上节点占其一，该月只能再自选三件 */
    noStack: { skip: false, shelve: false, worsen: false }, /* 不可跳过、不可搁置、不累积恶化值 */
    fixedPush: true,              /* 不进八件自选列表，以「待办重点事项」固定推送 */
    chainId: 'pendingKeyTask',    /* 固定推送的类型标记 */

    /* ---- 调离时的结算（P0510） ---- */
    leaveSettle: {
      settledKept: true,          /* 已结算笔次全部保留，不收走 */
      unsettledLost: true,        /* 未走到的阶段拿不到，后续成效归现任 */
      starterOnComplete: true     /* 落成时补「启动者贡献分」 */
    },

    /* ---- 与 3.5.14 的关系（P0509 末句） ---- */
    stageSource: '沿用 3.5.14 七阶段与角色位格子，不新造机制'
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.chain = function () {
    var U = ST.cfg.util, e = [], i, k, sz, months;
    var C = ST.cfg.chain;

    /* 四阶段齐全、按序、名称与 P0509 一致 */
    e = e.concat(U.len(C.stages, 4, '项目链阶段'));
    var NAMES = ['立项', '开工建设', '建成投产', '达产见效'];
    for (i = 0; i < C.stages.length; i++) {
      if (C.stages[i].i !== i) e.push('阶段第 ' + (i + 1) + ' 项 i 应为 ' + i);
      if (C.stages[i].name !== NAMES[i]) e.push('阶段第 ' + (i + 1) + ' 项名称应为「' + NAMES[i] + '」');
      if (!C.stages[i].id) e.push('阶段第 ' + (i + 1) + ' 项缺少 id');
    }

    /* 两档规模：阶段数与总年数符合 P0509 */
    if (!C.bySize['1.5'] || !C.bySize['2.0']) e.push('缺少 S=1.5 或 S=2.0 的项目链档');
    for (k in C.bySize) {
      if (!Object.prototype.hasOwnProperty.call(C.bySize, k)) continue;
      sz = C.bySize[k];
      if (k === '1.5' && (sz.stages.length !== 3 || sz.totalYears !== 2)) {
        e.push('大项目（S=1.5）应为 3 阶段、约 2 年（P0509）');
      }
      if (k === '2.0' && (sz.stages.length !== 4 || sz.totalYears !== 3.5)) {
        e.push('特大项目（S=2.0）应为 4 阶段、约 3～4 年（P0509）');
      }
      /* 阶段序号必须从 0 起连续递增，且不超出 stages 长度 */
      for (i = 0; i < sz.stages.length; i++) {
        if (sz.stages[i] !== i) e.push('S=' + k + ' 的阶段序号第 ' + (i + 1) + ' 项应为 ' + i);
      }
      if (sz.stages[0] !== 0) e.push('S=' + k + ' 必须从立项（阶段0）起');
      if (typeof sz.monthsPerStage !== 'number' || sz.monthsPerStage <= 0) {
        e.push('S=' + k + ' 的 monthsPerStage 无效');
      } else {
        months = sz.monthsPerStage * sz.stages.length;
        /* 推演参数与原文「约 X 年」不得相差超过一季度 */
        if (Math.abs(months / 12 - sz.totalYears) > 0.25) {
          e.push('S=' + k + ' 的 monthsPerStage×阶段数 = ' + (months / 12).toFixed(2) + ' 年，与 totalYears ' + sz.totalYears + ' 相差过大');
        }
      }
      if (!(sz.totalYears >= 2 && sz.totalYears <= 4)) e.push('S=' + k + ' 的 totalYears 超出原文「约 2～4 年」区间');
      if (!sz.label) e.push('S=' + k + ' 缺少 label');
    }

    /* 最小间隔在 1~6 个月区间内（P0511） */
    e = e.concat(U.num(C, 'minGapMonths', 1, 6, '阶段最小间隔'));
    if (C.gapRange.min !== 1 || C.gapRange.max !== 6) e.push('最小间隔区间应为 1～6 个月（P0511）');
    if (C.unlockOrder !== true) e.push('阶段应按序解锁（P0511 硬约束一）');
    ['town','county','city','province','central'].forEach(function (band,i,bands) {
      var o = C.opportunities && C.opportunities[band], prev = C.opportunities && C.opportunities[bands[i-1]];
      if (!o || !(o.entryWeight > 0) || !Number.isInteger(o.maxActive) ||
          o.maxActive < 1 || o.maxActive > 3 || !(o.startChance > 0 && o.startChance <= 1) ||
          prev && (o.entryWeight < prev.entryWeight || o.maxActive < prev.maxActive || o.startChance < prev.startChance))
        e.push('项目层级机会、容量及概率无效：' + band);
    });

    /* 四档政绩基数与量级（P0509） */
    e = e.concat(U.has(C.stagePol, ['poor', 'pass', 'good', 'great'], '阶段政绩基数'));
    if (C.stagePol.poor !== -2 || C.stagePol.pass !== 2 || C.stagePol.good !== 6 || C.stagePol.great !== 11) {
      e.push('阶段政绩基数应为 差−2／合格+2／良好+6／优秀+11（P0509）');
    }
    if (!C.polFactor || C.polFactor.length !== 6) {
      e.push('链级政绩倍率 polFactor 应为 6 档（对应 P0618 六个职级段）');
    } else {
      for (i = 1; i < 6; i++) if (!(C.polFactor[i] > C.polFactor[i - 1])) e.push('polFactor 应逐档递增');
    }
    if (!(C.stagePol.poor < C.stagePol.pass && C.stagePol.pass < C.stagePol.good && C.stagePol.good < C.stagePol.great)) {
      e.push('阶段政绩基数应逐档递增');
    }
    if (C.stagePolRule.multiplyBy.indexOf('S') < 0 || C.stagePolRule.multiplyBy.indexOf('panelCoef') < 0) {
      e.push('阶段政绩应再乘事件大小 S 与 panelCoef（P0509）');
    }

    /* 启动者贡献分（P0510） */
    if (C.starter.base !== 0.20 || C.starter.perStage !== 0.20) e.push('启动者贡献分应为 0.20 + 0.20×k/n（P0510）');
    if (C.starter.decayExempt !== true) e.push('启动者贡献分不受时效折权（P0510）');
    if (C.starter.valueRange[0] !== 0.20 || C.starter.valueRange[1] !== 0.40) e.push('启动者贡献分取值应落在 0.20～0.40（P0510）');

    /* 链上节点必做（P0511 硬约束二） */
    if (C.occupySlot !== true) e.push('项目链节点应占当月四件名额之一（P0511）');
    if (C.slotPerMonth !== 4) e.push('当月日常事务名额应为 4（与 view-events 的 EV.SLOTS 一致）');
    if (C.noStack.skip !== false || C.noStack.shelve !== false || C.noStack.worsen !== false) {
      e.push('链上节点不可跳过、不可搁置、不累积恶化值（P0511）');
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
