/* 仕途人生 · L5 内容层 · 薄条线补库（第二批 / 8 条线 ×4 张）
 * 用户 m10955③：市场监管局开局六件里五件是「通用部门事务」，看不出是本部门的活。
 * 根因是薄条线 lv0（C 角色，阶段闸门 1/4/5/7）只有 3~6 张可推模板，
 * 每月 6 件 × 跨月冷却 2 个月根本转不开。这一批按 phase 1/4/5/7 各补一张：
 *   <line>.C1.c 计划/清单类   <line>.C4.c 现场/突发类（decay + frontline）
 *   <line>.C5.a 内务/钱/档案   <line>.C7.c 报表/汇报类
 * 覆核：repro_open 应看到本线专业事务 ≥4、dept 通用事务 ≤2。
 */
(function (ST) {
  'use strict';
  var MORE2 = [
    /* ==================== samr 市场监管 ==================== */
    {
      id: 'samr.C1.c', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '节前检查方案要报，去年的检查表今年还得再用一遍',
      body: '局里要报{place}节日市场检查方案，分管领导只说了「重点突出、措施具体」。你翻了去年的方案，检查表和责任人一个没改，所长说照这个改个日期就行。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按今年风险重排检查重点：按今年抽检和投诉的热点重排检查重点，检查表增补冷链、散装食品两项，责任人按片区重新落；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中安排两个专项检查：针对今年投诉和抽检突出的两类问题编制检查表，其他领域按日常监管计划覆盖；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交旧方案适用性审查：列明新增风险、人员变动及需更新检查项，报主管审定后报送；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "套用外地方案伪造本地安排：让内勤从网上找一份别的县的方案套上" }
      ]
    },
    {
      id: 'samr.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有人卖来路不明的散装油，摊主说只卖自家亲戚',
      body: '群众打电话到来所里，说早市西头有个摊子卖散装油，桶上没标签。你和同事赶过去，{days}后就是大集，摊主正往三轮车上搬桶，说都是自家亲戚要的。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核查散装油来源并保全证据：记录现场标签、数量及销售事实，依法停止不合规销售、抽样送检，符合条件时采取强制措施；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停止销售核验进货依据：依法封存或采取其他风险控制措施，给出合法补充证明期限，抽检与来源调查分步进行；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记举报提交执法审核：固定搬运现场和桶装标签情况，报主管决定调查及控制措施，依法反馈；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "轻信自用说法放任无标签油流入集市：看了一眼，摊主说自家吃的，就走了" }
      ]
    },
    {
      id: 'samr.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '执法装备的维修单报上去两个月了，执法记录仪一半是坏的',
      body: '所里六台执法记录仪，三台开不了机，两台存满删不掉。维修单{money}报上去两个月没回音，内勤说再等就得自己贴钱先修。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟申报记录仪维修并借用备用机：把坏机数量、影响哪些执法环节、法条依据写成一份说明，附维修报价重新报，同时申请两台备用机；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中维修与轮换借机：优先修复可快速恢复的设备，借用合规备用机满足近期执法，其他设备分批更新；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交取证设备缺口急修申请：附故障及报价，报主管和财务审核，获批前调配现有合格设备；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任执法不带记录仪掩盖设备缺口：先凑合用，坏了的那三台就不带了" }
      ]
    },
    {
      id: 'samr.C7.c', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '月度执法数据要报，立案数和结案数怎么也对不上',
      body: '上级要报本月执法统计，你手上的台账立案数和{place}报上来的对不上，结案数比立案数还多两件。内勤说是上月补录的，具体哪件说不清。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐案核清立结撤案与跨月补录：逐案核对立案、结案、撤案三种状态，找出跨月补录的两件并在报表附注说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报送已核数据并单列待核差额：明确系统与台账差异，不把未核两案计作确定成果，核实后按程序补报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交统计差额复核：附状态清单及内勤说明，交法制统计负责人审查后更正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改结案数抹平统计差额：把结案数改成和立案数一样，先报上去" }
      ]
    },

    /* ==================== court 法院 ==================== */
    {
      id: 'court.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '下个月的排期表要出来，三件案子抢同一个开庭日',
      body: '庭里下月排期由你先拟。三件{samr}案子都要排在{place}那周的周三，其中一件的代理人是从外地来的，另一件要等鉴定人。',
      slots: { samr: { kind: 'word', cluster: 'justice' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按审限与出庭条件安排庭期：按审限紧迫程度和参与人档期排序，把外地代理人那件排在周初，鉴定人那件顺延并当日通知各方；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保障最紧审限案件：先定最紧案件，其余与各方协商分日开庭，接受外地代理人多一次行程；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交撞期清单请示：列明审限、代理人与鉴定人档期，交庭长确定排期后依法通知；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意重叠排期甩给书记员：明知同一时间无法开三庭仍全部排上，让书记员临场拒掉当事人" }
      ]
    },
    {
      id: 'court.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '庭审开到一半，旁听席上有人举手机录像',
      body: '一件{samr}案子正在开庭，你发现旁听席上有人举着手机对着审判区。法警过去，对方说是家属、要留个证据，还说「网上都这么发」。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟制止违规录像并依法处置：记录拍摄情况，请审判长依法告知法庭规则，拒不配合的由法警按授权处置，不擅自删改设备内容；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟劝止拍摄保留旁听：请审判长警告并要求收起手机，配合后继续旁听，接受只采取较轻管理措施；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告审判长等待指令：记录位置与拍摄行为，交由主持庭审者决定措施，不自行处罚旁听人员；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任违规录像：为图庭审省事故意不报告，让当事人和审判区影像违规外传" }
      ]
    },
    {
      id: 'court.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '归档期限到了，卷宗里缺一份送达回证',
      body: '这件{samr}案子要归档，卷宗里送达回证少一份，当事人签收的那页找不到。书记员说可能夹在别的卷里，翻了两天没找到。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查证送达并如实补缺说明：查送达登记簿和邮寄回执补一份情况说明入卷，缺页如实注明，同时把归档前逐项核对做成清单；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟附核验说明先归档：确认登记簿和邮寄记录证明合法送达后附说明，缺页单列追查，接受卷宗仍缺原件；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核缺页归档：提交查找记录与现存凭证，申请承办负责人决定补正及归档时点；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造送达回证：抄其他案件签收内容入卷，用假材料掩盖回证丢失" }
      ]
    },
    {
      id: 'court.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '结案率考核排到末位，要写一份情况说明',
      body: '全院通报里本庭结案率排末位，要求书面说明。你知道其中两件是等鉴定、三件是新收的复杂案，但通报只看数字。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类说明积案并提出协调办法：把未结案件按原因分类写清，附每件下一步节点和预计结案月，同时提鉴定环节的协调建议；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中处理可依法结案的简案：如实报告复杂案与鉴定等待情况，优先安排已具备结案条件的案件，接受复杂件仍在统计中；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送逐案进度待审查：提交下一步节点与预计月份，请审管办审查结案率说明口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住复杂案造好看数字：不安排复杂案必要审理，靠只挑简案推进掩盖真实积压" }
      ]
    },

    /* ==================== culture 文化广电旅游 ==================== */
    {
      id: 'culture.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '送戏下乡的场次要报，村里说去年的戏还没来',
      body: '今年{place}送戏下乡要报场次和剧目，你翻台账发现去年报的十二场里，有四个村签收单是同一笔迹。今年村里已经在问「今年到底来不来」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实旧场次并按需求排演：按村逐一核实去年实际演出情况，今年排期按需求排到自然村，签收改为现场照片+村干部签字；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补演未覆盖村庄：核查后将那四村排在本年首批，其他村正常分期，接受本年覆盖顺序调整；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核异常签收：提交同笔迹单据与村庄反馈，请负责人审查旧台账并确定新采购排期；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "报满场次放任虚演：不核村里是否收到演出，让剧团自行拼签收单骗验收" }
      ]
    },
    {
      id: 'culture.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '景区里有商户强买强卖，游客当场打了投诉电话',
      body: '{place}景区一家卖工艺品的店，游客说试戴之后被要求买下。你和同事到现场，店主说「戴了就得买」，游客的手机还在录像，围观的有二十多人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟取证并联动依法退款处理：现场调取监控、做双方笔录，责令退还并当场告知投诉渠道；同步报市场监管联合处理，当天在景区公示处理结果；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调解全额退款：保留双方证据并争取店主自愿退还，争议或违法线索另转市监，接受后续处理分开推进；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请联合执法审查：记录现场诉求并移交有权市场监管部门，等待依法确定责任与措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给景区后撤走：明知强制消费仍不留证不转办，让景区私下压住游客" }
      ]
    },
    {
      id: 'culture.C5.a', affair: 'service', phase: 5, roles: ['C', 'D', 'E'], size: 1, cluster: 'culture',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非遗传承人补助要发，名单上有一位已经过世',
      body: '非遗传承人年度补助{money}要发，名单里一位老艺人去年冬天过世了，家属来问能不能领；另一位常年在外地，电话打不通。',
      slots: { money: { kind: 'money', size: 1 }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核查补助资格后发放：核实死亡时间、应享期间与规则，依法可由家属领取的办理，不应发的停发；失联者依规通知并保留核验；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批发放已核实补助：先发资格与账户明确的人员，死亡和失联两项单列复核，接受争议款延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交死亡失联名单审查：附身份与联系记录，报主管负责人确定停发、补领或通知程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照旧名单打款掩盖失查：不核死亡与实际收款人，继续把款打入可能被冒领的账户" }
      ]
    },
    {
      id: 'culture.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文化产业营收要报，几家规上企业电话都打不通',
      body: '上级要报本季度文化产业营收，{place}几家规上企业的报表没交。打电话没人接，微信不回，分管领导问「数从哪来」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实企业数据并注明缺口：逐家上门核实，交不了的书面说明原因，报表按已核实企业汇总并注明缺口和核查方式；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用依法可用的统计估算：有明确统计制度允许时按规定估算并单列方法与未核实状态，不以预计数冒充实报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请延迟缺报项报送：汇总已核实企业和催报记录，申请统计负责人确定补报期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造两位数营收增长：不查企业经营情况直接填目标增幅，虚报产业成绩" }
      ]
    },

    /* ==================== fsr 金融监管 ==================== */
    {
      id: 'fsr.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '小贷公司分类评级要评，材料交上来的都是复印件',
      body: '{place}十几家小贷公司要做分类评级，交上来的报表全是复印件，有几家连公章都没盖。领导说评级结果要报省里，评错了要担责。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核原始数据并依法形成评级：要求补交盖章原件并对关键数据交叉核对，现场抽查两家账簿，评级依据逐项留档；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批评定证据齐备机构：未盖章与数据存疑者补证再评，接受本次评级数量减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回无效材料待补正：列必需要件与期限，完整后再提交评级意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "套去年等级微调交差：不核资本与不良变化，虚报本年评级" }
      ]
    },
    {
      id: 'fsr.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '社区里有人在推「养老理财」，听课的都是老人',
      body: '接到举报说{place}一个社区活动室每天上午讲课，推销养老理财，说年化八个点。你和同事过去，门口有人登记，里面坐了三十多位老人，讲课的人在收拾电脑。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟留证并报养老理财违法疑点：现场固定宣传材料和登记表，劝离老人并按线索上报处置，涉嫌非法集资的当日移送；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟组织风险告知后分期核查：依法提醒老人，固定组织者与宣传记录，收款事实后续调查，接受结论需补证；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交宣传线索正式审查：附登记表与年化承诺，待有权部门认定是否集资；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借尚未收钱放弃核查：不保存宣传证据，任组织者继续诱导老人" }
      ]
    },
    {
      id: 'fsr.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '风险线索台账要清，一半线索只写了「已关注」',
      body: '处里自查发现风险线索台账一百三十七条里，有二十多条处置意见是「已关注、持续跟踪」，没有下一步动作，也没有跟进日期。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核每条线索并落实后续责任：逐条补写核查结论、责任人和下次核查时点，能销号的销号，不能销号的定人定责定期限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点线索先查其他定期跟踪：高风险先实地核，普通项明确责任和下次核查，接受一百多条分批处理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交无动作线索会审：列已关注但无证据项目，待负责人定核查计划，不直接销号；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把未核线索全销号：没有处理证据也清台账，掩盖长期未办理" }
      ]
    },
    {
      id: 'fsr.C7.c', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非法集资月报要报，街道报上来的全是「无」',
      body: '{place}非法集资风险月报，辖区街道全报「未发现」。但上个月刚有一家门店被投诉，就在其中一个街道。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核投诉与街道差异再报月报：把投诉案件和街道报表对照，写清差异并要求街道重新核实，报表附差异说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点重核有投诉街道：其他街道抽核后分批确认，接受全量核查延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核零报告真实性：附投诉与原表，请负责人审定重报要求；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄旧月报隐藏风险：只换日期，忽略已出现投诉" }
      ]
    },

    /* ==================== housing 住建 ==================== */
    {
      id: 'housing.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '老旧小区改造的清单要定，六个小区只能报三个',
      body: '{place}老旧小区改造指标下来，六个小区报上来都要改。局里让你先拿出排序意见，其中一个小区去年已经列入过，另一个只有两栋楼。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按合法成熟风险标准提排序：核楼龄管网与必要同意条件，合片申报依规则，不自行打捆凑指标；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实施依法具备条件的成熟小区：争议与已列入项如实注明前期，接受部分老小区顺延；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交六小区评分会审：附去年进度与两栋楼需求，待班子核定前三；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按请托频次选小区：忽视管网风险与居民真实需求" }
      ]
    },
    {
      id: 'housing.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地围挡倒了一段，旁边就是小区出入口',
      body: '巡查时发现{place}一个在建项目的围挡倒了十来米，正好在小区的出入口，居民绕着走。施工方说材料明天才到，先拿彩条布挡一下。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核围挡险情并提出即时防护：现场设置警示通行建议，报有权执法或项目负责人限时整改，复查留证；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟布临时合规防护再修围挡：保人行通道与警示，材料到后恢复坚固设施，接受临时看护成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报围挡倒塌待处置指令：附照片与人流风险，请负责人确定整改责任；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "记一笔不管通行险情：明知居民绕危险出口仍放任施工方拖到明日" }
      ]
    },
    {
      id: 'housing.C5.b', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '竣工验收备案压了十几件，缺的都是同一份材料',
      body: '窗口积压的竣工验收备案有六十多件，卡在同一份「消防验收意见」上。企业来回跑，有人已经在问能不能先备案后补。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核消防缺项并并联依法办理：法定必要消防验收不能容缺，只有规则允许部分先受理，统一一次告知；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中辅导缺件后分批备案：消防条件齐的先办，未齐的联络有权部门依法审查，接受备案分次完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交六十件积压复核：列缺件与消防进度，待备案负责人确认合法处理方式；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把窗口协调责任推企业：只称无意见不收件，不给一次补正或合法办理路径" }
      ]
    },
    {
      id: 'housing.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '保障房分配进度要报，还有几十套空着',
      body: '上级要报保障房分配进度，{place}还有几十套空置。台账上写着「轮候家庭资格复核中」，但复核的电话记录只有三条。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联系轮候家庭核空置原因：把轮候家庭逐户联系并记录结果，失联的按程序公示，逾期未选的依规处理，空置原因实事求是上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批完成可联系家庭选房：失联者依法公告，其他房源先按规则分配，接受整体空置去化较慢；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定失联轮候处理：附联系记录与空房清单，待主管负责人确定公告及回转；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除空置数虚报满额：未分出的几十套也报已入住" }
      ]
    },

    /* ==================== hrss 人社 ==================== */
    {
      id: 'hrss.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '技能培训的班次要排，报名的和来上课的不是一批人',
      body: '{place}今年技能培训任务要分解到班次，去年开班{place}期，结业率不到六成。有培训机构报上来的名单，一半是同一个手机号。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实结业与就业核定名额：按实际结业率和就业去向重新核定培训机构名额，报名名单交叉核验，把结业率写进协议；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按结业率分配并实名核验：今年名额按去年结业率折算，名单要求提供身份证号；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请会审培训排班方案：沿用有效协议的部分单列，重复手机号名单待核后再定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按抢报名速度凑任务：不核实真实学员和结业能力，把名额给重复名单机构" }
      ]
    },
    {
      id: 'hrss.C4.c', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '十几个人堵在办事大厅门口，说工地欠了三个月工资',
      body: '早上刚开门，{place}一个项目的十几名工人到大厅要工资，说包工头上个月就联系不上了。有人情绪激动，把安全帽扔在地上。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟受理欠薪并提请当日立案：先分开登记诉求和欠薪金额，当场联系总包和建设单位核实用工关系，能立案的当日立案并出具受理回执；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟登记协商并约定三日反馈：登记诉求，联系总包来人，约定三日内答复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请监察确定办理管辖：保留申请和证据，依法告知处理期限及受理结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推称全部归住建：不核实本部门欠薪职责，将工人直接赶走" }
      ]
    },
    {
      id: 'hrss.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保窗口的自助机又坏了，排队排到门外',
      body: '大厅两台自助查询机坏了一台，维修要走采购流程，报上去{money}还没批。窗口前排到门外，有人开始骂「办个事要半天」。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟启用人工分流并加急维修：先启用手工查询和预约分流，把维修单按急件重报，同时在门口贴出办理指引和预计时长；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟加开窗口维持线下办理：加开一个窗口，维修单再催一次；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报设备故障申请维修审批：公布排队预期和正常渠道，按采购流程等待审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒设备故障：搬走坏机装作从未配置，拒绝解释服务缩水" }
      ]
    },
    {
      id: 'hrss.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '城镇新增就业要报，几个乡镇的数一模一样',
      body: '月度就业报表汇总上来，{place}三个乡镇的新增就业数一模一样，都是整数。分管领导看了问「这是数还是估的」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退回疑似虚数并核实来源：退回三个乡镇重新核实，说明数据来源和统计口径，报表附核查记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟电话复核并保留乡镇口径：给三个乡镇打电话，按实际数改过来再报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交异常数据申请延期核报：附原始乡镇报送，审定前不将未核实数计作真实完成；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "修改数字掩盖雷同：把未经核实的数据改得不同后照报" }
      ]
    },

    /* ==================== mee 生态环境 ==================== */
    {
      id: 'mee.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'tech',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '排污许可年度执行报告要催，一半企业没交',
      body: '{place}应提交排污许可执行报告的企业有一半没交，名单里还有两家已经停产。局里要求月底前完成，逾期要处罚。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类核状态并依法催报：按在产、停产、注销分类处置，在产的逐户上门催报并告知后果，停产的按规定办理变更；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟统一限期催报后处理逾期：先打电话催一遍，逾期的下整改通知；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交未报清单专项审查：列明停产和在产情况，按法定程序通知补正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "漏列未报企业虚称完成汇总：按系统里有的数据汇总，没交的先空着" }
      ]
    },
    {
      id: 'mee.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'tech',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '夜里有人反映异味，白天到现场什么也闻不到',
      body: '群众连续{days}天反映夜里十点后有刺鼻气味。你白天去{place}那家厂，车间正常生产，闻不到异常；厂长说「设备都是好的，你们随便查」。',
      slots: { place: { kind: 'place' }, days: { kind: 'count', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟夜查并多源核治污证据：安排夜间突击检查并带便携检测设备，同步核查治污设施运行记录和用电数据，固定证据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟开展设施夜查再扩展检测：今晚安排一次夜查，先看治污设施开没开；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定夜查安排：日查如实记录，投诉夜间线索另列待核并告知期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收企业说明免去夜查：让企业自己写个说明交上来" }
      ]
    },
    {
      id: 'mee.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监测站的设备要校准，报告下个月就要用',
      body: '空气自动监测站有两台设备超期未校准，第三方说校准要排到下下月。下个月正好赶上上级检查，数据要用来出报告。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟加急校准并申请备用监测：书面催第三方按合同时限校准，同时申请备用设备，报告里如实标注数据来源和校准状态；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟披露校准状态并催合同履约：催第三方加急，报告里注明设备校准情况；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报超期校准申请数据审定：存疑数据注明待核，不将未校准记录当可靠结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒改校准日期伪造合规：把超期校准的记录改一下日期" }
      ]
    },
    {
      id: 'mee.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '环境质量月报要出，这个月的数据突然好转三成',
      body: '月报数据出来，{place}空气优良率比上月高了三成，但同期工地和车流都没减。分管领导让你先查明原因再定稿。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核点位设备与气象成因：核对监测点位、设备状态和气象条件，查明是否有站点故障或降雨影响，结论写进月报说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核设备后披露调查范围：先查设备有没有异常，没问题就照数报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请数据异常专项复核：如实报原始数，定稿注明成因待核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "人为降低真实优良率：数据太好反而显眼，往下调一点再报" }
      ]
    },

    /* ==================== natres 自然资源 ==================== */
    {
      id: 'natres.C1.c', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '耕地保护图斑要核查，一半图斑落在老宅基地上',
      body: '{place}下发一批耕地非农化图斑要逐块核查，你打开影像发现不少图斑压在十几年前的老宅基地上，村里说「这房子我爷爷就在住」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟现场核图斑并分历史与新增处置：逐块现场核实并留存影像，属历史宅基地的按程序举证上报调整，新生违法占用的单独立案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实查分类后分批举证上报：先跑一遍现场，把历史形成和新增的分开登记；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定影像存疑图斑：标待核，不用判读直接作核销结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "移动图斑到空地虚假核销：把图斑位置往空地挪一挪，先核销" }
      ]
    },
    {
      id: 'natres.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '地里已经在打地基了，村里说「我们同意过的」',
      body: '巡查发现{place}一块耕地被推平打地基，占地有两三亩。村干部说这是村里开会同意的，用来建仓储，「反正是荒地」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法停工测绘并查村级证明：当场制止并下达停工通知，固定占地测绘和影像证据，同时告知村集体依法申请用地手续的路径，涉嫌违法的移送；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停工测量后集中约谈村集体：先下停工通知，测量面积，让村里来谈；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请认定土地性质与审批情况：保留现场，手续未明前依法停止新增施工；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "把村集体同意当合法许可放行：村里都同意了，登记个情况就走" }
      ]
    },
    {
      id: 'natres.C5.c', affair: 'service', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '不动产登记压件多，缺的多是一份继承证明',
      body: '登记中心积压三百多件，卡在继承材料上。窗口说很多老人来办，子女在外地，公证一趟要跑几百公里，有人已经来了三趟。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类实行合法容缺与上门核查：梳理可容缺受理的情形，推行告知承诺并明确核查方式，一次性告知材料清单，特殊群体上门办；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按承诺条件分批受理补核：对符合告知承诺条件的先受理，其余逐件电话告知；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交继承登记材料口径审查：公布法定清单，存疑件登记后报审，不自加公证门槛；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强制所有缺件老人先办公证：材料不齐一律不收，让他们去公证" }
      ]
    },
    {
      id: 'natres.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '土地供应率要报，供出去的地有一半还没动工',
      body: '{place}年度土地供应率要报，台账显示已供地{plots}宗，实际开工的不到一半。有的企业拿地两年，围挡一立就没了下文。',
      slots: { place: { kind: 'place' }, plots: { kind: 'count', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐宗核状态并分类处置闲置：逐宗核实开竣工状态，按闲置原因分类并提出处置意见，报表如实反映并附处置计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟电话核开工并报真实调查范围：逐宗打电话核一下，按实际开工数报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交供地与开工统计口径复核：供地事实如实报，开工单列待核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意隐去低开工率掩盖闲置：只报供地数，不提开工率" }
      ]
    }
  ];

  /* 条线归属：id 前缀即条线名（samr.* → samr），addTemplates 需要 line 字段 */
  MORE2.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE2);
})(window.ST);
