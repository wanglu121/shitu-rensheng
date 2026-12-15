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
    /* D 工程（2026-12-15）：net 拆「实干声望」与「圈子人脉」两值。
     * net=实干声望：办事办出来的名声，进综合评价（score.js 权重表）；
     * circle=圈子人脉：应酬往来结下的门路，驱动风险基线（engine.js rBase）、
     * 过会系数（promote.js netBoost）与围猎 exposure（effect.js TRAP）。
     * 授予口径与读法分配见事项档案《D 工程风险拆属性设计》。 */
    { key: 'net',    name: '声望', unit: '', min: 0, max: 100 },
    { key: 'circle', name: '圈子', unit: '', min: 0, max: 100 },
    /* 廉政风险（2026-11-08 补，口径按用户定稿：累积型、越大越危险）。
     * 设定里一直有这一项、此前没实现。它和口碑/僚属/人脉不同：那三项会向 60 回归（engine.NEUTRAL_ATTR），
     * 风险只往上堆 —— 糊弄、涉腐、饭局都在加，只有「较真把事摆到桌面」能往下压。
     * 数值高 → 审查风险抬升 → 立案定档上浮；数值低不代表清白，只代表还没被记上。 */
    { key: 'risk',   name: '风险', unit: '', min: 0, max: 100 },
    { key: 'health', name: '健康', unit: '', min: 0, max: 100 }
  ];

  M.PANEL_KEYS = ['gdp', 'fin', 'env', 'debt'];

  /* 新开一局（seed 为 32 位无符号整数） */
  M.create = function (seed, opt) {
    opt = opt || {};
    var ranks = ST.cfg && ST.cfg.ranks || {};
    var education = opt.education || 'bachelor';
    var s = {
      v: 'm0.1',
      rankSystem: 'foundation',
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
      education: education,
      age: opt.age || (ranks.educationStartAge || {})[education] || 22,

      /* 职级（索引见 L0-config/ranks.js）与岗位 */
      lv: opt.lv != null ? opt.lv : (ranks.educationStartLv || {})[education] || 0,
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

      /* 七项属性。初始口径（用户数值校准）：健康 90 / 僚属 60 / 声望 20 / 圈子 12——
       * 科员起步没什么门路（netVerdict 20 与 30 同档，但过会概率更低），
       * 门路要靠经营攒出来；圈子更窄（D 工程：风险基线只读圈子，开局基线贴 14）。 */
      attrs: { pol: 0, rep: 60, sub: 60, net: 20, circle: 12, risk: 12, health: 90 },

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
      disciplineEvidence: [], /* 可核对的行为事实；审结状态随存档永久保留 */
      docs: [],

      /* 本月事件（8 选 4）：{ y, m, items:[模板id], done:[{id,opt,tier,text}] } */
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
    return s;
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
  M.addPol = function (s, amount, note, opt) {
    if (!amount) return;
    /* 收敛到 0.01 精度：浮点逐笔累加会带出 7.4100000000000005 这类毛刺 */
    amount = Math.round(amount * 100) / 100;
    var entry = { y: s.date.y, m: s.date.m, amount: amount, note: note || '' };
    if (opt && opt.decayExempt === true) entry.decayExempt = true;
    s.polLedger.push(entry);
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
