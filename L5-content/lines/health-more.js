/* ============================================================================
 * L5-content/lines/health-more.js —— 卫健线补充（薄条线加卡 6 张）
 * ----------------------------------------------------------------------------
 * 原文件 health.js 8 张打底；本文件只 addTemplates，不再 defineLine。
 * 原库写过：基层诊疗量摸底、小诊所学费消毒间换证、公卫随访代签、学校
 * 发热应急响应、耗材进价对不上、新院区选址、手术事故病历补记、传染病
 * 舆情发布；本批写——疫苗冷链温度断档、诊所异地执业备案、两癌筛查凑数、
 * 民营医院过度检查处罚、急救站布点争议、基药配送断供协调。
 * 6 张：C×3（C1/C4/C7）、D×2（D4/D5）、M×1（M5）。id 从 .e 起排。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：冷链温度记录断档）--- */
    {
      id: 'health.C1.e', affair: 'executive', line: 'health', phase: 1, roles: ['C'], size: 0.5,
      cluster: 'supply',
      source: 'own', urgency: 2, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '疫苗冰柜的温度条，断了三个钟头',
      body: '月度查账，{place}卫生院冷链温湿度记录在凌晨断了{days}，正好碰上停电。值班医生说发电机发动了就没事，这批苗还照着正常发了下去。疾控的人问要不要报异常，笔在你手里。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核冷链异常并提出停用评估：保存自动监测原始数据，请疾控按规则评估可疑批次，依法协调封存与替代供应；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停用疑似批次等待专业结论：先组织合规替代疫苗保障接种，卫生院补设备处置记录，接受评估时间成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报温控断档待疾控审查：附停电与已发疫苗记录，请主管负责人决定追查和停用范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补造逐分钟温度条：把真实记录断档填平，掩盖可疑疫苗已发放" }
      ]
    },

    /* --- C4 审批执行（科员：异地执业备案）--- */
    {
      id: 'health.C4.f', affair: 'supervisory', line: 'health', phase: 4, roles: ['C'], size: 0.5,
      cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '县医院专家周末坐诊，备案表没人交',
      body: '{person}带队的医疗队每周六到邻县卫生院坐诊，说是帮扶，处方章盖的还是本院的。对方县的同行投诉过来，问这算不算未经备案的异地执业。{days}内要给出核查意见，两家医院的材料都堆在你桌上。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核执业性质并依法理顺备案：对照医师多机构执业和帮扶文件核性质，该备案的限期补办、处方和收费归口理顺，形成书面核查意见；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟改为手续齐备后的定期帮扶：先完成必要备案和处方归口，恢复坐诊时再安排补诊，接受帮扶短期暂停；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交异地执业争议审查：附两院资料与医生资质，待主管部门认定备案要求；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造义诊记录掩盖坐诊：实际收费开处方却写免费活动，绕过执业管理" }
      ]
    },

    /* --- C7 结果回写（科员：两癌筛查凑数）--- */
    {
      id: 'health.C7.g', affair: 'executive', line: 'health', phase: 7, roles: ['C'], size: 0.5,
      cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '两癌筛查差三百人，乡镇把电话当检查',
      body: '农村妇女两癌筛查年度考核，全县进度还差一截。{place}报来的名单，TCT一栏全填「已做」，你抽查回访，好几个人说只是接到电话问了两句。考核表{days}后上报，完成率这一格归你录。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核检验实数并组织补筛：按有无检验报告单重新核数，剔除电话问诊，缺额组织流动车补筛，如实上报并附原因说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批核实已筛人员：有真实报告的先计，疑点退回补筛，接受年度完成率下降；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交筛查数据差异复核：附电话回访与原名单，待公卫负责人核定后填表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把电话记录当检验报告：虚造TCT完成证据，套筛查人头" }
      ]
    },

    /* --- D4 协调处置（分管：民营医院过度检查）--- */
    {
      id: 'health.D4.h', affair: 'executive', line: 'health', phase: 4, roles: ['D'], size: 1.0,
      cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '民营医院挨了罚，董事长半夜打电话',
      body: '抽查发现{place}那家民营医院把胸片、肿瘤标志物塞进体检套餐，过度检查坐实，{dept}把该不该罚款的单子摆到你桌上。董事长托人带话，说医院养着三百多人，还认养了敬老院，罚重了今年不好过。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按裁量依据处罚并督促退改：按裁量基准该罚就罚，同步责令整改套餐、退还多收费用，处罚结果公示，给整改复查通道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开退费整改与责任处理：及时停不合理套餐，依法处理收费与处罚，接受复查结论分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交处罚意见法制审核：附过度检查事实与收费证据，待合法裁量审定后发" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压罚单袒护医院：只收整改承诺不依法处理，等舆情过后不了了之" }
      ]
    },

    /* --- D5 要素把关（分管：急救站布点争议）--- */
    {
      id: 'health.D5.i', affair: 'service', line: 'health', phase: 5, roles: ['D'], size: 1.0,
      cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '急救站设在哪条街，两拨人都在等消息',
      body: '新建急救站选址定在{place}，紧邻的物业和商户联名反对，说救护车进出堵门、噪音扰民；另一头的居民说救护车到他们那片从来超过二十分钟。车就一台台买回来了，站房闲置着。{dept}催你定方案。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核覆盖半径并公开依法选址：按出车时间和覆盖半径拿数据重排选址，备选点报集体研究，受影响群众当面听证，定了就公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试运行符合条件的现有站房：先依法落实通行和降噪配套，按出车数据评估再扩点，接受覆盖范围渐进改善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交选址与群众影响会审：附出车时长和两方意见，待集体审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂牌不出车骗考核：白天隐藏业务只做名义站点，忽略急救需求" }
      ]
    },

    /* --- M5 全局统筹（正职：基药断供协调）--- */
    {
      id: 'health.M5.j', affair: 'supervisory', line: 'health', phase: 5, roles: ['M'], size: 1.0,
      cluster: 'supply',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '集采药到不了村卫生室，村医开始在群里炸了',
      body: '集采中选企业配送不到位，好几个村卫生室常用降压药断了一个多月，村医在群里晒空药架，{place}的村医已经让病人自己去药店买。企业诉苦说销量小不愿跑偏远乡镇，医保那边还压着{money}结算款没拨，两头都在看你表态。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调配送结算并依法保供药品：召集企业、配送和医保碰头，约定偏远乡镇配送频次并纳入考核，断供记录与履约信用挂钩，同步开临时替代采购通道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "临时合规采购保障慢病：先用允许的替代采购补断供药，原集采合同责任另查，接受短期采购成本增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定配送与结算衔接：附断供记录和结算余额，待医保采购主管部门确定处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "掩盖断供护企业信用：要求村医统一说厂家慢，不上报不履约查责" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
