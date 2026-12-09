/* ============================================================================
 * L5-content/lines/spec-gap.js —— 文档 3.5.7 已列事务的缺口补丁
 * ----------------------------------------------------------------------------
 * 来源：`仕途人生游戏_dump.txt` 3.5.7「部门职责与事件归属」逐条列出的典型事件。
 * 审计脚本 `_dev/_matter.js` 逐条比对后，以下 13 项事务在库里没有任何模板承载
 * （关键词反查确认不是措辞差异），故在此按文档原意补足：
 *
 *   条2 发改·产能过剩预警与产业调整          dev.C5.x1
 *   条4 公安·重大活动安保                    pub.C1.x1
 *   条5 民政·社会组织违规整治                mca.C5.x1
 *   条15 市场监管·群体性食品药品安全事件      samr.C4.x1
 *   条15 市场监管·虚假宣传与传销整治          samr.C5.x1
 *   条16 人社·招录与人事考试事故              hrss.C4.x1
 *   条18 交通·道路客运安全责任事故整改与追责  transport.C4.x1
 *   条18 交通·「四好农村路」建设与配套资金    transport.C1.x1
 *   条20 农业农村·「三夏」「三秋」抢收抢种    agri.C1.x1
 *   条21 金融监管·上市公司股票质押流动性风险  fsr.D3.x1
 *   条21 金融监管·涉众金融参与者接谈与维稳    fsr.C4.x1
 *   条23 司法·公共法律服务体系建设            justice.C1.x1
 *   条25 组织部·干部任用与调配                org.C3.x1
 *
 * 写法：每条自带 `line` 字段（`addTemplates` 只在 `t.line` 缺失时才用首张推断，
 *       显式写不会有推断错误）；roles 含 'C' 的项 lv0 科员即可推，
 *       需分管/正职的项写 'D'/'M'，与相邻模板保持同一格位密度。
 * 口径：金额用 {money}、时限用 {days}、地点用 {place}，正文不写死具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ---- 条2 发改：产能过剩预警与产业调整 ---- */
    {
      id: 'dev.C5.g', affair: 'executive', line: 'dev', phase: 5, roles: ['C', 'D'], size: 1.0, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两家水泥厂产能利用率不到一半，压减名单要报',
      body: '上级要报产能过剩行业的压减名单。{place}两家水泥厂产能利用率都不到一半：一家是纳税大户，刚上了新生产线；另一家停了半年，设备还在厂里锈着。{days}内报，名单上写谁、写多少，都要有个说得过去的依据。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按合法产能标准核压减方案：按产能利用率、能耗、环保绩效逐项排队，停产的先列入压减，纳税大户做等量置换方案一并报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟处置长期停产产能：在规则内先报停产厂，另一厂列有依据的观察与置换方案，接受压减规模较小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交两厂产能评审：附能耗、环保与利用率实数，待有权部门审定名单；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让企业私商压减名单：不核政策标准，由两厂利益交易决定谁上谁下" }
      ]
    },

    /* ---- 条4 公安：重大活动安保 ---- */
    {
      id: 'pub.C1.f', affair: 'clerical', line: 'pub', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '大型活动安保方案要定，警力只有一半',
      body: '{place}下月有一场大型活动，安保方案要你起草。测算下来核心区要两百多人，全局能抽的只有一半，剩下靠增援和志愿者。{days}内报方案，还要给现场指挥一个能看懂的岗表。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按圈层测算警力形成可执行方案：分圈层定岗定责、按人流测算排警力，写清增援来源与安检设备清单，留一支应急机动队；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟缩小开放范围保障核心安保：提出分时入场及限制活动区域方案，依法安排增援和志愿者辅助岗位，降低警力需求但减少接待规模；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报警力缺口与安保方案：列明最低警力、增援需求和风险，报指挥负责人审定活动规模及启动条件；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报全员到岗掩盖警力缺口：先按「全员上岗」写，人数回头再说" }
      ]
    },

    /* ---- 条5 民政：社会组织违规整治 ---- */
    {
      id: 'mca.C5.a', affair: 'supervisory', line: 'mca', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一家社会组织三年没年检，还在收会费',
      body: '{place}一家社会组织（行业协会）连续三年没参加年检，会员企业还在交会费，账上还有一笔说不清的活动支出。负责人是退休的老同志，在当地说话很有分量。{days}内要给处理意见。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核账依法整改并移送违法线索：调年检档案和账目，先责令限期整改、暂停活动，涉嫌违法的线索移交；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟约谈补检并清退违规会费：约谈负责人，责令补办年检、清退违规收取的会费；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交逾期年检专项处理审议：附账目和活动疑点，发补正通知后依法核定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾退休负责人只补年检：不查违规会费与不明支出" }
      ]
    },

    /* ---- 条15 市场监管：群体性食品药品安全事件 ---- */
    {
      id: 'samr.C4.e', affair: 'service', line: 'samr', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'supply',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '十几个人在卫生院输液，说是吃了同一家的卤味',
      body: '{place}卫生院一下来了十几个人，上吐下泻，医生初步判断是食物中毒，都吃过同一家熟食店的卤味。店还开着门，门口已经有人围着要说法，网上也开始传。主任说这已经算一起群体性食品药品安全事件，{cnt}小时内要报初查情况。',
      slots: { cnt: { kind: 'count' }, place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟启动食品安全应急调查：立即封存同批次、抽样送检、追来源查流向，同步报食安办启动应急响应，对外统一发布进展；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟控制涉事批次并追回已售食品：依法暂停相关生产销售、封存抽样，先阻断暴露风险，追溯调查同步分阶段开展；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告疑似食物中毒申请应急响应：在规定时限内提交初查事实，依法保全证据并按应急程序分工；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "等待检测期间放任疑似问题食品销售：等检测结果出来再说，先不惊动店家" }
      ]
    },

    /* ---- 条15 市场监管：虚假宣传与传销整治 ---- */
    {
      id: 'samr.C5.b', affair: 'supervisory', line: 'samr', phase: 5, roles: ['C', 'D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一家店天天给老人讲课，说保健品能治病',
      body: '{place}一家门店连着几个月早上给老人讲课，卖「包治三高」的保健品，还让老人拉人来买、按人头返钱。家属投诉到平台，线索转下来了。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法取证查处虚假宣传及返利线索：便衣取证录像，查进货台账和宣传材料，核对拉人头返利记录，涉嫌传销的移交公安并公开警示；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停止虚假宣传并追查退款：依法检查宣传和销售记录，先阻止继续诱导老人购买，返利涉传销线索另移送有权机关；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟受理举报提交执法审查：登记宣传、销售及拉人返利证据，依法决定检查和移送程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接受保证书替代违法调查：让门店自己写个保证书，别再讲了" }
      ]
    },

    /* ---- 条16 人社：招录与人事考试事故 ---- */
    {
      id: 'hrss.C4.e', affair: 'executive', line: 'hrss', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '考试开考了，一个考场少了一份试卷袋',
      body: '{place}事业单位招录考试开考，一个考场发现试卷袋少了一份，考生已经进场坐下。外面家长在等，有人举着手机在拍。{cnt}小时内要处置完并给个说明。',
      slots: { cnt: { kind: 'count' }, place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依应急预案申请启用备用卷：封场记录、按统一规则延时补时，报上级考试机构备案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中调卷并保持同步开考：封存现有试卷，申请统一延时，考后公开说明以减少单场差异；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报考试机构请求处置指令：封场维持考生秩序，获指令后按预案执行并留痕；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "擅改该考场考试顺序：未获批准便让考生先考其他科目，破坏统一安排" }
      ]
    },

    /* ---- 条18 交通：道路客运安全责任事故整改与追责 ---- */
    {
      id: 'transport.C4.b', affair: 'supervisory', line: 'transport', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '客车翻下路基，两人重伤',
      body: '{place}一辆农村班线客车雨天翻下路基，两人重伤。查下来车辆逾期未检、司机连续驾驶超时，班线所属的是本地老企业。{days}内要报整改与追责意见。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法停运核查并追究企业监管责任：停运该班线，全面排查同类车辆与驾驶时长，对企业与监管环节一并依规追责，公开整改清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟排查同类车辆和疲劳驾驶：依法暂停有隐患运营、处理企业违法，监管责任另由监督部门独立核查，分线推进；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交事故整改追责方案审查：保全车辆检验和驾驶时长证据，报有权部门核查，按期限答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下客车事故照顾本地企业：先把事故压下来，等伤者出院再说" }
      ]
    },

    /* ---- 条18 交通：「四好农村路」建设与配套资金 ---- */
    {
      id: 'transport.C1.b', affair: 'clerical', line: 'transport', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'transport',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农村路修到一半停了，配套资金没到位',
      body: '{place}的农村路改造修到一半停了工，施工队说配套资金没到位，村里天天来问什么时候能通。上级验收看的是建好、管好、护好、运营好，缺一样都不算。{days}内要报资金方案和进度。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实工程量统筹续建养护资金：逐段核工程量，按轻重缓急排续建，把养护和运营一并写进方案，向上一并争取配套；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟续建最急路段并分年实施其余：依法落实已批准资金和合同安排，其他路段分年实施，减少当年覆盖范围；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交资金缺口与停工报告：附已完工程量、债务及保通方案，报财政和政府审议，资金未落实不新增欠款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报道路完成率掩盖停工：先报个完成率上去，等资金下来再说" }
      ]
    },

    /* ---- 条20 农业农村：「三夏」「三秋」抢收抢种 ---- */
    {
      id: 'agri.C1.b', affair: 'executive', line: 'agri', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '麦子熟了，预报说三天后有连阴雨',
      body: '{place}的麦子已经熟了，气象预报三天后有连阴雨。收割机大多在外地跨区作业，本地只有几台；烘干设备不够，晒场也紧。{days}内要把抢收方案定下来。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出按熟度统筹机具和烘干的抢收方案：跨区调机、公布机手对接名单、开放烘干点和晒场，按地块熟度排抢收顺序；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟抢收最早熟片区：调机与粮站烘干先服务高风险地块，其余预约后续批次，以分期收割换取有限设备先保最急粮食；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请抢收指挥机构审定调度：附本地设备和跨区需求，未获授权前不自行分配外地机具；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒雨前抢收风险推给各村：不报设备缺口也不调度，任由成熟麦子等到雨后" }
      ]
    },

    /* ---- 条21 金融监管：上市公司股票质押流动性风险协调 ---- */
    {
      id: 'fsr.D3.a', affair: 'supervisory', line: 'fsr', phase: 5, roles: ['D', 'M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '本地一家上市公司大股东质押快平仓了',
      body: '{place}一家上市公司大股东质押比例超过八成，股价再跌就要平仓，背后连着本地几家银行的贷款和上千名员工。券商、银行、企业都在等一个口径。{days}内要拿出协调方案。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "市场化核质押并协调风险隔离：摸清质押与融资底数，按市场化法治化原则协调纾困，同步做风险隔离与信息披露" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商自愿展期与经营支持：银行券商按风险独立决定，政府提供合法协调，接受股东可能承担损失" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交质押融资风险上级会审：附真实债务与员工影响，待有权部门审定支持方式" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强压银行不平仓：不核合同风险就下指令替股东兜底" }
      ]
    },

    /* ---- 条21 金融监管：涉众金融参与者接谈与维稳衔接 ---- */
    {
      id: 'fsr.C4.e', affair: 'service', line: 'fsr', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '几十个投资人来要钱，说公司跑路了',
      body: '{place}一家财富公司门店关了，几十个投资人聚在楼下，多是退休老人，情绪激动，有人举着合同要见负责人。公安和信访都在等你的口径。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟登记损失并联动代表接访：登记诉求和金额、选出代表定期接谈，线索同步移交，与公安信访建立联动并公开进展；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中代表定期反馈：所有投资人可合法登记，代表座谈与线索移送并行，接受集中见面频次有限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转交有权机构登记核查：收合同与付款资料，告知程序等待节点，不先承诺退本金；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用保安挡老人拒收材料：以负责人不在为借口阻断合法受理" }
      ]
    },

    /* ---- 条23 司法：公共法律服务体系建设 ---- */
    {
      id: 'justice.C1.b', affair: 'service', line: 'justice', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '乡镇公共法律服务站建了，没人进门',
      body: '{place}的公共法律服务站点建起来了，牌子挂着，一年没几个人进门。群众说不知道有这个地方，村里有纠纷还是先找熟人。{days}内要报一个能落地的方案。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按群众需求建立常态法律服务：摸清站点使用和群众需求，把法律顾问排班、上门服务、与调解对接写进方案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟选两乡镇试点顾问值班：先挑两个乡镇试点，公布顾问值班时间表；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定站点服务方案：附使用情况和需求调查，由主管确定投入与排班；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补假服务台账应付验收：把台账补齐，验收能过就行" }
      ]
    },

    /* ---- 条25 组织部：干部任用与调配 ---- */
    {
      id: 'org.C3.a', affair: 'executive', line: 'org', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '三个岗位要配人，两份推荐名单对不上',
      body: '{place}有三个岗位要配人，分管给了两份推荐名单，各有一处对不上：一个刚满最低任职年限，一个在原岗位不到两年。{days}内要报任用与调配方案。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核任职考核事项后提任用方案：逐人核任职年限、年度考核和个人有关事项报告，按程序提方案并把理由写清；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟配两合格岗其余待专项核查：按年限和考核排序，先配两个、留一个再议；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交两份名单差异审议：标年限缺口与条件，待审定再报正式任用；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按打招呼多少排列报送人选：谁打招呼多就先报谁" }
      ]
    },

    /* ---- 条25 组织部：换届前干部考察（科员可跑腿的一格） ---- */
    {
      id: 'org.C5.b', affair: 'clerical', line: 'org', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '换届前要一份考察材料，只够跑三个乡镇',
      body: '{place}换届前要报一批干部的考察材料，时间只够跑三个乡镇。名单里有人反映「平时见不着」，也有人的分管领导评价写得比往年都漂亮。{days}内要把材料拿出来。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按考察程序组织多源实绩核验：按考察方案逐个听班子、访同事、看实绩，谈话记录留痕，材料照实写；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中重点谈话并补年度实绩佐证：重点谈班子和分管领导，其余看年度考核与分工实绩；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请调整考察时间与范围：对未谈未核部分如实标待办，不补写虚假谈话；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改旧材料姓名时间冒充考察：把去年材料改个时间和名字交上去" }
      ]
    },

    /* ---- 条31 网信：网上舆情巡查与转办闭环 ---- */
    {
      id: 'cyber.C5.a', affair: 'executive', line: 'cyber', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '值班到半夜，一条帖子转发数在往上跳',
      body: '{place}网上冒出一条帖子，说本地一个安置项目「分房不公」，配了几张模糊照片，转发数在往上跳，评论里有人开始报自己的情况。今晚是你值班巡查。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟留证核实并限时转办：留存证据、核实基本信息，按口径转办到责任单位并明确回复时限，跟踪到闭环；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟转责任单位同步报值班：以已核实基本信息交办，详细分房情况后续核对，接受分次反馈；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定值班处理口径：记录传播与诉求，请值班负责人审定核查与发布安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未查事实就找平台删帖：把分房质疑直接压下，不履行核查和转办责任" }
      ]
    }

  ]);

})(window.ST);
