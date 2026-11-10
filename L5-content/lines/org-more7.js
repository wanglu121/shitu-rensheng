/* ============================================================================
 * L5-content/lines/org-more7.js —— 组织线补写 13 张（基准批 4:1:1:2，19→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'org'。
 * 本批构成：own 6 / bureau 2 / cross 2 / people 3。
 * 本线味道：档案纸薄，责任千钧——一个名字进进出出，走错了就是一辈子。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：干部档案数字化台账）--- */
    {
      id: 'org.C1.e', affair: 'clerical', line: 'org', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '干部档案数字化台账，{amount}卷档案「缺页待补」拖了一年',
      body: '档案数字化进度台账：{amount}卷档案标注「缺页待补」，最久的拖了一年——借出去的考核表没还，离职干部的处分决定缺联。数字化验收{days}后开始。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐卷列缺口清单发函追索，实在无法补的按档案管理规定出具情况说明，绝不做「手工补一张」' },
        { tier: 'good', mods: {}, text: '缺口发函限期追补，验收前能补多少补多少' },
        { tier: 'pass', mods: {}, text: '缺页的跳过数字化，纸质照旧保管' },
        { tier: 'poor', mods: {}, text: '补两页看不出差别，找字迹像的补上' }
      ]
    },

    /* --- C4 审批执行（own：公务员招录资格复审）--- */
    {
      id: 'org.C4.e', affair: 'executive', line: 'org', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '资格复审，笔试第一的{person}专业差了「半个字」',
      body: '资格复审：笔试第一的{person}所学专业与岗位要求差了半个字——「XX工程」与「XX工程管理」。同类岗位往年放行过。过与不过，{days}内要定，定了就是先例。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按教育部专业目录据实认定并书面说明，拿不准的请示专业主管部门，认定口径存档作为后续同类情形依据' },
        { tier: 'good', mods: {}, text: '集体研究一次，结论书面留痕' },
        { tier: 'pass', mods: {}, text: '按「就宽不就严」放行，别惹舆情' },
        { tier: 'poor', mods: {}, text: '有人打过招呼说这孩子不错，过了吧' }
      ]
    },

    /* --- C5 要素与资金配置（own：干部教育培训经费）--- */
    {
      id: 'org.C5.e', affair: 'clerical', line: 'org', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '培训经费台账，{amount}的班次预算全堆在下半年',
      body: '干部教育培训经费台账：{amount}预算按计划该走完六成，实际支出不足两成——班次全堆下半年，年底又要突击花钱。经费调整方案{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按参训需求重新排班并压减合并低效班次，调整方案说明原因报备，年底突击花钱的口子坚决不留' },
        { tier: 'good', mods: {}, text: '下半年班次按序开，取消重复主题' },
        { tier: 'pass', mods: {}, text: '预算就该留着，年底花不完上交也行' },
        { tier: 'poor', mods: {}, text: '把钱花到几个「考察学习」班上，也算培训' }
      ]
    },

    /* --- D4 审批执行（own：换届人事方案程序把关）--- */
    {
      id: 'org.D4.d', affair: 'deliberative', line: 'org', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '换届人事方案把关，{amount}个岗位的程序要件「回头补」',
      body: '换届人事方案审核：{amount}个岗位的民主推荐、谈话记录不齐，个别岗位想「先报到后补程序」。程序瑕疵现在指出还有时间，过会再改就难了。把关意见{days}内要出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '要件不齐的一律退回补齐程序再上会，「先上车后补票」的明确否决并说明纪律要求，把关意见留档' },
        { tier: 'good', mods: {}, text: '补齐要件后再排上会，时限写死' },
        { tier: 'pass', mods: {}, text: '材料先报上去，有意见再改' },
        { tier: 'poor', mods: {}, text: '换届时间紧，程序后补也是补' }
      ]
    },

    /* --- D5 处置（own：选拔任用倒查）--- */
    {
      id: 'org.D5.f', affair: 'supervisory', line: 'org', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '倒查两年任用档案，{person}的破格提拔「找不到推荐记录」',
      body: '「带病提拔」倒查：{person}两年前破格提拔的档案里，民主推荐表缺席、考察谈话只有两人且都已调离。倒查结论怎么写、往哪个层级报，{days}内要定。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '据实写明「程序要件缺失」并逐级报告，相关经办与把关责任分别认定，不因人调离而终止' },
        { tier: 'good', mods: {}, text: '先补查当事人与经办人，结论待定' },
        { tier: 'pass', mods: {}, text: '档案缺页是历史问题，写「资料不全」了事' },
        { tier: 'poor', mods: {}, text: '人都提起来了，倒查别自己打自己脸' }
      ]
    },

    /* --- M6 处置问责（own：违规提拔追责）--- */
    {
      id: 'org.M6.e', affair: 'supervisory', line: 'org', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '违规任用通报到了，「谁签的字谁负责」对不上人',
      body: '上级通报{place}一起违规任用，追责卡在签批人——当时代职的、代签的、口头授意的混在一起，谁都不认全责。责任划分意见{days}内要报上级。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按任用程序各环节据实划分：提名、考察、讨论、决定四环节逐一对人定责，授意与代签分别认定，不搞「各打五十大板」' },
        { tier: 'good', mods: {}, text: '主要签字人担主责，其余批评教育' },
        { tier: 'pass', mods: {}, text: '写成「集体把关不严」，集体检讨' },
        { tier: 'poor', mods: {}, text: '让已经调走的那位「负全责」最省事' }
      ]
    },

    /* --- E2 方案与部署（bureau：选人用人专项检查迎检）--- */
    {
      id: 'org.E2.c', affair: 'executive', line: 'org', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '选人用人专项检查{days}后进驻，自查已翻出{amount}处问题',
      body: '上级选人用人专项检查{days}后进驻，自查翻出{amount}处程序瑕疵：个别批次讨论记录过简、一份公示期不足。主动报还是等检查组翻出来，口径要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '自查问题清单主动报送并附整改台账，瑕疵成因逐条说明到环节，绝不藏——藏住一件，查实一件，性质就变了' },
        { tier: 'good', mods: {}, text: '边查边改，瑕疵件先程序补正' },
        { tier: 'pass', mods: {}, text: '检查组问什么答什么，别主动递刀' },
        { tier: 'poor', mods: {}, text: '把讨论记录「完善完善」，公示期改够数' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：职级职数核定）--- */
    {
      id: 'org.E5.d', affair: 'executive', line: 'org', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级核定职级职数，{amount}个超配岗位要「只出不进」',
      body: '上级核定职级职数：本地超配{amount}个，要求「只出不进、自然消化」，消化期{days}。可一线单位等着职级激励稳队伍，压着不给又伤积极性。消化方案要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「退休空转一个补一个」刚性消化并排表公示，一线倾斜政策向上级专项争取，不搞暗度陈仓' },
        { tier: 'good', mods: {}, text: '消化排表执行，急难一线个案报批' },
        { tier: 'pass', mods: {}, text: '暂缓执行，等下轮核定再说' },
        { tier: 'poor', mods: {}, text: '先把急需的岗位提了，超配算历史遗留' }
      ]
    },

    /* --- M3 跨部门协调（cross：垂直部门干部双重管理）--- */
    {
      id: 'org.M3.f', affair: 'supervisory', line: 'org', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '垂直部门班子调整，{dept}说「我们的干部我们定」',
      body: '垂直管理{dept}班子调整，任免程序要征求地方意见——{dept}上级却发话「条条管干部，地方备案即可」。年度考核、协管意见还压着没走。双重管理怎么落，协调会{days}内开。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按双重管理规定据理力争并书面沟通：协管意见限时反馈入档，任免沟通程序逐条对照文件，分歧事项报共同上级裁定' },
        { tier: 'good', mods: {}, text: '约谈其上级人事部门，把程序补齐' },
        { tier: 'pass', mods: {}, text: '条条单位惹不起，备案就备案吧' },
        { tier: 'poor', mods: {}, text: '人家单位的人事，我们少掺和' }
      ]
    },

    /* --- M5 要素与资金配置（cross：人才政策联审）--- */
    {
      id: 'org.M5.e', affair: 'executive', line: 'org', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '人才引进政策联审，{amount}的安家费「三部门三套标准」',
      body: '人才政策联审：{amount}的安家费标准，{dept}一套口径、人社一套、财政又一套——同一个博士三个金额。政策{days}后要发布，标准打架会被看笑话。统稿要你拍板。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「一表统稿」定案：人才分层、待遇分档、兑付主体三列一张表，三部门会签后发布，防止政策兑现时扯皮' },
        { tier: 'good', mods: {}, text: '取中间标准统一，各自职责划清' },
        { tier: 'pass', mods: {}, text: '先发布再说，兑现时个案处理' },
        { tier: 'poor', mods: {}, text: '谁的钱谁说了算，各发各的政策' }
      ]
    },

    /* --- C4 审批执行（people：招考咨询窗口）--- */
    {
      id: 'org.C4.f', affair: 'service', line: 'org', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}问招考「应届身份」，公告里一句话三种解读',
      body: '{person}咨询招考资格：公告写「应届毕业生」，他去年毕业今年首缴社保，算不算？窗口答「按惯例不算」，隔壁窗口说「看社保」。报名{days}后截止。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按公告与主管部门解释口径出具书面答复并挂网公示，同类咨询统一答复，报名前留足复核时间' },
        { tier: 'good', mods: {}, text: '请示资格条件主管科室后书面答复' },
        { tier: 'pass', mods: {}, text: '口头说个大概，让他自己判断' },
        { tier: 'poor', mods: {}, text: '公告写着呢自己看，别来烦窗口' }
      ]
    },

    /* --- D5 处置（people：村干部待遇诉求）--- */
    {
      id: 'org.D5.g', affair: 'service', line: 'org', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '离任村干部{amount}人联名：「干了三十年，补贴差一截」',
      body: '{amount}名离任村干部联名反映生活补贴与邻县差一截，还提到「任职年限认定不认工龄」。诉求真实但政策在上级。接谈方案与上报口径{days}内要出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '接谈+上报双线：逐人核对任职年限台账当面反馈，合理诉求形成专项报告向上级反映并书面告知代表进度' },
        { tier: 'good', mods: {}, text: '先核台账再答复，诉求汇总上报' },
        { tier: 'pass', mods: {}, text: '答复「按现行政策执行」' },
        { tier: 'poor', mods: {}, text: '让他们找邻县比去，我们管不了别的县' }
      ]
    },

    /* --- M6 处置问责（people：举报选人用人不公）--- */
    {
      id: 'org.M6.f', affair: 'supervisory', line: 'org', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '「萝卜招聘」的帖子挂了{days}，{person}实名举报到巡视组',
      body: '「萝卜招聘」帖子挂{days}，{person}实名向巡视组举报：某岗位条件几乎照着一人简历写。巡视组转办件{days}内要初核报告。查实、查否、还是部分属实，每一步都被盯着。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '初核与公开并行：岗位条件论证过程、考察记录逐项核对，属实即纠并追责，不属实也书面回复举报人释疑，不捂盖子' },
        { tier: 'good', mods: {}, text: '先初核出事实，按结果处理并回复' },
        { tier: 'pass', mods: {}, text: '回复「经核程序合规」，息事宁人' },
        { tier: 'poor', mods: {}, text: '查查举报人是谁，别让老实人寒心' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
