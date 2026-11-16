/* ============================================================================
 * L5-content/lines/mca-more3.js —— 民政线补写 8 张（基准批：每线 30+ / 来源 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mca'。
 * 基准（用户 2026-11-11）：各线 ≥30 条；增量来源构成 own:bureau:cross:people=4:1:1:2。
 * 本批构成：own 4 / people 2 / cross 1 / bureau 1。
 * 本线味道：一个名单就是一家人的日子；公章盖下去之前，先看看人还在不在。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：养老机构年检台账）--- */
    {
      id: 'mca.C5.b', affair: 'clerical', line: 'mca', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '养老机构年检台账，三家的消防意见书过期了',
      body: '年度备案台账核到{dept}辖区，三家民办养老机构的消防验收意见过了有效期还在收住老人。台账要{days}内归口上报，问过去，说「整改手续在办」。这一栏怎么填，你来定。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '台账如实标注过期并单列风险提示，函告住建消防部门现场复查，复查结论附在台账后一并上报' },
        { tier: 'good', mods: {}, text: '标注过期，限三家{days}内补办并书面承诺期间安全责任' },
        { tier: 'pass', mods: {}, text: '备注「整改手续办理中」，按原样上报' },
        { tier: 'poor', mods: {}, text: '照去年的样子把有效期往后挪一年填上，台账好看就行' }
      ]
    },

    /* --- D2 方案与部署（own：殡葬督查整改）--- */
    {
      id: 'mca.D2.a', affair: 'supervisory', line: 'mca', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '殡葬领域督查通报点了名，整改方案要过你的手',
      body: '上级督查通报{place}公益性墓区超标准建墓、散埋乱葬整治滞后，整改方案由{dept}起草，你把关。乡镇那边说迁坟是「动了人家祖宗」的事，希望方案里写得笼统些，留个执行余地。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按问题清单逐项定责任单位和时限，超标准墓区一律限期平改，方案附台账和验收标准' },
        { tier: 'good', mods: {}, text: '照清单写但把时限放宽一档，重点难点标注分步实施' },
        { tier: 'pass', mods: {}, text: '按乡镇的意思写得原则一些，具体执行让他们把握' },
        { tier: 'poor', mods: {}, text: '通报都过去俩月了，方案写个「持续加强管理」交差' }
      ]
    },

    /* --- D4 审批执行（own：低保数据比对）--- */
    {
      id: 'mca.D4.b', affair: 'executive', line: 'mca', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '低保复核比对出一批疑点数据，清退还是核实先定口径',
      body: '与车管、市监的数据比对跑完，{amount}条在享对象名下有车辆或营业执照。有真困难——车是拉活的旧面包，照是个没开张的执照；也有真不符。乡镇问：先全额停保再核实，还是先核实再动？要你拿口径。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「先核实、限时限责、分类处置」口径：入户核查{days}内办结，不符的从查实次月停发并追缴说明' },
        { tier: 'good', mods: {}, text: '疑点分类：明显不符先停，模糊的限期举证，暂缓停发' },
        { tier: 'pass', mods: {}, text: '把名单转发乡镇自查，让他们报处理意见上来' },
        { tier: 'poor', mods: {}, text: '比对是系统的事，数据有误差，先放着不动免得惹矛盾' }
      ]
    },

    /* --- E5 要素与资金配置（own：慈善募捐备案）--- */
    {
      id: 'mca.E5.b', affair: 'executive', line: 'mca', phase: 5, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '两家基金会来备案募捐，一家材料齐一家来头大',
      body: '两家组织为{subject}项目申请公开募捐备案：一家材料齐全但没本地的执行能力；一家负责人是本地知名企业家，材料缺公开募捐资格证明，却已经先开着直播在募了。备案窗口把两份材料一起摆到你桌上。',
      slots: { subject: { kind: 'word', cluster: 'livelihood' } },
      opts: [
        { tier: 'great', mods: {}, text: '齐的依法受理，缺资格的出具不予备案通知并责令停止募捐、退还已募款项，同步公告' },
        { tier: 'good', mods: {}, text: '齐的受理，缺的限期补正并先叫停直播募捐' },
        { tier: 'pass', mods: {}, text: '两份都先收下，让经办按流程慢慢核' },
        { tier: 'poor', mods: {}, text: '企业家的项目是好事，材料后补，先放行' }
      ]
    },

    /* --- C7 归档检查（people：老年助餐停了）--- */
    {
      id: 'mca.C7.c', affair: 'supervisory', line: 'mca', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '老年助餐点贴出停办通知，老人结伴来问补助去哪了',
      body: '{place}的老年助餐点门口贴了张手写通知「装修暂停营业」，可老人说店都上锁半个月了。这个点每年领{amount}运营补助，几个老人结伴到局里问「钱补了、饭没了」。运营方电话打不通。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天约谈运营方查资金去向，补助按实际服务天数核算，停餐期间向老人公布临时供餐安排' },
        { tier: 'good', mods: {}, text: '联系运营方限期恢复或说明，先协调邻点临时搭伙' },
        { tier: 'pass', mods: {}, text: '发函询问运营方，回复前先跟老人说再等等' },
        { tier: 'poor', mods: {}, text: '企业经营行为管不着，让老人找市场所投诉' }
      ]
    },

    /* --- D5 处置（people：孤儿生活费卡证明）--- */
    {
      id: 'mca.D5.b', affair: 'service', line: 'mca', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '孤儿基本生活费申请卡在外地证明上，监护人跑了三趟',
      body: '{person}代孩子申请基本生活费，孩子父母情况特殊，户籍地在外省，要一份「父母死亡或无监护能力证明」——外省那边说要先出具委托函才协查，一来一回{days}没了。孩子跟着七十岁祖母生活，家里就指着这笔钱。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动事实认定程序：入户走访邻里学校取证先行认定，同步发函外省，待遇先按月预发、证据补齐即转正式' },
        { tier: 'good', mods: {}, text: '发函外省注明加急，本地同步做走访笔录，材料齐后追溯发放' },
        { tier: 'pass', mods: {}, text: '按流程让监护人继续等函复，缺了就再催一遍' },
        { tier: 'poor', mods: {}, text: '材料不齐就是不齐，让他们自己想办法去外省开' }
      ]
    },

    /* --- M3 跨部门协调（cross：流浪救助交接）--- */
    {
      id: 'mca.M3.b', affair: 'executive', line: 'mca', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '桥洞里的精神障碍流浪者，公安和医院都说该对方管',
      body: '{place}桥洞下一名疑似精神障碍的流浪人员，公安送医院，医院说没监护人没经费不收；送救助站，站里说无医疗资质管不了，天转凉了人已经三天没进食。两家单位的函同时转到你手上，都要你「明确责任主体」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「先救治后救助」当场拍板：指定医院先收治病人在册，费用走救助渠道列支，身份甄别并行启动' },
        { tier: 'good', mods: {}, attr: { net: 0.5 }, text: '协调公安护送、医院先接诊，救助站派员陪护并垫付首期费用' },
        { tier: 'pass', mods: {}, text: '把函批转救助站，让他们与公安医院再协商' },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, text: '这不是我们的救助对象，让他们联系户籍地接回去' }
      ]
    },

    /* --- E2 方案与部署（bureau：社会组织信用数据上报）--- */
    {
      id: 'mca.E2.a', affair: 'executive', line: 'mca', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅要社会组织信用数据，口径和系统里对不上',
      body: '省厅{days}内要辖区社会组织信用信息，字段按新的国家标准走。现有系统导出的口径旧：活动状态、评估等级、失信记录三类字段缺失，要人工补录{amount}家。经办问：是先报缺字段的，还是补齐了再报？',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '抽两人按新国标补录，先报已有字段并附缺失说明和补录承诺时限，不等不拖' },
        { tier: 'good', mods: {}, text: '集中两天突击补录三类字段，整表按时上报' },
        { tier: 'pass', mods: {}, text: '按系统现有口径先报，备注「以系统数据为准」' },
        { tier: 'poor', mods: {}, text: '口径老就老吧，去年也是这么报的，没人退回来过' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
