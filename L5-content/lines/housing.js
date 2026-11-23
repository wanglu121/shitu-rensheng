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
        { tier: 'great', mods: {}, text: '到现场拍照点数，把在岗人数、材料进场和形象进度如实写进日报，资金缺口一并报上去' },
        { tier: 'good', mods: {}, text: '按现场情况报，同时催开发商补一份资金到位的说明' },
        { tier: 'pass', mods: {}, text: '照开发商报的表填一遍交上去' },
        { tier: 'poor', mods: {}, text: '把上个月的日报改个日期报，反正没人去看' }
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
        { tier: 'great', mods: {}, text: '把轮候规则变更的时间和公示记录调出来核对，属实的按规定恢复排序并书面告知，没公示的补正' },
        { tier: 'good', mods: {}, text: '先按原排序把他放回队列，向本人说明原因，口径变更的公示补上' },
        { tier: 'pass', mods: {}, text: '解释这是系统按新口径算的，让他重新提交材料排队' },
        { tier: 'poor', mods: {}, text: '说名单已经公示定了，让他等下一批' }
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
        { tier: 'great', mods: {}, text: '到现场核形象进度，按节点比例核定拨付额度，监理签字日期不符的要求补正，超拨的一分不放' },
        { tier: 'good', mods: {}, text: '按实际进度先拨一部分，差额写明理由，留到下个节点核' },
        { tier: 'pass', mods: {}, text: '材料齐就按申报额度拨，附一句以现场核实为准' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先自己签了拨出去，工地停了是大事，后面再补手续' }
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
        { tier: 'great', mods: {}, text: '把近年的同类案件调出来比对，按情节定首违不罚、再违整改、屡违处罚的分档口径，出文并组织培训' },
        { tier: 'good', mods: {}, text: '先出一份执法指引，把常见情形和处置方式列清，各中队照此执行' },
        { tier: 'pass', mods: {}, text: '开个会强调一下，让两个中队自己沟通' },
        { tier: 'poor', mods: {}, text: '让各中队按辖区习惯办，别闹到网上就行' }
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
        { tier: 'great', mods: {}, text: '启动资金和总包欠款分开处理：按节点拨启动款并设共管账户，欠款走司法和清算渠道，方案报市里备案' },
        { tier: 'good', mods: {}, text: '先拨一笔小额启动款，只准用于复工必需支出，由代建单位按月报账' },
        { tier: 'pass', mods: {}, text: '把方案报上去，让上级定资金的事' },
        { tier: 'poor', mods: {}, text: '先答应总包结一部分欠款，把场面撑起来再说' }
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
        { tier: 'great', mods: {}, text: '出事项目停工彻查，同类工序同类设备的项目先停该工序整改，其余照常但加密巡查，决定公布并入纪要' },
        { tier: 'good', mods: {}, text: '出事项目停工，其余项目限期自查报结果，问题突出的再停' },
        { tier: 'pass', mods: {}, text: '先让出事的项目停，其余口头提醒注意' },
        { tier: 'poor', mods: {}, text: '先压着不对外说，等调查清楚了再定停不停' }
      ]
    },

    /* --- M6 监督问责（正职：资金挪用追责）--- */
    {
      id: 'housing.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '监管账户的钱不见了，追责追到哪一层',
      body: '项目停工后查账，监管资金早被开发商挪去填别的窟窿，银行说按指令拨付，监管科室说按银行回单放行。责任像皮球，谁都不接。 住户那边催着{days}内给答复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把拨付指令、银行回单和监管台账三方对齐，按审核职责划分责任，涉嫌违法的移送，同时补上封闭管理的漏洞' },
        { tier: 'good', mods: {}, text: '先追开发商的挪用责任，监管环节按履职不到位处理，整改措施一并报' },
        { tier: 'pass', mods: {}, text: '先写一份情况说明报上去，责任等上级定' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '让监管科室出个人担一下，别把银行和上面牵出来' }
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
        { tier: 'great', mods: {}, text: '定分层保障框架：按困难程度分类配房，房源筹集与分配规则公开，准入退出一套标准' },
        { tier: 'good', mods: {}, text: '先定准入标准和房源筹集办法，分配机制分步完善' },
        { tier: 'pass', mods: {}, text: '把保障任务分到各科室，让他们按惯例推' },
        { tier: 'poor', mods: {}, text: '建个名义体系，房源和分配还是老一套' }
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
        { tier: 'great', mods: {}, text: '定全周期管理机制：建设、移交、管护责任一路写清，竣工即交接，管护单位按清单接' },
        { tier: 'good', mods: {}, text: '先把移交和管护环节的机制建起来，建设过程管理分步完善' },
        { tier: 'pass', mods: {}, text: '把框架发到各科室，让他们自行衔接' },
        { tier: 'poor', mods: {}, text: '机制只写在文件里，建管脱节照旧' }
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
        { tier: 'great', mods: {}, text: '按保安全、保民生、保续建排三档，资金缺口和融资渠道逐项写明，超盘子的单列备选，形成上会意见' },
        { tier: 'good', mods: {}, text: '先保续建和民生急需，新开工项目按轻重取舍，留出机动额度' },
        { tier: 'pass', mods: {}, text: '把单子原样上会，让委员们议' },
        { tier: 'poor', mods: {}, text: '谁喊得响先排谁，先把会开过去' }
      ]
    }

  ], 'housing');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
