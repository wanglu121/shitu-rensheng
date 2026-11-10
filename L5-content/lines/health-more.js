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
        { tier: 'great', mods: {}, text: '封存同批次疫苗停用，调温度自动监测原始数据请疾控评估，评估前停发，缺口苗重新调配' },
        { tier: 'good', mods: {}, text: '让卫生院停用可疑批次，写情况说明报疾控等结论，同时补齐备用发电的排班' },
        { tier: 'pass', mods: {}, text: '让卫生院写份停电说明存档案，苗照发，下次注意' },
        { tier: 'poor', mods: {}, text: '让值班医生把温度条补齐，按分钟填平，别让记录上看出断档' }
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
        { tier: 'great', mods: {}, text: '对照医师多机构执业和帮扶文件核性质，该备案的限期补办、处方和收费归口理顺，形成书面核查意见' },
        { tier: 'good', mods: {}, text: '让双方补办备案手续，明确处方权和收费主体，逾期不停就约谈医院' },
        { tier: 'pass', mods: {}, text: '帮扶不算执业，口头提醒一句注意手续，材料退回' },
        { tier: 'poor', mods: {}, text: '把坐诊说成义诊，补个义诊记录就完事，处方照开' }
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
        { tier: 'great', mods: {}, text: '按有无检验报告单重新核数，剔除电话问诊，缺额组织流动车补筛，如实上报并附原因说明' },
        { tier: 'good', mods: {}, text: '剔掉明显注水的乡镇重报，剩下的限期补筛，完成率按实数填' },
        { tier: 'pass', mods: {}, text: '先按乡镇报的数录上去，备注一句「以复检为准」' },
        { tier: 'poor', mods: {}, text: '让乡镇把电话记录打印盖章当检查单据，一张纸算一个人头' }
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
        { tier: 'great', mods: {}, text: '按裁量基准该罚就罚，同步责令整改套餐、退还多收费用，处罚结果公示，给整改复查通道' },
        { tier: 'good', mods: {}, text: '处罚照常下，责令清退不合理检查项目，限期整改后组织复查' },
        { tier: 'pass', mods: {}, text: '罚单降到下限定格，重点让它把套餐改了' },
        { tier: 'poor', mods: {}, text: '罚单先压着不发，让医院写个整改承诺，风头过了再说' }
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
        { tier: 'great', mods: {}, text: '按出车时间和覆盖半径拿数据重排选址，备选点报集体研究，受影响群众当面听证，定了就公示' },
        { tier: 'good', mods: {}, text: '先按方案建起来试运行，出车数据公开，商户反映的通行问题让交管配套解决' },
        { tier: 'pass', mods: {}, text: '先紧着已买的站房用起来，谁闹得响就给谁解释' },
        { tier: 'poor', mods: {}, text: '站房挂个牌先应付考核，白天不出车，晚上再搬' }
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
        { tier: 'great', mods: {}, text: '召集企业、配送和医保碰头，约定偏远乡镇配送频次并纳入考核，断供记录与履约信用挂钩，同步开临时替代采购通道' },
        { tier: 'good', mods: {}, text: '让卫健牵头约谈配送企业限期补供，期间允许卫生室临时采购按规定报销' },
        { tier: 'pass', mods: {}, text: '让乡卫生院把库存往下匀一匀，先紧着慢病重的老人' },
        { tier: 'poor', mods: {}, text: '让村医先在群里解释「厂家发货慢」，考核名单先别往上捅' }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
