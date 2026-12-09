/* ============================================================================
 * L5-content/lines/medins-more2.js —— 医保线补写 3 张（people/cross 缺口）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'medins'。
 * 缺口依据 _dev/linecensus.js：medins 14 条 ppl1/crs1，E 格=0。
 * 本批：E5×1（集采药疗效争议）、D5×1（慢性病报销大厅）、P3×1（三部门移送口径）。
 * 本线味道：总额是死的、病人是活的；政策文里一个比例，窗口前就是一场架。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- E5 要素与资金配置（E：集采药疗效争议）--- */
    {
      id: 'medins.E5.a', affair: 'service', line: 'medins', phase: 5, roles: ['E'], size: 1.0, cluster: 'supply',
      source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '集采药换批号后，停药求原研的排到了窗口',
      body: '{subject}集采中选药换供应厂家后，慢性病人反映「吃了跟没吃一样」，定点机构窗口天天有人要求开原研药，开不到就在大厅坐着不走。有医生私下让患者自费院外购药，舆情截图已经传开。协议里中选药品使用率还要考核。',
      slots: { subject: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "收集疗效反馈并建立合规替代渠道：组织定点机构做疗效反馈专项收集，向就诊群众公布替代选择和双通道购药渠道，异常反应批次报上级药监" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留集采供应并告知自费备选：在定点机构开通原研药自费备选告知，统一答复口径贴到窗口" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报疗效争议申请专业评估：登记不良反应和临床意见，按审定结果调整供应" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "封堵患者购药和反馈渠道：为保使用率一概禁止院外引导，借登记施压投诉人" }
      ]
    },

    /* --- D5 处置（D：慢性病报销大厅）--- */
    {
      id: 'medins.D5.j', affair: 'service', line: 'medins', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '慢性病报销比例调整落地，老人算不清账在大厅吵',
      body: '新报销口径{days}前生效，门诊起付线分段算，大厅里老爷子拿着三张收费单算不明白，认定是窗口多扣了他的钱，嗓门越来越大，后面排队的跟着起哄。窗口说按系统算的没错，就是解释不清。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "设解读专窗并纠正结算差错：设老年解读专窗，把新旧口径对比做成一张纸贴大厅，错的当场补退并留联系方式回访" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "当面复核三单并增加引导员：把三张单子当面对一遍，出入的走差错更正流程，加派一名引导员" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转入费用复核程序：打印明细，受理异议并书面告知依据和期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把解释责任推给上级热线：口径是上级定的，让他们打咨询电话问去" }
      ]
    },

    /* --- P3 审议部署（P：基金监管移送三部门口径）--- */
    {
      id: 'medins.P3.a', affair: 'supervisory', line: 'medins', phase: 3, roles: ['P'], size: 1.5, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '基金监管查出的违约机构，三家处理口径定不下来',
      body: '飞行检查查实{dept}存在串换药品和虚假结算，涉及金额{amount}。按职责要分别移送：协议处理在医保、行政处罚在市场监管、医师执业记分在卫健——三家的裁量基准不一样，先来一个说「等别家处理完再动」，案子在三家手里转了两圈。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "牵头督促三线分别依法处理：牵头开联席会，按「协议、行政、执业」三条线同时走，各出各的处理互不替代，时限写进会议纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督促医保先作协议处理再衔接两线：先按服务协议暂停结算并公开通报，行政与执业处理函商两家限期办" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联席会审定移送与期限：各部门保全证据，在法定权限内办理并报进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "督促追回后免追其他责任：以保就医为由要求违约金和应罚事项从宽" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
