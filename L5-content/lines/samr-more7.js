/* ============================================================================
 * L5-content/lines/samr-more7.js —— 市场监管线补写 11 张（基准批 4:1:1:2，21→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'samr'。
 * 本批构成：own 5 / bureau 1 / cross 2 / people 3。
 * 本线味道：秤上有星，锅里有油，电梯里站着人——监管的手，得伸得到这三处。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：电梯定检台账）--- */
    {
      id: 'samr.C1.e', affair: 'supervisory', line: 'samr', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '电梯定检台账，{amount}台「带病运行」过了个检',
      body: '电梯定检台账复核：{amount}台电梯检验报告「合格」，可维保记录里同一批维保签字出自同一支笔。{place}小区物业还欠着维保费。台账{days}内要出复核意见。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核查电梯检验和维保真实性：调检验、维保及运行记录，依法复检疑点设备，对代签等违法线索移交查处，欠费问题函告住建联动；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟复检高风险电梯再分批核其余：重点核查故障频发及维保欠费设备，其余疑点分批复查，全部记录实际进度；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交维保疑点监督核查：保存同笔签字及欠费证据，报主管部门审查检验效力和处置措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭未出事故掩盖维保疑点：电梯天天都在用，没出事就是没病" }
      ]
    },

    /* --- C5 要素与资金配置（own：食品抽检经费台账）--- */
    {
      id: 'samr.C5.c', affair: 'clerical', line: 'samr', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '抽检经费台账，{amount}批次压着「机构不肯降价」',
      body: '年度食品抽检{amount}批次的招标卡住：唯一有资质的检测机构报价超预算三成，撂话「爱检不检」。经费台账{days}内要定采购方案，拖下去全年任务泡汤。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟调整采购标包保障高风险抽检：拆分标包引入竞争并向上级申请资质机构名录支持，高风险品类保量足额，一般品类调整频次并公示调整理由；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依法调整一般品类频次：保留高风险抽检量，按权限报审任务调整，在批准预算内竞争采购，减少一般品类覆盖；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交抽检预算调整申请：附资质机构报价及任务缺口，请财政和上级审查追加或调整方案，获批前不超额签约；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "购买虚假抽检台账冒充完成任务：让这家机构把台账「配合」着做完，数据好看" }
      ]
    },

    /* --- D4 审批执行（own：企业信用修复审批）--- */
    {
      id: 'samr.D4.c', affair: 'executive', line: 'samr', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '信用修复申请，{person}的公司罚单还差{amount}没缴',
      body: '{person}的公司申请信用修复，罚单尾款{amount}滞纳金比本金还多，公司说「资金链断了缓一缓」。修复通过就能参与政府项目投标。批不批，{days}内要答复。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法告知暂不符合修复条件：按适用规则核实罚款履行及修复要求，书面说明未满足条件之处，告知分期缴纳申请和救济路径" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协助申请合法分期后核验修复条件：依法申请分期，不把分期批准自动视为修复合格，满足适用条件再办理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交修复申请资格审查：登记材料和欠款事实，在期限内交主管审核并书面告知结论" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "徇情违规通过信用修复：认识的人打招呼了，尾款记账上先批了" }
      ]
    },

    /* --- D5 处置（own：食品案件处罚裁量）--- */
    {
      id: 'samr.D5.c', affair: 'clerical', line: 'samr', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '老字号卖过期酱菜案值{amount}，「首违不罚」适用吗',
      body: '{place}老字号售卖过期酱菜案值{amount}，货值小、是初犯、主动下架。处罚裁量会两派：一派按「首违不罚」教育了事，一派说食品安全没有小事。裁量意见{days}内要出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法适用食品处罚裁量：核实过期食品、初犯、主动下架及危害情节，对照适用法规和裁量基准说明是否从轻或不罚，落实整改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "适用合法从轻方案并追踪整改：符合从轻条件则在法定范围内处罚，配合下架和复查，不因老字号身份免除责任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交首违适用会审：将食品安全规定、危害证据及整改情况报法制审查，期限内作书面结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过裁量依据顶格罚款立威：顶格罚，杀鸡儆猴立威要紧" }
      ]
    },

    /* --- M6 处置问责（own：特种设备隐患挂牌督办）--- */
    {
      id: 'samr.M6.c', affair: 'supervisory', line: 'samr', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '游乐设施隐患第三次复查没过，{dept}催着「给条活路」',
      body: '{place}游乐场大型设施隐患{days}前责令停用，复查两次没过，经营者托人传话「停一天亏一天，给条活路」。检验记录显示维保长期缺项。解封、继续封、还是封加罚，要你拍板。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "维持停用并依法追查维保违法：依法复验确认安全后才允许恢复，调查长期维保缺项，按法定程序处理并告知整改要求" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "逐台验收分步恢复经营：维持未合格设备停用，对已整改且依法检验合格的设备分别恢复，降低全面停业影响" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交解封条件法制审查：保留复验不合格记录，按法定查封期限和程序处理，未确认安全不准使用" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放任未合格设施到期复业：查封到期自动解封，检验报告补一份" }
      ]
    },

    /* --- E2 方案与部署（bureau：年报与双随机数据报送）--- */
    {
      id: 'samr.E2.b', affair: 'executive', line: 'samr', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '省局双随机数据核查{days}后到，抽查台账是「纸上随机」',
      body: '省局{days}后核查双随机执行情况，自查发现辖区抽查对象名单三年没更新过——注销企业还在被「随机」抽中。核查方案与整改台账{days}内要报。',
      slots: { days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告失实抽查并依法重抽：据实报告并立即重抽：名单与登记库实时同步，重新生成的抽查记录全部附检查影像，问题原因说明到人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段更新底库补做抽查：先纠正注销及重复主体，依法重新随机抽取当前任务，其他历史问题分批复核并如实说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交抽查整改方案审核：保留原始台账，将底库失真及责任情况报省局核查，按审定规则重抽" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改抽查台账应付省局核查：抽查本来就是为了留痕，改改应付过去" }
      ]
    },

    /* --- M3 跨部门协调（cross：校园周边食品安全）--- */
    {
      id: 'samr.M3.c', affair: 'executive', line: 'samr', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '校园门口的「五毛零食」，三家都说不归自己管',
      body: '{place}小学门口流动摊贩卖三无零食，家长举报到三家：市监说无证摊贩归城管，城管说食品问题归市监，学校说校门外管不了。{days}内三方要给家长一个答复，联席会你牵头。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立校门食品安全协同治理：明确城管秩序、市监食品及学校教育引导职责，依法查处三无食品，建立巡查和反馈机制" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展联合清查再完善长效机制：联合执法先清一轮，长效机制限期建立" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交职责争议联席审议：登记举报并通报三方，依法开展本职食品核查，提请明确联动牵头和答复期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任三无零食继续售卖：五毛钱的东西吃不死人，别小题大做" }
      ]
    },

    /* --- M5 要素与资金配置（cross：农村假冒伪劣联合行动）--- */
    {
      id: 'samr.M5.c', affair: 'executive', line: 'samr', phase: 5, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '农村假冒伪劣食品专项经费{amount}，{dept}想「搭车刷标语」',
      body: '农村假冒伪劣食品专项经费{amount}，{dept}申请拿一半「配套做宣传」——实际是想刷自己的横幅。专项要抽检、要下乡、要办案，钱花在标语上就空转了。分配方案要你定。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按抽检办案需求分配专项资金：经费按「抽检为主、办案为要」分配：宣传只留小比例并要求绑定具体抽检公告，拒绝搭车项目书面说明理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "设宣传限额兼顾执法：确保重点抽检和办案保障，允许小比例用于真实消费警示及抽检公告，减少其他宣传支出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专项经费方案财务审核：将各项任务、预算依据及{dept}申请报审，按专项用途获批后拨付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挪专项资金换部门人情：会哭的孩子有奶吃，给{dept}一半换人情" }
      ]
    },

    /* --- C4 审批执行（people：餐饮后厨投诉）--- */
    {
      id: 'samr.C4.g', affair: 'supervisory', line: 'samr', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}投诉外卖店后厨「老鼠爬过」，店里说「恶意差评」',
      body: '{person}点外卖吃出异物，拍到了后厨视频，店里反手举报他「恶意差评敲诈」。视频{days}内上了同城热搜。窗口今天两拨人都要答复，先查谁？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟并行核查食品安全与纠纷线索：保全视频，依法检查后厨和食品，对涉嫌敲诈的独立线索转有权机关核查，依法反馈结果；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟处置食品风险再分流纠纷：先核查并制止后厨现实隐患，差评和涉敲诈材料另交相应部门，减少食品风险延续；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记双向投诉并按职责转办：食品问题交执法部门核查，涉嫌犯罪线索交公安，告知双方办理期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借热搜影响拖延食品安全调查：热搜期间别添乱，等风头过了再查" }
      ]
    },

    /* --- D5 处置（people：预付卡跑路）--- */
    {
      id: 'samr.D5.f', affair: 'supervisory', line: 'samr', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '健身房卷款跑路，{amount}人手里的卡成了废纸',
      body: '{place}健身房一夜清空，{amount}名会员的预付卡作废，单笔最高{amount}。场地租金也欠着，老板失联。登记、追偿、移送的顺序，{days}内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查跑路线索并衔接损失救济：依法调查合同、资金和关联方，涉嫌犯罪及时移送公安，登记会员损失并协调依法追偿" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "登记损失并固定关联方证据：登记造册+约谈关联方，追偿线索移交" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送失联与资金异常线索：汇总预付卡合同、支付记录及会员名单，交有权机关核查并告知诉讼途径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "登记名单后压下追偿线索：跑路的年年有，登记个名单存档" }
      ]
    },

    /* --- M6 处置问责（people：电梯困人家属讨说法）--- */
    {
      id: 'samr.M6.d', affair: 'supervisory', line: 'samr', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '电梯困人{days}后老人走了，家属抬着维保记录来局里',
      body: '{place}小区电梯困人{days}前有维保「合格」记录，可五方通话按了{days}没人应——{person}老人被抬出来时已不行了。家属把维保记录、监控刻成盘送到局里。调查与追责双线，要你盯。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "并行调查维保真实性与应急责任：立即成立调查组：维保真实性倒查、物业应急责任倒查、检验机构核查三线并进，结论依法公开，家属全程告知" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "封存记录并核查救援失灵：先查五方通话、困人及救援时间线，维保和检验责任同步保全材料后分线核查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请事故调查按权限启动：封存家属材料和设备记录，协同专业鉴定，在结论形成前如实告知进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用老人疾病推卸电梯事故调查：老人年纪大了本来就有病，让物业谈赔偿" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
