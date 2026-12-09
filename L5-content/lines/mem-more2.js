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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促按响应统一停课停运与闭园：按响应等级统一发布停课、停运、关景区的指令清单，明确恢复条件与责任部门，同步报指挥长" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按风险分区停课停运并限制安全景区：限流仅适用依法可开放区域，恢复条件一并公布" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请指挥机构审定联动清单：各口依法执行已触发预案，待统一指令" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借影响经营拖延响应：再观察半天雨情，别一惊一乍把影响放大" }
      ]
    },

    /* --- E5 要素与资金配置（E：安置点管理）--- */
    {
      id: 'mem.E5.a', affair: 'service', line: 'mem', phase: 5, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '安置点住了八天，转移群众开始往外跑',
      body: '{place}避险转移的{amount}人集中在三个安置点，伙食单一、洗澡要排队，几位老人惦记家里的鸡和菜地，翻栏杆回去被劝回来两次。年轻人拍短视频说「吃住像收容」，转发在涨。家属探视没有规矩，进进出出登记形同虚设。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "改善安置条件并规范探视与返家：驻点带队逐点查伙食和卫生，公布回访险情的统一出口，家属探视定时段定入口，短视频反映的当天回应" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改善伙食并增加志愿陪伴：改善伙食轮换菜单，组织党员志愿者做陪伴，登记出入劝返" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定出入与返家条件：按现有预案登记探视，依法告知险情和安全期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用强制滞留压住诉求：不改善条件，禁止合法离开并训斥拍视频者" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "第三方复核争议户再公示发款：带第三方技术人员对两户当场复核，结果二次公示并附认定依据，发放时间顺延到异议办结" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "乡镇复核影像后分类发放：责成乡镇重新入户核实两户，补影像资料，公示后再发放" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交灾损异议复审：无争议款照发，争议户待核后依法补发" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意抬高两户灾损等级息事：各打五十大板，两户都往上调一档，先把人安抚住" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
