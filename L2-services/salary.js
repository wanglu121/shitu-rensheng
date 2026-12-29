/* ============================================================================
 * L2-services / salary.js —— 薪酬结算（4.3 月薪 + 年终补贴 + 三类加成）
 * ----------------------------------------------------------------------------
 * 规格口径（4.3）：
 *   实发年薪 = 当年月薪×12 + 年终补贴
 *   月薪     = 入职单位层级基数 × 地区经济系数 ×(1 + 绩效加成 + 职务变动加成)
 *              —— 基数按**入职时单位层级**锚定，与职级无关，仅每年 1 月可变更
 *   年终补贴 = 部门基数 × 绩效档系数 × 地区系数（固定额，不参与任何百分比加成；
 *              绩效档取上一年绩效 s.perf.band，1 月结算上一年时定档，与职级无关）
 *   加成     = 绩效加成(0/5%/15%/30%) 与 职务变动加成(晋升30%/重用15%) **按百分比相加、不连乘**
 *              同一自然年多次职务变动取 max 不叠加；次年 1 月起执行
 * 4.4 联动：绩效不合格当年一律不涨薪、暂缓晋升
 * ----------------------------------------------------------------------------
 * 状态：
 *   s.money                     存款（元）
 *   s.pay = {
 *     unitBand, base,           入职单位层级与锚定基数
 *     region,                   地区经济档 T1/T2/T3
 *     perfBonus, postBonus,     当前生效的两类加成（次年 1 月才更新）
 *     pendingPost,              本年度累积的职务变动加成（取 max）
 *     daysPaid                  已发月数（入职当年按实际在任月数）
 *   }
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = ST.svc = ST.svc || {};
  var SAL = P.salary = {};

  function cfg() { return ST.cfg.salary; }

  /* 部门基数：优先按 post.line 命中 36 线基数表；线缺失时按部门名
   * 旧映射；再缺失走 govGeneral 35000 兜底（防御，正常路径不命中）。 */
  SAL.deptBaseOf = function (s) {
    var C = cfg();
    var line = s && s.post && s.post.line;
    var byLine = C.yearEnd.deptBaseByLine || {};
    if (line && byLine[line] > 0) return { base: byLine[line], hit: 'line', line: line };
    var key = deptKeyOf(s);
    if (C.yearEnd.deptBase[key] > 0) return { base: C.yearEnd.deptBase[key], hit: 'deptName', key: key };
    return { base: C.yearEnd.deptBase.govGeneral || 35000, hit: 'fallback' };
  };
  function deptKeyOf(s) {
    /* 部门名 -> 条线走 institutions 专有词表（最长词条命中，
     * 「人民政府办公室」判 govOffice 不误命中民政）。 */
    var I = ST.cfg && ST.cfg.institutions;
    var line = I && I.lineOf ? I.lineOf((s.post && s.post.deptName) || '') : null;
    return { fin: 'finance', pub: 'police', edu: 'education',
      mca: 'civilAffairs' }[line] || 'govGeneral';
  }
  SAL.deptKeyOf = deptKeyOf;

  /* 职级提升时的基数累加更新 (m01747) */
  SAL.updateBaseOnPromo = function (s, newLv) {
    if (!s.pay) return;
    /* 涨幅累加而非乘法：每升一级基数增加原基数的 promoBaseRaise（暂定 15%，真源 L0） */
    var promoRaise = cfg().promoBaseRaise;
    s.pay.base = Math.round(s.pay.base * (1 + promoRaise));
    /* 基数封顶（用户 2026-11-25 薪资调控）：晋升跳档也不例外 */
    var cap = SAL.baseCap(s);
    if (cap > 0 && s.pay.base > cap) s.pay.base = cap;
  };

  /* 基数封顶：base ≤ 入职单位层级基数 × baseCapRatio（用户 2026-11-25）。
   * 年度调薪与晋升累加都是乘法复利，无封顶时三十年优秀路线月薪会破 5 万；
   * 两个增长点之后统一钳在这里，调动系数口径（SAL.relocate）不受影响。 */
  SAL.baseCap = function (s) {
    var C = cfg();
    if (!s.pay || !C.unitBase[s.pay.unitBand]) return 0;
    return Math.round(C.unitBase[s.pay.unitBand] * (C.baseCapRatio || 2.5));
  };

  SAL.init = function (s, rng) {
    var C = cfg();
    var band = (s.post && s.post.band) || 'county';
    var unitBand = (band === 'town' || band === 'county' || band === 'city') ? band
      : (band === 'province' ? 'province' : 'central');
    var region = rng ? rng.pick(['T1', 'T2', 'T2', 'T2', 'T3', 'T3']) : 'T2';   /* 约 T1 1/6、T2 1/2、T3 1/3 */
    s.money = s.money || 0;
    s.pay = {
      unitBand: unitBand,
      base: C.unitBase[unitBand],
      region: region,
      perfBonus: 0,
      postBonus: 0,
      pendingPost: 0,
      daysPaid: 0
    };
    return s.pay;
  };

  /* 跨部门／跨层级调动（用户 m18906④）：新月薪 = 原单位月薪 × 调动系数。
   * 系数按 destination 层级 × destination 地区档查表，钳在 [min, max]；
   * 实发额等于旧月薪×系数；基数反推（月薪 = base × regionCoef × (1+加成)）。
   * 注意：SAL.init 读的是 `s.post.band`，调用方传 destBand 为准——
   *   调用点在 OF.apply 里岗位已被替换成候选，但本函数被单独复用于「部委→乡镇」
   *   这类没有现成 s.post 的场景，所以这里直接把 unitBand 钉到 destBand 上。 */
  SAL.relocate = function (s, destBand, rng) {
    if (!s.pay) return s.pay;
    var C = cfg();
    var oldMonthly = SAL.monthly(s);
    if (!oldMonthly || oldMonthly <= 0) return s.pay;           /* 无旧薪可锚定 → 保持 init 口径 */

    var t = C.transfer || {};
    var bandKey = (destBand === 'town' || destBand === 'county' || destBand === 'city') ? destBand
      : (destBand === 'province' ? 'province' : 'central');

    /* 用户 2026-11-18：调动只换「单位层级」，地区经济档与加成结构都必须沿用原值——
     * 旧实现调 SAL.init 会重抽 region（40 局 19 次档位漂移）并清零绩效/职务加成，
     * 工资看似等于「原月薪×系数」，实则是虚高 base 伪装出来的，下次涨薪即崩。
     * 约定：新月薪 = 原月薪 ×（目的地层级 × 原地区档）系数，加成原样保留。 */
    var region = s.pay.region || 'T2';
    var bonus = (s.pay.perfBonus || 0) + (s.pay.postBonus || 0);
    var daysPaid = s.pay.daysPaid;
    s.pay.unitBand = bandKey;             /* 目的地层级才是实付口径 */
    s.pay.region = region;                /* 地区档沿用，不重抽 */

    var ratio = t.table && t.table[bandKey] ? (t.table[bandKey][region] || 1) : 1;
    if (typeof ratio !== 'number' || !(ratio > 0)) ratio = 1;
    ratio = Math.min(t.max || 1.2, Math.max(t.min || 0.6, ratio));

    var target = Math.round(oldMonthly * ratio);
    var regionCoef = (s.pay.unitBand === 'central' && C.anchor.centralNoRegionCoef)
      ? 1 : (C.salaryCoef[region] || 1);
    /* 基数只作为「月薪 = 基数 × 地区系数 × (1+加成)」的反推锚点：
     * 用户 m18906④ 要求实发严格等于「原月薪 × 系数」（钳 60%~120%）。
     * 旧实现 `Math.max(unitBase[目的地], base)` 会在「低层级 → 高层级」
     * （乡镇→省直/中央）时把基数硬垫到目的地基数（4000→8000），
     * 月薪一下翻到原值的 2 倍、突破 120% 上限——所以反向调动必须去垫底。 */
    var base = Math.round(target / (regionCoef * (1 + bonus)));
    s.pay.base = Math.max(200, base);
    if (daysPaid != null) s.pay.daysPaid = daysPaid;   /* 已发月数跨调动延续 */
    /* 公式文本与实算一致：基数取整（及 200 下限）后实发月薪与
     * 「原月薪 × 查表系数」可差数元，文本若只印查表系数两位数，
     * 玩家按公式复算对不上实发。此处按实发反推有效系数印足
     * 精度（5 位小数，原月薪量级下复算误差 <0.2 元），并把
     * 实发额写进公式；查表系数另存 tableRatio 备查。 */
    var actual = SAL.monthly(s);
    var effRatio = oldMonthly > 0 ? actual / oldMonthly : ratio;
    var effText = effRatio.toFixed(5).replace(/0+$/, '').replace(/\.$/, '.0');
    if (effText.indexOf('.') >= 0 && effText.split('.')[1].length < 2)
      effText = effRatio.toFixed(2);
    s.pay.transfer = {
      fromUnit: '换算前原月薪 ' + oldMonthly, ratio: effRatio,
      tableRatio: ratio, actualMonthly: actual,
      text: '调动后月薪 = 原月薪 ' + oldMonthly + ' × ' + effText +
        ' = ' + actual
    };
    return s.pay;
  };

  /* 当月月薪 */
  SAL.monthly = function (s) {
    var C = cfg(), pay = s.pay;
    if (!pay) return 0;
    var bonus = pay.perfBonus + pay.postBonus;              /* 相加不连乘 */
    var regionCoef = (pay.unitBand === 'central' && C.anchor.centralNoRegionCoef)
      ? 1 : (C.salaryCoef[pay.region] || 1);

    var gross = Math.round(pay.base * regionCoef * (1 + bonus));

    return gross;
  };

  /* 绩效档系数：band 缺省取 s.perf.band（上一年度绩效，engine.yearEnd 在
   * 1 月结算上一年时先定档再算补贴）；无上年绩效（首年初始合格档／字段缺失）
   * 按合格 1.0。职级不参与。 */
  SAL.perfCoefOf = function (s, band) {
    var pc = cfg().yearEnd.perfCoef || {};
    var b = band || (s && s.perf && s.perf.band) || 'pass';
    return typeof pc[b] === 'number' ? pc[b] : (typeof pc.pass === 'number' ? pc.pass : 1);
  };

  /* 年终补贴地区系数（2026-12-22 连续化）：按所在地实际经济指标取值，
   * 不再只看 T1/T2/T3 三档。真源 s.panels：居民人均可支配收入（万元）
   * 与一般公共预算收入/GDP 财政份额，按本级 T2 基准归一化后加权对数
   * 映射，钳 [0.65, 1.45]；中央部委恒 1.6；面板缺失退回档位锚点。
   * 与月薪 salaryCoef、支出 expense.regionCoef 是三套口径，互不影响。
   * 公式与参数真源 L0-config/salary.js yearEnd.regionCoefCont。 */
  SAL.subsidyRegionCoefOf = function (s) {
    var C = cfg(), pay = s && s.pay;
    if (!pay) return 1;
    var rc = C.yearEnd.regionCoef || {};
    if (pay.unitBand === 'central') return rc.central || 1.6;
    var cont = C.yearEnd.regionCoefCont || {};
    var p = s.panels || {};
    var band = (s.post && s.post.band) || pay.unitBand;
    var incomeRef = cont.incomeRefByBand && cont.incomeRefByBand[band];
    var income = p.income, gdp = p.gdp, budget = p.budget;
    if (!(income > 0) || !(incomeRef > 0) || !(gdp > 0) || !(budget > 0)) {
      return rc[pay.region] || 1;   /* 面板缺失：档位锚点兜底 */
    }
    var score = (cont.incomeWeight || 0.7) * Math.log(income / incomeRef) +
      (cont.fiscalWeight || 0.3) * Math.log((budget / gdp) / (cont.fiscalShareRef || 0.09));
    var coef = 1 + (cont.slope || 0.9) * score;
    var lo = cont.min || 0.65, hi = cont.max || 1.45;
    return Math.min(hi, Math.max(lo, coef));
  };

  /* 年终补贴 = 部门基数 × 绩效档系数 × 地区系数（连续映射，见上） */
  SAL.yearEndSubsidy = function (s, band) {
    var pay = s.pay;
    if (!pay) return 0;
    var deptBase = SAL.deptBaseOf(s).base;
    return Math.round(deptBase * SAL.perfCoefOf(s, band) * SAL.subsidyRegionCoefOf(s));
  };

  /* 每月发放（在月推进里调）*/
  SAL.payMonth = function (s) {
    var v = SAL.monthly(s);
    s.money = (s.money || 0) + v;
    /* 累计合法收入（3.1 财产来源说明的分母） */
    if (ST.svc.asset && ST.svc.asset.income) ST.svc.asset.income(s, v);
    if (s.pay) s.pay.daysPaid = (s.pay.daysPaid || 0) + 1;

    /* 公积金与年金入账 (m01849) */
    var fund = 0, annuity = 0;
    if (ST.svc.asset && ST.svc.asset.init) {
      var a = ST.svc.asset.init(s);
      /* 公积金/年金按月薪比例入账（真源 L0 welfare，默认 12% / 4%） */
      var W = cfg().welfare;
      fund = Math.round(v * W.providentRate); annuity = Math.round(v * W.annuityRate);
      a.providentFund += fund;
      a.annuity += annuity;
      ST.svc.asset.income(s, fund + annuity);
    }
    /* 工资流水一条：amount 只记到手现金，公积金/年金在 note 里交代（非现金） */
    if (v > 0 && ST.svc.asset && ST.svc.asset.log) {
      ST.svc.asset.log(s, 'salary', v, '工资到账' +
        (fund || annuity ? '（公积金 ' + fund + ' 元、年金 ' + annuity + ' 元另入账户）' : ''));
    }

    return v;
  };

  /* 职务变动加成：同年取 max（晋升 30% / 重用 15%）*/
  SAL.markPostChange = function (s, kind) {
    var C = cfg();
    var pct = kind === 'promote' ? C.postChange.promote
      : (kind === 'reuse' ? C.postChange.reuse : 0);
    if (!pct || !s.pay) return 0;
    s.pay.pendingPost = Math.max(s.pay.pendingPost || 0, pct);
    return s.pay.pendingPost;
  };

  /* 降级薪酬折减（用户 2026-11-09 定口径：降级减薪，月薪按新职级重算）。
   * 月薪基数原本锚定入职单位层级、与职级无关（4.3）——晋升不动它，降级也不能白降。
   * 复用层级系数表（levelCoef，现仅供降级折算）作职级比例：base ×= lc[新lv] / lc[旧lv]，
   * 降一级约 -6%~7%；择岗/直改落地当月即生效（不等次年 1 月，防被年度涨薪对冲）。
   * 职务变动加成一并清零（源于职务变动，降级即失效）；绩效加成保留。
   * 年终补贴按上一年绩效档发、与职级无关，降级不直接改补贴，此处不处理。
   * 返回减薪记录 {oldLv,newLv,oldBase,newBase}；未降级 / 未启用返回 null。 */
  SAL.onDemote = function (s, oldLv, newLv) {
    if (!s || !s.pay) return null;
    var C = cfg(), D = C.demotion || {};
    if (!D.payCut) return null;
    oldLv = (oldLv != null) ? oldLv : s.lv;
    newLv = (newLv != null) ? newLv : s.lv;
    if (!(newLv < oldLv)) return null;          /* 只对真正的降级生效 */
    var lc = C.yearEnd.levelCoef;
    var o = lc['lv' + oldLv], n = lc['lv' + newLv];
    var oldBase = s.pay.base, base = oldBase;
    if (D.rebaseByLevelCoef && typeof o === 'number' && typeof n === 'number' && o > 0) {
      base = Math.round(base * n / o);
    }
    if (D.floorRatio > 0) {
      /* 下限钳在入职单位层级基数 × floorRatio；原基数本已低于下限时只降不升 */
      var fl = Math.round((C.unitBase[s.pay.unitBand] || 0) * D.floorRatio);
      if (fl > 0 && base < fl && oldBase > fl) base = fl;
    }
    if (base > oldBase) base = oldBase;         /* 硬保底：减薪只降不升 */
    s.pay.base = base;
    if (D.clearPostBonus) { s.pay.postBonus = 0; s.pay.pendingPost = 0; }
    s.pay.demoteLog = {
      y: s.date.y, m: s.date.m,
      oldLv: oldLv, newLv: newLv,
      oldBase: oldBase, newBase: base
    };
    return s.pay.demoteLog;
  };

  /* 每年 1 月：结算上一年年终补贴 + 更新加成（4.3「次年 1 月执行」）*/
  SAL.newYear = function (s, earnedSubsidy, settledYear) {
    var C = cfg(), out = { subsidy: 0, bonusBefore: 0, bonusAfter: 0, frozen: false, capped: false };

    /* 上一年年终补贴 */
    out.subsidy = typeof earnedSubsidy === 'number' ? earnedSubsidy : SAL.yearEndSubsidy(s);
    s.money = (s.money || 0) + out.subsidy;
    if (ST.svc.asset && ST.svc.asset.income) ST.svc.asset.income(s, out.subsidy);
    if (out.subsidy > 0 && ST.svc.asset && ST.svc.asset.log)
      ST.svc.asset.log(s, 'salary', out.subsidy, '年终补贴到账');

    if (!s.pay) return out;
    out.bonusBefore = s.pay.perfBonus + s.pay.postBonus;

    /* 4.4：绩效不合格当年不涨薪；5.1：记过/记大过当年不涨薪 */
    var band = (s.perf && s.perf.band) || 'pass';
    var bad = (band === 'fail');
    var payFrozen = ST.svc.punish && ST.svc.punish.payFrozen ? ST.svc.punish.payFrozen(s, settledYear) : false;
    out.frozen = bad || payFrozen;

    if (!bad && !payFrozen) {
      /* 绩效加成查表：s.perf.band 用 fail/pass/good/excellent 词表（score.bands），
       * perfBonus 表按事件档位词表 bad/pass/good/great 标键——此处做一次映射，
       * 否则优秀档（excellent）查不到键、绩效加成恒为 0。 */
      var pbKey = band === 'excellent' ? 'great' : (band === 'fail' ? 'bad' : band);
      s.pay.perfBonus = C.perfBonus[pbKey] != null ? C.perfBonus[pbKey] : 0;
      s.pay.postBonus = s.pay.pendingPost || 0;
      s.pay.pendingPost = 0;

      /* 4.3 绩效与涨幅联动：基数随年度递增 (3%, 6%, 10%)，
       * 之后钳在「入职单位层级基数 × baseCapRatio」（用户 2026-11-25 薪资调控） */
      var raise = C.annualRaise[band] != null ? C.annualRaise[band] : C.annualRaise.pass;
      s.pay.base = Math.round(s.pay.base * (1 + raise));
      var cap = SAL.baseCap(s);
      if (cap > 0 && s.pay.base > cap) { s.pay.base = cap; out.capped = true; }
    }
    out.bonusAfter = s.pay.perfBonus + s.pay.postBonus;
    return out;
  };

  /* 展示用：年薪估算（当前加成不变的情况下）*/
  SAL.annualPreview = function (s) {
    return SAL.monthly(s) * 12 + SAL.yearEndSubsidy(s);
  };

  SAL.format = function (v) {
    v = Math.round(v || 0);
    if (Math.abs(v) >= 10000) return (v / 10000).toFixed(1) + ' 万';
    return String(v);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
