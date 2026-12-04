/* ============================================================================
 * L1-model / state.js —— 运行状态（RunState）与基础属性操作
 * ----------------------------------------------------------------------------
 * 分层约定：本层不碰 DOM、不做随机、不读配置数值以外的常量。
 * 状态设计见 DEV-PLAN §5.1。M0 只落最小可跑的一版，后续里程碑在此加字段。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var M = ST.model = ST.model || {};

  /* 属性键（与 3.1 人物设定一致；政绩 pol 与绩效不同，绩效不在这里） */
  M.ATTRS = [
    { key: 'pol',    name: '政绩', unit: '', min: 0, max: 99999 },
    { key: 'rep',    name: '口碑', unit: '', min: 0, max: 100 },
    { key: 'sub',    name: '僚属', unit: '', min: 0, max: 100 },
    { key: 'net',    name: '人脉', unit: '', min: 0, max: 100 },
    /* 廉政风险（2026-11-08 补，口径按用户定稿：累积型、越大越危险）。
     * 设定里一直有这一项、此前没实现。它和口碑/僚属/人脉不同：那三项会向 50 回归，
     * 风险只往上堆 —— 糊弄、涉腐、饭局都在加，只有「较真把事摆到桌面」能往下压。
     * 数值高 → 审查风险抬升 → 立案定档上浮；数值低不代表清白，只代表还没被记上。 */
    { key: 'risk',   name: '风险', unit: '', min: 0, max: 100 },
    { key: 'health', name: '健康', unit: '', min: 0, max: 100 }
  ];

  M.PANEL_KEYS = ['gdp', 'fin', 'env', 'debt'];

  /* 新开一局（seed 为 32 位无符号整数） */
  M.create = function (seed, opt) {
    opt = opt || {};
    var s = {
      v: 'm0.1',
      seed: seed >>> 0,
      createdAt: Date.now(),

      /* 随机序号：任何需要落盘的 id 都从这里取，保证读档后继续唯一 */
      seq: 0,

      /* 时间：s.date.y 是**局内年序号**（1 = 入职第 1 年），不是公历年。
       * 真实年月由 L0-config/calendar.js 翻译显示；RNG 子流键、股价月序、
       * 项目 id、链路月差全靠这条序号轴，改成公历年会让同 seed 结果漂移。
       * baseYear 落进存档：老档没有该字段 → calendar.baseOf 回落 2026。 */
      date: { y: 1, m: 1 },
      baseYear: opt.baseYear ||
        ((ST.cfg && ST.cfg.calendar && ST.cfg.calendar.BASE_YEAR) || 2026),
      /* 学历与出身（DESIGN-PERSON，M0 批次1b）。起始年龄按学历绑定；老档无此字段时
       * education 回落 bachelor、origin 回落 null（＝无出身、走默认基线，无护栏）。 */
      education: opt.education || 'bachelor',   /* bachelor / master / doctor */
      origin: opt.origin || null,                /* ruralScholar/countyOfficial/veteran/merchant/null */
      age: opt.age || ((ST.cfg && ST.cfg.ranks && ST.cfg.ranks.educationStartAge &&
        ST.cfg.ranks.educationStartAge[opt.education || 'bachelor']) || 22),

      /* 职级（索引见 L0-config/ranks.js）与岗位 */
      lv: opt.lv || 0,
      post: opt.post || {
        deptKey: 'gov',
        deptName: '县人民政府办公室',
        title: '科员',
        place: '岳湾省·随云县',
        band: 'county',
        kind: 'staff',   /* 岗位类型：staff/clerk/deputy/exec/chief/chair —— 定角色位 */
        core: 0.70,      /* 部门核心度：核心1.00/重要0.70/一般0.45/二线0.20 */
        circle: 0.00     /* 核心圈：非领导职务不入 */
      },

      /* 六项属性。初始口径（用户数值校准）：健康 90 / 僚属 60 / 人脉 20——
       * 科员起步没什么门路（netVerdict 20 与 30 同档，但过会概率更低），
       * 门路要靠经营攒出来。 */
      attrs: { pol: 0, rep: 60, sub: 60, net: 20, risk: 12, health: 90 },

      /* 9 格政府面板：由 engine.initPanels 按层级填初值 */
      panels: {},

      /* 本年绩效 */
      perf: { year: 0, score: 60, band: 'pass' },   /* 上一年度绩效（4.1） */
      perfLog: [],       /* 历年考核沉淀：{ year, score, band }（年底结算时追加） */
      postHis: [],      /* 岗位履历（P0664 基层任职门槛用）：{ y, lv, band, kind, title, chief } */
      lvYears: 0,        /* 本级已任职年数（卡 3.2 最低年限） */
      postYears: 0,      /* 同一岗位连续任职年数（6.2 任期届满用） */
      stayFix: 0,        /* 停留修正累加值（6.9） */
      acc: null,         /* 本年度绩效累加器，见 L2-services/perf.js */

      /* 政绩台账：{ year, amount, note }，M1 接入时效折权 */
      polLedger: [],
      /* 项目链队列，M2 接入 */
      chains: [],
      /* 处分记录、任免文书 */
      punish: [],
      docs: [],

      /* 本月事件（6 选 3）：{ y, m, items:[模板id], done:[{id,opt,tier,text}] } */
      monthEvents: null,
      /* 审查风险 0~100（6.9 旁注：不进 S，只折减廉洁项） */
      reviewRisk: 0,
      evSkip: {},
      projects: [],          /* 3.5.17 项目链（只存结构，链节点事件现算重建） */

      stats: { months: 0, eventsDone: 0, promote: 0 },
      asset: {
        income: 0,            /* 累计合法收入（元） */
        illegal: 0,            /* 非法所得（元） */
        laundered: 0,          /* 已洗白、未申报（元） */
        spent: 0,              /* 累计生活支出（元） */
        providentFund: 0,      /* 公积金账户（元） */
        annuity: 0,            /* 年金账户（元）；与公积金合称「福利金」展示 */
        favors: 0,             /* 欠下的人情（笔） */
        favorY: 0,             /* 最近一次「递话」的年份 */
        line: 0                /* 上年度财产来源线（元） */
      },
      house: null,
      car: null,
      loans: [],               /* 未还清的贷款 */
      stocks: {},
      offY: 0,
      assetLog: [],            /* 资产往来流水 */
      over: null
    };

    /* 出身起始覆盖（DESIGN-PERSON「起始更优」）：在默认基线上叠加四类出身的 start 值。
     * 干部子弟 net45 仅县/乡镇 band 生效（countyOnly）；其余三类不分 band。
     * 下限/上限护栏不在这里——那是运行期（apply.delta / engine 月度回归）的事，见 clampToOrigin。 */
    if (s.origin && ST.cfg && ST.cfg.settle && ST.cfg.settle.origins) {
      var O = ST.cfg.settle.origins[s.origin];
      if (O && O.start) {
        var band = (s.post && s.post.band) || 'county';
        var localBand = (band === 'town' || band === 'county');
        Object.keys(O.start).forEach(function (k) {
          if (O.countyOnly && k === 'net' && !localBand) return;  /* 干部子弟门路仅县/乡镇 */
          s.attrs[k] = O.start[k];
        });
      }
    }
    return s;
  };

  /* 出身护栏夹取（运行期，apply.delta 与 engine 月度回归共用）——按 s.origin 查表，
   * 把 attrs 各键夹回该出身的 [min, max]。无出身/无配置时 no-op，老档行为不变。
   * 这是护栏逻辑的单一真源，避免 L2/L3 各写一份导致漂移。 */
  M.clampToOrigin = function (s) {
    if (!s || !s.attrs || !s.origin || !ST.cfg || !ST.cfg.settle) return;
    var O = ST.cfg.settle.origins && ST.cfg.settle.origins[s.origin];
    if (!O) return;
    ['min', 'max'].forEach(function (side) {
      var table = O[side] || {};
      Object.keys(table).forEach(function (k) {
        if (typeof s.attrs[k] !== 'number') return;
        s.attrs[k] = (side === 'min')
          ? Math.max(table[k], s.attrs[k])
          : Math.min(table[k], s.attrs[k]);
      });
    });
  };

  /* 取下一个 id（形如 'e12'） */
  M.uid = function (s, prefix) {
    s.seq = (s.seq || 0) + 1;
    return (prefix || 'u') + s.seq;
  };

  /* 属性增减：内部保证不越界、不越上限（单次硬上限由 settle 服务负责夹取） */
  M.addAttr = function (s, key, delta) {
    var def = null, i, v;
    for (i = 0; i < M.ATTRS.length; i++) if (M.ATTRS[i].key === key) { def = M.ATTRS[i]; break; }
    if (!def) return 0;
    v = (s.attrs[key] || 0) + delta;
    if (v < def.min) v = def.min;
    if (v > def.max) v = def.max;
    s.attrs[key] = v;
    return v;
  };

  /* 政绩入账（永久累积，不清零；折权在评分时算，不在入账时算） */
  M.addPol = function (s, amount, note) {
    if (!amount) return;
    s.polLedger.push({ y: s.date.y, m: s.date.m, amount: amount, note: note || '' });
    M.addAttr(s, 'pol', amount);
  };

  /* 当前政绩台账总额（未折权） */
  M.polTotal = function (s) {
    var t = 0, i;
    for (i = 0; i < s.polLedger.length; i++) t += s.polLedger[i].amount;
    return t;
  };

  /* 游戏内「已过月数」——用于任期/阶段计算。
   * 与 calendar.monthIndexSeq 同源；也是 calendar.audit 的 I1 不变量
   * （s.stats.months 必须与它逐月相等），任期的锚点是这条轴上的月序。 */
  M.monthsInGame = function (s) {
    var C = ST.cfg && ST.cfg.calendar;
    if (C && C.monthIndexSeq) return C.monthIndexSeq(s.date.y, s.date.m, C.baseOf(s));
    return (s.date.y - 1) * 12 + (s.date.m - 1);
  };

  /* 当前年份的下一个月（不修改状态） */
  M.nextDate = function (s) {
    var m = s.date.m + 1, y = s.date.y;
    if (m > 12) { m = 1; y++; }
    return { y: y, m: m };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
