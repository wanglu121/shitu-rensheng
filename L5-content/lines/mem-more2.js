/* ============================================================================
 * L5-content/lines/mem-more2.js —— 应急线补写 3 张（people/cross 缺口）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mem'。
 * 缺口依据 _dev/linecensus.js：mem 14 条 ppl2/crs0，E5/P 格=0。
 * 本批：P3×1（响应期停课停运拍板）、E5×1（安置点情绪）、D5×1（灾损公示异议）。
 * 本线味道：值班室的电话和雨情图；响应等级一升，每个口子都来要你的拍板。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- P3 审议部署（P：响应期跨部门拍板）--- */
    {
      id: 'mem.P3.a', affair: 'supervisory', line: 'mem', phase: 3, roles: ['P'], size: 2.0, cluster: 'agri_water',
      source: 'cross', urgency: 2, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '暴雨橙色预警挂在头顶，停课停运两个口子都等你拍板',
      body: '气象把预警升到橙色，{place}上游水库逼近汛限。教育局请示明日停课，交通局请示山区三条班线停运，旅游部门问景区关不关——都说是防汛要求，都要你这个口径才能发文。企业那头已经在问停工算不算不可抗力。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按响应等级统一发布停课、停运、关景区的指令清单，明确恢复条件与责任部门，同步报指挥长' },
        { tier: 'good', mods: {}, text: '先停课和山区班线，景区限流，把决定和理由一并通报各口' },
        { tier: 'pass', mods: {}, text: '让各口子按各自预案自行启动，指挥部只发提示性通知' },
        { tier: 'poor', mods: {}, text: '再观察半天雨情，别一惊一乍把影响放大' }
      ]
    },

    /* --- E5 要素与资金配置（E：安置点管理）--- */
    {
      id: 'mem.E5.a', affair: 'service', line: 'mem', phase: 5, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '安置点住了八天，转移群众开始往外跑',
      body: '{place}避险转移的{amount}人集中在三个安置点，伙食单一、洗澡要排队，几位老人惦记家里的鸡和菜地，翻栏杆回去被劝回来两次。年轻人拍短视频说「吃住像收容」，转发在涨。家属探视没有规矩，进进出出登记形同虚设。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '驻点带队逐点查伙食和卫生，公布回访险情的统一出口，家属探视定时段定入口，短视频反映的当天回应' },
        { tier: 'good', mods: {}, text: '改善伙食轮换菜单，组织党员志愿者做陪伴，登记出入劝返' },
        { tier: 'pass', mods: {}, text: '加派两名值守盯住出入口，伙食维持原标准' },
        { tier: 'poor', mods: {}, text: '跟他们讲大局，险情没解除谁也不能走，拍视频的批评教育' }
      ]
    },

    /* --- D5 处置（D：灾损公示异议）--- */
    {
      id: 'mem.D5.j', affair: 'service', line: 'mem', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '灾损核查结果公示，两户对倒损等级不认账',
      body: '{place}的倒损房核查结果公示第三天，两户找上门：一户说自家墙体开裂该定重损却给了轻损，一户指着邻居家说「他家明明能住也报了重损」。核查表是乡镇报的，签字都在。补助资金{days}后就要打卡发放。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '带第三方技术人员对两户当场复核，结果二次公示并附认定依据，发放时间顺延到异议办结' },
        { tier: 'good', mods: {}, text: '责成乡镇重新入户核实两户，补影像资料，公示后再发放' },
        { tier: 'pass', mods: {}, text: '维持核查结果，跟两户解释认定标准，先按期发放' },
        { tier: 'poor', mods: {}, text: '各打五十大板，两户都往上调一档，先把人安抚住' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
