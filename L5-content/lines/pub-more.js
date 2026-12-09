/* ==========================================================================
 * L5-content/lines/pub-more.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([
{
      id: 'pub.C1.c', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '夜间最低在岗人数要报，今晚就要',
      body: '上级下来摸底，要求各单位报一组「夜间最少在岗人数」。各所（分局）都说自己人不够，报少了怕显得不重视，报多了又怕以后就按这个数下指标、查在岗。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实警情测算夜间最低保障：分开在岗、备勤和出警，以实际需求提出排班意见；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按近两年实际排班报口径：侧重既有可用人员，缺口单列而不重新倒推需求；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定夜间警力统计口径：附各所原报和真实排班，未核部分不算已到岗；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照抄各所虚高自报数：不核实实际在岗和备勤，直接相加装保障充足" }
      ]
    },
    {
      id: 'pub.C1.d', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '执法记录仪要不要写进明年的项目盘子',
      body: '队里三十多台执法记录仪，电池撑不到一个班，有两台录到一半就黑屏。年底报项目库，写进去怕列上了也没钱，不写明年还是这些机器。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按执法风险申报更新与周转方案：把故障台数、影响过的案子和维护缺口算清，按执法规范论证，连备用机周转方案一起报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批更新故障机保留其余维修：附故障与缺录证据，先保必要执法记录能力；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交记录仪更新项目论证审议：据实列设备缺口和预算，审定前不虚减费用凑审批；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒报故障推中队自行凑设备：不报了，让各中队自己想办法凑" }
      ]
    },
    {
      id: 'pub.C1.e', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{place}那条街的乱点，要不要报成明年的整治项目',
      body: '{place}的{subject}问题，派出所一年出警几十趟，抓了放、放了抓。街道说要报个明年的整治项目，要人给钱；也有人说年年报、年年整，整完还是这样。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核反复根源并定打防验收方案：先把{place}{subject}反复的根子摸清，定出打防措施和验收口径，再按需要报项目，不搞一次性突击；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟试点重点乱点再分期扩整治：先核合法处置措施与人员需求，以真实成效决定规模；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交街区整治项目可行性审查：附出警与反复问题，获批后再安排资源；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚设百日造势活动掩盖治理空转：报个「百日整治」，声势做足，年底总结也好写" }
      ]
    },

    /* --- C4 审批执行 --- */
    {
      id: 'pub.C4.c', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '行政案卷明天送评查，缺一份告知笔录',
      body: '一起{subject}的治安案件，处罚决定书、送达回证都在，就是当初的告知笔录没让当事人签。当事人已经回外县了，电话里说「你们自己看着办」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核告知过程并据实补正：录音邮寄核原事实，不以事后补签冒充事前告知，重大瑕疵报依法纠正；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留瑕疵说明并申请专项复评：原件录音回执完整入卷，不重造当时告知记录；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺签告知合法性审查：附民警说明和真实送达资料，待承办负责人审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抽走缺签笔录掩盖告知瑕疵：把这份笔录抽出来不放卷，评查看的是目录" }
      ]
    },
    {
      id: 'pub.C4.d', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '执法记录仪的视频，硬盘满了导不进去',
      body: '队里的视频都存在一台旧电脑上，现在提示空间不足，新的导不进去。按规定要存满{days}，这台机器连一周的都装不下。谁也不敢删，删了万一有案子要调就说不清。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟申请存储并依法备份全部应存视频：写报告要存储，同时把涉案件视频先拷到移动硬盘，按案件号标清；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分流涉案视频并按期限清理已到期资料：先把涉案件的视频单独拷出来，日常巡逻的按{days}存满到期再删；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定存储扩容与保管方案：未到保存期限资料不删，按程序借合格介质过渡；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意删最老视频腾空间：不核法定保存期和案件关联，毁掉可能证据" }
      ]
    },
    {
      id: 'pub.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '人要不要送所，医院证明上写着「建议进一步检查」',
      body: '一起{subject}的行政拘留，手续都齐了，就差送所。拘留所先看了材料，说这份诊断证明是两天前开的，人现在还在办案区等着，家属在门外。',
      slots: { subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核健康条件后依法决定送所：安排正式检查，按结果报有权负责人审定送拘或合法替代；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调家属陪同正规检查再报处置：全程安全交接留痕，未查明前不送拘；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交拘留执行健康资格审查：原诊断和拘留材料一并报告，等待法定核定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "隐去待检查证明强送拘留所：证明往卷里一塞，人先送进去，所里不收再说" }
      ]
    },
    {
      id: 'pub.C4.f', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '{person}来办暂住登记，材料少一样',
      body: '{person}在城里干了三年活，来办暂住登记，租房合同是手写的，房东电话打不通。窗口后头排着二十来号人，对方说厂里明天就要这个证明，没有进不了门。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实核居住情况后依法登记：让他写个居住情况说明，社区民警当天上门核一次，先把登记办了；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟容缺登记并核替代居住证明：让他补一份居住情况说明或水电票据，能证明就当场办，不能就给受理单；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交居住材料补正审查：出具一次告知和受理记录，按法定期限核准；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求重复签合同拒查居住事实：让他回去找房东重签一份，下回再来" }
      ]
    },

    /* --- C5 要素与资金配置 --- */
    {
      id: 'pub.C5.c', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '协辅警的冬装到了，采购手续还没走完',
      body: '{amount}的协辅警冬装，厂家说货已经在路上，让先签收。采购单子还在走流程，签收单上没有验收人，财务说这样入不了账，货又没地方放。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补齐合法采购验收手续再入库：让厂家暂缓发货，把采购流程和验收人明确到位，签收、验收、入库三单齐了再入账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟暂存待验货物并按程序核清单：保留所有权与待验状态，不先认验收或支付采购款；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定未审批货物接收方案：记录在途和仓储缺口，待有权负责人确定合法处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "冒填验收人放行冬装采购入账：先签收，验收人那一栏自己填个名字" }
      ]
    },
    {
      id: 'pub.C5.d', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '值班室的空调坏了，修一下要{amount}',
      body: '值班室那台空调不制冷，值夜班的人都在走廊里坐着。修理报价{amount}，后勤说这笔得走维修基金，最快下个月。有人说先从值班费里垫上。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟统筹申报设备维修：走维修基金报，同时把几间屋的坏设备一起列清单，一次修完；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批申报维修：先将值班室空调列入维修基金，其他设备另排批次，等待期间协调可用房间值班；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报急修申请：将高温值班情况及维修报价报后勤审查，待经费渠道确定后办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "挪用值班补助修空调：未经批准扣留值班费支付维修款，让值班人员自行承担缺口" }
      ]
    },
    {
      id: 'pub.C5.e', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '扣押的车停在停车场，停车费已经{amount}',
      body: '一起{subject}的案子，扣押的三辆车停在指定停车场，{amount}的停车费没人认。停车场催了两回，说再不结就不让提车，案子的处理还没下来。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法处理扣押车辆并结清费用：按涉案财物管理规定走，停车费列入办案经费，同时催办案期限，能返还的尽快返还止损；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟转入低成本保管：经办案部门确认保管要求后协调合规停车地点，结清既有费用，减少后续支出；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请审查费用承担：将停车协议、扣押期限和计费明细报办案负责人及财务审核，按意见办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "篡改停车记录压低费用：让停车场把停车时间往前少记几个月，费用压下来先把车提了" }
      ]
    },
    {
      id: 'pub.C5.f', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '办案的{amount}报销单，票和事对不上',
      body: '{dept}报来{amount}的办案支出，有几张油票的日期在出差单之前，还有两顿饭没有陪同人员。经办人说都是当时急，票是后来凑的。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实实际支出后重报：逐笔核出差审批和行程，票事不符的剔出来，让{dept}按实际重报，把报销审核环节补上；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分笔办理真实支出报销：票据与行程相符的单独申报，存疑支出退回核实，避免整批款项滞留；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回报销材料待核：列明票事不符项目及缺失证明，报财务负责人审核，补齐真实依据后再办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放行不实报销：看着差不多就签了，反正总额没超" }
      ]
    },

    /* --- C7 结果回写 --- */
    {
      id: 'pub.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '去年的案卷还堆在地上，督察要看目录',
      body: '去年的{subject}案卷堆在档案室地上，卷宗号编到一半就断了。督察组下周来看执法规范化，要求「一案一号、有目录、调得出」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟重编案卷目录并落实保管：按一案一号把{subject}案卷重排，缺号追到办案人补齐，做出调得出的目录并落实专人保管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟整理在办及待查案卷再分批归档：先完成督察涉及案件的一案一号目录，其余按真实清单分批整理并说明进度；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报案卷整理计划：将缺号、缺卷及保管问题如实列明，申请安排责任人和整理期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐藏未整理案卷逃避督察：把近两年的挑出来摆好，其他先锁进里屋" }
      ]
    },
    {
      id: 'pub.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '治安案件的月报数，两边对不上',
      body: '这个月报上去的{subject}案件数是系统导的，纸面台账多出十几起，是所里「先登记、后补录」留下的。上级要抽查数据一致性，法制让你先讲清楚。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐案核实并纠正月报差额：两套数逐案对，差额写明是补录还是漏录，一并报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列系统数与待核数：已核实系统数据先报，纸面差额单列为待核记录，核实后申请补报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请法制复核统计口径：附两套台账及差额清单，待审核明确后按规定更正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报案件整数掩盖差额：报个大概的整数，抽到再说" }
      ]
    },
    {
      id: 'pub.C7.e', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '{person}投诉出警慢，三天内要答复',
      body: '{person}说派出所出警慢，打了三次电话才来人。出警记录上写的是「接警后十分钟到达」，对方说自己等了四十分钟，还拍了视频。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清接处警时序并提出整改：调接警单、出警记录和记录仪视频逐项对时间，慢在哪一环写清楚，向{person}如实答复并问责到人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟办理个案纠正：核实本次迟延事实后如实答复并提出补救，排班制度问题另列专项检查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转交投诉核查：登记视频及投诉诉求，报督察或主管部门调查，在期限内告知办理进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造合规结论压下投诉：回一句「经核查，出警符合规定」结案" }
      ]
    },

    /* ======================= D 分管副职 ======================= */
    {
      id: 'pub.D1.c', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '要不要立个「接处警回访」的规矩',
      body: '群众对接处警不满意，多半是事后没人回话。有人提议搞回访，每起警情办完打个电话；也有人说警力本来就紧，再加一道活没人干得动。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "试点接处警回访并评估推广：先挑一类警情试一个月，把回访记录和处警量一起看，再定铺不铺开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行重点警情回访：优先回访矛盾未化解及投诉警情，减少全面回访负担，同时公开回访范围" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交回访制度审议：将警力测算、回访职责和试行方案报局内会议，获审定后启动" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发布空转回访制度推卸责任：文件宣称每起回访，却不配人员和记录要求，投诉时归责内勤" }
      ]
    },
    {
      id: 'pub.D1.d', affair: 'service', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{place}的乱点，要不要单独立项整治',
      body: '{place}的{subject}问题反复出现，派出所报了两回，都是「整治—好转—再反弹」。现在所里提议干三个月，要从{dept}抽人，还要一笔经费。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按反弹原因立项整治：先把{place}{subject}反弹的根子查清，定出打防一体的措施和退出标准，再从{dept}抽人、按需报经费" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展限范围试点整治：集中治理{place}最突出的{subject}点位，按批准额度安排警力经费，评估后再扩面" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审议整治立项：将反弹证据、抽调需求及经费测算报局内研究，日常巡查继续开展" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚设整治项目制造声势：立项挂名却不落实措施，拿宣传活动充当治理成果" }
      ]
    },
    {
      id: 'pub.D2.b', affair: 'executive', phase: 2, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true },
      title: '拘留审批表缺一份证据，人在办案区等着',
      body: '一起{subject}的案子，拘留审批表引用的一份证人证言还没做，办案民警说「人就在外头，签个字的事」。法制那边已经下班，人再不放就得变更措施。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法补证并控制强制措施期限：证言没做完不签，让民警立即补做并同步报法制审核；时限内做不完就依法变更措施，不拿审批换时间" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法变更措施再补证：现有证据不足即变更措施，继续调查证言，避免为补材料延长限制人身自由" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回拘留审批待审：列明缺失证言报法制审核，时限届满依法处理，不以待审拖延放人" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "抢签拘留审批后补证：先把审批签了，证言明天补上，反正补得上" }
      ]
    },
    {
      id: 'pub.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '有人托关系来说{subject}这个案子',
      body: '一起{subject}的治安案件，处理意见还没定，就有人找上门，说当事人是{org}的，能不能「从轻处理」，愿意多赔钱、写谅解。卷里的伤情鉴定是轻微伤。',
      slots: { subject: { kind: 'word' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按法定情节处理并报备说情：按伤情和情节定性，赔偿谅解只作从轻情节入卷，把说情情况向纪检报备，对{org}明确答复按法办" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法选择调解处理：限于依法可调解的案件核实自愿赔偿和谅解，达成协议后按法定程序结案，拒绝说情改定性" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交法制审核处理意见：把伤情、赔偿谅解及说情记录一并送审，审定后依法告知" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "接受财物替关系人降档处理：收了这顿酒和两条烟，处理往下压一档" }
      ]
    },
    {
      id: 'pub.D4.c', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '一个案子两种定性，两个中队谁也不让',
      body: '同一批{subject}的案子，一中队按治安案件办，二中队说够刑事。两边都把卷抱到你这里，各自的理由都站得住，谁先改口谁就等于认自己办错了。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一证据审核并依法定性：把两中队的卷和证据一并送法制审核，按证据定性和管辖，该并案的并案，定完统一口径" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分案处理不同证据事项：可独立认定的事实分别依法处理，涉刑线索移送或立案，关联证据统一保全" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交法制会审：将两中队证据和分歧书面报审，未定性前依法管理人员及财物" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压成治安案件掩盖刑事责任：让两边各让一步，先按治安结，后面再说" }
      ]
    },
    {
      id: 'pub.D4.d', affair: 'clerical', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '这个案子该移送，还是自己罚了算',
      body: '一起{subject}的案子，往下查够得上刑事，但人已经拘了、材料也齐了。移送过去要重新走一遍，还得跟检察院对口径；所里说「罚一笔结了，省事」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法完成涉刑移送：按够罪标准审证据，该移送的{days}内移完，移送清单和卷宗目录一次做齐，不移的写明理由经法制审核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分流办理独立行政事项：涉刑事实依法移送，能够独立处理且不重复处罚的行政事项留本部门办结" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请法制审查移送标准：请法制先出个书面意见，按意见办，留好记录" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "用行政罚款代替刑事移送：按行政案件罚一笔结案，刑事那条线不碰" }
      ]
    },
    {
      id: 'pub.D5.c', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '经费只剩一半，加班补助还发不发',
      body: '年度经费剩{amount}，协辅警的加班补助按季发要两倍。有人说去年就答应过，不发人心就散；财务说超了得走特批，特批不一定批得下来。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "核清补助欠款并申请资金：先按实际班次核清应发数，保一线值班的，差额走特批并如实说明，把发放标准和账目向大家公开" },
        { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "分期清偿应发补助：按核实班次确认全部应付款，经批准安排分期支付和缺口申请，不削减已经形成的待遇" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报补助资金缺口：将应发数、可用经费和特批申请提交财务及局内审议，向人员如实告知进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚假承诺发放补助拖欠款项：明知资金无着仍承诺按期发放，拖到明年且隐瞒欠款" }
      ]
    },
    {
      id: 'pub.D5.d', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '{amount}的装备要定供应商，有人找上门',
      body: '{amount}的{subject}装备要定供应商，三家报价差得不多。其中一家托人带话，说「事成之后按老规矩」，还提了前年合作过的那个项目。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "公开采购并报告说情：按程序公开比价、参数不提前透露，把托人说情的情况报纪检，与{org}的接触一并记录在案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择公开竞争的标准装备：采用满足警务需求的通用参数，降低定制功能投入，按采购程序评审供应商" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交采购办审核方案：封存报价及说情记录，由采购部门审查参数和程序后组织采购" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "泄露参数帮助关系供应商中标：给这家透个参数，让他把价压一点，事后再谢" }
      ]
    },
    {
      id: 'pub.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '值班的有人在备勤室睡着了，督察拍了照',
      body: '督察通报下来了，照片上是{dept}的一名民警，夜里两点躺在备勤室。所里说那天连着出了三个警，人实在撑不住；通报要求三天内报处理意见。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "核实失职责任并调整连续排班：如实报当晚警情、排班和警力缺口，按规定处理到人，同时把{days}内的排班调整报上去，别让连班再出现" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理个案并试行轮休：依法区分违纪与合理备勤休息，先在高负荷岗位试行轮班，记录保障效果" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交督察复核处理意见：附当夜警情、排班和休息规定，申请审查事实及责任，按期报进度" },
        { tier: 'poor', mods: {}, attr: { sub: -0.5 }, decide: 'improper', text: "歪曲备勤事实掩盖失职：说成「短暂休息、随时能出警」，把事糊过去" }
      ]
    },
    {
      id: 'pub.D6.d', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '一起执法投诉，所里想内部消化',
      body: '{person}投诉民警在{subject}的处置中动手，身上有抓痕照片。所里说现场没开执法记录仪，只有两个协辅警在场，问能不能在所里调解掉。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "移交督察调查并封存证据：登记{person}投诉，保全监控和证人材料，按程序调查涉嫌违法执法行为" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调依法救济并接受调查：在不影响督察取证的前提下说明赔偿救济途径，推动损害补救，调查处理另行进行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转交投诉材料待独立核查：将抓痕照片、缺失记录和在场人员名单报督察，不由涉事所自行定结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "支付私了款压下执法投诉：让所里赔点钱私了，别往上捅" }
      ]
    }

  ], 'pub');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
