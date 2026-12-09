/* ==========================================================================
 * L5-content/lines/thin-more4.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var MORE4 = [
{
      id: 'samr.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年双随机抽查计划要报，抽查比例又涨了',
      body: '局里要报明年的双随机抽查计划，上级要求抽查比例再提高两个百分点，还要把新业态纳进清单。你手上只有去年的表，新增的校外托管、网络直播带货两块没人认领。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清新业态基数编排季度抽查：把新增两块按企业数拆出抽查基数，比例按上限报，附一张按季度拆开的执行表；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按风险分配抽查比例：在满足上级最低要求前提下提高高风险新业态覆盖，低风险主体依法减少重复检查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交新增业态职责和比例审查：附基数、未明确责任及执行资源需求，请主管审定任务分工；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意压低抽查比例逃避任务：把抽查比例报低一点，免得到时候完不成" }
      ]
    },
    {
      id: 'samr.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '学校门口的小饭桌，家长群里在问哪家是备案的',
      body: '开学前一周，家长群里转了一张小饭桌红黑榜，说学校对面的家属院里有五家没备案的在营业。街道把单子转到所里，要求{days}内给答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实小饭桌备案与经营风险：列明备案与未备案名单，未备案的当天上门核查、能整改的现场指导整改，结果反馈街道并公示；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核查未备案及投诉点位：先核实高风险经营者，已备案名单经复核后反馈街道，其余分批检查并说明进度；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请联动核查红黑榜：登记街道名单及实际备案资料，交主管明确核查和合法公开范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给经营者自行备案并放弃核查：让小饭桌自己去备案，先不动" }
      ]
    },
    {
      id: 'samr.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '罚没仓库堆到门口，去年扣的货还没处置',
      body: '仓库里去年扣的假冒白酒、过期食品堆到过道，处置要报批、要评估、要公开拍卖，处置费也要{money}。分管领导问你这些东西到底还剩多少、有没有到期必须销毁的。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟盘点罚没库存分类报批：按案件状态、食品安全和处置规则区分待结案、依法销毁及可合法处置物品，假冒过期食品不流入拍卖；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟申请销毁危险及过期物品：清点保全案件证据后按权限报批销毁，其他库存分批核权属和处置资格；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交库存处置方案审核：如实报数量、拥堵及处置费用，请法制财务审查，未获批不擅自处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任仓管私自处理罚没物品：让仓管自己看着办，别占过道" }
      ]
    },
    {
      id: 'samr.C7.d', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '季度立案数报上去，领导问为什么同比降了三成',
      body: '报表里立案数比去年同期少了三成，法制科说不是不办，是系统调整了统计口径。上级要一句能解释的话，还要看{place}的月度明细。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对新旧口径解释真实变化：调出新旧口径对照，把案件按类型拆开，说明哪些是口径差、哪些是真下降，附月度明细；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按现口径报月度数据并附对照：先保证当前报送一致，历史同口径重算另安排，明确不能直接同比的项目；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交同比变化复核：将新旧标准、案件清单和月度差额交统计主管审查后答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚补案件数据美化同比成绩：把未经核实或未达到立案条件的事项计入立案，制造增长" }
      ]
    },

    /* ==================== court 法院 ==================== */
    {
      id: 'court.C1.d', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '全年庭审直播任务压到庭里，场次比去年多三成',
      body: '上级要求应播尽播，庭里分到的直播场次比去年多三成。书记员说设备只有一套，法警说押解任务排不开，排期表上已经撞了两场。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 0.5 }, decide: 'accomplish', text: "拟统筹直播与设备押解排班：按案件类型排出可以直播的清单，设备排班与法警押解一并排进周计划，缺口写清报装备部门；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟缩小首批直播范围：依法先排设备和押解可保障的案件，后续按月增加并报缺口，牺牲短期场次换取可执行性；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请调整直播任务：提交符合直播条件的清单及资源撞期，待装备与审管部门审定排班；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报不可能完成的直播：把任务挂在不开庭法官名下，靠假排期应付上级" }
      ]
    },
    {
      id: 'court.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '开庭当天证人没到，被告当庭改了口',
      body: '上午九点的庭，通知的三个证人只来了一个，被告当庭说自己之前是被逼的。审判长让你马上处理，{days}内要补上材料，不然只能延期。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法延期并补充证人通知：当面告知延期理由并记入笔录，向证人重新送达传票、同步说明不到庭的法律后果；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟申请短时休庭核实到庭可能：请审判长审查证言必要性，依法联系证人并通知各方；能当日完成则续庭，不能则延期；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告出庭缺口待审判长决定：记明未到庭证人和被告翻供，请审判长审查是否延期，不擅自推进庭审；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "忽略关键证言硬结案：明知翻供及证人缺席影响事实查明仍按现有材料催判" }
      ]
    },
    {
      id: 'court.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '电子卷宗要随案生成，扫描积压了半年',
      body: '上级查电子卷宗随案生成，庭里还有一批没扫完，扫描外包要{money}，办公室说年中就把预算花完了。下周要抽查。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分批扫描并申请经费：先扫在审案件和上诉案件，历史卷宗按年度分批，缺的经费写清工作量报办公室追加；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中扫描在审卷宗：先完成当前办案所需电子卷，历史卷宗保留纸本依法查阅，接受旧卷电子化延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请调整电子卷宗计划：如实提交积压量与预算缺口，申请办公室审定追加或顺延安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪报电子卷宗已生成：把未扫描卷宗在系统标为完成，掩盖半年积压" }
      ]
    },
    {
      id: 'court.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '发改率被点名，要写一份情况说明',
      body: '上级通报我们庭的发回重审、改判率高于全市平均，要求说明原因。卷宗翻出来，一部分是二审新证据，一部分确实是我们自己裁判尺度不统一。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实分类发改原因并统一尺度：逐案列出改判原因分类，承认尺度问题并提出类案检索和庭内研讨的办法；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分别报告新证据与裁量问题：按真实占比分列，先对尺度不一案件开展检索研讨，接受不能用单一原因解释指标；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交发改原因复核：附逐案清单和二审依据，申请审管办审查统计及整改口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "违规剔除案件美化发改率：把应列入统计的案件删掉，制造低于实际的指标" }
      ]
    },

    /* ==================== culture 文旅 ==================== */
    {
      id: 'culture.C1.d', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '今年的惠民演出要采购，去年那家班子被村里投诉过',
      body: '全年要送三十场戏下乡，采购得走公开程序。去年中标的那个班子被村里投诉「来了一小时就散」，今年报价还是最低。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法完善履约要求再采购：明确时长、剧目与验收扣款，按已公布合法评审标准处理履约信息，不临时改变招标规则；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟缩小首批采购并强化验收：先采购部分场次，按村反馈验收后再安排后续，以批次成本换取履约可控；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核采购需求：提交去年投诉和履约记录，请采购负责人审定需求及评审方式后公告；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "绕过公开采购找旧班子：私下谈定全年演出，把便利关系置于竞争程序之上" }
      ]
    },
    {
      id: 'culture.C4.d', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '突击检查撞上暑期，网吧包间里坐着穿校服的孩子',
      body: '联合执法查到{place}一家网吧，二楼包间里坐着四个穿校服的学生。老板说是进来躲雨的，监护人电话一时也打不通，{days}内要出处理意见。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实未成年人接纳并依法立案：固定身份、使用记录和现场证据，联系监护人接回，按查实行为提出处理意见；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开人员保护与经营查处：先联系学校家长保障学生安全，违法证据同步保存，经营处罚另走审查，接受结论稍晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送现场线索待审核：记录四人身份与老板解释，请执法负责人核定是否构成接纳，不自行作停业决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "协助老板藏走学生：让孩子从后门离开并谎报未发现，包庇违法经营" }
      ]
    },
    {
      id: 'culture.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文保单位屋顶漏雨，维修款卡在评审',
      body: '省级文保单位的大殿漏了两年，维修方案评过一次没通过，这次重报要{money}。文旅和住建在谁出这笔钱上互相推。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟修改修缮方案并依法抢险：按评审意见改方案，把资金渠道拆成文保专项加属地配套，先做抢险支护；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采取可逆防护再整修：由专业人员按文保规范止漏和支护，整体维修按评审分期申请，接受完整修复延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报评审与资金争议：附漏雨风险和修改方案，请文保及财政会审决定资金渠道，未经批准不改本体；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "擅抹新灰冒充修缮：跳过文保方案审查直接覆盖古建原貌，制造已维修假象" }
      ]
    },
    {
      id: 'culture.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '人均文化消费支出要报，统计局说跟我们台账对不上',
      body: '上级要报人均文化消费支出，统计局给的口径和局里台账差了一截，宣传口催着要一个能自圆其说的数。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清统计口径并说明依据：把两边的口径差异列清楚，用抽样调查数据做校验，报一个区间并说明依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟统一采用统计局口径：按官方统计制度报数，将局内台账作为补充说明，接受与旧指标不连续；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交两种口径请示：列清分母、样本与统计范围差异，等待统计负责人审定后报送；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改基数制造增长：抬高或改写历史口径拼出好看的同比，隐去真实差异" }
      ]
    },

    /* ==================== fsr 地方金融监管 ==================== */
    {
      id: 'fsr.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度现场检查计划要报，两家公司已经联系不上',
      body: '全辖十一家融资担保公司要做年度现场检查，其中两家电话打不通、注册地是空的。计划表上还得填检查时间，{days}内报上去。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按风险排现场核查并报失联：失联两家列异常待核，依法调查后再提许可处理，不仅凭电话不通建议吊销；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中实地核失联两家：其他机构按后续季度计划查，接受正常机构现场检查延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交失联公司处置审查：附空注册地址与联系记录，待有权部门核定检查或许可措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "从检查名单删失联企业：不报告异常，制造全辖均可检查假象" }
      ]
    },
    {
      id: 'fsr.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '街边门店又在送鸡蛋，门口排着几十个老人',
      body: '{place}一家门店连着三天早上送鸡蛋，屋里在讲年化八个点。属地街道打电话来问这算不算非法集资，你手上还没有现场证据。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联合取证并依法核吸金风险：联合市场监管、公安和街道一起到场，固定宣传材料与收款凭证，纳入非法集资风险台账并告知老人子女；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中保存宣传与提醒老人：先核讲课和组织身份，资金流水另联公安查，接受定性需后续调查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请启动联合核查：附送蛋与返息宣传线索，待处非负责人审定现场安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借缺收款凭证拒查：明知返息宣传聚集老人仍不保存现有证据" }
      ]
    },
    {
      id: 'fsr.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '地方金融组织台账要重填，几百家企业对不上号',
      body: '上级要求把七类地方金融组织的台账重填一遍，{place}有几百条记录，一半的股东信息还是三年前的。填错一条要追责。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟交叉核登记并逐条修台账：按类分组、责任到人，先与市场监管的登记信息交叉比对，差异项逐条核实留痕；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批更新可核实组织：真实已核部分先报，存疑股东单列待核，接受清单暂不全；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交信息差异审核：附三年旧数据与新登记，请负责人审定核验期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "复制旧表冒充新核验：明知股东过时仍原样报，虚报完整更新" }
      ]
    },
    {
      id: 'fsr.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '制造业贷款增速掉了，要写原因分析',
      body: '月度金融运行分析里，制造业中长期贷款增速掉到个位数，上级要解释是需求不足还是银行惜贷，数字明天上班前要。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核银行分项与企业需求写分析：调出几家主要银行的分项数据，区分需求端与审批端，附上企业走访的佐证；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用抽样企业与主要银行说明：分开需求和审批证据，样本限制注明，接受结论不覆盖全部机构；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核贷款口径与原因：附分项数与增速曲线，待统计负责人确认后报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把票据计入中长期贷款：变换统计类别抬增速，掩盖真实下滑" }
      ]
    },

    /* ==================== housing 住建 ==================== */
    {
      id: 'housing.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '今年的保障房分配计划要报，轮候名单里有重复的',
      body: '分配计划按季度报，轮候名单导出后发现有人同时在两个区排队，还有一个名下已经有过房产。系统里的信息还是去年导入的。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法复核重复与财产资格：先做一轮资格复核，与不动产、社保数据比对，剔除重复与不符合条件的，名单公示后再报计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批确认资格清楚的家庭：重复与疑点项暂留复核，其他依法分配，接受总体名单分期；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交跨区与房产疑点审核：附系统旧数据，待住房保障负责人核定资格；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "后排可疑户掩盖失查：保完成数而放任不合格家庭留名单" }
      ]
    },
    {
      id: 'housing.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '交房当天业主拉了横幅，说精装变简装',
      body: '{place}一个楼盘交房，业主在门口拉横幅，说样板间的地板和交付的不一样。开发商说合同里写了「同等档次」，现场已聚集几十人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核装修合同与标准并联动协商：到场核对样板间与交付标准，调取合同与备案的装修标准，牵头三方会谈并留下书面记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟处理明确不符交付项：依法协调整改，档次争议另专业核验，接受部分投诉较晚有结论；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交装修争议有权审查：收合同样板照片与备案标准，待主管部门认定责任；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收横幅压交付投诉：不核精装标准，要求物业遮掉业主诉求" }
      ]
    },
    {
      id: 'housing.C5.d', affair: 'service', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '维修资金账上趴着钱，小区修电梯却批不下来',
      body: '一个老小区电梯要大修，申请报告交上来三次都被退，理由是签字户数不够。业主说钱是自己交的，用起来却这么难，还要{money}才够。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核险情并依法申请应急维修：符合维修资金紧急使用规则才走例外程序，依法留证审定，不把一般大修都当应急；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补齐合法表决后维修：帮助业委会组织真实投票和材料，接受审批时间较长；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交维修资金资格与险情审核：附三次退件与电梯鉴定，待有权负责人确定普通或应急路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意拖款让业主自筹：不协助明确合法流程，把共有资金使用责任推给居民" }
      ]
    },
    {
      id: 'housing.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '商品房网签数据要报，中介说还有一批没进系统',
      body: '上级要月度网签数据，中介说还有一批「先签后补」的没进系统，月底还要冲量。你报上去的数，下个月一定被退回来。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际网签报数并披露待录入：按系统实际数报，附未入系统的存量与原因，提出下月一并补录的口径；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列已网签与待核合同：正式数只计系统实绩，未入部分作为待核说明，接受同比看起来较低；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定补录月份口径：附实际合同与入库时间差异，待统计负责人确定处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "加预计补录数冲成交量：未核也未网签的合同计入已完成，虚报销售" }
      ]
    },

    /* ==================== hrss 人社 ==================== */
    {
      id: 'hrss.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保扩面任务分到街道，名单上的个体户大多不愿参保',
      body: '全年扩面任务按街道分解，名单上有几千户个体户。街道反馈说上门十家九家说交不起，还剩{days}就要报进度。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按用工实情推进扩面：按行业和规模排出重点，联合税务比对用工数据，先做政策宣讲再逐户跟进；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调整街道任务集中重点行业：把任务按街道实际情况调一调，重点抓用工多的；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定扩面任务调整：如实报实际参保进度，说明困难及待核名单；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造参保户抵任务：要求街道用虚拟记录顶进度" }
      ]
    },
    {
      id: 'hrss.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地门口来了二十多个工人，说三个月没发钱',
      body: '{place}一个在建项目停工，工人堵在门口要工资。总包说甲方没给钱，甲方说工程量没确认，工人只认政府。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法启用保证金支付欠薪：现场登记欠薪人数与金额，启动工资保证金先行垫付，同步核查实名制与专户流水；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调三方对账先垫生活费：把三方叫到一起对账，先垫一部分生活费；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请清欠专班核定支付责任：受理工资诉求，附三方争议材料并告知办理期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "维持秩序却拒绝清欠：把工资问题全部推给公安，逃避核查和受理" }
      ]
    },
    {
      id: 'hrss.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保基金对账差了一笔，谁都不敢签字',
      body: '月度对账时发现支出户和收入户差出一笔，经办说是系统迁移丢的流水，银行说没收到过这笔。金额{money}，签字就是认账。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟封存差异账目并查清后签：封存当期账目，逐笔调取银行回单和系统日志，形成书面核查报告后再签；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟挂账待银行书面核对：让银行出一份对账说明，先挂账不签；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请财务复核争议流水：附系统和银行差异，未查明前暂缓确认；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造调整分录抹平差额：不查资金去向便消除账面异常" }
      ]
    },
    {
      id: 'hrss.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '城镇调查失业率要报，样本点说入户进不去',
      body: '月度劳动力调查要报数，两个样本小区换了物业，调查员连着三天进不去门。上级催得紧，说宁可少报不能空着。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟协调入户并依规替换样本：联系街道和物业协调入户，确实进不去的按规程做样本替换并留痕说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留原样本分批完成调查：请街道陪着入户，先把能进的做完；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请批准延期或样本调整：注明未访户与原因，不将估计填成已访数据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压低失业人数避问责：篡改真实调查结果后上报" }
      ]
    },

    /* ==================== mee 生态环境 ==================== */
    {
      id: 'mee.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年的执法检查计划要报，重点排污单位名单变了',
      body: '明年的执法检查计划要按新名单重排，重点排污单位新增了十几家，也有几家小厂去年就关了。计划里还要写清检查频次和责任人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分级排计划并落实责任人：按新名单重排并分级分类，新增的按风险定频次，关停的标注注销，责任人按中队落到人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟增删名单保留既有检查频次：新增的都排进去，关停的划掉；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交年度检查计划审议：附新名单和风险依据，获批后执行；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚定季度频次不安排执行：频次一律写每季度一次，实际去不去再说" }
      ]
    },
    {
      id: 'mee.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '河道返黑返臭，村民说去年刚清过淤',
      body: '{place}一条河返黑，沿岸村民说去年刚清过淤。监测数据显示氨氮超标，上游有两家养殖场和一处工地排口，{days}内要出处置方案。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分段溯源并依法治理各排口：沿河溯源、分段取样，锁定排口后分别下达整改，养殖场限期建粪污设施，工地排口立即封堵；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中查工地再分批核养殖场：先查工地排口，养殖场下整改通知；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交溯源监测计划审定：先固定样本和现有数据，待检验后依法定责；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把污染调查全推给乡镇：让乡镇自己处理，我们只备案" }
      ]
    },
    {
      id: 'mee.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '空气自动站运维合同到期，设备已超期未校准',
      body: '三个空气自动站的运维合同上个月到期，新合同还在走流程，校准台账空了两栏。第三方说再不续约就要停机，一年运维费{money}。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法办理短期运维保障并校准：按采购规则申请应急或延期合同，数据缺失风险如实上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟加快新合同并协商合法过渡服务：不绕采购承诺付款，已有设备按规范维持及标缺测；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报停机风险申请运维审批：按数据规范标缺测，等待合法合同安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指使运维方倒填校准日期：让运维方把校准记录日期往前填" }
      ]
    },
    {
      id: 'mee.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '断面水质达标率要报，两个断面连续三个月超标',
      body: '上级考核断面水质达标率，{place}有两个断面连续三个月超标。数据是自动站传的，改也改不了，只能写原因。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实报超标原因与整改时限：把两个断面的超标因子、上游污染源和已采取的工程措施一并写清，附整改时限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按主要来源制订分期整改：写明超标因子和主要来源，附整改计划；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报断面超标申请专题核查：真实报达标率，面源和点源原因依证据复核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "假称仪器故障排除超标数据：把超标月份的个别数据标成无效，说仪器故障" }
      ]
    },

    /* ==================== natres 自然资源 ==================== */
    {
      id: 'natres.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度土地供应计划要报，几个地块还在征拆',
      body: '明年的供地计划要报，列入的地块里有三个还没拆完，一个还涉及基本农田调整。报上去就要按时间供地，供不出来要问责。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按合法可供条件分年度与后备：按征拆进度把地块分成可供应、待征拆两档，只把能落地的列入年度计划，其余列后备；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟将征拆未完地块后排：仅在具备依法完成条件的时段列计划，不先承诺调基本农田；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交供地计划专项会审：附拆迁和基本农田限制，获批准后确定供地节点；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抢列基本农田地块等事后调规：把基本农田那块先报上去，等批了再调规划" }
      ]
    },
    {
      id: 'natres.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '巡查发现地里起了房，村里说「批过的」',
      body: '卫片图斑显示{place}一块耕地上新起了三间房，村干部说宅基地是批过的，但镇里查不到手续。{days}内要定性上报。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核审批卷并止违查假证明：调阅宅基地审批卷宗与用地现状，未批的先停工并下达责令改正，同步核查村级是否存在虚假证明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟加急调乡镇原始审批后核定：先让镇里把手续找出来，找不到就停工；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交宅基地手续争议审查：按实报告新建事实，不假定历史遗留，依法控制新增；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指导村里补假证明凑手续：让村里补一份证明，把手续做齐" }
      ]
    },
    {
      id: 'natres.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '登记中心积压件清不完，档案室已经堆到走廊',
      body: '不动产登记积压上千件，一半是历史遗留问题，档案室堆到走廊。要清就得加人，加人就要{money}，编办那边还没松口。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类清积压并报专班人费需求：把积压件按类型和成因分类，历史遗留的报专班研究，能办的开设专窗限时清零，人员经费写清需求；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟开专窗清简单件并列难件专项：不把难件无限挂起，单列核查期限和报审路径；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交增员经费与疑难件会审：按现行顺序依法办理，等待批准调整资源；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改难件状态踢出积压统计：把难办的状态改成「补正材料」，先退出积压统计" }
      ]
    },
    {
      id: 'natres.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '批而未供土地处置率要报，我们排在末位',
      body: '上级通报批而未供土地处置率，{place}排在末位。原因写「征拆未完成」，但同一批地块里有两块其实是企业没交出让金。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐宗列征拆欠缴并明确处置节点：逐宗说明原因，把企业欠缴的单列并启动催缴，征拆未完成的给出节点，附处置时间表；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分类报告并分期提升处置率：分类说明，承诺下季度提高处置率；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交处置统计差异专项审查：保留欠款地块，待口径审定再报率；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除欠款地块分母抬处置率：把两块欠缴的从分母里剔掉，把率算高" }
      ]
    }
  ];

  MORE4.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE4);
})(window.ST);
