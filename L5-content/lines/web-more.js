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
        { tier: 'great', mods: {}, text: '把群众常办的事列成清单，按清单定入驻部门和坐班频次，报政法委全会定下来，谁不来通报谁' },
        { tier: 'good', mods: {}, text: '逐家上门谈，先定三个高频事项的坐班表，其余事项设联络员' },
        { tier: 'pass', mods: {}, text: '先把牌子、台账、值班表做齐，检查来了能看' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让网格员顶上，对外就说各部门都入驻了' }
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
        { tier: 'great', mods: {}, text: '调转办单和签收记录，书面催办并要阶段进展，同步向举报人反馈受理情况，办结前每周跟一次' },
        { tier: 'good', mods: {}, text: '打电话催办，要一份书面进展，先给上级报「正在核查」' },
        { tier: 'pass', mods: {}, text: '按转办时限报「已转办」，等对方回复' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '让举报人自己去找公安，把线索从台账上销掉' }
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
        { tier: 'great', mods: {}, text: '退回重做，要求逐户走访并列出风险清单，把补偿和施工便道写进化解措施，报政法委备案后再开工' },
        { tier: 'good', mods: {}, text: '补一次沿线走访，把已反映的补偿问题写进报告，开工前开一次协调会' },
        { tier: 'pass', mods: {}, text: '在报告里加一句「存在个别诉求，已交办属地化解」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '照原报告签批，开工后的事开工后再说' }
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
        { tier: 'great', mods: {}, text: '先查是真没事件还是不会报，把上报口径和例子发到每个网格，抽三个乡镇现场带一遍，再报数' },
        { tier: 'good', mods: {}, text: '发通知要求补报，明确上报范围和时限，月底前汇总' },
        { tier: 'pass', mods: {}, text: '让各乡镇自己报个数上来，凑够台账要求' },
        { tier: 'poor', mods: { overreach: 1 }, text: '后台直接补录一批事件，把上报量做上去' }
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
        { tier: 'great', mods: {}, text: '逐案调纸质卷核对，缺失的限期补齐，把问题写成评查通报；同时推动扫描件与纸质件同步归档' },
        { tier: 'good', mods: {}, text: '要求一个月内补齐缺件，补不齐的说明情况，评查意见入卷' },
        { tier: 'pass', mods: {}, text: '口头提醒办案人注意，评查表上写「基本规范」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '自己复印几份材料塞进卷里，把评查表签了' }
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
        { tier: 'great', mods: {}, text: '调卷把裁判理由讲透，请援助律师一起接谈；确有困难的按救助程序启动，形成书面答复并跟踪回访' },
        { tier: 'good', mods: {}, text: '安排一次正式接谈，把程序讲清，记录诉求并转相关单位核实' },
        { tier: 'pass', mods: {}, text: '让接访人员按老口径答复「程序已终结」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让人把他劝回去，交代门卫下次别放进来' }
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
        { tier: 'great', mods: {}, text: '把投诉、评查、信访里暴露的问题反向推给各单位，要求对着具体案子写清单，报前逐条核' },
        { tier: 'good', mods: {}, text: '退回重报，给两个例子说明什么算问题，明确不得填「无」' },
        { tier: 'pass', mods: {}, text: '汇总成「未发现突出问题，持续加强教育」' },
        { tier: 'poor', mods: {}, text: '照各单位报的原样上报，附一句「已开展自查」' }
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
        { tier: 'great', mods: {}, text: '把调解员名单和坐班时间核一遍，选两个乡镇试点专职调解，卷宗按简易程序规范化，季度抽查' },
        { tier: 'good', mods: {}, text: '要求补记真实调解情况，组织一次业务培训，明确谁接案谁归档' },
        { tier: 'pass', mods: {}, text: '发通知要求加强调解工作，年底再看数' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让乡镇把卷宗补齐，数量凑到考核要求' }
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
        { tier: 'great', mods: {}, text: '要求会前把材料补齐并留出阅读时间，材料不齐的议题顺延；纪要按议定事项逐条写责任单位' },
        { tier: 'good', mods: {}, text: '电话催材料，会上把人事议题放到最后，纪要先写已定事项' },
        { tier: 'pass', mods: {}, text: '按老办法，会上口头汇报，纪要不写细节' },
        { tier: 'poor', mods: {}, text: '材料没到就先过，纪要按惯例写「会议同意」' }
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
        { tier: 'great', mods: {}, text: '按借调规定核期限和考核归属，超期的办延期或回岗，评优由借用单位出具实绩材料再议' },
        { tier: 'good', mods: {}, text: '要求借用单位出考核意见，本单位按意见签字，评优这次不给' },
        { tier: 'pass', mods: {}, text: '按往年签「合格」，评优由班子会定' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '给他签优秀，反正在外面也算本单位的成绩' }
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
        { tier: 'great', mods: {}, text: '按行业和风险把管户分类，高风险的实地核查，低风险的书面核查并留痕，巡查面按实际报' },
        { tier: 'good', mods: {}, text: '高风险户补下户，其余电话核查并记录时间与内容，巡查面如实报' },
        { tier: 'pass', mods: {}, text: '先按下户数报，剩下的申报期后补' },
        { tier: 'poor', mods: { overreach: 1 }, text: '台账上直接改成下户，反正没人来核' }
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
        { tier: 'great', mods: {}, text: '按一窗式规程当场要求补正，不能即时补正的移税源管理岗约谈核查，同时开一个临时窗口分流' },
        { tier: 'good', mods: {}, text: '指导他在自助区改申报，改完再办，明确今天必须补正' },
        { tier: 'pass', mods: {}, text: '先受理，让他明天补一张说明' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按申报数征税放行，差额后面再说' }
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
        { tier: 'great', mods: {}, text: '按征管法逐条核条件，不够条件的不批并书面说明；确有困难的指导其申请延期申报或分期，全程留痕' },
        { tier: 'good', mods: {}, text: '不受招呼影响，按条件审，不批的给书面答复' },
        { tier: 'pass', mods: {}, text: '先收下申请，报上级局定，自己不表态' },
        { tier: 'poor', mods: { corrupt: 1, overreach: 1 }, text: '批三个月，让他先把欠税压下来别进考核' }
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
        { tier: 'great', mods: {}, text: '按实际报，把未完成的逐户写清原因和下一步时限，同时复盘指标设置是否合理' },
        { tier: 'good', mods: {}, text: '成效按入库数报，另附未完成清单和计划' },
        { tier: 'pass', mods: {}, text: '把约谈户数当成效报，附一句「持续跟进」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按他们说的把在核户算进去，数字好看点' }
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
        { tier: 'great', mods: {}, text: '启动实地核查并调法人变更与资金流水，核查期间按规定调整领票额度，涉嫌虚开的移交稽查' },
        { tier: 'good', mods: {}, text: '先降版降量，约谈办税人核实经营，情况不清的暂停供票' },
        { tier: 'pass', mods: {}, text: '打电话问一下，没人接就先记一笔' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '有人打招呼就照发，出问题再说' }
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
        { tier: 'great', mods: {}, text: '先暂缓认定并回溯退税资料，把同址、同人、同批的户并案分析，涉嫌骗税的移交稽查并追缴' },
        { tier: 'good', mods: {}, text: '按程序认定，同时把退税异常户单独列出报上级' },
        { tier: 'pass', mods: {}, text: '按名单走完认定流程，退税的事不主动提' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先把认定做完，退税的事等别人发现' }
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
        { tier: 'great', mods: {}, text: '把规划依据、口径和过渡安排写成一张明白纸，开一次听证或座谈，逐条记录意见并按程序报批' },
        { tier: 'good', mods: {}, text: '发一张问答式说明，明确老证不受影响、新办按新规，安排专人接访登记' },
        { tier: 'pass', mods: {}, text: '先收材料登记，等规划批下来再说' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按老规先给几家把受理号排上，回头补个说明' }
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
        { tier: 'great', mods: {}, text: '固定证据立案查处，责令整改并补设标志，同时把这条街的零售户全查一遍，向学校和家长反馈' },
        { tier: 'good', mods: {}, text: '立案查处并责令整改，要求窗口张贴标志，通报市场监管协同' },
        { tier: 'pass', mods: {}, text: '口头警告一次，让他把标志贴上' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '收下罚款不开票，让他以后注意点' }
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
        { tier: 'great', mods: {}, text: '按规程办：过期的不予延续，符合新办条件的重新申请；同时把到期提醒做成短信+公示的常规动作' },
        { tier: 'good', mods: {}, text: '过期的一律重新申请，窗口把材料清单一次讲清，避免来回跑' },
        { tier: 'pass', mods: {}, text: '能补的就按延续办，写个情况说明' },
        { tier: 'poor', mods: { overreach: 1 }, text: '把日期往前提两天，做成按期申请' }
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
        { tier: 'great', mods: {}, text: '按实际报，同时顺着进货单追上线，把这一起做成链条案；对本地零售户开展一次进货渠道排查' },
        { tier: 'good', mods: {}, text: '如实报数，把上线线索移送，本地零售户抽查一轮' },
        { tier: 'pass', mods: {}, text: '按查获数报，说明案件在办' },
        { tier: 'poor', mods: { overreach: 1 }, text: '把库存清理出来的都算成查获，数字凑够考核线' }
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
        { tier: 'great', mods: {}, text: '按无证经营烟草制品立案，查清烟叶来源，联合市场监管和乡镇把集市摊位一并整治，宣传一次' },
        { tier: 'good', mods: {}, text: '现场取证、责令停止销售并依法处理，通知乡镇加强集市巡查' },
        { tier: 'pass', mods: {}, text: '让他收摊，登记一下了事' },
        { tier: 'poor', mods: {}, text: '看是老人自种，说两句就走' }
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
        { tier: 'great', mods: {}, text: '按内管规程核查订单、配送和落地扫码记录，约谈当事人并调监控，属实的按规定处理并上报' },
        { tier: 'good', mods: {}, text: '调三单核对，约谈两名客户经理，要求书面说明' },
        { tier: 'pass', mods: {}, text: '让客户经理自己核一下，报个说明上来' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '让先进那位把记录改过来，别影响评优' }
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
        { tier: 'great', mods: {}, text: '把已核实的事实、正在做的处置、下一步安排三段写清，请相关部门书面确认，口径统一后再发布' },
        { tier: 'good', mods: {}, text: '先写已确定的部分，涉纠纷的一句只说「正在依法处理」，会上不设提问' },
        { tier: 'pass', mods: {}, text: '把这一句删掉，发布会照开' },
        { tier: 'poor', mods: { overreach: 1 }, text: '写成「已妥善解决」，先把场子撑过去' }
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
        { tier: 'great', mods: {}, text: '督促教育、市场监管当天到场核查并公布进展，把处理结果和整改措施一并发布，同步回应家长关切' },
        { tier: 'good', mods: {}, text: '要求教育局两小时内给出核查情况，统一口径后由官方账号回应' },
        { tier: 'pass', mods: {}, text: '让教育局自己发个说明，宣传部不介入' },
        { tier: 'poor', mods: { overreach: 1 }, text: '找平台把帖子处理掉，压下去就没事了' }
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
        { tier: 'great', mods: {}, text: '改抽查为定点检查，选三个分拣中心现场开箱，把发现问题如实记录并通报企业整改' },
        { tier: 'good', mods: {}, text: '要求补一次实地检查，明确记录要素，报数前先看照片和登记表' },
        { tier: 'pass', mods: {}, text: '把记录汇总上报，附一句「持续开展」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让邮政管理把记录改得像样点再报' }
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
        { tier: 'great', mods: {}, text: '按点位列出问题清单和责任单位，明确整改时限，能当天改的当天改，改不了的如实报并说明' },
        { tier: 'good', mods: {}, text: '把三个明显问题交办下去，测评前再走一遍' },
        { tier: 'pass', mods: {}, text: '给各点位发通知，让他们自己对照标准整改' },
        { tier: 'poor', mods: { overreach: 1 }, text: '测评那两天安排人守着，别让测评组走到那边去' }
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
        { tier: 'great', mods: {}, text: '一次性告知补正，要求重做节能专篇并说明数据来源，补正期间不计入办理时限，同步函告行业主管' },
        { tier: 'good', mods: {}, text: '书面要求补正节能材料，明确补正时限，其余材料先审' },
        { tier: 'pass', mods: {}, text: '让他们改两个数字再报，先把件办了' },
        { tier: 'poor', mods: { overreach: 1 }, text: '照现有材料核准，节能的事后面监管再说' }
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
        { tier: 'great', mods: {}, text: '立即要求停工，把情况书面报政府和自然资源部门，明确手续齐备前不得复工，纳入项目台账跟踪' },
        { tier: 'good', mods: {}, text: '现场下达停工告知，函告自然资源和住建，等手续办理' },
        { tier: 'pass', mods: {}, text: '口头提醒一下，让他们抓紧办手续' },
        { tier: 'poor', mods: {}, text: '当作没看见，反正备案是齐的' }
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
        { tier: 'great', mods: {}, text: '带监测员到市场实地采价，按品种规格重新核，把采价方法和时点写清，周报附采价记录' },
        { tier: 'good', mods: {}, text: '要求重新采价并附现场照片，本周报数按实际改' },
        { tier: 'pass', mods: {}, text: '提醒监测员注意，本周先按老数报' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让监测员随便调几个数字，看着像真的就行' }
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
        { tier: 'great', mods: {}, text: '按质疑处理程序暂停招标，逐条核资质条件的必要性，删除不合理条款后重新公告' },
        { tier: 'good', mods: {}, text: '要求招标人书面说明理由，理由不成立的修改文件' },
        { tier: 'pass', mods: {}, text: '让招标人自己答复质疑，发改不介入' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '维持原文件，帮招标人把质疑挡回去' }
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
        { tier: 'great', mods: {}, text: '按「三保」优先序排支出，工资和基本民生先保；专项资金挪用一律不开口子，同时向上级申请调度资金' },
        { tier: 'good', mods: {}, text: '先保工资发放，公用经费按进度分批拨，专项资金不动' },
        { tier: 'pass', mods: {}, text: '先挪一笔专项资金把工资发了，下个月再补回去' },
        { tier: 'poor', mods: { overreach: 1 }, text: '延迟几天发工资，等转移支付到账' }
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
        { tier: 'great', mods: {}, text: '逐个项目排工期和支出节点，确实无法支出的按规定申请调整用途，同时把进度慢的原因如实上报' },
        { tier: 'good', mods: {}, text: '按项目列支出计划，能支的先支，不能支的书面说明' },
        { tier: 'pass', mods: {}, text: '先按工程进度凭证把账面支出做上去' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让项目单位先把钱付给施工方，再原路借回来充支出进度' }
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
        { tier: 'great', mods: {}, text: '按实际使用情况调整自评等级，把闲置原因和整改要求写进评价报告，与下年预算安排挂钩' },
        { tier: 'good', mods: {}, text: '要求重做自评，附设备使用记录，评价等级下调一档' },
        { tier: 'pass', mods: {}, text: '按自评结果汇总，备注一句「部分设备待投入使用」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让他们把设备先搬出来摆好，拍照留档就行' }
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
        { tier: 'great', mods: {}, text: '暂停采购并复核需求参数，认定指向特定品牌的删改后重新采购，同时把情况报监管部门' },
        { tier: 'good', mods: {}, text: '要求采购人说明参数依据，说不通的修改后重招' },
        { tier: 'pass', mods: {}, text: '提醒下次注意，这次按结果办' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '照合同付款，别节外生枝' }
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
        { tier: 'great', mods: {}, text: '把抽查记录和通话记录一并报政府领导，通报到乡镇并要求书面说明，同时把抽查改成不定期' },
        { tier: 'good', mods: {}, text: '通报批评三个乡镇，要求补报值班安排并说明原因' },
        { tier: 'pass', mods: {}, text: '打电话提醒一下乡镇办主任，别写进通报' },
        { tier: 'poor', mods: { overreach: 1 }, text: '把台账改成「已抽查，情况正常」' }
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
        { tier: 'great', mods: {}, text: '逐件核实进展，属实的照实报，未办的书面向领导说明原因和补救时限，纳入下月督办清单' },
        { tier: 'good', mods: {}, text: '如实报「部分完成」，附未办事项和新时限' },
        { tier: 'pass', mods: {}, text: '按各单位报的汇总，写「正在推进」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '自己替两家写一段进展，先把件结了' }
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
        { tier: 'great', mods: {}, text: '按事项定主办单位，把退文理由逐条对回去，缺什么材料一次讲清，明确办理时限' },
        { tier: 'good', mods: {}, text: '指定一家主办，其余配合，重新走一遍并附材料清单' },
        { tier: 'pass', mods: {}, text: '把三家的意见附在请示后面，一起报领导定' },
        { tier: 'poor', mods: {}, text: '退回承办单位，让他们自己去找部门协调' }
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
        { tier: 'great', mods: {}, text: '按条例分类处理：可公开的公开，涉商业秘密的书面征询第三方意见，答复里逐项说明理由和救济途径' },
        { tier: 'good', mods: {}, text: '先公开出让公告和结果，涉企业材料的征询后再定，按期书面答复' },
        { tier: 'pass', mods: {}, text: '以「涉及商业秘密」为由整体不予公开' },
        { tier: 'poor', mods: { overreach: 1 }, text: '拖着不答复，等他超期了自己放弃' }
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
