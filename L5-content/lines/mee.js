/* ============================================================================
 * L5-content/lines/mee.js —— 生态环境条线（P0298）
 * ----------------------------------------------------------------------------
 * 依据：P0298（环境监测与保护、污染防治、环评与督察整改）；deptprofiles ref=9。
 * 典型事件：重污染天气应急、排污整治、上级环保督察整改、跨界流域治理。
 *
 * 本线的味道：数据、清单、整改台账。一头连着企业的炉子和管道，一头连着
 *   群众的鼻子和窗户；考核看断面，问责看记录。应急响应一来，减排清单上的
 *   每一家都要有人去敲门；说了情，就是台账上一笔抹不掉的差。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'mee',
    name: '生态环境',
    tier: '重要',
    depts: ['生态环境局', '环保局'],
    clusters: ['urban', 'agri_water', 'office_affairs'],
    note: '清单与断面之间：重污染天气应急、排污整治、督察整改、跨界流域与环评，数据说话的地方人情最难推'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：清单核对）--- */
    {
      id: 'mee.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '应急响应一启动，减排清单要挨家核',
      body: '预警发下来，要求{place}的企业在响应期间压产。名单是几年前的，有的厂早搬走了，有的新增的没进清单，电话打过去都说没接到通知。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把清单和排污许可库对一遍，搬走的销号、新增的补进来，逐家通知并留痕，更新后的名单报上级' },
        { tier: 'good', mods: {}, text: '先按现有名单通知到位，对不上的记下来回头核' },
        { tier: 'pass', mods: {}, text: '把上级通知转发下去，让企业自己对照执行' },
        { tier: 'poor', mods: {}, text: '名单先不动，响应过去就没事了' }
      ]
    },

    /* --- C4 审批执行（科员：环评与投诉）--- */
    {
      id: 'mee.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '小区边上新上的项目，居民来问环评怎么过的',
      body: '{place}边上的居民来问，那个项目的环评是怎么批的。批复在手，可夜里还是有味儿；卫生防护距离内的住户是批复后新交付的，卖房时也没提。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '调批复和验收监测报告，安排夜间监测，查实味源后按排污许可要求整改，距离内住宅问题同步报规划部门' },
        { tier: 'good', mods: {}, text: '先组织一次监测，把结果和整改要求告知居民，同时督促企业自查' },
        { tier: 'pass', mods: {}, text: '答复环评批复合法有效，让居民向企业反映' },
        { tier: 'poor', mods: {}, text: '说监测都合格，让居民别自己吓自己' }
      ]
    },

    /* --- C7 结果回写（科员：数据与台账）--- */
    {
      id: 'mee.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '环境质量数据要报，有一项指标卡在线上',
      body: '年度数据要报上去，断面的优良率就差一点达标，自动站有一段时间的运维记录是空的。上级按这个数考核，让你先核一遍再报。 整改期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把运维台账和监测原始数据调出来，空档期标明原因，缺的按规范补测或说明，数据照实报' },
        { tier: 'good', mods: {}, text: '缺测时段按相邻时段合理推定，备注写清推定方法和依据' },
        { tier: 'pass', mods: {}, text: '按自动站导出的数报，空档期不写' },
        { tier: 'poor', mods: {}, text: '把不达标那个月的数修一修，让全年好看点' }
      ]
    },

    /* --- D1 动议酝酿（分管副职：跨界流域）--- */
    {
      id: 'mee.D1.a', affair: 'clerical', phase: 1, roles: ['D'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上下游为一条河吵了多年，这回要坐下来',
      body: '下游说上游排污，上游说下游监测数据不实。两个断面的数据各说各话，上级要我们牵头搞一次联合监测，再开个联席会商。 整改期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '先统一断面、时段和监测方法，双方共同采样、数据互认，再定联防联控责任清单和会商机制' },
        { tier: 'good', mods: {}, text: '先组织一次联合采样，数据出来后开联席会，把各自要改的几件事定下来' },
        { tier: 'pass', mods: {}, text: '把两边数据汇总报上去，会商等上级安排' },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, text: '先按我们自己的数据报，免得被对方带节奏' }
      ]
    },

    /* --- D4 审批执行（分管副职：排污整治）--- */
    {
      id: 'mee.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '整改期限到了，企业说停产就活不下去',
      body: '这家企业废水超标，限期整改的期限到了，治理设施才装了一半。老板带着工人代表来，说一停就是几十号人没饭吃，求你宽限几天。 整改期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '现场核设施进度，能限产的就限产到位，不能达标的按程序停产整治，职工安置诉求转人社部门' },
        { tier: 'good', mods: {}, text: '给一个短期宽限，只准降负荷运行且每日报数据，到期仍不达标就停' },
        { tier: 'pass', mods: {}, text: '再发一份督办函，期限往后顺延几天' },
        { tier: 'poor', mods: {}, text: '先不停，等督察来了再说' }
      ]
    },

    /* --- M3 决策拍板（正职：应急期间豁免）--- */
    {
      id: 'mee.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '响应期间，纳税大户要求别停它的线',
      body: '应急响应要求压产，一家大户的负责人找到会上，说订单一停就要赔违约金，还暗示年底的贡献。减排清单上它的绩效评级本来就不高。 整改期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按绩效评级和减排清单执行，不搞例外；确有保供需要的按程序报批并等量替代减排，记录写清依据' },
        { tier: 'good', mods: {}, text: '要求它先压到限值，同时报上级申请保供白名单，批不下来照常执行' },
        { tier: 'pass', mods: {}, text: '让它先自己压一点，报个数上来' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '给它开个口子，年底的账以后再算' }
      ]
    },

    /* --- M6 监督问责（正职：督察整改问责）--- */
    {
      id: 'mee.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督察反馈的一条整改，挂了两年没闭环',
      body: '整改方案写得很实，可一到动钱动地就卡住，两年过去还是正在推进。这次督察回头看点了名，要求说明为什么没完成，还要追究责任。 整改期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把卡点逐项拆开，属资金和用地的报上级协调并给节点，属我们拖延的如实说明并追究经办和分管责任' },
        { tier: 'good', mods: {}, text: '拿出能落地的分步方案，最难的环节报上去协调，责任部分按程序启动核查' },
        { tier: 'pass', mods: {}, text: '重新写一份整改方案，把期限往后排' },
        { tier: 'poor', mods: {}, text: '把没完成的写成受客观条件制约，责任推给上级没批' }
      ]
    },

    /* --- M3 体系设计（正职：生态环境监测监管体系）--- */
    {
      id: 'mee.M3.d', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监测数据各站点各报各的，该把监测监管体系建起来了',
      body: '空气、水、土壤的监测站点分属不同科室，数据口径和发布节奏不统一，出了问题说不清来源。{subject}要正职定：监测怎么布、数据怎么用、监管怎么接，不形成体系，数据就是各说各话。',
      slots: { subject: { kind: 'word', words: ['生态环境监测体系', '生态环境监管体系', '环境监测监管一体化体系', '生态环境监测网络', '环境数据监管体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定一体化框架：监测站点统一规划、数据统一口径和发布，监测结果与监管执法联动，形成闭环' },
        { tier: 'good', mods: {}, text: '先统一数据口径和发布机制，监测站点整合分步实施' },
        { tier: 'pass', mods: {}, text: '把站点和科室的分工发个文，让他们自行衔接' },
        { tier: 'poor', mods: {}, text: '建个名义体系，数据照旧各报各的' }
      ]
    },

    /* --- M5 体系运转（正职：污染防治长效机制）--- */
    {
      id: 'mee.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '治污治一阵好一阵，长效机制该运转起来了',
      body: '黑臭水体、扬尘、散煤，治理一紧就好转，一松就反弹，没有常态机制。{subject}的框架有了，巡查、考核、问责怎么连起来运转，还要正职盯，否则治污总在运动式里打转。',
      slots: { subject: { kind: 'word', words: ['污染防治长效机制', '污染治理常态机制', '生态环境治理运行机制', '治污巡查考核机制', '污染防治闭环机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定常态运行机制：巡查常态化、考核与问责挂钩、问题清单销号，反弹即倒查' },
        { tier: 'good', mods: {}, text: '先把巡查和考核机制建起来，问责按问题分级启动' },
        { tier: 'pass', mods: {}, text: '把框架发到各科室，让他们按任务推' },
        { tier: 'poor', mods: {}, text: '机制只写在文件里，治污照旧一阵风' }
      ]
    },

    /* --- P2 前置把关（委员会正职：项目落地）--- */
    {
      id: 'mee.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一个化工项目要落地，会前先要你表态',
      body: '园区把项目材料送来，投资不小，说要进化工片区。可片区的规划环评还是老版本，卫生防护距离内已经有人住了，园区说搬迁再想办法。 整改期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '让园区把规划环评和防护距离内住户核清，环评不修编、距离不达标就不上会，意见书面交会' },
        { tier: 'good', mods: {}, text: '原则同意做前期，把环评修编和搬迁方案作为前置条件' },
        { tier: 'pass', mods: {}, text: '材料看着齐，先上会听听意见' },
        { tier: 'poor', mods: {}, text: '项目难得先点头，环评和搬迁边干边补' }
      ]
    }

  ], 'mee');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
