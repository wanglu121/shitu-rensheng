/* ============================================================================
 * L0-config / settle.js —— 事件结算四档基线向量、属性变动硬上限、保护线
 * _src:
 *   · 3.5.2 事件结算与数值化模板（P0191，T10「S=1.0 基准区间」）
 *   · 3.5.4【属性变动幅度·硬性上限】（P0211）——单次上限、保护线
 *   · 3.4.5 事件类型→面板Δ（P0171，T4）——四面板Δ方向
 *   · 3.1.2 人脉口径（P0071，优秀档 +3~5）——补充 net 量级
 * ----------------------------------------------------------------------------
 * 口径说明：
 *   · attrDelta 各字段为 T10 区间取中点（S=1.0）；实际结算再乘事件大小 S
 *     与部门核心度档（核心1.00/重要0.70/一般0.45/二线0.20，见 3.5.14 P0484）。
 *   · health 是「耗损量」，正数＝扣健康（3.1.1：健康只减不增）。
 *   · risk / pub 的量纲：T10 只给方向（风险↑↓、舆情↑↓、可升级），不给数值；
 *     本文件以「审查风险增量（百分点）／舆情压力增量（0–100 指数）」给出基准量级，
 *     正数＝恶化、负数＝改善，量级参照 P0215 示例（非法所得+80万、审查风险+25%）。
 *   · net（人脉）不在 3.5.2 结算向量内，按 3.1.2「优秀 +3~5、灰色捷径 +6~8」口径补量级。
 *   · 资产/非法所得：3.4 与 3.5.2 均无「档位表」（只给方向与示例金额），金额走
 *     3.5.13（四）涉案金额档（见 econ.js bribeByRank）；故本文件不设 assetRate。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 四档键序（与 3.5.2 的「差 / 合格 / 良好 / 优秀」一致） */
  var TIERS = ['poor', 'pass', 'good', 'great'];
  var NAME = { poor: '差', pass: '合格', good: '良好', great: '优秀' };

  /* 四档基线向量（S=1.0）。T10 列：政绩/口碑/僚属/健康耗损取区间中点；
   * 政绩：差 −3~0→−1.5、合格 0~+2→+1、良好 +4~6→+5、优秀 +8~12→+10；
   * 口碑：差 −3~−5→−4、良好 +1~3→+2、优秀 +3~5→+4；
   * 僚属：差 −2~−4→−3、良好 +1~2→+1.5、优秀 +2~4→+3；
   * 健康耗损：差 2~4→3、合格/良好 0~1→0.5、优秀 1~2→1.5。 */
  var ATTR = {
    /* risk ＝「审查风险」是违纪线索的累积，只有办砸/越权/涉腐才涨；
     * 合格与良好都不该往上涨 —— 旧值 pass/good 各 +3/+2，一年 36 件就是 +100，
     * 任何人都会被「自己正常干活」推进审查，这是错的（已修）。 */
    /* ⚠ poor 的 risk 从 12 改为 0：办砸是「没干好」，不是「违纪线索」。
     * 原来一年 36 件里只要有几件办砸，一年就能攒满 100 → 年年被审查 → 记大过 → 撤职，
     * 结果「随机选」的玩家活不过 7 年。审查风险只该由越权（overreach）与涉腐（corrupt）提供。 */
    poor:  { pol: -1.5, rep: -4, sub: -3,  net: -1, health: 3,   risk: 0, pub: 10 },  // ⚠待定：net/pub 无量纲出处
    pass:  { pol: 1,    rep: 0,  sub: 0,   net: 0,  health: 0.5, risk: 0,  pub: 0 },
    good:  { pol: 5,    rep: 2,  sub: 1.5, net: 1,  health: 0.5, risk: 0,  pub: 0 },
    great: { pol: 10,   rep: 4,  sub: 3,   net: 3,  health: 1.5, risk: -2, pub: -4 }
  };

  /* 四档对四面板的默认Δ。3.4.5 的方向按事件类型给定（招商/救助/环保/债务…各异），
   * 档位本身不决定方向；本表只给「通用基准强度」，实际取 3.4.5 方向 × 本强度 × S。
   * 正数＝该指标上升；env 上升为改善、debt 上升为恶化。 */
  /* ⚠ 相对量纲（2026-11-01 修正）：原来这里是「亿元」绝对值，但同一个 +4 对
   *   一个县（GDP 300 亿）和对一个省（GDP 5 万亿）是一样的，跑 13 年能把县财政
   *   收入从 21 亿推到 747 亿。现改为：
   *     · gdp / fin / debt —— 单位是「千分比（‰）× 当前值」，即 dv = 当前值 × v/1000
   *     · env —— 单位是「指数点」，绝对值（环境指数 0~100，本来就是对数式的刻度）
   *   校准依据：一局 38 年约 1300 件事，全程优秀 → gdp/fin ≈ e^(0.0006×1300)≈2.2 倍，
   *   与「一个县的 GDP 二十几年翻一番」相符。 */
  var PANEL = {
    /* env 是 0~100 的指数，量级要小得多：全程优秀也只涨十来点，全程敷衍才掉十几点 */
    poor:  { gdp: -0.60, fin: -0.80, env: -0.02, debt: 0.40 },  // 差档：经济负增长、财政缩水、债务抬高
    pass:  { gdp:  0.10, fin:  0.05, env:  0.000, debt: 0.05 },
    good:  { gdp:  0.35, fin:  0.30, env:  0.004, debt: 0.02 },
    great: { gdp:  0.60, fin:  0.55, env:  0.008, debt: 0.00 }
  };
  /* 各字段的量纲（applyDelta 按这个分流） */
  var PANEL_UNIT = { gdp: 'permille', fin: 'permille', env: 'point', debt: 'permille' };

  ST.cfg.settle = {
    _src: '3.5.2/T10；3.5.4【属性变动幅度·硬性上限】P0211；3.4.5/T4；3.1.2 P0071',

    tiers: TIERS,
    tierName: NAME,

    /* 四档基线向量（S=1.0；键：政绩/口碑/僚属/人脉/健康耗损/审查风险/舆情） */
    attrDelta: ATTR,

    /* 四档对四面板（GDP/财政/环境/债务）的默认Δ */
    panelDelta: PANEL,
    panelUnit: PANEL_UNIT,

    /* 3.5.4【属性变动幅度·硬性上限】P0211：单次变动上限（special＝特殊情形） */
    attrCap: {
      health: 3,        // ①健康耗损单次 ≤3（重特大事故等特殊 ≤5）
      healthSpecial: 5,
      rep: 5,           // ②口碑单次 ±5（特殊 ±8）
      repSpecial: 8,
      sub: 5,           // ③僚属单次 ±5（特殊 ±8）
      subSpecial: 8,
      net: 3,           // ④人脉单次 ±3（特殊 ±5）
      netSpecial: 5,
      pol: null,        // ⑥政绩不受此项约束（null＝不限制）
      asset: null,      // ⑤资产按 S 与实际金额结算，不设等额上限
      risk: null,       // ⑤审查风险同上
      pub: null         // ⑤舆情同上
    },

    /* ⑦保护线：任何单次结算后 健康≥10、口碑/僚属/人脉≥5、任一属性≤100 */
    guard: { healthMin: 10, attrMin: 5, attrMax: 100 }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.settle = function () {
    var U = ST.cfg.util, e = [], S = ST.cfg.settle, i, k, t, cap = S.attrCap;
    var ATTR_FIELDS = ['pol', 'rep', 'sub', 'net', 'health', 'risk', 'pub'];
    var PANEL_FIELDS = ['gdp', 'fin', 'env', 'debt'];

    e = e.concat(U.len(S.tiers, 4, '四档列表'));
    if (S.tiers.join(',') !== 'poor,pass,good,great') {
      e.push('四档顺序应为 poor,pass,good,great，实为 ' + S.tiers.join(','));
    }

    for (i = 0; i < TIERS.length; i++) {
      t = TIERS[i];
      if (!S.tierName[t]) e.push('缺少档位中文名 ' + t);
      if (!S.attrDelta[t]) { e.push('缺少 attrDelta.' + t); continue; }
      for (k = 0; k < ATTR_FIELDS.length; k++) {
        e = e.concat(U.num(S.attrDelta[t], ATTR_FIELDS[k], undefined, undefined,
          'attrDelta.' + t + '.' + ATTR_FIELDS[k]));
      }
      if (!S.panelDelta[t]) { e.push('缺少 panelDelta.' + t); continue; }
      for (k = 0; k < PANEL_FIELDS.length; k++) {
        e = e.concat(U.num(S.panelDelta[t], PANEL_FIELDS[k], undefined, undefined,
          'panelDelta.' + t + '.' + PANEL_FIELDS[k]));
      }
    }

    /* 健康耗损只增不减：四档 health 必须 ≥0；差档耗损应为最高档 */
    for (i = 0; i < TIERS.length; i++) {
      var h = S.attrDelta[TIERS[i]] && S.attrDelta[TIERS[i]].health;
      if (typeof h === 'number' && h < 0) e.push('attrDelta.' + TIERS[i] + '.health 为负，健康耗损不得为负');
    }
    if (S.attrDelta.poor && S.attrDelta.great && S.attrDelta.poor.health < S.attrDelta.great.health) {
      e.push('差档健康耗损应不低于优秀档');
    }

    /* 政绩随档位递增（差 ≤ 合格 ≤ 良好 ≤ 优秀） */
    if (!(S.attrDelta.poor.pol <= S.attrDelta.pass.pol &&
          S.attrDelta.pass.pol <= S.attrDelta.good.pol &&
          S.attrDelta.good.pol <= S.attrDelta.great.pol)) {
      e.push('attrDelta 政绩未按 差≤合格≤良好≤优秀 递增');
    }

    /* 3.5.4 硬性上限逐项核对 */
    if (cap.health !== 3) e.push('attrCap.health 应为 3，实为 ' + cap.health);
    if (cap.healthSpecial !== 5) e.push('attrCap.healthSpecial 应为 5，实为 ' + cap.healthSpecial);
    if (cap.rep !== 5) e.push('attrCap.rep 应为 5，实为 ' + cap.rep);
    if (cap.repSpecial !== 8) e.push('attrCap.repSpecial 应为 8，实为 ' + cap.repSpecial);
    if (cap.sub !== 5) e.push('attrCap.sub 应为 5，实为 ' + cap.sub);
    if (cap.subSpecial !== 8) e.push('attrCap.subSpecial 应为 8，实为 ' + cap.subSpecial);
    if (cap.net !== 3) e.push('attrCap.net 应为 3，实为 ' + cap.net);
    if (cap.netSpecial !== 5) e.push('attrCap.netSpecial 应为 5，实为 ' + cap.netSpecial);
    if (cap.pol !== null) e.push('attrCap.pol 应为 null（政绩不受单次上限约束）');
    if (cap.asset !== null || cap.risk !== null || cap.pub !== null) {
      e.push('资产/审查风险/舆情不应设等额上限（应为 null）');
    }
    if (cap.healthSpecial < cap.health) e.push('健康特殊上限应不低于常规上限');
    if (cap.repSpecial < cap.rep) e.push('口碑特殊上限应不低于常规上限');
    if (cap.subSpecial < cap.sub) e.push('僚属特殊上限应不低于常规上限');
    if (cap.netSpecial < cap.net) e.push('人脉特殊上限应不低于常规上限');

    /* 保护线：min < max 且非负 */
    var g = S.guard;
    if (!(typeof g.healthMin === 'number' && g.healthMin >= 0)) e.push('guard.healthMin 非法');
    if (!(typeof g.attrMin === 'number' && g.attrMin >= 0)) e.push('guard.attrMin 非法');
    if (!(typeof g.attrMax === 'number' && g.attrMax > 0)) e.push('guard.attrMax 非法');
    if (!(g.healthMin < g.attrMax)) e.push('guard.healthMin 应小于 attrMax');
    if (!(g.attrMin < g.attrMax)) e.push('guard.attrMin 应小于 attrMax');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
