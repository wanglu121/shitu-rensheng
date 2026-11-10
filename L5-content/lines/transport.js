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
        { tier: 'great', mods: {}, text: '把诉求分成抽成、合规、社保几类逐条记，同时调平台近几个月的派单数据核对，形成书面情况报分管' },
        { tier: 'good', mods: {}, text: '按类别整理成一张表，附几份司机签字的诉求材料，报主任' },
        { tier: 'pass', mods: {}, text: '记个大概，口头向主任汇报一句' },
        { tier: 'poor', mods: {}, text: '让司机自己写材料，说材料不全没法受理' }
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
        { tier: 'great', mods: {}, text: '会同养护和交警去现场核通行条件，能限速通行的先出临时方案让班线复班，修路段列清完工时间报上去' },
        { tier: 'good', mods: {}, text: '先协调一台车按周班跑起来应急，换证材料同步补齐' },
        { tier: 'pass', mods: {}, text: '让村里自己找车，跟他们说等路修好再办' },
        { tier: 'poor', mods: {}, text: '把申请退回，注明「安全条件不具备」，让他们过完年再来' }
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
        { tier: 'great', mods: {}, text: '按车牌把磅单和运输单据逐车比对，异常车次单列并到现场看监控，问题写进核查报告' },
        { tier: 'good', mods: {}, text: '先抽查几家的几个班次，把明显异常的车次挑出来重核' },
        { tier: 'pass', mods: {}, text: '把企业报的台账先汇总上去，异常的在备注里提一句' },
        { tier: 'poor', mods: {}, text: '让企业自己改一遍台账再报，别惹麻烦' }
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
        { tier: 'great', mods: {}, text: '把原因拆成驾驶员、车辆、线路、企业管理四层查，整改事项列成清单挂账，同步报上级' },
        { tier: 'good', mods: {}, text: '先查驾驶员和车辆，线路隐患另立一单交养护整改' },
        { tier: 'pass', mods: {}, text: '按驾驶员全责处理，企业作个书面检查' },
        { tier: 'poor', mods: {}, text: '定性为雨天路滑的意外，处理一个人了事' }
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
        { tier: 'great', mods: {}, text: '按路面破损率、受益人口和产业需求排序，先保烂得最狠的几条，配套缺口写清来源一并报政府' },
        { tier: 'good', mods: {}, text: '先做几条示范段，其余列进项目库分年实施' },
        { tier: 'pass', mods: {}, text: '按各乡镇报的顺序排队，谁催得紧先给谁' },
        { tier: 'poor', mods: {}, text: '先报个大计划上去，配套的事等钱到了再说' }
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
        { tier: 'great', mods: {}, text: '按合规率、平台责任、运价机制三条分头治：先清不合规车辆，再谈抽成和运价，方案征求意见后上会' },
        { tier: 'good', mods: {}, text: '先搞一轮联合执法清不合规车，抽成和运价的事另立课题研究' },
        { tier: 'pass', mods: {}, text: '开个会强调一下，让执法队多上路巡查' },
        { tier: 'poor', mods: {}, text: '两边都安抚，实际不动，等风头过去' }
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
        { tier: 'great', mods: {}, text: '组织法制审核，按车辆性质、营运次数、是否整改分档定基准，出文公布并回溯纠正明显失衡的几件' },
        { tier: 'good', mods: {}, text: '先出内部裁量指引，把常见情形分档，明确从轻从重的条件' },
        { tier: 'pass', mods: {}, text: '开会强调同类案件要通气，别再出现两极' },
        { tier: 'poor', mods: {}, text: '让各执法队自己把握，反正都在幅度内' }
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
        { tier: 'great', mods: {}, text: '先把最险的几处临时设警示桩并限行，同时报应急资金计划，现场如实说明进度和缺口' },
        { tier: 'good', mods: {}, text: '选一处最险的连夜装护栏做样板，其余报计划，向巡查组说明' },
        { tier: 'pass', mods: {}, text: '把台账和整改照片准备好，现场挑一段装好的带去看' },
        { tier: 'poor', mods: {}, text: '让养护在检查路线外临时摆几个锥桶应付' }
      ]
    }

  ], 'transport');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
