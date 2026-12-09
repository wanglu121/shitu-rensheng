/* ============================================================================
 * L5-content/lines/miit-more7.js —— 工信线补写 15 张（基准批 4:1:1:2，17→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'miit'。
 * 本批构成：own 7 / bureau 2 / cross 2 / people 4。
 * 本线味道：厂房里的机器不停，报表里的数字要真——产业是熬出来的，不是喊出来的。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：技改项目台账）--- */
    {
      id: 'miit.C1.f', affair: 'clerical', line: 'miit', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '技改项目台账，{amount}个项目「设备到了产线没动」',
      body: '技改项目台账：{amount}个在建项目设备已进场{days}却未投产——有的是厂房手续没走完，有的是「买设备套补贴」。台账{days}内要出分类处置意见。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类帮办与核实追回套补：分类处置：手续卡壳的帮办提速，疑似套补的现场核验产线联动，查实套补的追回资金并取消资格；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟逐项目核实并限期报投产计划：逐一现场核验，投产计划限期明确；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交设备未投产项目复审：按实标待核，等主管审定续助或追款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把设备进场冒充已投产完成：设备到了就算开工，报表照填" }
      ]
    },

    /* --- C5 要素与资金配置（own：中小企业专项资金台账）--- */
    {
      id: 'miit.C5.f', affair: 'executive', line: 'miit', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '中小企业专项资金{amount}，「大企业」挤进了申报名单',
      body: '中小企业专项资金台账：申报名单里{amount}家营收超限的「中小企业」——子公司拆分申报、关联企业抱团。{days}内要定拨付名单。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依政策划型核资格并公示：依法核关联与拆分规则，不自行扩大合并口径，超限按规则剔除；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟剔明确超限者再核疑似关联：明显超限的剔除，疑似的核查再定；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交划型争议专项审查：争议额度暂缓，合规小微按期办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "免查超限企业按先到先得拨钱：大企业也是企业，先到先得" }
      ]
    },

    /* --- D2 方案与部署（own：工业稳增长部署）--- */
    {
      id: 'miit.D2.f', affair: 'deliberative', line: 'miit', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '工业稳增长部署，「催报表」还是「解难题」',
      body: '工业稳增长专项部署：规上企业产值连续{days}下滑，科室的方案是「逐企业催报稳产承诺」。企业实际卡在{amount}的回款和限电。方案{days}内要定调。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按企业回款用电订单分办困难：按「一企一策」解难题定调：回款、用电、订单三本账摸清，能协调的当场分办，报表只作结果不作手段" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点企业走访后清单交办：重点企业上门走访，问题清单化交办" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交稳增长专项方案会审：将承诺与真实困难分列，审定资源安排再执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求企业挪产值凑上报日期：让企业「把产值匀到上报的日子」" }
      ]
    },

    /* --- D4 审批执行（own：无线电台站审批）--- */
    {
      id: 'miit.D4.f', affair: 'executive', line: 'miit', phase: 4, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '电台站审批，{person}的「测试站」要建在飞机航线下',
      body: '{person}申请设无线电台站做产品测试，坐标一标——正对航线进近面，电磁环境评估也提示干扰风险。批、否、还是换址，{days}内要答复。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法拒批风险站并推荐合规场地：按电磁兼容与空域保护规定不予批准并书面说明，协助推荐合规测试场地，审批依据公开可查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "指导换址后重新评估申报：要求换址重新评估后再审" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交电磁风险专项技术审查：未消除风险前暂缓许可并书面告知" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放行航线下风险测试台站：客户催得紧，先批了再说" }
      ]
    },

    /* --- D5 处置（own：淘汰落后产能处置）--- */
    {
      id: 'miit.D5.k', affair: 'clerical', line: 'miit', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '落后产能装置「白天停产夜里冒烟」，{amount}万吨拆不拆',
      body: '列入淘汰清单的{amount}万吨产能装置，白天停产夜里偷偷生产——电费单不会说谎。业主托话说「拆了要赔{amount}」。断电、拆毁、还是再宽限，{days}内要执行到位。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法停供去功能化并同步安置：按淘汰计划执行到位：联合断电+主要装置去功能化并影像留档，职工安置方案同步启动，绝不接受「白天停夜里开」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法断电封存后分期拆除：先断电封存，拆除按计划排期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定淘汰执行手续：保全夜产证据，依法停止违法生产并待批准处置" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放任淘汰装置夜间继续生产：清单归清单，生产的事眼闭一只" }
      ]
    },

    /* --- D6 处置问责（own：惠企资金骗补追责）--- */
    {
      id: 'miit.D6.f', affair: 'executive', line: 'miit', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「纸面技改」骗补{amount}，{person}的公司连厂房都是租的',
      body: '「纸面技改」骗补查实{amount}：{person}的公司租厂房摆旧设备拍照、项目书抄袭隔壁企业。资金已拨付{days}。追回、移送、堵漏，{days}内要出方案。',
      /* 2026-11-25 金额修复：骗补金额为巨额语义，显式走 govInvest 档（见 superv.P2.a 同口径） */
      slots: { person: { kind: 'person' }, amount: { kind: 'money', base: 'govInvest' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追回骗补并移送堵申报漏洞：全额追回并移送：资金追缴、取消资格、按骗取补贴性质移交处置，申报环节增加「设备联网核验」，堵住纸面申报漏洞" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "追回取消资格再分线依法移送：本批核查先收回资金，犯罪线索不因退还免移送" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交骗补证据专项审查：依法保全设备和资金资料，待审定追缴移送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用停下年补贴替代追本年骗款：企业也不容易，下年度不给就是了" }
      ]
    },

    /* --- M6 处置问责（own：工业数据造假问责）--- */
    {
      id: 'miit.M6.k', affair: 'executive', line: 'miit', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '工业产值「注水{amount}」被上级点名，经办说「是领导让加的」',
      body: '工业运行数据被上级比对出注水{amount}：{cnt}家企业的产值在报表上「被增长」。经办甩出聊天记录——「是领导让加的」。责任与整改{days}内要向上级报告。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "还原数据并分清授意经办责任：数据还原+责任到人：按原始凭证逐月还原上报，授意与经办分别认定责任，统计法责任条款原文引用，不搞「口径问题」遮羞" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更正数据后单线核问责：先还原数据，责任认定随后报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交原始凭证与聊天记录审查：如实报告注水，不提前作免责结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除授意记录统一虚假口径：让经办的把记录删了，口径统一" }
      ]
    },

    /* --- E2 方案与部署（bureau：省厅工业数据报送）--- */
    {
      id: 'miit.E2.c', affair: 'executive', line: 'miit', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅运行数据报送，{amount}家企业「停产了还报数」',
      body: '省厅月度运行数据{days}内报：样本里{amount}家企业实际已停产，可系统里还在「自动生成」产值。报核实数会拉低全区排名，报系统数是自欺。要你定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "剔停产虚数并报退出培育情况：据实剔除停产企业并附逐家核查记录，排名下滑主动作情况说明，同时报企业退出与新增培育台账" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "报真实运行数并简化帮扶说明：停产企业剔除，说明从简" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报系统自动产值异常请求核查：停产样本单列不计真实产出，等口径审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "沿用上月产值给停产企业报数：停产企业按上月的数「延续」填报" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：数字经济试点申报）--- */
    {
      id: 'miit.E5.f', affair: 'executive', line: 'miit', phase: 5, roles: ['E'], size: 1.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '数字经济试点申报，「包装{amount}个项目」还是「报一个成一个」',
      body: '上级数字经济试点申报启动，科室想「多报{amount}个项目提高命中率」，可多数项目连落地主体都没有。申报方案{days}内要报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "申报有主体场景投入的项目：真实成熟项目申报，未成熟项目进培育库，不凑空壳数量" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中申报少量最成熟项目：报两三个成熟项目，其余培育" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交试点项目资格会审：附成熟度与主体缺口，获批后按指导申报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄邻县项目书冒充本地：把邻县的项目书改改抄一份" }
      ]
    },

    /* --- M3 跨部门协调（cross：基站建设协调）--- */
    {
      id: 'miit.M3.h', affair: 'service', line: 'miit', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '基站建设卡在「小区进场」，{dept}说「群众的事你们去做」',
      body: '移动网络基站建设{amount}处卡在小区进场：物业要「进场费」，业主怕辐射，{dept}说协调群众不归自己管。{place}三个小区联名反对。协调机制{days}内要破局。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立听证检测与合规进场机制：「三方进场机制」定案：物业费减免与进场规范挂钩、环检数据现场公示、社区牵头业主听证，选址异议小区先协商后施工" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商成熟小区并为僵持点换址：先做通两个小区，僵持的换址" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请住建与社区会商进场争议：公示材料并依法确定物业和业主参与路径" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "指使运营商半夜偷装基站：让运营商半夜偷偷把基站装了" }
      ]
    },

    /* --- M5 要素与资金配置（cross：散乱污联动）--- */
    {
      id: 'miit.M5.h', affair: 'executive', line: 'miit', phase: 5, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「散乱污」整治{amount}家，断电名单里有「纳税大户」',
      body: '联合整治摸排出{amount}家「散乱污」，断电名单里有年纳税{amount}的「纳税大户」——{dept}说「手下留情」，生态环境说「标准面前无大户」。执行方案{days}内要定。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按统一标准整治并提供入园出路：按整治标准统一执行：该断电的断电，纳税大户同步给出「搬迁入园+技改达标」出路并明确时限，两套标准一寸不让" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法分期整改符合延期条件企业：不按纳税额区别尺度，逾期同样停供，需立即制止的先制止" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交停供名单合法性审查：列明违法和整改依据，不用大小户区分处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "从整治名单删除纳税大户：纳税大户动不得，名单划掉几家" }
      ]
    },

    /* --- C4 审批执行（people：企业诉求窗口）--- */
    {
      id: 'miit.C4.i', affair: 'supervisory', line: 'miit', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的小厂「想上规」，窗口说「等指标」',
      body: '{person}的小厂年产值刚好到入规线，想申报「规上企业」拿政策，窗口答复「等年度指标、明年再来」——可政策资金{days}后就截止。他在窗口反复问：到底卡在哪？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟受理达标企业并纠正指标误口径：按标准应入尽入：符合条件的当期受理，政策申报截止前专人辅导材料，「指标」说法纠正并内部通报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟当期受理并辅导申报材料：受理申报，材料辅导跟上；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认入规批次与申报时限：登记真实资格，书面说明可走路径，不虚称下批优先；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "暗示找关系才能排入指标：指标就那么多，让他找关系排队去" }
      ]
    },

    /* --- D5 处置（people：基站辐射投诉）--- */
    {
      id: 'miit.D5.l', affair: 'service', line: 'miit', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{place}业主投诉基站「辐射致癌」，检测报告他们不信',
      body: '{place}业主集体投诉楼顶基站「辐射致癌」，既有检测报告合格他们不信，说「报告是运营商买的」。拆了基站整栋楼信号归零，又是另一轮投诉。{days}内要给说法。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组织独立检测并公开标准解读：第三方独立检测+业主代表全程见证：结果现场解读并留档公示，普及国家标准对照，检测费用专项列支，不让运营商自证清白" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "邀请业主代表见证复测：约业主代表共同见证第三方检测" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交辐射投诉复核程序：附已有报告和疑点，依法告知检测机构与时限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未评估就强拆合规基站息事：先拆了平息，信号的事再说" }
      ]
    },

    /* --- M6 处置问责（people：企业搬迁员工安置）--- */
    {
      id: 'miit.M6.l', affair: 'supervisory', line: 'miit', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '工厂「说搬就搬」，{amount}名工人的社保断在半路',
      body: '{person}等{amount}名工人反映：工厂搬迁外地，社保断缴{days}、工资结了一半，厂里电话无人接。搬迁是市场行为，但社保和欠薪不是。处置意见{days}内要出。',
      slots: { person: { kind: 'person' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调欠薪社保执法并衔接就业帮扶：欠薪与社保双线交办：实控人约谈限期补缴补发，达到欠薪移送标准的坚决移转，转岗衔接与人社帮扶同步启动" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "跨地联动追缴并协助转岗：不以无依据社保垫付替代企业补缴义务" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "登记移送劳动监察与社保机关：登记诉求转劳动监察" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借工厂搬迁推工人跨省自追：厂都搬走了，工人自己去外地要" }
      ]
    },

    /* --- E3 跨部门协调（people：中小企业账款拖欠研判）--- */
    {
      id: 'miit.E3.e', affair: 'service', line: 'miit', phase: 3, roles: ['E'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '清欠研判会：{amount}的政府项目尾款「在走流程」',
      body: '中小企业账款拖欠研判：{amount}的政府项目尾款拖欠集中在「验收后待拨」环节，财政说按进度、业主说等审计。企业 {person} 的资金链已经断了{days}。化解路径{days}内要报。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按合法付款条件推进验收清欠：已达到约定付款条件的排表支付，审计依法并联，不免必要审核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按合同支付已核部分尾款：已验收项目先行拨付一半" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交存量欠款分期方案审议：如实列拖欠和付款义务，待财政依法审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借财政没钱无限拖欠企业：财政没钱，让企业再等等" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
