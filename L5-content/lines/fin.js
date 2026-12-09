/* ============================================================================
 * L5-content/lines/fin.js —— 条线「财政」（财政口）
 * ----------------------------------------------------------------------------
 * 19 张外务（19 个合法格各 1 张，id 用 .a）＋ 8 张内务（scope:'internal'，id 用 .b）
 *   外务：预算盘子、专项资金、库款调度、财政评审、专项债、隐性债务、绩效评价、
 *         财政监督、转移支付、政府采购、非税收入、政府投资项目拨付。
 *   内务：报表、报销、总结、考核、分工、会签盖章、接待、培训名额。
 *
 * 本线的味道：钱永远不够。每件事的实质都是「给不给、先给谁、这笔记在哪个科目」。
 * 口径：模板不写结算数值；金额一律用 {amount} / {money} 占位。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'fin',
    name: '财政',
    tier: '核心',
    depts: ['县财政局', '市财政局', '省财政厅'],
    clusters: ['commerce_soe', 'statistics', 'office_affairs', 'urban', 'livelihood', 'agri_water'],
    note: '财政口：管盘子、管科目、管库款、管债务；一句话——钱怎么出，出在哪个科目，谁先谁后'
  });

  ST.content.addTemplates([

    /* ======================= 外务 19 格 ======================= */

    /* --- C1 动议酝酿（科员：摸底、汇数、起草）--- */
    {
      id: 'fin.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的资金需求让三天内报，数翻了倍',
      body: '市里的通知昨天下班前到，要各县报明年{project}的资金需求。{dept}报上来一个数，比去年翻了一倍，问依据，对方说「按实际需要估的」。科长把表扔给你：先凑齐，别空着。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实项目测算资金需求：核翻倍部分的项目构成与单价，有依据的据实报，缺证据项注明待核不冒用旧数；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批申报证据齐需求：先报可核实项目，新增缺项补测后再申报，接受首报总额较小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交增长依据请分管审定：附旧基数和新增疑点，待核定后填正式需求；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄旧表逃避本年核需：仅换年份，不管新增任务与真实金额" }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'fin.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的拨款卡在评审，施工方天天来问',
      body: '评审中心说送审的工程量清单和合同对不上，退了回来；施工方说监理都签了字，钱再不到位就要停工。{dept}打电话来，问能不能先拨一部分，口气一次比一次急。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联合核量并提出合法支付结论：把评审中心、{dept}和施工方叫到一张桌上对清单，能认定的先出一版结论；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟支付无争议且合同允许进度款：核实已完成量与预算，只付独立可认部分，争议工程待评审，接受回款分次；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回补齐工程量依据：附评审退件原文与合同差异，待材料一致后办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把核量责任全推施工方：不协调评审与主管部门，长期挂着不处理" }
      ]
    },

    /* --- C5 要素与资金配置（科员：钱从手上过）--- */
    {
      id: 'fin.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '月底保工资的库款还差一截，{dept}催着先拨',
      body: '国库的库款余额撑不到月底发工资。{dept}的{subject}经费又要得急，说再不到账就要断。账上就这么多，先给谁，经办这一层只能把两边的急摆到领导桌上。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核三保缺口并提出调度方案：把保工资的缺口算成一笔明白账，连同{dept}的用款计划一起报给分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟建议先保工资分期一般用款：按真实余额与用途规则安排，其他非刚性需求延后，接受部门任务调整；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交两类用款轻重请示：报工资缺口与{dept}计划，待分管定合法次序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "跳过指标拨给关系部门：把工资保障放后，手续和预算以后补" }
      ]
    },

    /* --- C7 结果回写（科员：汇总、填报）--- */
    {
      id: 'fin.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专项资金的绩效自评，{dept}交上来全是「良好」',
      body: '三十多个项目的自评表，评分栏清一色九十多分，佐证材料只有两张现场照片。上级要按这个汇总排名。{dept}在电话里说：都是这么填的，你别太较真。',
      slots: { dept: { kind: 'dept' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核大额项目证据并纠自评分：挑几个资金量大的项目抽查凭证，分数和材料对不上的退回去重填；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分层复核重点与普通项目：重点现场核验，普通项目凭证审查，不把佐证不足算真实高分，接受覆盖深度不同；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交佐证缺项待绩效审核：附照片与自评异常清单，待负责人确定补证范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抬低分美化排名：不查真实效果，直接把不达标项目改高分" }
      ]
    },

    /* --- D1 动议酝酿（分管：拿方案）--- */
    {
      id: 'fin.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年的盘子怎么切，{dept}先来探口风',
      body: '编制通知还没下，几个{dept}的负责人已经在你办公室坐过一轮。一个说去年砍得太狠，一个说新上的{project}不给钱就黄。你手上就一个总数，怎么切得先有个说法。',
      slots: { dept: { kind: 'dept' }, project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按三保续建新增明确合法预算序：按「三保—续建—新增」排个序，把口子先亮给{dept}，让他们照这个报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "压一般增量保障续建：在合法总盘内维持必要旧支出，新增只报成熟项，接受新项目缩小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交预算盘子编制请示：附任务与资金约束，待正式通知和班子审定后给额度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按来访频次透预算数：把私下沟通变成优先安排，损害公开标准" }
      ]
    },

    /* --- D2 前置把关（分管：替正职顶住）--- */
    {
      id: 'fin.D2.a', affair: 'deliberative', phase: 2, roles: ['D'], size: 1, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的投资估算要上会，正职让你先看',
      body: '估算里征地拆迁那块比同类项目高出不少，说是有几户还没谈下来，先按最坏情况估。正职说你先看，行就上会。可项目单位的人已经跟正职汇报过一轮了，回来问你「基本没问题吧」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核拆迁户数与估算依据再上会：把拆迁那块单列，要项目单位补测算依据和户数，补齐再上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用真实基数加合法预备费：按已核户数测算，风险单列不虚增征拆量，接受概算可能需后续依法调整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓争议估算提交复核：附同类比较与缺证据，待评审核定再上会" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "替虚高估算背书：不核数字就承诺会上帮企业解释，放过明显高估" }
      ]
    },

    /* --- D4 审批执行（分管：督进度、把关）--- */
    {
      id: 'fin.D4.a', affair: 'clerical', phase: 4, roles: ['D'], size: 1, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的钱被挪去补工资，下周就要验收',
      body: '专项转移支付的钱到县里，被统筹去补了工资缺口，项目现场只做了一半。上级下周来验收，{dept}的意思是把资料做齐，「钱的事以后再说」。这话他们不敢跟正职讲，只讲给你听。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告挪用并制定回补整改：如实报资金用途变更，同时报一个整改加回补的方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开恢复资金与调整验收：依法筹回专项，未完工程按真实状态申请延期，接受本轮不能通过完整验收" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交用途变更与缺口审核：附工资统筹和半完工程事实，待有权部门审定整改" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "签假资金验收：明知被挪用且只做一半仍写足额到位与完成" }
      ]
    },

    /* --- D5 要素与资金配置（分管：分钱的刀）--- */
    {
      id: 'fin.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '一笔{amount}的技改贴息，三家够条件两家找过你',
      body: '贴息名额只有一个，评审分最高的那家规模最小。另一家的老板上周请吃饭，席间说「事成之后忘不了你」；还有一家托了老领导打电话来问。名单下周要报，正职问你倾向。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实评审分公开推荐：按评审分从高到低排，把三家的分差和三家的短板写成会议材料" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用本批择优下一批储备：第一名依法申报，其他符合条件者留后批，接受两家本年未获贴息" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评分与请托线索审查：附三家原分与利益接触，按程序集体审定并依规回避" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "改评审分照顾招呼企业：把受宴与请托变成贴息优势，挤掉小企业" }
      ]
    },

    /* --- D6 监督问责（分管：整改、追责）--- */
    {
      id: 'fin.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计说{project}超概算，整改报告要你签字',
      body: '审计报告写着超概算的部分没履行调整程序，钱已经付出去了。{dept}写的整改说明把原因归到「材料价格上涨」，审计组不认，退回重写。这一稿签字的还是你。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核超概算每笔依据并依法整改：把超概算的每一笔对上合同和变更单，该补程序的补，该追责的写清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开资金认可与责任追查：真实必要成本依法审查调整，程序倒置另查责，接受处理分线进行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回整改报告法制复核：附变更与付款事实，待有权部门核定合法调整范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒签变更单掩盖违规：把批准日期移到施工前，伪造程序完整" }
      ]
    },

    /* --- E2 前置把关（常务：协调口径）--- */
    {
      id: 'fin.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同一批{project}报了两遍，两个{dept}都不认',
      body: '一个按基建报，一个按专项资金报，两边的库都进了。财政这边一比对就露了。两个部门的负责人在会上互相看，谁也不先开口，都说自己是按文件办的。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核重复项目并明确合法归口：当场把两边的项目清单对出来，重复的冲回一笔，定一个归口" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留一条资金渠道回收另一条：比较用途与绩效后依法选择合规渠道，接受申报总额下降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交重复申报归口会审：附两库项目编码与资金依据，待主管部门审定收回或调整" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "平账隐藏双重指标：不冲回重复额度，挂账保住两笔资源" }
      ]
    },

    /* --- E3 决策拍板（常务：拿倾向性意见）--- */
    {
      id: 'fin.E3.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的钱从哪出，会上要你先拿意见',
      body: '项目要上，钱没有着落。三个方案摆在桌上：压其他项目、发专项债、让平台公司先垫。压项目得罪人，发债有额度，垫资就是隐性债务。正职说：你先把倾向拿出来，别在会上打哑谜。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "比较合法筹资并推荐可行路径：核压项目与专项债条件，排除违规平台垫资，明确可兑现资金方案和代价" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用压减规模分期实施：合法预算内先做必要部分，余量后续筹措，接受整体完工延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交筹资方案集体审议：附预算、债额与法律风险，待会议决定，不承诺违规兜底" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "采用平台垫资配违规担保：为图省事让平台先建并许诺政府偿还，隐性举债" }
      ]
    },

    /* --- E5 要素与资金配置（常务：抓支出进度）--- */
    {
      id: 'fin.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '上级的专项钱月底关账，{project}还没进场',
      body: '钱在账上趴了半年，项目连施工队都没进场。上级要求月底前形成支出，否则收回。{dept}说可以先付一笔预付款把指标用掉，语气很自然，好像这是常规操作。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法调整到成熟可实施项目：报一个资金调整方案，把用不掉的指标调到能干的成熟项目上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "支付合同允许且条件满足的预付款：核合法合同、履约保证与预算，不为冲进度虚付，接受后续履约监督成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定闲置指标处置：附未进场原因，待有权部门决定调整或收回" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "找熟单位循环走账：没有真实工程支付也制造支出，骗过关账考核" }
      ]
    },

    /* --- E7 结果回写（常务：向上报账）--- */
    {
      id: 'fin.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1, cluster: 'office_affairs',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '全市财政运行分析会，{place}要报一份亮点',
      body: '收入进度中游，支出进度靠后，债务率不低。材料要往上报，正职说「实事求是，但也要讲方法」。晚上十点，办公室灯还亮着，留给你改的时间就这一夜。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "用真实三保化债成果报运行：数据照实，把「三保」保障和化债进度写成两条实打实的工作" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "突出真实增项并披露风险：按原口径把已增长项目放前，欠进度与债务仍列明，接受亮点有限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交运行实数待分管审定：附收入支出债务来源，等待确定正式报告重点" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "换口径掩盖未完成：把滞后与债务问题写成推进中，美化财政运行" }
      ]
    },

    /* --- M3 决策拍板（正职：定盘子、担责）--- */
    {
      id: 'fin.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2, cluster: 'commerce_soe',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '债务率压线，{amount}的隐性债务要定路径',
      body: '上级的化债时限压到年底，平台公司的几笔非标今年到期。银行说可以展期，但要政府出个函；出了这个函，性质上就是新增隐性债务。常委会上，一圈人都在等你先开口。',
      slots: { amount: { kind: 'money' }, org: { kind: 'org' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按合法展期资产处置压支组合化债：报「展期＋资产处置＋压减支出」的组合方案，把每种做法的合规边界写清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商合规展期：不出担保函，资产处置按市场条件分期，接受今年化债缺口仍须实报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交偿债风险集体审议：附非标到期与现金流，请有权会议审定合法协调边界" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "出兜底协调函隐债：用政府保证换银行展期，不在账面体现新增责任" }
      ]
    },

    /* --- M5 要素与资金配置（正职：分指标）--- */
    {
      id: 'fin.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{project}的专项债额度，两个{place}都在争',
      body: '额度就这么多。一个{place}的项目成熟、收益测算一般；另一个{place}的项目还在前期，但那个{place}的主官跟你搭过班子。申报窗口下周三关，两边都在等你的电话。',
      slots: { project: { kind: 'project' }, place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按成熟度与收益合规性排序：按项目成熟度和收益覆盖排，把两个项目的差距写成申报说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "申报成熟项目保可执行：另一项目留储备补前期，不因关系挤名额，接受总申报规模较小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两项目合法性会审：附收益测算与成熟差异，待班子审定申报次序" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "改收益测算照顾旧搭档：虚增覆盖能力把额度给关系近项目" }
      ]
    },

    /* --- M6 监督问责（正职：定处理意见）--- */
    {
      id: 'fin.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '财政监督查出{dept}私设账外账，处理意见等你定',
      body: '检查组在{dept}查到一本账，钱不多，但用途说不清。{dept}的负责人是你多年的老同事，来找你说「内部处理算了，别往上报」。检查组要一份书面意见，签字的是你。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法移交账外账并清账户：按规定移交，同时把全局的账户再清一遍，堵住同类问题" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开收归资金与责任调查：依法归并资金、查用途，人员处分交有权部门，接受责任结论较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交账外账证据审查：封存账册与流水，待监督部门认定性质后处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除账外账问题袒护同事：让检查组拿掉报告条目，隐瞒违法资金" }
      ]
    },

    /* --- P2 前置把关（主席：管人、管方向）--- */
    {
      id: 'fin.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 1, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '预算科长的位置空了半年，三个人在活动',
      body: '这个位置管全年的指标分配，谁上谁下，各分管都有想法。有人托到老领导那里，有人在会上当面推荐，还有一个直接把近三年的工作台账送到你办公室。按程序要上会，但你得先有个倾向。 这件事的办理时限是{days}。',
      slots: { cadre: { kind: 'cadre' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实绩与条件履行选任程序：把三人的履历和近三年实绩拉出来，按程序提名单，会上充分讨论" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法安排合格代理人过渡：不预定正式任用，完整考察后再定，接受岗位短期未定任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三人资格实绩待组织审查：由有权组织完成推荐考察，未审定不透人选" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下预定候选人：提前向关系对象保证任用，架空集体讨论" }
      ]
    },

    /* --- P3 决策拍板（主席：定盘子）--- */
    {
      id: 'fin.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '「过紧日子」的压减方案上会，砍谁都是刀',
      body: '收入缺口摆在面前，压减的口子必须落到具体项目上。教育、卫生的说不能动，几个{dept}的续建项目停了就是半拉子。方案改到第三稿，各分管还在你门口排队。今天会上要定盘子。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按三保刚性逐项定压减：先保三保和刚性支出，可压的按「停、缓、压」列清单，会上逐项过" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "设置一般支出比例再核项目：三保先保，其他按比例初压并复核可实施性，接受分管内部调整成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交压减项目清单集体审议：附停缓压影响，待会议决定后下达" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "砍不闹单位凑压减数：不核民生与必要性，挑声量小项目让其承担缺口" }
      ]
    },

    /* --- P6 监督问责（主席：定责到人）--- */
    {
      id: 'fin.P6.a', affair: 'deliberative', phase: 6, roles: ['P'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一笔{amount}的资金被截留，问责名单要上会',
      body: '钱在拨付环节被截留，经手的、审批的、监管的都有份。纪委拿了个初步名单，里面有两个是你要用的人。名单上会前一夜，有人来你办公室坐了半小时，什么也没明说。',
      slots: { amount: { kind: 'money' }, cadre: { kind: 'cadre' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依真实责任链查责并补制度：按责任链条逐环节定责，该谁的就是谁的，同时把制度漏洞补上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分层提出调查后的处理建议：轻重按查实情节分别审定，不因任用需要改责任，接受处分不一" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交问责名单有权审议：如实附证据与职责，待纪检按程序认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让经办背截留全部责任：摘掉审批监管人员，保护要继续使用的人" }
      ]
    },

    /* ======================= 内务 8 张 ======================= */

    {
      id: 'fin.C1.b', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年工作要点，三个人交上来三份',
      body: '一份照抄去年只改了年份，一份写了八条方向，一份只有半页。{days}内要汇总报办公室。主任翻了两页说「看着像回事就行」，然后就出去了。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟统一要点并明确行动时限：把三份合成一份，条目落到能考核的动作和时间节点上；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟聚焦本年新增重点任务：旧常规工作列附件，新任务列核心节点，接受正文覆盖较少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交三稿分歧请主任审定：附任务与职责依据，待审定框架再报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照抄旧要点冒充新安排：只改年份，不反映本年工作与责任" }
      ]
    },
    {
      id: 'fin.C4.b', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '月报的数跟国库对不上，明天要报省里',
      body: '这个月的支出数比国库那边少了{amount}。国库科说{dept}有一笔支付还没记账，{dept}说早就报了。电话打了三圈，谁都不认，明天上午必须报出去。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核凭证差异并依法补记：把两边的凭证号逐笔勾对，缺的那笔当天补记账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用已核实国库发生数：附未同步会计记录与修正期限，不把未核差额随意冲平，接受账表衔接说明增加；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核月报差额：附凭证号与两科记录，待财务核定后报省；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随挑一个数赶报表：不查真实支付，以数小为由虚报支出" }
      ]
    },
    {
      id: 'fin.C5.b', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '差旅单压了一摞，有张住宿票没开出来',
      body: '出差的同志回来报销，票不全，两晚的住宿缺一张。财务说没票不能报，对方说当时前台说系统坏了没给。这个月的公用经费额度也快用完了，人站在你桌边说「真不是我的问题」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补取住宿证据并依法报销：让他去补开住宿证明和支付流水，有票的先报，其余挂起；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批报销有合法凭证款：缺票部分联系补开并申请制度允许核实，接受垫款分次偿付；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺住宿票事项财务审核：附出差与支付证明，待负责人认定报销条件；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把凭证问题当借口拖款：不协助核实也不说明期限，等下月经费再处理" }
      ]
    },
    {
      id: 'fin.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度考核评优，两个名额投了两轮',
      body: '科室八个人，两个优秀名额。投票两轮票数咬得很紧。{person}今年家里事多，活干得少，但年初替你顶过一次急。明天就要把结果报上去。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实考核数据并按规则推荐：按全年办件量和差错率拉个表，把标准和结果一起摊开；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按合法投票规则确定候选：实绩资格先核，再按票数及规定同票办法推荐，接受不完全按办件排名；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交同票结果待考核审定：保留两轮原票与年度资料，报科长按程序决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改票数给熟人名额：为偿还{person}的人情改投票结果" }
      ]
    },
    {
      id: 'fin.D1.b', affair: 'clerical', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '分管的三个科，{person}要调走，活没人接',
      body: '预算科的老{person}调去评审中心，手上{project}的台账没人接。两个科长都说不缺人，但谁都不要那摊活。下周要定分工，再拖下去台账就断了。',
      slots: { person: { kind: 'person' }, project: { kind: 'project' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按项目明确台账交接责任：把台账按项目拆开，谁接哪几个当场写清，让他带一个月过渡" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中一科接账分期优化：先完成真实权限与资料交接，编制分工后续调整，接受该科短期负担增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交交接争议请分管审定：列台账任务与接手能力，待正式定岗再转权限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "继续挂在已调人员名下：不安排接手，账断后把责任推给离岗者" }
      ]
    },
    {
      id: 'fin.D2.b', affair: 'executive', phase: 2, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '报省里的请示，正文和附表对不上',
      body: '正文说缺口{amount}，附表算出来又是另一个数。起草的说是按去年口径，核稿的说是按新口径，两个人都把责任推给对方。明天上午要签发，文件已经压了三天。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核对新旧口径统一正文附表：把两个口径都列出来，统一到新口径重算一遍，附上口径说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留双口径对照披露变化：正式按现行规则报数，旧数作为可比说明，接受材料篇幅增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回数额矛盾待复核：附两种口径与原始依据，待起草和审核确认一致再签发" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撤附表掩盖矛盾：只报有利正文数字，躲开读者核对" }
      ]
    },
    {
      id: 'fin.D4.b', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '会签还没走完，{dept}的人守在门口要盖章',
      body: '一份联合发文，三个会签单位还差一个没签。{dept}的同志说他们领导已经口头同意，就是人出差了，车在楼下等，下午必须送到市里。章就在你手边的抽屉里。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实会签并补齐合法用印条件：联系缺签单位取得制度认可的正式意见，不能补齐则如实报告，不把口头同意作必需签字" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "使用合规电子会签加急：按用印制度取得可留痕确认，纸质归档后补，接受远程核验成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓用印待会签完整：书面列明缺签与反馈时限，依法完整后盖章" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "凭口头说法擅盖章：没有正式授权确认先出联合文，事后再追签字" }
      ]
    },
    {
      id: 'fin.D5.b', affair: 'clerical', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级检查组来三天，接待费不够用',
      body: '来的是上级财政监督组，五个人，待三天。标准内的接待费不够，办公室来问能不能从{subject}经费里匀一点。{dept}在旁边说：上次就是这么办的，没人说过什么。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按规定控制接待不挪专项：严格按标准列菜单和住宿，超出的自己想办法，一分不动专项" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法压缩调研停留与行程：征得检查组协调后减少非必要安排，接受检查计划需重排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交接待预算审核：附标准和必要费用，待办公室审定合法经费来源" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挪项目款伪报会议费：用专项支付超标准接待，掩盖真实用途" }
      ]
    },

    /* ============ M2-6 补变体：E / M / P 三档（钱怎么出、谁签字）============ */

    /* --- E2 前置把关（常务：协调口径）--- */
    {
      id: 'fin.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的配套资金，两个{dept}都说该对方出',
      body: '项目要开工，配套的{amount}还没落地。一个说按行业口径这是城建配套、该对方出；另一个说立项主体是前者。会上两家把文件都带来了，各自都指得出一句「按这个文件」。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核文件职责并落实合法配套主体：当场把两家的文件摊开对口径，定一个出资主体和到账时限，会后出纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用依法批准的分担配套：两部门按法定职责和预算比例承担，接受分账与协调成本增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交配套归属联合审议：附两份文件与资金缺口，待有权会议审定预算承担" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "挂财政暂付违规垫项目：不落实预算主体就用暂付款开工，掩盖资金无来源" }
      ]
    },
    {
      id: 'fin.E2.c', affair: 'executive', phase: 2, roles: ['E'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '债务率报了三个数，上级要一个准的',
      body: '财政算的综合债务率、{dept}报的政府债务余额、平台公司自己报的，三个数对不上，差在一个{amount}的口径上——有的把隐性债务算进来，有的不算。报表明天报省里。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按上级统计制度统一债务报数：把三套口径列成对照表逐项说明差异，按上级统计口径出一个数并附说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "同时披露法定与隐性债务：正式指标按规定，争议部分单列风险附表，接受总体风险显得更高" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交债务口径差异审核：附三套明细与{amount}范围，请统计负责人核定后报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑最好看的债务率：遗漏隐性责任与争议余额，误导上级风险判断" }
      ]
    },

    /* --- E3 决策拍板（常务：拿倾向性意见）--- */
    {
      id: 'fin.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{amount}的{project}定标被质疑，废标还是维持',
      body: '中标的是报价中等的{org}，落标那家把质疑函递到了纪委和上级财政，说技术分打得没依据。采购科室说程序没问题，但评分表上有两项确实只有一句话的说明。工期已经压到不能再压。',
      slots: { amount: { kind: 'money' }, project: { kind: 'project' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法复核评分并处理质疑：保存原记录，按法定条件判断维持、重评或重新采购，不随意改技术分" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留无争议流程暂停争议签约：依法先核两项缺依据评分，其他手续正常准备，接受签约稍晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交采购质疑正式审核：附评分依据缺口，待有权部门审定结果后签" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "倒改评分表应付质疑：按投诉点事后编理由，让既定中标结果看似合理" }
      ]
    },
    {
      id: 'fin.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}遭了灾要动预备费，{amount}批不批',
      body: '一场暴雨冲了几个村，抢通抢修要{amount}。预备费账上就剩这么多，动完了下半年再来一场就没得动。{dept}的申请报告已经送到，等着你拿意见上会。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核灾损急需并合法动预备费：先核灾情和抢修清单，按急需动用预备费，同时向上报灾情争取补助" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分段保障抢通再修复：依法先安排最急部分，其余申请预算调剂与上级补助，接受完整修复分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交灾损资金方案会审：附清单与预备费余额，待有权机关批准后支付" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "未走审批按申请全拨：以灾情要紧跳过必要核验，把预备费一次花尽" }
      ]
    },

    /* --- E5 要素与资金配置（常务：抓调度、抓进度）--- */
    {
      id: 'fin.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '三个{place}同时报库款告急，只能先救一个',
      body: '月底库款调度，三个{place}的工资和养老金都差一截，加起来要{amount}，账上只够一个半。三个{place}的负责人一个上午打了七通电话，都说「再不发就出事」。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按三保紧迫与缺口依法调度：按保工资、保养老金的刚性和缺口比例排序，先保最紧的，其余给出到账时间" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "比例分配最低保障款：核真实工资养老金最低需求，让各地先保基本，余款依法协调，接受发放分次" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交库款缺口调度审议：列三地刚性支出与到账时限，待有权负责人定次序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "优待打电话最勤地区：不核实际风险，把库款调度当施压竞赛" }
      ]
    },
    {
      id: 'fin.E5.c', affair: 'service', phase: 5, roles: ['E'], size: 1, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}补贴这个月没发下来，群众在群里问',
      body: '一笔{amount}的{subject}补贴，本该月初打卡，现在月中了还没动静。钱卡在科目上：原来列在「其他支出」，审计要求调到「对个人和家庭的补助」，指标没来得及换。群众直接问：「是不是不发了？」',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法调整指标并限时发补贴：当天办完指标调整，{days}内发放到位，同时把原因和到账时间向群众说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批用合法可调剂预算发放：调剂获批后先付核实款，其他随指标更新，接受到账不同步" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请加急科目指标调整：附审计要求与群众欠发名单，待指标合法后支付并告知" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒迟发不回应群众：不报科目卡点，也不给到账安排，等上门再敷衍" }
      ]
    },

    /* --- E7 结果回写（常务：向上报账）--- */
    {
      id: 'fin.E7.b', affair: 'executive', phase: 7, roles: ['E'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '化债进度表交上去，实际只完了六成',
      body: '年初定的化债任务是{amount}，到年底实际化解六成，差额卡在两笔资产处置没成交。上级要进度表，{dept}建议「按计划数报，没落地的写成在办」，说反正明年还要报一次。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实际化债数报告差距：按实际数报，把两笔没成交的原因、责任人和下一步时间表写清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分列已化解与处置计划：今年只计真实六成，未成交资产列次年计划与风险，接受完成率下降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调整化债期限：提交两笔未成交证据，待上级审定新节点，不提前记成果" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把明年预计处置算今年：尚未成交就计入已化债，虚报任务完成" }
      ]
    },
    {
      id: 'fin.E7.c', affair: 'supervisory', phase: 7, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计整改要反馈，{amount}的违规资金只追回一半',
      body: '上半年审计查出的问题要求三个月整改到位。现在{amount}的违规资金只追回一半，剩下说是「企业已注销、无法追缴」。整改报告要签字上报，退回重写已经是第三稿。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐笔说明追缴证据与措施：追不回的逐笔给出证据和后续措施，制度整改写成可检查的事项" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批验收已追回款项：已追部分确认整改，注销企业款依法另审追索路径，接受整体不销号" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请延期追缴审核：附已追回金额与注销证明，待上级确定后续期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把应追回写成已追回：用正在追缴备注遮掩实际只收一半" }
      ]
    },

    /* --- M3 决策拍板（正职：定盘子、担责）--- */
    {
      id: 'fin.M3.b', affair: 'service', phase: 3, roles: ['M'], size: 2, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}干到一半没钱了，缓建还是硬上',
      body: '项目总投资{amount}，主体已封顶，后续的钱没着落。硬上就得让{org}垫资，垫了就是隐性债务；缓建就是半拉子工程立在城中间，一年多的征拆款已经花出去了。分管把两种说法都摆到了你桌上。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法缓建并筹合规资金：报缓建并按合规渠道筹钱，把已投资产盘活，决策过程如实报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分段完成安全与必要民生工程：合法预算内先保必要段，其余暂停，接受主体长期待完工" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交缺资项目处置会审：比较缓建、转让和合法筹资，待有权会议审定再实施" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "签回购让平台垫资续建：把隐性债务藏账外，违规硬上工程" }
      ]
    },
    {
      id: 'fin.M3.c', affair: 'service', phase: 3, roles: ['M'], size: 2, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '保工资的钱和上级考核的{project}，只能先保一个',
      body: '收入短收{amount}，账上的钱不够同时办两件事：一边是本月的工资和养老金，一边是上级考核排名的{project}，考核结果挂钩明年转移支付。两边都催到办公室，都在等你一句话。',
      slots: { amount: { kind: 'money' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保工资养老金并实报项目缺口：先保工资和养老金，{project}的缺口如实上报申请调度，同时说明考核口径" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "压项目规模分期实施：先足额保障三保，预算内仅做项目必要部分，接受考核排名可能下降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交工资与项目资金冲突审议：附缺口和法定优先要求，待会审确定项目顺延" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推迟工资养老金保排名：将基本保障资金挪给排名项目，损害法定优先" }
      ]
    },

    /* --- M5 要素与资金配置（正职：分指标）--- */
    {
      id: 'fin.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的化债资金怎么分给几个{place}',
      body: '上级下了一笔化债资金{amount}，几个{place}的债务到期时间挤在一起。按债务率分，最紧的那个{place}拿得少；按到期规模分，另一个{place}又要闹。分配办法要你定，报上去就改不了了。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实到期风险制定公开分配：按「到期规模×风险等级」定公式，先算一遍给各{place}看，公开透明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用到期规模主分与应急储备：先按合法到期债额分配，另留风险应急款，接受公式不完全覆盖极端风险" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交化债分配两案会审：附到期明细与风险等级，待集体审定后公布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "偏给旧关系地区：不按债务风险，余地明年再安排" }
      ]
    },
    {
      id: 'fin.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'supply',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{amount}的采购，本地的{org}没中标，有人上门了',
      body: '一个{amount}的项目公开招标，外地企业中标，报价低了一成。本地{org}的负责人找到你，说「钱都流到外面去了」，还提到这家企业去年给本地捐过款。有人建议在履约环节「再谈一谈」。',
      slots: { amount: { kind: 'money' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法履行中标结果并合规培育企业：按结果签约，把本地企业列进培育名单，用合规办法扶" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保持合同鼓励后续公平竞争：本地企业通过合法能力培训争取后批采购，接受本批资金支付外地企业" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交履约争议采购审核：依法保留中标方权利，分包如需发生按合同规则审查" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "卡验收逼让本地分包：以履约权施压中标方为捐款企业让利" }
      ]
    },

    /* --- M6 监督问责（正职：定处理意见）--- */
    {
      id: 'fin.M6.b', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{org}绕道举债被查出来，处理意见要你签',
      body: '审计发现{org}以「采购预付款」的名义向一家国企融了{amount}，实质是新增隐性债务，{dept}在背后出过协调函。函是谁让出的，会上没人承认。处理意见分两档：通报整改，或者移交问责。',
      slots: { org: { kind: 'org' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, decide: 'accomplish', text: "依法查隐债并封违规出函：按隐性债务问责规定处理，同时把政府出函的口子彻底堵死" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开压债整改与人员追责：先停止违规融资并落实合法偿债方案，函件责任交有权机关审查，接受处分稍晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交协调函与融资证据审核：保留原始材料，待纪检财政认定责任后处理" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "把担保函伪称业务咨询：隐去新增债务责任，压下报告保护考核" }
      ]
    },
    {
      id: 'fin.M6.c', affair: 'service', phase: 6, roles: ['M'], size: 1, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '有人举报{dept}虚报冒领{subject}补贴',
      body: '举报信寄到办公室，说{dept}把已经去世的和外迁的户头继续报着，一年多领了{amount}。举报人留了电话，说手上有名单。{dept}的负责人先来找你，说「这是个别人操作失误」。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联合核冒领并依法追缴移送：交纪检和审计联合核，全县同类补贴一并比对，该追的追、该移送的移送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核问题户后扩面检查：依法暂停确认异常的发放，先查举报名单再比对全县，接受全面核验较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交举报名单正式审查：联系举报人核实证据，交有权部门认定资格与追缴" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压举报包庇冒领：只安抚举报人，不核死亡外迁账户与资金去向" }
      ]
    },

    /* --- M5 体系运转（正职：预算绩效管理体系）--- */
    {
      id: 'fin.M5.h', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '钱花得好不好没人说得清，预算绩效体系该建了',
      body: '各{dept}的项目干完，效果说不清，评价流于打分。{subject}的框架要正职定：预算怎么编、绩效怎么评、评价结果怎么用，不形成体系，钱花多少都像拍脑袋。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word', words: ['预算绩效管理体系', '绩效评价机制', '预算绩效管理框架', '资金绩效评价体系', '预算绩效运行机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立依法可核的绩效闭环：定绩效管理闭环：预算前定目标、执行中监控、事后评价，评价结果与下年预算硬挂钩" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点项目先试评价挂钩：常规预算仍按合法标准，重点项目以真实绩效调整，接受体系覆盖分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交绩效与预算规则会审：附指标、数据来源和影响，待有权机关审定后发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建空壳绩效表应付检查：评价不核证，预算继续按关系与旧法分" }
      ]
    },

    /* --- M6 机制监督（正职：财政监督机制）--- */
    {
      id: 'fin.M6.f', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '财政监督靠审计倒查，该把监督机制固定下来',
      body: '财政监督主要是事后审计倒查，资金分配和拨付环节的日常监督没有机制，问题发现总滞后一步。{subject}要正职定，不形成常态机制，监督就总在事后。 这件事的办理时限是{days}。',
      slots: { subject: { kind: 'word', words: ['财政监督机制', '财政资金监管体系', '资金分配监督机制', '财政全过程监督体系', '财政风险防控机制'] }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立资金全链监督与销号：定常态监督机制：预算编制、执行、决算全链条有监督，重点资金按季核查，问题台账销号管理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "聚焦重点拨付常态检查：风险资金按季核，其他项目保留审计监督，接受覆盖范围暂有限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监督机制权限会审：列预算执行决算各环职责，待审定后组织" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发文件却放弃监督检查：机制写完就当建立，仍任问题事后才被发现" }
      ]
    },

    /* --- P2 前置把关（主席：管人、管方向）--- */
    {
      id: 'fin.P2.b', affair: 'executive', phase: 2, roles: ['P'], size: 1, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '平台公司的融资「白名单」要不要定，定谁进',
      body: '银行只给名单内的平台放款，名单由财政和{dept}一起提。现在几个{org}都在争着进：进了就有钱，进不去只能等。名单一旦定下来，等于给谁开了口子，会上得先统一认识。',
      slots: { dept: { kind: 'dept' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按合规负债现金流定动态准入：先定准入标准（负债率、现金流、项目合规），按标准筛，名单动态调整" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小到主业与现金流明确平台：其他平台经一年真实整改再评，接受融资覆盖较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交白名单资格集体审议：附债务项目和财务资料，不先私下保证进名单" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按催促强弱放平台进名单：不核偿债与项目合规，为关系融资开口子" }
      ]
    },
    {
      id: 'fin.P2.c', affair: 'executive', phase: 2, roles: ['P'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '「三保」落实情况要上报，数不好看',
      body: '上级要「三保」支出保障率，实际算下来只有九成出头，两个{place}的养老金发放用过调度资金。照实填，今年考核要扣分；按「保障到位」填，明年再来检查就说不清。报之前要定口径。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实三保口径披露调度保障：按实际口径报，把两个{place}的调度情况写成专报一并上报，附整改措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分列本级财力与调度发放：同时说明缺口和已实际到账部分，接受报表不能简单写百分百" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三保统计口径复核：附两个地区调度凭证，待上级核定后报保障率" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把调度资金冒作正常支出：篡改保障来源，制造本级足额保障假象" }
      ]
    },

    /* --- P3 决策拍板（主席：定盘子）--- */
    {
      id: 'fin.P3.b', affair: 'executive', phase: 3, roles: ['P'], size: 2, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个{org}同时到期，风险处置的钱只够救一个',
      body: '两家平台这个月都有{amount}到期，一家管供水供气，一家搞园区。风险处置资金只够一家。救园区，水气就要停；救水气，园区那笔一违约，整个区域的融资成本都要往上跳。银行在等答复。',
      slots: { org: { kind: 'org' }, amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法保基本供水供气并协调重组：先保供水供气，园区那家走债务重组和资产处置，同步向上报告风险" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期维持基本服务并谈展期：不违规担保，园区资产处置与债权协商并行，接受融资成本上升风险" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两平台风险方案会审：附现金流与公共服务影响，待依法批准资金用途" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "救关系园区放弃基本供给：明知可能停水停气仍把全部处置款给园区" }
      ]
    },
    {
      id: 'fin.P3.c', affair: 'service', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民生实事排了十二项，钱只够干五项',
      body: '各{dept}报上来的民生实事十二项，加起来要{amount}，能安排的只有一半。排前面的都是容易出成绩的，排后面的是老旧小区加装电梯、农村饮水这类不出彩但真急的。排序要上会定，定了就写进报告。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按急需受益与财力排实事：按急难愁盼和受益人数排序，依据公开，落选的写清明年的安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保安全和基本民生：其他事项依法分期，机动额度以真实财力为限，接受宣传亮点减少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交十二项预算排序会审：附受益与实施条件，待会议核定可承诺项目" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑好宣传事项排民生：把急需但不出彩的饮水和电梯长期写成持续推进" }
      ]
    },

    /* --- P6 监督问责（主席：定责到人）--- */
    {
      id: 'fin.P6.b', affair: 'supervisory', phase: 6, roles: ['P'], size: 1, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{dept}违规发了{amount}的津补贴，问责到哪一级',
      body: '财政监督发现{dept}用{subject}经费给职工发了考核奖，前后两年，合计{amount}。经办说是「班子会定的」，纪要上写的是「参照往年」。退钱容易，退完人心就散；不退，上级要追责。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -2 }, decide: 'accomplish', text: "依法清退违规津补贴并核责任：按违规发放处理，钱清退、责任分档，同时把全县津补贴口径统一核一遍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期依法清退与制度纠正：按法定允许方式安排追款，决策责任另查，接受回收周期较长" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交违规发放事实审查：附班子纪要与专项用途，待有权部门认定清退责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改名绩效奖励掩盖违规：不追回资金，重新包装原发放名目" }
      ]
    },
    {
      id: 'fin.P6.c', affair: 'executive', phase: 6, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '涉农资金整合了一年，{amount}还趴在账上',
      body: '去年整合的涉农资金{amount}，到现在只支出三成。项目库里一半的项目连设计都没做，{dept}说「整合的时候没跟我们商量」。上级要一份责任说明：谁定的盘子、谁拖的进度。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核整合责任并依法调整闲置资金：把整合决策到实施的责任链一段段理清，闲置资金调到成熟项目上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期盘活成熟涉农项目：先将依法可调资金转真实可做项，未成熟部分申请顺延或收回，接受本年支出仍不满" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交整合决策到实施复核：如实列各环卡点，待有权机关认定责任再报告" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "单推实施部门责任：不查整合时未协商与未做设计事实，把闲置全写给{dept}" }
      ]
    },

    /* --- D6 补充（分管：整改、追责）--- */
    {
      id: 'fin.D6.e', affair: 'clerical', phase: 6, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的绩效评价连续两年「中」，明年要压预算',
      body: '评价结果出来，{dept}的{subject}资金连着两年只有「中」，按挂钩办法要压减下年预算{amount}。{dept}的负责人带着一叠材料来找你：钱一压项目就停，停了以后测评更差。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法执行绩效挂钩并列整改目标：按结果压减，把整改清单和一年期目标写进预算说明，达标次年恢复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按规则允许的分期压减方案：仅在挂钩办法允许时分年度调整，不允许则照执行，以服务连续性换取较慢压支" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交绩效压减争议审核：附评价证据与项目停摆影响，待有权部门审定是否依法调整" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改评价等级躲预算压减：为关系部门把中等改高分，架空挂钩办法" }
      ]
    }
  ].map(function (t) {
    if (t.id === 'fin.E3.a') {
      t.variants = {};
      ['D', 'M'].forEach(function (role) {
        var opts = t.opts.map(function (o) { return Object.assign({}, o); });
        opts[0].text = '在已批准预算和授权内安排资金：核对可压减额度与合法筹资条件，排除违规垫资，权限外事项提交政府集体审议';
        opts[1].text = '在已批准预算内缩小本期安排：先保障必要部分，其余按法定程序另报，接受整体完工延后';
        t.variants[role + '@gov'] = { phase: role === 'D' ? 2 : 3,
          affair: 'executive', size: t.size, title: t.title,
          body: '项目资金安排已经进入财政审核。已批准预算与授权范围内的支出可以落实，超出额度的筹资和调整须报有权机关。申请方希望整体推进，现有财力只能覆盖部分任务，你须核定可执行安排与需另报事项。',
          slots: t.slots, opts: opts };
      });
    }
    return t;
  }), 'fin');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
