/* ============================================================================
 * L5-content/lines/health-more7.js —— 卫健线补写 18 张（基准批 4:1:1:2，14→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'health'。
 * 本批构成：own 9 / bureau 2 / cross 3 / people 4。
 * 本线味道：听诊器听得见心肺，听不见人心——制度补在出事之后，痛在出事之前。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：预防接种台账）--- */
    {
      id: 'health.C1.f', affair: 'supervisory', line: 'health', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '预防接种台账，{amount}支疫苗「冷链断记{days}」',
      body: '接种点台账核验：{amount}支疫苗运输环节冷链温度记录断了{days}——记录纸是空白的。疫苗是否失效没人敢打包票。处置意见{days}内要出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核可疑冷链批次并依法停用评估：固定运输记录，依规范组织专业评估和必要检测，已接种者登记咨询，不擅定所有疫苗失效；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批追溯接种与备用供给：可疑苗停用，优先核最近接种儿童，其余逐步补查，接受全量追溯周期；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报温控记录缺失待专业结论：附批号与运输资料，请疾控审定适用处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "补假温度记录继续用苗：明知冷链不明仍伪造台账后发放接种" }
      ]
    },

    /* --- C4 审批执行（own：诊所备案校验）--- */
    {
      id: 'health.C4.i', affair: 'service', line: 'health', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '诊所备案校验，{amount}家「执业医师」查无此人',
      body: '诊所备案校验：{amount}家诊所登记的「执业医师」在系统里查无注册信息——有的是退休返聘没备案，有的是直接挂名。校验{days}内要出结论。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核注册资质并依法处理异常诊所：区分系统漏录、返聘备案与实际无资质，由有权机关依法处理，不仅凭查询无记录认定犯罪；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批补正有真实资格者：有效证书核验后依法办理登记，挂名疑点另核，接受校验结论分期；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交执业资质缺项审核：附注册查询与诊所材料，待主管负责人核定补正或执法路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任老医生无备案执业：不核真实医师和挂名事实，允许不合条件继续开诊" }
      ]
    },

    /* --- C5 要素与资金配置（own：基本公卫经费台账）--- */
    {
      id: 'health.C5.g', affair: 'supervisory', line: 'health', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '基本公卫经费台账，{amount}的「服务量」是纸上的',
      body: '基本公卫经费台账核对：{amount}对应的健康管理服务量与实际随访记录对不上——高血压随访一年四次、纸上一笔没落。经费拨付{days}内要定。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核真实随访服务后提出拨付：按真实服务量核拨：纸面服务不付钱，抽查随访真实性（电话回访{cnt}人），虚报部分核减并通报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按抽核与待核分批支付：已证实服务依法核拨，异常部分留待查清，接受款项分次到位；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核服务量证据：附台账与回访差异，请公卫财务负责人审定核减标准；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让村医回忆补造随访：未做服务也写四次记录，骗取公卫补助" }
      ]
    },

    /* --- D2 方案与部署（own：医共体建设部署）--- */
    {
      id: 'health.D2.e', affair: 'clerical', line: 'health', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '医共体方案，「人财物统」还是「挂牌子凑数」',
      body: '医共体建设方案会审：县医院牵头{amount}家乡镇卫生院，「人财物统一管理」写进文件容易，人事权在编办、钱在财政。方案{days}内要定，定虚了就是挂牌子。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法会签医共体管理权责：「人员统管、财务统算、药械统配」三统写死并明确权责清单，与编办财政会签，考核以基层诊疗量回升为准" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统财务药械再审人员管理：在各机关权限内分期整合，接受人事统筹稍晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交人财物权限联合审议：附编制与预算责任，待有权部门批准后部署" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂牌不落实统一管理：文件写协作，资金人员照旧无衔接，虚报建成" }
      ]
    },

    /* --- D4 审批执行（own：大型设备配置审批）--- */
    {
      id: 'health.D4.f', affair: 'executive', line: 'health', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '大型设备配置审批，{amount}的设备「两家医院都要」',
      body: '大型医用设备配置指标{cnt}个，两家医院都申报：一家论证扎实但位置偏，一家在{place}城区「患者多」但已有同类设备闲置。审批意见{days}内要出。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核存量使用与规划后评配置：按「区域规划+使用效率」双指标评审：先查两家既有设备开机率，闲置的不配，区域空白的倾斜，评审纪要公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织两院共享调配存量：依法先让两院共享可用设备，确有缺口再申请新增，接受预约与转诊成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交设备配置专家会审：附开机率与区域需求，待有权机构审定指标" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系分设备指标：不核闲置与需求，让评审走过场" }
      ]
    },

    /* --- D5 处置（own：医疗广告违规查处）--- */
    {
      id: 'health.D5.l', affair: 'service', line: 'health', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「包治百病」的电台广告，{person}们已经交了{amount}',
      body: '本地电台「名医坐诊包治慢病」广告，就诊的{person}等{cnt}人每人先交{amount}「疗程费」——坐诊的「名医」查无执业资质。查处与退费{days}内要出方案。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法查无证行医并协调退赔：联合有权部门核资质与广告，停失实宣传，逐人登记疗程款与合法赔付渠道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开退费调解与执法查责：先组织已核受损群众退款，违法主体按程序查处，接受结论分线" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交广告与行医线索审核：附收费和资质查询，请执法负责人确定联合调查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借自愿付钱放任骗局：不核无证名医与广告，拒绝履行监管" }
      ]
    },

    /* --- D6 处置问责（own：村医待遇处置）--- */
    {
      id: 'health.D6.f', affair: 'supervisory', line: 'health', phase: 6, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '村医{amount}人集体辞职信，「公卫补贴去了哪」',
      body: '{amount}名村医联名辞职：基本公卫补贴{days}没发到位，养老问题多年悬着。村医一走，{amount}个村的卫生服务断档。辞职信{days}内要答复。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核拖欠补贴并依法保障基层服务：补贴拖欠原因倒查并限期足额补发，养老参保方案向上级专项争取并给出时间表，辞职信逐人面谈挽留、答复书面化" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补已核实待遇稳定服务：养老方案按权限继续申报，接受参保制度短期未完全解决" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交补贴与养老困难会审：附真实欠款和服务断档风险，待有权部门审定支付计划" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借有人替代拒付欠补贴：不核村医待遇与服务缺口，让其辞职了事" }
      ]
    },

    /* --- M6 处置问责（own：医疗事故行政处理）--- */
    {
      id: 'health.M6.m', affair: 'service', line: 'health', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '手术器械清点差错事故，「复盘会」要开成什么样',
      body: '手术器械清点差错致患者二次手术，{place}医院内部定性「护理个人失误」。可倒查发现器械清点制度{days}来从未落实、双人核对是「一人勾两栏」。行政处理意见{days}内要出。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按系统与个人证据分层核责：按系统原因定责：制度不落实的管理责任前置，当事护士按过错参与度认定，整改清单（清点流程、双人签认、监控追溯）限期验收并回告患者" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开患者调解与管理调查：先保障患者治疗与合法索赔，护士和管理责任另查，接受问责较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交器械清点失实正式审查：封存双栏记录与制度执行材料，待有权机关认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让护士独背制度失职：掩去长期一人勾两栏的管理问题，保护医院领导" }
      ]
    },

    /* --- M5 要素与资金配置（own：县医院设备采购）--- */
    {
      id: 'health.M5.h', affair: 'executive', line: 'health', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '县医院设备采购{amount}，「进口顶配」还是「国产够用」',
      body: '县医院设备采购预算{amount}：申请报告按进口顶配写，国产同参数价格减半且售后更快。院长说「牌子硬招得来病人」。采购方案{days}内要批。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按临床需求和合法评分采购：不预设品牌，依法比较参数与全周期成本，进口产品按规定取得必要审核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期保障核心设备：先采购临床急需且合规的核心项，辅助项留后批，接受设备升级不一次完成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交国产进口必要性审核：附参数与成本差异，待采购负责人审定后公告" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指定进口品牌拿利益：把参数锁在特定产品，为返点牺牲公平采购" }
      ]
    },

    /* --- E2 方案与部署（bureau：省厅公卫数据报送）--- */
    {
      id: 'health.E2.c', affair: 'executive', line: 'health', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '省厅公卫数据报送，{amount}的接种率「与出生数对不上」',
      body: '省厅免疫规划数据{days}内报：上报接种率推算的接种人次超过同期出生人口能解释的范围——重卡、漏卡、重复统计混着来。数据清洗{days}内要定口径。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实人口剂次核接种数据：逐人核重复卡与流动儿童记录，不用出生总数简单否定真实跨期或流动接种" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批清理重卡与流动记录：已核去重数据先报，待核疑点单列补报，接受报数暂不完整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交接种统计口径复核：附出生数和剂次差异，待免疫规划负责人核定后报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "保高接种率拒核重卡：明知统计矛盾仍上报好看数据" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：公卫体系建设项目）--- */
    {
      id: 'health.E5.g', affair: 'executive', line: 'health', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '公卫体系建设项目{amount}，「检测大楼」还是「检测能力」',
      body: '上级公卫体系建设项目{amount}：疾控想盖检测大楼，基层想配流动检测设备与人员培训——大楼看得见，能力摸得着。项目方案{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实际能力缺口安排公卫建设：按「能力优先」切分：设备、培训、应急物资占大头，检测用房按实际缺口的下限报，每个子项对应可验收的产出清单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留必要用房缩建筑规模：在预算内补设备培训底线，检测用房按实需建，接受能力扩展分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交大楼与设备两案会审：附可验收产出和人员条件，待上级审定后申报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "全报形象大楼抢政绩：不核检测人员与设备缺口，把能力资金全变建筑展示" }
      ]
    },

    /* --- M3 跨部门协调（cross：校园传染病联防）--- */
    {
      id: 'health.M3.i', affair: 'service', line: 'health', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '{place}学校{amount}人发热停课，「谁来宣布」卡住了',
      body: '{place}一学校{amount}人集体发热，疾控采样送检要{days}出结果，家长群已经炸锅。学校想停课怕担责，教育说「听卫健的」，卫健说「没确诊不能定性」。停课决定{days}内要有人拍板。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按预案联动防护与依法停课：由有权教育卫健机关依风险审定措施，疾控加快检测，告知只写已核事实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限制到发热班级防护：依法先处置风险班级，其他班按加强监测继续教学，接受需密切分区跟踪" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交聚集发热风险会商：附病例与采样情况，待有权部门审定停课级别，落实预案必要防护" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把聚集发热说成小事：不报告不采取预案措施，放任继续聚集上课" }
      ]
    },

    /* --- M5 要素与资金配置（cross：医闹处置衔接）--- */
    {
      id: 'health.M5.i', affair: 'executive', line: 'health', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '灵堂设在门诊大厅，{dept}说「医疗纠纷不归我们管」',
      body: '患者去世后家属把灵堂设进{place}医院门诊大厅，正常诊疗瘫痪{days}。医疗纠纷调解程序门都没进，家属要「先赔钱再谈」。{dept}待命但等指令。处置方案{days}内要定。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法恢复诊疗并设调解通道：「双通道」处置：调解通道专人对接、鉴定与赔偿依法计算；秩序通道依法恢复诊疗、涉违法犯罪坚决处置——两条腿都不软" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分区保诊疗再继续调解：有权机关依法维护通道，家属诉求另设接待，接受医院空间临时调整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交秩序与纠纷联合审议：附诊疗受阻事实，待公安调解等有权部门确定措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过责任核验赔钱平事：跳过责任和赔偿核验，以公款买平息" }
      ]
    },

    /* --- P3 跨部门协调（cross：突发公卫事件会商）--- */
    {
      id: 'health.P3.b', affair: 'executive', line: 'health', phase: 3, roles: ['P'], size: 2.0, cluster: 'livelihood',
      source: 'cross', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '不明原因肺炎{amount}例，「上报还是再观察」',
      body: '{amount}例不明原因肺炎聚集，常规检测全部阴性，深度检测{days}出结果。早报可能「小题大做」，晚报可能「大事化小不了」。同级部门会商意见分裂，要你拍板。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按法定要求报告并联动追踪：依法按程序立即上报：同步启动应急预案预备档位，检测追踪双线推进，信息发布只报事实——迟报漏报的责任比「虚惊一场」重百倍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法报告同时分级响应：不等确诊才报，检测前先实施适当防护级别，接受信息与措施需滚动更新" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交聚集病例依法定级：如实报现有病例与检测结果，等待专业机构审定响应层级" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借未确诊隐瞒聚集：压下应报信息，让上级无法及时研判" }
      ]
    },

    /* --- C4 审批执行（people：接种门诊投诉）--- */
    {
      id: 'health.C4.j', affair: 'service', line: 'health', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}带娃打疫苗「跑{days}趟」，约号黄牛要价{amount}',
      body: '{person}带娃打疫苗，线上号秒空、窗口排长队，黄牛在门口挂「代约号，{amount}一位」。{person}今天第{days}趟来，孩子在大厅哭。窗口只能让他「明天再来」。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核候补安排并移交黄牛线索：按医学接种条件与公平候补序登记，不以哭闹插队，保存代约证据并提出实名改造；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留人工登记分批预约：为不会线上者提供合法窗口，候补按序安排，接受接种日期需等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定预约整改方案：附秒空与黄牛证据，待接种负责人确定合法候补规则；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "诱导家长找黄牛：不按公平规则登记，把公共接种机会交倒号者分配" }
      ]
    },

    /* --- D5 处置（people：转诊难家属奔走）--- */
    {
      id: 'health.D5.m', affair: 'service', line: 'health', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的转诊单「开了却收不了」，跑了{cnt}家医院',
      body: '{person}父亲重病需转上级医院，县医院开了转诊单，可上级医院「床位满」收不了——实际是床位留给「有关系」的。家属跑了{cnt}家医院，老人在急诊走廊躺了{amount}天。',
      slots: { person: { kind: 'person' }, cnt: { kind: 'count' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按病情依法协调床位转诊：按转诊规则协调当日收治：医共体内床位统筹调剂，收不了床的书面说明并指定替代医院，床位使用率异常的医院启动核查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "转入有能力的替代医院：按医学需要联系有能力空床机构并安排合规转运，接受家属行程更远" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交转诊床位协调请示：附病情与各院书面答复，待医务主管部门安排，不擅指定无能力床位" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求家属托关系拿床：不核真实空床与急重病情，放任关系优先" }
      ]
    },

    /* --- M6 处置问责（people：疫苗问题家长聚集）--- */
    {
      id: 'health.M6.n', affair: 'service', line: 'health', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '「疫苗批次调包」传闻{days}，{amount}名家长围了接种点',
      body: '「接种点疫苗批次被调包」的传闻传了{days}，{amount}名家长带着接种本围了{place}接种点要「验真」。台账一查，冷链接收记录确实有两处笔误。核查与回应{days}内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核批号冷链并公开必要结论：逐本核验接种批号，更正真实笔误，公开不含他人个人信息的核查材料与结论" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "由家长代表参与脱敏复核：个人记录逐人反馈，总体情况统一公告，接受不能公开全量隐私原件" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交批次争议专业复核：保存原台账与笔误，待疾控核定后正式答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把合理验真诉求当闹事：不核批号记录，直接要求公安驱散家长" }
      ]
    },

    /* --- E3 跨部门协调（people：群众就医诉求研判）--- */
    {
      id: 'health.E3.e', affair: 'service', line: 'health', phase: 3, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '就医诉求研判：{amount}条「检查结果互不认」排第一',
      body: '群众就医诉求研判：{amount}条诉求里「检查结果互不认」排第一——同一家医院{days}内的片子，换科室重拍、换医院重查。互认机制卡在「责任谁担」。研判意见{days}内要报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法明确互认清单与质控责任：同质项目按规范采信，必要复查仍保临床判断，责任依据现行规则不自造全面免责" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "在医共体内试行合规互认：先保障同质影像检验，跨机构扩面待质控成熟，接受覆盖范围较小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交互认责任边界会审：附重复检查诉求与质控标准，待有权部门审定实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借安全理由放任重复收费：不核已符合互认项目，继续要求患者无必要重查" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
