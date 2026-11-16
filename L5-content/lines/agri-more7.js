/* ============================================================================
 * L5-content/lines/agri-more7.js —— 农业农村线补写 9 张（基准批 4:1:1:2，23→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'agri'。
 * 本批构成：own 4 / bureau 1 / cross 1 / people 3。
 * 本线味道：地里的事误一季是一年，账上的事拖一年烂一串。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：高标准农田资金拨付台账）--- */
    {
      id: 'agri.C5.c', affair: 'clerical', line: 'agri', phase: 5, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '高标准农田资金台账，{amount}趴在两个标段没拨下去',
      body: '高标准农田项目资金台账：{amount}压在两个标段，施工方垫资{days}，扬言停工。财政问拨付条件是否具备，监理报告还压着两份未签。台账{days}内要出意见。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按进度核验逐项拨付，未验收部分说明缘由，监理报告限时补签，台账附拨付计划表' },
        { tier: 'good', mods: {}, text: '先拨进度达标标段，压着的限期补材料' },
        { tier: 'pass', mods: {}, text: '按老节奏走流程，施工方催了再说' },
        { tier: 'poor', mods: {}, text: '先签了那两份监理报告把款拨了，验收回头补' }
      ]
    },

    /* --- D4 审批执行（own：农机补贴机具核验）--- */
    {
      id: 'agri.D4.c', affair: 'executive', line: 'agri', phase: 4, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '农机补贴机具核验，{amount}台「人机分离」的拍照件',
      body: '农机购置补贴核验：{amount}台机具的申领照片背景雷同、机具编号被泥土「恰好」糊住，疑似一家经销商代办代拍。补贴已公示，拨付前要你定核验口径。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '疑点机具一律见机见人现场核验并留影像，确系代拍的按骗补处理，经销商列入黑名单' },
        { tier: 'good', mods: {}, text: '疑点机具逐台入户核验后再拨付，其余正常走' },
        { tier: 'pass', mods: {}, text: '公示期没人异议就算过，拨付' },
        { tier: 'poor', mods: {}, text: '照片糊点正常，补贴按时发，别误了农忙' }
      ]
    },

    /* --- D2 方案与部署（own：人居环境整治验收）--- */
    {
      id: 'agri.D2.c', affair: 'clerical', line: 'agri', phase: 2, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '人居环境整治迎检方案，示范点在刷墙、边远村还在堆垃圾',
      body: '整治验收{days}后开始。示范线路沿线几个村连夜刷墙挂横幅，背线村的垃圾坑还是老样子。验收路线怎么定、点怎么看，方案要你定调。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「随机抽村+不看线路」验收规则，示范点只作展示不作得分项，边远村问题列清单限期清零' },
        { tier: 'good', mods: {}, text: '验收路线随机生成，垃圾坑集中的村先清运' },
        { tier: 'pass', mods: {}, text: '按上报的示范线路走，各村自己安排' },
        { tier: 'poor', mods: {}, text: '验收就半天，路线绕开垃圾坑走就行' }
      ]
    },

    /* --- E5 要素与资金配置（own：帮扶项目资产确权移交）--- */
    {
      id: 'agri.E5.c', affair: 'executive', line: 'agri', phase: 5, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '帮扶项目资产{amount}要确权，村里说「公家的没人认」',
      body: '帮扶项目资产确权移交：{amount}的厂房、大棚、冷库要移交给村集体，可两个村互相推——怕背上折旧、怕管不好被问责。确权方案和管护责任书要你定。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '「确权+管护+收益」三张清单一起定：资产登记入账，管护费按收益比例列支，收益分配村民代表大会公示通过' },
        { tier: 'good', mods: {}, text: '先确权入账，管护责任书与村两委签订' },
        { tier: 'pass', mods: {}, text: '挂账「待确权」，等村里商量出结果' },
        { tier: 'poor', mods: {}, text: '谁爱要谁要，要不去的先空着' }
      ]
    },

    /* --- E2 方案与部署（bureau：粮食生产调度数据报送）--- */
    {
      id: 'agri.E2.b', affair: 'executive', line: 'agri', phase: 2, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅粮食生产调度，播种面积{amount}亩要「口径统一」',
      body: '省厅{days}内报粮食生产调度数据，播种面积台账与两个乡镇自报数对不上一处——乡镇报的是「含间作套种」口径。省厅要的是净面积。改口径面积就少一截，报哪个？',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按省厅口径据实上报，套种部分单列说明，附秋粮落实台账证明产量不受影响' },
        { tier: 'good', mods: {}, text: '净面积上报，两个乡镇重新核定一次' },
        { tier: 'pass', mods: {}, text: '按乡镇报数凑整上报，口径备注模糊些' },
        { tier: 'poor', mods: {}, text: '把套种面积折半算进净面积，数字好看点' }
      ]
    },

    /* --- M3 跨部门协调（cross：重大动物疫病封锁）--- */
    {
      id: 'agri.M3.c', affair: 'executive', line: 'agri', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '养殖场检出重大动物疫病，封锁令卡在「谁来设卡」',
      body: '{place}养殖场检出重大动物疫病，按规程要设封锁卡点、禁运禁售。公安说人手紧只能出警不设卡，交通说国道设卡要政府批，市监说市场无害化处理要补偿标准先定。疫点周围的猪{days}内就有出栏的。协调会你牵头。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '按应急预案当场分责：请示政府发布封锁令，公安设卡交通配合，市监封存同批产品，扑杀补偿标准按规程先行垫付' },
        { tier: 'good', mods: {}, text: '先封疫点与出栏渠道，卡点申请同步上报' },
        { tier: 'pass', mods: {}, text: '发函三家各按职责办，出了问题再开会' },
        { tier: 'poor', mods: {}, text: '先别声张，等检测结果复核了再说' }
      ]
    },

    /* --- C4 审批执行（people：宅基地审批窗口）--- */
    {
      id: 'agri.C4.d', affair: 'service', line: 'agri', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '宅基地申请压了{amount}件，村里说指标用完了',
      body: '宅基地审批窗口积压{amount}件，最早一件从春天等到现在。回复都是「年度指标用完，明年再看」。{person}儿子等着批地基娶亲，在窗口红着眼问：房子等得起吗？',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐件核查：符合「一户一宅」的按序报批并公开进度，确属指标不足的向政府专项申请追加，急难件注明优先理由' },
        { tier: 'good', mods: {}, text: '梳理积压件排序公示，急难件先行上报' },
        { tier: 'pass', mods: {}, text: '让申请人等下一批指标，继续排着' },
        { tier: 'poor', mods: {}, text: '让村里自己协调宅基地内部流转去' }
      ]
    },

    /* --- D5 处置（people：种粮补贴发放错漏）--- */
    {
      id: 'agri.D5.d', affair: 'service', line: 'agri', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '种粮补贴打错了户，{amount}户的钱进了已故人员账户',
      body: '补贴发放数据比对：{amount}户的种粮补贴打进了已故承包人账户，另一批是地块流转后补了原户主。{person}种了五年地一分没见，替人代种的更懵。追缴重发还是将错就错，处理意见{days}内要出。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「谁种谁得」原则重核发放对象，错发部分依程序追缴到户并公示更正结果，台账同步纠错' },
        { tier: 'good', mods: {}, text: '实际种植户先行补发，错发部分分类追缴' },
        { tier: 'pass', mods: {}, text: '只纠正投诉的这几户，其余下年度再说' },
        { tier: 'poor', mods: {}, text: '钱都出去了，追缴得罪人，下年度悄悄改' }
      ]
    },

    /* --- M6 处置问责（people：收购企业压价堵门）--- */
    {
      id: 'agri.M6.c', affair: 'supervisory', line: 'agri', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 2, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '收购企业压级压价还打白条，{amount}户粮农堵了大门',
      body: '{place}收购企业秋粮收购时压级压价，{amount}的白条打了{days}不兑。粮农把三轮车堵在企业门口，有人扬言去省里。企业老板放话「行情不好，爱告告去」。粮食安全是政治账，怎么处置？',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '约谈企业限期兑付白条并立案核查压级压价，启备用粮企业信用惩戒，粮农代表见面会当面公布处理进度' },
        { tier: 'good', mods: {}, text: '责令企业{days}内分期兑清，市监同步介入查秤' },
        { tier: 'pass', mods: {}, text: '把诉求转给企业，让他们先兑一部分稳住' },
        { tier: 'poor', mods: {}, text: '市场行为管不着，让粮农走法院去' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
