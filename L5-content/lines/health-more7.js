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
        { tier: 'great', mods: {}, text: '断链批次一律封存停用并送检，涉及已接种儿童逐名录排查登记、开通健康咨询热线，台账与监控数据一并固定' },
        { tier: 'good', mods: {}, text: '断链疫苗停用，接种记录倒查一周' },
        { tier: 'pass', mods: {}, text: '补一份温度记录，「设备偶尔故障」' },
        { tier: 'poor', mods: {}, text: '疫苗哪有那么娇气，台账补齐继续用' }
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
        { tier: 'great', mods: {}, text: '挂名行医一律按无证执业处理：责令停业整改，退休返聘的限期补备案，名单公示并回访就诊群众' },
        { tier: 'good', mods: {}, text: '限期补正资质，逾期未补的暂停执业' },
        { tier: 'pass', mods: {}, text: '让诊所「把手续补齐」，先继续开诊' },
        { tier: 'poor', mods: {}, text: '老医生看病是好事，备案的事放放' }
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
        { tier: 'great', mods: {}, text: '按真实服务量核拨：纸面服务不付钱，抽查随访真实性（电话回访{cnt}人），虚报部分核减并通报' },
        { tier: 'good', mods: {}, text: '抽核后按实拨付，虚报单位限期整改' },
        { tier: 'pass', mods: {}, text: '按上报服务量拨，基层都不容易' },
        { tier: 'poor', mods: {}, text: '让村医把随访表「回忆着」补齐' }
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
        { tier: 'great', mods: {}, text: '「人员统管、财务统算、药械统配」三统写死并明确权责清单，与编办财政会签，考核以基层诊疗量回升为准' },
        { tier: 'good', mods: {}, text: '先统财务与药械，人事分步走' },
        { tier: 'pass', mods: {}, text: '按上级模板发文，先挂上牌子' },
        { tier: 'poor', mods: {}, text: '各过各的日子，文件写「加强协作」' }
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
        { tier: 'great', mods: {}, text: '按「区域规划+使用效率」双指标评审：先查两家既有设备开机率，闲置的不配，区域空白的倾斜，评审纪要公开' },
        { tier: 'good', mods: {}, text: '组织专家评审投票，按结果批' },
        { tier: 'pass', mods: {}, text: '给城区医院，患者多用得上' },
        { tier: 'poor', mods: {}, text: '谁的关系硬给谁，评审走过场' }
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
        { tier: 'great', mods: {}, text: '按无证行医查处并移送：电台同步停播并追广告责任，疗程费逐人登记协调退赔，受骗群众名单公开受理' },
        { tier: 'good', mods: {}, text: '查处「名医」，广告下架，退费跟进' },
        { tier: 'pass', mods: {}, text: '让电台「规范一下广告内容」' },
        { tier: 'poor', mods: {}, text: '愿打愿挨的事，别管闲事' }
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
        { tier: 'great', mods: {}, text: '补贴拖欠原因倒查并限期足额补发，养老参保方案向上级专项争取并给出时间表，辞职信逐人面谈挽留、答复书面化' },
        { tier: 'good', mods: {}, text: '先补发补贴，养老问题列专项上报' },
        { tier: 'pass', mods: {}, text: '答复「财政困难、逐步解决」' },
        { tier: 'poor', mods: {}, text: '要走就走，想当村医的人多的是' }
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
        { tier: 'great', mods: {}, text: '按系统原因定责：制度不落实的管理责任前置，当事护士按过错参与度认定，整改清单（清点流程、双人签认、监控追溯）限期验收并回告患者' },
        { tier: 'good', mods: {}, text: '管理责任与个人责任一并认定，赔偿调解' },
        { tier: 'pass', mods: {}, text: '按医院内部处理结果备案' },
        { tier: 'poor', mods: {}, text: '让护士个人背全部责任，保住医院名声' }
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
        { tier: 'great', mods: {}, text: '按参数需求招标不预设品牌：技术参数满足临床即可，全生命周期成本（含维保）纳入评分，采购方案与理由一并公示' },
        { tier: 'good', mods: {}, text: '核心设备进口、辅助设备国产' },
        { tier: 'pass', mods: {}, text: '按申请报告批，医院要什么给什么' },
        { tier: 'poor', mods: {}, text: '指定进口品牌采购，返点的事别问' }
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
        { tier: 'great', mods: {}, text: '按「出生数×应种剂次」反推校核：重卡清理、流动儿童建档，报出数据附校验说明，绝不交一个自己都解释不了的数' },
        { tier: 'good', mods: {}, text: '清理重卡后再报，附说明' },
        { tier: 'pass', mods: {}, text: '按接种点报数汇总直接报' },
        { tier: 'poor', mods: {}, text: '接种率高是好事，别自己拆台' }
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
        { tier: 'great', mods: {}, text: '按「能力优先」切分：设备、培训、应急物资占大头，检测用房按实际缺口的下限报，每个子项对应可验收的产出清单' },
        { tier: 'good', mods: {}, text: '大楼缩规模，能力建设保底' },
        { tier: 'pass', mods: {}, text: '按疾控上报的方案报，大楼立得住' },
        { tier: 'poor', mods: {}, text: '大楼是形象工程也是政绩，全报大楼' }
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
        { tier: 'great', mods: {}, text: '按预案「先处置后定性」拍板：可疑批次立即停课消杀，疾控加速检测，家长通告只讲事实与防护，教育卫健联签决定' },
        { tier: 'good', mods: {}, text: '发热班级先停，全校待检测结果' },
        { tier: 'pass', mods: {}, text: '等检测结果出来再说' },
        { tier: 'poor', mods: {}, text: '普通流感而已，别把事闹大' }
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
        { tier: 'great', mods: {}, text: '「双通道」处置：调解通道专人对接、鉴定与赔偿依法计算；秩序通道依法恢复诊疗、涉违法犯罪坚决处置——两条腿都不软' },
        { tier: 'good', mods: {}, text: '先恢复诊疗秩序，调解同步启动' },
        { tier: 'pass', mods: {}, text: '让医院自己跟家属谈' },
        { tier: 'poor', mods: {}, text: '先赔点钱平事，程序免了' }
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
        { tier: 'great', mods: {}, text: '依法按程序立即上报：同步启动应急预案预备档位，检测追踪双线推进，信息发布只报事实——迟报漏报的责任比「虚惊一场」重百倍' },
        { tier: 'good', mods: {}, text: '先内部预警并加密监测，{days}内再评估上报' },
        { tier: 'pass', mods: {}, text: '继续观察，等检测结果' },
        { tier: 'poor', mods: {}, text: '没有确诊就不是疫情，压下来' }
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
        { tier: 'great', mods: {}, text: '当场登记当日补种并致歉，黄牛线索固定移交公安，预约系统按「家长实名校验+未约号候补池」改造排期公示' },
        { tier: 'good', mods: {}, text: '当日补种，约号问题上报整改' },
        { tier: 'pass', mods: {}, text: '让他明天赶早排队' },
        { tier: 'poor', mods: {}, text: '号就是这么紧张，要么等要么找黄牛' }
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
        { tier: 'great', mods: {}, text: '按转诊规则协调当日收治：医共体内床位统筹调剂，收不了床的书面说明并指定替代医院，床位使用率异常的医院启动核查' },
        { tier: 'good', mods: {}, text: '逐家联系有空床医院，协助转运' },
        { tier: 'pass', mods: {}, text: '让他们继续排队等床' },
        { tier: 'poor', mods: {}, text: '床位就是紧张，托人吧' }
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
        { tier: 'great', mods: {}, text: '当面验真+全程公开：批号扫码逐人核验、冷链记录原件公示，笔误更正说明到人，家长代表参与复查，结果书面公告' },
        { tier: 'good', mods: {}, text: '组织家长代表查台账，公开回应' },
        { tier: 'pass', mods: {}, text: '发「疫苗无问题」的通告' },
        { tier: 'poor', mods: {}, text: '家长闹事就报警，别惯着' }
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
        { tier: 'great', mods: {}, text: '按「互认清单+质控兜底」报方案：同质化检验影像项目列入互认清单并公示，医生按规范采信互认结果的责任豁免条款同步明确，先在医共体内落地' },
        { tier: 'good', mods: {}, text: '医共体内先互认，机制成熟再扩面' },
        { tier: 'pass', mods: {}, text: '发文「鼓励互认」，责任不写死' },
        { tier: 'poor', mods: {}, text: '重复检查也是医疗安全，维持现状' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
