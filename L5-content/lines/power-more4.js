/* ============================================================================
 * L5-content/lines/power-more4.js —— 能源/电网线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'power'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：电表转一圈是钱，线路过一处是人命；保供与安全的账，从来不是一本。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：充电桩补贴台账）--- */
    {
      id: 'power.C1.e', affair: 'clerical', line: 'power', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '充电桩建设补贴台账，{amount}个桩「建成未通电」',
      body: '新能源汽车充电桩补贴台账核到{dept}辖区：申报建成的桩里{amount}个从未通电——桩立在那当「景观」。补贴已按「建成」拨付，验收口径写的「设备到位」。{days}内要报复审意见。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '复审口径改为「通电可用」，未通电的追回补贴并纳入申报黑名单，复审意见如实上报' },
        { tier: 'good', mods: {}, text: '限期通电整改，到期未通电的按比例追回本次补贴' },
        { tier: 'pass', mods: {}, text: '按原验收口径维持，备注「后续推动通电」' },
        { tier: 'poor', mods: {}, text: '桩立着就有形象，补贴的事别追，没人查这个' }
      ]
    },

    /* --- C4 审批执行（own：电力设施保护区隐患验收）--- */
    {
      id: 'power.C4.e', affair: 'executive', line: 'power', phase: 4, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '线路走廊树障清理验收，{place}的清障照片是三棵树三个角度',
      body: '电力设施保护区内树障隐患整治报验，{place}段的清理照片数量对、内容对不上——同一棵树从不同角度拍了三次。台账写「已全部清理」，供电所催着销号，雨季一来线路对树放电就是跳闸事故。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '带无人机全线复飞比对，未清段位如实标注并责令限期清，销号以复飞影像为准' },
        { tier: 'good', mods: {}, text: '抽三处杆段现场核实，发现不实的全线重报' },
        { tier: 'pass', mods: {}, text: '照片台账齐全就算完成，销号按程序走' },
        { tier: 'poor', mods: {}, text: '树没碰到线就不算隐患，照片补齐了就行' }
      ]
    },

    /* --- C5 要素与资金配置（own：分布式光伏并网备案）--- */
    {
      id: 'power.C5.b', affair: 'executive', line: 'power', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '分布式光伏并网备案排队，配变容量「红色预警」还在收件',
      body: '{place}台区配变容量已到红色预警，供电所停收并网申请，可代办中介还在收农户的钱签合同——农户交了{amount}装光伏，并网遥遥无期。备案窗口的口径要你定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '红色台区停收并公告，联合市监查处中介虚假宣传，已交款的督促退还，扩容改造计划限期出' },
        { tier: 'good', mods: {}, text: '停收公告贴到村，代办合同风险提示一并发布，扩容列入技改' },
        { tier: 'pass', mods: {}, text: '备案照收排队等容量，能不能并网是供电所的事' },
        { tier: 'poor', mods: {}, text: '收了备案农户就安心，并网的事慢慢等' }
      ]
    },

    /* --- C7 归档检查（own：节能监察名单）--- */
    {
      id: 'power.C7.e', affair: 'executive', line: 'power', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '节能监察年度名单，连续三年都是「那几家人」',
      body: '重点用能单位节能监察名单拟稿，连续三年抽的都是同五家——经办图熟门熟路。{dept}新上的两家高耗能项目一次没查过。名单{days}内要报，要不要「动一动」，稿子推给你。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '改为「轮换+随机」双轨：老五家抽查两轮，新项目必查一次，名单附近三年监察史让安排有据可查' },
        { tier: 'good', mods: {}, text: '老五家留三家，新上两家全部纳入，名单注明轮换原则' },
        { tier: 'pass', mods: {}, text: '照旧上报，熟的单位好进好出效率高' },
        { tier: 'poor', mods: {}, text: '新来的那两家有背景，名单别往人家身上排' }
      ]
    },

    /* --- D1 方案与部署（own：电网规划与国土衔接）--- */
    {
      id: 'power.D1.a', affair: 'executive', line: 'power', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '变电站选址进了规划，图斑却压着基本农田',
      body: '电网规划新布的{amount}千伏变电站站址，与国土空间规划一张图比对：压了基本农田{amount}亩。供电公司催开工，自然资源说选址不合规免谈。衔接方案要你牵头定，{days}后两家要联席会。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '联席会前先做双方案备选：避让农田的备选站址比选报告与原址调整论证并列，会上按「保护优先、技术可行」拍板' },
        { tier: 'good', mods: {}, text: '直接改推荐避让站址，原址取消，供电公司的工作做在会前' },
        { tier: 'pass', mods: {}, text: '让供电公司自己去找自然资源调规划，我们只传话' },
        { tier: 'poor', mods: {}, text: '先占先建，农田的事手续后补，保供要紧' }
      ]
    },

    /* --- D6 处置问责（own：电力事故调查批复）--- */
    {
      id: 'power.D6.a', affair: 'service', line: 'power', phase: 6, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '触电事故调查报告要批复，死者家属在拉「电网吃人」的横幅',
      body: '{place}一村民在变压器旁私自接电触电身亡，调查报告认定其擅自接线负主责、供电公司警示标识缺失负次责。家属不认，{person}带着人在局门口拉横幅，要求「供电公司全赔」。批复意见要你签，签了就要执行。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按调查报告批复：责任划分如实认定，同步启动人道主义救助渠道并书面告知家属救济途径，横幅事件依法处置不迁就' },
        { tier: 'good', mods: {}, text: '批复暂缓一周，先由属地组织调解达成民事和解再批复' },
        { tier: 'pass', mods: {}, text: '报告先归档不批复，等家属情绪过去了再说' },
        { tier: 'poor', mods: {}, text: '让供电公司认全责赔钱了事，别让事态扩大' }
      ]
    },

    /* --- P6 处置问责（own：供电可靠性考核）--- */
    {
      id: 'power.P6.a', affair: 'supervisory', line: 'power', phase: 6, roles: ['P'], size: 1.5, cluster: 'supply',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '供电可靠性考核末位，{place}的「计划停电」停成了常态',
      body: '季度供电可靠性考核，{place}排名末位：户均停电{amount}小时，其中大半走的是「计划停电」名义。抽查发现几份停电计划的工作内容写的是同一条线——把故障停电拆成计划报，绕开考核。处理意见要你定调。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '认定数据造假：计划与故障停电分类重新核定，相关责任人按考核办法处理，技改资金优先投向该片区真问题' },
        { tier: 'good', mods: {}, text: '通报批评并责令重报分类数据，下季度重点复核该片区' },
        { tier: 'pass', mods: {}, text: '可靠性受多种因素影响，末位通报一下即可' },
        { tier: 'poor', mods: {}, text: '基层也难，把数字改回好看一点，考核面子上过得去' }
      ]
    },

    /* --- D4 审批执行（people：增容审批拖期）--- */
    {
      id: 'power.D4.a', affair: 'service', line: 'power', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '小作坊增容申请{days}没批下来，业主说「再拖就关门」',
      body: '{person}的小型加工厂申请三相电增容，材料交上来{days}了没动静——卡在「台区容量不足，需等改造」。业主说订单等不起，隔壁县的作坊一周就通了电。窗口把申请单转到你桌上问怎么答复。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '一次性告知卡点与预计时限，可先行核发临时用电过渡方案，扩容计划挂节点督办并书面回复业主' },
        { tier: 'good', mods: {}, text: '协调从邻近台区临时调容，正式增容列入下批改造' },
        { tier: 'pass', mods: {}, text: '答复「容量不足，等改造」，让他理解供电的难处' },
        { tier: 'poor', mods: {}, text: '小作坊用电审批从严，材料退回去让他重新报' }
      ]
    },

    /* --- D2 方案与部署（people：转供电加价投诉）--- */
    {
      id: 'power.D2.b', affair: 'supervisory', line: 'power', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '商业综合体转供电加价，商户电费是目录价的{amount}倍',
      body: '{place}综合体十几家商户联名投诉：转供电主体按每度{amount}元收电费，比目录价高出近一倍，还按「公摊」另收。转供电主体说「设备损耗加维护，不赚反亏」。清退还是核定加价幅度，方案要你出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按目录价+合理损耗核定上限并责令多收部分限期清退，清退清单报备，拒不执行的移交市场监管处罚' },
        { tier: 'good', mods: {}, text: '约谈转供电主体限期整改电价，清退方案审核后执行' },
        { tier: 'pass', mods: {}, text: '转供电是市场行为，答复商户走价格举报渠道' },
        { tier: 'poor', mods: {}, text: '综合体是本地招牌，电价的事睁只眼闭只眼' }
      ]
    },

    /* --- M3 跨部门协调（people：飞线充电整治）--- */
    {
      id: 'power.M3.b', affair: 'service', line: 'power', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '老小区「飞线充电」塞满楼道，装桩又没人出钱',
      body: '{place}老小区电动自行车飞线充电成灾，消防半月内两次上门都治不了本——根子是小区没有充电桩。物业说没钱装，居民怕装了收费贵不用，消防说要出事就是人命。三家都盼你牵头定个方案。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '「建管并举」拍板：公共收益出大头建集中充电棚，电价按民生标准公示，飞线充电联合消防即查即剪，两周内出时间表' },
        { tier: 'good', mods: {}, text: '先试点一栋楼集中充电，居民认可后铺开，飞线同步整治' },
        { tier: 'pass', mods: {}, text: '发文要求物业加强巡查，充电桩的事报计划等资金' },
        { tier: 'poor', mods: {}, text: '飞线是老习惯，没出事之前大家都不当回事' }
      ]
    },

    /* --- P3 审议部署（people：阶梯电价与电表争议）--- */
    {
      id: 'power.P3.a', affair: 'deliberative', line: 'power', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '电费单「跳档」争议上会，{person}家一个月电费翻了番',
      body: '{person}投诉电表「跑得快」，一查是年度用电量跨入二档、电价上跳——可他家常年一人独居，用量不可能翻番。更换电表检测是走国家授权机构，周期{days}，费用先垫。这类争议一年十几起，要不要定个统一处理口径上会?',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「先换检后争议」口径：用户申请即安排检定、垫付减免、检定期间电费按争议金额暂挂，口径会议通过后公示' },
        { tier: 'good', mods: {}, text: '个案先给{person}换表送检，结论出来多退少补，口径下季度再议' },
        { tier: 'pass', mods: {}, text: '电表是国家检定合格产品，答复用户「设备没问题」' },
        { tier: 'poor', mods: {}, text: '嫌贵就少用电，电价是定死的，闹也没用' }
      ]
    },

    /* --- M5 要素与资金配置（cross：光伏用地认定）--- */
    {
      id: 'power.M5.a', affair: 'executive', line: 'power', phase: 5, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '农光互补项目「农」不见了，{amount}亩光伏板下寸草不生',
      body: '{place}农光互补项目占用一般耕地{amount}亩，批复前提是「板上发电、板下种植」。卫星图显示光伏板间距密得拖拉机进不去，「农」的部分一年没种过。自然资源按耕地「非农化」要处置，能源口拿着备案协议说「项目合规」。牵头定性的活落到你头上。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「以农为本」重新验收：限期恢复种植条件并附种植方案，复验不合格的按违法占耕处置，能源备案不作挡箭牌' },
        { tier: 'good', mods: {}, text: '责令调大板间距恢复种植带，过渡期按亩补种责任金' },
        { tier: 'pass', mods: {}, text: '两家文件都有效力，写个会签意见把责任摊平' },
        { tier: 'poor', mods: {}, text: '发电是新能源大局，种的那点庄稼补贴企业就够了' }
      ]
    },

    /* --- E2 方案与部署（cross：树障清理权属边界）--- */
    {
      id: 'power.E2.a', affair: 'executive', line: 'power', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '输电通道树障清理，林业说「防护林不能砍」供电说「隐患必须清」',
      body: '{place}一条主供电线路走廊穿过生态防护林带，树线距离逼近安全值。供电公司要清障，林业部门拿着林种认定说要报批、一报就是{days}。雨季前不清就是大面积停电，两家文件都成立。联动方案要你出。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '与林业联发「安全窗口期」机制：隐患清单一次报批、许可与施工并联办理，清障只修剪不砍伐，台账双方共认' },
        { tier: 'good', mods: {}, text: '紧急隐患段先修剪应急，正式砍伐许可同步走程序' },
        { tier: 'pass', mods: {}, text: '把林种认定文件转给供电公司，让他们按程序报批' },
        { tier: 'poor', mods: {}, text: '停电是大事，先砍了再补手续，责任供电公司担' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：能源保供督导）--- */
    {
      id: 'power.E5.b', affair: 'executive', line: 'power', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级能源保供督导组到了，{place}的「顶峰能力」对不上台账',
      body: '保供督导组直奔{place}调峰电源点，台账写「具备顶峰{amount}万千瓦」，现场试机两台机组故障停机、一台长期检修。督导组要看检修记录与台账的对应关系——记录一调出来，检修计划滞后半年。{days}内要提交书面说明。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实说明检修滞后原因，三台机组限期消缺排期，顶峰能力按实测重新核定报备，保供预案按实际能力重写' },
        { tier: 'good', mods: {}, text: '两台抢修限期恢复，书面说明附整改时间表，先过督导再说' },
        { tier: 'pass', mods: {}, text: '把检修单位的说明转给督导组，口径以运维解释为准' },
        { tier: 'poor', mods: {}, text: '督导也就看三天，把台账改成实际数，应付过去' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
