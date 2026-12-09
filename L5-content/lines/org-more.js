/* ============================================================================
 * L5-content/lines/org-more.js —— 组织部线 补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'org'。
 * 与原 org.js / spec-gap 的既有卡错开题材：档案「三龄」核对、公务员转任备案、
 * 培训名额分配、到龄延退审批、招录计划盘子、未报先任纠正。
 * 本线味道不变：手里只有名单、台账、名额三样东西；程序比结论重要，
 * 说情的多、留痕的少。
 * 变体字母按「格」续排（含 spec-gap 占用的 org.C3.a / org.C5.b，本文件不动）：
 *   C1 已有 a→b；C4 已有 a→b；C5 已有 a/b→c；
 *   D4 无→a；D5 无→a；M6 无→a。
 * 6 张：C×3（C1/C4/C5）、D×2（D4/D5）、M×1（M6）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：档案审核、三龄核对）--- */
    {
      id: 'org.C1.b', affair: 'clerical', line: 'org', phase: 1, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '档案里三个出生年月，差着两岁',
      body: '干部档案专项审核轮到{place}一批人。有一个人入团填的、户口本上的、履历表里的出生年月对不上，差两岁，直接关系到这次能不能按结构提拔。部长问得急，{days}内先把这批人的三龄核完。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依最早真实佐证核三龄并补证：以最早形成且有佐证的档案材料认定，逐份登记存疑点，缺证的列清单限期补；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按原始档案提出意见再会审疑点：先按档案最先记载认定，存疑的记进台账，提请部务会研究；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交年龄矛盾专项认定：附三种记载和形成时间，待有权机关审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按有利提拔年龄随意认定：哪个年龄对他提拔有利，就按哪个认" }
      ]
    },

    /* --- C4 审批执行（科员：转任手续办结）--- */
    {
      id: 'org.C4.b', affair: 'executive', line: 'org', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '商调进来的人报到了，工资关系还挂在原县',
      body: '外地商调来的一名干部已到{dept}上班，转任备案手续卡在两地之间：对方已下编，这边的工资审批表还缺对方组织的签章。本人等着发工资、办医保，{days}内手续要走完。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟两地并联补签转任工资社保：两地经办直接对接，函件补签并联办理，把转任、工资、社保三张表一次走完留档；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依应急审批垫工资再限期补手续：先协调财政垫发工资，手续限期补齐；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请明确缺章和工资办理权限：经办函请原地补签，按核定程序等待；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让本人独自催章不作经办衔接：先上班，工资等手续齐了再补发，反正急不来" }
      ]
    },

    /* --- C5 要素与资金配置（科员：培训名额分配）--- */
    {
      id: 'org.C5.c', affair: 'executive', line: 'org', phase: 5, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '主体班次的名额分下去，有单位年年轮空',
      body: '今年主体班次共{money}的培训经费连着名额一起下达。几个科局抢着报年轻干部，也有乡镇反映连续三年没摊上过名额。名单要平衡结构又要讲程序，{days}内报部领导审定。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按岗位年限与轮空记录排名额：按任职年限、岗位需要和近年参训记录排优先级，方案附依据，轮空单位优先安排；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "拟重点对岗其余轮流分配：重点班次对岗安排，其余名额轮流分配并公示；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交各单位申报名单集体审议：附近年参训情况，审定前不超额承诺；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "把培训名额给打招呼者：谁打招呼就给谁，剩下的名额随便填" }
      ]
    },

    /* --- D4 审批执行（分管副职：到龄与延退）--- */
    {
      id: 'org.D4.a', affair: 'executive', line: 'org', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '一名业务局长到了龄，单位打报告要延退',
      body: '{dept}一名副局长按档案到龄，单位报来说专项工作离不开，申请延长退休{days}。档案年龄比身份证小两岁，本人也来谈过。批不批、按哪个年龄算，分管等你拿意见。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依正式年龄认定与权限审延退：按档案认定年龄，从严掌握延退条件，确属特殊的按权限报批并明确期限和工作交接" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法按期退休并提前交接：不延长任期，以骨干接岗保障专项工作" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交延退申请与年龄争议会审：按正式认定年龄计算，未批准不擅自延退" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "择有利记载违规延长任期：不经年龄认定与延退审批让干部继续在岗" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：招录计划）--- */
    {
      id: 'org.D5.a', affair: 'executive', line: 'org', phase: 5, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '招录计划报上来，超编单位也敢张口',
      body: '明年公务员招录计划汇总，空编单位报需求还说得过去，{dept}实有人数已超编还报了两个名额，理由写「人才断层」。编办那边卡着总量，{days}内要把计划定稿报上级。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核编制退休预测并守空编准入：其他选调通道也须合法编制，不替超编单位绕总量" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "剔超编需求按空编比例安排：超编的砍掉，空编多的优先，其余按比例压" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交招录计划与缺编测算审议：超编申请单列不直接进入有效计划" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把超编需求当有效计划照报：都先报上去，让上面去砍" }
      ]
    },

    /* --- M6 监督问责（正职：未报先任纠正）--- */
    {
      id: 'org.M6.a', affair: 'supervisory', line: 'org', phase: 6, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '检查发现一个副局长到任仨月，任免手续没报批',
      body: '上级检查指出：{dept}一名副局长上任{days}了，任免仍停留在组委会文件，没走报备程序。该单位说事急从权、人很能干。上级要求限期说明，纠正动作和通报力度都要你拍板。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纠正程序并核责全局自查：限期补办手续并如实说明，对主要负责人提醒谈话，同类问题全面自查，处理结果报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补手续后单查本单位责任：先补手续，在该单位内部通报，要求下次先程序后到岗" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交违规任用材料专项审查：据实报到任和缺手续时间，待有权机关决定纠正方式" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒改文件日期掩盖违规任免：让单位把文件日期往前挪，做成程序没问题" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
