/* ============================================================================
 * L5-content/lines/commerce.js —— 商务线（3.5.7 第 19 条 / P0308）
 * ----------------------------------------------------------------------------
 * 依据：P0308 内外贸流通与消费促进、利用外资与对外投资服务、经济开发区与
 *       开放平台、口岸协调服务、流通行业安全。
 * 主办典型：促消费活动与专项资金绩效、外资项目落地服务与外商投诉处理、
 *           外贸稳增长与出口企业纾困、电子商务与直播经济规范、
 *           展会展位与补贴分配中的廉政考验。
 *
 * 本线的味道：商务局的权力都长在「钱和名额」上——消费券、展位、奖补、名单。
 *   给谁不给谁，一句「按评分办法」能挡人，一句「领导有交代」就挡不住。
 *   ① 促消费与专项资金（核销、撒胡椒面式的分配）
 *   ② 外资外贸（落地服务、纾困方向）
 *   ③ 展位补贴与流通安全（廉政与安全的双重考验）
 *
 * 8 张：C×3（C1/C4/C7）、D×2（D1/D5）、M×2（M3/M5）、P×1（P2）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'commerce',
    name: '商务',
    tier: '重要',
    depts: ['商务局', '商业局'],
    clusters: ['commerce_soe', 'statistics', 'office_affairs'],
    note: '钱和名额从手上过：消费券核销、展位与补贴分配、外资落地服务、外贸纾困的选择题'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：投诉梳理、情况摸底）--- */
    {
      id: 'commerce.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '直播间卖的本地特产货不对板，投诉转到局里',
      body: '几个消费者投诉某平台直播间卖的本地干货缺斤少两、包装上的产地也对不上，商家登记的地址在{place}。主任让你{days}内把投诉件、商家和平台的关系理清楚。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清直播投诉主体与平台责任后报审：把投诉件按问题类型归并，核商家经营资质和直播账号归属，同时把平台责任单独记一条报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分渠道办理已明投诉：计量和产地违法线索移市场监管，平台交易纠纷同步协调，以分轨反馈换取明确各方责任；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟依规登记并移送有权部门：书面告知受理机关，实体处罚待主管机关核查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把投诉人一律推给平台客服：不核商家地址也不移送违法线索" }
      ]
    },

    /* --- C4 审批执行（科员：核销与拨付前的手上活）--- */
    {
      id: 'commerce.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '消费券核销资料报上来，同一批小票出现两次',
      body: '促消费活动的核销资料堆了半人高，比对时发现同一批小票在两家门店各报了一次，涉及{amount}的核销款。商户说是店员重复上传，让你先把款放了。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清重复核销后提出按实拨款意见：把重复小票逐笔剔出来，要求商户书面说明并在系统里标记，核减后按实拨付，问题报分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开真实核销与重复票据结算：已核合法交易先付，重复部分待补证核减，以分次付款换取真实商户款项及时结清；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回重复核销材料复核：附两门店小票对应清单，核实前暂停争议款拨付；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让商户重做明细洗掉重复核销：不查原交易就接受新单，掩盖重复申报" }
      ]
    },

    /* --- C7 结果回写（科员：报表、指标、数据库）--- */
    {
      id: 'commerce.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社零指标差一截，让把没入库的企业再摸一遍',
      body: '月度社零增速比预期低，上级让把达到限额标准却还没入库的企业再摸一遍。你手上只有税务那边的一份名单，地址电话大多过期，{days}内要报新增入库数。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清企业规模与经营地后提出入库名单：按税务名单逐户核实经营地和销售额，能入库的补齐材料，确实达不到的写清原因；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟选择规模靠前企业先核入库：其余保留待核清单，以分批新增换取有限人力先查最可能达标的企业；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请统计主管部门确认入库依据：附税务名单与资料缺项，未核达标前不计新增数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按期望数字倒凑企业名录：不核真实销售额，虚增限额以上企业" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：项目落地的服务口径）--- */
    {
      id: 'commerce.D1.a', affair: 'service', phase: 1, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '外资项目签约半年没落地，外商把投诉递上来了',
      body: '项目签约时承诺的厂房和用地一直没落实，外商在{place}等了半年，把投诉递到上级。现在要定服务口径：是先把用地手续跑通，还是劝他们把厂子挪到标准厂房。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确定逐项解决合法落地条件的服务方案：把卡点逐项列出，用地、环评、用工分头对接，给外商一份带时间节点的推进表，同时报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排合规标准厂房过渡生产：原用地手续并行办理，以增加过渡成本换取企业先恢复合法生产" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请政府协调承诺与用地条件：列半年办理记录，未批准前不自行承诺新供地日期" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "套用正在协调答复拖延投诉：不列卡点和责任，让外商继续无期限等待" }
      ]
    },

    /* --- D5 监督检查（分管副职：流通行业安全）--- */
    {
      id: 'commerce.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: true, frontline: true },
      title: '节前查大型商超，消防通道被货堆死了',
      body: '到{place}一家大型商超查流通行业安全，消防通道堆满促销货，配电间的巡检记录也有几个月没填。负责人说节前生意正好，塞过来一张卡，让你先通融。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法督促清障和真实巡检并拒收礼卡：现场记录隐患，按权限通知整改和移送安全监管，不补造历史巡检记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开即时清障与设备专项复查：通道当天清空，配电风险停用待核，以增加局部经营限制换取避免整个商超停业" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送消防与用电隐患请有权处置：保存现场记录，整改认定由法定部门办理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收下礼卡改写无重大隐患：掩盖堵塞通道和缺失巡检，放任违法经营" }
      ]
    },

    /* --- M3 拍板（正职：名单上会，人情与条件对撞）--- */
    {
      id: 'commerce.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '展会补贴名单上了会，几家企业的条件明显不够',
      body: '今年展会展位费和补贴要分配，名单里有几家是行业协会递了条子、上面也打过招呼的，可出口额和参展实绩都不够格。会上两派意见，都等你定。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按公开合法标准重审展会补贴名单：核实出口额与参展实绩，说情记录留存但不作评分依据" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按合法类别分档补贴：达全额标准者全额支持，符合较低档条件者依法减档，以较低单家补贴换取覆盖更多合格企业" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回条件不足名单复核：提请评审会议确认资格和评分，未达到条件不通过" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按说情关系安排补贴：条件不够也给名额，侵占合格企业的公平机会" }
      ]
    },

    /* --- M5 定标准（正职：资金的分配规则）--- */
    {
      id: 'commerce.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '促消费资金分到各区，报上来的方案一个比一个虚',
      body: '专项资金{amount}要分配，各区报的方案都是搞几场活动、发多少券，看不出能带动多少消费。有的区把去年的活动换个名字又报一遍，钱一到手就撒胡椒面。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按可核绩效和合法项目方案分配资金：定分配规则：按上年带动消费额、核销率、商户覆盖面打分，要求报可核验的核销方案，绩效差的下年扣减" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按人口与既有服务基数分档安排：对合规方案设核销条件和依法收回条款，以较弱竞争性筛选换取基础服务覆盖较均衡" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请资金会议审定绩效和分配口径：列虚泛方案缺项，条件未定前暂不拨款" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "给关系近的区多分资金：忽略消费效果，把剩余零头分给其他区" }
      ]
    },

    /* --- M3 体系设计（正职：商贸流通体系）--- */
    {
      id: 'commerce.M3.c', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '商超和农批各管各的，该把商贸流通体系建起来了',
      body: '商超、农批、物流各管一段，流通成本降不下来，农产品进城和工业品下乡都卡在中间环节。{subject}要正职定：流通网络怎么布、节点怎么连，不形成体系，流通成本总在环节里耗。',
      slots: { subject: { kind: 'word', words: ['商贸流通体系', '商品流通网络体系', '现代流通体系', '商贸流通基础设施体系', '流通骨干网络'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确定骨干节点与城乡衔接的流通规划：定流通体系框架：骨干节点和城乡网络分级布点，冷链、配送衔接写进规划，按节点推进" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建设骨干配送节点：冷链和普通支线分期完善，以较晚全网覆盖换取先降低主要通道成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审议节点布局与投资条件：附供需和物流堵点，审定前暂不重分机构任务" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂牌名义流通体系：不连物流节点，各环节继续相互推诿" }
      ]
    },

    /* --- M5 体系运转（正职：消费促进与市场运行机制）--- */
    {
      id: 'commerce.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'statistics',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '消费数据各渠道对不上，市场运行机制该运转起来了',
      body: '社零数据、平台数据、重点企业数据各报各的，市场运行的判断总差一截，促消费的措施也缺少依据。{subject}的框架有了，监测、分析、促消费怎么连起来运转，还要正职盯。',
      slots: { subject: { kind: 'word', words: ['市场运行监测机制', '消费促进运行机制', '商贸运行分析体系', '市场运行监测体系', '消费市场运行机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立数据归集研判与促消费联动机制：定运行机制：多渠道数据统一归集分析，运行情况按月研判，促消费措施按研判结果投放" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择重点企业监测先运行：统一样本数据并按月分析，平台全量接入后续办理，以较少当期覆盖换取先形成可用判断" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定数据共享和分析口径：列各渠道差异，未确定前暂不据混合数据调整资金" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用文件冒充市场监测机制：不统一数据，仍凭印象安排促消费投入" }
      ]
    },

    /* --- P2 前置把关（委员会正职：政策方向）--- */
    {
      id: 'commerce.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'commerce_soe',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '外贸企业订单掉了一大截，纾困措施要先定方向',
      body: '几家出口企业订单下滑，有的开始放长假。上级要求尽快出纾困措施，业务科室拿的方案是普遍补贴展位和信保费，可钱只够覆盖一部分企业，得先定原则。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按企业真实缺口确定合规纾困原则：先把企业按订单缺口、用工规模和产品可替代性排队，保能活的、帮能转的，措施写成可核验的条款" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中支持可恢复订单的大缺口企业：其他合格企业列后续批次，以较少本轮覆盖换取有限资金集中保住可恢复产能" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议裁定纾困资格与预算：附两类需求和资金约束，原则未定前暂不安排普遍补贴" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "转发文件敷衍本级纾困：不摸企业需求，让其自行找上级求助" }
      ]
    }

  ], 'commerce');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
