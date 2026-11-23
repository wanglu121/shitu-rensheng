/* ============================================================================
 * L5-content/lines/hrss.js —— 条线「人力资源和社会保障」
 * ----------------------------------------------------------------------------
 * 依据 P0305（人社：就业促进与技能培训、社保基金管理与监督、工资福利与
 *        人事制度改革、劳动关系与农民工工资支付、人事考试安全）
 *        ＋ L0-config/deptprofiles.js 第 16 条。
 *
 * 本线的味道：一头连着企业的账，一头连着老百姓的活命钱。
 *   ① 欠薪、工伤、裁员、骗保——每一件都有人正等着结果过日子。
 *   ② 数是硬的：缴费基数、参保人数、留用人数，改一个数就是一笔钱。
 *   ③ 上级要报表口径，群众要当场兑现，窗口和工地两头跑。
 *
 * 8 张：C1／C4／C7（科员）＋ D4／D6（分管）＋ M3／M6（正职）＋ E5（常务）。
 * 口径：金额用 {amount}、时限用 {days}，正文不写具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'hrss',
    name: '人力资源和社会保障',
    tier: '重要',
    depts: ['人力资源和社会保障局', '人社局', '人社厅'],
    clusters: ['livelihood', 'office_affairs', 'statistics'],
    note: '人社口：就业、社保基金、劳动关系与工资支付、人事考试，一头是企业账一头是活命钱'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先摸线索）--- */
    {
      id: 'hrss.C1.a', affair: 'supervisory', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '年前欠薪线索下来了，要逐条核',
      body: '上级转来一批欠薪线索，{place}一家{org}被点名。主任让你先去摸底：还有多少人在等工资、老板还在不在、账上有没有钱。核不清楚后面就不好办，{days}内回话。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '一家一家跑，人数、欠薪月份、老板去向记成台账，同步报劳动监察立案' },
        { tier: 'good', mods: {}, text: '先电话核一遍，情况严重的几家列出来上门' },
        { tier: 'pass', mods: {}, text: '让乡镇报个数字上来，汇总了报上去' },
        { tier: 'poor', mods: {}, text: '挑两家好说话的问问，其余写「已协调处理」' }
      ]
    },

    /* --- C4 审批执行（科员：窗口受理）--- */
    {
      id: 'hrss.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工伤认定材料不全，家属在窗口哭',
      body: '来申请工伤的是{person}的家属，说人在{place}的工地上摔了，老板只垫了医药费就不管了。材料里缺一份劳动关系证明，可他们连合同都没签。窗口外还排着人。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '先收下材料，指导他们用工资流水、工牌、工友证言补链，同时给工地发调查函' },
        { tier: 'good', mods: {}, text: '按容缺受理先接件，列一份补正清单，一次说清' },
        { tier: 'pass', mods: {}, text: '让他们先去仲裁确认劳动关系，认定了再来' },
        { tier: 'poor', mods: {}, text: '说材料不齐办不了，把件退回去' }
      ]
    },

    /* --- C7 结果回写（科员：数据要能对账）--- */
    {
      id: 'hrss.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '就业数据报上去，增速和税务的差太多',
      body: '月度就业报表报上去被退回，说新增就业的增速和{dept}的参保数据对不上。你翻了下，是几家{org}的用工备案报到别的月份去了。{days}内要重报，还得附说明。',
      slots: { dept: { kind: 'dept' }, org: { kind: 'org' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把跨月备案逐笔标出来，做一张口径对照说明随表报，同时把备案口径统一到月' },
        { tier: 'good', mods: {}, text: '按统一口径重算，差异项在备注里列清楚' },
        { tier: 'pass', mods: {}, text: '把明显异常的几个数按上季度抹平，先过审' },
        { tier: 'poor', mods: {}, text: '跟上面说系统口径不同，让他们找税务去对' }
      ]
    },

    /* --- D4 审批执行（分管：两个件都压在你这里）--- */
    {
      id: 'hrss.D4.a', affair: 'service', phase: 4, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '企业一边报裁员，一边申请稳岗返还',
      body: '一家{org}递了裁员方案，说要裁掉一条线；同时又来申请稳岗返还，说能不裁就不裁。两个件一个减人、一个保人，都压在你这里。工会已经打电话来问过两回。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '先核裁员方案的程序和补偿，稳岗返还按实际留用人数核定，两个件并案答复' },
        { tier: 'good', mods: {}, text: '稳岗返还先批，裁员方案要求补工会意见再报' },
        { tier: 'pass', mods: {}, text: '两个件分开办，先放一放等企业自己定' },
        { tier: 'poor', mods: {}, text: '钱先给了稳岗返还，裁员的事后面再说' }
      ]
    },

    /* --- D6 监督问责（分管：现场处置）--- */
    {
      id: 'hrss.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地门口聚了讨薪的，包工头联系不上',
      body: '{place}的{org}停工，一批工人聚在门口，包工头电话打不通。总包说钱已经付给分包，分包说没收到。公安在维持秩序，街道问我们什么时候能到人。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天到场，把总包和分包的责任、付款凭证摆出来，能垫的先垫，同时立案查欠薪' },
        { tier: 'good', mods: {}, text: '现场接谈，让总包先垫付一部分，其余限期核清' },
        { tier: 'pass', mods: {}, text: '让街道先把人劝回去，明天再来谈' },
        { tier: 'poor', mods: {}, text: '电话里让总包「自己处理好」，人不露面' }
      ]
    },

    /* --- M3 决策拍板（正职：社保基金的账怎么过）--- */
    {
      id: 'hrss.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保基金的账对不上，补还是压拿不定',
      body: '基金当期收支差{amount}，一边是企业喊减负、一边是退休的等着发钱。财政说只能先垫一部分，{dept}说要提高缴费基数。几套方案都报上来，等你拍板。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按收支精算分几年过渡，调基数、压支出、争上级补助一起上会，缺口如实报' },
        { tier: 'good', mods: {}, text: '先把待遇按时发放保住，基数调整分步走，缺口报上级' },
        { tier: 'pass', mods: {}, text: '先按财政垫付的意见办，其余等上级明确' },
        { tier: 'poor', mods: {}, text: '把支出数往下调一调，让账面先平衡' }
      ]
    },

    /* --- M6 监督问责（正职：处理意见谁来签）--- */
    {
      id: 'hrss.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '人走了还在领养老金，稽核查出一串',
      body: '比对发现{place}有几位老人去世后待遇还在发，钱被家属领走了。追缴的钱不多，但涉及社保所经办的人和村里开的证明。局里要一份处理意见，签字的还是你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐笔追缴并全局比对，把死亡信息共享和村级证明的漏洞一并堵上，涉人涉事按程序移交' },
        { tier: 'good', mods: {}, text: '追缴到位、内部通报，要求各村按月报死亡信息' },
        { tier: 'pass', mods: {}, text: '让社保所自己追，追不回来的先挂账' },
        { tier: 'poor', mods: {}, text: '把稽核报告压下来，说数据比对有误差' }
      ]
    },

    /* --- M5 体系运转（正职：就业服务体系）--- */
    {
      id: 'hrss.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '求职的人和企业各找各的，就业服务该建体系了',
      body: '求职的、招工的各找各的门，信息散在各窗口和各平台，培训和岗位对接不上。{subject}的框架要正职定，岗位归集、供需匹配、培训跟进怎么连起来，没有机制就转不起来。',
      slots: { subject: { kind: 'word', words: ['就业服务体系', '公共就业服务网络', '岗位归集匹配机制', '就业创业服务体系', '用工供需对接机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定服务体系：岗位统一归集、技能培训与岗位匹配挂钩，线上线下一体，按服务量配人配经费' },
        { tier: 'good', mods: {}, text: '先把岗位归集和匹配机制建起来，培训跟进分步完善' },
        { tier: 'pass', mods: {}, text: '把岗位信息发到各窗口，让他们自己对接' },
        { tier: 'poor', mods: {}, text: '建个名义体系，信息照旧散在各窗口' }
      ]
    },

    /* --- M6 机制监督（正职：社保基金监管机制）--- */
    {
      id: 'hrss.M6.b', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '基金监管靠抽查，该把监管机制固定下来',
      body: '社保基金的监管主要靠年中抽查和举报，数据比对没有常态机制，经办各环节口径不一。{subject}要正职定，不形成机制，基金安全就靠运气。 这件事的办理时限是{days}。',
      slots: { subject: { kind: 'word', words: ['社保基金监管机制', '基金风险防控体系', '基金数据比对机制', '基金稽核监督体系', '基金安全运行机制'] }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定常态监管机制：数据按月比对、稽核常态化，风险分级处置，问题台账按季过' },
        { tier: 'good', mods: {}, text: '先建数据比对机制，稽核频次和标准定下来' },
        { tier: 'pass', mods: {}, text: '维持抽查做法，发现问题再处理' },
        { tier: 'poor', mods: {}, text: '监管机制写个文件，实际还是靠举报驱动' }
      ]
    },

    /* --- E5 要素与资金配置（常务：补助资金怎么分）--- */
    {
      id: 'hrss.E5.a', affair: 'deliberative', phase: 5, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '就业补助资金分给几家培训机构，谁也不服',
      body: '今年的培训任务分到几家机构，钱按人头补。有的说自己招得到人、有的说自己设备好，还有一家是{person}打过招呼的。名单要在{days}内定下来报财政。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按上年培训合格率和就业率排名分配，方案上会、公示，打招呼的那家按分数排' },
        { tier: 'good', mods: {}, text: '按任务量和合格率分，标准提前告知各家' },
        { tier: 'pass', mods: {}, text: '大体平均分，谁有意见再调' },
        { tier: 'poor', mods: { corrupt: 1 }, attr: { net: 0.5 }, text: '给打招呼那家多分一档，理由写「办学条件好」' }
      ]
    }

  ], 'hrss');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
