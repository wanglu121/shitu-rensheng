/* ==========================================================================
 * L5-content/lines/thin-more5.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var MORE5 = [
{
      id: 'npc.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表建议交办会要开，去年有九件到现在没结',
      body: '今年的代表建议要交办，办公室把去年的台账翻出来，九件还挂着「正在办理」。其中三件是同一个部门接的，主任说再这么办要影响测评。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐件定责任期限并重点督超期：把未结的逐件过一遍，会同承办单位定责任人和时限，超期的列入今年重点督办；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中督三件同部门积压：先催那三件集中的，其余发给承办单位；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定新旧建议交办安排：旧九件如实保留，按会议要求分期督办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把旧九件改已答复重起账：把去年那九件标成「已答复」，重新起账" }
      ]
    },
    {
      id: 'npc.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '视察到一半，群众拦在车前反映征地补偿',
      body: '代表视察{place}一个项目现场，刚走到车边，几个村民拿着材料拦上来，说补偿款少给了两级。带队的副主任让你马上处理，{days}内要有答复。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟现场收件并依法转交跟踪反馈：当场收下材料、登记诉求人信息，转交政府并列入民大跟踪督办，按期反馈办理结果；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟登记转信访和政府办协同办理：收下材料，回来后转给信访和政府办；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请按程序接收补偿申诉：告知法定救济路径，保留材料及转办记录；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借行程紧赶走反映群众：让随行人员把人劝开，别耽误行程" }
      ]
    },
    {
      id: 'npc.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '会前三天，电子表决器坏了两排',
      body: '常委会要用电子表决，会前试机发现两排按键没反应。维修要换主板，报价{money}，供应商说最快五天。议程里有两项要表决。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟加急维修并准备合法备用表决：立即报修加急，同时按规程准备举手计票的备用方案，会前向主持人报告；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟改用有设备且符合规程会场：报修，来不及就临时换到有设备的那间会议室；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交表决方式调整请主持机构审定：试机故障如实报告，依规则使用备用方式；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒坏设备私自变更座次：回避故障测试和备用审批，影响合法表决保障" }
      ]
    },
    {
      id: 'npc.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表出席率要报，有几个人连着两次请假',
      body: '上级要报本届代表履职情况，出席率、建议数、参加视察次数都要填。名单上有五个人连着两次请假，其中两个是在外地办企业。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实统计并提长期缺席处理：如实统计并附请假原因，对长期不能履职的按程序提出处理建议；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报真实出席与请假原因：按实际出席情况报，备注请假原因；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交履职统计及请假资格复核：按记录分项报告，处理意见报会议审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增出席率掩盖缺席：把出席率往上填，反正没人核对签到表" }
      ]
    },

    /* ==================== power 供电 ==================== */
    {
      id: 'power.C1.d', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'transport',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '迎峰度夏有序用电方案要报，限电名单里全是重点企业',
      body: '上级要报迎峰度夏的有序用电方案，按轮次排出限电序位。名单一拉出来，排在前面的几家都是辖区纳税大户，开发区已经打电话来问。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按可中断负荷与民生保护排序：按能耗和可中断负荷分档排，把民生和医院学校先摘出来，附企业沟通说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按技术条件轮换重点企业：仅对合法可轮换负荷调整次序，不按纳税身份优待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交有序用电方案专项会审：附去年序位与本年变化，审定前不照搬；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "剔开发区企业转压其他用户：把开发区那几家整体剔出名单" }
      ]
    },
    {
      id: 'power.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'transport',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '半夜变压器烧了，整片商户停电，群里已经在骂',
      body: '凌晨两点{place}一台公用变压器过载烧毁，涉及沿街七十多户商户。抢修队说要调一台新变压器，最快{days}才能送电，商户在群里说要索赔。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟调应急电源并同步核损告知：调应急发电车先保冷库和药店，抢修与赔付口径同步告知，逐户登记损失；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中加急变压器并公布抢修进度：加急调设备，先在群里发通告说明进度；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交事故抢修与赔偿流程报审：真实报过载原因，依法说明用户索赔路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚写外力破坏躲过载责任：把停电原因写成「外力破坏」，先避责" }
      ]
    },
    {
      id: 'power.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '绝缘工器具到期没送检，班组还在继续用',
      body: '安全大检查前自查，发现三个班组的绝缘手套、验电笔检验标签全过期了，送检要{money}，还要停两天作业。班组长说活儿紧，先用着。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟封存过期器具并送检补采：立即封存过期工器具、停止相关作业，送检与采购同步报，整改情况书面报安监；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调库存合格品替代后分批送检：先停用，把库存的合格品调过来顶两天；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交检验资金与停用方案审定：过期品不继续作业，按合法资源等待安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "重贴检验日期冒充合格：把旧标签撕了，重新贴一张日期" }
      ]
    },
    {
      id: 'power.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '供电可靠率要报，上个月的计划停电还没算进去',
      body: '上级要月度供电可靠性数据，上个月有四次计划停电和两次故障停电，统计口径里计划停电可以剔除。剔完数字很漂亮，可用户实际感受不是这样。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分别报两类停电并附用户总时长：按规程分别报送，另附用户平均停电时间，把重复停电和超时抢修单列说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按既定口径报并列故障明细：按口径报，附一句故障停电情况；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交计划停电剔除口径确认：原事件及用户影响全部保留，等主管审定统计；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把本地故障归上级电网避责：把两次故障停电归到「上级电网原因」里" }
      ]
    },

    /* ==================== proc 检察 ==================== */
    {
      id: 'proc.C1.d', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '公益诉讼线索要摸排，去年一条都没立上',
      body: '上级要报今年的公益诉讼线索摸排计划，去年摸上来十几条，一条都没能立案。分管副检察长问你，今年打算怎么找出「能立得住的」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟交叉筛线索并评估重点领域：从行政处罚、信访和举报数据里交叉筛，先做三个领域的可行性评估再定计划；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按上级领域附成熟线索制计划：按上级部署的领域报计划，附两条已核实的线索；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交摸排计划与立案可行性审议：保留去年未立原因，审定后安排；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增摸排线索数掩盖可行性缺口：多报几条线索数，立案的事以后再说" }
      ]
    },
    {
      id: 'proc.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '签了具结书的当事人，开庭时突然反悔',
      body: '一起盗窃案开庭，被告人当庭说不认罪，说当时没人跟他讲清楚后果。辩护人要求重新具结，法院问检察机关什么意见，{days}内要答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核录像并依法处理告知瑕疵：调取具结过程的同步录音录像核查，确系未充分告知的依法重新具结，并向法庭书面说明；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依法撤认罪认罚适用转普通程序：核反悔原因后按诉讼规则提出意见，不仅凭重新签字追认；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交具结效力与程序变更审查：原书及录像一并供法庭依法判断；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把撤量刑建议当惩罚反悔：未核告知便要求转程序并加重处置" }
      ]
    },
    {
      id: 'proc.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '涉案财物保管室要清，有几箱东西对不上号',
      body: '涉案财物专项检查，保管室里有三箱物品的标签和清单对不上，其中一箱是两年前的手机。要清就得重新鉴定、评估、处置，费用{money}。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核物品出入库后报批处置问责：逐件核对出入库记录、报检察长审批后再处置，缺失的写清来龙去脉并追究保管责任；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核三箱来源再全库复核：先查清三箱的来源，其余照清单盘；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交标签清单差异专项审查：争议物封存待核，不先重贴认账；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报已返还消除丢物记录：把对不上的几件按「已返还」处理掉" }
      ]
    },
    {
      id: 'proc.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案件比被点名，说我们退回补充侦查太多',
      body: '上级通报案件比指标，我们院退查次数偏高，排在倒数。数据一拉，两起案件的退查提纲基本是复制粘贴的，被上级看出来了。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐案复盘并规范自行补侦与提纲：逐案复盘退查原因，把「可自行补充侦查」的筛出来，同步做一份退查提纲规范；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核必要退查再分期改模板：写清退查确有必要的理由，附两例说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交退查与案件比口径复核：保留真实退查次数，不擅算一次；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改退查成延期审理粉饰指标：让承办人把退查改成「延期审理」记账" }
      ]
    },

    /* ==================== prop 宣传 ==================== */
    {
      id: 'prop.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '全年宣讲计划要定，去年报的场次一场没落地',
      body: '上级要报今年的理论宣讲计划，去年报了六十场，实际记录了三十场，剩下的是「并入其他会议」。今年的表还要报，还得写宣讲人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实力量排人场听众计划：按实际能组织的力量排场次，把宣讲人、场地、听众来源写清，宁少不虚；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按去年真实场次排保守计划：按去年实际数报，留点余量；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交宣讲计划与资源需求审议：去年未独立开展部分如实说明；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚加八十场装重视：报八十场，显得比去年重视" }
      ]
    },
    {
      id: 'prop.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一条菜市场的短视频，三个小时转了十万',
      body: '{place}一个菜市场摊主和顾客争执的视频在短视频平台传开，配文说「管理人员打人」。实际画面里看不清，评论已经一边倒，{days}内要定处置口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核当事人与监控后统一回应：先核清事实（找当事人、调监控），按核实结果统一发口径，同步联系平台标注不实信息；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟由主管核实发说明再转发：让涉事单位先出情况说明，宣传口转发；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交视频事实与处置口径报审：未核内容标待查，不等热度过自行结案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删片掩盖未查清打人指控：让平台把视频删掉，别扩散" }
      ]
    },
    {
      id: 'prop.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '融媒体中心的设备该换了，摄像机一半开不了机',
      body: '中心六台摄像机三台报错，直播用的切换台还是五年前的。设备更新要{money}，财政说今年盘子已经排满，让报明年。可下个月有场省级直播。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法应急采购核心并租借保直播：先把必须的几件按应急采购报，其余列入明年预算，直播用租借设备顶上并写清费用；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟租设备保直播更新列次年：租设备保证直播，更新列入明年；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交直播设备与预算缺口审批：现有合法方案待审定，明确可完成能力；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借财政未批拒承担既定直播：把直播推给上级媒体，我们不出设备" }
      ]
    },
    {
      id: 'prop.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上稿量统计要报，省市媒体采用数比去年少了一半',
      body: '年度考核要报新闻上稿量，省市媒体采用数比去年少了一半。业务科室说不是没写，是稿件质量不够，还有几篇被退回来改了三遍。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报真实采用数并制定选题培训：如实报数，分析退稿原因，提出选题策划和骨干培训的办法；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报实数只改本批稿件质量：按实际报，附两条改进措施；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交省市采用统计口径复核：转载另列，待主管确认不得混计；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把旧稿重复计今年采用：把去年的几篇重复计入今年" }
      ]
    },

    /* ==================== tax 税务 ==================== */
    {
      id: 'tax.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '重点税源监控名单要报，几家大户已经停产',
      body: '今年的重点税源监控名单要报，名单里三家企业去年就停产了，还有两家迁到了邻市。分管领导说要按实际重排，可排少了怕上级说我们不重视。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际经营重排重点税源：标注停产和迁出状态，更新监控名单并补充高成长企业，不因停产直接注销登记；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核实停产迁出户后分批补新户：现有名单先更新真实状态，新增企业列后续核查计划，减少一次摸底规模；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交监控名单调整审核：附实际经营、纳税及迁移信息，报主管审定，不保留虚假经营数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "估填停产企业营收美化税源：把停产的营收按去年同期估一个数填上" }
      ]
    },
    {
      id: 'tax.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '大厅里吵起来了，纳税人说退税三个月没到账',
      body: '{place}办税大厅里一位纳税人拍着柜台，说留抵退税申请三个月没动静，电话也打不通。旁边几个人跟着说自己也一样，队伍已经不动了。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查询退税卡点并排查同类积压：当场查询流程节点，卡在哪一环说清楚，能办的现场办、不能办的给出时限，同时对同类申请做一次排查；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟设专人处理当前申请再分流等候：核实合法条件和实际进度，按规则办理急件，其他积压另安排核查，不因吵闹插队；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交退税久拖事项催办：登记各申请时间和流程节点，报主管及上级审核部门答复进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "驱赶投诉人逃避退税查询：让保安把人请出去，别影响秩序" }
      ]
    },
    {
      id: 'tax.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '发票库房快堆满了，销毁要走审批还没报',
      body: '库房里缴销的空白发票和作废票堆到货架顶，销毁要报审批、要监销。防盗门也坏了两个月，维修要{money}，保卫科一直在催。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报批发票销毁并修复库房安防：先报销毁审批并联系监销，同时把库房安防整改报上去，两项一起走；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟修复安防后分批办理监销：先把门修了，销毁按季度报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交销毁与库房维修方案：清点票号状态及费用，报主管审核，未获批保管原物不擅自丢弃；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "混作废发票入废纸私自销毁：把作废票混在废纸里处理掉，省事" }
      ]
    },
    {
      id: 'tax.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '税收进度落后序时，要写一份分析',
      body: '本月税收收入进度落后序时两个点，上级要分析原因。实际上一部分是留抵退税抵减，一部分是两家大户停产。局长说数字要讲清，原因也要讲清。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分算政策减收与真实税源变化：把政策性减收、一次性因素和实际税源变化分开算，附重点企业分户数据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟聚焦退税和停产两因素说明：写明退税抵减和大户停产两个原因，附数字；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交进度分析与分户数据审核：核实收入时点及退税影响，报主管审定后如实答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强令企业提前预缴虚补进度：让几个企业提前预缴，把进度补上" }
      ]
    },

    /* ==================== tobacco 烟草 ==================== */
    {
      id: 'tobacco.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '卷烟打假专项行动方案要报，重点区域还是那几个',
      body: '上级要报今年的打假打私专项行动方案，重点区域和去年一模一样。可去年查获的案子，有一半是从物流寄递渠道进来的，方案里一个字没提。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟更新物流网络打假重点与协作：把物流寄递和网络售假单列专项，与邮管、市场监管建立信息交换，重点区域按去年案发分布重划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中治理物流渠道并分步整治：保留高风险区域巡查，集中资源核寄递线索，其他新渠道另列计划；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交专项方案适用性审查：附去年案件渠道和现有协作需求，请主管审定重点与任务；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚高查获目标冒充整治力度：把查获数目标往高里写，显得有力度" }
      ]
    },
    {
      id: 'tobacco.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有人整条卖外地烟，摊主说是自己抽的',
      body: '接到举报，{place}集市东头一个摊子摆着三条外地条码的烟，摊主说是亲戚送的自己抽不完。周围几个摊主也在卖，都是散着装。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核查集市卷烟销售并追溯来源：现场取证登记条码、查进货来源，属无证经营的依法处理并追查上线，同步排查集市同类摊点；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟查明涉事摊位再分批核周边：依法取证处理确认违法的销售，其他摊点按风险安排，不无条件暂扣；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交外地烟销售线索审核：登记条码、数量及本人说明，按权限审查证照和购销渠道；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借量少放弃集市违法核查：转身走了，反正量不大" }
      ]
    },
    {
      id: 'tobacco.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '罚没卷烟仓库湿度超标，有批烟开始返潮',
      body: '仓库除湿机坏了一台，靠墙那批罚没卷烟包装已经返潮。要处置得走审批和销毁程序，重新租库房一年要{money}，管理员说再拖就整批报废。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法转存受潮货并申报损坏维修：立即转移受潮批次、报损并申请销毁，除湿设备当天报修，同步报租库方案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟转移批次修复除湿设备再报处置：先转移并修除湿机，销毁按程序报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交仓库湿度与损失处置申请：真实记录受潮数量，报主管审核租库、维修和合法销毁流程；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "混入好烟掩盖罚没卷烟受潮：把受潮的混在好烟里一起入库" }
      ]
    },
    {
      id: 'tobacco.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '市场净化率要报，今年查获数比去年少了一半',
      body: '上级考核市场净化率，今年查获的非法卷烟比去年少了一半。真原因是物流渠道变了、查不到，但报上去容易被理解成「市场干净了」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实报查获数并分析物流变化：如实报查获数并说明渠道变化，附上物流环节的检查量，提出下一步布控办法；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报实数并单列渠道监测说明：报实数，附一句渠道变化的说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交净化率统计口径复核：附检查量、查获量和渠道变化，报主管核对，不能把查不到等同市场无假烟；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挪去年案件冒充本年战果：把去年末的几起案子挪到今年记账" }
      ]
    },

    /* ==================== united 统战 ==================== */
    {
      id: 'united.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统战对象摸底要报，几个类别登记的是零',
      body: '今年的统战对象摸底表要报，{place}几个类别填的都是零：新的社会阶层人士、留学归国人员、港澳台侨眷属。部长说「零」最难解释，得说清是真没有还是没摸。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分渠道核实各类别真实底数：借助行业协会、市场监管和社区网格重新摸排，按类别建名单，确实为零的写明摸排方式；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中摸排重点行业后分批补充：先把几个重点行业摸一遍，其余注明待摸；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告零值类别核查范围：列明未覆盖渠道及已核实类别，交主管明确补摸和统计口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意估计人数掩盖摸底空白：随意估几个数字填上，反正没人核" }
      ]
    },
    {
      id: 'united.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '宗教活动场所消防检查，负责人说没钱改线路',
      body: '{place}一处宗教活动场所做安全检查，电线私拉、灭火器过期，屋顶还有彩钢棚。场所负责人说信众捐的钱只够日常开销，整改要{days}，还得自己出钱。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法整改消防隐患并协调帮扶：下达整改通知并明确时限，协调街道和消防给技术指导，确有困难的申请一点补助，重大隐患先停用；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟处置灭火器和危险线路：先换灭火器、断电线路，其余限期改；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交消防隐患及资金困难报告：依法落实临时防范，报宗教事务、消防及属地审查整改指导与合法援助；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚填安全检查全合格：检查表上全部打勾，别惹麻烦" }
      ]
    },
    {
      id: 'united.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新的社会阶层人士联谊会要挂牌，经费还没着落',
      body: '上级要求年内成立新的社会阶层人士联谊会，挂牌、办公场所、活动经费都要落实。预算里没有这一项，先期要{money}，财政让从部门经费里挤。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟利用现有阵地筹建并申请经费：依法履行成立程序，借用可用场所，按项目申报经费和年度活动安排；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟压缩启动成本开展基本联谊：在批准部门预算内共用场地、简化挂牌，保留实际服务活动，其余设施分步配置；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交成立与经费方案审议：明确合法成立条件、费用渠道和活动计划，获审定后实施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "空挂牌冒充联谊会成立运行：把牌子挂上就算成立，活动以后再说" }
      ]
    },
    {
      id: 'united.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统战数据报表要报，几个口径跟去年对不上',
      body: '年度统战数据报表要报，{place}的非公职知识分子、非公经济人士两项和去年差了不少。经办说是口径改了，也有人说去年报高了。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟重算新口径并解释年度差额：按新口径重算并说明调整依据，与去年数据做对照说明，避免出现无解释的跳变；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按新口径报送并分阶段补历史对照：先核实本期数字，历史差异列待复核清单，不作无依据同比；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交统计口径争议复核：将新旧定义和原始数据报主管审查，获统一意见后更正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照抄去年数字掩盖统计变化：把两项都填成去年同数，省得解释" }
      ]
    },

    /* ==================== superv 纪委监委 ==================== */
    {
      id: 'superv.C1.d', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度监督清单要定，选题还是那三个老领域',
      body: '今年的专项监督选题要报，{place}报上去的还是工程招投标、惠民资金、作风整治这三个。主要领导问：去年查出的问题整改到位了吗，今年还查这些？',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟回看旧领域整改并按新线索选题：先对去年三个领域做整改回头看，再结合信访和审计线索新增一个领域，写明选题依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留两个重点并新增一个领域：保留两个、换一个，附选题理由；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交年度监督选题审议：附既有整改成效、信访审计依据及资源安排，获审定后开展；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "换标题冒充更新监督选题：随便换个标题，内容不变" }
      ]
    },
    {
      id: 'superv.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '被举报人托人来找你，说「就是一顿饭的事」',
      body: '一件反映违规接受宴请的线索刚分到你手上，第二天就有人约你吃饭，说是被反映人的老同学，席间提到「都是误会，能不能先谈谈」。{days}内要提处置意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝说情并报告接触开展初核：当场拒绝并如实报告，把接触情况记入案卷，按程序开展初核、谈话核实；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟回避关系干扰移交独立初核：如实报告接触，由主管决定更换承办人员，保持核查期限和证据完整；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告宴请邀请及线索干扰：登记对方关系和谈话内容，报室主任审查回避和后续核查安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下会见说情人商谈压案：答应先见一面，听听对方怎么说" }
      ]
    },
    {
      id: 'superv.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '谈话室要改造，监控存储只能存七天',
      body: '上级检查指出谈话室监控存储不足、没有同步录音备份，整改要{money}。谈话室只有两间，改造期间谈话排不开，手上有几件正到期限。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟统筹存储备份改造与安全排期：按合法预算采购安排补齐设备，轮换合规谈话室保障办案，不拆分采购规避门槛；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟轮流改造谈话室并先补存储：先换存储，谈话室轮流改；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交监控整改与排期方案审议：列明保存要求、费用和案件时限，请主管审定，未达要求的场所暂停相应使用；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改监控设置伪装符合保存要求：把监控时间改短一点，看着符合要求" }
      ]
    },
    {
      id: 'superv.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '线索办结率要报，有几件挂着「正在办理」快一年',
      body: '上级通报线索办结率，我们排在中游。台账里有几件挂了一年的还在「正在办理」，实际是证据不足又不好了结。通报要求说明超期原因。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐件核实卡点依法分类处置：逐件说明卡点，该了结的按程序了结、该转办的转办，超期的写明责任和下一步；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟办理证据齐全可了结件：把能了结的先了结，剩下的写原因；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交久办未结线索专项审核：如实列证据不足和超期原因，报主管审定补查、转办或了结，不虚填状态；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚记超期线索已办结：把超期的几件标成「已办结·予以了结」" }
      ]
    }
  ];

  MORE5.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE5);
})(window.ST);
