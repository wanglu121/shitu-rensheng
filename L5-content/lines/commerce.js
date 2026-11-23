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
        { tier: 'great', mods: {}, text: '把投诉件按问题类型归并，核商家经营资质和直播账号归属，同时把平台责任单独记一条报上去' },
        { tier: 'good', mods: {}, text: '先按投诉件列清单，逐家打电话核实，形成一份情况说明' },
        { tier: 'pass', mods: {}, text: '把投诉件转给市场监管那边，回一个「已转办」' },
        { tier: 'poor', mods: {}, text: '让投诉人自己去找平台客服，说这不归我们管' }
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
        { tier: 'great', mods: {}, text: '把重复小票逐笔剔出来，要求商户书面说明并在系统里标记，核减后按实拨付，问题报分管' },
        { tier: 'good', mods: {}, text: '先扣下重复部分，其余照付，让商户补一份说明' },
        { tier: 'pass', mods: {}, text: '按商户报的数先付，重复的下批再核' },
        { tier: 'poor', mods: {}, text: '让对方重新做一套干净的明细再报' }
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
        { tier: 'great', mods: {}, text: '按税务名单逐户核实经营地和销售额，能入库的补齐材料，确实达不到的写清原因' },
        { tier: 'good', mods: {}, text: '挑规模靠前的几十户先核，其余列个待核清单' },
        { tier: 'pass', mods: {}, text: '把名单原样报上去，注明「待进一步核实」' },
        { tier: 'poor', mods: {}, text: '按上级期望的数倒推，先把企业名录凑够' }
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
        { tier: 'great', mods: {}, text: '把卡点逐项列出，用地、环评、用工分头对接，给外商一份带时间节点的推进表，同时报上级' },
        { tier: 'good', mods: {}, text: '先安排进标准厂房过渡生产，用地手续并行办' },
        { tier: 'pass', mods: {}, text: '约外商谈一次，说明困难，让他们再等等' },
        { tier: 'poor', mods: {}, text: '先把投诉答复写成「正在协调推进」，把时间拖过去' }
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
        { tier: 'great', mods: {}, text: '当场责令清空通道、补齐巡检记录，按程序下达整改通知并约定复查，卡当场退回' },
        { tier: 'good', mods: {}, text: '责令限期整改，通道当天清空，复查不过再处罚' },
        { tier: 'pass', mods: {}, text: '口头提醒，让他们自己收拾，检查记录写「基本符合」' },
        { tier: 'poor', mods: {}, text: '把卡收下，检查记录改成「未发现重大隐患」' }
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
        { tier: 'great', mods: {}, text: '按出口额、参展历史、产品类别定评分办法，名单重排并公示，条子一律不入档也不作依据' },
        { tier: 'good', mods: {}, text: '按评分办法重排，条件不足的降为部分补贴，公示后执行' },
        { tier: 'pass', mods: {}, text: '按名单通过，让业务科室在评审表上补几个理由' },
        { tier: 'poor', mods: {}, text: '谁打招呼硬给谁，反正钱是上级的' }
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
        { tier: 'great', mods: {}, text: '定分配规则：按上年带动消费额、核销率、商户覆盖面打分，要求报可核验的核销方案，绩效差的下年扣减' },
        { tier: 'good', mods: {}, text: '先按人口和上年基数分，附绩效承诺，年底核销率不达标收回' },
        { tier: 'pass', mods: {}, text: '按各区报的方案平均分，谁也别少' },
        { tier: 'poor', mods: {}, text: '给关系近的几个区多切一块，剩下的零头分下去' }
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
        { tier: 'great', mods: {}, text: '定流通体系框架：骨干节点和城乡网络分级布点，冷链、配送衔接写进规划，按节点推进' },
        { tier: 'good', mods: {}, text: '先建骨干节点和城乡配送衔接，冷链等配套分步完善' },
        { tier: 'pass', mods: {}, text: '把任务分到各科室，让他们按惯例推' },
        { tier: 'poor', mods: {}, text: '建个名义体系，各环节照旧各管一段' }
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
        { tier: 'great', mods: {}, text: '定运行机制：多渠道数据统一归集分析，运行情况按月研判，促消费措施按研判结果投放' },
        { tier: 'good', mods: {}, text: '先统一数据归集和月度研判，促消费按分析结果调整' },
        { tier: 'pass', mods: {}, text: '把数据汇总发给各科室，让他们自行分析' },
        { tier: 'poor', mods: {}, text: '机制只写在文件里，数据照旧各报各的' }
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
        { tier: 'great', mods: {}, text: '先把企业按订单缺口、用工规模和产品可替代性排队，保能活的、帮能转的，措施写成可核验的条款' },
        { tier: 'good', mods: {}, text: '先覆盖订单缺口最大的那批，其余纳入下一轮' },
        { tier: 'pass', mods: {}, text: '按科室方案普遍补贴，钱分完为止' },
        { tier: 'poor', mods: {}, text: '让企业自己去找上级部门要政策，我们只管转发文件' }
      ]
    }

  ], 'commerce');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
