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
        { tier: 'great', mods: {}, text: '如实标注并现场复核拍照，过期器材一周内更换，看护员培训手把手重教一次，台账附整改前后对比' },
        { tier: 'good', mods: {}, text: '标注问题并函告管理使用单位限期换装，台账暂缓一日报' },
        { tier: 'pass', mods: {}, text: '记录有就行，器材的事让他们慢慢换' },
        { tier: 'poor', mods: {}, text: '帮着把检查日期改到有效期内，别让上面看出问题' }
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
        { tier: 'great', mods: {}, text: '暂缓换证并固定证据，第一时间移交公安，处理结果作为换证依据；场所正常经营部分按规程另行告知' },
        { tier: 'good', mods: {}, text: '暂缓换证，函告公安同步核实，别打草惊蛇' },
        { tier: 'pass', mods: {}, text: '证照换发只审经营条件，股东问题不是我们的口径' },
        { tier: 'poor', mods: {}, text: '先给证后移交，免得场所闹事影响考核' }
      ]
    },

    /* --- C5 要素与资金配置（own：非遗补助台账）--- */
    {
      id: 'culture.C5.b', affair: 'clerical', line: 'culture', phase: 5, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '非遗传承人补助发放，{amount}位老艺人的签名「越来越像」',
      body: '年度非遗传承人补助发放台账，抽查发现{amount}位高龄老艺人的收款签名笔迹雷同，其中一位已卧床两年。补助是打到卡的，签名是「回访记录」用的——代签背后可能是代领，也可能是好心帮忙。台账{days}内报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐一入户或视频核实领取情况，补助改卡直发并留影像，代签问题如实写进台账，涉嫌代领的移交处理' },
        { tier: 'good', mods: {}, text: '先电话核实{amount}位在世与领取状态，台账暂缓报送' },
        { tier: 'pass', mods: {}, text: '补助到卡就是发了，签名是形式，照报' },
        { tier: 'poor', mods: {}, text: '老艺人家里都熟，代签是帮忙，别折腾老人' }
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
        { tier: 'great', mods: {}, text: '向出具银行逐函核验保单真伪，假的责令限期补缴实存并按条例处理，核查意见如实写明，同步预警同业' },
        { tier: 'good', mods: {}, text: '函验真伪期间暂停相关旅行社经营许可业务办理' },
        { tier: 'pass', mods: {}, text: '保单编号齐全即视为合规，归档了事' },
        { tier: 'poor', mods: {}, text: '中介是老关系，保单的事别声张，出了事再说' }
      ]
    },

    /* --- D1 方案与部署（own：文旅融合规划）--- */
    {
      id: 'culture.D1.a', affair: 'supervisory', line: 'culture', phase: 1, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '文旅融合规划定稿，{place}古镇的「民宿热」烧到了文保红线上',
      body: '规划初稿把{place}古镇定为民宿集聚区，招商预签约{amount}家。可文保部门的保护规划里，核心区老宅是不可移动文物，「民宿改造」直接踩线。两本规划的口子要你缝合，{days}后报市里。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按保护规划重划片区：核心区只做展陈与公共体验，风貌协调区做民宿，预签约项目逐一核对红线，红线内的约谈置换选址' },
        { tier: 'good', mods: {}, text: '核心区民宿全部退出，协调区先行试点再铺开' },
        { tier: 'pass', mods: {}, text: '规划各写各的，落地时谁先来听谁的' },
        { tier: 'poor', mods: {}, text: '招商签约在先不能得罪企业，文保红线在图上挪一挪' }
      ]
    },

    /* --- D4 审批执行（own：网吧违规立案）--- */
    {
      id: 'culture.D4.a', affair: 'clerical', line: 'culture', phase: 4, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '网吧接纳未成年人，监控「恰好」坏了一个月',
      body: '{place}一家网吧被家长举报多次接纳未成年人，现场检查监控「恰好」故障一个月，收银系统显示当晚在线{amount}人却查不到身份证登记。老板认罚不认「多次」——按条例两次以上要吊销许可证。案卷要你把关。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按调查证据链认定「多次」：调取周边摄像与平台流水佐证，依法吊销许可，案卷附证据清单经得起复议' },
        { tier: 'good', mods: {}, text: '本次顶格罚款并责令监控修复验收，再犯直接吊销，书面警告留档' },
        { tier: 'pass', mods: {}, text: '监控坏了无法认定多次，按本次罚款结案' },
        { tier: 'poor', mods: {}, text: '网吧老板交着税，警告两句，家长那边给个回复' }
      ]
    },

    /* --- P6 处置问责（own：文物被盗追责）--- */
    {
      id: 'culture.P6.a', affair: 'supervisory', line: 'culture', phase: 6, roles: ['P'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '文保点石构件被盗一个月才发现，巡查表「每周都签了字」',
      body: '{place}一处县级文保点的清代石构件被盗，案发一个月后村民报案才知道。倒查巡查表：每周都有看护员签字，可周边监控显示该点{days}无人到访。追责意见要你出——看护员每月补贴{amount}元。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「纸面巡查」认定失职：看护员与代签责任人分层追责，技术防控（监控+震动报警）列入整改，追责意见如实报上级并通报全线' },
        { tier: 'good', mods: {}, text: '看护员停发补贴、重新聘任，技防方案限期上，追责从轻报备' },
        { tier: 'pass', mods: {}, text: '补贴这么低不能全怪人，加强督导即可不追责' },
        { tier: 'poor', mods: {}, text: '文物追回来没？没追回来就别声张，追责影响队伍稳定' }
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
        { tier: 'great', mods: {}, text: '监测加急并夜间突查营业时段，超标的责令限产隔音改造，改造验收前压缩营业时间，双向书面告知双方时限' },
        { tier: 'good', mods: {}, text: '先行约谈要求夜间降噪、压缩时段，监测结果出来后依法处理' },
        { tier: 'pass', mods: {}, text: '证照齐全不好管，让居民走 12345 或司法途径' },
        { tier: 'poor', mods: {}, text: 'KTV 也是纳税户，让居民多担待，给KTV递个话就行' }
      ]
    },

    /* --- D6 处置问责（people：低价游强制购物）--- */
    {
      id: 'culture.D6.a', affair: 'supervisory', line: 'culture', phase: 6, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '「{amount}元三日游」购物点关店，游客堵在服务中心门口',
      body: '{place}旅行社「{amount}元三日游」实为购物团，行程里三个购物店被市监查封后，游客被丢在服务大厅，团款不退、行程中断，{person}带人要求当场解决。旅行社总部在外省，本地只剩空壳门店。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动质保金先行赔付并立案吊销许可，总部协查函同步发出，游客安置与退款时限当场承诺并公示进度' },
        { tier: 'good', mods: {}, text: '动用质保金程序垫付退款，行政立案同步走，安抚游客代表' },
        { tier: 'pass', mods: {}, text: '让游客找外省总部所在地投诉，本地只做登记' },
        { tier: 'poor', mods: {}, text: '低价游你情我愿，让游客自认倒霉，别把事闹大' }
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
        { tier: 'great', mods: {}, text: '三招齐下：实名预约核验入场、保留线下老人人工窗口、异常账号封禁并移交网安，放号规则一周内改版公示' },
        { tier: 'good', mods: {}, text: '先加开人工窗口与夜场分流，实名核验列入系统改造' },
        { tier: 'pass', mods: {}, text: '向上反映平台问题，馆里先维持现状' },
        { tier: 'poor', mods: {}, text: '黄牛也是「市场需求」，有人来参观总比空馆强' }
      ]
    },

    /* --- P3 审议部署（people：文创园区改造争议）--- */
    {
      id: 'culture.P3.a', affair: 'service', line: 'culture', phase: 3, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '老厂房改文创园，{amount}户老住户的「生活区变景区」',
      body: '{place}老厂房改文创园区规划公示：配套商业延伸进了紧邻的{amount}户老宿舍区，「沉浸式街区」设计引来商户叫好、住户反对——晾衣杆、菜园子都要给「氛围」让路。方案要你定调上会。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '「生活区退线」：园区范围收缩到厂房红线内，宿舍区只做立面微更新，住户意见代表进评审会，方案修改后再公示' },
        { tier: 'good', mods: {}, text: '商业区与生活区物理隔断，住户自愿参与经营优先给摊位' },
        { tier: 'pass', mods: {}, text: '改造是大方向，少数住户的意见记录在案' },
        { tier: 'poor', mods: {}, text: '环境美化了房价也涨，住户占了便宜还挑理' }
      ]
    },

    /* --- M5 要素与资金配置（cross：文物追缴联动）--- */
    {
      id: 'culture.M5.a', affair: 'executive', line: 'culture', phase: 5, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '追缴文物移交卡壳，公安说「案子没结不能移」',
      body: '{place}盗掘案追缴回{amount}件涉案文物，公安按办案规程扣在证物室——可文物在证物室的保存条件远不如库房，其中两件已出现霉变。文物部门要移交入馆，公安说「结案前随案卷走」。僵局要你出面破。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '商请办案单位先期移交保管：文物库房接收出具保管清单与随案调取函，霉变两件先抢救修复，费用列专项并备案' },
        { tier: 'good', mods: {}, text: '在证物室加装恒湿设备应急，结案后立即移交' },
        { tier: 'pass', mods: {}, text: '按办案规程等结案，霉变风险书面告知相关方' },
        { tier: 'poor', mods: {}, text: '文物放着又跑不了，别去给办案单位添乱' }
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
        { tier: 'great', mods: {}, text: '与市监联发「一口受理、内部分办」：任一窗口收件即转办限时结，退费与行程处置并案处理，办理结果双向抄送，口径对外公示' },
        { tier: 'good', mods: {}, text: '本个案先联合办理结案，机制建设列季度会商议题' },
        { tier: 'pass', mods: {}, text: '把我方职责部分办结，其余按职责转办留痕' },
        { tier: 'poor', mods: {}, text: '多一事不如少一事，转出去就不管了' }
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
        { tier: 'great', mods: {}, text: '如实说明并主动纠错：两案按裁量基准重新核定、差错纠正，配套公开本单位裁量细化标准，考评得分认了，制度补上' },
        { tier: 'good', mods: {}, text: '说明里承认标准执行不一，附纠正决定与细化的裁量基准报备' },
        { tier: 'pass', mods: {}, text: '强调两案情节差异，把「综合考量」写得更满' },
        { tier: 'poor', mods: {}, text: '考评前把低档那份案卷「补充完善」一下再说' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
