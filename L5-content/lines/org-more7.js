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
      slots: { amount: { kind: 'count' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐卷追真实缺页并依法说明：逐卷列缺口清单发函追索，实在无法补的按档案管理规定出具情况说明，绝不做「手工补一张」；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批补齐可调原件再验收：缺口发函限期追补，验收前能补多少补多少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺档数字化验收口径审查：缺页卷单列待核，纸质原卷保留不伪报完整；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "模仿字迹手补假档案页：补两页看不出差别，找字迹像的补上" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依专业目录认定并统一留档：按教育部专业目录据实认定并书面说明，拿不准的请示专业主管部门，认定口径存档作为后续同类情形依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提交等效专业证明集体研究：允许按政策论证培养内容，结论公开适用于同类考生；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请专业主管解释资格适用：保留报名和复审资料，审定前不任意放行；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照关系让专业不符考生过审：有人打过招呼说这孩子不错，过了吧" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按需求重排并合并低效班次：按参训需求重新排班并压减合并低效班次，调整方案说明原因报备，年底突击花钱的口子坚决不留；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟取消重复主题保留分期班次：下半年班次按序开，取消重复主题；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交培训预算调整审议：列实际支出和需求，余额依财务规定处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "包装考察旅游成培训花预算：把钱花到几个「考察学习」班上，也算培训" }
      ]
    },

    /* --- D4 审批执行（own：换届人事方案程序把关）--- */
    {
      id: 'org.D4.d', affair: 'deliberative', line: 'org', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '换届人事方案把关，{amount}个岗位的程序要件「回头补」',
      body: '换届人事方案审核：{amount}个岗位的民主推荐、谈话记录不齐，个别岗位想「先报到后补程序」。程序瑕疵现在指出还有时间，过会再改就难了。把关意见{days}内要出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回补齐实质程序后再上会：要件不齐的一律退回补齐程序再上会，「先上车后补票」的明确否决并说明纪律要求，把关意见留档" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批上会已齐岗位：缺项限期完成真实推荐谈话，未齐者不随批报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交换届程序要件专项复核：未完成项如实标待审，不用事后补件掩盖" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "让岗位先报到后补任用程序：换届时间紧，程序后补也是补" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报缺项并分层核经办把关责任：据实写明「程序要件缺失」并逐级报告，相关经办与把关责任分别认定，不因人调离而终止" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重访当事人与经办后再定责：先补查当事人与经办人，结论待定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交缺档与破格条件专项审查：保留原卷，不能以资料不全直接免责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借人已提拔终止倒查：人都提起来了，倒查别自己打自己脸" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按提名考察讨论决定逐环节核责：按任用程序各环节据实划分：提名、考察、讨论、决定四环节逐一对人定责，授意与代签分别认定，不搞「各打五十大板」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核签批主责再审其他参与：责任依证据分档，不自动免口头授意者责任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交授意代签链条专项审定：如实报集体与个人行为，等待有权机关问责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让调走者担全责保护在岗人员：让已经调走的那位「负全责」最省事" }
      ]
    },

    /* --- E2 方案与部署（bureau：选人用人专项检查迎检）--- */
    {
      id: 'org.E2.c', affair: 'executive', line: 'org', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '选人用人专项检查{days}后进驻，自查已翻出{amount}处问题',
      body: '上级选人用人专项检查{days}后进驻，自查翻出{amount}处程序瑕疵：个别批次讨论记录过简、一份公示期不足。主动报还是等检查组翻出来，口径要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "主动报问题清单并依法整改：自查问题清单主动报送并附整改台账，瑕疵成因逐条说明到环节，绝不藏——藏住一件，查实一件，性质就变了" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "边查边补实质程序再报阶段成果：边查边改，瑕疵件先程序补正" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交自查缺项申请纠正程序指导：如实报告公示不足和记录缺口" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪改记录和公示日期凑程序：把讨论记录「完善完善」，公示期改够数" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：职级职数核定）--- */
    {
      id: 'org.E5.d', affair: 'executive', line: 'org', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级核定职级职数，{amount}个超配岗位要「只出不进」',
      body: '上级核定职级职数：本地超配{amount}个，要求「只出不进、自然消化」，消化期{days}。可一线单位等着职级激励稳队伍，压着不给又伤积极性。消化方案要你定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按只出不进消化超配并争取合法激励：退休空缺用于减少超配，回到核定职数内才按规定晋升" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "执行消化表并另报一线政策申请：仅在上级依法允许范围争取激励，不先补超配岗位" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请核定消化期限与职数适用：执行现行禁增要求，等待合法解释" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "违规先提急需岗位继续超配：先把急需的岗位提了，超配算历史遗留" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依双重管理落实协管并报分歧：按双重管理规定据理力争并书面沟通：协管意见限时反馈入档，任免沟通程序逐条对照文件，分歧事项报共同上级裁定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "加急沟通补本次任免协管程序：约谈其上级人事部门，把程序补齐" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请共同上级审定协管分歧：书面列文件依据，不擅自改成纯备案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借垂直人事放弃应有协管：人家单位的人事，我们少掺和" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一分层待遇与兑付责任会签：按「一表统稿」定案：人才分层、待遇分档、兑付主体三列一张表，三部门会签后发布，防止政策兑现时扯皮" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法采用中间标准控制预算：核政策与财力后统一发布，明确过渡而不机械折中" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三部门标准差异会审：未统一前暂缓新待遇发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让三部门各发相互矛盾待遇：谁的钱谁说了算，各发各的政策" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核公告解释并统一书面答复：按公告与主管部门解释口径出具书面答复并挂网公示，同类咨询统一答复，报名前留足复核时间；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟请主管个案解释再推广口径：请示资格条件主管科室后书面答复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交应届资格专项复审：保留毕业与社保记录，按法定期限答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让考生自读公告拒绝解释：公告写着呢自己看，别来烦窗口" }
      ]
    },

    /* --- D5 处置（people：村干部待遇诉求）--- */
    {
      id: 'org.D5.g', affair: 'service', line: 'org', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '离任村干部{amount}人联名：「干了三十年，补贴差一截」',
      body: '{amount}名离任村干部联名反映生活补贴与邻县差一截，还提到「任职年限认定不认工龄」。诉求真实但政策在上级。接谈方案与上报口径{days}内要出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核任职台账并专项上报合理诉求：接谈+上报双线：逐人核对任职年限台账当面反馈，合理诉求形成专项报告向上级反映并书面告知代表进度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核实个案先反馈再汇总请示：先核台账再答复，诉求汇总上报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级解释补贴年限口径：按现行待遇执行，诉求登记并依法告知" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借邻县差异拒核本地补贴：让他们找邻县比去，我们管不了别的县" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核岗位论证并据实纠正回应举报：初核与公开并行：岗位条件论证过程、考察记录逐项核对，属实即纠并追责，不属实也书面回复举报人释疑，不捂盖子" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中初核事实再分线追责答复：先初核出事实，按结果处理并回复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交巡视转办线索专项审查：保全岗位条件与考察记录，未核完不声称合规" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "追查举报人保护被举报者：查查举报人是谁，别让老实人寒心" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
