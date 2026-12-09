/* ============================================================================
 * L0-config / effect.js —— 效应层：廉洁度、来源加成、条线面板取向、搁置代价、人脉概率
 * ----------------------------------------------------------------------------
 * 为什么单列一个模块：
 *   原来的结算只有「四档基线」一个刻度，于是所有模板、所有来源、所有条线办完之后
 *   对人的影响完全一样 —— 当月 8 件事件只是同一件事的八份拷贝，玩家当然选不出差别。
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

  /* ---------------- ① 廉政风险（risk）：0~100，**数值越大风险越高** ----------------
   * 口径（用户 2026-11-08 定稿）：做成「累积型」——只往上加，少数选择能往下压。
   * 为什么不用「廉洁度」那种反向刻度：反向刻度要解释「低于多少才危险」，
   * 而玩家真正需要看的是「我现在离出事还有多远」，累加式最直白，也最好算。
   *
   * 三个来源：
   *   ① 每一件事的处置方式（settle.attrDelta[tier].risk）：糊弄往上堆，较真往下压；
   *   ② 涉腐与围猎中间态（corruptHit / ledgerHit）：一次就是一大截；
   *   ③ 每月「场合漂移」：人脉越广，饭局请托越多，风险会自己往上走。
   * 一个出口：风险高 → 审查风险（s.reviewRisk）持续抬升 → 立案定档上浮。 */
  var RISK = {
    /* 起步 12：不是零。新人也会被安排跑腿、陪饭局，
     * 「一身干净」是要靠后面的选择挣来的，不是开局就发。 */
    init: 12,

    /* 每月漂移：risk 向「人脉决定的基线」靠近 driftPull。
     *   net=20 → 14；net=50 → 30.5；net=80 → 47；net=100 → 58
     * 人脉满格的人长期挂在 58 上下 —— 不是判决，是「一直在视野内」。
     * 这条是「人脉的收益要用风险来付」的实现。
     *
     * 为什么必须有回归、而且不能太小：一局 38 年约 1300 件事，
     * 任何「只加不减」的量都会顶到 100，那样风险就变成倒计时，不是选择。
     * 稳态偏移 = 年流量 ÷ 年回归率。取 6%/月（年回归约 52%）时，
     * 全「按惯例办」约 +3.6/年 → 稳态只比基线高 7 点；
     * 全「糊弄」约 +32/年 → 稳态必然顶到 100（糊弄的人本就该出事）。
     * 这才是「累积」该有的样子：持续伸手才堆得起来，偶尔一次会被时间冲淡。 */
    netBase: 14,
    netFrom: 20,
    netDrag: 0.55,
    driftPull: 0.06,

    /* 涉腐档（mods.corrupt）一次堆一大截，不乘 k：收了就是收了 */
    corruptHit: 12,
    overreachHit: 10,
    improperHit: 8,
    /* 围猎中间态（先收后退/代收挂靠）：比直接收轻，但会留在台账上 */
    ledgerHit: 4,

    /* 风险 → 审查风险（s.reviewRisk）：
     * reviewRisk 每月向 risk × pushCoef 靠近，单月步进有上限，避免一夜之间被立案。
     * 只往上推、不往回拉 —— 线索不会自己消失，只有时间能把它压下去。 */
    pushCoef: 0.90,
    pushPull: 0.25,
    pushStep: 2.0,

    /* 风险越过这条线，立案定档上浮一档（同样的线索，风险高的人叫「顶风违纪」） */
    bandAt: 55,

    /* 职级审查阈值（用户 2026-11-11）：廉洁风险值（attrs.risk）到达**对应职级**
     * 的阈值后，触发审查的概率大幅提升（reviewHighP）。
     * 口径：职级越高盯得越紧——科员的事没人盯，厅长的一举一动都有人看。
     * 按 s.lv（0 科员 → 8 越高）取档，越界夹取末位。 */
    reviewAt: [72, 68, 64, 60, 57, 54, 51, 48, 46],
    /* 达线后的月度触发概率（「大幅提升」：平时 0，达线 40%） */
    reviewHighP: 0.40,
    /* 审查保底节奏（不占用突发事件）。
     * 旧口径：固定每半年一次（reviewFloorMonths=6）——结果「廉洁风险个位数，
     * 还是半年一次审查」，与「风险越大越该查」的直觉相反（用户 2026-11-12 反馈）。
     * 新口径：保底间隔随风险反向——风险低则拉长（下限 reviewFloorMonths），
     * 风险高则缩短（上限 reviewFloorMax）。公式见 engine.nextMonth：
     *   floor = clamp(round(reviewFloorMax - risk/2), reviewFloorMonths, reviewFloorMax)
     *   risk=5  → ~22 个月；risk=20 → 14 个月；risk≥36 → 触底 6 个月。 */
    reviewFloorMonths: 6,
    reviewFloorMax: 24
  };

  /* ---------------- ② 来源加成：同样的档位，办不同来源的事代价不同 ---------------- */
  /* 加在四档基线之上（× k），只改幅度与落点，不改「较真 vs 圆融」的取舍方向。
   * 用户口径：直属上级的事久拖伤人脉；本部门的事久拖伤僚属；
   * 民生的久拖伤口碑；跨部门的久拖伤协作关系。 */
  var SRC = {
    bureau: {   /* 上级交办：上级机关（省/市/部/督察组）发起的事 */
      great: { net: 1.2 },               /* 办漂亮了，上面记你一功 */
      good:  { net: 0.7 },
      pass:  { net: -0.5 },              /* 按惯例应付，上面看得出来 */
      poor:  { net: -1.6 }               /* 糊弄出事，上面记你一笔 */
    },
    own: {      /* 本线事务：本部门/本系统内部发起（科室协调、报账、台账、内部审批）
                 * great 不再固定扣僚属（2026-11-16 用户裁定：干实事不做系统性倒扣，
                 * 得罪人的具体情节由模板选项 attr 声明） */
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
   * w 是单件事的累计权重（乘 size），acc 是触发阈值。
   * 2026-11-18 用户反馈「僚属值大概率降低」：每月 8 件只办得动 4 件是机制强制的（八选四），
   * 未办件全部按搁置计价等于对人头税——偶发搁置（排队等下月）不该伤僚属。
   * 故 acc 4→6（阈值内免罚）、own.sub -1.5→-0.8、escalate 0.15→0.25
   *（阈值越过后的递增更陡，「拖成习惯」仍疼）、月封顶 sub 3→2。 */
  var SKIP = {
    acc: 6.0,
    bySource: {
      bureau:   { net: -1.5 },                    /* 上级交办久拖：上面记你一笔（人脉塌） */
      own:      { sub: -0.8 },                    /* 本线久拖：下属跟着你混日子 */
      key:      { net: -2.0, risk: 2.0 },         /* 上级盯的事久拖：上面记你一笔 */
      people:   { rep: -1.5 },                    /* 民生久拖：口碑塌 */
      cross:    { net: -1.0 },                    /* 协作久拖：别的部门不再找你 */
      incident: { rep: -1.0 }
    },
    /* 单月单来源封顶，避免一次清仓式搁置把人打穿 */
    monthCap: { sub: 2.0, net: 3.0, rep: 3.0, risk: 6.0 },
    /* 连续搁置同一来源的额外压力：第 n 次累计时，代价 × (1 + 0.25×(n−1))，最多 2 倍 */
    escalate: 0.25,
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

  /* ---------------- ⑥½ 属性标签倍率（用户 2026-11-11「扩容属性标签」）----------------
   * 模板层新增三个属性标签（L0-config/template.norm 归一化）：
   *   urgency  紧急度 0常规/1催办/2紧急 —— 管「拖的代价」
   *   priority 重要度 0常规/1重点/2头等 —— 管「办的收益 / 砸的疼」
   *   decay    易恶化 0不易/1会恶化/2易恶化 —— 管「恶化的快慢」（原布尔升级为三档）
   * 口径刻意分开：紧急度不改办理收益（急不等于重要），重要度不改搁置节奏
   * （重要的事也未必催得急）——两根轴正交，玩家要分别读。
   * 全部用倍率而非新刻度：标签改变的是既有 sub/net/rep/risk 的幅度，不新增属性。 */
  var TAG = {
    /* 紧急度 → 搁置累计权重：拖一件紧急事顶两件常规事（越过 acc 阈值更快） */
    urgencyW: [1, 1.5, 2],
    /* 重要度 → 办理加成分侧乘（只乘 sub/net/rep，不碰 risk/health）：
     * 正向部分（办好涨人脉/口碑/僚属）× priGain，负向部分（办砸）× priLoss ——
     * 头等重要的事办漂亮收益 +30%，办砸了也疼 +30%。 */
    priGain: [1, 1.15, 1.3],
    priLoss: [1, 1.15, 1.3],
    /* 重要度 ≥1 的事拖了，上面记你一笔（叠加在来源代价之上，按同一 acc 阈值触发）：
     * 重点事拖了上面看得到，头等事拖了直接挂账审查 */
    byPriority: {
      1: { net: -0.5, risk: 1.0 },
      2: { net: -1.0, risk: 2.0 }
    },
    /* 易恶化分层恶化阈值（DERIVE_AT 原单一值 10 拆三档）：
     * 易恶化的事（安全隐患/舆情/汛情）6 个月就爆，常规恶化 10 个月，
     * 天然不怕放的（摸底/调研/归档）14 个月。 */
    deriveAt: [14, 10, 6],
    /* 重要度 → 放一放出池率折减：重点事上面盯着，没那么容易「放没」（×priDrop） */
    priDrop: [1, 0.8, 0.6]
  };

  /* ---------------- ⑥ 围猎压力 ----------------
   * exposure 0~1：人脉越广、风险越高，被围猎的机会越多。
   * 用于突发事件池的加权（围猎类 vs 危机类）与记录展示。 */
  var TRAP = {
    netFrom: 55,
    netSpan: 45,
    netW: 0.55,
    riskFrom: 30,
    riskSpan: 50,
    riskW: 0.45
  };

  /* ---------------- ⑦ 绩效不合格的处置阶梯 ----------------
   * 用户口径（2026-11-08 定稿，逐字）：
   *   「非处分情况下，非领导职务绩效不合格，会进行为期一年的培训，一年培训期
   *     合格则留任，不合格就会转岗再进行为期一年的培训，合格就留在新岗位，
   *     不合格直接劝退。领导职务则进行降级，一年后绩效不合格继续降级，
   *     直至非领导职务。处分情况下，优先以处分情况为主，如处分未到降级级别，
   *     则进行降级处理，同非处分情况一起。」
   *
   * 所以这是一条状态机，不是「计数到 N 就辞退」：
   *   领导职务   ──不合格──→ 降一级 ──仍不合格──→ 再降一级 … → 降至非领导
   *   非领导职务 ──不合格──→ 培训一年 ──不合格──→ 转岗 + 再培训一年 ──不合格──→ 劝退
   * 培训期合格即留任，状态清零（连续才算，中断即恢复）。
   * 处分优先：当年处分已含降级 → 不重复降级；处分未到降级级别 → 照降级处理。 */
  var PERF_CHAIN = {
    trainYears: 1,     /* 每个培训期一年 */
    stageMax: 2,       /* 培训 → 转岗培训；第二次培训仍不合格即劝退 */
    transferOnSecond: true
  };

  /* ---------------- ⑧ 风评清廉（低风险的回报）----------------
   * 用户口径（2026-11-09）：风险 0~20 是安全区，再降风险没有任何额外收益。
   * 「要不要改成『风险越低、小概率获得风评清廉加成』」——用户回「按你说的该」。
   *
   * 所以把安全区做成一条**概率性**的正反馈，而不是再来一条线性加成：
   *   ① 只在 risk ≤ riskAt(20) 时可能触发，风险越低概率越高；
   *   ② 每年年初掷一次（一次管全年，两个人事窗口与自主申请共用），
   *      命中则本年晋升评估 S + sBonus、过会概率 × pX；
   *   ③ 加了上限 maxChance，避免「越干净越开挂」——它是「偶尔被看见」，
   *      不是「清廉就必升」。 */
  var FAME = {
    riskAt: 20,        /* 安全区上沿：risk ≤ 20 才有机会 */
    base: 0.06,        /* 刚好踩在 20 时的触发概率 */
    perPoint: 0.006,   /* risk 每低 1 点，概率 +0.6%（risk 0 → 0.18） */
    maxChance: 0.20,
    sBonus: 0.05,      /* 命中当年 S +0.05 */
    pX: 1.12           /* 命中当年过会概率 ×1.12 */
  };

  /* 选项风格识别（DESIGN-PERSON 2026-12-06 军人钩子）：从选项文本推断圆融/耿直。
   * 只匹配明确词、匹配不到即 no-op——宁可漏判不要误伤。关键词表放配置层可见可调。 */
  var STYLE_WORDS = {
    round:       ['敬酒', '圆融', '通融', '灵活', '睁一只眼', '给面子', '打个招呼', '人情'],
    forthright:  ['据理', '照章', '较真', '顶住', '如实上报', '按规矩', '不留情面', '坚持原则']
  };

  ST.cfg.effect = {
    _src: '用户口径 2026-11-08（廉政风险累积型、绩效处置阶梯、搁置代价、来源区分、人脉概率）；3.1.2 / 3.4.5 / 3.5.4；2026-11-09 风评清廉；2026-12-06 选项风格识别',
    risk: RISK,
    perfChain: PERF_CHAIN,
    srcAttr: SRC,
    styleWords: STYLE_WORDS,
    clusterPanel: CLUSTER_PANEL,
    clusterDefault: CLUSTER_DEFAULT,
    skip: SKIP,
    netProb: NET_PROB,
    trap: TRAP,
    tag: TAG,
    fame: FAME
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.effect = function () {
    var E = ST.cfg.effect, e = [], k;

    /* 风险：累积型（越大越危险）。方向由 settle 的四档断言保证，
     * 这里守的是「机制的三个来源都不能缺席」。 */
    var C = E.risk;
    if (!(C.init >= 0 && C.init < 40)) {
      e.push('risk.init 应低于 40 —— 「一身干净」要靠选择挣，不是开局就发');
    }
    if (!(C.netDrag > 0)) e.push('risk.netDrag 应为正 —— 人脉越广，场合越多，风险基线越高');
    if (!(C.corruptHit > 0)) e.push('risk.corruptHit 应为正 —— 风险是累积型，涉腐必须抬风险');
    if (!(C.corruptHit > 4)) e.push('risk.corruptHit 应显著高于日常档位，否则「伸手」没有代价');
    if (!(C.driftPull > 0 && C.driftPull < 0.20)) e.push('risk.driftPull 应在 (0,0.20)');
    if (!(C.pushCoef > 0)) e.push('risk.pushCoef 应为正 —— 风险要能传导成审查压力');
    if (!(C.bandAt > 30 && C.bandAt < 80)) e.push('risk.bandAt 应在 (30,80)');
    /* 职级审查阈值（2026-11-11）：递减 + 保底节奏合理 */
    if (!(C.reviewAt && C.reviewAt.length >= 5 && C.reviewAt[0] > C.reviewAt[C.reviewAt.length - 1])) {
      e.push('risk.reviewAt 应按职级递减 —— 职级越高盯得越紧');
    }
    if (!(C.reviewHighP > 0.1 && C.reviewHighP <= 0.5)) {
      e.push('risk.reviewHighP 应在 (0.1,0.5] —— 达线后是「大幅提升」，不是必然');
    }
    if (!(C.reviewFloorMonths >= 3 && C.reviewFloorMonths <= 12)) {
      e.push('risk.reviewFloorMonths 应在 3~12 —— 半年保底审查');
    }
    if (!(C.reviewFloorMax >= 12 && C.reviewFloorMax <= 36)) {
      e.push('risk.reviewFloorMax 应在 12~36 —— 低风险拉长保底间隔的上限');
    }
    /* 人脉满格时的风险基线：不能高到「一定出事」，也不能低到「人脉没有代价」 */
    var topAtFullNet = C.netBase + (100 - C.netFrom) * C.netDrag;
    if (!(topAtFullNet >= 45 && topAtFullNet <= 75)) {
      e.push('人脉满格时的风险基线（' + topAtFullNet.toFixed(1) + '）应在 45~75 —— 人脉是风险不是判决');
    }

    /* 来源加成：key/people 的正向档必须存在，否则「办上级的事涨人脉」不成立 */
    if (!E.srcAttr.key || !(E.srcAttr.key.great.net > 0)) {
      e.push('srcAttr.key.great.net 应为正 —— 上级的事办漂亮了要涨人脉');
    }
    if (!E.srcAttr.people || !(E.srcAttr.people.great.rep > 0)) {
      e.push('srcAttr.people.great.rep 应为正 —— 民生办实了要涨口碑');
    }
    if (!E.srcAttr.bureau || !(E.srcAttr.bureau.great.net > 0)) {
      e.push('srcAttr.bureau.great.net 应为正 —— 上级交办办漂亮了要涨人脉');
    }
    /* 2026-11-16 用户裁定：僚属摩擦由「事件性质」决定，不由「较真档位」一刀切。
     * own.great 不再固定扣僚属；得罪人的事（查处违纪、清退违规发放、问责经办等）
     * 由模板在具体选项上声明 attr（见 template.js / instantiate.optDelta）。
     * 保留的锚点：本线糊弄出事下属跟着背（own.poor.sub<0）。 */
    if (!E.srcAttr.own || !(E.srcAttr.own.poor.sub < 0)) {
      e.push('srcAttr.own.poor.sub 应为负 —— 本线糊弄出事，下属跟着背');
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

    /* 绩效处置阶梯：必须有终点，否则不合格的人可以无限转岗/无限培训 */
    var PC = E.perfChain;
    if (!(PC && PC.stageMax >= 1 && PC.stageMax <= 3)) {
      e.push('perfChain.stageMax 应在 1~3 —— 培训机会太多等于没有处置');
    }
    if (PC && !(PC.trainYears >= 1)) e.push('perfChain.trainYears 应至少 1 年');

    /* 风评清廉：只在安全区触发、有封顶、幅度小于处分折减 ——
     * 否则「清廉」会变成比「能干」更硬的晋升通道。 */
    var FM = E.fame;
    if (!FM) {
      e.push('缺少 fame（风评清廉）配置 —— 风险 0~20 的安全区需要一点回报，否则再降风险毫无意义');
    } else {
      if (!(FM.riskAt > 0 && FM.riskAt <= 30)) e.push('fame.riskAt 应在 (0,30]，当前 ' + FM.riskAt);
      if (!(FM.base > 0 && FM.base < 1)) e.push('fame.base 应在 (0,1)');
      if (!(FM.maxChance > FM.base && FM.maxChance <= 0.30)) {
        e.push('fame.maxChance 应大于 base 且不超过 0.30 —— 这是「偶尔被看见」，不是「清廉必升」');
      }
      if (!(FM.pX > 1 && FM.pX <= 1.20)) e.push('fame.pX 应在 (1,1.20]，过会加成不宜过猛');
      if (!(FM.sBonus > 0 && FM.sBonus <= 0.10)) e.push('fame.sBonus 应在 (0,0.10]');
    }

    /* 属性标签倍率（2026-11-11）：三根轴都要齐、且方向不能反 */
    var TG = E.tag;
    if (!TG) {
      e.push('缺少 tag（属性标签倍率）配置 —— urgency/priority/decay 三标签没有机制落点就是装饰');
    } else {
      if (!(TG.urgencyW && TG.urgencyW.length === 3 && TG.urgencyW[0] === 1 && TG.urgencyW[2] > TG.urgencyW[1])) {
        e.push('tag.urgencyW 应为 [1,1.5,2] 型递增 —— 紧急的事拖一次要顶一件以上常规事');
      }
      if (!(TG.priGain && TG.priGain[0] === 1 && TG.priGain[2] > 1)) {
        e.push('tag.priGain[2] 应 >1 —— 头等重要的事办好了收益要放大');
      }
      if (!(TG.priLoss && TG.priLoss[0] === 1 && TG.priLoss[2] > 1)) {
        e.push('tag.priLoss[2] 应 >1 —— 头等重要的事办砸了要更疼');
      }
      if (!(TG.byPriority && TG.byPriority[1] && TG.byPriority[2] &&
            TG.byPriority[2].net < TG.byPriority[1].net)) {
        e.push('tag.byPriority[2].net 应比 [1] 更负 —— 头等事拖了挂账更重');
      }
      if (!(TG.deriveAt && TG.deriveAt.length === 3 &&
            TG.deriveAt[2] < TG.deriveAt[1] && TG.deriveAt[1] < TG.deriveAt[0])) {
        e.push('tag.deriveAt 应按 decay 档递减 —— 越易恶化爆得越早');
      }
      if (!(TG.priDrop && TG.priDrop[0] === 1 && TG.priDrop[2] < 1)) {
        e.push('tag.priDrop[2] 应 <1 —— 重点事上面盯着，没那么容易放没');
      }
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
