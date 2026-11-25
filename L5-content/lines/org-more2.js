/* ============================================================================
 * L5-content/lines/org-more2.js —— 编办/人社线补写 3 张（people/cross 缺口）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'org'。
 * 缺口依据 _dev/linecensus.js：org 16 条 ppl1/crs1，E 格=0，P3 空。
 * 本批：E3×1（任前公示实名举报；原职称评审版系人社口事务，2026-11-25 改写）、
 *       D5×1（遗属补助缺件）、P3×1（招聘目录口径之争）。
 * 本线味道：一个编制是一家人的饭碗，一个目录口径就是一道门槛；
 *   材料齐不齐是规矩，谁来定「齐」才是学问。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- E3 跨部门协调（E：任前公示举报。2026-11-25 用户裁定：职称评审是
     *     人社口的活，组织部线改成本行——任前公示期举报档案造假）--- */
    {
      id: 'org.E3.a', affair: 'service', line: 'org', phase: 3, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '任前公示期，举报人实名举报拟任用人选档案造假',
      body: '一批干部任前公示第三天，一封实名举报寄到：拟任用的{person}学历材料与学籍档案对不上，附了查证截图。被举报人托人递话，说考察已过会翻不得，举报人是「竞争没上恼羞成怒」。公示期还剩{days}，上级问你何时给口径。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '公示期内受理并启动核查，学历真伪送教育部门认证，结果不论有无都书面回复举报人' },
        { tier: 'good', mods: {}, text: '先调阅学籍档案与认证记录比对，暂缓发任职通知等核查结论' },
        { tier: 'pass', mods: {}, text: '转干部监督科室复核考察程序合规性，实体问题让举报人自行举证' },
        { tier: 'poor', mods: {}, text: '公示期满任职通知照发，举报材料存档备查' }
      ]
    },

    /* --- D5 处置（D：遗属补助缺件）--- */
    {
      id: 'org.D5.b', affair: 'service', line: 'org', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '遗属补助认定缺两份材料，七十多岁的申请人跑不动了',
      body: '{person}申请遗属生活补助，档案里缺死亡注销证明复印件和亲属关系证明，第一次来少一样、第二次来另一份过期。老人七十多，坐一个小时公交过来，在窗口把袋子往桌上一放说「你们说哪样我再回去拿」。{days}内上级要报送认定名册。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场列一次告知清单，能内部核验的代查档案，确实要开的帮预约，办结前不再让老人跑第二趟' },
        { tier: 'good', mods: {}, text: '书面一次性告知所缺材料，预约上门收取件' },
        { tier: 'pass', mods: {}, text: '按规矩再列一次清单让家属补齐，说政策就是这样' },
        { tier: 'poor', mods: {}, text: '材料不齐退回，什么时候齐什么时候报，赶不上这批等下批' }
      ]
    },

    /* --- P3 审议部署（P：招聘目录口径之争）--- */
    {
      id: 'org.P3.a', affair: 'executive', line: 'org', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '招聘公告发出去三天，专业目录口径把两家单位架住了',
      body: '事业单位公开招聘公告里，{dept}要求「XX类专业」，报名者里相近名称的专业该不该过审，用人单位和主管部门各执一词：一个说按招生目录从严，一个说按培养方向从宽，几个岗位的资格审查已经停了两天。考生群里开始质疑「萝卜岗」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按教育部目录对照表统一审查口径并发布公告，争议专业现场论证，结论报备接受监督' },
        { tier: 'good', mods: {}, text: '从宽放行相近专业并书面说明理由，留痕备查' },
        { tier: 'pass', mods: {}, text: '从严执行原公告口径，落选的引导关注下批岗位' },
        { tier: 'poor', mods: {}, text: '悄悄调整条件让内定的人过审，别声张' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
