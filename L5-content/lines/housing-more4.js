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
        { tier: 'great', mods: {}, text: '抽查两机构各十份已过审图纸复核，发现问题依法处理并在考核中降级，台账如实标注' },
        { tier: 'good', mods: {}, text: '先约谈两家负责人，抽查五份重点图纸再定考核档' },
        { tier: 'pass', mods: {}, text: '零退件写入考核优点，其余按既有成绩报' },
        { tier: 'poor', mods: {}, text: '审得快是好事，考核给他们打优，别添乱' }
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
        { tier: 'great', mods: {}, text: '退回修改：酬金制必须附收支公开条款，公共收益归属按民法典共有处理，修改合格再备案并函告业委会' },
        { tier: 'good', mods: {}, text: '备案通过但出具书面整改建议，跟踪下季度抽查' },
        { tier: 'pass', mods: {}, text: '合同是双方自愿签的，照常备案' },
        { tier: 'poor', mods: {}, text: '物业公司是老熟人，备案先过了，条款的事没人较真' }
      ]
    },

    /* --- C5 要素与资金配置（own：农民工工资保证金）--- */
    {
      id: 'housing.C5.e', affair: 'supervisory', line: 'housing', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '工资保证金台账，{amount}的保函快到期了',
      body: '在建项目农民工工资保证金台账里，{dept}一个项目用的银行保函{days}后到期，施工方申请续保的材料还没交。工地现在干到主体一半，一旦脱保，欠薪就没有兜底。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '到期前书面催告施工方续保，未续的按规程责令整改并函告银行暂停拨付工程进度款' },
        { tier: 'good', mods: {}, text: '催告续保并约谈总包，续保承诺书先行备案' },
        { tier: 'pass', mods: {}, text: '到期再说，欠薪预警系统没报警就是没事' },
        { tier: 'poor', mods: {}, text: '保函过期几天不打紧，先让工地继续干' }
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
        { tier: 'great', mods: {}, text: '年检不合格并责令限期整改：更新预案、补演练记录，复查合格前缩减经营范围，函告应急部门联动监管' },
        { tier: 'good', mods: {}, text: '限期补演练并备案新预案，年检暂缓通过' },
        { tier: 'pass', mods: {}, text: '预案在有效期内就视同合格，演练的事口头提醒' },
        { tier: 'poor', mods: {}, text: '镇上离不开这个气站，年检先过了别影响供气' }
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
        { tier: 'great', mods: {}, text: '按「基础项优先」排序：失联多的差小区先改水电气等基础项并简化表决，成熟小区做提升项，方案附民意征集率公示' },
        { tier: 'good', mods: {}, text: '成熟小区先上，差小区列入下年并提前启动业主组织培育' },
        { tier: 'pass', mods: {}, text: '按申报先后顺序排队，先到先得' },
        { tier: 'poor', mods: {}, text: '挑领导视察会经过的那两个小区报上去' }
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
        { tier: 'great', mods: {}, text: '方案定「交付后责任追溯」条款：项目公司注销前须结清质量保修责任并留足保证金，人员挂靠按实有社保核验' },
        { tier: 'good', mods: {}, text: '对升一级的企业做现场人员核查，交付后注销的纳入重点监管名单' },
        { tier: 'pass', mods: {}, text: '按材料核查走程序，报表合规就过' },
        { tier: 'poor', mods: {}, text: '房企日子不好过，核查松一点，别逼死企业' }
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
        { tier: 'great', mods: {}, text: '按检测结论追责：施工、监理、建设三方责任分层认定，该上报的上报，建议书面写明与个人关系并申请回避审议' },
        { tier: 'good', mods: {}, text: '照常启动追责，责任认定交第三方复核，自己不签个人意见' },
        { tier: 'pass', mods: {}, text: '只追施工和监理单位，把项目经理的个人责任轻描淡写' },
        { tier: 'poor', mods: {}, text: '裂缝是通病不是事故，维修基金出钱修一修，名单压下来' }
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
        { tier: 'great', mods: {}, text: '认定调价程序存疑：责令按真实「双过半」重新表决，表决期间按原价执行，签字表造假线索移送' },
        { tier: 'good', mods: {}, text: '组织社区、业委会、物业三方重开表决，结果公示后再定' },
        { tier: 'pass', mods: {}, text: '物业有签字表就算合规，答复业主走司法途径' },
        { tier: 'poor', mods: {}, text: '物业也难，涨就涨了，帮着把业主情绪稳一稳' }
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
        { tier: 'great', mods: {}, text: '指定第三家权威机构仲裁测绘，按结果多退少不补严格执行，两家原测绘报告的偏差一并倒查' },
        { tier: 'good', mods: {}, text: '先按合同误差条款核算退差，复测争议走共同认可的第三方' },
        { tier: 'pass', mods: {}, text: '以产权登记面积为准答复业主，让他们自行复测' },
        { tier: 'poor', mods: {}, text: '开发商是纳税大户，跟业主说误差都这样，把事按下' }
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
        { tier: 'great', mods: {}, text: '拍板「先管控后鉴定」：初判C级的加固前不得经营，绿色通道三日内完成鉴定复核，改造验收合格即恢复，三家按分工联合公告' },
        { tier: 'good', mods: {}, text: 'C级停业、D级封房立即执行，鉴定费用财政先行垫付' },
        { tier: 'pass', mods: {}, text: '按既有文件各归各家，让商户自己排鉴定队的号' },
        { tier: 'poor', mods: {}, text: '都经营十几年了没塌，挂个警示牌继续营业' }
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
        { tier: 'great', mods: {}, text: '摇号延期：三线数据比对全部举报线索，查实的除名并公示，比对结论一并公开，宁可慢也不带病分配' },
        { tier: 'good', mods: {}, text: '先行剔除查实有房户，其余线索边摇号边复核' },
        { tier: 'pass', mods: {}, text: '按现行审核程序为准，答复举报人「已按流程审核」' },
        { tier: 'poor', mods: {}, text: '名单都定了再改影响公信力，摇号照常，私下调整几户' }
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
        { tier: 'great', mods: {}, text: '「能拆则拆、该改则改」逐处定方案：可拆的限期拆除，历史遗留的改线并设监测点，燃气公司与城管联合验收销号' },
        { tier: 'good', mods: {}, text: '险情重的先改线，一般占压限期自拆，逾期强拆' },
        { tier: 'pass', mods: {}, text: '发文给城管和燃气公司，让他们自己商量着办' },
        { tier: 'poor', mods: {}, text: '占压这么多年都没出事，改造费用太贵，先挂警示标识' }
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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '与市监联签「一份计划、分段抽检、统一发布」：工地球住建、门店归市监，结果互认共享，方案联合行文上报' },
        { tier: 'good', mods: {}, text: '先各报各的，留一条「抽检结果互通」的协调条款' },
        { tier: 'pass', mods: {}, text: '按我们的职责报我们的计划，重叠的让他们找市里裁定' },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, text: '多抽一次也是干活，各干各的，数据谁也不用给谁' }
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
        { tier: 'great', mods: {}, text: '如实提供原始监测数据，同步责令工地停工排险，日报失实问题按程序移交处理，不替任何一方遮' },
        { tier: 'good', mods: {}, text: '先停工加密监测并出专家论证，巡查组数据如实交，日报问题内部先行追责' },
        { tier: 'pass', mods: {}, text: '把监测单位叫来解释口径差异，材料按现状提供' },
        { tier: 'poor', mods: {}, text: '让监测单位「把曲线修一修」，巡查组三天就走' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
