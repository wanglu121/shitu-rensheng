/* ============================================================================
 * L5-content/lines/web-more.js —— 按 m11677「联网补充」新增的模板（38 张）
 * ----------------------------------------------------------------------------
 * 依据：规格 3.5.7 里这几条线只列了 3~4 项事务（政府综合、发改、财政、税务、
 *       烟草、宣传、政法部），实际业务远不止这些。补库取材于公开的部门职责、
 *       办事规程与年度工作要点（税源管理巡查/一窗式审核、烟草零售点布局与
 *       许可证延续、项目核准与备案、三保与债券支出进度、扫黄打非寄递渠道、
 *       综治中心实体化与涉法涉诉信访等），只写「事」不写「数」。
 * 条线：polaff 10、tax 6、tobacco 6、prop 4、dev 4、fin 4、gov 4
 * 注：办公厅/政研室在 deptprofiles 里归 gov，故 gov 段同时服务这两类机关。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var MORE = [

    /* ==================== polaff 政法部（10 张）==================== */
    {
      id: 'polaff.C1.b', affair: 'clerical', phase: 1, roles: ['C'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '综治中心挂牌半年，入驻的六个部门只来了两个',
      body: '中心挂牌子的时候领导都来了，值班表也排了。可这半年，常驻的只有你和两个网格员，{dept}说人手紧，有事打电话。群众来了还是先往信访局跑。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按群众高频需求定驻点职责：把群众常办的事列成清单，按清单定入驻部门和坐班频次，报政法委全会定下来，谁不来通报谁；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟落实三个高频坐班其余设联络员：逐家上门谈，先定三个高频事项的坐班表，其余事项设联络员；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交中心入驻方案全会审议：如实报缺岗，获批准后排班督落实；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "让网格员冒充六部门已入驻：让网格员顶上，对外就说各部门都入驻了" }
      ]
    },
    {
      id: 'polaff.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: false, corrupt: true, frontline: true },
      title: '举报信说砂石场强买强卖，转办两个月没回音',
      body: '一封实名举报信转到你手上，说{place}一处砂石场强买强卖、拦车不让过。你按流程转给{dept}，两个月过去，反馈栏是空的。上级这两天要报线索办理情况。',
      slots: { place: { kind: 'place', local: true }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核签收督进展并反馈举报人：调转办单和签收记录，书面催办并要阶段进展，同步向举报人反馈受理情况，办结前每周跟一次；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟催书面阶段进展后如实报待查：打电话催办，要一份书面进展，先给上级报「正在核查」；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报转办未回申请督办审定：不虚报办结，按程序说明当前状态；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "删线索让举报人另找公安：让举报人自己去找公安，把线索从台账上销掉" }
      ]
    },
    {
      id: 'polaff.C5.a', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '项目要开工，稳评报告的风险点写着「无」',
      body: '一个输变电项目下周开工，稳评报告是照模板改的，风险点一栏写着「无」。可你知道，沿线村民为占地补偿已经去过两次镇里，第二次来了三十多人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核真实风险后重做稳评化解：退回重做，要求逐户走访并列出风险清单，把补偿和施工便道写进化解措施，报政法委备案后再开工；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补重点走访并开工前会商：补一次沿线走访，把已反映的补偿问题写进报告，开工前开一次协调会；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交稳评风险争议复核：如实列补偿诉求，符合合法前提才出审批意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "照零风险模板放项目开工：照原报告签批，开工后的事开工后再说" }
      ]
    },
    {
      id: 'polaff.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '平安建设考核细则下来，网格员上报事件数是零',
      body: '市里的考核细则多了六项指标，其中一项是网格事件上报量与办结率。你打开系统一看，全县网格员这个月上报的事件数是零，办结率自然也是零。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查零上报原因并现场教真实录入：先查是真没事件还是不会报，把上报口径和例子发到每个网格，抽三个乡镇现场带一遍，再报数；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟发补报规范并按期汇总真实事件：发通知要求补报，明确上报范围和时限，月底前汇总；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交网格统计异常专项复核：保留零报记录，待核查后依规补录；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "后台编造事件提高上报量：后台直接补录一批事件，把上报量做上去" }
      ]
    },
    {
      id: 'polaff.D2.b', affair: 'supervisory', phase: 2, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '抽查十本案卷，三本没有送达回证',
      body: '按年度执法监督计划抽查了十本案卷，三本缺送达回证，两本笔录只有一名办案人签字。该单位解释说系统升级的时候扫描件丢了，纸质件在档案室「应该还在」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "调原卷核缺项并通报归档漏洞：逐案调纸质卷核对，缺失的限期补齐，把问题写成评查通报；同时推动扫描件与纸质件同步归档" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限期补真实原件并逐卷留说明：要求一个月内补齐缺件，补不齐的说明情况，评查意见入卷" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交送达签字缺项专项复评：保全扫描与纸卷差异，不口头提醒后定合格" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "复印无关材料塞卷冒充齐件：自己复印几份材料塞进卷里，把评查表签了" }
      ]
    },
    {
      id: 'polaff.D5.a', affair: 'service', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '案子走完程序了，老人每月都来一趟',
      body: '一位老人反映判决不公，一审二审都走完了，再审申请也被驳回。他每个月来一趟，坐在接待室不走，说只想见领导一面。今天他又来了，还带了被褥。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "讲清裁判依据并依法核救助：调卷把裁判理由讲透，请援助律师一起接谈；确有困难的按救助程序启动，形成书面答复并跟踪回访" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "正式接谈后核实新增线索：安排一次正式接谈，把程序讲清，记录诉求并转相关单位核实" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "登记程序已终结诉求依法答复：说明可用救济和救助途径，不重复无效转办" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "交代门卫禁止老人再次来访：让人把他劝回去，交代门卫下次别放进来" }
      ]
    },
    {
      id: 'polaff.D4.a', affair: 'service', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '教育整顿「回头看」要报问题清单，报上来的全是「无」',
      body: '上级要报问题清单和整改台账，各单位报上来的表里，「存在问题」一栏写的都是「无」，「整改措施」一栏也是「无」。可上个月刚有一名干警因为办案拖拉被投诉。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "反向核具体问题并逐项整改：把投诉、评查、信访里暴露的问题反向推给各单位，要求对着具体案子写清单，报前逐条核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "退回附问题线索再重报：退回重报，给两个例子说明什么算问题，明确不得填「无」" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交自查与投诉矛盾专项审查：真实报告待核，不统一写无突出问题" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照全无表上报隐瞒已知投诉：照各单位报的原样上报，附一句「已开展自查」" }
      ]
    },
    {
      id: 'polaff.E5.a', affair: 'service', phase: 5, roles: ['E'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '乡镇调解员是兼职的，一年调了三件',
      body: '你翻了{place}几个乡镇的调解卷宗，全年三件，卷宗纸张比字还新，签名是同一个人。问乡镇，说调解员是兼职的，平时在便民服务中心坐班。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核专兼职安排并试点规范调解：把调解员名单和坐班时间核一遍，选两个乡镇试点专职调解，卷宗按简易程序规范化，季度抽查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "培训后补记真实案件再季度抽验：要求补记真实调解情况，组织一次业务培训，明确谁接案谁归档" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交调解能力整改方案审定：卷宗疑似代签依法核查，不只看年底数量" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "让乡镇补假卷凑考核数量：让乡镇把卷宗补齐，数量凑到考核要求" }
      ]
    },
    {
      id: 'polaff.M6.a', affair: 'deliberative', phase: 6, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '政法委全会议题里有一项人事，材料会前两小时才到',
      body: '明天上午开政法委员会全体会议，五项议题。第四项涉及一名干部的调整，材料现在还没送来，办公室说「明天早上给您」。会议纪要要报上级。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补足会前阅读并依规顺延缺件议题：要求会前把材料补齐并留出阅读时间，材料不齐的议题顺延；纪要按议定事项逐条写责任单位" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "催件并分批议已具条件事项：人事材料不具必要阅读期则顺延，其他事项正常记录" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交缺件议程调整请主持机构审定：纪要只记录真实议定内容" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未见材料便写会议同意：材料没到就先过，纪要按惯例写「会议同意」" }
      ]
    },
    {
      id: 'polaff.P3.a', affair: 'executive', phase: 3, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '一名干部借调三年，编制在人在外面',
      body: '本系统一名干部借调到上级单位三年，考核表还是每年寄回来让你签字。今年他要求评优，可机关里的人几乎没见过他干活。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督核借调期限与真实考核材料：按借调规定核期限和考核归属，超期的办延期或回岗，评优由借用单位出具实绩材料再议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "要求借用单位评价后按实定级：评优依条件处理，不无依据给优秀" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交借调超期与考核归属审查：待审定后依法签表，不沿用往年评价" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "签无实绩佐证优秀充单位成绩：给他签优秀，反正在外面也算本单位的成绩" }
      ]
    },

    /* ==================== tax 税务局（6 张）==================== */
    {
      id: 'tax.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '上级考核巡查面，一千二百户里下户不到三成',
      body: '上级要报税源巡查面，台账上管户一千二百多，实际下户的不到三成，其余是电话核的。分局说人手就这些，真要一户户跑，申报期就顶不住了。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分风险核查并如实统计巡查方式：按行业和风险把管户分类，高风险的实地核查，低风险的书面核查并留痕，巡查面按实际报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实查高风险户并记录电话核查：高风险户补下户，其余电话核查并记录时间与内容，巡查面如实报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交巡查覆盖不足及分类方案：分别报实地、电话和未核户，申请资源和后续检查计划；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "把电话核查改成实地巡查：台账上直接改成下户，反正没人来核" }
      ]
    },
    {
      id: 'tax.C4.e', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '申报收入比开票金额少，纳税人要在窗口改',
      body: '办税厅报上来一户：申报的经营收入小于开票金额，系统提示要纠错补正。纳税人说财务下班了，明天就是申报期最后一天，窗口后面排了二十多人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清申报开票差额依法补正：指导核实真实收入与开票时点，符合条件的当场补正，不能即时核清转管理岗并分流窗口；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟转自助区辅导核实后更正：保留原申报与开票数据，按法定期限补正，不凭金额差直接认定少报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交收入差额核查：登记纳税人说明及材料，报管理岗审核后依法更正，不无依据放行；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "按明显存疑申报征税并放弃核查：按申报数征税放行，差额后面再说" }
      ]
    },
    {
      id: 'tax.C5.b', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: true, frontline: false },
      title: '企业申请缓缴三个月，说要等货款回笼',
      body: '{place}一家企业递了缓缴申请，欠税数额不小，理由是大客户货款没回。上级文件写得很清楚：不得越权审批缓缴，不得擅自放宽期限。老板托人打了招呼。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实法定条件报有权机关审缓缴：不受说情影响，符合条件依法报批，不符合书面说明并告知救济，不把延期申报当替代延期缴税；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调合法债务履行方案：核清真实资金困难，依法申请符合条件的延期缴税及合法担保，不能擅自放宽期限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缓缴申请逐级审查：附经营资金和欠税材料，按批准权限上报，未获批准照法定缴纳义务处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: 1, overreach: 1, noBenefit: true }, decide: 'improper', text: "越权给关系企业批准缓缴：批三个月，让他先把欠税压下来别进考核" }
      ]
    },
    {
      id: 'tax.C7.e', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '系统推了二十户高风险，补税入库的只有两户',
      body: '纳税评估任务二十户，约谈辅导了八户，实际补税入库两户。上级要报评估成效，有人建议把「正在核实」的几户也算进成效里。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实统计入库成效并复盘未结任务：按实际报，把未完成的逐户写清原因和下一步时限，同时复盘指标设置是否合理；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报入库实数另列未完成计划：成效按入库数报，另附未完成清单和计划；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交评估成效口径审核：分列约谈、核查及实际入库状态，报主管审查，不把在核等同成果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "把未核事项算作补税成效：按他们说的把在核户算进去，数字好看点" }
      ]
    },
    {
      id: 'tax.D2.b', affair: 'deliberative', phase: 2, roles: ['D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '一户商贸企业月月顶额领票，法人换了三次',
      body: '风险提示连着弹了三个月：这户企业每月都把发票领到限额，注册地址是一间写字楼工位，法人半年换了三次，办税人电话打过去是空号。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法实查异常领票及变更风险：启动实地核查并调法人变更与资金流水，核查期间按规定调整领票额度，涉嫌虚开的移交稽查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核营业真实性再审领票额度：核实联系人、地址和交易，符合法定条件才调整额度，保留真实经营的正常供票" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交异常领票风险审查：将变更、空号及顶额记录报风险部门，依法决定核查和必要措施" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "按说情照发存疑发票额度：有人打招呼就照发，出问题再说" }
      ]
    },
    {
      id: 'tax.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '一批走逃失联户要认定，里头有刚退过税的',
      body: '要认定一批非正常户，名单里有几户上个月刚办完留抵退税，退税金额不小，法定代表人身份证地址是外省的同一个村。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核认非正常户并回溯退税：分别审查非正常户法定条件和退税交易证据，涉嫌骗税及时移交稽查，证实后依法追缴" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "办理法定认定并单列退税核查：按程序认定，同时把退税异常户单独列出报上级" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交关联退税异常专项审核：附名单、同址和退税资料，请主管审定认定及追缴调查路径" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "隐去退税异常只做认定销账：先把认定做完，退税的事等别人发现" }
      ]
    },

    /* ==================== tobacco 烟草专卖局（6 张）==================== */
    {
      id: 'tobacco.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '零售点布局规划要修订，走廊里坐满了人',
      body: '新规划拟对零售点间距设限。已经持证的在有效期内不受影响，可来递材料、问政策的人把走廊坐满了，有人拿着一叠材料说要「先占个位置」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟公开规划依据并依法听取意见报批：把规划依据、口径和过渡安排写成一张明白纸，开一次听证或座谈，逐条记录意见并按程序报批；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟发布过渡问答并专人接访：依现行有效规则说明老证、新申请及待批新规，意见登记报审，不提前适用未生效规划；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记申请与意见待规划审核：依法按现行规则受理，涉及新规划事项报告主管，不用占位号制造优先资格；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "给关系户排占位号规避新规划：按老规先给几家把受理号排上，回头补个说明" }
      ]
    },
    {
      id: 'tobacco.C4.e', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: false, corrupt: true, frontline: true },
      title: '学校门口的小店，暗访拍到卖烟给学生',
      body: '暗访视频里，{place}一所中学门口的小店把烟卖给了穿校服的学生，店主说「看着像大人」。店里显著位置也没贴禁止向未成年人售烟的标志。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实未成年售烟违法并依法整改：固定证据立案查处，责令整改并补设标志，同时把这条街的零售户全查一遍，向学校和家长反馈；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟查处个案并协同周边巡查：立案查处并责令整改，要求窗口张贴标志，通报市场监管协同；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交暗访证据执法审核：核查购买者年龄、交易及标志缺失，依法决定处罚和整改范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "私收罚款不开票侵占罚没款：收下罚款不开票，让他以后注意点" }
      ]
    },
    {
      id: 'tobacco.C5.b', affair: 'service', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '一批证到期了，十几户过期才来递材料',
      body: '按规定，延续申请要在有效期届满三十日前提出。这批证里有十几户过期了才来，说「没人通知」。窗口几个熟人问能不能通融，先按延续办。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法区分逾期新办并完善到期提醒：按规程办：过期的不予延续，符合新办条件的重新申请；同时把到期提醒做成短信+公示的常规动作；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按新办路径一次告知材料：过期的一律重新申请，窗口把材料清单一次讲清，避免来回跑；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交逾期申请许可审核：如实登记收到日期，依适用规则决定延续或新办，书面说明结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "倒填申请日期伪装按期续证：把日期往前提两天，做成按期申请" }
      ]
    },
    {
      id: 'tobacco.C7.e', affair: 'executive', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '考核要报查获数量，这个月只查到一起',
      body: '上级考核查获假私烟的数量，这个月只查到一起，五十几条，当事人还是本地持证零售户。办案的说他「不知道是假的」，进货单是手写的。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实报战果并追查进货链条：按实际报，同时顺着进货单追上线，把这一起做成链条案；对本地零售户开展一次进货渠道排查；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报实数移交上游线索并抽查零售户：如实报数，把上线线索移送，本地零售户抽查一轮；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交单案进货证据及月报复核：保留手写单和查获记录，按权限审查真假及来源，不用旧库存凑数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "把库存清理算作新查获战果：把库存清理出来的都算成查获，数字凑够考核线" }
      ]
    },
    {
      id: 'tobacco.D2.b', affair: 'supervisory', phase: 2, roles: ['D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有人摆摊卖散装烟丝，说是自家种的',
      body: '巡查到{place}的集市，一个摊子摆着几个塑料袋，卖散装烟丝，摊主说是自家种自己切的，「不卖烟，卖的是烟叶」。旁边还有两个摊子在卖。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实烟丝性质和经营资格依法整治：现场取样和登记销售，按烟草产品分类及经营规定处理，联动集市巡查，不凭自种说法豁免" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "查处涉事销售并通知乡镇巡查：现场取证、责令停止销售并依法处理，通知乡镇加强集市巡查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交散装烟丝定性审核：保全样品、来源和交易事实，报主管依法判断是否属受管制产品及处理依据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借老人自种放弃销售核查：看是老人自种，说两句就走" }
      ]
    },
    {
      id: 'tobacco.D5.b', affair: 'supervisory', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '内管系统报警，一批烟的流向和订单对不上',
      body: '内部专卖管理监督系统报警：一批卷烟的实际流向与订单不符，涉及两个客户经理，其中一个人上个月刚被评为先进。客户经理说可能是扫码时扫错了。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查订单配送扫码并依法处理：按内管规程核查订单、配送和落地扫码记录，约谈当事人并调监控，属实的按规定处理并上报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "对三单差异分线核实当事人：先查可用记录与监控，人物责任按证据认定，其他供货流程另复核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交客户经理流向异常内管审核：保留原订单和先进评定信息，依法审查，不让本人改掉源数据" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "照顾先进客户经理篡改流向记录：让先进那位把记录改过来，别影响评优" }
      ]
    },

    /* ==================== prop 宣传部（4 张）==================== */
    {
      id: 'prop.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 2, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '发布会定在周五，涉及的那件事口径还没定',
      body: '市里要开一场新闻发布会，稿子改到第四版。里面有一句涉及{place}刚出的拆迁纠纷，住建说「还在处理」，信访说「不宜细说」，稿子就卡在这一句。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核三段事实并获部门书面确认：把已核实的事实、正在做的处置、下一步安排三段写清，请相关部门书面确认，口径统一后再发布；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟仅发布已核阶段回应：争议部分标正在依法处理，提问依法登记后续答复，不禁合法提问；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交拆迁口径争议会审：已核内容正常发布，未核结论暂缓；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "虚写妥善解决撑发布会：写成「已妥善解决」，先把场子撑过去" }
      ]
    },
    {
      id: 'prop.C4.e', affair: 'service', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '食堂异物的帖子转发过万，教育局说已处理',
      body: '本地论坛一条帖子说{place}一所学校食堂吃出异物，配了两张照片，转发过万，评论区在问「孩子吃什么」。教育局回复「已处理」，但没说怎么处理的。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联合核食堂异物并发处置整改：督促教育、市场监管当天到场核查并公布进展，把处理结果和整改措施一并发布，同步回应家长关切；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟督教育核查并统一阶段回应：要求教育局两小时内给出核查情况，统一口径后由官方账号回应；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交教育已处理声明复核：保留照片和家长意见，待核措施后发正式结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "处理帖子压下食堂问题：找平台把帖子处理掉，压下去就没事了" }
      ]
    },
    {
      id: 'prop.C5.b', affair: 'supervisory', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '寄递渠道专项行动，报上来的检查记录全是「未发现」',
      body: '「扫黄打非」寄递渠道专项行动要报检查情况，邮政管理局报上来的记录里，二十次检查结论全是「未发现」，连查扣数字都是零。邮政管理部门说网点太多，只能抽查。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按监管权限重点检查分拣并实报：改抽查为定点检查，选三个分拣中心现场开箱，把发现问题如实记录并通报企业整改；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补实地抽查规范证据记录：要求补一次实地检查，明确记录要素，报数前先看照片和登记表；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交寄递检查覆盖专项审查：零发现原数保留，不为数字强行设查扣目标；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "润色零发现记录伪造检查质量：让邮政管理把记录改得像样点再报" }
      ]
    },
    {
      id: 'prop.C7.e', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '文明创建测评要来，几个点位还没整改完',
      body: '测评组下周到，实地考察点位有十几处。你走了一圈：两个农贸市场的地面还是湿的，一个老旧小区的飞线没清，社区服务中心的公示栏贴着上个月的通知。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐点定责任整改并报未完原因：按点位列出问题清单和责任单位，明确整改时限，能当天改的当天改，改不了的如实报并说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中改三硬伤再复查其他：把三个明显问题交办下去，测评前再走一遍；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交未完点位整改会审：依法告知责任单位，未核部分不报完成；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "安排人阻止测评进入问题点：测评那两天安排人守着，别让测评组走到那边去" }
      ]
    },

    /* ==================== dev 发改（4 张）==================== */
    {
      id: 'dev.C1.f', affair: 'clerical', phase: 1, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '项目核准五个工作日内要给决定，节能章节是抄的',
      body: '一份企业投资项目申请报告递上来，按规定受理后五个工作日内要作出决定。你翻到节能章节，里面的能耗数据和另一家企业的报告一模一样，连标点都一样。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核节能真实性并一次告知补正：要求真实设备能耗与来源，办理时限是否暂停依具体法定规则，不自行无限扣时；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟并行审查其他合规材料：节能项退回重作，其他部分依法同步核验，接受审查分线进行；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交抄袭报告审查：附雷同数据与原报告来源，待负责人确定补正或不予核准；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "照抄袭材料核准项目：不核真实能耗，把风险留给后续监管" }
      ]
    },
    {
      id: 'dev.C4.g', affair: 'clerical', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '在线平台显示已备案，现场地已经挖开了',
      body: '到{place}看项目进度，一个已备案的项目围挡都立起来了，基坑挖了两米。可用地手续还在报批，施工单位说「先干着，手续马上就下来」。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟记录未批开工并转有权机关：向自然资源住建报告用地和施工手续缺失，由有权机关依法处理，科员不越权独自下停工令；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调依法停止争议施工：核手续后请有权执法部门采取措施，其他合法前期工作保留，接受分工衔接成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查备案与开工权限：附现场照片和手续进度，待执法负责人确定依法处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "默许无地手续继续挖基坑：明知备案不能替代用地审批仍不报告，让违规建设推进" }
      ]
    },
    {
      id: 'dev.C7.f', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '价格监测周报，一个市场连续三周一个数',
      body: '米面油肉蛋菜的周报要报。你核了一下，{place}一个农贸市场的报价连续三周一分不差，连猪肉的零头都一样。问监测员，说「差不多就这个价」。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实地重采并纠正周报：带监测员到市场实地采价，按品种规格重新核，把采价方法和时点写清，周报附采价记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用另一合规监测点补采：说明点位与时点变化，以新增采样换取及时真实报数；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回雷同价格待核实：附三周原表，申请负责人安排重新采价后报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "随便改零头伪装真采价：没有现场报价却做出看似波动的数据" }
      ]
    },
    {
      id: 'dev.D1.e', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '招标文件的资质条件，被质疑是量身定制',
      body: '一个政府投资项目的招标文件被质疑：资质要求里有一条「近三年承担过同类项目且合同额不低于某个数」，能对上的只有一家。质疑函已经递到委里。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法审查质疑并改不合理条件：按质疑处理程序暂停招标，逐条核资质条件的必要性，删除不合理条款后重新公告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "要求必要性论证再分别处理：有合法依据条件保留，不合理项删改公告，接受重新招标时间成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交资质质疑正式审核：附唯一匹配条件与质疑函，待有权部门审查后答复" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "替招标人挡合理质疑：不核排他条件，维持量身门槛照顾特定单位" }
      ]
    },

    /* ==================== fin 财政（4 张）==================== */
    {
      id: 'fin.C1.f', affair: 'service', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '工资发放日临近，库款不够',
      body: '这个月工资发放日就在下周，库款余额差一截，{place}几个乡镇的公用经费还没拨。{dept}说上级转移支付还没到，问能不能先从专项资金里挪一点。',
      slots: { place: { kind: 'place', local: true }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按三保优先提出合法库款调度：按「三保」优先序排支出，工资和基本民生先保；专项资金挪用一律不开口子，同时向上级申请调度资金；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保障工资分期一般公用支出：专项不挪，其他依法按可用余额安排，接受乡镇一般事项延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报库款缺口请求调度：附发薪日与真实余额，待上级支持到账后支付；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "借等转移支付放任迟发工资：不按三保优先统筹现款，也不申请调度" }
      ]
    },
    {
      id: 'fin.C4.g', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '专项债要支出八成，项目征拆还没完',
      body: '上级要求年底前专项债资金支出达到八成。{dept}报来的项目里，有两个还在征拆，一个设计变更没过，钱趴在账上动不了。眼看还剩两个月。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实节点推进并依法调用途：逐个项目排工期和支出节点，确实无法支出的按规定申请调整用途，同时把进度慢的原因如实上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实施条件齐的标段合法支付：征拆和变更未完部分暂缓，其他款按合同付，接受总执行率低于目标；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟申请调整专项债实施计划：附未征拆与待审设计，待有权机关核定用途和期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "循环借回付款造执行率：让施工方收钱后原路返借，没有真实支出也报完成" }
      ]
    },
    {
      id: 'fin.C7.f', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '项目自评「优秀」，现场看设备罩着塑料布',
      body: '绩效评价要抽几个项目复核，各单位自评都是优秀，得分九十多。你到现场看，去年买的那批设备还罩着塑料布，操作人员说「培训还没排上」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际使用核绩效与整改：按实际使用情况调整自评等级，把闲置原因和整改要求写进评价报告，与下年预算安排挂钩；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段评价采购与使用成果：设备到货按实确认，使用效益暂不计，培训完成后再验，接受总等级暂降低；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交闲置设备证据复核：附塑料布与培训缺项，待绩效负责人审定自评修正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "摆设备拍照冒充使用：没有培训和实际产出，却用照片补优秀评价" }
      ]
    },
    {
      id: 'fin.D1.e', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '八十万的设备，参数只有一家对得上',
      body: '一个设备采购项目，预算八十万，中标价比预算只低两万。你把参数逐条对了一遍：三项技术指标指向同一品牌的同一型号，其余投标人的文件在这三项上全部「不响应」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法复核参数并纠正排他采购：暂停采购并复核需求参数，认定指向特定品牌的删改后重新采购，同时把情况报监管部门" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留必要性能删品牌指向：有依据的指标保留，排他项改后依法重新采购，接受招标延期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交设备参数投诉审核：附唯一匹配型号与投标情况，待监管认定采购结果处理" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', advance: true, text: "跳过排他审查照付合同：明知参数量身定制仍完成付款，包庇特定供应商" }
      ]
    },

    /* ==================== gov 政府办 / 政研室（4 张）==================== */
    {
      id: 'gov.C1.h', affair: 'supervisory', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      /* 视角闸（用户 2026-11-18）：连查八个乡镇、通报到乡镇是县以上政府办
       * 的督查视角；乡镇长本人就在被查的那一档，投给他会变成「查到自己」。 */
      bandGate: ['county', 'city', 'province', 'national'],
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '夜里抽查值班，三个乡镇没人接电话',
      body: '按惯例夜里抽查值班，打了八个乡镇，三个没人接，一个接了说是「门卫，值班的回家了」。台账上这些乡镇昨天都报了「值班人员在岗」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实夜间缺岗拟通报并完善抽查：保存通话、排班和门卫说明，核实未接原因后拟处理及不定期抽查，报主管审定；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟优先补齐值班保障：核清缺岗后督促乡镇实际排班，个人责任另复核，拟案报主管审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交抽查差异复核：附台账与通话记录，报主管核事实和通报范围，未核不擅自定违纪" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "虚填夜查正常掩盖无人值班：把台账改成「已抽查，情况正常」" }
      ]
    },
    {
      id: 'gov.C4.j', affair: 'clerical', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '领导批示件一个月办结，报上来的都是「正在推进」',
      body: '一件领导批示件要求一个月内办结，今天是最后一天。{dept}报的是「正在推进」，你知道实际情况是一件都没动；另一家连回复都没给。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐件核实批示办理如实督办：逐件核实进展，属实的照实报，未办的书面向领导说明原因和补救时限，纳入下月督办清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段交办可立即启动事项：如实说明全部尚未启动，先办紧迫任务，其他设合法进度，不虚称部分完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交未启动及缺报说明申请督办：将原批示、真实状态和部门原因报领导审定后续安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "代部门编进展虚记批示件办结：自己替两家写一段进展，先把件结了" }
      ]
    },
    {
      id: 'gov.C5.j', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '一份请示转了三个部门，退文理由五花八门',
      body: '一份请示在几个部门之间转了三圈：财政说「不涉及资金」，住建说「不属我职责」，发改说「缺前置材料」。承办单位天天来问，请示还压在流转环节。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按职责确定主办并一次告知补件：按事项定主办单位，把退文理由逐条对回去，缺什么材料一次讲清，明确办理时限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依法设联合办理小组：保持各部门法定审核，统一收件与反馈，减少企业逐家协调，承担内部沟通成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交三部门退文争议协调审议：附职责依据和缺件清单，请主管明确合法主办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "退回请示让承办单位自行碰部门：退回承办单位，让他们自己去找部门协调" }
      ]
    },
    {
      id: 'gov.C7.i', affair: 'service', phase: 7, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '有人要公开地块出让的全部材料',
      body: '一份政务信息公开申请递上来，要某地块出让的全部材料，包括几家企业的报价文件和评审意见。按规定涉及第三方商业秘密的要征询意见，可申请人在催，说十五个工作日必须答复。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法分类公开并征询第三方意见：按条例分类处理：可公开的公开，涉商业秘密的书面征询第三方意见，答复里逐项说明理由和救济途径；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分部分答复可公开信息：已明确公告结果先提供，涉商业秘密依法征询审查，在法定期限或合法延限内反馈；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交信息公开范围法制审查：核商业秘密、公共利益及第三方意见，依法书面答复和告知救济；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "故意拖延公开申请让申请人放弃：拖着不答复，等他超期了自己放弃" }
      ]
    }

  ];

  /* 归属：按 id 前缀补 line 字段（polaff.C1.b → polaff）。
     不能用 addTemplates(MORE, 'polaff') —— lineKey 会覆盖模板自带的 line，
     38 张会全部落进政法部。 */
  MORE.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });

  ST.content.addTemplates(MORE);

})(window.ST);
