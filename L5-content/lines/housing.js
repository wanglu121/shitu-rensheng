/* ============================================================================
 * L5-content/lines/housing.js —— 住房和城乡建设条线（P0300）
 * ----------------------------------------------------------------------------
 * 依据：P0300（住房保障与房地产市场监管、预售许可与资金监管、城市更新与
 *       市政基础设施、建筑施工与工程质量安全、村镇建设、公积金管理、
 *       城市管理综合执法）；deptprofiles ref=11。
 * 典型事件：保交楼与烂尾项目处置、预售资金监管失职、保障房分配与轮候争议、
 *       城建计划与资金平衡、建筑施工安全事故。
 *
 * 本线的味道：一半是工地，一半是窗口。楼上塔吊停着，楼下群众排着队；
 *   开发商的资金链、总包的钱、群众的房票全缠在一根绳上，绳头在你手里。
 *   城管那摊子又是另一种味道：一条街两样执法，摊主把两份处理都拍了照。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'housing',
    name: '住房和城乡建设',
    tier: '核心',
    depts: ['住房和城乡建设局', '住建局', '城管局'],
    clusters: ['urban', 'supply', 'office_affairs'],
    note: '工地与窗口两头烧：保交楼、预售资金、保障房轮候、城建盘子、施工安全与城管执法，件件都要有人担'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸进度）--- */
    {
      id: 'housing.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一个楼盘停了工，进度表要一天一报',
      body: '上面要{place}那个项目的复工进度，工地上只留着两个看门的，塔吊停着。开发商的报表写着正常施工，你得自己去现场看一眼再报。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按现场人数工程量报复工实绩：到现场拍照点数，把在岗人数、材料进场和形象进度如实写进日报，资金缺口一并报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列现场停工与筹资计划：真实状态照报，开发商资金承诺另列待验证，接受本月复工进度为零；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交停工日报请负责人审定：附照片与资金缺口，待确定协调路径后报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄旧日报伪报施工：只改日期，隐去塔吊停转与无人施工" }
      ]
    },

    /* --- C4 审批执行（科员：窗口与轮候）--- */
    {
      id: 'housing.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '排了几年的号被跳到后面，群众来讨说法',
      body: '他家排在前面，这次分房名单里却没有。查下来是当年一份收入证明填错了档，系统按新口径重排。他拿着旧名单问：改口径怎么不通知。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核轮候口径与原收入档纠错：把轮候规则变更的时间和公示记录调出来核对，属实的按规定恢复排序并书面告知，没公示的补正；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟维持依法有效新规则并补告知：先纠收入录错，再按合法新规则排队，接受不一定回原名次；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交轮候资格排序复核：附旧名单与变更公示，待主管负责人核准合法顺序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借名单已定拒绝纠错：不核系统误档，让当事人继续等下一批" }
      ]
    },

    /* --- C5 要素与资金配置（科员：监管资金）--- */
    {
      id: 'housing.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '开发商申请拨监管资金，工程进度对不上',
      body: '申请材料齐整，可现场形象进度比申报的差了一截，监理签字的日期也比实际提前。开发商说月底要付材料款，不然工地就停，催你尽快签。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际节点核拨监管资金：到现场核形象进度，按节点比例核定拨付额度，监理签字日期不符的要求补正，超拨的一分不放；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批付已核工程节点：合同与监管规则允许部分先拨，未认差额等下一节点，接受开发商回款减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓争议拨款待现场复核：附监理日期与进度差异，待资金监管负责人审定额度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "越权限额先签拨款：明知申报进度虚高仍放钱，后补核验" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：执法口径）--- */
    {
      id: 'housing.D1.a', affair: 'service', phase: 1, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '同一条街，两个中队管出两种结果',
      body: '同样的占道经营，一个中队劝离，一个中队扣了东西。摊主把两边的处理摆到网上问：到底哪样算合规。街道也来问要不要统一口径。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按合法裁量统一占道处置：核首违不罚适用条件与事实，不把首次违法一概免责，公布可核指引" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一常见情形执法指引：复杂案件单独法制审查，接受完整分档标准稍晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两中队差异复核：附同类证据与扣物依据，待法制部门审定合法措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "默许辖区各按习惯执法：不核同案差异，只要求别上网" }
      ]
    },

    /* --- D4 审批执行（分管副职：保交楼复工）--- */
    {
      id: 'housing.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '复工方案报上来，先要一笔钱才肯动',
      body: '项目换了代建单位，方案写得漂亮，前提是先拨一笔启动资金。原开发商还欠着总包的钱，总包说不结清不进场。你手上只有有限的监管额度。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按监管规则分开复工与旧欠款：启动资金和总包欠款分开处理：按节点拨启动款并设共管账户，欠款走司法和清算渠道，方案报市里备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核合法小额启动款保障必要工程：按真实节点与允许用途拨，其他欠款依法核查，接受全面复工延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交代建与监管资金方案会审：附旧债和可拨额度，待有权机关审定共管及付款" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "作无依据承诺结旧款换进场：先答应总包还钱换进场，把兑现责任留以后" }
      ]
    },

    /* --- M3 决策拍板（正职：事故后的停与不停）--- */
    {
      id: 'housing.M3.a', affair: 'service', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地出了坠落事故，全城工地停不停',
      body: '一个项目出了事故，人已经送医。安监主张所有在建工地一律停工整顿，几个重点项目说停一天就是一天的损失，会上都在看你。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按风险分工序停整并核事故：出事项目停工彻查，同类工序同类设备的项目先停该工序整改，其余照常但加密巡查，决定公布并入纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "停事故项目其余依法自查：风险突出者再采取法定停工措施，接受全线现场核查分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事故与同类风险专业审议：如实报告事实，待有权机构定停工范围，不压事故" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒事故等风头：不按规定报告也不及时管控危险工序" }
      ]
    },

    /* --- M6 监督问责（正职：资金挪用追责）--- */
    {
      id: 'housing.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: true, corrupt: true, frontline: false },
      title: '监管账户的钱不见了，追责追到哪一层',
      body: '项目停工后查账，监管资金早被开发商挪去填别的窟窿，银行说按指令拨付，监管科室说按银行回单放行。责任像皮球，谁都不接。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核三方指令流水并依法追责：把拨付指令、银行回单和监管台账三方对齐，按审核职责划分责任，涉嫌违法的移送，同时补上封闭管理的漏洞" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开追款与监管责任调查：先查开发商资金去向，银行和科室责任依证据另核，接受调查分线" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监管资金异常正式审查：封存拨款指令与回单，待有权机关认定责任" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "让科室经办独背责任：不查银行与审批指令，把责任压在一个下属身上" }
      ]
    },

    /* --- M3 体系设计（正职：住房保障体系）--- */
    {
      id: 'housing.M3.d', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'people', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '保障房的缺口年年说，该把住房保障体系建起来了',
      body: '新就业的、外来务工的、住房困难的家庭，需求各不一样，保障房供应却只有一种口径。{subject}要正职定：哪类人进保障、房源怎么筹、分配怎么管，不形成体系，缺口只会年年说年年缺。',
      slots: { subject: { kind: 'word', words: ['住房保障体系', '保障性住房供应机制', '住房保障分配体系', '保障性租赁住房机制', '住房救助保障体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立依法分层住房保障机制：定分层保障框架：按困难程度分类配房，房源筹集与分配规则公开，准入退出一套标准" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "明确准入与合法房源筹集：分配退出规则分期细化，接受体系暂未全闭环" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交分层保障标准会审：附需求与可用房源，待有权机关审定后发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建空体系照旧分房：不改准入与分配，继续保既有关系对象" }
      ]
    },

    /* --- M5 体系运转（正职：城市建设管理机制）--- */
    {
      id: 'housing.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'supply',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '城建项目建一个乱一个，管理机制该运转起来了',
      body: '项目批了、建了，竣工后的管理却没人接：管网、路灯、绿化各管一段，出了问题找不到责任主体。{subject}定了框架，但从建设到移交到管护怎么连起来，机制还没转起来，正职要盯。',
      slots: { subject: { kind: 'word', words: ['城市建设管理机制', '建管交接机制', '市政设施管护体系', '城市更新运行机制', '建设项目全周期管理机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确建设移交管护全程责任：定全周期管理机制：建设、移交、管护责任一路写清，竣工即交接，管护单位按清单接" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "落实竣工移交管护清单：在建环节制度后续完善，接受完整全周期机制分期形成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交管护权责方案集体审议：附无人接手项目与预算，待审定后移交" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发文件却放任不交接：建成项目继续无人管，虚报建管衔接" }
      ]
    },

    /* --- P2 前置把关（委员会正职：城建盘子）--- */
    {
      id: 'housing.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 2.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年的城建盘子，几个大项目谁也不让',
      body: '报上来的项目单子比钱多出一大截。有的说路不修群众天天骂，有的说公园不建考核要扣分。分管把单子送来，请你在上会前先划个方向。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按安全民生续建测可兑现盘子：按保安全、保民生、保续建排三档，资金缺口和融资渠道逐项写明，超盘子的单列备选，形成上会意见" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保续建与急需缩新项目：在合法财力内留适度机动，接受新开工数量减少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交项目投资排序会审：附资金与实施条件，待有权会议定名单" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按喊声安排城建项目：不核钱和民生轻重，先满足施压单位" }
      ]
    }

  ], 'housing');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
