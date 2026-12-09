/* ============================================================================
 * L5-content/lines/transport.js —— 交通运输线（3.5.7 第 18 条 / P0307）
 * ----------------------------------------------------------------------------
 * 依据：P0307 综合运输体系规划协调、公路水路建设与养护、交通工程建设质量安全、
 *       道路运输与城市客运（含网约车等新业态）行业管理、交通行政执法。
 * 主办典型：道路客运安全责任事故整改与追责、「四好农村路」建设与配套资金、
 *           客运出租与网约车行业整治及群体性诉求、治超联合执法与源头管控、
 *           路网保通保畅与重点物资运输。
 *
 * 本线的味道：路在脚下，责任在纸上。班线一停，村里老人就没车；护栏一天不装，
 *   事故就多一分；治超台账对不上，板子最后打在谁身上说不清。
 *   ① 事故与整改（客运安全、临水临崖路段）
 *   ② 建设与配套（农村公路、养护资金、项目排序）
 *   ③ 行业管理与执法（网约车、治超、裁量尺度）
 *
 * 8 张：C×3（C1/C4/C5）、D×2（D1/D2）、M×2（M3/M5）、E×1（E5）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'transport',
    name: '交通运输',
    tier: '重要',
    depts: ['交通运输局', '交通局'],
    clusters: ['transport', 'urban', 'office_affairs'],
    note: '路上出事、路上要钱：客运安全的追责与整改、农村公路的配套与排序、网约车治超执法的尺度与人情'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'transport.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'transport',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '网约车司机结伴来反映平台抽成，让先把情况摸清',
      body: '一群网约车司机结伴到局里，说平台抽成涨了、合规车辆又接不到单，要求给个说法。主任让你{days}内把诉求条目、涉及平台和司机人数摸清，别只听一家的。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类核实司机诉求和平台数据：把诉求分成抽成、合规、社保几类逐条记，同时调平台近几个月的派单数据核对，形成书面情况报分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟汇总实名诉求再核平台：形成司机签字的分类材料，紧迫事项先报，平台派单和费率数据另列核查计划；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记群体诉求提交主管研判：保留材料和涉及平台清单，提请明确抽成、合规及社保事项的承办分工；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借材料不全拒绝受理司机诉求：让司机自己写材料，说材料不全没法受理" }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'transport.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '通村班线停运半个月，村里老人出行没了着落',
      body: '跑{place}的通村班线车主嫌不挣钱停了车，村里老人赶集看病没了着落，来局里问了好几趟。许可到期要换证，可沿线路段还在修，安全通行条件核不过，{days}内得给个答复。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核验道路安全协调合法复班：会同养护交警核查通行条件，满足安全与许可要求后组织复班，不能满足则安排合规替代出行；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟安排合格运力走安全替代路线：协调临时合法班次避开未修路段，原许可及施工问题继续核查，承担绕行成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交班线延续和安全条件审查：附现场路况、群众需求及替代方案，期限内依法书面答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借安全不足退件推掉出行协调：把申请退回，注明「安全条件不具备」，让他们过完年再来" }
      ]
    },

    /* --- C5 要素与资金配置（科员：台账与数据从手上过）--- */
    {
      id: 'transport.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '治超源头企业的装载台账报上来，磅单对不上',
      body: '上级要源头企业装载台账，{days}内核完。几家砂石场的出场磅单和运输单据对不上，有的车装满了又倒回去重过磅。企业说是系统故障，让你先把台账收下。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐车核对装载磅单和运输记录：按车牌把磅单和运输单据逐车比对，异常车次单列并到现场看监控，问题写进核查报告；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟复核异常车次再分批核其余：先抽取反复重过磅及差额大的车次调监控，剩余按计划核查，分列已核和待核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交源头装载异常审查：保全原始磅单和运输单，报主管调查系统故障及超载线索，不让企业自行改掉记录；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让企业改平台账掩盖异常装载：让企业自己改一遍台账再报，别惹麻烦" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：事故后的整改方向）--- */
    {
      id: 'transport.D1.a', affair: 'clerical', phase: 1, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一辆农村班车翻进路边沟，整改口径要先定',
      body: '雨天一辆农村班车在{place}翻进路边沟，伤了几人，所幸没有亡人。现场处置完了，现在要定整改口径：是只处理驾驶员，还是把线路条件、企业责任一并查。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分层调查驾驶车辆线路和企业责任：把原因拆成驾驶员、车辆、线路、企业管理四层查，整改事项列成清单挂账，同步报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核驾驶车辆并另线整改道路隐患：先查驾驶员和车辆，线路隐患另立一单交养护整改" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事故原因和责任独立审查：完整报告现场证据及线路条件，由有权部门认定责任，整改按权限启动" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借雨天意外归责个人掩盖管理失职：定性为雨天路滑的意外，处理一个人了事" }
      ]
    },

    /* --- D2 方案（分管副职：上级部署落地）--- */
    {
      id: 'transport.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'transport',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农村公路提升任务下来了，配套的钱还没着落',
      body: '上级下达一批农村公路提升任务，要县里配套{amount}，财政说今年盘子已排满。几个乡镇都来争：有的村路早烂了，有的想借机把进村路拓宽。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按破损受益和需求排序申报资金：按路面破损率、受益人口和产业需求排序，先保烂得最狠的几条，配套缺口写清来源一并报政府" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分年建设示范段并储备其余项目：先做几条示范段，其余列进项目库分年实施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交农村路配套资金方案审议：列明优先级、预算缺口及合法资金来源，获审定后安排实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报建设规模掩盖配套资金缺口：先报个大计划上去，配套的事等钱到了再说" }
      ]
    },

    /* --- M3 拍板（正职：两拨人对立）--- */
    {
      id: 'transport.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'transport',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '出租车和网约车司机各来一拨人，整治力度要拍板',
      body: '巡游出租车司机反映网约车低价抢客、不合规车辆还在跑；网约车司机说平台抽成高、办证门槛卡人。两拨人先后到局里，都要求这次整治给个明确态度。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法分线治理营运合规与平台责任：按合规率、平台责任、运价机制三条分头治：先清不合规车辆，再谈抽成和运价，方案征求意见后上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整治无证营运再研究费率机制：先搞一轮联合执法清不合规车，抽成和运价的事另立课题研究" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交出租与网约治理方案会商：汇总双方诉求、合规数据和法定职责，依法征求意见后研究实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚作承诺压下双方诉求：两边都安抚，实际不动，等风头过去" }
      ]
    },

    /* --- M5 定标准（正职：裁量统一）--- */
    {
      id: 'transport.M5.a', affair: 'service', phase: 5, roles: ['M'], size: 2.0, cluster: 'transport',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同样是非法营运，两个执法队罚出来的差一倍',
      body: '同样是无证跑网约车，一个执法队罚了下限，一个按上限顶格罚。被罚的司机把两份决定书拍照发到本地群里问：凭什么差这么多。这事已经传到局里。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一裁量标准并纠正失衡处罚：组织法制审核，按车辆性质、营运次数、是否整改分档定基准，出文公布并回溯纠正明显失衡的几件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "出台常见情形裁量指引：依法分档并公布适用依据，存量争议案件分别复核，逐步完善全部情形" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两案处罚差异法制复核：核清营运次数、违法情节及证据，按审核结论纠正，统一规则另会审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任同类处罚失衡逃避监督：让各执法队自己把握，反正都在幅度内" }
      ]
    },

    /* --- E5 迎检（常务副职：上级督查）--- */
    {
      id: 'transport.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级安全生产巡查组进驻，要看整改闭环',
      body: '巡查组要抽查上一轮提出隐患的整改，其中几处是农村公路临水临崖路段缺护栏。养护说没有资金，护栏一直没装。巡查组{days}后要看现场。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实临时安全措施并申请护栏资金：先把最险的几处临时设警示桩并限行，同时报应急资金计划，现场如实说明进度和缺口" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "完成最险点位护栏整改：依法落实资金和施工要求，其他点位限行警示并如实报计划，减少当期施工范围" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交未闭环隐患及资金缺口：向巡查组如实说明临水临崖风险、现有控制措施和待批建设事项" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "摆锥桶伪装护栏整改完成：让养护在检查路线外临时摆几个锥桶应付" }
      ]
    }

  ], 'transport');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
