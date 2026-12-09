/* 仕途人生 · L5 内容 · 衍生事件扩充（derive 线第二批，用户 m13510）
 * ------------------------------------------------------------------
 * 第一批 derive.js 只有 19 张，合当前角色/阶段的更少，一局下来同一张派生
 * 卡能撞上七八回——用户的原话是「还都是同样的事情在重复」。
 * 这一批补的是**后果形态**的多样性（规格 :271 / :563）：舆情发酵、上级问责、
 * 群体性事件、媒体追问、督查暗访、复议诉讼、函询约谈、考核降档…
 * 全部 line='derive'、source='bureau'、decay=false，只由 generate.js 派生段取用。
 * ------------------------------------------------------------------ */
(function () {
  'use strict';
  var ST = window.ST;
  if (!ST || !ST.content) return;
  var C = ST.content;

  C.addTemplates([    /* ================= 经办位（C）：跑腿、写说明、被叫去核对 ================= */
    {
      id: 'drv2.C2.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '12345 一周内收到七件同一事的投诉',
      body: '同一件事一周被投诉七次，工单都转到了你这里，要求 {days}内逐件答复并回访，答复口径要一致。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟归并投诉并逐件闭环：核实同一事项的原因，形成一致答复并逐件回访留痕；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批处理工单：先解决可立即纠正的问题，其余逐件告知办理时限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请统一答复口径：汇总重复投诉和争议点，审定后逐件回复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸工单办理责任：明知属于本科室仍转给其他科室，谎称不属职责" }
      ]
    },
    {
      id: 'drv2.C3.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '当事人拿着材料来要一份书面答复',
      body: '那件事一直没给结论，当事人第三次来单位，要求出具书面答复，说不给就去申请复议。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟出具完整书面答复：核清事实，写明依据、处理时限和救济途径后报签；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟组织当面释疑并分项答复：先说明无争议部分，争议部分核实后书面回复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定答复意见：提交材料和争议清单，告知当事人审签进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "出具无落款白条：回避正式答复责任，要求当事人签收了事" }
      ]
    },
    {
      id: 'drv2.C4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级退回你报的情况说明',
      body: '报上去的情况说明被打回，批注写着「与台账不符、请重新核实」——那份台账当初是按旧口径做的。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟更正台账并重报说明：核实新旧口径差异，保留更正记录和原始依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留历史台账并另报对照表：说明口径差异，避免直接覆盖旧记录；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认统计口径：提交两套数据及差异，待口径明确后重报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推责给前任经办人：隐去本次核实责任，以历史遗留掩盖问题" }
      ]
    },
    {
      id: 'drv2.C5.b', noDerive: true, affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '纪检组来电话要你去谈一次',
      body: '纪检组的同志来电话，说就那件事「了解点情况」，让你 {days}内过去，不用带材料，自己来就行。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提交完整经办说明：按时间线整理可核实材料，主动说明自身经办责任；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提交已确认事实：如实回答确定的部分，记忆不清处核查后补充；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟申请核对材料后补充说明：按时到场接受问询，说明待核事项及补交时间；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "串联相关人统一假口径：提前商量隐瞒细节，阻碍了解真实情况" }
      ]
    },
    {
      id: 'drv2.C6.a', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '本地自媒体发了一篇带图的稿子',
      body: '一篇题为「一件事拖了半年」的稿子在本地球圈里转开，配图是单位门口，评论区点了你的科室。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报送事实通报并推进整改：核清拖延原因和办理进度，提请宣传口统一发布；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟联系当事人解决具体诉求：先把可办事项办结，对外仅发布已核实信息；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请启动舆情核查：整理稿件和事实疑点，等待宣传口审定回应；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "诋毁作者为造谣：未核实就在工作群攻击作者，引发截图外流" }
      ]
    },
    /* ================= 副职／分管位（D）：签字、协调、被问责 ================= */
    {
      id: 'drv2.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '十几位群众在接访大厅坐下来不走',
      body: '那件事没办成，十几位群众在接访大厅坐下不走，要求见分管领导。信访口把电话打到了你这里。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "到场组织解决诉求：听清争议，明确责任人、答复时限和跟进安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织代表协商转办：收下诉求，分送有权部门核实后逐项答复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "交由信访口登记报审：按接访程序汇总意见，提请主管领导研究" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强行清场压下诉求：要求保安赶走群众，回避补偿和办理问题" }
      ]
    },
    {
      id: 'drv2.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '对方申请了行政复议',
      body: '那件事的处理决定被申请复议，法制口把答辩材料送到你桌上，要求 {days}内提交证据和依据。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提交完整复议答辩：核实事实程序和法律依据，连同原始证据交法制口" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "承认程序瑕疵并提出纠正意见：区分实体争议与程序缺陷，如实说明拟纠正措施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请法制审核答辩材料：列出证据缺口和待核问题，依法申请补充材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造会议记录作依据：临时补造当时不存在的记录，误导复议审查" }
      ]
    },
    {
      id: 'drv2.D3.a', affair: 'executive', phase: 2, roles: ['D', 'E'], size: 1.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '市委督查室发来督办单',
      body: '督办单上写着「逾期未办结」，要求 {days}内书面说明原因和下一步措施，逾期将列入年度考核扣分。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 0.5 }, decide: 'accomplish', text: "协调解决堵点并据实回单：说明逾期原因，明确牵头责任和办理时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段完成督办事项：先交付可落实部分，其余列明依赖条件和时间表" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调督办事项：提交部门分歧及延期理由，等待协调意见" },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "编造协调到位结论：实际问题未解决却要求科室报送虚假回单" }
      ]
    },
    {
      id: 'drv2.D4.b', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计组进驻，点名要看这件事',
      body: '审计组进驻第三天就点了这件事，要调全套过程资料，还要经办人和分管领导分别作说明。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "完整提供审计资料：交全原始过程记录，主动说明判断依据和疑点" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按审计重点分批交件：先交已归集资料，列明其余资料存放处和补交时间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认调阅范围：列出涉及保密或第三方资料的事项，按授权提供" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抽走关键过程材料：故意隐匿不利记录，妨碍审计查清事实" }
      ]
    },
    {
      id: 'drv2.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几位村民带着锄头堵在工地门口',
      body: '工程停了半个月，补偿还没到位，几位村民堵在工地门口不让机械进场，施工方要求单位出面。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实补偿后协调复工：现场核对欠付金额，明确合法兑付安排再推进施工" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排代表协商分期兑付：说明资金约束，经协商形成分批付款和施工安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请研究补偿争议：登记诉求并暂缓争议区域施工，等待处理意见" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "借维持秩序强推施工：要求带离堵工村民，补偿未解决仍让机械进场" }
      ]
    },
    {
      id: 'drv2.D6.a', noDerive: true, affair: 'executive', phase: 5, roles: ['D', 'E'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '纪委监委发来函询通知书',
      body: '函询通知书列了三个问题，要求 {days}内书面回复，说明要「实事求是、不得隐瞒」。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实说明问题并认领整改：逐项核实函询事项，附依据并明确自身责任" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项回复并补充核实：先回复已确认事实，不确定部分列出补充核查期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请核查后补充回复：按时说明待核事项，依函询程序报送进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚称全部由集体决定：隐去个人参与和责任，把自己摘出问题" }
      ]
    },
    {
      id: 'drv2.D7.a', affair: 'executive', phase: 5, roles: ['D', 'E'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度考核被提了扣分意见',
      body: '考核组把这件事写进了扣分意见，理由「推进不力」，要你在 {days}内签字确认。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确认扣分并落实整改：签字认可查实问题，附客观原因和补救措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "提出有据异议并接受无争议扣分：仅就事实不符部分申请复核，整改照常推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请考核复核：提交证据和书面意见，按程序等待审核结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改扣分理由推责科室：隐去分管责任，把问题全写成科室原因" }
      ]
    },
    /* ================= 分管／执行位（E）：协调、担责、被约谈 ================= */
    {
      id: 'drv2.E1.a', affair: 'executive', phase: 2, roles: ['E', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级约谈的分管领导里有你',
      body: '因为这件事，上级要约谈分管领导，名单里有你，要求带着整改措施去，不能只带解释。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "认领整改任务接受约谈：带可执行清单，明确责任人和时限并跟踪落实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段落实整改：先消除关键风险，其余说明条件和完成节点" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调整改条件：如实说明缺口，提交需上级解决的事项和建议" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造客观理由推卸责任：把推进不力全归因外部，故意不认领整改任务" }
      ]
    },
    {
      id: 'drv2.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省里专项督查组要下沉检查',
      body: '督查组下周下沉，明确要看这件事的现场和资料，还要随机走访 {place}的群众。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实开放现场接受督查：提供真实路线和走访名单，问题同步整改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中整改已知隐患：先处理确实可改的问题，向督查组说明整改前后情况" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认接待和资料范围：按督查要求准备材料，保留随机走访安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "筛选配合表态的群众：排除真实投诉人，操纵走访结果" }
      ]
    },
    {
      id: 'drv2.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '生态环境督察组交办一件信访件',
      body: '督察组交办的信访件写着「长期存在、屡查屡犯」，要求 {days}内报送查处和整改情况。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法查处并督促整改：组织现场核查取证，交有权部门处理并核验结果" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段治理污染问题：先控制排放风险，再按时限完成技术改造并如实报告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确定争议处理意见：提交证据和职责分工，等待有权部门审查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "安排停产应付督察：让企业只在检查期间停产，默认检查后继续违规" }
      ]
    },
    {
      id: 'drv2.E4.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '财政局发来债务风险提示函',
      body: '提示函点名这件事涉及的 {money} 支出未按期结算，要求说明资金来源和化解安排。',
      slots: { money: { kind: 'money', min: 200, max: 6000 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纳入预算分年化解欠款：如实报资金缺口，提出依法筹资和兑付计划" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "压减新增支出优先兑付急款：在预算权限内调剂资金，其余欠款分期偿还" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定债务化解方案：提交已付未付明细和资金来源，待财政审核" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚列已结算掩盖欠款：要求施工方继续垫资，账面却写成已支付" }
      ]
    },
    {
      id: 'drv2.E5.b', noDerive: true, affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '巡视组移交了一条问题线索',
      body: '巡视移交的线索直指这件事，要求 {days}内报送核查情况和处理意见，材料要经得起复核。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清线索并依权限处置：逐项核查到人到账，移交应处理事项并督促整改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核查关键问题：先控制风险并纠正已查实事项，其余持续核查如实报告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交有权机关核查：整理线索和原始材料，保全记录等待处理意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "通风报信帮助掩盖问题：提前找被反映人商量应对，放任其隐匿证据" }
      ]
    },
    {
      id: 'drv2.E6.a', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几十名职工到单位门口讨要说法',
      body: '欠付的款项拖了太久，几十名职工在门口拉起横幅，本地媒体已经到场。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实合法兑付安排：与职工代表核清欠款，公布责任人和可兑现时间表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商分期兑付：先保障最紧急款项，说明资金约束并形成书面协议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请集体研究兑付方案：接收诉求并保留协商渠道，待资金方案审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下横幅和采访：强行收走横幅赶走记者，回避实际欠款" }
      ]
    },
    {
      id: 'drv2.E7.b', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统计执法检查认定数据失实',
      body: '检查认定这件报表里的数据与原始记录不符，要求 {days}内整改并追究相关人员责任。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "更正数据并依规追责：按原始记录重报，说明失实原因并交有权部门处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批校正数据：先纠正关键指标，其余逐项核实，责任问题另按程序审查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请核定更正口径：提交原始凭证和差异，待统计部门确认后重报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改原始记录配合假报表：把凭证也改成虚假数据，掩盖失实" }
      ]
    },
    /* ================= 主官位（M）：拍板、担责、被追责 ================= */
    {
      id: 'drv2.M1.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '班子会上有人把这件事摆到了桌面上',
      body: '会上有人直接问「这件事到底卡在哪」，会议室里的目光都落到你这边。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "认领责任并安排解堵：如实说明卡点，提出责任人和完成时间表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整推进顺序：先完成不受阻事项，将依赖外部条件的部分列入后续安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请班子协调争议：报告进展和分歧，等待集体形成处理意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推责科室和前任：隐去自身决策责任，把拖延全归给别人" }
      ]
    },
    {
      id: 'drv2.M2.a', noDerive: true, affair: 'executive', phase: 3, roles: ['M', 'E'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级纪委来单位宣布立案决定',
      body: '立案决定涉及一名班子成员，宣布会上要求你代表单位表态，还要配合后续调查。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "支持调查并启动内部整改：依法提供资料，针对已暴露的管理漏洞落实整改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "配合调查并暂缓涉案岗位安排：保障工作衔接，待调查结论后处理相关人员" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级明确配合事项：表态支持，按调查组清单提供材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系替涉案人员说情：打听案情并干预调查，帮助减轻处理" }
      ]
    },
    {
      id: 'drv2.M4.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政务院大督查转办一件问题',
      body: '大督查转办的问题指向这件事，要求 {days}内报送核查结果，报送材料将公开。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清问题并公开整改结果：组织核查留证，按要求报送可公开的事实和措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段整改并如实公开进度：先解决已查实事项，剩余问题附时限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请复核争议事实：提交证据和疑点，未核定部分如实标注待审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系压住报送：打听转办来源，阻止真实问题按时报送" }
      ]
    },
    {
      id: 'drv2.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '中央环保督察组下沉，点名要见你',
      body: '督察组下沉第一天就点名要见主要负责人，问的是这件事为什么长期没有解决。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "认领责任并组织整改：当面讲清长期未解原因，明确整改任务和复核节点" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整整改路径：先控制主要风险，再按条件推进长期治理并据实汇报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调治理难题：提交问题依据和所需支持，按程序等待意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把答询责任推给分管：刻意让科室承担全部问题，自己回避领导责任" }
      ]
    },
    {
      id: 'drv2.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'own', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '这件事上了省台晚间新闻',
      body: '省台用两分钟讲了这件事，画面里有单位大门，记者已发来采访函要求 {days}内答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "接受采访并公布整改安排：按宣传口审定事实说明问题，开放后续监督" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "发布书面答复并集中整改：以核实材料回应采访，先落实可立即纠正事项" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请宣传口审定采访回应：提交事实和待核清单，在时限内说明审查进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系撤掉报道：通过私人关系干预媒体，掩盖未解决问题" }
      ]
    },
    {
      id: 'drv2.M7.a', affair: 'executive', phase: 6, roles: ['M'], size: 2.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '离任审计把这件事列进了问题清单',
      body: '审计报告征求意见稿里，这件事被列为「决策程序不规范」，要你在 {days}内提出书面意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "承认程序问题并纠正：逐项对照审计意见，提出补救和制度完善措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "申请复核有证据争议：认可查实瑕疵，仅对事实认定不符部分提供原始依据" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请法制审查书面意见：提交当时材料，等待审查后正式反馈" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补造当时会议记录：把事后伪造文件冒充原始决策依据" }
      ]
    },
    /* ================= 一把手／主官（P）：全局后果 ================= */
    {
      id: 'drv2.P1.a', noDerive: true, affair: 'executive', phase: 3, roles: ['P', 'M'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省委巡视组反馈意见里点了这件事',
      body: '反馈意见写「群众反映强烈、长期未得到解决」，整改方案要 {days}内报省委巡视办。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促班子落实整改：列入台账，明确牵头人、时限和公开监督安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段督促整改：先解决群众反映最集中的事项，其余按节点报告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请班子审议整改方案：汇总部门意见和资金条件，审定后报巡视办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改反馈问题表述：把长期未解改成正在推进，淡化整改责任" }
      ]
    },
    {
      id: 'drv2.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '事故调查组进驻，要你作书面检查',
      body: '调查组认定这件事负有领导责任，要求你 {days}内提交书面检查，并配合问询。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实检讨并配合调查：写清具体失职环节和自身责任，提供可核实材料" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项说明责任与客观限制：承认已查明责任，待核环节补充证据后说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请核对责任认定材料：按时提交已确认情况，待核部分按程序补充" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压责经办人掩盖领导过错：把决策和监督失职全写成个人执行问题" }
      ]
    },
    {
      id: 'drv2.P4.a', affair: 'executive', phase: 3, roles: ['P', 'M'], size: 2.0, cluster: 'livelihood',
      source: 'bureau', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几百名群众聚集，市里要求你到现场',
      body: '聚集人数已经上百，市里电话打来要求主要负责人到场处置，现场情绪很激动。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "到场协调解决诉求：听取代表意见，督促责任单位形成合法处理时间表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "到场组织分项协商：先解决明确可办诉求，其余说明核查和答复节点" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调处置：按要求到场，登记争议并提交有权部门研究" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "命令清场压下诉求：要求公安赶走群众，把实质问题留到以后" }
      ]
    },
    {
      id: 'drv2.P5.a', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '区域限批的函摆到了你面前',
      body: '因为这件事整改不到位，上级对 {place} 实行区域限批，新项目一律暂停审批。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促完成整改争取解限：协调责任单位补齐条件，按期报送验收依据" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批治理突出问题：优先解决关键整改项，暂缓新项目安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级解释限批范围：如实提交困难和项目情况，等待正式意见" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "指使项目换名规避限批：实质未改却换个名目继续办理" }
      ]
    },
    {
      id: 'drv2.P6.b', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省政府发来债务风险预警函',
      body: '预警函把 {place} 列入重点关注名单，这件事涉及的 {money} 被点了名。',
      slots: { place: { kind: 'place', local: true }, money: { kind: 'money', min: 500, max: 9000 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促压减支出化解存量债务：核实底数，提请政府依法形成分年化解计划" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调控制新增债务：先停止非必要新增支出，再分批处理存量欠款" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请班子研究风险应对：提交财政评估和资金约束，待集体审议" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "推动继续违规举债：绕过债务约束填补眼前缺口，扩大风险" }
      ]
    },
    {
      id: 'drv2.C7.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '补偿兑付名单公示后收到实名反映',
      body: '那件事的兑付名单刚公示，就有实名反映说「名单里有经办人亲属」，要求 {days}内核查并书面答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟复核名单并纠正不当兑付：逐户核对资格及流水，形成书面核查结论；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟复核争议对象后分批兑付：暂停争议款项，其他合规对象照常办理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟移交利益冲突线索核查：保全名单和经办记录，待有权机关处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚称反映不实保护亲属：未经核查就排除实名反映" }
      ]
    },
    {
      id: 'drv2.C8.a', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上报的经营数据被要求逐笔核对',
      body: '那件事之后，上级要对涉及的经营数据逐笔核对，经办的台账、凭证、流水都得能对上，{days}内报自查结果。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对原始凭证并更正台账：逐笔比对流水，如实说明差异和更正依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批核对经营数据：先核实关键科目，其余列明核对期限并报告进度；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定数据差异：提交台账凭证和疑点，等待主管部门明确口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接受企业虚假一致证明：放弃独立核对，拿企业结论应付检查" }
      ]
    },
    {
      id: 'drv2.D8.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计点名将那笔资产处置违规',
      body: '审计报告认定那件事涉及的资产处置程序违规，要求 {days}内整改并追回损失，整改清单要分管领导签字。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追回损失并纠正处置程序：明确追偿责任和时限，完善资产处置制度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步追偿损失：先保全可追回资产，其余依法协商或诉讼追偿" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定整改追偿方案：提交审计认定和法律意见，待有权机构决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂账掩盖处置损失：虚称历史包袱，放弃应当开展的追偿" }
      ]
    },
    {
      id: 'drv2.E8.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '防汛检查把那处隐患点挂了牌',
      body: '上级防汛检查把那件事涉及的隐患点挂牌督办，要求 {days}内报送整改方案和度汛措施，汛前必须销号。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实整改和度汛措施：核查隐患，安排资金人员，凭实际验收申请销号" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实施应急度汛措施再推进长期整改：先控制当前风险，永久整改按节点推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定整改方案：提交现场评估和资金需求，落实临时防护等待审批" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报整改完成骗取销号：现场隐患未消除，只补台账作已完成证明" }
      ]
    },
    {
      id: 'drv2.M8.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要你就那件事作专题汇报',
      body: '因为那件事迟迟没有闭环，上级要求你在视频会议上作专题汇报，材料要提前报送审查，主要领导都会参会。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "认领闭环责任并落实整改：讲清问题，提交可兑现时限和复核安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整任务分期推进：如实说明困难，先落实可独立完成的环节" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调闭环条件：提交跨部门分歧和支持需求，等待协调意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照读代写材料推责下属：把自身推进责任全归到科室" }
      ]
    },
    {
      id: 'drv2.P7.a', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级决定对这件事启动问责调查',
      body: '问责调查组已经成立，明确要查清决策、执行、监督三个环节，你会是第一个被谈话的人。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "主动说明全过程接受问责：提供决策执行监督记录，承担查实责任" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分环节说明责任：如实交代已确认事项，待核部分提交补充证据" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请核对调查事项后书面回复：按时接受谈话，依程序补交所需材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系缩小调查范围：干预问责调查，掩盖应查的责任" }
      ]
    }
  ], 'derive');
})();
