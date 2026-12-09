/* ============================================================================
 * L5-content/lines/culture-more5.js —— 文旅线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'culture'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：老宅子拆不拆、票提不提价——文化的账，算的是几十年后的口碑。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：文保单位巡查台账）--- */
    {
      id: 'culture.C1.e', affair: 'clerical', line: 'culture', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '文保单位巡查台账，{place}的消防器材「全员过期」',
      body: '季度文保单位安全巡查台账：{place}一处省级文保单位的灭火器全部超过检修期，巡查记录却写「消防设施完好」。看护员年纪大不会填表，过去的记录都是「代笔」。台账{days}内上报。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟现场核实消防隐患并整改：如实标注并现场复核拍照，过期器材一周内更换，看护员培训手把手重教一次，台账附整改前后对比；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟发函限期更换器材：如实登记过期状态，由使用单位按限期自行换装再验收，接受整改期间需持续防护；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报隐患台账请示：附现场照片和代笔记录，报负责人确定整改与报送口径，未整改前不销号；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改检查日期掩盖隐患：把巡查日期改进检修有效期，继续写消防器材完好" }
      ]
    },

    /* --- C4 审批执行（own：娱乐场所证照换发）--- */
    {
      id: 'culture.C4.e', affair: 'clerical', line: 'culture', phase: 4, roles: ['C'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: 'KTV 换证材料，{place}一家场所的「股东」是通缉人员',
      body: '{place}一家KTV申请换发娱乐经营许可证，材料齐全。比对背景时发现登记股东之一是网上在逃人员。证发不发、要不要先动，{days}内要有口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实在逃线索并依法审查换证：固定比对材料交公安核实，按娱乐场所资格规定审查实际任职与限制条件，依法作出许可建议；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开核实身份与经营条件：同步审查普通换证材料并函请公安核验股东信息，接受双线审查成本，避免仅凭初筛否定经营；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查换证资格疑点：将背景比对结果与许可依据提交主管负责人，在法定期限内依法处理补正或审查程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "明知资格不符仍发证：为避免场所投诉跳过身份限制审查，抢先完成换证" }
      ]
    },

    /* --- C5 要素与资金配置（own：非遗补助台账）--- */
    {
      id: 'culture.C5.b', affair: 'clerical', line: 'culture', phase: 5, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '非遗传承人补助发放，{amount}位老艺人的签名「越来越像」',
      body: '年度非遗传承人补助发放台账，抽查发现{amount}位高龄老艺人的收款签名笔迹雷同，其中一位已卧床两年。补助是打到卡的，签名是「回访记录」用的——代签背后可能是代领，也可能是好心帮忙。台账{days}内报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐人核实补助到账与代签：逐一入户或视频核实领取情况，补助改卡直发并留影像，代签问题如实写进台账，涉嫌代领的移交处理；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟视频核实高风险收款：对卧床和签字雷同人员重点核对，普通人员用银行流水核验，减少入户成本但保留覆盖不足说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核补助领取情况：提交异常签名与到账记录，待负责人审定核查方式再确认台账；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "包庇熟人代领补助：明知签名异常仍不核实本人收款，将疑似侵占写成好心代签" }
      ]
    },

    /* --- C7 归档检查（own：旅行社质保金核查）--- */
    {
      id: 'culture.C7.e', affair: 'executive', line: 'culture', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '旅行社质保金核查，{dept}辖区的保单「同一台电脑出」',
      body: '旅行社质量保证金年度核查：{dept}五家旅行社的保证金保单出自同一中介代理，编号连号、出具时间同一分钟。质保金是游客权益的最后兜底，保单若是假的，出了纠纷就是空白。核查意见要你签。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟向银行逐笔核验保单：向出具银行逐函核验保单真伪，假的责令限期补缴实存并按条例处理，核查意见如实写明，同步预警同业；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批核查疑似保单：先核同一分钟出具的保单并对其他机构抽核，发现伪造再扩大范围，接受全面核验较慢；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交保单疑点请示：固定编号与中介信息，申请业务负责人联系出具机构复核，未获结果不认定真伪；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情放过可疑保单：因中介是老关系不函验，把可能无保障的旅行社写为合规" }
      ]
    },

    /* --- D1 方案与部署（own：文旅融合规划）--- */
    {
      id: 'culture.D1.a', affair: 'supervisory', line: 'culture', phase: 1, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '文旅融合规划定稿，{place}古镇的「民宿热」烧到了文保红线上',
      body: '规划初稿把{place}古镇定为民宿集聚区，招商预签约{amount}家。可文保部门的保护规划里，核心区老宅是不可移动文物，「民宿改造」直接踩线。两本规划的口子要你缝合，{days}后报市里。',
      slots: { days: { kind: 'soon' }, place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按文保边界重划民宿区域：按保护规划重划片区：核心区只做展陈与公共体验，风貌协调区做民宿，预签约项目逐一核对红线，红线内的约谈置换选址" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "退出核心区分区试点：取消核心区民宿安排，协调区少量试点并评估，以减少首批招商规模换取保护与运营可控" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓报送冲突规划：将预签约与保护规划矛盾提交规划会审，待合法边界确定后再定稿" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "篡改文保红线保住招商：在规划图上挪保护边界，放行本应退出的改造项目" }
      ]
    },

    /* --- D4 审批执行（own：网吧违规立案）--- */
    {
      id: 'culture.D4.a', affair: 'clerical', line: 'culture', phase: 4, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '网吧接纳未成年人，监控「恰好」坏了一个月',
      body: '{place}一家网吧被家长举报多次接纳未成年人，现场检查监控「恰好」故障一个月，收银系统显示当晚在线{amount}人却查不到身份证登记。老板认罚不认「多次」——按条例两次以上要吊销许可证。案卷要你把关。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐证据依法认定违法次数：调取平台流水与周边影像，按查实次数和法定裁量处理，证据不足不强定多次" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理本次并专项核查旧线索：先对已查实违法依法处罚，另查历史证据，以及时纠正本次换取分案调查成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交次数争议法制审核：将现场证据与监控故障情况入卷，申请审核后定处罚种类，暂不自行决定吊证" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "袒护纳税户放水免罚：把未成年人接纳写成一般提醒，不立案也不查既往违法" }
      ]
    },

    /* --- P6 处置问责（own：文物被盗追责）--- */
    {
      id: 'culture.P6.a', affair: 'supervisory', line: 'culture', phase: 6, roles: ['P'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '文保点石构件被盗一个月才发现，巡查表「每周都签了字」',
      body: '{place}一处县级文保点的清代石构件被盗，案发一个月后村民报案才知道。倒查巡查表：每周都有看护员签字，可周边监控显示该点{days}无人到访。追责意见要你出——看护员每月补贴{amount}。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按巡查失职核责并补技防：按「纸面巡查」认定失职：看护员与代签责任人分层追责，技术防控（监控+震动报警）列入整改，追责意见如实报上级并通报全线" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更换看护并分步布防：依规处理虚假巡查与补贴，先加巡查频次后分批上技防，接受技术覆盖延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交巡查造假线索审查：封存签字表与监控，报有权部门认定各人责任，院内不先定免责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒盗损保队伍面子：压住未巡查事实，不报告代签和文物损失" }
      ]
    },

    /* --- D5 处置（people：KTV噪音扰民）--- */
    {
      id: 'culture.D5.b', affair: 'supervisory', line: 'culture', phase: 5, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: 'KTV 挨着居民楼，{person}家的墙「跟着低音炮震」',
      body: '{place}新开KTV与居民楼一墙之隔，{person}反映半夜低音炮震墙、凌晨两点还在营业。KTV 证照齐全，说「我们合法经营」；夜间监测排期要两周。业主群已经开始商量堵门。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "加急监测并依法整改噪声：监测加急并夜间突查营业时段，超标的责令限产隔音改造，改造验收前压缩营业时间，双向书面告知双方时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商缩短夜间营业：约谈KTV与居民形成临时降噪安排，监测后依法处理，接受先依自愿配合的限制" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交联合监测申请：登记{person}投诉与营业时段，请生态环境等有权部门依法检测后确定措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "袒护纳税户推走居民：拒绝组织核查，要求居民忍受噪声并私下给KTV通风报信" }
      ]
    },

    /* --- D6 处置问责（people：低价游强制购物）--- */
    {
      id: 'culture.D6.a', affair: 'supervisory', line: 'culture', phase: 6, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '「{amount}三日游」购物点关店，游客堵在服务中心门口',
      body: '{place}旅行社「{amount}三日游」实为购物团，行程里三个购物店被市监查封后，游客被丢在服务大厅，团款不退、行程中断，{person}带人要求当场解决。旅行社总部在外省，本地只剩空壳门店。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "安置游客并依法启动赔付：核查合同与质保金适用条件，组织退款或先行赔付，立案调查并函告总部属地，不未经查证即吊证" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中协商退款与返程：先争取旅行社或质保金依法保障急需返程费用，其他争议分批处理，接受全额退款较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请启动跨省协查：收齐合同和付款记录，提交有权部门审查赔付与移送路径，明确等待期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借低价游拒绝受理：把旅行社弃团责任推给游客自愿参团，让受损游客自认倒霉" }
      ]
    },

    /* --- M3 跨部门协调（people：博物馆预约难）--- */
    {
      id: 'culture.M3.b', affair: 'service', line: 'culture', phase: 3, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '博物馆预约「秒空」，黄牛把免费票卖到{amount}一张',
      body: '{place}博物馆免费开放，预约号秒空，黄牛用抢票软件囤号倒卖{amount}元一张。游客白跑、老人不会用手机。博物馆说「系统是上级统一平台的」，文旅口说「馆里的放号规则自己定」。要牵头破这个局。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联动实名核验与反黄牛治理：三招齐下：实名预约核验入场、保留线下老人人工窗口、异常账号封禁并移交网安，放号规则一周内改版公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "增加线下窗口与夜场：先扩大老人可用通道和服务容量，软件反抢票分期改造，以运营成本换取可达性" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请平台调整预约规则：汇总异常账号与倒卖证据，向平台管理方申请技术整改，馆内等待审定方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "纵容黄牛占用免费名额：明知软件囤票仍不核验，把公共服务预约当成收费倒卖市场" }
      ]
    },

    /* --- P3 审议部署（people：文创园区改造争议）--- */
    {
      id: 'culture.P3.a', affair: 'service', line: 'culture', phase: 3, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '老厂房改文创园，{amount}户老住户的「生活区变景区」',
      body: '{place}老厂房改文创园区规划公示：配套商业延伸进了紧邻的{amount}户老宿舍区，「沉浸式街区」设计引来商户叫好、住户反对——晾衣杆、菜园子都要给「氛围」让路。方案要你定调上会。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "收缩园区保护居民生活：「生活区退线」：园区范围收缩到厂房红线内，宿舍区只做立面微更新，住户意见代表进评审会，方案修改后再公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "隔断商居并提供自愿经营机会：保留依法评审的商业区，明确生活通道与噪声边界，居民自主参与，以管理成本换取园区规模" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓方案上会：将住户反对意见和生活影响清单提交评审，修改前保持现状" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "侵害住户权益强推改造：未依法协商就拆晾衣设施和菜园，用房价上涨的说法压住反对意见" }
      ]
    },

    /* --- M5 要素与资金配置（cross：文物追缴联动）--- */
    {
      id: 'culture.M5.a', affair: 'executive', line: 'culture', phase: 5, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '追缴文物移交卡壳，公安说「案子没结不能移」',
      body: '{place}盗掘案追缴回{amount}件涉案文物，公安按办案规程扣在证物室——可文物在证物室的保存条件远不如库房，其中两件已出现霉变。文物部门要移交入馆，公安说「结案前随案卷走」。僵局要你出面破。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "商请依法先期移交专业保管：商请办案单位先期移交保管：文物库房接收出具保管清单与随案调取函，霉变两件先抢救修复，费用列专项并备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "就地改善证物保存：经办案单位同意加装恒湿设施并对霉变件采取专业应急措施，保留随案管理但增加临时保管成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协商保管权限：书面提交霉变风险和专业库房条件，待办案单位审定移交或应急方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸文物保管责任：明知霉变仍拒绝协调，用尚未结案的说法任其损毁" }
      ]
    },

    /* --- E2 方案与部署（cross：旅游投诉管辖边界）--- */
    {
      id: 'culture.E2.a', affair: 'deliberative', line: 'culture', phase: 2, roles: ['E'], size: 1.0, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '游客投诉「踢皮球」，文旅说退费归市监、市监说行程归文旅',
      body: '{place}一桩旅游纠纷：行程缩水、餐标降级。文旅部门管旅行社资质与行程，市场监管管消费欺诈与退费——两家窗口互相转了{person}三次。12345 派单挂了{days}没人认领。联合处置口径要你出。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立一口受理内部分办：与市监联发「一口受理、内部分办」：任一窗口收件即转办限时结，退费与行程处置并案处理，办理结果双向抄送，口径对外公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "联合办理本案：文旅与市监共同受理{person}诉求并分别作法定处理，机制建设以后会商，接受暂靠个案协调" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交职责争议会商：登记受理并向两部门负责人报告，请联席会议确定牵头办理与反馈期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "转单后放弃跟踪：明知多次退回仍再转出去，把办结责任推给下一窗口" }
      ]
    },

    /* --- E7 方案与部署（bureau：执法考评迎检）--- */
    {
      id: 'culture.E7.a', affair: 'executive', line: 'culture', phase: 7, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级文化市场执法考评，{place}的案卷被挑出「同案不同罚」',
      body: '省厅执法考评抽查{place}案卷：两起同类网吧违规案，一起顶格、一起最低档，自由裁量理由栏都写「综合考量」。考评组要书面说明裁量基准，{days}内交——写「执法随意」要扣分问责，绕过去又是造假。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告并依法纠正裁量：如实说明并主动纠错：两案按裁量基准重新核定、差错纠正，配套公开本单位裁量细化标准，考评得分认了，制度补上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分别复核两案实际情节：承认理由缺失，按查实差异补充合法说明并纠正不当处罚，接受两案可保留不同额度" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请法制复核考评意见：提交原卷与裁量基准，待审核认定差错后正式答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补造处罚理由躲考评：把原无依据的低档处罚事后编成特殊情节，伪造案卷" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
