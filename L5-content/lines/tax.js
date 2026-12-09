/* ============================================================================
 * L5-content/lines/tax.js —— 税务条线
 * ----------------------------------------------------------------------------
 * 依据：P0296（第 7 条）——税收与社会保险费征收、纳税服务、税务稽查。
 *   垂直管理，不随地方块块任免，岗位数量少、口径专业，部门核心度一般档。
 *   社保费由税务征收，基金收支管理归口人社。
 *   主办典型：重点税源与减税降费落实、偷逃税稽查、社保费划转征收。
 *
 * 本线的味道：条条管理、垂直人事，地方上说得上话却管不着人。
 *   ① 数字就是立场：重点税源、减免台账、社保费对账，一笔一笔都要能对上
 *   ② 减税降费是政治任务，落实不到位比收不上税更麻烦
 *   ③ 稽查权在手，说情的多半是企业背后的地方关系，最难驳
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'tax',
    name: '税务',
    tier: '一般',
    depts: ['税务局', '税务分局'],
    clusters: ['commerce_soe', 'statistics', 'office_affairs'],
    note: '垂直管理的条条部门：重点税源、减免落地、稽查与社保费划转，数字和口径就是全部政治'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'tax.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要重点税源名单，几户大户数据对不上',
      body: '省局要重点税源监控名单，一户纳税大户的账面数和申报数差着一截。分局让你{days}内把差异查清，写个说明一起报，含糊过去日后要对账。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清税源申报与账面差额：调申报表、财务报表和发票数据逐项比对，差异逐笔写明原因，附说明一并报省局；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列申报数和待核差额：正式名单按有效申报数据列示，存疑差额附表说明并续报核查，不抹平；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交重点户数据复核：附财务、申报和发票对照，报主管审核差异口径后报送；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抹平差异隐瞒税源风险：把差异抹平，按申报数直接报，别多事" }
      ]
    },

    /* --- C4 审批执行（科员：纳税服务窗口）--- */
    {
      id: 'tax.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '小店来问能减哪几项，窗口答得前后不一',
      body: '一家小店来问今年能享哪几项减免，前台说的和公告上写的不一样。老板拿着一沓材料，问到底按哪条办，后面还排着几个人，都在听。 领导要求{days}内报到。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按适用减免政策当场核办：把适用条款逐条对着公告讲清楚，能当场办的办，办不了的给一张清单写明材料和对口人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟收件核政策后预约明确答复：留下电话，回去核一遍政策再答复，先把材料收下；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交窗口政策口径复核：登记材料和公告分歧，报业务主管核实后按期限答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给纳税人自行查政策拒绝辅导：说不清楚，让他自己上网查或者去问别的窗口" }
      ]
    },

    /* --- C7 结果回写（科员：数据回写与对账）--- */
    {
      id: 'tax.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保费划转后头一个月，两边的数对不平',
      body: '社保费改由税务征收的头一个月，{days}内要出对账单。人社那边报的参保人数比系统里多出一截，两边都说自己的数没错，谁先改都得有人担着。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "拟逐人对账并会签社保费差额：把人社的参保明细和税务征收明细逐条比对，差异列出清单，两家会签确认后出对账单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按已确认征收数出暂行对账说明：差额单列发人社复核，未一致部分不认作已核平，后续更正留痕；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交跨部门对账争议会审：附参保及征收明细，依法明确口径和补录责任再出正式对账单；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "搁置差额拒绝协调出账：两个数都不动，先拖着，等上级来问再说" }
      ]
    },

    /* --- D2 前置把关（分管副职：政策落实方案）--- */
    {
      id: 'tax.D2.a', affair: 'supervisory', phase: 2, roles: ['D'], size: 1, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政策说是都落地了，还有企业没享到',
      body: '上级要减税降费落实情况报告，系统筛出一批应享未享的企业，有的不知道政策，有的怕招来查账不敢申请。分管让你拿个方案，把该退的退到位。 领导要求{days}内报到。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐户辅导依法落实应享优惠：把应享未享名单分解到各分局，逐户上门辅导，退税走绿色通道，进度按周通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中提醒并重点电话帮办：给名单上的企业群发提醒，重点户电话通知，月底前办完大部分" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交应享未享清单督办：分列缺材料、未知政策和系统原因，报主管审定分局任务及合法办理路径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去应享未享虚报全面落实：把报告写得漂亮，说政策已全面落实，名单的事不提" }
      ]
    },

    /* --- D5 监督检查（分管副职：稽查定案）--- */
    {
      id: 'tax.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '稽查查出一户虚列成本，老板托人递了话',
      body: '一户商贸企业把成本和费用做虚了，票流、货流对不上，涉及税款{amount}。案子还在审理，老板已经托人递话，说愿意补税，只求别移送公安。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按完整证据依法处罚移送并报说情：按证据链定案，该补税罚款的依法处理，涉嫌犯罪的坚决移送，说情的登记在案一并报纪检" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补核真实整改后依法裁量：符合条件时适用合法从轻幅度，补税滞纳金照规办理，涉嫌犯罪仍移送，不以低罚换结案" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交涉税案审理复核：附票流货流证据及说情记录，按程序审核补税、处罚和移送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "越过审理压卷照顾说情企业：接了他的话，越过审理程序自己拍板压卷，等风头过去做结案处理" }
      ]
    },

    /* --- M3 决策拍板（正职：欠税处置）--- */
    {
      id: 'tax.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '欠税大户要不要查封账户，会上争得厉害',
      body: '一户欠税企业账上没钱，厂房还在。查封能保住税款，可一停产就是上百号人没活干，地方上也会来问。班子成员分成两派，等你拍这一下。 领导要求{days}内报到。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核资产并采取比例适当的保全追缴：核清欠税及资产，符合法定条件的延期、担保或强制措施按权限审批，兼顾税款和持续经营" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法安排延期缴税并核验履行：只对符合条件事项报有权机关批准延期，配套合法担保和跟踪，未获批不擅自签分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交欠税资产处置集体审核：列明停产影响、资产及法定措施条件，依法决定追缴路径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按说情暂放欠税不依法追缴：谁来说情就放一放，税款的事以后再说" }
      ]
    },

    /* --- M6 监督问责（正职：内部违纪核查）--- */
    {
      id: 'tax.M6.a', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '举报说有人给被查企业漏了口风',
      body: '举报说辖区一户企业被查前收到风声，把账重做了。线索指向一名老税管员，跟那家企业打了多年交道。上级要{days}内报初核结果，不能拖。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查税管员泄密与账目变化：保全检查知情范围及资料，依法调取可用记录，属实移交纪检，不属实依法澄清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重核企业证据并独立调查泄密：先查账目是否被改，人员泄密线索由监督部门办理，避免相关税管员自查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交泄密举报监督核查：登记线索和检查时序，报主管及纪检审查，不先给涉事人递话" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "通风报信让老同志抹平泄密证据：跟老同志通个气，让他自己想办法把事抹平" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：测评与整改）--- */
    {
      id: 'tax.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '满意度测评回访，抽到的企业不接电话',
      body: '上级委托第三方做纳税人满意度测评，抽中的企业一半不接电话，接了的几家直说手续太繁。{days}内要出情况说明，分数太低会影响全局考核。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实反映测评意见并落实服务整改：测评由第三方独立执行，本部门另做自愿服务回访，不教答案、不替换抽样对象" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中改手续后做中立回访：组织一次回访，把意见集中的几项先改" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交第三方测评联络困难说明：如实报告未接电话及意见，是否补联系由测评规则决定，部门不操控样本" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "找关系企业替被抽户答问卷：找几家关系好的企业替抽中的户答问卷" }
      ]
    }

  ], 'tax');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
