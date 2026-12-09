/* ============================================================================
 * L5-content/lines/agri.js —— 农业农村线（3.5.7 第 20 条 / P0309）
 * ----------------------------------------------------------------------------
 * 依据：P0309 粮食安全责任制地方执行与粮油生产、高标准农田建设管理、乡村产业
 *       与帮扶项目资产、农村宅基地改革管理、农村人居环境整治、动植物防疫与
 *       农业防灾减灾。
 * 主办典型：「三夏」「三秋」抢收抢种与灾害应对、高标准农田建设质量核查、
 *           宅基地规范管理违纠与农民权益化解、重大动物疫情应急处置、
 *           帮扶项目资产闲置与收益分配。
 *
 * 本线的味道：农时等不了人，地界说不清理还乱。麦子熟了要抢、猪死了要封、
 *   院墙多砌半米就是两家几十年的仇。
 *   ① 农时与灾害（抢收、救灾资金的分配口径）
 *   ② 地与人（宅基地现场、边界纠纷、信访）
 *   ③ 项目与资产（高标准农田的工程量、帮扶资产的闲置）
 *
 * 8 张：C×3（C1/C4/C5）、D×2（D1/D6）、M×2（M5/M6）、E×1（E7）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'agri',
    name: '农业农村',
    tier: '重要',
    depts: ['农业农村局', '农业局'],
    clusters: ['agri_water', 'supply', 'office_affairs'],
    note: '农时、地界与项目资产：抢收抢种的应急、宅基地的界址与信访、高标准农田与帮扶资产的糊涂账'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'agri.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '麦收前连阴雨，让连夜统计待收面积和烘干点',
      body: '气象预报说后面几天还有雨，麦子已经熟透。主任让你{days}内把各乡镇待收面积、能调的收割机、烘干点日处理能力摸一遍，一个村一个村打电话。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清待收需求提出抢收调度方案：按乡镇建一张表，待收面积、机具缺口、烘干能力分列，标出最急的几个村，连夜报指挥组；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调度低洼与已熟片区：先核最易受雨损区域的机具和烘干缺口，其余乡镇续报，以分阶段摸排换取最急地块先得到支援；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报乡镇汇数及缺项请示调度：列未核需求和预报风险，待指挥组明确优先序后再安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报总体面积遮掩机具缺口：不核村级需求，声称雨后再处理以回避抢收责任" }
      ]
    },

    /* --- C4 审批执行（科员：现场、界址、办结）--- */
    {
      id: 'agri.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一户把院墙砌到了巷子中间，邻居告到村里',
      body: '村里来电话，说一户翻建院墙占了半条巷道，隔壁老人推车都过不去。这户说地是老辈分的，村里让局里来人看。你带着卷尺和{days}前的老照片过去。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实界址并提出依法退让占道方案：现场量尺寸、调宅基地档案和村界图，占道的部分下整改通知，把两家界址说清并签字确认；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟恢复巷道通行再依法确认界址：协商临时退让，档案争议另行核查，以增加后续核界工作换取老人先能通行；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转交有权单位核定界址争议：登记测量和老照片，待宅基地档案复核后提出处理意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去占道人的堵巷事实：只劝邻居忍让，不登记占用和通行受阻线索" }
      ]
    },

    /* --- C5 要素与资金配置（科员：工程量与拨付）--- */
    {
      id: 'agri.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '高标准农田的工程量报上来，比图纸多出一截',
      body: '施工方报的工程量比图纸多出不少，渠道长度、土方量都对不上，监理已经签了字。付款单到你手上，{days}内要走完流程，施工方天天来催。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清工程量后提出核减支付意见：调图纸、监理日志和现场照片逐项核，差量部分要求重新测量，核减后再签；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开合同内与争议工程量支付：已核实合格部分先付，图纸外增量复测后再议，以分次结算换取施工方合法款项及时到账；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回工程量确认单复核：附图纸差异和监理签证，待现场复测明确后再签报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "迁就施工方虚增工程款：按未经核实的申报量签报付款，把核查推给以后审计" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：疫情处置口径）--- */
    {
      id: 'agri.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '养殖户报猪死了一片，先要定处置口径',
      body: '一个{place}的养殖户打电话，说猪接连死了多头，兽医站初检不像普通病。现在要定：是先封锁采样送检，还是等结果再动；扑杀补助怎么算，周边几户要不要一起封。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按疑似重大动物疫情启动合法处置：立即按疑似重大动物疫情处置：封锁、采样送检、限制调运，同步报指挥机构和上级，补助标准一次讲清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "控制疫场并对周边分级观察：依法限制本场调运、采样送检，周边按接触风险扩控，以较小初期封控范围换取减少无关养殖损失" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "启动疫情报告并请指挥机构定范围：即时报送初检和死亡情况，权限内防疫照预案办，扩大封锁与补偿待有权决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指使养殖户私下处理死猪隐瞒疫情：不报告也不限制流通，回避法定防疫责任" }
      ]
    },

    /* --- D6 处置问责（分管副职：信访与旧账）--- */
    {
      id: 'agri.D6.a', affair: 'service', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '宅基地纠纷闹到信访，说当年审批有人打了招呼',
      body: '一起宅基地纠纷从村里闹到信访，反映人指名说当年审批时有人打招呼、面积批超了。事情过去几年，经办换了两茬，档案里只有一张审批表，{days}内要报核查结果。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "查实审批与面积依据后依法纠正：调原始审批档案和村评议记录，找当年经办和村干部谈，事实清楚的按程序纠正，不清楚的如实说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开界址纠错与说情责任调查：已核实超批部分依法先纠正，历史干预线索另案取证，以较晚全案定责换取纠纷先得到处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调取缺失审批档案：如实说明证据不足，待有权部门确认程序和面积后形成结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖延核查并让村里逼当事人息访：不查说情和超批线索，用撤诉掩盖审批问题" }
      ]
    },

    /* --- M5 定标准（正职：资金的分配口径）--- */
    {
      id: 'agri.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '救灾资金要分下去，各乡镇报的受灾面积口径不一',
      body: '一批{amount}的农业救灾资金要分到乡镇，报上来的受灾面积有的按确权面积算，有的按播种面积算，还有的把绝收和减产都算成受灾。钱就这么多，谁多谁少都要吵。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实际灾损统一分档分配救灾资金：统一定口径：按实际受灾面积和减产程度分档，绝收与减产系数分开，要求附地块清单，分配结果公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分拨核实的基本救助再核争议灾损：按合法标准向无争议地块分批发放，差异乡镇另查，以较晚全额分配换取急需农户先得救助" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓争议额度并提请统一灾损口径：附三类报数及地块清单，标准审定后再定分配方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按游说强弱徇情分救灾款：谁来得勤说得惨就多给，忽略实际面积和损失" }
      ]
    },

    /* --- M6 监督问责（正职：人与岗）--- */
    {
      id: 'agri.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农技站几个人常年借调在外，站里的活没人干',
      body: '农技站编制几个人，两个被上级借调走了一年多，一个在驻村，站里只剩一个人守着，测报和培训都停了。年底考核要扣分，站长来找你要人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法清理借调并恢复站所服务人力：把借调人员逐个核在岗情况，该回的限期回岗，确实需要的办正式借调手续并明确期限，缺人的站所内部调剂" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂保必要借调并用内部支援补站：确定正式期限和替岗安排，以减少其他科室人力换取上级任务与农技服务同时维持" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报借调长期占岗问题请示：附在岗清单和停办服务，待组织人事明确回岗与调剂程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭关系保留无期限借调：让农技站自行扛任务，掩盖站所服务停摆责任" }
      ]
    },

    /* --- M3 体系设计（正职：农业产业与服务体系）--- */
    {
      id: 'agri.M3.e', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农户想要的和能落地的差一截，该把服务体系建起来了',
      body: '农户要技术、要市场、要保险，各站所各管一段，农技、农机、畜牧的活都压在几个人身上。{subject}要正职定：服务怎么连、队伍怎么配，不形成体系，好政策到田头就剩一半。',
      slots: { subject: { kind: 'word', words: ['农业社会化服务体系', '农技推广服务体系', '农业产业服务体系', '为农服务综合体系', '农业经营服务体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹产业片区的农技与市场服务体系：定服务体系框架：农技、农机、畜牧、市场信息一体调度，服务队伍按产业片区配置，到田到户有台账" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择主要产业片区先建联合服务：先连农技推广和市场信息，其他服务保留原渠道，以较晚全域覆盖换取队伍和投入集中见效" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审议服务体系与人员配置：附站所分工和农户需求，未经审定暂不调整机构任务" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "设空名义体系冒充服务整合：只挂牌不配队伍，仍任各站所分头推诿" }
      ]
    },

    /* --- M5 体系运转（正职：农产品质量安全监管体系）--- */
    {
      id: 'agri.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'supply',
      source: 'people', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '从田头到餐桌的监管断档，体系该运转起来了',
      body: '产地准出、市场准入各管一段，抽检数据各环节各报各的，出了问题追溯不到源头。{subject}的框架有了，产地、检测、追溯怎么连起来运转，还要正职盯机制。',
      slots: { subject: { kind: 'word', words: ['农产品质量安全监管体系', '农产品追溯体系', '产地准出监管机制', '农产品抽检监测体系', '农产品质量安全监测网络'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "打通产地检测与追溯监管机制：定全流程监管机制：产地准出、检测、追溯一链打通，抽检数据统一汇总，问题产品按溯源处置" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "打通重点品类追溯：先统一抽检与准出口径，其他品类逐步接入，以较晚全品类覆盖换取高风险链条先可追查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联合审定监管衔接方案：列各环节数据缺口和权限依据，接口规则确定后再实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用发文件冒充监管体系运行：不接通抽检与追溯，继续放任环节各管一段" }
      ]
    },

    /* --- E7 结果回写（常务副职：资产清查与收益）--- */
    {
      id: 'agri.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'key', urgency: 0, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '帮扶项目资产清查完了，大棚和冷库闲在那儿',
      body: '早年投的帮扶项目，几个村的冷库一直闲置、大棚塌了一半，账上{amount}的资产还在计提收益。今年清查要报收益分配，村里说没收益可分，表却要求填出个数。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实际状态调整资产账并提出盘活方案：把闲置资产逐项登记，定盘活方案（出租、改用途、报废）并明确收益分配办法，账按实际调整" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "出租可用设施再处理损坏资产：依法落实租赁收益和分配，报废部分另审，以分期盘活换取有效资产先产生真实收入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报闲置与损坏清单申请处置：如实填无收益，待集体与主管部门审定出租、改用或报废方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "从台账隐去闲置资产：删掉冷库和破损大棚记录，掩盖投入未见收益" }
      ]
    }

  ], 'agri');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
