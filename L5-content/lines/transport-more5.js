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
        { tier: 'great', mods: {}, text: '台账如实标注并附照片，限期{days}补齐责任人与巡查记录，下一轮抽签复查不提前打招呼' },
        { tier: 'good', mods: {}, text: '标注问题并函告乡镇限期整改，台账暂按现状上报' },
        { tier: 'pass', mods: {}, text: '牌子空着不影响养护本身，台账照报' },
        { tier: 'poor', mods: {}, text: '帮他们把名字和电话补上去，台账好看就行' }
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
        { tier: 'great', mods: {}, text: '离线率数据固定证据，按规程不予延续并书面告知整改后重新申请，涉及车辆停运的提前{days}公告衔接' },
        { tier: 'good', mods: {}, text: '附条件延续：限期更换设备并承诺复验，复验不过撤销' },
        { tier: 'pass', mods: {}, text: '材料合规就延续，离线率写进监管备注' },
        { tier: 'poor', mods: {}, text: '企业养着一车人，延续先过了，监控的事睁只眼闭只眼' }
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
        { tier: 'great', mods: {}, attr: { sub: 1 }, text: '不同意挪款：专款专用打报告申请专项，设备未换前处罚数据一律不采信、以人工称重为准并书面告知当事人' },
        { tier: 'good', mods: {}, text: '同意应急挪用但打借据入账，设备采购限期走程序' },
        { tier: 'pass', mods: {}, text: '设备还能凑合用，处罚案子少立几个就是了' },
        { tier: 'poor', mods: {}, text: '数据调一调在误差内就行，钱的事以后再说' }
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
        { tier: 'great', mods: {}, text: '按 GPS 里程剔除报停车辆的补贴并追回多领部分，企业说明/report 存档，清册如实报财政' },
        { tier: 'good', mods: {}, text: '本季先不发报停车辆补贴，要求企业书面说明后复核' },
        { tier: 'pass', mods: {}, text: '补贴按原清册报，里程的事让企业自己解释' },
        { tier: 'poor', mods: {}, text: '公交亏损是常态，补贴别较真，数字照旧报' }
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
        { tier: 'great', mods: {}, text: '五类桥立即限载限行并设观测点，申报按「险情等级+交通量」排序，四类桥同步申报不隐瞒，佐证全附' },
        { tier: 'good', mods: {}, text: '五类桥必报，四类桥限载牌先立，列入次年储备' },
        { tier: 'pass', mods: {}, text: '都报上去，排不排得上是上面的事' },
        { tier: 'poor', mods: {}, text: '桥塌不了，检测报告压一压，钱先给别的项目' }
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
        { tier: 'great', mods: {}, text: '「固定+流动」组合：两个固定卡口公安值守，交通不停车预检系统补空档，数据共享自动取证，倒班表写进方案' },
        { tier: 'good', mods: {}, text: '接受每周两次，空档用流动稽查补，先跑三个月评估' },
        { tier: 'pass', mods: {}, text: '按公安的班表定方案，漏网的认了' },
        { tier: 'poor', mods: {}, text: '砂石是重点产业，治超走个形式就行，别断人财路' }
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
        { tier: 'great', mods: {}, text: '按「审批链条整体失守」认定：谁牵头谁主责，出具许可的各环节书面说明，制度漏洞写成整改建议一并上报' },
        { tier: 'good', mods: {}, text: '追到直接经办和签字人，制度问题另案整改' },
        { tier: 'pass', mods: {}, text: '各环节都合规就没法追个人，追企业和车队' },
        { tier: 'poor', mods: {}, text: '都是兄弟单位，大事化小，通报几句算了' }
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
        { tier: 'great', mods: {}, text: '按承运人责任约谈平台：限期清退无证车辆、接入监管平台数据交换，逾期按每月每车处罚，结果向举报人反馈' },
        { tier: 'good', mods: {}, text: '处罚涉事司机与平台各一次，责令平台一个月内清退' },
        { tier: 'pass', mods: {}, text: '处罚接单司机，平台的事发整改函' },
        { tier: 'poor', mods: {}, text: '网约车是新业态，管严了出行不方便，睁只眼闭只眼' }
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
        { tier: 'great', mods: {}, text: '涉事车辆顶格处理并停运学习，站前设投诉即办点，一个月后公布整治成效回应舆情' },
        { tier: 'good', mods: {}, text: '涉事司机停运学习、公司约谈，站前巡查加密一个月' },
        { tier: 'pass', mods: {}, text: '按一般违章罚款，回复网友「已处理」' },
        { tier: 'poor', mods: {}, text: '逢年过节都这样，删删评论算了，别把司机逼急' }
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
        { tier: 'great', mods: {}, text: '定「小型化+定补」方案：换 9 座车型降成本，财政按里程核定年定额补贴写进会议纪要，恢复发班时限立军令状' },
        { tier: 'good', mods: {}, text: '先恢复隔日班保基本出行，补贴方案分步谈' },
        { tier: 'pass', mods: {}, text: '企业亏损是市场行为，让村里自己租车' },
        { tier: 'poor', mods: {}, text: '跑不亏是骗人的，批了停运，出行的事村里自己想' }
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
        { tier: 'great', mods: {}, text: '「普票微调+优惠扩面」：普通票调至1.5元，老人、学生免费或半价范围同步扩大，调价与提升服务承诺捆绑公示' },
        { tier: 'good', mods: {}, text: '维持一元，财政补贴足额到位，服务考核挂钩拨款' },
        { tier: 'pass', mods: {}, text: '按听证多数意见执行，少数意见记录在案' },
        { tier: 'poor', mods: {}, text: '直接批二元，不听听证的意见，企业说了算' }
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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '按「存量清零」拍板：一家牵头、两家配合，先安全评估定性，能返厂的返厂、该销毁的按规程销毁，费用走无主货物处置程序，时限写进联合纪要' },
        { tier: 'good', mods: {}, text: '先移出港区隔离存放消隐患，权属与费用另行确权' },
        { tier: 'pass', mods: {}, attr: { net: -2 }, text: '三家再开一次协调会，能推多远推多远' },
        { tier: 'poor', mods: {}, text: '堆了这么久都没事，挂个牌警示，等货主自己来' }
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
        { tier: 'great', mods: {}, text: '定「先接养后清账」：市政先接养保畅通，移交经费缺口由两家联合测算报市里一次性核定，权属手续同步办' },
        { tier: 'good', mods: {}, text: '交通暂维持养护一年，期间推动经费划转完成移交' },
        { tier: 'pass', mods: {}, text: '按规划口径答复村民「已不属我局管养」' },
        { tier: 'poor', mods: {}, text: '谁也不接就撒两车石子垫垫，等上面来定' }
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
        { tier: 'great', mods: {}, text: '如实提交并同步责令企业停运无例检车辆，监管失察在本部门说明中一并写明，不删不改原始记录' },
        { tier: 'good', mods: {}, text: '先补齐车辆进厂记录并逐车实地核验，说明里写整改安排' },
        { tier: 'pass', mods: {}, text: '按台账口径提交，让企业配合解释' },
        { tier: 'poor', mods: {}, text: '让企业连夜把维修单补齐，抽查下一家前把台账做平' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
