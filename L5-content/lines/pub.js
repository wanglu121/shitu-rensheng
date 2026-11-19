/* ============================================================================
 * L5-content/lines/pub.js —— 条线「公安」（政法口）
 * ----------------------------------------------------------------------------
 * 19 个合法格 × 1 张（外务）＋ 8 张内务（scope:'internal'）＝ 27 张。
 * 这条线的味道：先定性、再定责；程序不能错；出了事要倒查。
 * 大量事情是同一句问话的变体——「证据够不够、手续全不全、要不要立案/拘人/放人」。
 * 口径：模板不写数值，只写「谁、卡在哪、为什么现在必须办、三个选项分别什么档」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'pub',
    name: '公安',
    tier: '核心',
    depts: ['县公安局', '市公安局', '省公安厅'],
    clusters: ['justice', 'urban', 'transport', 'livelihood', 'statistics', 'office_affairs'],
    note: '公安口：治安与刑事办案、执法监督、警务保障、队伍管理、信访维稳、道路交通安全；本线只办本口的事，涉检法程序与纪检处理一律移交'
  });

  ST.content.addTemplates([

    /* ======================= C 科员／经办 ======================= */

    /* --- C1 动议酝酿（科员：摸底下情、汇总线索）--- */
    {
      id: 'pub.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}线索底数，三天内要报',
      body: '上级部署{subject}专项行动，头一步要先报线索底数。你手上只有各派出所口头报来的数，有的说「大概十来起」，有的干脆没回。分管副局长明天要拿着这个数去开会。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '一家一家打电话核，把「大概」问成准数，没报的把原因一并写上' },
        { tier: 'good', mods: {}, text: '按各所报的数汇总，表下注一句「数据由各所提供」' },
        { tier: 'pass', mods: {}, text: '照上一轮的数填，把表头和日期改掉' },
        { tier: 'poor', mods: {}, text: '往大里报，显得我们摸排得细' }
      ]
    },

    /* --- C4 审批执行（科员：具体办结、补手续）--- */
    {
      id: 'pub.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '人已经关进去了，案卷还差两页',
      body: '昨晚抓的一起{subject}，人连夜送进去了，行政拘留的手续还差一份告知笔录。办案民警说当时人闹得厉害，「先关进去再说」，让你今天把卷补齐。法制那边下午来抽查。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把人提出来重新告知签字，笔录里如实写清当时没做、为什么没做' },
        { tier: 'good', mods: {}, text: '手续补齐，情况说明如实写，报法制备一份' },
        { tier: 'pass', mods: {}, text: '让民警补签一份笔录，日期照当天填' },
        { tier: 'poor', mods: {}, text: '先空着交上去，抽到了再说' }
      ]
    },

    /* --- C5 要素与资金配置（科员：报账、核拨材料）--- */
    {
      id: 'pub.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{amount}的装备款，票和单子对不上',
      body: '装备部门报来{amount}的{subject}采购款，其中两批执法记录仪的发票金额和验收单差着一截。经办人说是「含了配件」，配件单子还没开。这笔钱这个月不结，明年预算就要核减。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '让他们把合同、验收单、配件清单凑齐，差额逐笔写清再报' },
        { tier: 'good', mods: {}, text: '让他们出一份情况说明附在凭证后面，先报上去' },
        { tier: 'pass', mods: {}, text: '按发票金额入账，配件的事后面再补' },
        { tier: 'poor', mods: { overreach: true }, text: '让供货方重开一张票，把数对上再说' }
      ]
    },

    /* --- C7 结果回写（科员：台账、系统、数据一致性）--- */
    {
      id: 'pub.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案卷评查的数，和系统里对不上',
      body: '季度案卷评查，纸面台账记着评查{subject}若干卷，执法办案系统里导出来的数少了一截。法制大队的解释是「有些是补录的」。上级这个月要抽查数据一致性。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '两套数逐卷对，差额列出来，补录的写明是谁、为什么补' },
        { tier: 'good', mods: {}, text: '以系统数为准，纸面台账同步改过来' },
        { tier: 'pass', mods: {}, text: '按台账报，备注一句「系统补录未同步」' },
        { tier: 'poor', mods: {}, text: '挑个整数填上，反正没人真去逐卷数' }
      ]
    },

    /* ======================= D 分管副职 ======================= */

    /* --- D1 动议酝酿（分管：要不要立项整治）--- */
    {
      id: 'pub.D1.a', affair: 'service', phase: 1, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}那条街，要不要搞专项整治',
      body: '{place}的{subject}群众反映了大半年，派出所查过几次，抓了放、放了抓。现在所里提议搞三个月专项整治，要抽人、要经费，还得跟街道打招呼。也有人说「一阵风过去还是老样子」。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '先摸清是谁在撑腰、为什么反复，再定整治范围从哪儿下刀' },
        { tier: 'good', mods: {}, text: '同意整治，压到一个月，先试一轮再评' },
        { tier: 'pass', mods: {}, text: '不专门立项，让派出所按日常巡查办' },
        { tier: 'poor', mods: {}, text: '立个大项，挂个「百日行动」的名，声势先做出来' }
      ]
    },

    /* --- D2 前置把关（分管：立不立案、拘不拘人）--- */
    {
      id: 'pub.D2.a', affair: 'supervisory', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '这个案子立不立，法制把球踢给你',
      body: '一起{subject}的报案，派出所初查后认为「达不到立案标准」，被害人连着来了三趟，话里话外说对方「有人」。法制大队的审核意见写的是「建议不予立案」，可证据目录里少着两份关键询问笔录。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '让派出所把两份笔录补齐，够不够立案按证据说话，不按谁来说话' },
        { tier: 'good', mods: {}, text: '退回补充调查，暂不作出不予立案决定，时限内给答复' },
        { tier: 'pass', mods: {}, text: '按法制意见不予立案，书面告知被害人，留好送达回证' },
        { tier: 'poor', mods: { overreach: true }, text: '先压着，不立也不出具不予立案通知书，等她不再来' }
      ]
    },

    /* --- D4 审批执行（分管：督办、卡在什么环节）--- */
    {
      id: 'pub.D4.a', affair: 'clerical', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{org}的案子卡在鉴定上，人在里面等着',
      body: '{org}报的{subject}案，嫌疑人已经羁押，关键的价格鉴定迟迟出不来。鉴定机构说材料不全，办案单位说材料早给了。羁押期限一天天近，检察院那边已经在问进度。',
      slots: { org: { kind: 'org' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把办案单位和鉴定机构叫到一张桌上，当面把材料清单对完' },
        { tier: 'good', mods: {}, text: '先依法办延期手续，同步催鉴定，两头都留痕' },
        { tier: 'pass', mods: {}, text: '等鉴定出来再说，反正期限还没到' },
        { tier: 'poor', mods: {}, text: '让办案单位自己想办法，「别什么事都往上报」' }
      ]
    },

    /* --- D5 要素与资金配置（分管：经费、装备、辅警）--- */
    {
      id: 'pub.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '辅警工资和装备钱，只够保一头',
      body: '今年{amount}的警务保障经费，辅警工资缺口和{subject}装备更新只能保一样。辅警已经两个月没按时发，有人递了辞职；装备那边是上级考核的硬指标。财政说「再挤一挤」，你算过，挤不出来。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '保工资，装备分两年更新，缺口如实报政府和上级，把账摊开' },
        { tier: 'good', mods: {}, text: '工资优先，装备只保必需几项，写报告申请追加' },
        { tier: 'pass', mods: {}, text: '两头各压一点，先把这个季度过掉' },
        { tier: 'poor', mods: { corrupt: true }, text: '让供货方先把装备送来，钱走明年的账，中间「表示表示」' }
      ]
    },

    /* --- D6 监督问责（分管：执法监督、案件评查）--- */
    {
      id: 'pub.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '评查查出三本案卷有问题，要动人了',
      body: '执法监督评查，{dept}有三本案卷被定为瑕疵，其中一本是{person}办的，程序上确实漏了告知。评查组建议通报，{person}找上门，说「所里都这么办，凭什么只点我」。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '通报照发，同类问题在全所统一改，别只罚一个人' },
        { tier: 'good', mods: {}, text: '通报，责令限期整改，个人这一档不再追究' },
        { tier: 'pass', mods: {}, text: '内部提醒一次，不上通报' },
        { tier: 'poor', mods: {}, text: '把这三本从评查名单里拿掉，名单重打一份' }
      ]
    },

    /* ======================= E 常务副职 ======================= */

    /* --- E2 前置把关（常务：跨口协调、先把口径对上）--- */
    {
      id: 'pub.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '重点人员管控名单，两个部门对不上',
      body: '精神障碍患者肇事肇祸的管控名单，卫健给的和公安在册的差着十几个人。{place}上周刚出过一起，家属说「早就报过社区」。街道说人已经不在辖区住，谁都不认这个账。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '三家坐下来逐人核对，人户分离的单列出来，一个一定责任人' },
        { tier: 'good', mods: {}, text: '以公安在册为准，差额反馈卫健限期核查，结果报回来' },
        { tier: 'pass', mods: {}, text: '各自按自己的名单管，出了事再说' },
        { tier: 'poor', mods: {}, text: '把两份名单合到一起先报上去，具体是谁不管' }
      ]
    },

    /* --- E3 决策拍板（常务：突发处置、当场定方案）--- */
    {
      id: 'pub.E3.a', affair: 'service', phase: 3, roles: ['E'], size: 1.5, cluster: 'transport',
      source: 'people', urgency: 2, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '渣土车又撞了人，方案今晚要定',
      body: '{place}一个月里第二起{subject}事故，死者家属在交警队门口坐着。交警提的方案是全线禁行三个月，交通和住建说工地等不起。网上已经在传「罚了款就放车」。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「限时定线＋源头装载监管」，禁不禁按路段分，同步查通风报信的' },
        { tier: 'good', mods: {}, text: '先禁行重点路段，工地运输错峰，方案报政府备案' },
        { tier: 'pass', mods: {}, text: '按常规整治，加派警力查一个月' },
        { tier: 'poor', mods: {}, text: '先把网上的帖子压下去，整治方案慢慢来' }
      ]
    },

    /* --- E5 要素与资金配置（常务：招录、采购、调剂）--- */
    {
      id: 'pub.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '辅警扩招{amount}人，条子递了一摞',
      body: '今年辅警扩招{amount}人的计划批下来了。招录方案还没定，打招呼的已经来了：有说亲戚孩子退伍没着落的，有说「某某领导过问一下」的。政治部来问你这口径怎么定。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '统一公开招考，条件、分数、名单全程公示，谁打招呼都回一句「按分数来」' },
        { tier: 'good', mods: {}, text: '公开招考，面试考官随机抽，回避条款写进方案' },
        { tier: 'pass', mods: {}, text: '公开招考，个别「情况特殊」的放到末尾几名' },
        { tier: 'poor', mods: { corrupt: true }, text: '留几个名额做机动，谁的面子都给一点' }
      ]
    },

    /* --- E7 结果回写（常务：考核排名、数据说明）--- */
    {
      id: 'pub.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '平安建设考核排名，我们掉到中游',
      body: '年度{subject}考核，市里排下来我们在中游。{dept}说「是上级改了计分口径」，你让人把去年的表调出来一比，发现有一项是我们自己的数据报漏了。排名文件已经发了。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把漏报的补上，书面说明原因，该改的改、改不了的认' },
        { tier: 'good', mods: {}, text: '内部把漏报的环节查清，明年口径提前跟考核办对接' },
        { tier: 'pass', mods: {}, text: '认了这个排名，会上解释一句就过去' },
        { tier: 'poor', mods: {}, text: '把责任推给上级改口径，会上照这个说法讲' }
      ]
    },

    /* ======================= M 行政正职 ======================= */

    /* --- M3 决策拍板（正职：签、定、担责）--- */
    {
      id: 'pub.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '涉企案子要不要动人，招商那边在等话',
      body: '老板{person}涉嫌{subject}，办案单位报上来要采取强制措施。招商部门连夜找过来：这家企业手上压着{amount}的订单，人一进去，上下游都得停。检察院说「你们自己定」。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '依法办，同步把企业生产经营的衔接方案做出来，一并报上级备案' },
        { tier: 'good', mods: {}, text: '依法采取措施，对企业说明情况，稳住生产和工人' },
        { tier: 'pass', mods: {}, text: '让办案单位按程序报，你不表态' },
        { tier: 'poor', mods: { overreach: true }, text: '先别抓，等这单生意做完再说' }
      ]
    },

    /* --- M5 要素与资金配置（正职：大盘子、基建、编制）--- */
    {
      id: 'pub.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '派出所业务用房还差{amount}',
      body: '{place}三个派出所还在用八十年代的老楼，其中一个已经鉴定为危房。新的业务用房预算{amount}，上级补一部分，缺口要本级配套。财政说「今年真没钱」，政法委说「再拖要出人命」。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '分三年实施，先改危房那一个，缺口列入中期财政规划' },
        { tier: 'good', mods: {}, text: '今年先开工一个，其余列入明年预算，写清时序' },
        { tier: 'pass', mods: {}, text: '打报告向上要，要到就干，要不到再说' },
        { tier: 'poor', mods: {}, text: '先立个项把牌子挂上，钱的事以后再说' }
      ]
    },

    /* --- M6 监督问责（正职：出事倒查、对外表态）--- */
    {
      id: 'pub.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '办案区里人没了，倒查组明天到',
      body: '昨晚一名{subject}嫌疑人在办案区突发疾病，送医后没救回来。监控有一段是黑的，值班的{person}说「当时去上厕所了」。家属已经在门口拉横幅，上级倒查组明天到。',
      slots: { subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '主动封存全部卷宗和监控，配合倒查，该担的责不推' },
        { tier: 'good', mods: {}, text: '成立内部核查组，先把事实查清，对外统一口径' },
        { tier: 'pass', mods: {}, text: '等上级倒查组来了再说，先稳住家属' },
        { tier: 'poor', mods: {}, text: '先把责任归到当班民警一个人头上，对外说「个人失职」' }
      ]
    },

    /* ======================= P 委员会中央主席 ======================= */

    /* --- P2 前置把关（主席：议干部、上会前把关）--- */
    {
      id: 'pub.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '派出所长的人选，两个人争得厉害',
      body: '{place}派出所所长空缺两个月，局里报上来两个人：一个是业务尖子，办案硬，跟街道关系僵；一个老成，人缘好，{subject}这块却没干过。提名材料写的是「均符合条件」。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '两个人各谈一次，把「这个岗位眼下最要紧的是什么」说透，再定' },
        { tier: 'good', mods: {}, text: '按程序考察，把两人长短都写进材料，上会一起摆' },
        { tier: 'pass', mods: {}, text: '按局里报的第一名人选走程序' },
        { tier: 'poor', mods: {}, text: '谁打招呼多就定谁，反正都符合条件' }
      ]
    },

    /* --- P3 决策拍板（主席：定盘子、定方向）--- */
    {
      id: 'pub.P3.a', affair: 'executive', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '平安建设怎么干，两个方案摆在桌上',
      body: '政法委提了个「大合成」方案：把综治、信访、网格全并进公安指挥中心，见效快，但要动机构，新增{amount}的系统和人员经费；另一个方案是「各管一摊、数据打通」，慢，但不动人。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先数据打通，机构不动，跑一年看效果再谈合并' },
        { tier: 'good', mods: {}, text: '上「大合成」，但分两步：先并指挥，后并机构' },
        { tier: 'pass', mods: {}, text: '两个方案都上会，会上比较，你听多数' },
        { tier: 'poor', mods: {}, text: '直接定大合成，不动机构显得没魄力' }
      ]
    },

    /* --- P6 监督问责（主席：巡察整改、责任划分）--- */
    {
      id: 'pub.P6.a', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '巡察说我们「执法随意」，整改要见人',
      /* 2026-11-20：{dept}/{subject} 原走通用词表，公安局长会读到
       * 「巡察反馈县财政局存在人民调解问题」——部门与事项双双串线。
       * 此件是本系统巡察反馈的自指事件，两个槽写死为本系统执法口径。 */
      body: '巡察反馈县局存在执法不规范问题，举了两个例子：一起该拘没拘，一起不该罚罚了。整改报告要写「对相关责任人作出处理」，可两个案子的经办人，一个已调走、一个快退休。',
      slots: {},
      opts: [
        { tier: 'great', mods: {}, text: '案子逐起复查纠正，责任人按当时情形分类处理，制度上补一道审核' },
        { tier: 'good', mods: {}, text: '复查纠正，责任人诫勉谈话，审核环节补上' },
        { tier: 'pass', mods: {}, text: '写「已对相关人员批评教育」，案子不动' },
        { tier: 'poor', mods: {}, text: '把两个例子说成「个别现象」，整改报告照模板抄' }
      ]
    },

    /* ======================= 内务（scope: internal）======================= */
    /* 部门自己的事：文件、会、报表、公章、值班、档案、分工、作风。
     * 一律 size 0.5，角色只挂 C/D。 */

    {
      id: 'pub.C1.b', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专项行动方案改到第四稿，口径还对不上',
      body: '上级要报{subject}专项行动方案，副局长口头说了几条，你写成稿；科长改一遍，说「再硬一点」；副局长看了又说「别太硬，注意分寸」。明天就要报上去，两个版本的处罚口径根本对不上。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两处口径单独列出来，找副局长当面定，定完在稿上标一笔' },
        { tier: 'good', mods: {}, text: '按后一版改，前一版的说法留作附注' },
        { tier: 'pass', mods: {}, text: '按最稳妥的写法模糊处理，谁看都挑不出错' },
        { tier: 'poor', mods: {}, text: '两个版本都存着，明天报哪版看谁在办公室' }
      ]
    },
    {
      id: 'pub.C4.b', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '介绍信要盖公章，人已经等在门口',
      body: '{dept}的同志来开{subject}的介绍信，说要今天就送到。公章的规定是「见审批单用印」，审批单还在副局长那儿没签。对方说「领导电话里已经同意了」，车就停在楼下。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '打电话跟副局长确认，把审批单补签了再盖，多等十分钟的事' },
        { tier: 'good', mods: {}, text: '先盖，让对方下午把审批单送回来，登记本上写清' },
        { tier: 'pass', mods: {}, text: '让他明天再来，规定就是规定' },
        { tier: 'poor', mods: { overreach: true }, text: '反正都同意了，先盖上，单子回头再补' }
      ]
    },
    {
      id: 'pub.C5.b', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '值班室的被褥和热水器，钱从哪儿出',
      body: '值班室四个人轮班，被褥发霉，热水器坏了半个月。{amount}的零星采购该走哪个科目没人说得清，财务说「没这项预算」，办公室说「先垫上」。今晚还有人值班。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '查清该走哪个科目，补一笔小额采购计划，热水器一并报了' },
        { tier: 'good', mods: {}, text: '先从办公经费里挤，票据留好，年底一并说明' },
        { tier: 'pass', mods: {}, text: '让大家自己带被褥，热水器再等等' },
        { tier: 'poor', mods: {}, text: '让值班的自己凑钱买，报销的事以后再说' }
      ]
    },
    {
      id: 'pub.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '去年的案卷堆在储藏室，检查要抽',
      body: '{subject}的案卷按规矩要一案一卷归档，现在储藏室里堆着几箱，编号乱着，有的缺送达回证。档案室说「你们整理好再交」，下周上级来抽查。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按案号重排，缺的回证找经办人补，另列一张缺件清单' },
        { tier: 'good', mods: {}, text: '按现有顺序装盒编目，缺件逐本登记' },
        { tier: 'pass', mods: {}, text: '挑几本整齐的摆前面，其余的锁进柜子' },
        { tier: 'poor', mods: {}, text: '让实习生照着编号贴一贴，反正抽不到' }
      ]
    },
    {
      id: 'pub.D1.b', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '科室职责要重划，谁都不想接信访',
      body: '局里要调整内设科室分工，{subject}这块要从甲科划到乙科。乙科科长说「我们人本来就少」，甲科说「这块本来就不该我们管」。方案在你手上，下周一上会。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把这块一年到底多少活摸清，按工作量划，连人带事一起调' },
        { tier: 'good', mods: {}, text: '按方案划过去，给乙科补一个人' },
        { tier: 'pass', mods: {}, text: '先划事不划人，跑半年再看' },
        { tier: 'poor', mods: {}, text: '谁叫得响就留给谁，方案先不改' }
      ]
    },
    {
      id: 'pub.D4.b', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专项行动要抽人，各所都说抽不出',
      body: '{subject}专项行动要抽三十人集中办公，各所报上来的名单，一半是刚来的新警，一半是「身体不好」的老同志。行动下周启动，指挥部几个位子还空着。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按各所实有警力定比例，抽谁由所里定但要报备，指挥部从机关抽' },
        { tier: 'good', mods: {}, text: '按名额硬抽，名单公示，抽到谁是谁' },
        { tier: 'pass', mods: {}, text: '先从机关凑，不够再往所里压' },
        { tier: 'poor', mods: {}, text: '谁报谁算，到时候不够再临时调' }
      ]
    },
    {
      id: 'pub.D5.b', affair: 'clerical', phase: 5, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '考核报表要报战果，各所报的数太整齐',
      body: '季度{subject}考核报表，八个所报的查处数整齐得像商量过。你翻了下接处警记录，有两个所的数对不上。考核排名下周出，报高了要核查，报低了挨批。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '拿接处警记录和案卷两头核，核不实的退回去重报' },
        { tier: 'good', mods: {}, text: '按各所报的报，附一句「数据待核」' },
        { tier: 'pass', mods: {}, text: '取个中间数，别太扎眼' },
        { tier: 'poor', mods: {}, text: '往高里报，反正核查也查不到这么细' }
      ]
    },
    {
      id: 'pub.D6.b', affair: 'deliberative', phase: 6, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '有人反映值班民警上班时间不在岗',
      body: '一封匿名信转到你手上，说{place}派出所值班民警下午常不在岗，去隔壁打牌。信里点了两个人的名字，其中一个是你带过的。纪检问「要不要查」，话没说完就看着你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '不打招呼去查两次，查实了按纪律办，查不实也给本人说清楚' },
        { tier: 'good', mods: {}, text: '让督察队去查，你回避，结果报组委会' },
        { tier: 'pass', mods: {}, text: '找本人谈一次，让他注意，信先存着' },
        { tier: 'poor', mods: {}, text: '会上泛泛提一句「值班纪律要抓」，不点名' }
      ]
    },

    /* ================== M2-6 补充变体：D2 补 1 张，E/M/P 补 12 格 ================
     * 口径与全篇一致：不写数值，只写「谁、卡在哪、为什么现在必须办」。
     * 注意 id 不与 pub-more.js 撞（那边已占到 C1.e / C4.f / C5.f / D6.d 等）。 */

    /* --- D2 前置把关 · 变体 d（技术手段用不用）--- */
    {
      id: 'pub.D2.d', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{dept}要上技术手段，手续只到一半',
      body: '一起{subject}的线索，网安说常规调证太慢，要申请调取电子数据并布控。审批表上的案由眼下只到「有犯罪嫌疑」，而技术手段的批准权在上一级，报上去还得说明「为什么非用不可」。被害人一天三个电话，专案组都在等这张表。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按权限报上级审批，把「常规手段已穷尽」写实，批不下来就走常规调证' },
        { tier: 'good', mods: {}, text: '一边报审批，一边把常规调证先做起来，两条腿走' },
        { tier: 'pass', mods: {}, text: '材料报上去，批不批是上级的事，你只管签字' },
        { tier: 'poor', mods: { overreach: 1 }, text: '案由往重里写，材料套上一批的样式，先把批文拿到手' }
      ]
    },

    /* --- E2 前置把关 · 变体 b（醉驾血样送检时限）--- */
    {
      id: 'pub.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '醉驾的血样，送检超了时限',
      body: '一批{subject}案件，{dept}的血样从提取到送检普遍超过规定时限，鉴定机构说「这样出的报告庭上要被打掉」。检察院已经退了两本卷。交警说流程一直这么走——一批攒够了才送一次，鉴定那边一周只收两天。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐案核时限，超时的如实说明并依法补正，跟鉴定机构定下按日送检' },
        { tier: 'good', mods: {}, text: '抽样核一遍，超时的出一份情况说明附卷，送检改成每周两次' },
        { tier: 'pass', mods: {}, text: '先按现有材料报，检察退了再逐案补' },
        { tier: 'poor', mods: {}, text: '把卷里的送检日期统一改到时限内，反正没人去调血样保管记录' }
      ]
    },

    /* --- E2 前置把关 · 变体 c（合适成年人到场）--- */
    {
      id: 'pub.E2.c', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '讯问未成年人，合适成年人没到场',
      body: '一起{subject}案的嫌疑人十七岁，法定代理人联系不上，讯问做了两个小时才发现「合适的成年人」没安排。检察官说这份笔录将来要按非法证据排除。局里问了问，几个所都没有名册，抓瞎时就让值班的辅警坐旁边。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '这份笔录不用，按程序重做；同时跟团委、教育、妇联建一份合适成年人的名册和轮值表' },
        { tier: 'good', mods: {}, text: '停问，等合适成年人到场重新做过，卷里说明前后经过' },
        { tier: 'pass', mods: {}, text: '让监护人补签一份追认，笔录留着，看检察认不认' },
        { tier: 'poor', mods: {}, text: '就让这份笔录过，把讯问时长的记录改短一点' }
      ]
    },

    /* --- E3 决策拍板 · 变体 b（一条谣言引来的聚众）--- */
    {
      id: 'pub.E3.b', affair: 'supervisory', phase: 3, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一条谣言，几百人堵在{place}派出所门口',
      body: '网传{place}有人拐卖儿童，一段拼接的视频转发过万。半夜几十人围到派出所门口要人，天亮前聚到几百人。网安查出发帖的是本地一个营销号，街道干部说「先把人放出来给大家看看」，现场已经有人开始拍视频。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '由所长当众把核查事实讲清、放监控，同步走官方渠道发通报，造谣的依法处理' },
        { tier: 'good', mods: {}, text: '先公布事实稳住现场，通报当天发，造谣账号固定证据后处理' },
        { tier: 'pass', mods: {}, text: '先把人劝散，通报明天再发' },
        { tier: 'poor', mods: {}, text: '抓几个转发最多的先顶一下，把场面压住' }
      ]
    },

    /* --- E3 决策拍板 · 变体 c（监所防汛转移）--- */
    {
      id: 'pub.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '暴雨灌进监区，在押人员得连夜转',
      body: '连夜暴雨，{place}看守所的监区一层进了水，配电房也泡了。要转到邻县看守所，一辆车一次只能拉十几个，路上两个小时，押解还得双人。检察那边要报备，家属的电话已经打进来了。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '分批转：先转重刑犯和病犯，逐批报检察备案，全程录像、双人押解，留守警力守配电房' },
        { tier: 'good', mods: {}, text: '全部转到邻县，路上加派警力，同步书面报检察' },
        { tier: 'pass', mods: {}, text: '先组织抽水，抽不完再考虑转' },
        { tier: 'poor', mods: {}, text: '临时关到派出所留置室，等水退了再送回去' }
      ]
    },

    /* --- E5 要素与资金配置 · 变体 b（监控运维费）--- */
    {
      id: 'pub.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '监控运维费欠了两年，探头黑了三分之一',
      body: '雪亮工程的运维合同到期两年没续，运维公司垫不起人工，{place}的探头黑了三分之一。上个月一起案子要调录像，正好是黑的那一片。今年{amount}的运维费在预算里排不上，财政让「分期」，公司说再不给钱就停服务。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把在网探头和黑屏探头逐点摸清，运维费列进明年刚性预算，合同重签带在线率考核' },
        { tier: 'good', mods: {}, text: '今年先按实际在线的点数付一部分，重点区域优先修' },
        { tier: 'pass', mods: {}, text: '让公司再垫一年，明年一起结' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '让公司免费维持着，你在别的项目上替他「打个招呼」' }
      ]
    },

    /* --- E5 要素与资金配置 · 变体 c（涉案财物场地）--- */
    {
      id: 'pub.E5.c', affair: 'executive', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '扣押的车和物堆在院子里，房东要锁门',
      body: '交警和刑侦扣押的车、涉案物品都堆在{place}一个临时院子里，租金欠了半年，房东说要锁门。涉案财物本该专库专管、出入库登记，现在账本只记到两年前。{amount}的场地和保管费，财政说「没这个科目」。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先清库建账，能返还的通知当事人领回；场地和保管费按涉案财物管理经费列预算' },
        { tier: 'good', mods: {}, text: '先付一部分租金保住场地，年底前把账清完' },
        { tier: 'pass', mods: {}, text: '跟房东商量再宽限几个月，账慢慢补' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '把几辆没人认领的车处理掉抵租金，账上不写' }
      ]
    },

    /* --- E7 结果回写 · 变体 b（如实立案）--- */
    {
      id: 'pub.E7.b', affair: 'supervisory', phase: 7, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '如实立案一查，往年压着的案子浮出来了',
      body: '上级搞如实立案专项，把接处警记录和立案登记一碰，{dept}有几百起该立未立。补录就要冲掉今年的破案率，不补明年核查还是过不去。数据进了系统就改不回来，报上去这一年的排名就定了。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '该补的全补，历年积压如实报，同时写清破案率下降的原因和整改办法' },
        { tier: 'good', mods: {}, text: '分批补录，先补被害人反复催的，其余列入计划按期补' },
        { tier: 'pass', mods: {}, text: '按上级口径只补近一年的，往年的先挂着' },
        { tier: 'poor', mods: {}, text: '把接处警记录里几条改成「咨询求助」，数就下来了' }
      ]
    },

    /* --- E7 结果回写 · 变体 c（满意度测评）--- */
    {
      id: 'pub.E7.c', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '安全感测评开了线上通道，要求「人人参与」',
      body: '全省群众安全感满意度测评开了线上投票，{dept}把「人人参与」的通知发到每个民警，两个所还建了群，教家属怎么投、哪个选项分高。去年我们的分数就是这么上去的，今年上级说发现刷票要倒扣，还要通报。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '不组织投票，把这一年真办成的事讲到社区和学校去，靠办事换票' },
        { tier: 'good', mods: {}, text: '组织宣传和回访，明确不搞刷票，短板也如实讲出去' },
        { tier: 'pass', mods: {}, text: '按上级要求转发通知，不额外动员' },
        { tier: 'poor', mods: {}, text: '建群组织家属亲友集中投票，把分数先做上去' }
      ]
    },

    /* --- M3 决策拍板 · 变体 b（涉黑企业动不动手）--- */
    {
      id: 'pub.M3.b', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'justice',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '线索指到{org}头上，动不动手',
      body: '专案线索指向{org}：老板{person}手下养着一帮人，多年垄断{subject}，被害人不敢报案。一动手，上下游几百人停摆，还有人说「他上面有人」。专案组在等你的话，一动就得动到底。',
      slots: { org: { kind: 'org' }, person: { kind: 'person' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '报上级批准后异地用警，动手前把外围证据和资金链固定死，涉「保护伞」的一并查' },
        { tier: 'good', mods: {}, text: '先固定外围证据，避开本地警力，按程序报批后收网' },
        { tier: 'pass', mods: {}, text: '先挂着，等上级统一部署' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '让人给{person}递句话，让他收一收，案子先压着' }
      ]
    },

    /* --- M3 决策拍板 · 变体 c（大型活动封路）--- */
    {
      id: 'pub.M3.c', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '演唱会散场，封不封{place}这条主干道',
      body: '周末{place}体育中心一场演唱会，主办方报的方案要封主干道两小时，沿线几十家商铺、两个小区出入口全断。主办方说「不封就散不出去」，公交公司说那天正好有夜班车，商户已经联名。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '不定全封：分批放行加远端分流，方案里写死应急通道和商铺告知，警力按人流分段布' },
        { tier: 'good', mods: {}, text: '封半幅、留一条应急通道，公交改线提前三天公告' },
        { tier: 'pass', mods: {}, text: '按主办方方案封路，出了事再说' },
        { tier: 'poor', mods: {}, text: '干脆不批封路，让他们自己想办法散场' }
      ]
    },

    /* --- M5 要素与资金配置 · 变体 b（智慧警务采购）--- */
    {
      id: 'pub.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{amount}的智慧警务系统，三家都说能建',
      body: '上级推智慧警务，{amount}的项目，三家集成商轮流来汇报，PPT 一个比一个漂亮，都说「能对接省厅平台」。局里懂技术的只有两个民警，系统建成什么样、验收谁说了算，没人说得清。招标公告下周发。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把需求清单和数据标准写死，按清单招标，验收请省厅和第三方参与' },
        { tier: 'good', mods: {}, text: '分两期建，一期只做数据打通，验收指标写进合同' },
        { tier: 'pass', mods: {}, text: '按上级推荐的那家走，先建起来再说' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '让熟人的公司中标，价格虚高一点，其余的你「协调」' }
      ]
    },

    /* --- M5 要素与资金配置 · 变体 c（办案管理中心改建）--- */
    {
      id: 'pub.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '办案区要改成办案中心，{amount}投进去值不值',
      body: '上级要求刑事案件一律进办案管理中心，{place}要改建，{amount}。法制说建起来能管住刑讯、管住跑风漏气；办案民警说「进中心走一套流程要四个小时，人手不够」。年底考核要看建成率，钱和人都得你定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '改建和流程再造一起做：进出只留一个口，同步给中心配值守警力，把人手一并解决' },
        { tier: 'good', mods: {}, text: '按标准改建，先把强制措施案件纳入，流程边跑边磨' },
        { tier: 'pass', mods: {}, text: '先挂块牌子应付考核，实际还在老办案区办' },
        { tier: 'poor', mods: {}, text: '旧楼刷一遍漆挂个牌子，验收时借邻县的现场给检查看' }
      ]
    },

    /* --- M6 监督问责 · 变体 b（执法视频上网）--- */
    {
      id: 'pub.M6.b', affair: 'supervisory', phase: 6, roles: ['M'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 2, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '执法视频传开了，通报今天要发',
      body: '一段民警在{place}执法的视频传开：当事人躺在地上，画面前半段没有，只有后半段。督察查了三天，事实是当事人先动手，但民警的执法用语确实不当。市里要求今天下班前发通报，网上的说法已经变成「警察打人」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '通报把事实、执法记录仪全段、处理结果一起公布，该处理的处理，不遮' },
        { tier: 'good', mods: {}, text: '通报事实和处理意见，完整视频交上级统一发布' },
        { tier: 'pass', mods: {}, text: '通报只写「正在调查」，等热度过去' },
        { tier: 'poor', mods: {}, text: '说成「断章取义」，先找人把帖子删了' }
      ]
    },

    /* --- M6 监督问责 · 变体 c（超期羁押纠正违法）--- */
    {
      id: 'pub.M6.c', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 2, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '检察发来纠正违法通知书，列了五起超期',
      body: '检察院就{subject}案件向我们发出纠正违法通知书，列了五起超期羁押，最长的拖了四十多天。原因一半在鉴定出不来，一半是我们自己忘了办延期。整改回复要你签字，签了就是认账，还得写清责任。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐案查原因、责任到人，建到期预警，如实回复检察' },
        { tier: 'good', mods: {}, text: '立刻办延期或变更措施，回复里认下问题、写清整改' },
        { tier: 'pass', mods: {}, text: '回复里写「客观原因造成」，不提责任人' },
        { tier: 'poor', mods: {}, text: '让办案单位把系统里的羁押起始日期往后改，别留痕' }
      ]
    },

    /* --- P2 前置把关 · 变体 b（提任人选家属经商）--- */
    {
      id: 'pub.P2.b', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '拟提任的{person}，爱人名下开着店',
      body: '委员会会要研究{person}提任{place}派出所教导员。考察材料干净，但有人反映他爱人名下有一家{org}，就开在他管的辖区。个人事项报告里没填这一项，{person}说「那是我爱人的事，我不知道」。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '让他如实补报个人事项，核清这家店是否在辖区内经营，核清再上会' },
        { tier: 'good', mods: {}, text: '上会时把这一项摆出来，先谈话提醒，再定提任与否' },
        { tier: 'pass', mods: {}, text: '让他补一句说明附在材料后面，照原样报' },
        { tier: 'poor', mods: {}, text: '材料原样报，反正是他爱人的事，与他无关' }
      ]
    },

    /* --- P2 前置把关 · 变体 c（法医缺口）--- */
    {
      id: 'pub.P2.c', affair: 'executive', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '全市只剩两名法医，进人的口子在编办',
      body: '{subject}的尸检已经排到两周后，在编法医只剩两个，一个明年退休。要引进一名，得编办给编、人社给岗、财政给钱，三家都说「道理通」，可谁也不先动。案子在等鉴定，家属在门口等答复。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把缺口折算成人均工作量报上去，先要一个编，人到岗后带徒弟，把梯队接上' },
        { tier: 'good', mods: {}, text: '走人才引进专项通道，编制先在局内调剂' },
        { tier: 'pass', mods: {}, text: '报个需求，等明年统一招录' },
        { tier: 'poor', mods: {}, text: '让现有两人加班顶着，报告里写「基本满足实战需要」' }
      ]
    },

    /* --- P3 决策拍板 · 变体 b（所队合一）--- */
    {
      id: 'pub.P3.b', affair: 'executive', phase: 3, roles: ['P'], size: 1.5, cluster: 'transport',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '交警中队并进派出所，还是各管各的',
      body: '上级推「所队合一」，让{place}的交警中队并进派出所，一套班子同时管治安和交通。合并后警力能打通，但两套考核、两套系统、两种排班都要重来。所长要人，中队长说「并进去就成了打杂的」，两个都来找你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, text: '先合署办公、不合账：考核各算各的，排班打通，跑一年看数据再谈合并' },
        { tier: 'good', mods: {}, text: '按上级要求合并，先并指挥调度和接处警，其余逐步' },
        { tier: 'pass', mods: {}, text: '报个合并方案上去，实际各干各的' },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '会上定合并，第二天挂牌，排班怎么排以后再说' }
      ]
    },

    /* --- P3 决策拍板 · 变体 c（非警务警情分流）--- */
    {
      id: 'pub.P3.c', affair: 'executive', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '110和12345的分流协议，签还是不签',
      body: '上面要求把开锁、漏水、噪音这类非警务警情分流到12345。协议一签，派出所的接处警量能降三成，考核数字立刻好看；可群众打了110被一挡，出了事谁担责？去年就有一起因为来回推诿，耽误了救人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '签，但把「紧急、涉人身安全」的单子留死口子，分流件一律回访' },
        { tier: 'good', mods: {}, text: '先试运行三个月，双线并轨，出问题能退回来' },
        { tier: 'pass', mods: {}, text: '先签了不实际推，等上级通报再说' },
        { tier: 'poor', mods: {}, text: '签完就把口子一关，非警务一概不接，让群众自己打12345' }
      ]
    },

    /* --- P6 监督问责 · 变体 b（一年投诉十一次）--- */
    {
      id: 'pub.P6.b', affair: 'service', phase: 6, roles: ['P'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}派出所一年被投诉十一次',
      body: '督察通报：{place}派出所一年被投诉十一次，都是态度生硬、推诿。所长说「民警就那么几个，天天连轴转」；投诉人里有两个是反复缠访的。要定责任，就得说清这到底是作风问题，还是人手问题。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐起调录音录像核事实，属实的整改到人，属缠访的依法说明，同时核该所警力' },
        { tier: 'good', mods: {}, text: '属实的一律谈话提醒，加一次不打招呼的暗访' },
        { tier: 'pass', mods: {}, text: '让所长写一份检查，会上念一念' },
        { tier: 'poor', mods: {}, text: '把两起缠访的挑出来当典型，证明投诉不实' }
      ]
    },

    /* --- P6 监督问责 · 变体 c（以罚代刑倒查）--- */
    {
      id: 'pub.P6.c', affair: 'executive', phase: 6, roles: ['P'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}案件里，八起是「以罚代刑」',
      body: '执法监督专项倒查发现，{dept}有八起{subject}案件本该刑事立案，最后作了治安处罚结案，其中三起当事人后来再犯。卷里的「情节轻微」是套话，审核栏上签过字的人有的已经提拔。要不要往下倒查，你定。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '八起逐案重审，该转刑事的转，责任按当时审核链条分层认，法制那里补一道复核' },
        { tier: 'good', mods: {}, text: '复查纠正，责任人诫勉谈话，今后此类案件一律法制把关' },
        { tier: 'pass', mods: {}, text: '报告里写「已整改」，案子不动' },
        { tier: 'poor', mods: {}, text: '把倒查范围缩到近半年，前面的「不再追溯」' }
      ]
    }

  ], 'pub');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
