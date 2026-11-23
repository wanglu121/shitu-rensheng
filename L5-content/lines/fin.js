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
        { tier: 'great', mods: {}, text: '把{dept}叫来逐项对，翻倍的部分要他们拿依据，说不清的先按上年基数报' },
        { tier: 'good', mods: {}, text: '让{dept}把翻倍的部分逐条写出测算说明，没依据的压掉，剩下的照报' },
        { tier: 'pass', mods: {}, text: '按他们的数报，附一句「待进一步核实」' },
        { tier: 'poor', mods: {}, text: '照抄去年的表，改个年份和日期交上去' }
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
        { tier: 'great', mods: {}, text: '把评审中心、{dept}和施工方叫到一张桌上对清单，能认定的先出一版结论' },
        { tier: 'good', mods: {}, text: '按合同价先拨进度款，评审结论出来再清算' },
        { tier: 'pass', mods: {}, text: '材料补齐再走，把退回意见原文转给{dept}' },
        { tier: 'poor', mods: {}, text: '让施工方自己去找评审中心，你这边先挂着不动' }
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
        { tier: 'great', mods: {}, text: '把保工资的缺口算成一笔明白账，连同{dept}的用款计划一起报给分管' },
        { tier: 'good', mods: {}, text: '先按保工资优先拨，让{dept}出个书面说明排队等' },
        { tier: 'pass', mods: {}, text: '按来文先后顺序走，谁先到先拨' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先给{dept}拨了，手续和指标后补，反正都是要给的' }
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
        { tier: 'great', mods: {}, text: '挑几个资金量大的项目抽查凭证，分数和材料对不上的退回去重填' },
        { tier: 'good', mods: {}, text: '按他们报的汇总，把「佐证不足」的项目单列一张附注' },
        { tier: 'pass', mods: {}, text: '照表汇总上报，备注「数据由项目单位自评」' },
        { tier: 'poor', mods: {}, text: '为了让排名好看，把几个低分的往上调一调' }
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
        { tier: 'great', mods: {}, text: '按「三保—续建—新增」排个序，把口子先亮给{dept}，让他们照这个报' },
        { tier: 'good', mods: {}, text: '按上年基数压减一点往下分，等编制通知下来再调' },
        { tier: 'pass', mods: {}, text: '让他们各自按需要报，汇总了再说' },
        { tier: 'poor', mods: {}, text: '谁来找得勤就先给谁透个数，先把人稳住' }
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
        { tier: 'great', mods: {}, text: '把拆迁那块单列，要项目单位补测算依据和户数，补齐再上会' },
        { tier: 'good', mods: {}, text: '总体放行，拆迁写成「按实结算、超支不补」，提请会上明确' },
        { tier: 'pass', mods: {}, text: '按报来的数上会，风险写在材料最后一段' },
        { tier: 'poor', mods: { overreach: 1 }, text: '跟项目单位说「数就按你们的报，会上我替你们解释」' }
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
        { tier: 'great', mods: {}, text: '如实报资金用途变更，同时报一个整改加回补的方案' },
        { tier: 'good', mods: {}, text: '验收材料按实际情况写，缺口部分申请从明年指标里补' },
        { tier: 'pass', mods: {}, text: '让{dept}把资料补齐先应付验收，钱的事挂着' },
        { tier: 'poor', mods: {}, text: '在验收表上签「资金足额到位、项目完成」' }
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
        { tier: 'great', mods: {}, text: '按评审分从高到低排，把三家的分差和三家的短板写成会议材料' },
        { tier: 'good', mods: {}, text: '报评审第一，另两家列入下一批储备，当面把话说清' },
        { tier: 'pass', mods: {}, text: '把名单往正职那里一推，让集体定' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '名额给打过招呼的那家，评审分「再核一核」' }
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
        { tier: 'great', mods: {}, text: '把超概算的每一笔对上合同和变更单，该补程序的补，该追责的写清' },
        { tier: 'good', mods: {}, text: '整改报告如实写，附一个分年消化的方案，先把账认下来' },
        { tier: 'pass', mods: {}, text: '按{dept}的稿子改两句签了，反正钱已经花了' },
        { tier: 'poor', mods: {}, text: '让{dept}把变更单的日期往前挪，凑成「先变更后施工」' }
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
        { tier: 'great', mods: {}, text: '当场把两边的项目清单对出来，重复的冲回一笔，定一个归口' },
        { tier: 'good', mods: {}, text: '会后拉两家对账，先把重复的指标收回，下次会上报告' },
        { tier: 'pass', mods: {}, text: '让两家各写一份情况说明，下次会上再说' },
        { tier: 'poor', mods: {}, text: '先把账做平，重复的部分挂着，等年底一并处理' }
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
        { tier: 'great', mods: {}, text: '把三个方案的钱、时限、后遗症列成一页纸，明确推荐一个并讲清代价' },
        { tier: 'good', mods: {}, text: '报两个可行方案，把选择权留给会上' },
        { tier: 'pass', mods: {}, text: '三个方案都列上，不作倾向' },
        { tier: 'poor', mods: {}, text: '挑一个听起来最省事的报，剩下的走一步看一步' }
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
        { tier: 'great', mods: {}, text: '报一个资金调整方案，把用不掉的指标调到能干的成熟项目上' },
        { tier: 'good', mods: {}, text: '按规定付合规的预付款，同时把开工时间倒排到周' },
        { tier: 'pass', mods: {}, text: '让{dept}自己想办法形成支出，你只盯进度表' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让{dept}找几家熟单位走一圈账，先把支出数做出来' }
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
        { tier: 'great', mods: {}, text: '数据照实，把「三保」保障和化债进度写成两条实打实的工作' },
        { tier: 'good', mods: {}, text: '数据照实，结构上把增长的部分往前放' },
        { tier: 'pass', mods: {}, text: '按上年模板套一份，换掉数字和标题' },
        { tier: 'poor', mods: {}, text: '把没完成的说成「正在推进」，把口径调一调' }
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
        { tier: 'great', mods: {}, text: '报「展期＋资产处置＋压减支出」的组合方案，把每种做法的合规边界写清' },
        { tier: 'good', mods: {}, text: '先走合规的展期路径，资产处置排到明年，如实上报缺口' },
        { tier: 'pass', mods: {}, text: '让平台公司自己去跟银行谈，政府不背书' },
        { tier: 'poor', mods: {}, text: '出一份「协调函」，让银行先展期，账面上先不体现' }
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
        { tier: 'great', mods: {}, text: '按项目成熟度和收益覆盖排，把两个项目的差距写成申报说明' },
        { tier: 'good', mods: {}, text: '报成熟的那个，另一个列入储备并当面说明原因' },
        { tier: 'pass', mods: {}, text: '两个都报上去，让上级去筛' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '额度给关系近的那个，收益测算「再调一调」' }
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
        { tier: 'great', mods: {}, text: '按规定移交，同时把全局的账户再清一遍，堵住同类问题' },
        { tier: 'good', mods: {}, text: '责令限期归并、追回资金，全局通报，不移交' },
        { tier: 'pass', mods: {}, text: '让{dept}自己整改，写个情况说明存档' },
        { tier: 'poor', mods: {}, text: '压下来，让检查组把这条从报告里拿掉' }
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
        { tier: 'great', mods: {}, text: '把三人的履历和近三年实绩拉出来，按程序提名单，会上充分讨论' },
        { tier: 'good', mods: {}, text: '先听各分管的意见，形成一个多数能接受的方案再上会' },
        { tier: 'pass', mods: {}, text: '让分管先提人选，你按程序走' },
        { tier: 'poor', mods: {}, text: '先跟其中一个透个底，让他提前准备' }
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
        { tier: 'great', mods: {}, text: '先保三保和刚性支出，可压的按「停、缓、压」列清单，会上逐项过' },
        { tier: 'good', mods: {}, text: '定一个总体压减比例，让各分管自己去落，落不下来再上会' },
        { tier: 'pass', mods: {}, text: '按上级要求的比例往下分，不点具体项目' },
        { tier: 'poor', mods: {}, text: '先砍几个不吵不闹的小项目，把数字凑够' }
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
        { tier: 'great', mods: {}, text: '按责任链条逐环节定责，该谁的就是谁的，同时把制度漏洞补上' },
        { tier: 'good', mods: {}, text: '按纪委的名单上会，对情节轻的提一句「以教育为主」' },
        { tier: 'pass', mods: {}, text: '让纪委按程序报，会上不表态' },
        { tier: 'poor', mods: {}, text: '把责任往具体经办身上压，把上面的人摘出来' }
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
        { tier: 'great', mods: {}, text: '把三份合成一份，条目落到能考核的动作和时间节点上' },
        { tier: 'good', mods: {}, text: '以写得最全的为主，补上今年的新提法' },
        { tier: 'pass', mods: {}, text: '挑一份改改交上去' },
        { tier: 'poor', mods: {}, text: '照去年的改个年份，反正没人细看' }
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
        { tier: 'great', mods: {}, text: '把两边的凭证号逐笔勾对，缺的那笔当天补记账' },
        { tier: 'good', mods: {}, text: '按国库的数报，附注差异原因和后续处理' },
        { tier: 'pass', mods: {}, text: '让{dept}今晚之前给个数，照他们的报' },
        { tier: 'poor', mods: {}, text: '差得不多，挑个数先报，下个月再说' }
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
        { tier: 'great', mods: {}, text: '让他去补开住宿证明和支付流水，有票的先报，其余挂起' },
        { tier: 'good', mods: {}, text: '按实际出差天数报，缺票部分写说明由分管签批' },
        { tier: 'pass', mods: {}, text: '让他自己把票找齐再来' },
        { tier: 'poor', mods: {}, text: '先压着，等下个月额度下来再说' }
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
        { tier: 'great', mods: {}, text: '按全年办件量和差错率拉个表，把标准和结果一起摊开' },
        { tier: 'good', mods: {}, text: '按票数定，会上说明理由' },
        { tier: 'pass', mods: {}, text: '让科长定，你签字' },
        { tier: 'poor', mods: {}, text: '把票数调一调，给{person}留一个' }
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
        { tier: 'great', mods: {}, text: '把台账按项目拆开，谁接哪几个当场写清，让他带一个月过渡' },
        { tier: 'good', mods: {}, text: '指定一个科先接，年底编制调整时再理顺' },
        { tier: 'pass', mods: {}, text: '让两个科长自己商量，商量好了报你' },
        { tier: 'poor', mods: {}, text: '先挂在{person}名下，人走了再说' }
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
        { tier: 'great', mods: {}, text: '把两个口径都列出来，统一到新口径重算一遍，附上口径说明' },
        { tier: 'good', mods: {}, text: '按新口径改正文，附表加注说明' },
        { tier: 'pass', mods: {}, text: '让起草的自己核一遍再送' },
        { tier: 'poor', mods: {}, text: '把附表撤掉，只报正文，省得对着看' }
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
        { tier: 'great', mods: {}, text: '直接打电话给缺签那家确认，能补签就等半小时，不能就出个情况说明' },
        { tier: 'good', mods: {}, text: '先盖，让对方当天把会签页补回来' },
        { tier: 'pass', mods: {}, text: '让他们把文留下，签完再来取' },
        { tier: 'poor', mods: { overreach: 1 }, text: '反正口头同意了，先盖上，签不签字后面再说' }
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
        { tier: 'great', mods: {}, text: '严格按标准列菜单和住宿，超出的自己想办法，一分不动专项' },
        { tier: 'good', mods: {}, text: '按标准接待，把三天的行程压成两天，人少待一天就少一天' },
        { tier: 'pass', mods: {}, text: '让办公室按老办法办，你不过问细账' },
        { tier: 'poor', mods: {}, text: '从项目经费里走一笔，账上做成会议费' }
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
        { tier: 'great', mods: {}, text: '当场把两家的文件摊开对口径，定一个出资主体和到账时限，会后出纪要' },
        { tier: 'good', mods: {}, text: '先按各半垫付把工程推起来，年底结算时再算账' },
        { tier: 'pass', mods: {}, text: '让两家各写一份意见，下次协调会再定' },
        { tier: 'poor', mods: {}, text: '先把钱挂在财政暂付款里，谁也别争，明年再说' }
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
        { tier: 'great', mods: {}, text: '把三套口径列成对照表逐项说明差异，按上级统计口径出一个数并附说明' },
        { tier: 'good', mods: {}, text: '按最严的口径报，有争议的部分单列一行' },
        { tier: 'pass', mods: {}, text: '按去年的口径报，差值写在附注里' },
        { tier: 'poor', mods: {}, text: '挑一个最好看的数报上去，反正上级不会逐笔核' }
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
        { tier: 'great', mods: {}, text: '暂停签约，组织复核评分依据，该废标就废标，结论一并公开' },
        { tier: 'good', mods: {}, text: '复核技术分，说得清的维持，说不清的重评该项后再定' },
        { tier: 'pass', mods: {}, text: '按程序回复质疑，签约照走，补一份评分说明' },
        { tier: 'poor', mods: { overreach: 1 }, text: '把评分表按质疑点倒回去改，改到说得通为止' }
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
        { tier: 'great', mods: {}, text: '先核灾情和抢修清单，按急需动用预备费，同时向上报灾情争取补助' },
        { tier: 'good', mods: {}, text: '先动一半，抢通为主，剩下的从部门预算里调' },
        { tier: 'pass', mods: {}, text: '让{dept}先干起来，钱按程序慢慢报' },
        { tier: 'poor', mods: {}, text: '按他们报的数全批，灾情要紧，程序以后再补' }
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
        { tier: 'great', mods: {}, text: '按保工资、保养老金的刚性和缺口比例排序，先保最紧的，其余给出到账时间' },
        { tier: 'good', mods: {}, text: '按缺口平均分，各家都先发一部分，剩下的三天内到' },
        { tier: 'pass', mods: {}, text: '按来文顺序调，谁先报先给' },
        { tier: 'poor', mods: {}, text: '先给打电话最勤的那个{place}，别的地方自己周转' }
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
        { tier: 'great', mods: {}, text: '当天办完指标调整，{days}内发放到位，同时把原因和到账时间向群众说明' },
        { tier: 'good', mods: {}, text: '先从可调剂指标里垫付发放，账务调整随后办' },
        { tier: 'pass', mods: {}, text: '让{dept}统一口径答复「正在办理」，等指标下来再说' },
        { tier: 'poor', mods: {}, text: '先不吭声，等有人来问再解释' }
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
        { tier: 'great', mods: {}, text: '按实际数报，把两笔没成交的原因、责任人和下一步时间表写清' },
        { tier: 'good', mods: {}, text: '按实际数报，附一句「预计明年一季度补上」' },
        { tier: 'pass', mods: {}, text: '按计划数报，备注「部分在办」' },
        { tier: 'poor', mods: {}, text: '把明年的处置提前记进今年，先把进度凑上去' }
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
        { tier: 'great', mods: {}, text: '追不回的逐笔给出证据和后续措施，制度整改写成可检查的事项' },
        { tier: 'good', mods: {}, text: '如实报追回情况，剩下的申请延期并说明原因' },
        { tier: 'pass', mods: {}, text: '按{dept}的稿子报，追不回的部分写得含糊一点' },
        { tier: 'poor', mods: {}, text: '把追回数按应追数报，剩下的挂在「正在追缴」' }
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
        { tier: 'great', mods: {}, text: '报缓建并按合规渠道筹钱，把已投资产盘活，决策过程如实报上级' },
        { tier: 'good', mods: {}, text: '缓建一部分标段，保民生和安全的先干完，其余等资金' },
        { tier: 'pass', mods: {}, text: '先挂着，让{org}自己想办法周转，政府不出面' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让{org}先垫上，签个回购协议，账面上不体现债务' }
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
        { tier: 'great', mods: {}, text: '先保工资和养老金，{project}的缺口如实上报申请调度，同时说明考核口径' },
        { tier: 'good', mods: {}, text: '先保工资，{project}压规模、分期干，主动向上说明' },
        { tier: 'pass', mods: {}, text: '两边各给一半，都别断，缺口月底再说' },
        { tier: 'poor', mods: {}, text: '先保考核项目，工资往后拖几天，反正往年也拖过' }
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
        { tier: 'great', mods: {}, text: '按「到期规模×风险等级」定公式，先算一遍给各{place}看，公开透明' },
        { tier: 'good', mods: {}, text: '主按到期规模分，风险高的另给一小块应急额度' },
        { tier: 'pass', mods: {}, text: '按各{place}上报的缺口比例分，谁报得多谁拿得多' },
        { tier: 'poor', mods: {}, text: '先紧着关系近的那个{place}，其余明年再说' }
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
        { tier: 'great', mods: {}, text: '按结果签约，把本地企业列进培育名单，用合规办法扶' },
        { tier: 'good', mods: {}, text: '按结果签约，向本地企业说明规则，鼓励参与后续标段' },
        { tier: 'pass', mods: {}, text: '让他们自己去跟中标方谈分包，政府不介入' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '在履约验收上卡一卡，逼中标方让出一块给本地企业' }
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
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, text: '按隐性债务问责规定处理，同时把政府出函的口子彻底堵死' },
        { tier: 'good', mods: {}, text: '通报整改、限期化债，对出函环节的责任人诫勉' },
        { tier: 'pass', mods: {}, text: '让{org}自己整改，情况报上级备案' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '把函说成「业务咨询」，压下去，别影响今年考核' }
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
        { tier: 'great', mods: {}, text: '交纪检和审计联合核，全县同类补贴一并比对，该追的追、该移送的移送' },
        { tier: 'good', mods: {}, text: '组织核查，先停发问题户，核实后追缴并在系统里加校验' },
        { tier: 'pass', mods: {}, text: '让{dept}自查，报个情况说明上来' },
        { tier: 'poor', mods: {}, text: '先把举报人安抚住，名单的事别扩散' }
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
        { tier: 'great', mods: {}, text: '定绩效管理闭环：预算前定目标、执行中监控、事后评价，评价结果与下年预算硬挂钩' },
        { tier: 'good', mods: {}, text: '先对重点项目做绩效评价，评价结果作为预算调整依据' },
        { tier: 'pass', mods: {}, text: '把绩效表发给各{dept}，让他们自己评自己' },
        { tier: 'poor', mods: {}, text: '建个名义体系，绩效打分走个过场，预算照旧' }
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
        { tier: 'great', mods: {}, text: '定常态监督机制：预算编制、执行、决算全链条有监督，重点资金按季核查，问题台账销号管理' },
        { tier: 'good', mods: {}, text: '先把重点资金和拨付环节纳入常态监督，其余分步覆盖' },
        { tier: 'pass', mods: {}, text: '维持审计倒查做法，发现问题再处理' },
        { tier: 'poor', mods: {}, text: '监督机制写个文件，实际还是靠事后倒查' }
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
        { tier: 'great', mods: {}, text: '先定准入标准（负债率、现金流、项目合规），按标准筛，名单动态调整' },
        { tier: 'good', mods: {}, text: '只把主业清晰、有现金流的放进去，其余观察一年' },
        { tier: 'pass', mods: {}, text: '让财政和{dept}先提一版，会上过一遍就行' },
        { tier: 'poor', mods: {}, text: '谁催得紧就先放谁，名单以后再收' }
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
        { tier: 'great', mods: {}, text: '按实际口径报，把两个{place}的调度情况写成专报一并上报，附整改措施' },
        { tier: 'good', mods: {}, text: '按实际报，附一句「已通过调度保障发放」' },
        { tier: 'pass', mods: {}, text: '按能保障发放的口径填「已保障」，细账留在本地' },
        { tier: 'poor', mods: {}, text: '把调度资金算成正常支出，数字就上去了' }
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
        { tier: 'great', mods: {}, text: '先保供水供气，园区那家走债务重组和资产处置，同步向上报告风险' },
        { tier: 'good', mods: {}, text: '两家各给一部分先过桥，剩下的靠展期谈，谈不成再报' },
        { tier: 'pass', mods: {}, text: '让两家各自去跟银行谈，政府只协调不出钱' },
        { tier: 'poor', mods: {}, text: '先救园区那家，水气让{place}自己想办法' }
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
        { tier: 'great', mods: {}, text: '按急难愁盼和受益人数排序，依据公开，落选的写清明年的安排' },
        { tier: 'good', mods: {}, text: '先保安全和基本民生类，其余按受益面排，留两个机动名额' },
        { tier: 'pass', mods: {}, text: '按各{dept}报的顺序过一遍，能干的先干' },
        { tier: 'poor', mods: {}, text: '挑几件好宣传的先干，剩下的挂在「持续推进」里' }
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
        { tier: 'great', mods: {}, attr: { sub: -2 }, text: '按违规发放处理，钱清退、责任分档，同时把全县津补贴口径统一核一遍' },
        { tier: 'good', mods: {}, text: '清退违规部分，决策人诫勉、经办人批评教育，书面报上级' },
        { tier: 'pass', mods: {}, text: '让{dept}自己整改，退一部分，写个检查' },
        { tier: 'poor', mods: {}, text: '把发放名目改成「绩效奖励」，账面抹平了就不再提' }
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
        { tier: 'great', mods: {}, text: '把整合决策到实施的责任链一段段理清，闲置资金调到成熟项目上' },
        { tier: 'good', mods: {}, text: '如实报进度和原因，责任写到环节不写到人，附调整方案' },
        { tier: 'pass', mods: {}, text: '报一份「正在加快推进」的说明，数字往后挪一挪' },
        { tier: 'poor', mods: {}, text: '把责任推给{dept}，说是他们实施不力' }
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
        { tier: 'great', mods: {}, text: '按结果压减，把整改清单和一年期目标写进预算说明，达标次年恢复' },
        { tier: 'good', mods: {}, text: '分两年压减，今年先压一半，明年看整改情况再定' },
        { tier: 'pass', mods: {}, text: '约谈一次，压减往后拖，明年编预算时再说' },
        { tier: 'poor', mods: {}, text: '把评价结果改一改，别让它影响明年的盘子' }
      ]
    }
  ], 'fin');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
