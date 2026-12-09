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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清线索底数据实报送：一家一家打电话核，把「大概」问成准数，没报的把原因一并写上；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批报送已核线索：确认的线索先报，未确认和未回复所单列说明，按期限续报核实结果；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报底数待核情况：将口头数和缺报清单交分管负责人，请示统计口径及补报安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "夸大线索数量虚报摸排成绩：往大里报，显得我们摸排得细" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法纠正拘留告知遗漏：如实记录未履行告知的时间和原因，报法制审查拘留合法性，依法补救并追查责任；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟启动合法性复核再整理案卷：优先把拘留手续缺漏报法制核查，按处理意见办理人员和文书，档案整理随后完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告程序违法待审查：保留现有真实记录，列明告知缺失，申请法制审定补救措施，不倒签文书；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒签告知笔录掩盖程序违法：让办案民警补签并写成昨晚已告知，隐瞒实际遗漏" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核齐采购真实凭证再付款：让他们把合同、验收单、配件清单凑齐，差额逐笔写清再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分项支付已验收货款：确认合同内已验收且票单一致的设备款，配件及差额暂缓结算待核实；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回差额凭证待财务审查：将发票、验收单及缺失配件清单报财务，未经核实暂缓付款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "要求虚开发票抹平差额：让供货方改票凑数，不核实实际交付和配件支出" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐卷查清评查差额：两套数逐卷对，差额列出来，补录的写明是谁、为什么补；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分别报送已核数和待补录数：系统确认的先列正式统计，台账差额附清单待核，避免未经核实直接合并；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交评查统计复核：将两套记录及补录说明送法制审查，待统一口径后更正报表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造整数填报评查成果：挑个整数填上，反正没人真去逐卷数" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "查清反复原因开展治理：先摸清是谁在撑腰、为什么反复，再定整治范围从哪儿下刀" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩短整治周期先行试点：同意整治，压到一个月，先试一轮再评" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专项整治方案审议：报送警力、经费和街道协作需求，获审定前维持依法巡查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚设百日行动冒充治理：挂名造势却不查反复原因，以活动数量充当整治效果" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐关键证据依法决定是否立案：让派出所把两份笔录补齐，够不够立案按证据说话，不按谁来说话" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分线核查已有证据：现有线索继续核查，优先完成两份关键询问，在法定时限内形成可复核结论" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交不予立案意见复核：列明缺失证据和法制意见，请依法审查，不以缺材料直接拒绝报案" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "压住报案拒绝出具文书：先压着，不立也不出具不予立案通知书，等她不再来" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调鉴定材料并依法处理羁押期限：当面对清材料和责任期限，法定期限内依法完成鉴定或变更措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法申请延期并同步补足鉴定材料：先依法办延期手续，同步催鉴定，两头都留痕" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审查期限处置：将鉴定缺件、剩余期限及检察院询问报法制和主管负责人，依法申请延期或变更措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸鉴定协调责任任由羁押拖延：让办案单位自己想办法，「别什么事都往上报」" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保障工资并分年更新装备：保工资，装备分两年更新，缺口如实报政府和上级，把账摊开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保工资并缩减非必要装备采购：工资优先，装备只保必需几项，写报告申请追加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报预算缺口待审议：列清工资欠款、必需装备和追加需求，报政府研究资金安排，不擅自压减应付工资" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', advance: true, text: "违规赊购装备并收取好处：让供货方先把装备送来，钱走明年的账，中间「表示表示」" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一纠正同类程序问题：通报照发，同类问题在全所统一改，别只罚一个人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行重点整改与分级处理：依法纠正三本案卷，对轻微且已补救的责任作教育提醒，对严重失职依规追究" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评查结论复核：将遗漏告知事实和全所同类情况报法制及督察审核，按审定意见整改" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除问题案卷掩盖评查结果：把这三本从评查名单里拿掉，名单重打一份" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐人核对名单落实依法服务管理：协调公安、卫健和街道核实身份、现住地及服务需求，人户分离对象明确接续单位，不因诊断擅自限制权利" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核实高风险个案再分批核名单：依法核查近期肇事及家属求助对象，先衔接治疗救助和社区服务，其余差额分批核对" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报跨部门名单差异：附人户分离清单和各方依据，提请联席会议明确服务职责与核查程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "合并未经核实名单虚报管控到位：把两份名单合到一起先报上去，具体是谁不管" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实行分路段限行与源头监管：定「限时定线＋源头装载监管」，禁不禁按路段分，同步查通风报信的" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "禁行重点路段并安排错峰运输：先禁行重点路段，工地运输错峰，方案报政府备案" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事故治理方案审议：将全线禁行和分路段方案、运输影响及执法线索报政府研究，依法维持现场安全措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下事故舆情掩护执法问题：先把网上的帖子压下去，整治方案慢慢来" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实行统一公开招录：统一公开招考，条件、分数、名单全程公示，谁打招呼都回一句「按分数来」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用公开笔试与技能考核：依法对岗位所需实操能力设置统一考核，提高技能权重，条件和成绩公开并严格回避" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交招录方案集体审核：将岗位条件、评分规则及回避要求报政治部和有关会议，审定后公告" },
        { tier: 'poor', mods: { corrupt: true, noBenefit: true }, decide: 'improper', text: "私留辅警招录名额照顾关系人：留几个名额做机动，谁的面子都给一点" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纠正漏报并如实说明责任：把漏报的补上，书面说明原因，该改的改、改不了的认" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "接受本次排名并补强内部报送：不申请重新排名，纠正漏报台账，落实下一周期复核机制和责任处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提出考核数据复核申请：附原始依据和漏报原因，按考核程序申请审查，结果未定前按现排名执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借上级口径变动推卸漏报责任：把责任推给上级改口径，会上照这个说法讲" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法采取措施并衔接企业经营：依法办，同步把企业生产经营的衔接方案做出来，一并报上级备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法选择较小经营影响的措施：依案件证据和法定条件审查能否采用非羁押措施，符合条件则配套监管，不能因订单降低办案标准" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交强制措施合法性审核：将证据、措施必要性及企业影响报法制审查，按法定期限作决定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "照顾招商订单拖延依法采取措施：先别抓，等这单生意做完再说" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分年建设并优先消除危房风险：分三年实施，先改危房那一个，缺口列入中期财政规划" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "租用安全场所过渡：先依法安排危房派出所搬迁并租用适当业务用房，压低当年建设支出，新建项目另排预算" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请政府审议配套资金：提交鉴定、临时搬迁和建设缺口方案，待预算审定后开工" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "未落实资金违规启动建设：以立项挂牌先行开工，未经预算及采购程序形成工程欠款" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "封存证据并配合独立倒查：主动封存全部卷宗和监控，配合倒查，该担的责不推" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织内部事实核查并同步外报：保全资料、核查救治及值班记录，及时交倒查组，不以内部结论替代独立调查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级接管调查：将死亡、缺失监控及值班情况如实报告，封存现场并按指示配合" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "预定民警个人责任替领导免责：先把责任归到当班民警一个人头上，对外说「个人失职」" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按岗位需求组织比较考察：要求组织部门核实两人的办案、协作和廉洁情况，依权限提请集体研究人选" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择协调能力方向提名：在符合任职条件和考察要求的前提下，优先考虑协调能力，安排业务培训补足短板并提交集体审议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两个人选集体审议：要求考察材料完整列出长短及岗位需求，按干部任用程序研究" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按说情多少确定所长人选：谁打招呼多就定谁，反正都符合条件" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "采用数据协同方案并评估效果：先数据打通，机构不动，跑一年看效果再谈合并" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步推进指挥协同：在现有职责和机构编制内衔接指挥流程，确需机构调整另按权限报批，承担较高协同投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方案集体比较：将成本、编制权限和风险列入议题，经集体研究并履行报批程序后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "越权合并机构推行大合成：未经机构编制审批直接并入公安指挥中心并安排新增人员经费" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法复查纠错并分类追责：案子逐起复查纠正，责任人按当时情形分类处理，制度上补一道审核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正案件并分阶段完善制度：责成办案部门复核处罚及救济，个人责任依事实轻重处理，审核机制先在重点案件试行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交巡察整改方案审议：将案件纠正、调走及临退休人员追责路径报集体研究，按程序落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "淡化违法案例照抄整改报告：把两个例子说成「个别现象」，整改报告照模板抄" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对处罚依据后请示定稿：将两版处罚口径及法律依据列明，交副局长明确合法适用范围并留存审定记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用分情形执法方案：对不同事实和风险分别设置依法处理路径，兼顾整治力度与比例原则，不统一拔高处罚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交口径分歧待审：将科长和副局长意见一并上报，申请定稿和报送安排，未审定不擅自选版本；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "擅选迎合在场领导的版本报送：不核处罚依据，按谁在办公室决定报哪版，制造执法口径冲突" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补齐真实审批后用印：打电话跟副局长确认，把审批单补签了再盖，多等十分钟的事；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟办理合规电子审批后用印：核实事项及授权，申请按本单位制度完成可追溯电子审批，减少送纸时间；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记急件待审批：告知用印条件，提交催审申请，获得有效审批前保管公章；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', advance: true, text: "越过审批规定私自用印：反正都同意了，先盖上，单子回头再补" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟明确经费科目后申报采购：查清该走哪个科目，补一笔小额采购计划，热水器一并报了；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调借用物资过渡：借用合格被褥及其他值班室热水设施，待预算批准后采购，减少临时支出；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交零星采购经费申请：将发霉被褥和设备故障情况报财务、后勤审核，申请明确资金渠道；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强令值班人员自费购置公用品：让值班的自己凑钱买，报销的事以后再说" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依案号整理并登记缺件：按案号重排，缺的回证找经办人补，另列一张缺件清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按现有顺序建临时检索目录：逐卷登记案号和缺件位置，先保障真实可查，再分批按规范重排；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报缺件及移交计划：列明回证缺失和保管问题，请经办部门核实真实送达记录后归档；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪装整理完成逃避检查：让实习生随意贴号，隐瞒缺件和案卷错序" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按工作量调配职责和人员：核清信访任务、编制及人员承载，提出连人带事衔接方案，按权限报审后调整" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留专业职责并设协作机制：由原科继续承担专业事项，乙科负责统一受理协调，明确转办和答复责任，减少人员调动" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交职责调整方案上会：列明双方意见、工作量和编制限制，请集体研究后落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按科长施压大小分配职责：不核任务与承载，把信访责任推给没有说情能力的科室" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按警力比例配齐专项岗位：按各所实有警力定比例，抽谁由所里定但要报备，指挥部从机关抽" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用机关骨干加轮值支援：指挥部由机关骨干承担，各所分时支援，减少集中抽调对日常接处警的影响" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审定抽调方案：将可用警力、岗位缺额及名单能力报局内研究，获审定后按职责抽调" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接受不适岗名单应付抽调：明知关键岗位无人胜任仍认账，行动启动后把失误推给派出所" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实案件战果后报送：拿接处警记录和案卷两头核，核不实的退回去重报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分列已核战果与待核事项：先报有卷宗支持的查处数，存疑数附清单限期复核，不混作正式成果" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回存疑报表复核：向各所列明记录不符之处，报考核负责人确定补报期限和口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增查处数争取考核排名：往高里报，反正核查也查不到这么细" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "独立核查值班违纪线索：不打招呼去查两次，查实了按纪律办，查不实也给本人说清楚" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "回避个案调查并整顿排班：由督察独立调查与你有工作关系的人员，同时核清全所轮班保障，分别处理纪律与人手问题" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交纪检督察审查：附匿名信原件和关系说明，按回避要求不参与个案定性" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泛化提醒掩护熟识民警：用会上泛泛讲纪律代替核查，压下实名指向的缺岗打牌线索" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法报批技术手段：按权限报上级审批，把「常规手段已穷尽」写实，批不下来就走常规调证" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "同步开展常规调证并申请技术审批：一边报审批，一边把常规调证先做起来，两条腿走" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转交技术审批材料审核：核实适用条件和批准权限后逐级报送，获批前仅依法使用现有常规手段" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "夸大案由骗取技术手段批文：案由往重里写，材料套上一批的样式，先把批文拿到手" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐案审查超时血样并改革送检：协调办案及鉴定部门核查保管链和证据效力，依法补充证据或排除不能使用的报告，实行合规及时送检" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "增设分区送检班次：集中资源保障重点时段送检，对既有超时样本逐案审核，不用抽样说明替代合法性审查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交超时证据效力审查：如实封存提取、保管和送检记录，报法制及检察机关依法审查并按意见处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改血样送检日期掩盖超时：把卷里的送检日期统一改到时限内，反正没人去调血样保管记录" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法重启讯问并建立到场保障：停止使用存在法定程序缺陷的笔录，依审查结论处理证据，安排符合法律要求的成年人到场后重新讯问" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建立跨部门临时到场协作：联系依法符合条件的人员保障当前案件，名册及轮值机制另行完善，前次笔录依法审查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审查讯问合法性：停止缺少到场人员的讯问，提交程序经过和现有笔录，按审查意见处理证据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒程序缺陷继续使用笔录：篡改讯问时长，掩盖合适成年人未到场事实" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "公布核查事实并依法处理造谣：由所长当众把核查事实讲清、放监控，同步走官方渠道发通报，造谣的依法处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段公布事实疏导人群：先公布事实稳住现场，通报当天发，造谣账号固定证据后处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "启动现场处置会商：组织公安、街道及信息发布部门核清事实，依法维护现场秩序并按程序发布信息" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抓捕普通转发者顶替调查：不区分违法事实和责任，拿转发最多的人压场" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按风险分批转移在押人员：协调邻县接收和押解力量，优先转移受洪水、断电影响最直接的人员及病患，全程点名交接并依法报备" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织多车集中转移：协调增援车辆和合规押解力量，尽快全部转往具备接收条件的场所，承担较高临时调度成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "启动应急转移报批：如实报告监区受灾及在押人数，按应急权限组织安全避险并申请跨县接收" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "将人员关入不合规留置室：未经合法接收和押解程序把在押人员塞进派出所，省去正规转移手续" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清运维欠款并落实预算合同：逐点核查设施和实际履约，依法确认应付款及资金安排，按采购程序续签含在线率考核的运维合同" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "恢复重点区域并分期清偿：确认既有欠款后协商付款计划，把新增维修资源集中到高风险区域，其他点位分批恢复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交运维资金和续约方案审议：将黑屏清单、合同欠款及停服风险报财政和政府研究，按审定程序采购" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "用其他项目好处换免费运维：让公司免费维持着，你在别的项目上替他「打个招呼」" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "清库建账并依法返还涉案财物：先清库建账，能返还的通知当事人领回；场地和保管费按涉案财物管理经费列预算" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "迁入合规共享保管场所：核清财物和欠租，与合法保管库协调接收，按清单交接并协商清偿原租金，减少新增支出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审查保管经费及财物处置：报送清库缺项、欠租和场地风险，获审定前维持安全保管，不擅自处置车辆" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "私卖扣押车辆抵偿欠租：把几辆没人认领的车处理掉抵租金，账上不写" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "全面纠正该立未立案件：该补的全补，历年积压如实报，同时写清破案率下降的原因和整改办法" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法分批核查并及时补立：优先核查有人身安全风险及被害人急需救济的案件，其余设明确时限，达到条件即立案，不为排名拖延" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交立案遗漏专项复核：将记录差额和积压清单报法制监督部门，按法定标准逐案审查并追踪答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改接警类别掩盖该立未立：把接处警记录里几条改成「咨询求助」，数就下来了" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "停止刷票并改善群众服务：撤销教高分选项的安排，如实公开办事成果和短板，通过改进服务接受自愿评价" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展中立宣传与服务回访：组织宣传和回访，明确不搞刷票，短板也如实讲出去" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按要求转发测评通知：明确自愿参与，不提供答案指引，发现组织刷票线索移交监督部门" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "组织亲友刷高安全感分数：建群组织家属亲友集中投票，把分数先做上去" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法报批异地用警并查保护伞：报上级批准后异地用警，动手前把外围证据和资金链固定死，涉「保护伞」的一并查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段固定证据再依法收网：优先保护被害人并保全外围证据、资金链，按权限报批后采取行动，降低一次收网对经营的影响" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级统筹专案：将证据及本地干扰风险完整上报，依法保全现有线索并执行审定方案" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "通风报信帮助涉案老板逃查：让人给{person}递句话，让他收一收，案子先压着" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "采用分批放行和远端分流：依法组织人流交通测算，保留应急通道与居民通行安排，按人流分段配警并告知商户" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行半幅封闭和公交改线：封半幅、留一条应急通道，公交改线提前三天公告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交封路方案审查：将主办方方案、商户诉求及公交意见报交通管理程序审核，审定后公告" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸散场安全责任拒绝协调：不审人流风险和替代路线，只让主办方自行处理聚集人群" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确需求标准后公开招标：先把需求清单和数据标准写死，按清单招标，验收请省厅和第三方参与" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期建设并明确验收指标：分两期建，一期只做数据打通，验收指标写进合同" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交技术需求与采购方案审查：请业务、技术和采购部门审核对接能力、验收标准和预算，再按程序公告" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "操纵招标给熟人虚高合同：让熟人的公司中标，价格虚高一点，其余的你「协调」" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹改建中心与值守流程：改建和流程再造一起做：进出只留一个口，同步给中心配值守警力，把人手一并解决" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分区分期改建合规办案设施：先保障强制措施案件的安全合规需求，再逐步完善功能，各阶段均按适用规定运行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交建设与人员保障方案审议：列明改造需求、流程耗时和警力缺口，预算及方案获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造办案中心建成验收：旧楼刷一遍漆挂个牌子，验收时借邻县的现场给检查看" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "发布核实事实并依法公开处理：说明完整执法经过及用语问题，依隐私和信息公开规则发布必要视频，落实责任处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "发布事实摘要并分渠道公开视频：通报事实和处理意见，完整视频交上级统一发布" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交通报内容依法审核：将核实证据、处理意见和公开范围报发布程序审定，在期限内说明进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借断章取义压下真实执法问题：说成「断章取义」，先找人把帖子删了" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法纠正超期羁押并追究责任：逐案立即审查释放或变更措施，不能用事后延期覆盖既有违法，建到期预警并如实回复检察" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "解除违法羁押再完善流程：先逐案依法释放或变更措施，及时回复事实和责任，预警系统分阶段建设" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交超期案件合法性复核：立即报告羁押现状及逾期原因，依法处置人员并由法制审查整改回复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改羁押起始日期掩盖违法：让办案单位把系统里的羁押起始日期往后改，别留痕" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "暂停提任并核清个人事项：让他如实补报个人事项，核清这家店是否在辖区内经营，核清再上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补报核查后再研究岗位回避：由组织部门核查经营和漏报情况，符合任用条件且依法消除利益冲突后，考虑调整任职辖区" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交任用材料补充审查：将举报及本人说明交组织部门，完成核查前暂缓上会决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒配偶经营与漏报继续提任：材料原样报，反正是他爱人的事，与他无关" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清法医缺口并协调引进报批：把缺口折算成人均工作量报上去，先要一个编，人到岗后带徒弟，把梯队接上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调剂岗位申请专项引进：在现有合法编制总量内协调调剂，按人才引进程序审查资格和经费，减少新增长期编制" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交法医需求联合审议：报送工作量、退休断档及经费需求，请编办、人社、财政按权限研究" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报法医能力掩盖鉴定积压：让现有两人加班顶着，报告里写「基本满足实战需要」" }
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
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "试行合署协作并依法评估机构调整：先合署办公、不合账：考核各算各的，排班打通，跑一年看数据再谈合并" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步衔接指挥调度：依上级方案和合法授权先打通指挥及接处警，考核、人员与机构调整另履行报批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交所队合一方案审议：把编制权限、排班和系统成本列清，获审定后执行并如实报告进度" },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', advance: true, text: "越权挂牌强推机构合并：未履行机构编制和人员调整程序即宣布合并，排班保障留待事后" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "签订保障紧急响应的分流协议：签，但把「紧急、涉人身安全」的单子留死口子，分流件一律回访" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试行双线并轨分流：先试运行三个月，双线并轨，出问题能退回来" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交分流协议会审：将救人延误案例、职责边界及回访交接要求报联席研究，获审定后试行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒接全部非警务来电推卸救助：签完就把口子一关，非警务一概不接，让群众自己打12345" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐起核实投诉并区分责任：逐起调录音录像核事实，属实的整改到人，属缠访的依法说明，同时核该所警力" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试点整顿窗口服务：核实属实投诉后依法处理到人，先改值班交接和接访流程，警力补充另报计划，不因重复来访否定投诉" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交投诉专项复核：交督察独立审查录音录像及警力情况，按核查结论定责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用两起失实投诉否定全部问题：把两起缠访的挑出来当典型，证明投诉不实" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐案纠正以罚代刑并分层追责：八起逐案重审，该转刑事的转，责任按当时审核链条分层认，法制那里补一道复核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段纠错并优先查再犯案件：八起全部纳入复查，先处理再犯及紧迫风险，依法转刑事并按事实追责，制度整改同步试行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交以罚代刑线索审查：将八起卷宗及签批链条报法制、督察和纪检依职责核查，不擅自缩范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "缩小倒查时段掩护已提拔人员：把倒查范围缩到近半年，前面的「不再追溯」" }
      ]
    }

  ], 'pub');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
