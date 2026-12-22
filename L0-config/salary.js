/* ============================================================================
 * L0-config / salary.js —— 薪酬：月薪基数 / 经济系数 / 年终补贴 / 加成
 * _src: 4.3（表 10x4 月薪基数 + 年终补贴构成 + 加成规则）× 4.4（不合格处理对薪酬的影响）
 * ----------------------------------------------------------------------------
 * 实发年薪 = 当年月薪×12 + 年终补贴
 *   当年月薪 = 入职单位层级基数（一经入职即锚定、与职级无关）× 地区经济系数
 *   年终补贴 = 部门基数 × 绩效档系数 × 地区系数（固定额，不参与任何加成；
 *              绩效档取上一年绩效，1 月结算上一年时定档，与职级无关）
 * 三类加成只作用于月薪基数、按百分比相加不连乘，次年 1 月执行。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.salary = {
    _src: '4.3 表(10x4) + 加成与计时口径 / 4.4 表(5x4)',

    /* ---- 4.3 月薪基数：按入职单位层级，一经入职锚定，与职级无关 ---- */
    unitBase: {
      town: 4000,        /* 乡镇 */
      county: 4500,      /* 县直（区直）*/
      city: 5500,        /* 市直 */
      province: 6500,    /* 省直 */
      central: 8000      /* 中央（原 ministry，不乘经济系数）*/
    },
    unitNames: {
      town: '乡镇', county: '县直（区直）', city: '市直', province: '省直', central: '中央'
    },
    /** 月薪基数锚定规则 */
    anchor: {
      byEntryUnit: true,       /* 按入职时单位层级确定 */
      fixedOnEntry: true,      /* 一经入职即锚定 */
      levelIrrelevant: true,   /* 与职级无关 */
      changeOnlyInJanuary: true,   /* 仅每年 1 月变更 */
      centralNoRegionCoef: true   /* 中央不乘地区经济系数（原 ministryNoRegionCoef）*/
    },

    /* ---- 地区经济系数（salaryCoef）---- 4.3 市场系数：T1 发达 1.3 / T2 普通 1.0 / T3 欠发达 0.8 */
    salaryCoef: { T1: 1.3, T2: 1.0, T3: 0.8 },
    salaryCoefNames: { T1: '发达', T2: '普通', T3: '欠发达' },

    /* ---- 年终补贴 = 部门基数 × 绩效档系数 × 地区系数 ---- */
    yearEnd: {
      formula: '部门基数×绩效档系数×地区系数',
      fixedAmount: true,          /* 固定额，不参与任何百分比加成 */
      recomputeAt: '次年1月',      /* 1 月结算上一年：部门／地区按结算时点，绩效档取上一年绩效 */
      /* 绩效档系数：档位与 score.perf.bands 同口径（不合格[0,50)／合格[50,70)／
       * 良好[70,90)／优秀[90,100]）。合格（称职）锚定 1.0，良好 1.15、优秀 1.3
       * 等步上浮；不合格 0.3 重扣（与不涨薪／暂缓晋升同向）。无上年绩效
       * （首年，s.perf 为初始合格档）按合格 1.0。职级不进公式。 */
      perfCoef: { fail: 0.3, pass: 1.0, good: 1.15, excellent: 1.3 },
      deptBase: {
        govGeneral: 35000,        /* 政府综合（兜底防御值，正常路径不命中）*/
        finance: 40000,           /* 财政（专项津贴）*/
        police: 45000,            /* 公安（加班补贴）*/
        education: 32000,         /* 教育 */
        civilAffairs: 32000       /* 民政 */
      },
      /* 36 条合并职能线部门基数（2026-12-22 补齐并细化，wang 裁定：
       * 区分多一点、尽量都不一样、差距不太大）。逐线给值 30500–45500，
       * 36 线全不同，均值约 36300。排序依据（量级/油水/忙闲）：
       * 公安加班执勤最高；烟草专卖、税务垂直、电网企业化次之；
       * 财政管钱、金融资产管国资、审计监督、发改综合经济再次；
       * 纪检监察、组织人事、数据统计、技术发展（工信科技）居上；
       * 法检、政府综合、政法委、应急、交通、住建居中上；
       * 两办、网信、人社、自然资源、司法、农业、水利、生态居中下；
       * 宣传、文旅、卫生、统战、政研、民大清闲居下；
       * 教育、民政民生部门最低。补贴按 s.post.line 命中本表；
       * 未命中才走 deptName 旧映射与 govGeneral 35000 兜底（防御）。 */
      deptBaseByLine: {
        pub: 45500, tobacco: 44200, tax: 43700, power: 43100,
        fin: 42300, fsr: 41600, audit: 40800, dev: 40200,
        superv: 39600, org: 39100, data: 38600, tech: 38100,
        court: 37600, proc: 37100, gov: 36700, polaff: 36300,
        mem: 35900, transport: 35600, housing: 35300, office: 35000,
        govOffice: 34700, cyber: 34400, hrss: 34100, natres: 33800,
        justice: 33500, agri: 33200, water: 32900, mee: 32600,
        prop: 32300, culture: 32000, health: 31700, united: 31400,
        policy: 31100, npc: 30900, edu: 30700, mca: 30500
      },
      /** 层级系数（降级基数折算专用，见 demotion.rebaseByLevelCoef；
       * 2026-12-22 起不再进年终补贴公式）：M0 1c 新 14 级坐标系（lv0–lv13）
       * 按用户 m04212 规格：科员 1.0 起、逐级累加、正省 1.9、国家级统一 2.0。
       * 平移规则（「好的继承」）：旧职级名的数值完全不动；旧「主任科员 1.1」拆为
       * 新 lv1 四主 1.05 / lv2 二主 1.1（过渡档，股长级）；新增 lv13 主席与正国同为 2.0
       * （FOUNDATION：lv12/lv13 同级只分工，同酬）。 */
      levelCoef: {
        lv0: 1.0,    /* 科员 */
        lv1: 1.05,   /* 四级主任科员（过渡档） */
        lv2: 1.1,    /* 二级主任科员（股长级，继承旧主任科员 1.1） */
        lv3: 1.2,    /* 副科 */
        lv4: 1.3,    /* 正科 */
        lv5: 1.4,    /* 副处 */
        lv6: 1.5,    /* 正处 */
        lv7: 1.6,    /* 副厅 */
        lv8: 1.7,    /* 正厅 */
        lv9: 1.8,    /* 副省 */
        lv10: 1.9,   /* 正省 */
        lv11: 2.0,   /* 副国家级 */
        lv12: 2.0,   /* 正国家级 */
        lv13: 2.0    /* 正国家级·主席（与正国同级同酬，只分工） */
      },
      /** 地区系数锚点（与 salaryCoef 不同：年终补贴另一套）
       * 原 4.3 规格：中央 1.6 / T1 发达 1.3 / T2 普通 1.0 / T3 欠发达 0.7。
       * 2026-12-22 wang 裁定三档太粗：地方改按所在地实际经济指标连续取值
       * （见 regionCoefCont），本表只作面板数据缺失时的档位兜底与中央档。
       * 三套地区系数分清：salaryCoef（月薪，T1 1.3/T2 1.0/T3 0.8，不动）、
       * expense.regionCoef（支出，T1 1.3/T2 1.0/T3 0.75，不动）、
       * 本处年终补贴地区系数（连续映射，中央 1.6）。 */
      regionCoef: { central: 1.6, T1: 1.3, T2: 1.0, T3: 0.7 },
      /* 年终补贴地区系数连续映射（2026-12-22）：
       *   score = 0.7·ln(居民人均可支配收入 / 本级 T2 基准)
       *         + 0.3·ln((一般公共预算收入/GDP) / 0.09)
       *   系数  = clamp(1 + 0.9·score, 0.65, 1.45)
       * 收入与财政均取 s.panels 真源（panel 地区指标，initPanels 已按
       * 经济档缩放、逐月随治理演化），同 T 档不同地方系数不同，
       * 经济指标越高系数不低（单调）。收入基准＝panel.js income
       * initByLevel 区间几何均值（本级 T2 中位），财政份额基准 0.09
       * ＝gdpShare 区间 [0.06,0.12] 中位。中央部委不看地方盘，恒 1.6。
       * 面板缺失（旧档/调试构造）退回 regionCoef 档位锚点。 */
      regionCoefCont: {
        min: 0.65, max: 1.45, central: 1.6, slope: 0.9,
        incomeWeight: 0.7, fiscalWeight: 0.3, fiscalShareRef: 0.09,
        incomeRefByBand: { town: 1.897, county: 3.175, city: 4.724, province: 5.586 }
      }
    },

    /* ---- 年度绩效加成：次年 1 月执行，只作用于月薪基数，不连乘 ---- */
    perfBonus: { bad: 0, pass: 0.05, good: 0.15, great: 0.30 },
    perfBonusNotes: {
      badIncludesTrainingOrTransfer: true,   /* 不合格 0% 含培训／转岗当年 */
      effectiveFrom: '次年1月',
      applyTo: '月薪基数',
      multiplicative: false
    },

    /* ---- 职务变动加成（与绩效加成按百分比相加，不连乘）---- */
    postChange: {
      promote: 0.30,           /* 晋升 */
      reuse: 0.15,             /* 同级重用 */
      sameYearTakeMax: true,   /* 同年多次取 max 不叠加 */
      additiveWithPerf: true,  /* 与绩效加成百分比相加，不连乘 */
      multiplicative: false
    },

    /* ---- 跨部门／跨层级调动：薪酬按目的地的「新月薪 = 原单位月薪 × 60%~120%」 ---- */
    /* 用户 m18906④ + m18907：这条规则**双向通用**——部委下到乡镇、乡镇上调省直/中央都走同一系数表。
     *   部委副科月薪 12000 → 欠发达乡镇 7200（×0.60）、发达乡镇 9600（×0.80）、
     *   发达地区市直 10000–12000（×0.83~1.00）、经济发达省直 14400（×1.20）
     *   反向：乡镇上调省直/中央按目的地层级系数放大（镇→省 T1 0.88/省→…），
     *   但**不得**把基数垫到目的地单位基数，必须严格停在「原月薪×系数」的 120% 内。
     * 系数由**目的地层级**为主、**地区经济档**为辅定，任何场合钳在 [0.60, 1.20]。 */
    transfer: {
      min: 0.60,
      max: 1.20,
      /* 目的地层级 × 目的地地区档 */
      table: {
        central:  { T1: 1.18, T2: 1.05, T3: 0.96 },
        province: { T1: 1.20, T2: 1.02, T3: 0.90 },
        city:     { T1: 1.05, T2: 0.92, T3: 0.82 },
        county:   { T1: 0.88, T2: 0.78, T3: 0.66 },
        town:     { T1: 0.80, T2: 0.70, T3: 0.60 }
      }
    },

    /* ---- 计时口径 ---- */
    timing: {
      firstYearByActualMonths: true,   /* 入职当年按实际在任月数 */
      baseChangeMonth: '1月',          /* 月薪基数仅每年 1 月变更 */
      yearEndRecomputeAt: '次年1月'
    },

    /* ---- 4.4 不合格处理对薪酬的联动 ---- */
    badYear: {
      noRaise: true,             /* 不合格当年一律不涨薪 */
      deferPromotion: true       /* 暂缓晋升 */
    },

    /* ---- 福利金与基数增长（原 L2/L4 硬编码，2026-12-22 收进 L0）----
     * 公积金/年金按当月月薪比例入账（非现金）；晋升时基数累加 promoBaseRaise
     * （m01747 暂定 15%，与职务变动加成 postChange.reuse 同值不同义，勿合并）；
     * 年度调薪按考核档 annualRaise（4.3 合格 3%／良好 6%／优秀 10%，
     * 不合格与处分冻结当年不涨，见 newYear）。 */
    welfare: { providentRate: 0.12, annuityRate: 0.04 },
    promoBaseRaise: 0.15,
    annualRaise: { pass: 0.03, good: 0.06, excellent: 0.10 },

    /* ---- 基数封顶（用户 2026-11-25：50 多岁副厅月薪 5w+ 不合理，薪资要有调控）----
     * 年度调薪（4.3 合格 3%／良好 6%／优秀 10%）与晋升基数累加（m01747 ×1.15）
     * 都是乘法复利，三十年优秀路线基数会滚到 7 万+，叠加加成后月薪破 5 万。
     * 口径：任何基数增长点之后，钳在「入职单位层级基数 × baseCapRatio」以内。
     * 满配量级：county 4500×2.5=11250，×地区 1.0×加成 1.6=18000/月 到顶（副厅档）；
     * 保留「考核越好涨得越快」的前期激励，只压掉复利尾部的失真。 */
    baseCapRatio: 2.5,

    /* ---- 降级薪酬折减（用户 2026-11-09 定口径：降级减薪，月薪按新职级重算） ---- */
    /* 月薪基数原本锚定入职单位层级、与职级无关（4.3），晋升不动它——降级也不应白降。
     * 口径：复用 4.3 年终补贴的层级系数表（lv0 1.0 → lv9 1.9）作职级比例，
     *   新基数 = 原基数 × lc[新职级] ÷ lc[原职级]，降一级约 -6%~7%；
     *   择岗/直改落地当月即生效（不等次年 1 月——处分/绩效降级是即时惩罚，
     *   等 1 月会被年度涨薪对冲掉）。
     * 职务变动加成一并清零（源职务变动，降级即失效）；绩效加成保留（年度考核口径）。
     * 年终补贴按上一年绩效档发（perfCoef），与职级无关，降级不直接改补贴。 */
    demotion: {
      payCut: true,            /* 降级即减薪总开关 */
      immediate: true,         /* 落地当月生效，不等次年 1 月 */
      rebaseByLevelCoef: true,  /* 按层级系数表比例折算基数 */
      clearPostBonus: true,    /* 清零职务变动加成（pendingPost 与 postBonus）*/
      keepPerfBonus: true,     /* 绩效加成保留（次年 1 月照常重估）*/
      floorRatio: 0.5          /* 基数下限 = 入职单位层级基数 × 0.5，防连降击穿 */
    }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.salary = function () {
    var U = ST.cfg.util, e = [], i;
    var S = ST.cfg.salary;

    /* 月薪基数五档，与 4.3 表逐项一致 */
    e = e.concat(U.has(S.unitBase, ['town', 'county', 'city', 'province', 'central'], '月薪基数'));
    var want = { town: 4000, county: 4500, city: 5500, province: 6500, central: 8000 };
    for (var k in want) {
      if (!Object.prototype.hasOwnProperty.call(want, k)) continue;
      if (S.unitBase[k] !== want[k]) e.push('月薪基数 ' + k + ' 应为 ' + want[k] + '，实为 ' + S.unitBase[k]);
    }

    /* 经济系数（月薪基数）：发达 1.3 / 普通 1.0 / 欠发达 0.8 */
    if (S.salaryCoef.T1 !== 1.3 || S.salaryCoef.T2 !== 1.0 || S.salaryCoef.T3 !== 0.8) {
      e.push('salaryCoef 应为 发达1.3／普通1.0／欠发达0.8');
    }

    /* 年终补贴 */
    if (S.yearEnd.formula !== '部门基数×绩效档系数×地区系数') e.push('年终补贴公式应为 部门基数×绩效档系数×地区系数');
    var pc = S.yearEnd.perfCoef || {};
    if (pc.fail !== 0.3 || pc.pass !== 1.0 || pc.good !== 1.15 || pc.excellent !== 1.3)
      e.push('年终补贴绩效档系数应为 不合格0.3／合格1.0／良好1.15／优秀1.3');
    if (!(pc.fail < pc.pass && pc.pass < pc.good && pc.good < pc.excellent))
      e.push('年终补贴绩效档系数应随档位单调递增');
    if (S.yearEnd.fixedAmount !== true) e.push('年终补贴为固定额、不参与加成');
    var lc = S.yearEnd.levelCoef;
    e = e.concat(U.len(Object.keys(lc), (ST.cfg.ranks && ST.cfg.ranks.count) || 14, '层级系数'));
    /* M0 1c：lv0 1.0 起、lv1 四主 1.05 过渡、lv2 二主 1.1、正省 lv10 1.9、国家级 lv11~13 统一 2.0 */
    var EXPECT = [1.0, 1.05, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9];
    for (i = 0; i <= 10; i++) {
      if (lc['lv' + i] !== EXPECT[i]) e.push('层级系数 lv' + i + ' 应为 ' + EXPECT[i] + '，实为 ' + lc['lv' + i]);
    }
    if (lc.lv11 !== 2.0 || lc.lv12 !== 2.0 || lc.lv13 !== 2.0) {
      e.push('层级系数 lv11/lv12/lv13（副国/正国/主席）应为 2.0，实为 ' + lc.lv11 + '/' + lc.lv12 + '/' + lc.lv13);
    }
    var rc = S.yearEnd.regionCoef;
    if (rc.central !== 1.6 || rc.T1 !== 1.3 || rc.T2 !== 1.0 || rc.T3 !== 0.7) {
      e.push('补贴地区系数锚点应为 中央1.6／T1 1.3／T2 1.0／T3 0.7');
    }
    /* 连续映射纪律（wang 2026-12-22）：地方按经济指标连续取值，
     * 钳 [0.65,1.45]，中央单独 1.6，四级收入基准齐全且逐级递增。 */
    var cont = S.yearEnd.regionCoefCont || {};
    if (cont.min !== 0.65 || cont.max !== 1.45 || cont.central !== 1.6)
      e.push('regionCoefCont 应为 min0.65/max1.45/central1.6');
    var refs = cont.incomeRefByBand || {};
    if (!(refs.town > 0 && refs.town < refs.county && refs.county < refs.city &&
          refs.city < refs.province))
      e.push('regionCoefCont.incomeRefByBand 应四级齐全且递增');
    if (Math.abs((cont.incomeWeight || 0) + (cont.fiscalWeight || 0) - 1) > 1e-9)
      e.push('regionCoefCont 收入/财政权重应和为 1');
    if (!S.yearEnd.deptBase.govGeneral || !S.yearEnd.deptBase.police) e.push('部门基数缺少示例项');
    /* 36 线部门基数全命中（2026-12-22 补齐）：线 id 清单与合并职能
     * 表一致，缺线或非正数即自检失败，兜底 35000 不许成正常路径。 */
    var DEPT_LINES = ['mca','justice','fin','org','prop','polaff','superv',
      'office','gov','govOffice','dev','tech','fsr','tax','tobacco','health',
      'hrss','pub','culture','mem','housing','transport','agri','court',
      'proc','cyber','edu','audit','water','united','policy','power','data',
      'natres','mee','npc'];
    var byLine = S.yearEnd.deptBaseByLine || {};
    DEPT_LINES.forEach(function (line) {
      if (!(byLine[line] > 0)) e.push('部门基数缺线：' + line);
    });
    if (Object.keys(byLine).length !== DEPT_LINES.length)
      e.push('deptBaseByLine 应为 36 项，实为 ' + Object.keys(byLine).length);
    /* 细化纪律（wang 2026-12-22）：尽量逐线不同、差距不太大、均值不漂移。 */
    var baseVals = DEPT_LINES.map(function (l) { return byLine[l]; });
    var distinct = {};
    baseVals.forEach(function (v) { distinct[v] = 1; });
    if (Object.keys(distinct).length < 30)
      e.push('deptBaseByLine 不同值应≥30，实为 ' + Object.keys(distinct).length);
    var bMin = Math.min.apply(null, baseVals), bMax = Math.max.apply(null, baseVals);
    if (bMin < 30000 || bMax > 46000)
      e.push('deptBaseByLine 区间应在 30000–46000，实为 ' + bMin + '–' + bMax);
    var bMean = baseVals.reduce(function (a, b) { return a + b; }, 0) / baseVals.length;
    if (bMean < 35000 || bMean > 37000)
      e.push('deptBaseByLine 均值应在 35000–37000，实为 ' + Math.round(bMean));

    /* 绩效加成与 4.2 四档一致、且与 perf.js 同值 */
    var pb = S.perfBonus;
    if (pb.bad !== 0 || pb.pass !== 0.05 || pb.good !== 0.15 || pb.great !== 0.30) {
      e.push('perfBonus 应为 0／0.05／0.15／0.30');
    }
    if (ST.cfg.perf) {
      for (i = 0; i < ST.cfg.perf.tiers.length; i++) {
        var t = ST.cfg.perf.tiers[i];
        if (pb[t.key] !== t.payBonus) e.push('perfBonus.' + t.key + ' 与 perf.tiers 的 payBonus 不一致');
      }
    }

    /* 职务变动加成 */
    if (S.postChange.promote !== 0.30) e.push('晋升加成应为 0.30');
    if (S.postChange.reuse !== 0.15) e.push('同级重用加成应为 0.15');
    if (S.postChange.sameYearTakeMax !== true) e.push('同年多次职务变动应取 max 不叠加');
    if (S.postChange.multiplicative !== false) e.push('职务变动加成与绩效加成应相加不连乘');

    /* 福利金比例与基数增长：定值锁定，改数值须同步 L2 入账与 L4 展示口径 */
    if (!S.welfare || S.welfare.providentRate !== 0.12 || S.welfare.annuityRate !== 0.04)
      e.push('welfare 应为 公积金0.12／年金0.04');
    if (S.promoBaseRaise !== 0.15) e.push('promoBaseRaise 应为 0.15（晋升基数累加）');
    if (!S.annualRaise || S.annualRaise.pass !== 0.03 || S.annualRaise.good !== 0.06 ||
        S.annualRaise.excellent !== 0.10)
      e.push('annualRaise 应为 合格0.03／良好0.06／优秀0.10');

    /* 基数封顶倍数：基数增长点（年度调薪/晋升累加）之后钳在 unitBase×baseCapRatio */
    if (!(S.baseCapRatio > 1 && S.baseCapRatio <= 6)) e.push('baseCapRatio 应在 (1,6]');

    /* 降级薪酬折减（用户 2026-11-09 定口径） */
    var D = S.demotion;
    if (!D || D.payCut !== true) e.push('demotion.payCut 应为 true');
    else {
      if (D.immediate !== true) e.push('demotion.immediate 应为 true（降级即减薪）');
      if (D.rebaseByLevelCoef !== true) e.push('demotion.rebaseByLevelCoef 应为 true');
      if (D.clearPostBonus !== true) e.push('demotion.clearPostBonus 应为 true');
      if (D.keepPerfBonus !== true) e.push('demotion.keepPerfBonus 应为 true');
      if (!(D.floorRatio > 0 && D.floorRatio < 1)) e.push('demotion.floorRatio 应在 (0,1)');
    }

    return e;
  };

  /* ---------------- 跨部门调动系数自检（用户 m18906④） ---------------- */
  ST.cfg._check.salaryTransfer = function () {
    var e = [], S = ST.cfg.salary, T = S.transfer;
    if (!T || typeof T.min !== 'number' || typeof T.max !== 'number') {
      e.push('transfer 缺少 min/max');
      return e;
    }
    if (T.min !== 0.60 || T.max !== 1.20) e.push('调用系数应为 60%~120%');
    var bands = ['town', 'county', 'city', 'province', 'central'];
    var tiers = ['T1', 'T2', 'T3'];
    for (var i = 0; i < bands.length; i++) {
      if (!T.table[bands[i]]) { e.push('transfer.table 缺 ' + bands[i]); continue; }
      for (var j = 0; j < tiers.length; j++) {
        var v = T.table[bands[i]][tiers[j]];
        if (typeof v !== 'number') { e.push('transfer.table[' + bands[i] + '][' + tiers[j] + '] 非法'); continue; }
        if (v < T.min || v > T.max) e.push('transfer.table[' + bands[i] + '][' + tiers[j] + '] = ' + v.toFixed(2) + ' 超出 [0.60, 1.20]');
      }
    }
    /* 用户给的四个基准：部委副科 12000 → 乡镇欠发达 7200 / 乡镇发达 9600 / 省发达 14400 */
    if (Math.round(12000 * T.table.town.T3) !== 7200) e.push('部委→欠发达乡镇应为 7200，实为 ' + Math.round(12000 * T.table.town.T3));
    if (Math.round(12000 * T.table.town.T1) !== 9600) e.push('部委→发达乡镇应为 9600，实为 ' + Math.round(12000 * T.table.town.T1));
    if (Math.round(12000 * T.table.province.T1) !== 14400) e.push('部委→发达省直应为 14400，实为 ' + Math.round(12000 * T.table.province.T1));
    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
