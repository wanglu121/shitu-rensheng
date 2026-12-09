/* ============================================================================
 * L5-content/lines/audit-more.js —— 审计线（含统计事务）补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'audit'。
 * 与原 audit.js 既有卡错开题材：进点前分析、滞留资金、预付工程款、
 * 年度项目计划、整改不力的约谈、上缴国库的退缴链。不动既有卡。
 * 本线味道不变：你在别人的账里找问题，别人在你的报告里找措辞；
 * 定性一个词，挪一挪就是两种结局。
 * 变体字母按「格」续排：
 *   C1 已有 a→b；C4 已有 a/b→c；C5 无→a；
 *   D5 无→a；D6 已有 a→b；E5 无→a。
 * 6 张：C×3（C1/C4/C5）、D×2（D5/D6）、E×1（E5）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：进点前分析）--- */
    {
      id: 'audit.C1.b', affair: 'clerical', line: 'audit', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '进点前摸底，这个局的现金支出密得不正常',
      body: '预算执行审计进点前做数据分析，{dept}的账上公务支出压降漂亮，可每月中旬都有一笔整数提现，日期雷打不动。方案要你{days}内拿出来：进点先查哪本账、要哪些电子数据，得有个抓手。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对提现与凭证确定进点重点：把提现日期与发票报销单一一碰库，列出发票集中开于提现前后的疑点清单，进点直奔凭证；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟改用现金管理专项切入：先审库存现金日记账与提现权限，发票关联另列延伸核查，以缩小初期取证范围换取迅速确认现金管理问题；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审计组确定疑点取证方案：附规律提现清单，获审定后再调取对应凭证；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意隐去规律提现疑点：不列进点重点，避免触碰被审计单位现金支出问题" }
      ]
    },

    /* --- C4 审批执行（科员：资金滞留认定）--- */
    {
      id: 'audit.C4.c', affair: 'executive', line: 'audit', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '补贴在二级单位账上睡了一年多',
      body: '惠农补贴链条延伸审计发现，{money}拨到{dept}下属单位账户后就没了动静，文件要求直发到户。对方解释：名单没核定、怕发错。钱在账上吃利息，农户在账外等着。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查实补贴滞留并提出到户整改意见：核到款日和拨付依据，滞留天数和应发未发户数写实，底稿附银行流水，整改时限一并明确；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开发放核实户与名单争议户：建议已明对象依法先兑付，争议户另查，以分批到账换取农户不再整体等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审计组认定滞留性质：附到款日、发放文件与银行流水，待定性后下整改要求；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "遮掩资金滞留：把未发补贴写成正在推进，回避农户应得款项" }
      ]
    },

    /* --- C5 要素与资金配置（科员：预付工程款复核）--- */
    {
      id: 'audit.C5.a', affair: 'executive', line: 'audit', phase: 5, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '工程没动工，预付款先付了四成',
      body: '政府投资项目跟踪审计：{place}一段道路工程，合同约定期中进度款，可开工令刚下，{dept}就把预付款按四成付了出去，超了合同约定上限。付款审批单上有领导批示「加快」。要不要写进报告，组长让你先把数核死。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清超付金额并提出依法扣回意见：对照合同条款算出超付数，取付款凭证和批示件入底稿，超付资金限期扣回情况跟踪到位；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分期扣回超付款：建议按合法合同和资金管理要求从后续已核进度款中抵扣，以较晚全额收回换取工程正常履约；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审计组审定超付定性：附合同上限、付款凭证和批示，审定前不自行调整结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除合同证据掩盖超额付款：不披露领导批示与合同上限冲突" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：审计项目计划）--- */
    {
      id: 'audit.D5.a', affair: 'deliberative', line: 'audit', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '明年审计项目计划，人手只够干八个',
      body: '年度项目计划征求意见，部门报上来十几个：经济责任、预算执行、专项资金都想要，审计经费总共{money}，人手只够撑八个项目。几个被选中的单位已经托人递话「别排我们」。{days}内计划要上会。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按资金风险与监督空档确定审计计划：按资金量、问题风险和监督空档排优先级，资金审计与经责审计统筹拼盘，方案附入选依据上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择重点专项资金先审：把能合并的经责与预算事项统筹进同一项目，以减少本年独立项目覆盖换取重点资金深查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审计计划会议裁定取舍：附经费、人力和必审事项，审定前暂不确定八个项目" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "迁就说情单位取消审计：按关系删项目，剩余单位凑数" }
      ]
    },

    /* --- D6 监督问责（分管副职：整改不力约谈）--- */
    {
      id: 'audit.D6.b', affair: 'supervisory', line: 'audit', phase: 6, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '同一类问题，这个单位连改三年又犯了',
      body: '连续三年审计，{dept}的「往来款长期挂账」回回上报告、回回承诺整改，今年新账又挂出去{money}。约谈该单位负责人，对方说历史往来牵着几家企业，动了要背锅。{days}内要报处置意见。',
      slots: { dept: { kind: 'dept' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐笔定性挂账并依法督办问责：核实三年整改承诺与新挂账，依法确定清理节点和责任处置" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期清理历史往来并禁止新增违规挂账：先处理权属明确款项，企业争议另列专项，以延长全部清账时间换取真实收回可清资金" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请联合督查审定处置：附三年报告和责任单位解释，待明确核销与追责口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用持续整改掩盖三年重复违规：不追查新挂账，回避虚假整改责任" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：退缴入库协调）--- */
    {
      id: 'audit.E5.a', affair: 'executive', line: 'audit', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '审计要收的钱退不回国库，三家互相等',
      body: '审计决定要求{dept}上缴违规资金，钱却退不回国库：该单位说企业早注销了、得走坏账程序；财政说科目没通道；主管部门说账不在自己名下。报告{days}后要向上级报整改进度，三家会上都看你。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确定合法退缴路径及各部门责任：当场列明三家各自责任和办理时限，形成交办单限期办结，坏账主张的要拿出核销依据再认定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开退缴与企业坏账认定：可依法追回的款项先缴国库，确实注销部分另审核销，以分段结案换取已明资金先归位" },
        { tier: 'pass', mods: {}, attr: { net: -2 }, decide: 'procedural', text: "提请财政与主管部门书面会审：列账户、科目和核销分歧，办理路径明确后再执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指使单位临时垫款伪造退缴：把数字做平报整改，不追回原违规资金" }
      ]
    },

    /* ---- 补池 2026-11-14：bureau（原 2 张，上级配额月月抽易重）---- */
    {
      id: 'audit.D2.c', affair: 'executive', line: 'audit', phase: 2, roles: ['D'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '穿透式自查要数据到户，业务口想把活整个外包',
      body: '上级部署{project}资金穿透式自查，要求{days}内报数据到户的核查表。业务口说人手不够，想请第三方全包，一笔{money}的服务费还没着落，口径培训也没开。',
      slots: { project: { kind: 'project' }, days: { kind: 'days' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实行业务自核负责的穿透核查：抽业务骨干先培训后进场，第三方只做数据清洗，核查结论自己签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分片核查并购买合规数据辅助：先保重点资金到户核验，第三方只做清洗，以减少本次普通事项深查换取核查责任仍由业务承担" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定人力与第三方采购方案：附核查范围、费用和权限，未批准前不外包结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把取证定性全部交第三方包办：不复核就签字盖章，转嫁自查责任" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
