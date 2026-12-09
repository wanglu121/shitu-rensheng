/* ============================================================================
 * L5-content/lines/housing-more4.js —— 住建线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'housing'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：图纸上的每一道梁都有人命，合同里的每一个字都连着家底。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：施工图审查机构考核）--- */
    {
      id: 'housing.C1.e', affair: 'supervisory', line: 'housing', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '施工图审查机构年度考核，两家「零退件」太漂亮',
      body: '年度考核台账里{dept}辖区两家图审机构的退件率为零——同期全局项目平均首审退件两轮。经办嘀咕：是水平高，还是该退的不退？台账{days}内报考核组。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核原图审质量并据实评价：抽查两机构各十份已过审图纸复核，发现问题依法处理并在考核中降级，台账如实标注；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点复核高风险图纸：抽查结构与消防重点项目，其他按后续抽检，接受两机构全量质量结论待补；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交零退件疑点考核审查：附同期平均退件数据，请负责人审定核查和评分；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭审得快直接评优：不核可能漏审问题，偏袒退件率漂亮机构" }
      ]
    },

    /* --- C4 审批执行（own：物业服务合同备案抽查）--- */
    {
      id: 'housing.C4.e', affair: 'executive', line: 'housing', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '物业合同备案抽查，{place}小区的「酬金制」没提物业费去向',
      body: '备案抽查发现{place}小区物业合同写的是酬金制，却没有物业费收支公开条款，合同里还有一条「公共收益归物业公司」。备案要不要通过，经办把合同推给了你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核违法合同条款并提出整改：依法审查公共收益与酬金公开约定，纠正无效条款；备案受理范围依当地法定规则不擅设许可；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开备案登记与合同纠正：在依法允许受理范围登记真实材料，公共收益争议另组织整改，接受后续监督成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交合同效力与备案范围审查：附争议条款，请业务负责人按权限确定处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "袒护熟物业放过侵占条款：明知公共收益归属违法仍默许执行" }
      ]
    },

    /* --- C5 要素与资金配置（own：农民工工资保证金）--- */
    {
      id: 'housing.C5.e', affair: 'supervisory', line: 'housing', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '工资保证金台账，{amount}的保函快到期了',
      body: '在建项目农民工工资保证金台账里，{dept}一个项目用的银行保函{days}后到期，施工方申请续保的材料还没交。工地现在干到主体一半，一旦脱保，欠薪就没有兜底。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核保函到期并提出依法续保：到期前书面催告施工方续保，未续的按规程责令整改并函告银行暂停拨付工程进度款；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟允许合法替代保证方式：在保证金规则内核实现金或其他合规担保，接受施工方资金成本增加；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查续保未到位风险：附到期日与施工状态，请工资保障主管部门决定合法措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任保证金脱保：不催不报告过期风险，欠薪后把责任推给施工方" }
      ]
    },

    /* --- C7 归档检查（own：燃气经营许可年检）--- */
    {
      id: 'housing.C7.e', affair: 'executive', line: 'housing', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '燃气经营许可证年检，{place}气站的应急预案两年没演练记录',
      body: '年检材料里{place}液化气场站的应急预案是两年前的版本，演练记录空白。场站负责人说「镇上就我们一家，演练都是走过场」。年检意见要你出。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核应急预案和真实演练后评价：查记录与现场能力，按许可管理规则提出整改，不把补造记录当完成演练；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分期开应急演练整改：先落实必要防护和真实培训，演练核验完成后定年检，接受年检较晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓结论提交安全审核：附两年空记录，待燃气主管负责人认定整改标准；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "包庇气站虚报合格：不核应急能力就通过，掩盖供气安全缺项" }
      ]
    },

    /* --- D1 方案与部署（own：老旧小区改造计划）--- */
    {
      id: 'housing.D1.b', affair: 'deliberative', line: 'housing', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '老旧小区改造计划报批，几个小区「抢着要」几个「没人理」',
      body: '{days}内要报年度改造计划。{place}三个小区业主委员会成熟、出资意愿高；另两个基础设施最差的小区却是租户多、业主失联，意见征集不到三分之二。财政只够改造{amount}个，名单怎么排?',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按基础风险与合法民意条件排序：差小区基础安全优先核查，须表决事项依法征求意见，不自行简化法定同意条件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "成熟小区先实施差小区先组织：条件齐的先改，差小区培育业主组织和前期，接受最差基础环境改善延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两类小区改造会审：附风险与征询情况，待班子确定合法改造范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "选领导经过小区争展示：忽视最差基础设施，只报视察方便的点位" }
      ]
    },

    /* --- D2 方案与部署（own：房企资质动态核查）--- */
    {
      id: 'housing.D2.a', affair: 'executive', line: 'housing', phase: 2, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '房企资质动态核查，一家「人去楼空」一家「拿地就升级」',
      body: '资质动态核查方案要过会。查中发现两种苗头：一家开发企业项目交付后即注销项目公司、售后责任悬空；另一家刚拿地就把资质从二级升到一级，注册建造师数量「刚好达标」。核查的深度要你定。',
      slots: {},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核交付责任与真实资质人员：依法追溯质量保修和注册资格，不自造项目公司注销的审批条件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点核升级企业人员实在岗：交付后注销企业先追保修责任线索，接受两类问题分批深查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交动态核查方案审议：列注销责任与疑似挂靠证据，待有权部门确定核查范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借行业困难放松资质核验：不查挂靠和售后责任，默许不合格企业经营" }
      ]
    },

    /* --- P6 处置问责（own：质量终身责任追究）--- */
    {
      id: 'housing.P6.a', affair: 'supervisory', line: 'housing', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '交付半年墙体开裂，终身责任追究名单里有你的老同事',
      body: '{place}项目交付半年，三个单元出现结构性裂缝，检测结论指向施工阶段偷工。工程质量终身责任追究要启动，名单里有项目经理——你任现职前的老搭档，当时监理签的是「合格」。追到哪一层，意见要你出。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按证据分层追责并依规回避：按检测结论追责：施工、监理、建设三方责任分层认定，该上报的上报，建议书面写明与个人关系并申请回避审议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "交独立机构复核责任：保留本人关系说明，工程抢修与人员查责分线进行，接受追责结论较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交质量责任线索审查：附检测、监理与个人关系资料，等待有权机关认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把结构裂缝降格通病：压住名单并让维修资金承担偷工后果，包庇旧同事" }
      ]
    },

    /* --- D5 处置（people：物业费调价投诉）--- */
    {
      id: 'housing.D5.a', affair: 'deliberative', line: 'housing', phase: 5, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '物业费一夜涨四成，业主说「公示贴在车库没人看见」',
      body: '{place}小区物业费每平米涨{amount}，业主投诉调价公示只贴在地下车库角落七天，「连业主群都没发」。物业公司拿出「双过半」签字表——业主说是同一张表反复找不同的人签的。投诉已经集中{amount}件。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核真实表决与调价合法依据：认定调价程序存疑：责令按真实「双过半」重新表决，表决期间按原价执行，签字表造假线索移送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织重新协商公开程序：物业与业主依法确定服务收费方案，争议期间按合同及规则执行，接受调价延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交签字表真伪审查：附投诉与公示证据，待有权部门认定程序，不径自定双过半门槛" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "帮物业压住涨价投诉：不核重复签字与公示，要求业主默认新价" }
      ]
    },

    /* --- D6 处置问责（people：交付面积争议）--- */
    {
      id: 'housing.D6.b', affair: 'supervisory', line: 'housing', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '交房面积缩水{amount}，开发商拿「正负三百分之内」当挡箭牌',
      body: '{place}项目交房，测绘报告显示{amount}户套内面积比合同小了一截，开发商说在误差范围内不退差价。业主自己找人复测，数字更大——两家测绘机构出了两份结果。业主团{days}内要一个说法。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核测绘差异并按合同依法退赔：经合法渠道组织独立复测，退差与解除权按合同和现行规则，不自行定多退少不补" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理双方无争议面积差：按合同计算可认差价，争议面积由共同认可机构复测，接受补偿分次确定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两份测绘结果复核：保存原报告与合同，待有权测绘或司法渠道确认" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "袒护纳税开发商拒查误差：不核两份结果，告诉业主都这样别追" }
      ]
    },

    /* --- M3 跨部门协调（people：经营性自建房整治）--- */
    {
      id: 'housing.M3.b', affair: 'service', line: 'housing', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '自建房排查出{amount}户C级危房，商户停业整顿等不了「走流程」',
      body: '自建房安全专项排查，{place}沿街{amount}户经营性自建房初判C级（局部危险）。商户问：停业一天亏一天，鉴定要走多少天？市场监管的营业执照吊不吊、消防的等级怎么变，三家口径不一，业主堵在办公室要求「给个准话」。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按危险程度依法管控并加急鉴定：初判风险及时隔离危险区域，停业范围由有权机关按实际险情核定，复验合格再恢复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分区停用危险部位：安全可独立使用部分经专业确认保留，危险部分停用加固，接受鉴定与管理成本增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交多部门危房处置会审：附初判与商户情况，待有权机关统一措施，持续必要防护" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂牌放任危险经营：明知危房仍以多年没塌为由不管控" }
      ]
    },

    /* --- P3 审议部署（people：保障房分配名单异议）--- */
    {
      id: 'housing.P3.a', affair: 'service', line: 'housing', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '保障房分配名单公示，举报说有房的人也在名单里',
      body: '{place}公租房分配名单公示第三天，实名举报{amount}条：有人名下有商品房、有人常年不住本地。复核要动用不动产、社保、工商三条线数据比对，时间紧——摇号仪式定在{days}后，延期要发公告。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法延期分配并核举报资格：摇号延期：三线数据比对全部举报线索，查实的除名并公示，比对结论一并公开，宁可慢也不带病分配" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批分配无争议房源：已核合格家庭按规则安排，涉举报户保留待复核，接受仪式与清单分开" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资格复核结果审定：附不动产等必要比对证据，待住房保障部门核准后分配" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "暗改几户维持旧名单：不公开复核，私下保关系对象并照常摇号" }
      ]
    },

    /* --- M5 要素与资金配置（cross：燃气占压联合整治）--- */
    {
      id: 'housing.M5.a', affair: 'executive', line: 'housing', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '燃气管道被违建占压{amount}处，城管说拆、燃气公司说改线',
      body: '排查出{place}燃气中压管道被违建占压{amount}处，一旦泄漏后果不堪设想。燃气公司提出改线绕行，报价{amount}；城管说违建必须拆、但有两户是历史遗留住房，强拆有风险。整治方案要牵头定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐处依法选择拆除或改线：「能拆则拆、该改则改」逐处定方案：可拆的限期拆除，历史遗留的改线并设监测点，燃气公司与城管联合验收销号" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改线化解高风险：紧急风险优先依法改线，一般占压继续合法拆违程序，接受费用增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交占压处置联合审议：附燃气风险与历史住房权益，待有权机关确定各处方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借费用高拒除占压：不拆不改只挂牌，放任重大燃气风险" }
      ]
    },

    /* --- E2 方案与部署（cross：装修材料抽检边界）--- */
    {
      id: 'housing.E2.a', affair: 'executive', line: 'housing', phase: 2, roles: ['E'], size: 1.0, cluster: 'supply',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '装修材料「两家人抽检、一个口径发布」谈不拢',
      body: '市里部署家装建材质量整治，市场监管按流通领域抽、住建按工地进场材料抽——同一批板材可能被抽两次，结果发布口径还可能互相打架。{dept}要出方案，另一家的会签意见迟迟没回来，{days}内两家的计划都要报市里。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "统一分段抽检与合法发布计划：与市监联签「一份计划、分段抽检、统一发布」：工地球住建、门店归市监，结果互认共享，方案联合行文上报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留两类抽检并互认同批结果：按门店工地职责分别抽，交叉批次共享，接受协调与信息对照成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交抽检职责争议会审：附重复范围与两方计划，待上级审定后联合发布" },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, decide: 'improper', text: "各自重复抽检拒共享：不解决同批冲突，拿重复数据充工作量" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：住建领域安全巡查）--- */
    {
      id: 'housing.E5.a', affair: 'supervisory', line: 'housing', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '省级住建安全巡查进驻，抽中了{place}的深基坑项目',
      body: '省巡查组随机抽中{place}一个{amount}的深基坑项目，直奔现场调监测数据——第三方监测记录显示近{days}的位移速率贴着报警值走，而现场日报写的全是「正常」。巡查组当场要看监测点原始数据，谁在删改一目了然。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实交监测并依法停险整改：如实提供原始监测数据，同步责令工地停工排险，日报失实问题按程序移交处理，不替任何一方遮" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开排险与日报责任审查：高风险先依法停工专家核验，日报造假交调查，接受责任结论分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交位移异常专业复核：保存原曲线与日报，待有权机关确定风险处置，不改原数据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "修曲线伪造正常监测：让第三方压低位移数据，蒙混安全巡查" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
