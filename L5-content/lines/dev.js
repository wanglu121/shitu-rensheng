/* ============================================================================
 * L5-content/lines/dev.js —— 条线「发展改革」（发改口）
 * ----------------------------------------------------------------------------
 * 19 格外务 × 1 张 + 8 张内务 + M2-6 补厚 21 张 = 48 张。
 * 这一线的味道是「入库、进盘子、批不批、钱从哪来」：
 *   规划立项、可研批复、中央预算内投资、专项债、重点项目调度、
 *   概算调整、能耗指标、价格与听证、以工代赈、营商环境。
 * 口头禅：「先看能不能进盘子」「钱出在哪个科目」。
 * 口径：模板不写结算数值，只写谁、卡在哪、三个选项分别是什么档。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'dev',
    name: '发展改革',
    tier: '核心',
    depts: ['县发展改革委员会', '市发展改革委员会', '省发展改革委员会'],
    clusters: ['tech', 'commerce_soe', 'urban', 'transport', 'agri_water', 'statistics', 'supply'],
    note: '发改口：规划、立项、投资计划、项目审批、专项债与中央预算内投资、能耗指标、价格监测；本线只做前期与调度，不主办具体施工与执法'
  });

  ST.content.addTemplates([

    /* ======================= C 科员／经办：手上过的活 ======================= */

    /* --- C1 动议酝酿 --- */
    {
      id: 'dev.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '申报{subject}试点，{days}内要摸底',
      body: '市里下来一个函，问县里愿不愿意申报{subject}试点，{days}内报个数。主任把函转给你：能不能干、干得起来干不起来，得有个说法。你打电话问了一圈，有两家企业说去年也报过，到现在没下文。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实试点基础与旧申报卡点：把报过的企业叫来问清去年卡在哪，连同摸底数写成半页纸报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟申报条件明确的意愿企业：按函口径逐家确认基础，未明企业列待核，接受摸底规模较小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交试点可行性请示：附企业去年的未获答复情况，请负责人确定是否申报及需协调事项；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造有基础的摸底结论：未核实际条件就报有意愿有能力，给上级制造虚假储备" }
      ]
    },

    /* --- C4 审批执行 --- */
    {
      id: 'dev.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的开工报审，少了三样材料',
      body: '{dept}送来{project}的开工报审，缺用地预审、施工图审查、资金落实证明。经办人说先开工后补——季度集中开工仪式定在{place}，市里要来拍镜头，{days}内必须有个结果。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟列清开工要件并报合法路径：把缺的三样列成清单当面交待，同时把「能不能先开工、风险在哪」书面报给分管领导；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟退出本轮开工仪式：集中补齐用地、施工图和资金条件，合法审批完成再开工，接受宣传节点延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓报审待必需要件齐备：书面告知三项缺件并报分管，未审定前不许可开工；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "跳过要件点击通过开工：为仪式镜头跳过法定审查，让项目先建后补" }
      ]
    },

    /* --- C5 要素与资金配置 --- */
    {
      id: 'dev.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的概算调增，报告压在你手里',
      body: '施工方报来{project}概算调增{amount}，理由是砂石料涨价。按规定超过比例要报原审批部门，但{dept}说工期等不起，让你先把材料「过一下」。你只是核数字的那个人。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟复核调增并报原审批部门：调增依据逐项复核，缺现场签证的退回，按程序报原审批部门；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟拆分核实与争议金额：已证实涨价项先形成意见，缺签证项单列待核，接受调增分次审查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交概算权限请示：附金额与比例，申请原审批部门审查，核数人员不自行定增资；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "越权拍板调增开工：科员自行批准新投资，让施工方按未经审定概算继续建设" }
      ]
    },

    /* --- C7 结果回写 --- */
    {
      id: 'dev.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的月报和现场对不上',
      body: '重点项目月报里{project}填的是「主体完工」，你上周去现场，二层还在支模板。打电话问，{dept}说「按形象进度估的，往年也这么填」。这个月市里要拿这张表排名。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按现场实绩纠正月报：按现场实拍把进度改回来，同时把「估进度」这个填报口径写成一条建议报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列完成量与预计计划：当前实际进度按照片报，后续计划单列预测，接受排名按真实完成量下降；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核进度口径：附现场与自报差异，请负责人审定修正后填表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "加抹完成数字抬排名：明知二层仍支模却继续虚报主体完工" }
      ]
    },

    /* ======================= D 分管副职：把口径与火候 ======================= */

    /* --- D1 动议酝酿 --- */
    {
      id: 'dev.D1.a', affair: 'deliberative', phase: 1, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '「{subject}得搞一搞」，怎么搞没人说',
      body: '会上分管领导提了一句「{subject}得搞一搞」，没说怎么搞。科室拟了个方向，让你定调子。旁边财政的人在算钱，说今年盘子已经满了，能进也就是个「前期」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "比较可行路径与资金来源：让科室做两页纸的比较：进盘子怎么进、不进怎么保，把资金来源一并带上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展预算允许的前期论证：先定必要可研任务，不承诺项目进入建设盘子，接受正式落地延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交方向性议题会审：列明资金已满与可选路径，待班子确定是否立项" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "承诺无资金保障的项目落地：向领导保证落地却不测算资源，把兑现责任留给科室" }
      ]
    },

    /* --- D2 前置把关 --- */
    {
      id: 'dev.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的可研，卡在用地这一条',
      body: '开发区报来{project}可研，总投资{amount}。翻到用地预审那页，只有一张管委会的说明，没有自然资源部门的正式意见。开发区主任打来电话，说这块地「上面已经默许了」，让你先批。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核齐用地预审再批可研：退回，把用地预审写成批复的前置条件，意见抄送自然资源部门" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开前期论证与正式批复：先组织合法技术论证和材料辅导，正式可研待用地条件齐，接受多阶段处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓可研批复待法定意见：将管委说明转自然资源核实，未经正式意见不作许可结论" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "凭默许说法放行可研：没有正式用地审查仍批项目，违规推动实施" }
      ]
    },

    /* --- D4 审批执行 --- */
    {
      id: 'dev.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的施工许可卡了三个月',
      body: '一个保障房项目，施工许可在你这道卡了三个月。立项批的总投资和现在报的差了{amount}，住建说是我们批少了，我们说他们改图没报。工地上的塔吊都生锈了，{dept}天天来问。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联合核清变更并依法复工：核对投资、原批复和改图，按权限办合法变更，施工许可要件齐备后复工" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "推进原批复允许的独立部分：依法分项审查，争议工程等待概算调整，接受整体复工较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三方变更争议审核：附原批准与新图金额，待有权部门确定责任和合法调整再办许可" },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: -1 }, decide: 'improper', text: "故意压住许可甩给企业：不组织职责内核查，只让各方自行协调到一致" }
      ]
    },

    /* --- D5 要素与资金配置 --- */
    {
      id: 'dev.D5.a', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '中央预算内投资的{amount}，给谁',
      body: '一批中央预算内投资下来，{amount}，方向是{subject}。报上来的项目有七个，盘子只装得下四个。其中一个项目单位{org}的老板上周请你吃过饭，席间说「该打点的都懂」。名单明天上会。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' }, org: { kind: 'org' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依评审排序并记录利益干预：按评审得分排序，评分表和排序理由一并上会，打招呼的事记在会议记录里" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "在合法评分内优先完整项目：证据齐全且符合条件的按规则入选，边缘项目留储备，不私自合并改资金用途" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评审与招呼线索审查：附原评分和接触记录，待班子依法审定名单，涉及利益事项依规回避" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "挪前关系户项目：为饭局承诺改排序，挤掉得分更高的合规项目" }
      ]
    },

    /* --- D6 监督问责 --- */
    {
      id: 'dev.D6.a', affair: 'executive', phase: 6, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}审计查出的问题，总得有人认',
      body: '审计报告下来，{project}有{amount}的支出没有合同支撑，还有一笔付给了关联公司。项目单位说是「当时抢工期」。审计要求{days}内整改到位并追究责任。分管的人是你。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实违规支出并追缴移送：逐笔核清，该追回的追回，该移交的移交，整改报告里把制度漏洞一并写上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开追缴与责任查处：先依法追回已核实违规款，人员责任继续取证审查，接受处分结论较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交审计整改方案复核：如实列合同缺失与关联付款，待有权部门审定追责范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让已调经办独背责任：隐去现任审核与关联交易问题，将全部支出推给离任人员" }
      ]
    },

    /* ======================= E 常务副职：调度、推进、兜底 ======================= */

    /* --- E2 前置把关 --- */
    {
      id: 'dev.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '能耗指标只剩一点，{org}在等一句话',
      body: '今年新上的{org}要用电，能耗指标盘子里只剩一点点。工信说这家是纳税大户不能停，统计说去年的基数还没核完、报上去对不上。两边都要你出面协调，企业天天来问。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核准能耗基数并依法排序：把两家叫来对一次账，先把基数核准，再按「保重点、压一般」排个序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按真实剩余额度分期安排：在合法指标内给符合条件项目安排部分产能，其余待核追加，接受企业开工规模缩小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交能耗口径争议会商：附用电需求与统计差异，待主管部门核定后分配，不超盘签批" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按催促先后乱批指标：无视能耗总量与项目条件，谁催得急就签给谁" }
      ]
    },

    /* --- E3 决策拍板 --- */
    {
      id: 'dev.E3.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的选址，两个方案摆在桌上',
      body: '{project}的选址有两个方案：靠城区这块拆迁贵但配套好，靠园区那块便宜但通勤远。住建倾向第一个，财政倾向第二个，因为第一个多出{amount}征拆。会上要定一个方案。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按全周期成本依法定选址：让两家各出一页成本对比，把全生命周期算进去，当场定方案并明确谁负责" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择园区并配套通勤：依法评审后采用低征拆成本地块，增加交通服务费用，接受通勤距离较远" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交选址两案上会：提供成本与通勤测算，由有权会议决定，不自行定地块" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "绕开会议私定城区方案：未履行决策程序就指令发改出正式选址" }
      ]
    },

    /* --- E5 要素与资金配置 --- */
    {
      id: 'dev.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的专项债，钱到了花不出去',
      body: '上个月{amount}的冷链物流专项债到账，两个月支出进度还没到一成。{dept}说征地没谈下来，施工队进不了场。省里按月通报支出进度，慢的下次要扣额度，明年这个县就别想再报了。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调征地与资金节点按实推进：把项目单位、财政、自然资源叫到一起，排一张「哪天解决什么」的表，一周一调度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实施条件齐备标段：依法将资金用于可施工部分，未落实征地的暂缓，接受整体支出进度不均" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调整专项债使用进度：如实提交征地卡点与资金余额，请上级审定期限和调整方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拍假开工照虚报支出：让未动工标段摆机器做镜头，制造项目正常推进假象" }
      ]
    },

    /* --- E7 结果回写 --- */
    {
      id: 'dev.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '以工代赈的{project}，验收组明天到',
      body: '{project}是易地搬迁后续扶持项目，{amount}，用工主要用搬迁群众。台账上写着发了{amount}的劳务报酬，现场能拿出签领字的只有一半。施工方说「有的人不识字，代签的」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实真实领款并据实验收：连夜把签领补实，能联系上的当面核，核不实的从台账里剔掉，验收时主动说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开确认与待核劳务款：有支付与本人证明的据实确认，代签未核部分留待后补，以分批验收换取可信台账" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请延期核验劳务报酬：提交代签名单与现存凭证，待验收负责人审定补核安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "找人倒签劳务单：让{org}伪造领款签字和日期，掩盖未发或无法证明的报酬" }
      ]
    },

    /* ======================= M 行政正职：定方向、上会、担责 ======================= */

    /* --- M3 决策拍板 --- */
    {
      id: 'dev.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}上不上，常委会等政府一句话',
      body: '一个{amount}的{project}谈了三轮，投资方{org}要求政府出配套、给土地，还要承诺回购。财政说兜不住，发改说这是这些年最大的一笔产业投资，错过了就没了。明天常委会，政府要拿明确意见。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确合法谈判边界与财政风险：让发改、财政、司法各出书面意见，把回购条款的法律风险摆明，定「谈可以，承诺不行」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小合作到可承受配套：删除违规回购与兜底承诺，仅对合法预算内配套继续谈，接受投资规模可能下降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓政府承诺上会：将财政、发改与司法意见提交有权会议研究，未获审定不签约" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "违规承诺政府回购：明知财政兜不住仍签框架固定土地和兜底条件，抢先让项目落地" }
      ]
    },

    /* --- M5 要素与资金配置 --- */
    {
      id: 'dev.M5.a', affair: 'deliberative', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{amount}的盘子怎么切，名单在你手上',
      body: '{place}的城市更新专项{amount}，报上来的项目排了长队。{cadre}上周专门来了一趟，说某条街的改造「是老书记盯着的」，让你照顾一下。评审排序表上，那条街排在第九。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按评审排序公开定分配：把排序和评审意见原样上会，谁来打招呼记在会议记录里" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批保障前列成熟项目：前四按条件安排，其余留备选，不为平均分散资金，接受部分街区延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交原排序集体审议：附评审依据和招呼记录，待会议定名单，不提前承诺" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "将关系街区提名次：把领导关注编成优先理由，挤掉评审更高项目" }
      ]
    },

    /* --- M6 监督问责 --- */
    {
      id: 'dev.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省里督办的{project}，要问责到人',
      body: '{project}批下来两年没开工，{amount}的资金一直趴在账上。省发改委督办要求{days}内报处理结果，包括「是否追究相关责任人」。当年是上一任定的，签字的几个人两个调走了、一个快退了。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "复盘决策并定项目依法处置：把决策过程调出来逐环复盘，该谁的写谁，同时报一个项目处置方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开资金处置与责任调查：先按规定调整或收回闲置资金，人员责任移交查明，接受处分结论较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两年停工事实复核：附原签批与资金余额，待有权机关认定责任再报结果" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "模糊论证失误免追责：把可查责任一概写成前期不足，保护调走和将退人员" }
      ]
    },

    /* ======================= P 委员会中央主席：定盘子、管方向 ======================= */

    /* --- P2 前置把关 --- */
    {
      id: 'dev.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '常委会前，{cadre}送来一份补充说明',
      body: '明天常委会要过{project}的立项。今天下午{cadre}拿着一份「补充说明」来找你，说这个项目的投资方是他老同学的，希望「会上多支持」。材料里夹着一张没走完评审的程序说明。',
      slots: { cadre: { kind: 'cadre' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐评审后依法议立项：把材料退回，要求补齐评审再上会，会上先议程序再议项目" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改作非决策项目听取：会上只听介绍不表决，完整评审另次上会，接受正式立项延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓缺程序项目上会：登记补充说明与请托，将项目退回补评审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "会上带倾向促追认：凭老同学关系预定同意，再让下属补评审" }
      ]
    },

    /* --- P3 决策拍板 --- */
    {
      id: 'dev.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的盘子，常委会上要不要动',
      body: '政府报上来的{project}方案，总投资{amount}，分三年实施。一种意见说先干一期看效果，一种说一次成型免反复。政府主要负责同志倾向一次成型。你是主持人，散会前得有个说法。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一次规划分期实施并留痕：让两种意见各写清「三年后是什么样」，定「一次规划、分期实施」，并把决策记进纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "一次核定规划分段审开工：首期依法推进，二期必须另审条件，以后续决策成本换取风险分段" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交投资与时序两案会审：提供真实资金条件，待有权会议决定，不直接发批复" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "会后指令按拍板数出批复：跳过必要审批和分期条件，直接定总投资开干" }
      ]
    },

    /* --- P6 监督问责 --- */
    {
      id: 'dev.P6.a', affair: 'executive', phase: 6, roles: ['P'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统计数据被省里点名，板子打谁',
      body: '省统计核查发现，{place}去年{subject}的增速和用电、税收对不上，差得离谱。市里要求「严肃处理」。分管副县长说数据是统计局报的，统计局说数是县里定的。常委会上要有个态度。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联合核统计事实并依法查责：让纪委和统计组成联合核查组，先把数核准再谈责任，全程留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开更正数据与责任移交：统计部门依法核数，纪检按权限查责任，接受处理结果分期形成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交统计异常正式核查：附用电税收与增速差异，等待有权核查组认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改数字造口径说明：不查谁定虚数，重报一版掩盖统计造假" }
      ]
    },

    /* ======================= 内务（scope: internal）=======================
     * 部门自己的事：文稿、盖章、报销、总结、分工、接待、值班。
     * size 一律 0.5，结算时不产生政绩。id 接在各格 .a 之后用 .b。
     * ================================================================== */

    {
      id: 'dev.C1.b', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '落实意见的三份初稿，口径各不相同',
      body: '上级文件下来，要求{days}内出本级落实意见。你把{dept}和两个兄弟单位的初稿收上来：同一条要求，一家写「原则上」，一家写「必须」，还有一家干脆没提。谁也不敢改谁的字。',
      slots: { days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核三稿分歧并统一合法口径：把三份稿并排摊开，逐条标出分歧，约三家一起过一遍再落笔；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟直接采用上级明确规则：有明确规定的统一文本，未明部分单列会商，接受本级细则较少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交分歧条款审定：附三方意见与原文件，请负责人确定适用口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拼接矛盾条款避免得罪人：不核必须与原则的冲突，把责任丢给执行单位" }
      ]
    },
    {
      id: 'dev.C4.b', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一份要盖章的函，跑了两天没出去',
      body: '一份给{dept}的商洽函，要盖委里的章。办公室说「领导没签」，领导说「办公室没送」，你在中间来回跑了三趟。对方催得紧，说{days}内不到就按我们的意见办了。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核签批流转并完成合法用印：把签批单追到具体环节，找领导当面签，送章时把回执一并带回；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重走签批附紧急说明：重新留完整记录，通知对方预计送达时间，接受办理略晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报签批环节争议：附办公室与领导退件记录，待负责人明确流转后办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意搁函等领导想起：不催不报时限风险，让对方承担延误" }
      ]
    },
    {
      id: 'dev.C5.b', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '调研经费报不下来，科里已经垫了',
      body: '上个月出差调研，{amount}的费用是科里两个人先垫的。财务说预算科目里没有这一项，要么走「其他支出」，要么等下一年。垫钱的人已经开始问了。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核合法预算科目后报销：与财务查真实调研用途和凭证，符合预算范围的据实归集，需调剂的依法申请；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批支付已获预算支持费用：有合法指标部分先报，其他申请调剂，接受垫款分次偿付；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交调研费科目审核：附{amount}支出与原凭证，待财务审定调整后入账；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "扣垫款不给合法处理路径：不查预算也不申请调整，用常年如此拖欠人员费用" }
      ]
    },
    {
      id: 'dev.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终总结要把没干成的事写成「推进中」',
      body: '写年度工作总结，主任交代：没完成的别说没完成，写「正在推进」。你手里三件事确实停了：一个规划没批、一个项目没开工、一个{dept}报上来的试点没落地。上级要拿这份总结去评优。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实报告停滞卡点与后续安排：把三件事的真实卡点单列一节，附下一步打算，先给主任看；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用状态分栏总结：分别列已完成、审批中与未开工，不合并美化，接受总结成绩篇幅减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交真实进度请主任审定：附三件停滞依据，待负责人确定合法报送表述；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚推进度争评优：把未批未建项目写成正在实施，伪造工作成绩" }
      ]
    },
    {
      id: 'dev.D1.b', affair: 'deliberative', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个科室抢{subject}，谁都不接另一半',
      body: '机构改革后，{subject}的审批和监管分在两个科室。审批的说我只管批，监管的说没批过我不管。企业来办事，两边互相推。主任让你把这条界划清楚。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按法定流程明确审批监管交接：把两个科室叫来把流程画一遍，界线上会定，定完写进职责清单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行一科牵头联合办理：在三定权限内设内部联络岗，半年评估，接受牵头科协调工作增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认改革职责边界：附流程断点与两科依据，待编办或机关审定后分工" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任科室继续推企业：不做既有权限内协调，要求企业自行找能接件者" }
      ]
    },
    {
      id: 'dev.D2.b', affair: 'clerical', phase: 2, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '要报市里的材料，数字前后对不上',
      body: '科室报上来的材料，第三页写「增长较快」，附表里是负增长。你问，经办人说前面那句是去年的稿子带过来的。明天上午就要报市里，{dept}那边还在等这边的口径。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按来源核正文附表并纠错：让人连夜把正文和附表逐句对一遍，所有数字标明出处" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "删去无依据结论保留实数：用真实附表说明负增长，其他描述后续核验，接受材料评价较简" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交数据疑点复核：请{dept}确认原始数据与出处，核实前暂缓正式上报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "明知负增长仍报增长快：为赶时限上报矛盾材料，把纠错推给以后" }
      ]
    },
    {
      id: 'dev.D4.b', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '值班表排到第三版，群里还在吵',
      body: '节假日值班表排了三版：第一版{person}要回老家，第二版有人孩子考试，第三版两个人干脆没回话。上级要求值班双人在岗、电话随时通。明天就放假了。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实困难与轮次重排值班：按「确有困难先提、剩下轮值」重排一次，把替补和带班领导一并定下来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保持现表允许实名换班：替班人确认后依法报备，保障双人在岗，以灵活安排换取管理跟踪成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交值班冲突请带班审定：列请假与替补情况，待审定后发正式表" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把本人改为假电话值班：规避双人在岗要求，别人坐班自己不来" }
      ]
    },
    {
      id: 'dev.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级来调研，接待标准又抬了一档',
      body: '{dept}来调研，办公室拟的方案里中午安排在定点饭店，标准比规定高一档，还多加了两个陪同。理由是「人家上次也是这么接待的」，钱从办公经费出。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按规定压接待标准与陪同：按标准压回去，陪同按对口原则减到最少，把规定附在方案后面" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用机关简餐与单点交流：在标准内接待，减少外出行程，接受调研体验较朴素" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回接待方案审核：附超标费用与陪同人数，请办公室依规重报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "加菜超标讨好上级：明知标准不足以支持仍多花公款，伪装成会议开支" }
      ]
    },

    /* ====================================================================
     * M2-6 变体补厚：D6 补 1 张；E2/E3/E5/E7、M3/M5/M6、P2/P3/P6 各补 2 张。
     * 这一批全是外务，主题避开已有稿：项目稽察、可研评审「原则通过」、
     * 储备粮轮换、EPC 与分开招标、储备肉投放、中央预算内分解、
     * 用地指标分配、营商环境评价整改、项目后评价、招商条件、片区开发模式、
     * 国债资金分配、应急物资扩储、投资额重复报送、围标举报、隐性债务回购、
     * 规划纲要列不列、汛期水毁与预备费、开发区合分、招商官司、晒太阳项目。
     * ==================================================================== */

    /* --- D6 监督问责 --- */
    {
      id: 'dev.D6.d', affair: 'clerical', phase: 6, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '稽察组翻出{project}的变更，签批日期在开工之后',
      body: '省里项目稽察组翻出{project}的{amount}变更，签批日期比实际开工晚了两个月——先干后批。{dept}解释说「当时抢工期，事后补的手续」。反馈意见要求{days}内书面说明并明确责任人。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实认定先干后批并查责任：把变更台账和签批流水调出来逐笔核，按「先干后批」写清，责任人照实报，变更管理办法一并改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开依法重审变更与查责：合法可调整事项按原权限重审，倒置责任移交调查，接受处理结论分批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交稽察证据正式复核：附签批流水与施工时间，待有权部门认责后报整改" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒改签批日期：让{dept}重造两个月前批准记录，掩盖未批施工" }
      ]
    },

    /* --- E2 前置把关 --- */
    {
      id: 'dev.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的评审意见写着「原则通过，建议补充」',
      body: '评审会开了三个小时，专家组长落笔是「原则通过，建议补充」，可用地预审和环评公示都还没走完。{dept}拿着这份意见来要批复，说「后面的手续边批边办」，申报窗口{days}内就关。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核齐法定前置条件再批复：按专家意见逐条建台账，把用地预审、环评公示列为批复前置，向申报部门书面说明推迟理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织合法前期准备保申报：已可开展的技术工作继续，正式批复等待法定要件，不用占位替代审批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请延后申报或保留窗口：附用地与环评进度，待申报部门依法确定补报安排" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "跳前置批复开工：仅凭原则通过即允许施工，法定要件以后补" }
      ]
    },
    {
      id: 'dev.E2.c', affair: 'deliberative', phase: 2, roles: ['E'], size: 1.0, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '储备粮轮换计划{days}内要报，仓容和价差都卡着',
      body: '上级要求{days}内报今年的储备粮轮换计划。粮库说仓容只够轮一半，购销企业说轮换价差{amount}没人认账，财政说没这项预算。三个单位都在等你一句话。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核仓容价差并制定合法轮换：把粮库、购销企业、财政叫来核仓容和价差，出「先轮多少、缺口怎么补」的方案上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期轮换现有仓容：依法落实本年可做部分，剩余申请追加资金与协议仓储，接受总量分批完成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交轮换缺口会审：附仓容与{amount}价差，待财政及主管部门审定后下计划" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "报满轮换不落实条件：不管仓容资金能否兑现，让粮库自行造满台账" }
      ]
    },

    /* --- E3 决策拍板 --- */
    {
      id: 'dev.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'transport',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}用EPC还是分开招标，两边都有理',
      body: '{project}总投资{amount}，工期压得紧。城投主张EPC总承包，说能省两个月；{dept}说EPC把设计和施工捆在一起，概算没法控，还容易围标。明天上会定建设模式。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "评估风险后依法选择建设模式：让两家各写一页风险清单和控制措施，定EPC但把概算上限、设计变更权限写进合同" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用设计施工分开招标：提高概算和图纸控制，接受工期延长两个月" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审核建设模式：附EPC与传统方案风险，待有权机构审定后招标" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "放任城投自定EPC条款：不核设计变更与围标风险就按其文本招标，违规抢进度" }
      ]
    },
    {
      id: 'dev.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '猪肉一天一个价，投不投储备肉等你拍板',
      body: '{place}的猪肉零售价一周涨了两成，监测点报上来说冷库还有{amount}的储备肉。商务主张投放，养殖户说一投就砸价、明年没人养，媒体已经在问。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "小批定点投放并滚动评估：先定点投放一小批，把生猪存栏和调运数据摆出来，一周一评估，报市里备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓投放加密监测：按预案允许观察窗口核存栏和调运，接受零售价短期偏高" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交储备投放会审：附监测涨幅与可用储备，待有权部门审定数量和价格" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倾倒全部储备压舆情：不核预案与供需，为压舆情一次放完损害后续保障" }
      ]
    },

    /* --- E5 要素与资金配置 --- */
    {
      id: 'dev.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '中央预算内{amount}，{days}内要分解到项目',
      body: '中央预算内投资{amount}下来了，要求{days}内分解到具体项目并报省里备案。储备库里的项目一半要件不齐，{dept}说先把钱分下去、要件后补，不然额度收回。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核齐要件分解并申请保留额度：要件齐的先分解，不齐的列清单限期补齐，同时向省里说明申请保留额度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排合规储备额度待拨付：仅在规则允许时保留项目储备顺序，未齐项目不拨不建，接受资金使用延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定不成熟项目处置：提交缺项与补办时限，待省里决定保留或收回" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "把额度分给缺件项目先实施：明知条件不符仍全分解并推动拨款开建" }
      ]
    },
    {
      id: 'dev.E5.c', affair: 'executive', phase: 5, roles: ['E'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '用地指标只剩一点，两个园区都在等',
      body: '今年新增建设用地指标只剩一点，{org}的二期和另一个园区的标准厂房都要地。{org}的负责人上周来汇报，走的时候留下一个信封，说「指标的事多费心」。分配方案下周上会。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按土地规则测算排序并拒收利益：按投资强度、亩均税收排序，指标跟着项目走，信封原样退回并报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期保障两园区最低需求：在合法指标与审批权限内按成熟段分配，接受各园区规模缩小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交土地分配方案会审：附投资强度与亩均效益，利益接触依规报告，待审定后安排" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "收信封偏给关系园区：用重点项目理由遮掩利益交换，挤占另一园区指标" }
      ]
    },

    /* --- E7 结果回写 --- */
    {
      id: 'dev.E7.b', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '营商环境评价掉了六位，整改清单要认领',
      body: '省里营商环境评价结果出来，{place}比去年掉了六位，{dept}牵头的「办理建筑许可」排在后面。要求{days}内报整改清单，每条都得有责任单位和时限。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按许可节点核差距并定责任：按指标逐项找差距，把「哪一环多花了几天」写清，牵头单位照实认领" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中整改可立即优化环节：先合并合法材料和流转步骤，长周期改革另定期限，接受排名改善渐进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评价争议复核申请：附真实办理天数与整改清单，等待评价机构依法核定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借客观因素私下改评价：不解决已查实拖慢环节，只找机构把分数做高" }
      ]
    },
    {
      id: 'dev.E7.c', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'transport',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的后评价：效益没达到立项时说的',
      body: '{project}通车两年，后评价报告写得很直白：车流只有立项预测的六成，{amount}的投资回收期拉长了一倍。省里要求报送处理意见，包括「是否追究前期论证责任」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核预测偏差并改运营论证：把预测模型和实际数据摆在一起，写清偏差原因，提运营补短板措施，论证环节的问题照实写" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开运营补救与论证追责：先改善已建项目服务，旧模型责任另查，接受追责结果较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交后评价证据审查：附原模型与车流实数，待有权机关认定偏差责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "重算原预测缩小差距：改历史模型假装立项时未高估，掩盖论证问题" }
      ]
    },

    /* --- M3 决策拍板 --- */
    {
      id: 'dev.M3.b', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{org}要落地，条件开到了电价和土地',
      body: '{org}的{amount}项目谈到最后一轮，对方要三件事：土地按成本价、电价给优惠、政府配套建宿舍。{dept}算过账，前两项一年少收不少，第三项要新增支出。明天政府常务会要定。',
      slots: { org: { kind: 'org' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核财政成本并限定合法招商条件：把三项条件逐条折算成财政账，依法能给的一次性给足，不能给的当场回绝，条件写进投资协议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "减配套改企业自建：土地和电价依现有政策，宿舍企业承担政府依法协助，接受招商吸引力降低" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓协议提交合法性审核：附三项成本与财政司法意见，待会审后再谈" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "违规承诺地电宿舍优惠：明知超政策超预算仍全答应，抢先签约落地" }
      ]
    },
    {
      id: 'dev.M3.c', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{place}的片区开发，要不要用「投资人+EPC」',
      body: '{place}片区开发要投{amount}，财政拿不出资本金。平台公司提了个方案：找投资人带资建设，政府分期回购。司法和审计都提醒过，这种模式容易变成隐性债务。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拒绝违规回购改合法融资：让财政、审计、司法各出书面意见，能走专项债就走专项债，回购条款一律不签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用无兜底的运营合作：依法按真实服务绩效付费，不保证投资收益，接受投资方可能退出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交债务风险审核：将投资人带资和回购条款报财政司法审查，未审定不签" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "把回购债务藏到平台：签政府兜底协议却挂平台账，违规促项目开工" }
      ]
    },

    /* --- M5 要素与资金配置 --- */
    {
      id: 'dev.M5.b', affair: 'deliberative', phase: 5, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{amount}的国债资金，五个领域都在争',
      body: '超长期国债资金{amount}下来，水利、交通、管网、学校、医院五家都报了项目。{cadre}打过电话，说水利那批「是省里点名要保的」。政府常务会要定分配方案。',
      slots: { amount: { kind: 'money' }, cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按投向成熟度公开排序：按项目成熟度和资金投向要求排序，评分表和排序理由一并上会，打招呼的事记进纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保障最成熟领域项目：在国债规定内优先可实施项目，其余留储备，接受领域分布不均" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交五领域分配会审：附评分依据和招呼记录，待班子审定再拨" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "凭招呼抬水利排序：把未获正式政策支持说成上级重点，徇情分配资金" }
      ]
    },
    {
      id: 'dev.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '应急物资储备要扩，钱从哪出',
      body: '省里要求按标准补足应急物资储备，{place}的库房只够一半，扩储要{amount}。财政说今年没有余量，应急说汛期就在眼前。储备清单和采购方式都要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按缺口分期补实物与协议储备：先补最缺的三类物资，实物储备加协议储备，钱分两年列预算并报人大" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "扩大协议储备降低库房需求：先补关键实物，其他落实合格供应商调拨协议，接受应急调用需履约协调" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定扩储预算：附标准差距与{amount}成本，待财政批准后采购" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄清单虚报足额库存：库里没有也写已储备，掩盖汛前保障缺口" }
      ]
    },

    /* --- M6 监督问责 --- */
    {
      id: 'dev.M6.b', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '固定资产投资被查出「一个项目报了两遍」',
      body: '省统计核查发现，{place}报的固定资产投资里有{amount}是同一个项目在两个乡镇各报了一遍。要求{days}内核实说明，是否追究责任由县里定。分管的人说「底下报数的不懂口径」。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按项目编码核减重复投资：逐项目比对编码和合同，重复的全剔掉，报送流程改成「一项目一编码」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开更正统计与查责：据实核减重复数据，责任依流程另查，接受人员处理稍晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交重复统计复核：附编码合同与两镇原报表，待统计部门核定后重报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "互调乡镇报表保总数：转移重复金额制造一致，隐瞒虚增投资" }
      ]
    },
    {
      id: 'dev.M6.c', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的招标被举报围标，纪委要材料',
      body: '有人实名举报{project}围标：三家投标单位的保证金从同一个账户转出，中标价{amount}只比概算低一点。纪委要政府提供招标全过程材料，并说明监管责任在哪一段。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "全量移交招标证据并自查监管：招标文件、评标记录、保证金流水全数移交，同步自查监管环节，该整改立刻整改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法暂停争议付款保留必要保全：协助调查，非争议合法义务另审处理，接受合同推进变慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按程序提供原始材料待认定：不自行预定围标结论，等待纪检和有权部门审查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "整理删减材料推责专家：让代理隐去保证金关联，把责任预先集中写给评标者" }
      ]
    },

    /* --- P2 前置把关 --- */
    {
      id: 'dev.P2.b', affair: 'executive', phase: 2, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '政府报来的{project}方案，夹了一条回购承诺',
      body: '明天常委会要过{project}，总投资{amount}。材料里有一条「政府按年化收益回购投资人股权」，财政没签意见，司法提示过这条可能构成隐性债务。政府主要负责同志说「先过会，细则再改」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "删除违法回购条款再审项目：会上先议这一条，把司法和财政意见摆出来，回购条款删掉再议项目" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留合法项目方案重报协议：原则上研究项目需要，明确不作兜底回购，接受投资条件重新谈" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓方案表决待财政司法意见：法定审查缺失时不上正式决策，完整后再议" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "授意按回购条件签约：明知隐债风险仍先定可以回购，违规推动项目" }
      ]
    },
    {
      id: 'dev.P2.c', affair: 'executive', phase: 2, roles: ['P'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '规划纲要把{project}写不写进去',
      body: '规划纲要草案正在征求意见，{dept}要求把{project}列为「重大工程」，可项目还没立项、投资来源也没落实。写进去等于给了一个长期承诺；不写，项目单位说「后面就排不上了」。',
      slots: { dept: { kind: 'dept' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实成熟度区分实施与储备：按「已立项、有资金来源」筛，够格的进重大工程清单，其余进项目储备库" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "列为谋划类保留研究方向：注明资金与立项未落实，不作实施承诺，接受规划亮点不等于近期工程" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交重大工程资格审核：附资金与立项缺口，待规划会审确定列入层级" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把未立项项目写成已承诺工程：不落实资金就报全部实施，误导长期资源安排" }
      ]
    },

    /* --- P3 决策拍板 --- */
    {
      id: 'dev.P3.b', affair: 'executive', phase: 3, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '汛期水毁修复，要不要动预备费',
      body: '一场暴雨冲了{place}三段河堤、两座桥，修复要{amount}。财政说预备费只够一半，其余要么追加预算，要么等明年。群众已经在问什么时候修，常委会上要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 0.5 }, decide: 'accomplish', text: "按险情与预算权限组织修复：先保堤防和桥，按轻重缓急排序，缺的钱预备费加向上争取，一并报人大" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中修最险堤桥：依法先用可动预备费，其余申请追加或上级支持，接受一般段修复延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交灾损预算调整审议：附险情鉴定和{amount}缺口，待有权机关批准资金方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "修显眼段做展示：不按危险程度排序，把不易看到的高风险点长期挂起" }
      ]
    },
    {
      id: 'dev.P3.c', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个开发区是合还是分，常委会要定调',
      body: '{place}的两个开发区，一个背着{amount}的债，一个年年考核靠前。机构改革方案提了三种：合并、分立、托管。两边都在活动，各自找了人说话，方案报上来时三种都有。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核债务产业布局后依法定改革：让编办、财政、审计出三份测算，按债务和产业布局定，定完一次到位不再反复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行合法托管过渡：按权限先共享服务和办公，正式机构合并待评估审批，接受两套班子暂留" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级编办审定方案：提交三案债务与人员测算，未经批复不调整机构" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "迁就请托拖延改革方案：不核债务与布局，只等各方关系谈妥" }
      ]
    },

    /* --- P6 监督问责 --- */
    {
      id: 'dev.P6.b', affair: 'service', phase: 6, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '招商承诺没兑现，企业把政府告了',
      body: '{org}三年前被招商进来，政府承诺的配套和奖补{amount}一直没到位，企业起诉到法院，材料还寄到了省里。当年签协议的领导已经调走，现在得有人出来说话。',
      slots: { org: { kind: 'org' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核协议并依法兑现应诉：调出协议原件逐条对照，能兑现的列时间表，不能兑现的依法应诉并说明，失信情况报信用平台" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商合法款项分期兑现：及时应诉，已查明应付义务按预算安排谈分期，接受企业回款较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交协议义务法制审核：附原件与拖欠事实，待有权部门确定合法兑现和诉讼口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝应诉拖企业：不核承诺合法性也不履行应有义务，等判决才理会" }
      ]
    },
    {
      id: 'dev.P6.c', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}晒了三年太阳，处置意见怎么定',
      body: '{project}批了{amount}，开工三个月就停了，投资方资金链断了。工地围了三年，周边群众反映强烈，省里把它列进了低效项目清单。处置有三个方向：续建、转让、收回。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核债权工程量并依法选处置：先把债权债务和已完工程量核清，三个方向各出测算，依法处置并按程序追责" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "公开招募接续投资人：核债务后优先依法转让，失败再审收回，接受处置时间较长" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交低效项目处置会审：比较续建转让收回成本，待有权会议审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意挂项目逃责任：不核资金链和占地问题，借等政策长期不处置" }
      ]
    }
  ].map(function (t) {
    if (t.id === 'dev.E2.b') {
      t.variants = {};
      ['D', 'E'].forEach(function (role) {
        var opts = t.opts.map(function (o) { return Object.assign({}, o); });
        if (role === 'D') opts[0].text = '核齐法定条件并按权限报审：逐项复核用地预审、环评公示和专家意见，法定要件齐备后报有权机关审定，不先批施工';
        t.variants[role + '@gov'] = { phase: 2, affair: t.affair, size: t.size,
          title: t.title, body: t.body, slots: t.slots, opts: opts };
      });
    }
    return t;
  }), 'dev');
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
