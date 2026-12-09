/* ============================================================================
 * L5-content/lines/samr.js —— 市场监督管理条线
 * ----------------------------------------------------------------------------
 * 依据：P0304（第 15 条）——经营主体登记注册与信用监管、食品安全全链条监管、
 *   药品化妆品医疗器械管理、特种设备安全、反垄断与反不正当竞争、价格监督检查、
 *   标准计量与检验检测认证、知识产权保护。
 *   主办典型：群体性食品药品安全事件、特种设备事故、虚假宣传与传销整治、
 *   价格异动与哄抬查处、涉企乱收费乱罚款纠治。（部门核心度：重要档）
 *
 * 本线的味道：管的事最琐碎、离群众最近、也最容易上新闻。
 *   ① 一条街上从早餐铺到电梯，出了事第一句都是「监管部门在干什么」
 *   ② 检查权、处罚权、许可权都在手上，说情的、递条子的最多
 *   ③ 报表与案卷两头都要经得起查，数字和程序比态度更值钱
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'samr',
    name: '市场监督管理',
    tier: '重要',
    depts: ['市场监督管理局', '市场监管局', '工商局'],
    clusters: ['supply', 'commerce_soe', 'livelihood'],
    note: '从早餐铺到电梯都归它管：食品药品、特种设备、价格与涉企收费，琐碎事最多、说情的最多'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'samr.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '节前食品安全排查，先要摸清辖区底数',
      body: '节前要搞食品安全大排查，主任让你先把辖区做熟食、冷链和小作坊的家底摸出来。台账上有的店早换了人，有的地址是空的，说{days}内必须报。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清食品经营底数更新台账：把系统台账、许可档案和网格员摸排表三样对起来，逐户标出换人、搬迁、停业的，异常的先上门核一遍再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核实高风险经营者再分批摸底：先查熟食、冷链及有投诉的小作坊，其他经营户标明待核并安排补查，不把旧数冒充核实数；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送底库疑点待复核：列明换人、空地址和未核户，提交核查计划，请主管明确期限和人员；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造辖区经营户底数：估个数填上去，反正上级也不会挨家查" }
      ]
    },

    /* --- C4 审批执行（科员：窗口与现场办结）--- */
    {
      id: 'samr.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '老人拎着过期糕点来投诉，让先去现场看看',
      body: '一位老人拎着一袋过期糕点来投诉，说孙子吃了拉肚子，小票还在。货架上那批货也许还没下架，所长让你先去{place}看现场，回来再定怎么处置。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟保全证据依法处置过期食品：现场核查货架和库房，受理投诉，依法下架、抽检或采取符合条件的强制措施，保留进货及销售凭证；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟控制涉事批次风险再处理赔偿：依法下架并保存证据，送检核实后协调赔偿和责任处理，优先阻断继续销售；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟受理投诉转执法审核：登记小票和症状线索，提交现场核查申请并告知办理时限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借消费纠纷拒查过期食品：跟老人说这属于消费纠纷，让他自己去找商家协商" }
      ]
    },

    /* --- C7 结果回写（科员：报表与台账）--- */
    {
      id: 'samr.C7.a', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '执法报表被退回，说立案数掉了一截',
      body: '月度执法报表被退回来，说立案数比上月掉了一截，要写清原因。手上这批案子本来月底才结，数字怎么填都得有个说法，报错了要通报。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐案核实跨月执法数据：把案子逐件列出来，注明立案、结案时间，属跨月办理的另附说明，让数字自己对得上；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列当月与跨月办结数：按正式统计口径报送，跨月事项单列解释，减少逐案附件但保留底账可核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交报表口径复核：附立结案清单和退回意见，报统计主管审核后按期更正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚记未结案件为已结：把没结的案子先记成已结，等下月再改回来" }
      ]
    },

    /* --- D2 前置把关（分管副职：专项方案）--- */
    {
      id: 'samr.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '食品安全专项检查要出方案，人手只够查几类',
      body: '上级部署食品安全专项检查，要求节前完成。辖区监管对象上千家，能派出去的就那么几个人，方案得写清查哪几类、谁带队、查出问题怎么处置。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按风险编排食品安全检查：按风险等级排出必查名单，明确带队人、检查表和处置口径，其余靠双随机覆盖，报分管审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中检查学校周边和农贸市场：先查学校周边和农贸市场，其余按网格分片包干" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交检查覆盖方案审议：将对象数量、现有人员和风险排序报分管审核，审定后下达具体任务" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚写检查方案并压下问题报告：方案写得漂亮点，实际让所里看着办，别报问题上来" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：监管处置与整改）--- */
    {
      id: 'samr.D5.a', affair: 'supervisory', phase: 5, roles: ['D'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '小区电梯半月困人两回，业主群已经炸了',
      body: '一台电梯半个月困了两次人，物业说配件没到，业主把维保记录拍照发到群里，问监管部门在干什么。分管让你带队去{place}现场核查，{days}内给说法。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查困人原因依法整改追责：调维保记录和困人报警时间，现场试运行，属维保不到位的立案查处，属配件问题的限期整改并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "停用故障设备并分步复查：依法确认风险后采取停用及替代服务措施，先验关键安全项目，其余整改列期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交故障调查及措施审核：保全报警、维保记录，报主管依法决定停用、检验和责任处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求物业压住业主却拒查隐患：给物业打个电话，让他们安抚一下业主，别把事闹大" }
      ]
    },

    /* --- M3 决策拍板（正职：处罚口径）--- */
    {
      id: 'samr.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '涉企乱收费的案子，罚不罚会上定不下来',
      body: '一起涉企乱收费的案子摆上会，涉案{amount}，罚不罚、按哪档罚，两个科室各有依据。企业是本地纳税大户，也有人来说情。班子成员都在等你拍这一下。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按证据和裁量基准处理乱收费：把收费依据、企业实际负担和同类案例摆出来，按裁量基准定档，说情的记录在案一并报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法从轻处罚并责令退费：仅在符合法定从轻条件时适用低档，退还不当收费，完整记录理由并拒绝说情" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交争议处罚法制会审：列明两科依据、同类案例及说情记录，集体审查后依法作决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系强弱免除乱收费责任：看谁打招呼硬就轻罚或者不罚，把案卷压下来" }
      ]
    },

    /* --- M6 监督问责（正职：打招呼与案卷）--- */
    {
      id: 'samr.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '案卷里夹着张写了名字的便条，签发前犯了难',
      body: '几件价格违法的案卷等着签发，其中一家的卷宗里夹着张便条，写着某位领导的关照。经办说这家老板跟上面熟，问要不要先搁一搁，等风头过去。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "报备说情并依法推进案件：按规定启动核查，把便条和说情情况一并登记报纪检，案子按法定程序走，不因招呼改变" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "回避关系干扰交独立承办：封存便条和接触记录，按程序调整涉利益冲突人员，案件在法定期限内继续办理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交说情材料监督审查：将便条登记报纪检，处罚意见交法制复核，不因说情压案" },
        { tier: 'poor', mods: {}, attr: { net: 2 }, decide: 'improper', text: "照顾关照对象降罚卖人情：顺水推舟把处罚改轻，卖个人情" }
      ]
    },

    /* --- M5 体系运转（正职：监管体系建设）--- */
    {
      id: 'samr.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监管对象越管越多，该把监管体系建起来了',
      body: '辖区经营主体一年比一年多，监管还靠人海战术和临时突击，检查记录散在各所，投诉办结的标准各所也不一样。上面反复提要建{subject}，经费和人员都还没着落，正职要定方向。',
      slots: { subject: { kind: 'word', words: ['信用监管体系', '食品安全全链条监管体系', '特种设备安全监管体系', '价格监管机制', '反垄断监管体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "试点建立风险分级监管体系：定监管体系框架：信用分级、双随机检查、投诉闭环，经费人员按体系配置，先试点再推开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步建立投诉闭环和信用分级：先把投诉闭环和信用分级建起来，其余分步推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监管体系预算人员方案：明确职责、试点范围和经费需求，报集体审议后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚设监管体系宣称建设完成：建个名义体系，方案写得好看，实际还是各所自己干" }
      ]
    },

    /* --- M6 机制监督（正职：执法监督机制化）--- */
    {
      id: 'samr.M6.e', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '执法数据各所口径不一，监督得有机制',
      body: '各所的执法数据报上来口径不一，有的只报处罚数，有的把调解也算进去，案卷抽查时紧时松。要建{subject}，把数据研判和案卷监督固定下来。 这件事的办理时限是{days}。',
      slots: { subject: { kind: 'word', words: ['执法监督机制', '案卷评查机制', '执法数据研判机制', '执法公示机制', '执法考核机制'] }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一执法数据与案卷监督标准：定统一数据口径和案卷评查标准，按季研判通报，问题所挂牌督办" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一报表再固定抽查制度：先统一报表口径，案卷抽查按制度固定下来" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交数据口径和评查规则会审：由法制及统计部门核对适用标准，集体审定后统一执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拼凑数据并虚做案卷评查：数据口径先凑齐就行，评查留个形式" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：迎检与保障）--- */
    {
      id: 'samr.E5.a', affair: 'supervisory', phase: 5, roles: ['E'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '暗访组已经住进辖区，通报随时会下来',
      body: '上级委托第三方暗访食品安全，人已经在{place}住了几天。台账、快检记录、后厨整改都还没补齐，谁也不知道会被抽到哪条街，通报随时可能下来。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实重点食品整改并如实报缺口：核查学校食堂和市场风险，补做真实检查、抽检及整改记录，历史缺失如实注明，不倒造台账" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中纠正最高风险点位：先处置现实食品隐患，其他台账缺口列真实整改计划，接受暗访抽查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送未闭环问题及整改申请：列明缺失记录、未整改事项和资源需求，交主管审查并跟踪" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托人干扰食品安全暗访：打听到暗访组住哪，托人去打招呼" }
      ]
    }

  ], 'samr');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
