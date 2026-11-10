/* ============================================================================
 * L5-content/lines/crisis-more2.js —— 突发事件线补写 14 张（6→20 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'crisis'。
 * 架构口径：crisis 全部 source:'incident'（必紧急 u2、阻断项、不占日常名额）。
 * 本线味道：突发面前没有「研究研究」——每一分钟都在替你做决定。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（化工爆炸波及居民区）--- */
    {
      id: 'crisis.C1.b', affair: 'executive', line: 'crisis', phase: 1, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: { frontline: true },
      title: '化工厂爆炸，冲击波碎了{place}半条街的玻璃',
      body: '化{dept}车间爆炸，冲击波致{place}半条街民宅玻璃碎裂、三人被飞溅物划伤。厂区方向白烟未散，风往居民区吹。门卫拦着记者，厂方电话打不通负责人。疏散不疏散、往上报什么口径，就等你一句话。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '立即报带班领导并启动响应：上风向设警戒、下风向居民逐户通知疏散，伤员先送医，化救与环保监测同步叫来，对外统一口径不捂' },
        { tier: 'good', mods: {}, text: '先疏散临近两排居民并封路，伤员送医，逐级上报请求专业力量' },
        { tier: 'pass', mods: {}, text: '拉警戒线看住现场，等厂方负责人回来对接' },
        { tier: 'poor', mods: {}, text: '烟还没飘过来，先别声张，避免引起恐慌' }
      ]
    },

    /* --- C5 要素与资金配置（学校食物中毒）--- */
    {
      id: 'crisis.C5.a', affair: 'executive', line: 'crisis', phase: 5, roles: ['C'], size: 1.0, cluster: 'livelihood',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: { frontline: true },
      title: '学校食堂集体呕吐，{amount}个孩子躺在观察室',
      body: '{place}中心小学午餐后{amount}名学生呕吐腹泻，观察室躺满了人，家长往学校涌。食堂当餐留样还在，供货商的配送单「差一页」。医疗、家长、上级、媒体四路电话同时响。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '封存留样与进货台账、同批食材全部停用，重症送医轻症留观逐个登记家长联系，{days}内出流调初步结论，专班进驻' },
        { tier: 'good', mods: {}, text: '送医留观同步做，封存留样，逐户告知家长孩子情况' },
        { tier: 'pass', mods: {}, text: '先等疾控取样结果，学校通知家长接回观察' },
        { tier: 'poor', mods: {}, text: '孩子上吐下泻是换季肠胃炎常见，别放大成事件' }
      ]
    },

    /* --- C7 归档检查（森林火灾逼近村庄）--- */
    {
      id: 'crisis.C7.a', affair: 'executive', line: 'crisis', phase: 7, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: { frontline: true },
      title: '山火借着风势过垭口，{place}两个村在火线下风处',
      body: '森林火灾借风越过防火隔离带，直奔{place}两村。护林员报告火线{days}内推进{amount}米还在加速。村里青壮年大多外出务工，留守的多是老人。预置转移还是等火线逼近再撤，指挥点等你表态。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '立即预转移：老人病患优先集中安置、逐户登记销号，消防开设隔离带，物资与医疗点前置——「宁可十防九空」当场说死' },
        { tier: 'good', mods: {}, text: '先转移老弱病残并封锁进山口，青壮年组队协助看守火线' },
        { tier: 'pass', mods: {}, text: '通知村里自行观察火情，烧近了再撤' },
        { tier: 'poor', mods: {}, text: '山火年年有，守在村口劝两句，别把事闹大' }
      ]
    },

    /* --- D1 方案与部署（危化品运输侧翻）--- */
    {
      id: 'crisis.D1.a', affair: 'executive', line: 'crisis', phase: 1, roles: ['D'], size: 1.5, cluster: 'transport',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: { frontline: true },
      title: '危化品罐车侧翻，{place}的下水道口离泄漏点{days}米',
      body: '一辆满载危化品的罐车在{place}侧翻，罐体渗漏，液体正流向{days}米外的雨水口——下游是城镇水源地。司机被困变形驾驶室，救援要破拆；破拆可能引发爆燃。雨云在压过来。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「先截流后救人」：雨水口紧急围堵封堵并筑坝导流，专业队伍破拆救人对罐体全程降温监测，下游水厂立即停取并切换备用水源' },
        { tier: 'good', mods: {}, text: '围堵下水口与救人同步，水厂预警做好停取准备' },
        { tier: 'pass', mods: {}, text: '等消防救援专业队伍到，现场拉警戒看好' },
        { tier: 'poor', mods: {}, text: '先保司机，泄漏一点冲稀了就没事了' }
      ]
    },

    /* --- D2 方案与部署（燃气泄漏全城疏散）--- */
    {
      id: 'crisis.D2.a', affair: 'executive', line: 'crisis', phase: 2, roles: ['D'], size: 2.0, cluster: 'office_affairs',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '燃气主管道泄漏，{place}三个社区进入疏散半径',
      body: '燃气主管道被第三方施工挖破，泄漏量还在涨，{place}三个社区在疏散半径内。学校、医院、养老院都在圈里。交通管制、疏散顺序、安置点、燃气抢修——四条线同时要你拍板。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按预案全要素启动：先撤医院养老院学校（行动慢的先走），交通管制扩大到外环，安置点随撤随开，抢修队伍「不带火种」纪律反复强调' },
        { tier: 'good', mods: {}, text: '先撤老弱与学校，管制半径先扩后收，抢修进场' },
        { tier: 'pass', mods: {}, text: '让燃气公司先控制泄漏，疏散看风向再说' },
        { tier: 'poor', mods: {}, text: '管道压力已经降了，社区广播通知一下就行' }
      ]
    },

    /* --- D4 审批执行（大巴侧翻）--- */
    {
      id: 'crisis.D4.b', affair: 'executive', line: 'crisis', phase: 4, roles: ['D'], size: 1.5, cluster: 'transport',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: { frontline: true },
      title: '长途大巴侧翻{amount}人被困，家属比救护车先到',
      body: '{place}长途大巴侧翻，{amount}人被困车内，管制还没到位家属已闻讯赶到，现场哭喊与救援声混在一起。大巴公司的人站在外围不吭声，保险联络电话打不通。伤员分诊、家属安抚、企业追责三线并起。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '伤员分诊分级转运，家属集中安置点配专人一对一告知伤情，企业法人当场控制防止跑路，救援进展每{days}统一对外发布一次' },
        { tier: 'good', mods: {}, text: '重伤先转院，家属集中接待并登记信息，企业责令到场' },
        { tier: 'pass', mods: {}, text: '救援交给消防120，家属让企业代表去谈' },
        { tier: 'poor', mods: {}, text: '先别让家属靠近，省得影响救援，别的之后再说' }
      ]
    },

    /* --- D5 处置（讨薪围堵政府）--- */
    {
      id: 'crisis.D5.b', affair: 'executive', line: 'crisis', phase: 5, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: { frontline: true },
      title: '{amount}名工人围了政府大门，横幅写着「还我血汗钱」',
      body: '{amount}名工人围堵{place}政府大门讨薪，欠薪企业是本地「重点保护企业」。工人代表递了联名信：三天内不见钱就去省里。企业电话推给「财务出差」。信访、公安、劳动监察全在场，就等你出面。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场接访并拍板：工资保证金与应急周转金{days}内先行垫付部分工资，欠薪企业列入失信名单并立案，垫付与追偿两条线公布时间表' },
        { tier: 'good', mods: {}, text: '接访承诺三日内核实欠薪，劳动监察连夜查企业账户' },
        { tier: 'pass', mods: {}, text: '让劳动监察按程序处理，政府不替企业背债' },
        { tier: 'poor', mods: {}, text: '重点企业要保护，让公安先把横幅收了再说' }
      ]
    },

    /* --- D6 处置问责（水库险情）--- */
    {
      id: 'crisis.D6.a', affair: 'executive', line: 'crisis', phase: 6, roles: ['D'], size: 2.0, cluster: 'agri_water',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '水库坝体渗漏加剧，下游{amount}个村的转移令压在你手里',
      body: '{place}水库坝体渗漏点扩大，专家意见「风险显著上升」。下游{amount}个村{amount}人——转移令一发，秋收全废、恐慌难免；不发令，万一溃坝就是千古罪人。气象还有{days}降雨。签不签，笔在你手里。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '签转移令：先转老弱病幼与坝下第一排村组，青壮年编入巡查队「转移+守望」两不误，水库降低水位腾库，令出必行不搞「自愿」' },
        { tier: 'good', mods: {}, text: '发布准备转移预警，物资与车辆预置到位，夜间值班加密' },
        { tier: 'pass', mods: {}, text: '等专家第二次会商结论，先通知村里做转移准备' },
        { tier: 'poor', mods: {}, text: '专家也说不准，别自己吓自己，稳住人心要紧' }
      ]
    },

    /* --- E2 方案与部署（塔吊倒塌）--- */
    {
      id: 'crisis.E2.a', affair: 'executive', line: 'crisis', phase: 2, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '塔吊砸穿相邻工地，两家施工方「各说各的理」',
      body: '{place}一在建工地塔吊倒塌砸穿相邻工地生活区，{amount}人受伤。倒塌工地说「风太大不可抗力」，被砸工地说「对方塔吊违规超吊」。应急、住建、公安三家到场，{days}内两家各自提交了「与我无关」的报告。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '政府牵头成立联合调查组：查塔吊检测记录、风速数据、吊装指令，先救治后追责两家同步停工接受检查，调查结论向社会公布' },
        { tier: 'good', mods: {}, text: '伤员救治优先，两家设备全部封存待查，调查组次日进场' },
        { tier: 'pass', mods: {}, text: '按职责分工各查各的，结论汇总上报' },
        { tier: 'poor', mods: {}, text: '工地事故常有，先复工别耽误进度，责任回头再算' }
      ]
    },

    /* --- E3 方案与部署（低温雨雪断电）--- */
    {
      id: 'crisis.E3.a', affair: 'executive', line: 'crisis', phase: 3, roles: ['E'], size: 1.5, cluster: 'supply',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '冻雨压垮三条线路，{place}{amount}户低温中停水停电{days}',
      body: '冻雨压垮{place}三条供电线路，{amount}户停水停电{days}——寒潮还在继续。抢修队在路上被冰凌堵住。养老院自备电源只撑{days}小时。保电顺序、物资调配、舆论回应三头压来。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '保电顺序「民生>医疗>其他」：养老院调发电机先行，集中供水点+送水车到村，抢修力量破冰开路，每日进展定时发布安民' },
        { tier: 'good', mods: {}, text: '先恢复医院养老院，村里发棉被蜡烛应急包' },
        { tier: 'pass', mods: {}, text: '抢修队说了算，复电时间让他们估' },
        { tier: 'poor', mods: {}, text: '天灾没办法，让群众自己克服几天' }
      ]
    },

    /* --- M5 要素与资金配置（桥梁垮塌）--- */
    {
      id: 'crisis.M5.a', affair: 'executive', line: 'crisis', phase: 5, roles: ['M'], size: 2.0, cluster: 'transport',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '大桥垮塌车辆坠河，{place}的应急物资「账上有、库里无」',
      body: '{place}大桥垮塌，两车坠河，救援要用潜水设备与浮吊——应急物资台账写「租赁协议已签」，电话过去租赁公司在邻市，「最快{days}到」。账实不符在这一刻要拿人命补。调配方案要你拍板。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '多线并调：邻市设备紧急征调（绿色通行），同步商请海事潜水力量支援，坠河车辆定位先行，物资台账账实不符问题救援后倒查' },
        { tier: 'good', mods: {}, text: '先调本地的渔船与吊车应急，专业设备在路上' },
        { tier: 'pass', mods: {}, text: '按租赁协议等设备到，现场先警戒' },
        { tier: 'poor', mods: {}, text: '河深水急人早没救了，捞车就行，别浪费力气' }
      ]
    },

    /* --- M6 处置问责（传染病聚集疫情）--- */
    {
      id: 'crisis.M6.b', affair: 'executive', line: 'crisis', phase: 6, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '学校聚集性疫情，疾控的「停课建议」和家长的「停课要求」都在催',
      body: '{place}一学校聚集性传染病疫情，疾控建议「涉疫年级停课{days}」，家长群已经吵翻——停课派与观望派对轰。教育部门担心「一停全停」，疾控坚持「早停小代价」。处置意见要你拍板并承担后果。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '采纳疾控专业建议涉疫年级停课，停课不停学线上开课，每日疫情通报到家长，其他年级加强监测不停摆——专业的事听专业的' },
        { tier: 'good', mods: {}, text: '涉病班级先停，全年级监测三天无新增再定' },
        { tier: 'pass', mods: {}, text: '按上级卫生部门书面意见执行，我们照转' },
        { tier: 'poor', mods: {}, text: '停课影响太大，捂着内部处理，别上报' }
      ]
    },

    /* --- P2 审议部署（跨区域污染应急）--- */
    {
      id: 'crisis.P2.a', affair: 'executive', line: 'crisis', phase: 2, roles: ['P'], size: 2.0, cluster: 'agri_water',
      source: 'incident', urgency: 2, priority: 2, decay: 2,
      flags: {},
      title: '上游超标排放团顺流而下，{place}的取水口{days}后受影响',
      body: '邻市化工园区事故泄漏，污染团{days}后到达{place}取水口——监测数据每{days}更新一次，浓度在涨。上游说「已切断」，可峰值还没到。提前停水是「自乱阵脚」，等污染到了再停是「反应迟缓」。常委会等你定调。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「最坏预案」拍板：启用备用水源提前切换、主水源停取待峰值过境，净水药剂与活性炭足量预置，每{days}发布水质数据，与上游建立数据直通' },
        { tier: 'good', mods: {}, text: '备用水源热备、药品预置，取水口加密监测到临界即切' },
        { tier: 'pass', mods: {}, text: '按监测数据行事，超标了再停水' },
        { tier: 'poor', mods: {}, text: '上游都说切断了，别自己吓自己造成恐慌' }
      ]
    },

    /* --- P3 审议部署（灾后恢复部署）--- */
    {
      id: 'crisis.P3.a', affair: 'executive', line: 'crisis', phase: 3, roles: ['P'], size: 2.0, cluster: 'agri_water',
      source: 'incident', urgency: 2, priority: 1, decay: 2,
      flags: {},
      title: '洪峰过境{amount}个村被淹，恢复重建的「三条路」要在常委会定',
      body: '洪峰过境，{place}{amount}个村被淹，{amount}户房屋过水。恢复重建摆着三条路：按原址原样快修（快但下次还淹）、整体搬迁高标准重建（稳但{days}起、群众故土难离）、原址加固加搬迁试点（折中但两头不讨好）。常委会要定调。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「先安后建」定调：应急安置与过冬保障{days}内到位，重建方案交受灾群众代表听证选择，避险搬迁试点先行、成熟一片推一片，规划避开行洪道' },
        { tier: 'good', mods: {}, text: '原址加固快修先保过冬，搬迁试点报上级立项' },
        { tier: 'pass', mods: {}, text: '按救灾资金盘子能干多少干多少' },
        { tier: 'poor', mods: {}, text: '祖祖辈辈住这里，修修补补又是一年，别折腾搬迁' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
