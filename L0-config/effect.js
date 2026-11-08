/* ============================================================================
 * L0-config / effect.js —— 效应层：廉洁度、来源加成、条线面板取向、搁置代价、人脉概率
 * ----------------------------------------------------------------------------
 * 为什么单列一个模块：
 *   原来的结算只有「四档基线」一个刻度，于是所有模板、所有来源、所有条线办完之后
 *   对人的影响完全一样 —— 6 件事件只是同一件事的六份拷贝，玩家当然选不出差别。
 *   用户口径（2026-11-08）：
 *     · 廉洁度原本在设定里有、实际没做，要补上，并且要真的影响走势；
 *     · 不同模板、不同事件的影响要拉开，落在政府面板（GDP/财政/环境/债务）
 *       与个人面板（僚属/人脉/廉洁/健康）上；
 *     · 搁置本身也是调整手段：久拖某条线的事伤僚属，久拖上级的事伤人脉；
 *     · 人脉高 → 考查与调动通过率更高，但也会被围猎，廉洁被侵蚀 → 审查风险上升；
 *     · 所有结果都内化成可计算的概率，不推演具体人事操作。
 *
 * 全部数值都是「相对强度」，不写绝对量：
 *   属性增量乘 k = size × coreCoef（部门核心度），面板增量是千分比 × 当前值。
 *   改动这里必须重跑 _dev/effectdiag.js（画像分离度与概率分布）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* ---------------- ① 廉洁（clean）：0~100，高＝清廉 ---------------- */
  /* 与 rep/sub/net 不同，廉洁是「慢变量」：
   *   单件事只推一点点，真正决定它的是每月向「基线」的回归，
   *   而基线由人脉决定 —— 人脉越广，饭局、请托、代收的场合越多，
   *   廉洁会被持续往下拉。这就是「人脉的收益与代价」共用一个旋钮。 */
  var CLEAN = {
    init: 78,

    /* 四档对廉洁的日常影响放在 settle.attrDelta[tier].clean（与其它档位向量同处），
     * 本模块只管「机制」：基线、回归、风险换算。避免两张表各写一份。 */

    /* 涉腐档（mods.corrupt）额外侵蚀，不乘 k：收了就是收了 */
    corruptHit: -9.0,
    /* 围猎中间态（先收后退/代收挂靠）额外侵蚀：比直接收轻，但会累积 */
    ledgerHit: -3.0,

    /* 稳态基线 = netBase − max(0, net − netFrom) × netDrag
     *   net=30 → 90；net=60 → 69；net=100 → 41
     * 人脉满格的人，廉洁的落点就在 40 出头 —— 不是惩罚，是场合决定的。
     * 这道落差正是「人脉的收益要用廉洁来付」的实现。 */
    netBase: 90,
    netFrom: 30,
    netDrag: 0.70,

    /* 每月向基线回归的比例（慢变量，比 rep/sub/net 的 2% 更慢？不，更快：
     * 廉洁靠「场合」维持，场合一直在，所以拉得更紧） */
    pull: 0.045,

    /* 廉洁对审查风险的「基线抬升」：riskBase = max(0, riskFrom − clean) × riskCoef
     *   clean=78 → 0；clean=60 → 21.6；clean=45 → 39.6；clean=30 → 57.6
     * 每月按 riskPull 向基线靠近，单月最多 +riskStep，避免一夜之间被立案。 */
    riskFrom: 78,
    riskCoef: 1.2,
    riskPull: 0.30,
    riskStep: 2.5,

    /* 廉洁过低时，立案定档上浮一档（同样的线索，干净的人叫「工作失误」，
     * 不干净的人叫「顶风违纪」） */
    bandAt: 45
  };

  /* ---------------- ② 来源加成：同样的档位，办不同来源的事代价不同 ---------------- */
  /* 加在四档基线之上（× k），只改幅度与落点，不改「较真 vs 圆融」的取舍方向。
   * 用户口径：直属上级的事久拖伤人脉；本部门的事久拖伤僚属；
   * 民生的久拖伤口碑；跨部门的久拖伤协作关系。 */
  var SRC = {
    bureau: {   /* 上级下发（本部门/本线） */
      great: { sub: -0.8, net: -0.3 },   /* 较真执法，下属先受不了 */
      pass:  { sub: 0.9 },               /* 按惯例办，护着下属 */
      poor:  { sub: -1.2 }               /* 糊弄出事，下属跟着背 */
    },
    people: {   /* 民生诉求 */
      great: { rep: 1.6 },
      good:  { rep: 0.4 },
      pass:  { rep: -0.4 },              /* 按老口径答复，群众看得出来 */
      poor:  { rep: -1.6 }
    },
    cross: {    /* 跨部门转交 */
      great: { net: -0.5 },              /* 较真退件，协作方不高兴 */
      good:  { net: 0.9 },
      pass:  { net: 0.7 },               /* 和稀泥，谁都不得罪 */
      poor:  { net: -1.0 }
    },
    key: {      /* 重点事项（多为直属上级盯的） */
      great: { net: 1.4 },               /* 办漂亮了，上面记你一功 */
      good:  { net: 0.9 },
      pass:  { net: -0.9 },              /* 应付了事，上面看得出来 */
      poor:  { net: -2.0 }
    },
    incident: { /* 突发事件 */
      great: { rep: 0.6 },
      good:  { rep: 0.3 },
      poor:  { rep: -1.2 }
    }
  };

  /* ---------------- ③ 条线（cluster）→ 政府面板取向 ---------------- */
  /* 乘在 settle.panelDelta[tier] 上，再按 size 缩放。
   * 负值是刻意的：招商、城建、交通办得越实，环境压力越大 —— 发展与环境的取舍
   * 就落在这里，而不是写在选项文本里喊口号。 */
  var CLUSTER_PANEL = {
    commerce_soe: { gdp: 1.60, fin: 1.30, env: -0.35, debt: 0.90 },  /* 招商/国企：GDP 与财政最快 */
    urban:        { gdp: 1.20, fin: 0.90, env: -0.30, debt: 1.50 },  /* 城建：拉投资也拉债务 */
    transport:    { gdp: 1.30, fin: 0.70, env: -0.20, debt: 1.80 },  /* 交通：重资产、重举债 */
    tech:         { gdp: 1.30, fin: 0.90, env: 0.40,  debt: 0.70 },
    agri_water:   { gdp: 0.70, fin: 0.80, env: 2.60,  debt: 0.50 },  /* 农水：环境改善最直接 */
    livelihood:   { gdp: 0.60, fin: 1.10, env: 0.60,  debt: 0.50 },  /* 民生：财政支出见效快 */
    culture:      { gdp: 0.40, fin: 0.50, env: 0.50,  debt: 0.30 },
    supply:       { gdp: 0.40, fin: 0.50, env: 0.30,  debt: 0.30 },
    justice:      { gdp: 0.20, fin: 0.30, env: 0.20,  debt: 0.20 },  /* 法检：不直接产出经济指标 */
    office_affairs: { gdp: 0.40, fin: 0.60, env: 0.30, debt: 0.60 }, /* 机关事务：传导弱但不为零 */
    statistics:   { gdp: 0.50, fin: 0.30, env: 0.10,  debt: 0.20 },
    archive:      { gdp: 0.10, fin: 0.10, env: 0.10,  debt: 0.10 }
  };
  var CLUSTER_DEFAULT = { gdp: 0.40, fin: 0.40, env: 0.30, debt: 0.30 };

  /* ---------------- ④ 搁置代价 ----------------
   * 原来「放一放」只做一件事：下个月更容易再出现（pool.dropRate）。
   * 于是搁置是零成本的，玩家可以随便拖。现在按来源累计，越过阈值就落到属性上。
   * w 是单件事的累计权重（乘 size），acc 是触发阈值。 */
  var SKIP = {
    acc: 4.0,
    bySource: {
      bureau:   { sub: -1.5 },                    /* 本线久拖：下属跟着你混日子 */
      key:      { net: -2.0, risk: 2.0 },         /* 上级盯的事久拖：上面记你一笔 */
      people:   { rep: -1.5 },                    /* 民生久拖：口碑塌 */
      cross:    { net: -1.0 },                    /* 协作久拖：别的部门不再找你 */
      incident: { rep: -1.0 }
    },
    /* 单月单来源封顶，避免一次清仓式搁置把人打穿 */
    monthCap: { sub: 3.0, net: 3.0, rep: 3.0, risk: 6.0 },
    /* 连续搁置同一来源的额外压力：第 n 次累计时，代价 × (1 + 0.15×(n−1))，最多 2 倍 */
    escalate: 0.15,
    escalateMax: 2.0
  };

  /* ---------------- ⑤ 人脉 → 概率（考查/调动/晋升） ---------------- */
  /* 用户口径：人脉高，上级考查通过、上级调动、自主晋升的成功率更大。
   * 这里不改历史权重表（score.js T36），而是作为一个**乘性校正**加在最终概率上，
   * 语义是「同样条件的两个人，人脉广的那个更容易过会」。 */
  var NET_PROB = {
    mid: 50,        /* 人脉中性值 */
    coef: 0.0030,   /* 每偏离 1 点，概率 ±0.3%；net=100 → ×1.15，net=0 → ×0.85 */
    cap: [0.80, 1.20]
  };

  /* ---------------- ⑥ 围猎压力 ----------------
   * exposure 0~1：人脉越广、廉洁越低，被围猎的机会越多。
   * 用于突发事件池的加权（围猎类 vs 危机类）与记录展示。 */
  var TRAP = {
    netFrom: 55,
    netSpan: 45,
    netW: 0.55,
    cleanFrom: 70,
    cleanSpan: 45,
    cleanW: 0.45
  };

  ST.cfg.effect = {
    _src: '用户口径 2026-11-08（廉洁度、搁置代价、来源区分、人脉概率）；3.1.2 / 3.4.5 / 3.5.4',
    clean: CLEAN,
    srcAttr: SRC,
    clusterPanel: CLUSTER_PANEL,
    clusterDefault: CLUSTER_DEFAULT,
    skip: SKIP,
    netProb: NET_PROB,
    trap: TRAP
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.effect = function () {
    var E = ST.cfg.effect, e = [], k;

    /* 廉洁：初值在区间内；四档方向由 settle 保证；人脉必是负向拉力 */
    var C = E.clean;
    if (!(C.init > 0 && C.init <= 100)) e.push('clean.init 应在 (0,100]');
    if (!(C.netDrag > 0)) e.push('clean.netDrag 应为正 —— 人脉是廉洁的拉力，不能反过来');
    if (!(C.pull > 0 && C.pull < 0.30)) e.push('clean.pull 应在 (0,0.30)');
    if (!(C.riskCoef > 0)) e.push('clean.riskCoef 应为正');
    if (!(C.bandAt > 0 && C.bandAt < C.riskFrom)) e.push('clean.bandAt 应低于 riskFrom');
    /* 基线不能低到「人脉满格就一定违纪」：net=100 时基线应仍在 35 以上。
     * 40 出头意味着「人脉满格的人长期挂在立案线以下、但一直在视野内」——
     * 再叠一两件围猎就过线，这正是要的手感：不是判决，是危险。 */
    var floorAtFullNet = C.netBase - (100 - C.netFrom) * C.netDrag;
    if (!(floorAtFullNet >= 35)) {
      e.push('人脉满格时的廉洁基线（' + floorAtFullNet.toFixed(1) + '）不应低于 35 —— 人脉是风险不是判决');
    }

    /* 来源加成：key/people 的正向档必须存在，否则「办上级的事涨人脉」不成立 */
    if (!E.srcAttr.key || !(E.srcAttr.key.great.net > 0)) {
      e.push('srcAttr.key.great.net 应为正 —— 上级的事办漂亮了要涨人脉');
    }
    if (!E.srcAttr.people || !(E.srcAttr.people.great.rep > 0)) {
      e.push('srcAttr.people.great.rep 应为正 —— 民生办实了要涨口碑');
    }
    if (!E.srcAttr.bureau || !(E.srcAttr.bureau.great.sub < 0)) {
      e.push('srcAttr.bureau.great.sub 应为负 —— 本线较真先得罪下属');
    }
    if (!E.srcAttr.key || !(E.srcAttr.key.poor.net < 0)) {
      e.push('srcAttr.key.poor.net 应为负 —— 上级交办敷衍要掉人脉');
    }

    /* 条线面板：每一档都必须是四个数，且至少有一条会伤环境（取舍存在） */
    var negEnv = 0;
    for (k in E.clusterPanel) {
      if (!Object.prototype.hasOwnProperty.call(E.clusterPanel, k)) continue;
      var w = E.clusterPanel[k];
      ['gdp', 'fin', 'env', 'debt'].forEach(function (f) {
        if (typeof w[f] !== 'number') e.push('clusterPanel.' + k + '.' + f + ' 缺失');
      });
      if (w.env < 0) negEnv++;
    }
    if (!negEnv) e.push('clusterPanel 至少要有一条线会压环境 —— 发展与环境的取舍不能缺席');
    if (!E.clusterPanel[Object.keys(E.clusterPanel)[0]]) e.push('clusterPanel 为空');

    /* 搁置：必须至少有一条落到属性上，否则搁置还是零成本 */
    var SS = E.skip, anyAttr = false;
    for (k in SS.bySource) {
      if (!Object.prototype.hasOwnProperty.call(SS.bySource, k)) continue;
      var b = SS.bySource[k];
      if (typeof b.sub === 'number' || typeof b.net === 'number' || typeof b.rep === 'number') anyAttr = true;
    }
    if (!anyAttr) e.push('skip.bySource 至少要有一条落到 sub/net/rep 上');
    if (!(SS.acc > 0)) e.push('skip.acc 应为正');

    /* 人脉概率：中性值两侧对称，且封顶不超过 1.25 倍 */
    var N = E.netProb;
    if (!(N.cap[0] < 1 && N.cap[1] > 1)) e.push('netProb.cap 应包住 1');
    if (!(N.cap[1] <= 1.25)) e.push('netProb.cap 上限不宜超过 1.25（人脉不是万能钥匙）');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
