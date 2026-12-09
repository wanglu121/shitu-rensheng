/* ============================================================================
 * L5-content/lines/transport-more5.js —— 交通运输线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'transport'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：路的账两头算——一头是运力与安全，一头是走这条路的人。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：农村公路养护台账）--- */
    {
      id: 'transport.C1.d', affair: 'clerical', line: 'transport', phase: 1, roles: ['C'], size: 0.5, cluster: 'transport',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '农村公路养护台账，{place}的「路长制」公示牌是空的',
      body: '半年养护台账核到{place}，路长制公示牌上的责任人和电话栏是空白，养护记录只有签到没有工程量。台账{days}内汇总上报，乡镇那边说「牌子做了没来得及填」。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实登记养护责任空缺并督促整改：台账如实标注并附照片，限期{days}补齐责任人与巡查记录，下一轮抽签复查不提前打招呼；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报现状并优先补齐责任名单：核实责任人电话后换牌，巡查从实际开展日期记录，工程量缺项分批核查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟函告乡镇补充养护依据：将空牌及无工程量情况报主管，申请整改期限和复查安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编填责任信息美化养护台账：帮他们把名字和电话补上去，台账好看就行" }
      ]
    },

    /* --- C4 审批执行（own：班线许可延续）--- */
    {
      id: 'transport.C4.d', affair: 'executive', line: 'transport', phase: 4, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '客运班线延续经营申请，车辆卫星定位「离线率」超标',
      body: '{place}班线客运企业申请许可延续，形式材料齐全，但动态监控平台显示其车辆卫星定位离线率超三成——按规程这是「动态监控不落实」，可作不予延续的理由。企业说「设备老化，换了就好的」。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按许可条件依法审查延续：固定离线证据，核实适用标准，确不满足条件则书面不予延续并告知整改和救济，协调乘客出行；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调替代班次后依法审查许可：先安排具备资质的运力保障出行，原企业完成设备整改后重新核验，不带病附条件放行；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交动态监控问题许可会审：附材料和离线数据，期限内依法形成结论，未满足条件不自动延续；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "照顾企业人情放行不合格许可：企业养着一车人，延续先过了，监控的事睁只眼闭只眼" }
      ]
    },

    /* --- C5 要素与资金配置（own：治超站点设备）--- */
    {
      id: 'transport.C5.b', affair: 'executive', line: 'transport', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '治超站的称重设备该换了，{amount}的预算「先挪后补」',
      body: '{place}治超站的动态称重设备误差超检定规程两倍，抓拍数据法院不采信，处罚案件连输三场。换设备要{amount}，单位经费紧，经办提议「先挪下季度的养护款应急」。台账要你签意见。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "拟申请合法维修资金并停止使用失准数据：按专款用途申报设备维修更新，失准设备不作处罚依据，依法采用检定合格设备或合规人工称重；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟租借合格称重设备过渡：按批准经费和采购制度借用或租用设备，维持有效执法，暂缓高额更换；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交设备更新专项申请：附检定误差和败诉材料，报财务及主管审核，获批准前不用失准数据处罚；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改称重数据掩盖设备失准：数据调一调在误差内就行，钱的事以后再说" }
      ]
    },

    /* --- C7 归档检查（own：燃油补贴发放核查）--- */
    {
      id: 'transport.C7.b', affair: 'executive', line: 'transport', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '公交燃油补贴核查，{amount}辆「报停」车还在跑',
      body: '补贴发放清册比对动态监控：{place}公交{amount}辆申报「报停」的车辆，GPS 显示月行驶里程上千公里。按规程报停车辆不得领取补贴。清册{days}内要报财政。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核查报停车辆补贴资格并纠正清册：核清申报、实际运营和适用补贴条件，不符合条件的剔除，已多领款依法追回，向财政如实说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟暂缓争议车辆补贴单独复核：本季先不发报停车辆补贴，要求企业书面说明后复核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交报停与运行记录交叉审核：保留原清册和GPS记录，报主管及财政核定资格，未核实不拨争议款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按虚假清册放行车辆补贴：公交亏损是常态，补贴别较真，数字照旧报" }
      ]
    },

    /* --- D1 方案与部署（own：危桥改造申报）--- */
    {
      id: 'transport.D1.b', affair: 'executive', line: 'transport', phase: 1, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '危桥改造申报，检测报告把{place}的桥定为四类',
      body: '年度桥梁检测：{place}一座桥定四类（需要限制通行），另一座直接五类（危险）。改造资金{amount}要进下年度计划盘子，county 那边指标有限。申报方案要你定：报几座、排第几?',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按危桥风险排序申报并立即保安全：五类桥依法封闭或按专业意见限制通行，四类桥按检测要求管制，完整申报风险和交通量" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改造五类桥并储备四类桥：落实危险桥封闭及四类桥限制措施，将后者纳入后续计划，完整报告暂缓原因" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交桥梁改造优先级审议：附检测、交通量和资金测算，报主管研究年度计划，先落实必要安全管制" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下危桥检测挪给其他项目：桥塌不了，检测报告压一压，钱先给别的项目" }
      ]
    },

    /* --- D2 方案与部署（own：治超联合执法）--- */
    {
      id: 'transport.D2.b', affair: 'executive', line: 'transport', phase: 2, roles: ['D'], size: 1.5, cluster: 'transport',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '治超方案要公安配合，联合执法的「倒班表」谈了三轮',
      body: '治超联合执法方案：交通检测、公安处罚、交警拦截——可公安警力紧张，只能保证每周两次。{place}运砂车摸清了规律，专挑空档走。方案报{days}后就要执行，覆盖空档还是接受现状要你拍板。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组合固定流动执法覆盖治超空档：按交通、公安法定权限确定检测、拦截和处罚分工，合规数据取证补空档，联合方案明确值班责任" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行每周联勤加流动稽查：接受每周两次，空档用流动稽查补，先跑三个月评估" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交联合执法值班方案会审：列明警力上限、空档风险和合法取证方式，请联席会议审定覆盖安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾砂石产业放任超限运输：砂石是重点产业，治超走个形式就行，别断人财路" }
      ]
    },

    /* --- P6 处置问责（own：压垮桥梁追责）--- */
    {
      id: 'transport.P6.a', affair: 'supervisory', line: 'transport', phase: 6, roles: ['P'], size: 1.5, cluster: 'transport',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '重载车压垮限高杆砸了桥，追责名单里有「都批过的」',
      body: '{place}限载{amount}吨的老桥被超限车队压垮护栏，检测受损升级。倒查发现：车队通行证是「分段批的」，交通批了线路、交警批了时段、公路段批了占道——每一环都合规，合起来就是超载。责任怎么切，意见要你出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按整体审批链核查失职责任：责成有权部门核对各环节合法性、注意义务及牵头责任，根据事实分责，不凭谁牵头预定结论" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理通行企业违法再完善许可协同：保留全部审批链调查，优先采取桥梁安全和企业整改措施，制度补缺同步试行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交审批链独立调查：封存各环节许可与检测资料，报监督部门依法认定个人和制度责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾兄弟单位压低桥梁事故责任：都是兄弟单位，大事化小，通报几句算了" }
      ]
    },

    /* --- D4 审批执行（people：网约车合规投诉）--- */
    {
      id: 'transport.D4.b', affair: 'supervisory', line: 'transport', phase: 4, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '网约车无证运营举报，平台说「司机个人行为」',
      body: '{person}举报在{place}打到无证网约车，平台客服回复「司机个人注册行为，与平台无关」。查平台数据：接单车辆里无证率约四成。处罚无证司机容易，平台的承运人责任才是根子。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查平台承运责任：固定接单与无证车辆数据，按适用法规责令清退和整改，依法裁量处罚并反馈举报人，不自设每车处罚规则" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期整改平台并优先清退高风险车：依法处罚本次违法，明确全部无证车辆清退期限，先保安全风险最高对象" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交平台责任法制审查：将司机、平台合同和接单数据送审，依法确定处罚对象与整改要求" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借新业态名义放任无证营运：网约车是新业态，管严了出行不方便，睁只眼闭只眼" }
      ]
    },

    /* --- D6 处置问责（people：出租车拒载议价）--- */
    {
      id: 'transport.D6.a', affair: 'supervisory', line: 'transport', phase: 6, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '火车站出租车「挑客议价」被拍上热搜，处理决定要个准话',
      body: '{place}火车站出租车挑客、不打表、议价被旅客拍视频发到网上，转发过万。查监控确有此类行为，涉事{amount}台车。公司求情「个别司机行为，罚款从轻别停运」；旅客在评论区天天@交通运输局。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法裁量出租车违法并整顿站前秩序：核实涉事车辆和公司责任，按法定幅度处罚，符合条件时依法停运整改，建立投诉即办机制" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理个案并加密站前巡查：依法处罚确认违法的司机和公司，重点时段巡查一个月，其他服务制度分步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交涉事车辆处罚法制审核：附视频、监控和公司意见，按证据审定处罚及整改，不因热搜顶格" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删评论掩护出租车挑客议价：逢年过节都这样，删删评论算了，别把司机逼急" }
      ]
    },

    /* --- M3 跨部门协调（people：通村班线停运）--- */
    {
      id: 'transport.M3.b', affair: 'service', line: 'transport', phase: 3, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '农村班线亏损停运，{place}的老人要去县城看病走不了',
      body: '客运公司申请{place}通村班线停运：客流少、油费涨，「跑一趟亏一趟」。村里老人看病、孩子上学全靠这条线，{amount}户联名要求恢复。财政补贴、票价调整、车辆小型化——三条路都要跨部门，会议等你拿倾向。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调小型化运力与合法补贴：依法审查车型、线路和安全要求，提请财政核定补贴预算，落实合法运力后恢复班次" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "恢复隔日班保障基本出行：先恢复隔日班保基本出行，补贴方案分步谈" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交农村班线保障方案审议：附客流、成本和三种方案，请政府财政按权限确定资金及运力安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "径批停运并推卸基本出行保障：跑不亏是骗人的，批了停运，出行的事村里自己想" }
      ]
    },

    /* --- P3 审议部署（people：公交票价听证）--- */
    {
      id: 'transport.P3.a', affair: 'deliberative', line: 'transport', phase: 3, roles: ['P'], size: 1.5, cluster: 'transport',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '公交票价要调，听证会上「一元票」成了情怀议题',
      body: '公交公司亏损申请票价从一元调到二元，听证会开成了辩论会：老人代表说「一元票二十年没涨，涨了寒心」；年轻人说「服务差还涨价」。审计报告摆着：公司年亏{amount}，维持现价财政每年兜底。方案要你定调上会。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提出票价微调与优惠服务方案：综合听证、审计及财政承载提出普通票适度调整、重点群体优惠和服务承诺，按定价权限报批" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "维持现价并申请考核挂钩补贴：维持一元，财政补贴足额到位，服务考核挂钩拨款" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交票价方案依法定价审查：将全部听证意见、审计成本和财政测算交有权部门，不以多数票代替定价程序" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "越权按企业要求直接批准涨价：直接批二元，不听听证的意见，企业说了算" }
      ]
    },

    /* --- M5 要素与资金配置（cross：港口危险品联动）--- */
    {
      id: 'transport.M5.b', affair: 'executive', line: 'transport', phase: 5, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '港口危险品堆场超期存储{amount}吨，海事、应急、交通三家「都能管」',
      body: '{place}港口危险品堆场积压{amount}吨，超期存储无人认领。海事按水上运输管、应急按危化品管、交通按港口经营管——三家都下了整改书，堆场「谁先来听谁的」，实际上谁也没盯住处置。牵头处置的活到了你手上。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "统筹危险品安全评估与合法处置：按「存量清零」拍板：一家牵头、两家配合，先安全评估定性，能返厂的返厂、该销毁的按规程销毁，费用走无主货物处置程序，时限写进联合纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法转运到合格场所隔离：经专业评估确认转运安全和接收资质后先移出高风险堆场，权属及费用另按程序核定" },
        { tier: 'pass', mods: {}, attr: { net: -2 }, decide: 'procedural', text: "提请联合处置方案审定：确定专业评估、牵头职责和合法费用渠道，维持现场安全控制，审定后分类处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任危险品超期堆存等待货主：堆了这么久都没事，挂个牌警示，等货主自己来" }
      ]
    },

    /* --- E2 方案与部署（cross：道路移交权属）--- */
    {
      id: 'transport.E2.a', affair: 'executive', line: 'transport', phase: 2, roles: ['E'], size: 1.0, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '一条路两家都不管，{place}省道改线段成「三不管」',
      body: '{place}省道改线后老路段按规划移交市政管养，市政说「没接养护经费不接收」，交通说「规划上已经不是省道了」。路面坑洼半年没人修，沿线{amount}户村民投诉到市里。移交口径要你定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确临时养护责任并依法推进移交：协调有条件单位先保通，联合测算经费并报批，完成权属和管养手续，不把未获资金承诺写成已落实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "由交通暂担养护推动经费划转：交通暂维持养护一年，期间推动经费划转完成移交" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交旧路管养移交争议审议：附规划、资金缺口及损坏情况，报政府明确过渡职责，先维持必要安全措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝协调只撒石子应付投诉：谁也不接就撒两车石子垫垫，等上面来定" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：安全生产督导）--- */
    {
      id: 'transport.E5.b', affair: 'executive', line: 'transport', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级交通运输安全督导，抽查的「两客一危」记录对不上',
      body: '省级督导组抽查{place}「两客一危」企业：台账写「车辆例检率百分之百」，调出维修记录，三分之一车辆当月无进厂记录。企业解释「例检在路上做」。督导组要书面说明并抽查下一家，{days}内交卷。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实说明例检问题并依法整改：逐车核实例检要求及实际记录，存在安全隐患的依法停运整改，本部门失察同步报告，不补造历史维修单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展真实例检再分步查责：立即检查缺记录车辆，合格后依法运营，原台账错误和监管责任另调查说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交台账与维修差额复核：保留全部原始记录，报督导组及主管审查实际例检情况和整改要求" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "连夜补造维修单掩盖例检缺失：让企业连夜把维修单补齐，抽查下一家前把台账做平" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
