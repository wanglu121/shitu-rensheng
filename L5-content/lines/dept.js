/* ============================================================================
 * L5-content/lines/dept.js —— 通用部门事务线（未具名／未单列部门共用）
 * ----------------------------------------------------------------------------
 * 依据（用户 m06307 + 文档）：
 *   P0325「政府综合事务与部门专业事务的边界」——具名条线之外的部门
 *   「不单独建立专属职责事件档案，其事件一律由 3.5.3 通用事件模板族
 *    按所在档位与属地面板生成」。
 *   P0202 未具名部门套用六族会生成空壳，故补事务主题词（W 池）。
 *
 * 本线的味道：一个不显山不露水的部门，天天收文、办件、迎检、盖章。
 *   ① 部门内业务居多（审批受理、材料审核、监管检查、窗口服务、内部运转）
 *   ② 跨部门业务次之（会签、转交、联合检查、请示上级、数据共享）
 *   ③ 不含明确条线业务——不写工程招标、审计项目、农业补贴、交通建设、招商签约
 *
 * 19 张外务（19 个合法格各 1 张）＋ 6 张内务。口径：金额用 {amount}、时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'dept',
    name: '部门事务（通用）',
    tier: '一般',
    depts: [],
    clusters: ['office_affairs', 'statistics'],
    note: '未单列部门的通用事务：以本部门法定职责内的审批、监管、服务与内部运转为主，跨部门协同次之'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数、起草）--- */
    {
      id: 'dept.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要一份本部门职责事项清单，催得急',
      body: '上面要摸清本部门到底管哪些事、依据哪条法规、一年办多少件。主任把活派下来，说{days}内要报，别写虚的，也别漏项。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按依据核实职责事项清单：把历年办件台账翻出来，按事项名称、依据、年均件数、经办科室排成表，逐条核过再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批确认有依据的事项：先报已核清的常办事项，争议项单列待核，不以老同志口述当法定依据；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交职责疑点审查：列明依据缺失和归口不明项，交负责人审定后补报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚列目录逃避核查：不查台账与法规，用视年度情况敷衍件数和实际职责" }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'dept.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '群众来窗口办事，材料差一份，跑了第三趟',
      body: '办的是本部门最常见的那类许可，缺一份证明材料。对方说公示的清单里没写要这份，把手机上的公示截图翻给你看。后面还排着几个人。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清公示要求并依法受理：先查该证明是否有法定依据，不属必需的删除要求，依法可补正的出一次告知并统一清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用合法容缺受理：只对政策允许容缺的证明收取承诺并明确补齐期限，接受后续追补管理成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核清单差异：留存公示截图与实际要求，申请窗口负责人认定补正范围，书面告知等待节点；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "捏造系统故障拖走群众：不核清单错误就让其下周再来，掩盖本窗口未公示要求" }
      ]
    },

    /* --- C5 要素与资金配置（科员：钱和物从手上过）--- */
    {
      id: 'dept.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '部门年度经费分到科室，几家都在伸手',
      body: '全年公用经费就这么多，几个科室都说自己的事要紧。有的说设备该换，有的说差旅压不住，还有的说去年就没给够。分管让你先拿个分配意见。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据任务量测算并预留机动经费：按各科室上年实际支出和今年任务量算一遍，留一成机动，方案连明细一起报分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用人头与刚性支出结合分配：先保必要设备和差旅，再按人数分一般经费，接受任务差异反映较少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交分配两案审定：列明历史支出与今年需求，请分管决定标准，暂不许诺科室额度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按催促关系分经费：谁来施压就先给谁，不核必要性和实际任务" }
      ]
    },

    /* --- C7 汇数报表（科员：数字和责任）--- */
    {
      id: 'dept.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '月度报表报上去被退回，说数字和上季度对不上',
      body: '退回来的意见只有一句「环比异常，请核实」。你翻了下，是上季度有一批件补录在别的月份，口径没统一。再报错就要通报。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐笔标明补录并解释波动：把补录件逐笔标出来，做一张口径对照说明随表报上去，说明为什么环比跳动；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟统一重算历史与本月口径：依法更正关联期间报表并附差异，接受多期数据一并调整；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交异常数据复核：附补录清单与月份归属，请统计负责人审定后重报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给系统拒绝查错：明知补录月份问题仍声称自动生成不由本部门负责" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：定方向、起草规范）--- */
    {
      id: 'dept.D1.a', affair: 'clerical', phase: 1, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同类事项各科室尺度不一，企业已经问到门上',
      body: '一样的申请，甲科室三天批，乙科室要补五份材料。企业把两边的答复摆在一起问：到底按哪个来。分管让你牵头定个统一口径。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "制定统一清单时限与裁量标准：把近两年的同类件调出来比对，定材料清单、办理时限和裁量档，出文前先让各科室过一遍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一材料与时限：把争议裁量另列合法审查渠道，分步细化，以推进速度换取完整标准稍晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交同类件差异会审：调原案与法规依据交业务会议，待审定后统一对外口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求企业服从各科室随意尺度：不核同类差异，拒绝给出统一合法标准" }
      ]
    },

    /* --- D2 方案（分管副职：上级部署落地）--- */
    {
      id: 'dept.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级部署一项专项工作，落到本部门要出实施方案',
      body: '文件写得很大，落到本部门能干的其实就那么几件。分管说别照抄上级文件，要写清楚我们做什么、谁做、什么时候交账。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "对照职责明确实施节点：把上级要求逐条对到本部门职责，只留能落地的几项，明确责任科室和时间节点，报分管审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中落实本部门重点任务：保持上级整体框架，将资源先投明确可完成事项，接受部分配套任务延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定专项实施范围：列明职责、资源和配合疑点，待分管审定后部署" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "空报提纲推掉落实：不做本部门已能明确的任务，只要求上级再细化" }
      ]
    },

    /* --- D4 审批执行（分管副职：准入与条件）--- */
    {
      id: 'dept.D4.a', affair: 'service', phase: 4, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一份许可申请压了两个月，申请人来问进展',
      body: '材料齐了，卡在一个前置条件上：场地的手续还没走完。申请人说设备已经到位，再拖下去就要违约。经办把件报到你这里请示。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法审查前置条件并明确时限：把前置条件拆开看，能容缺的先批，不能容缺的列清楚，给申请人一个明确的时间表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开可办与不可办的许可部分：在法律允许分项办理时先办条件齐备部分，缺场地手续的保留待审，接受事项分次办结" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓审查待前置补齐：书面列明法定场地手续与补正要求，按期限登记，不自行附条件放行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压件等申请人跑关系：不出书面意见也不给补正路径，把许可办理变成人情协调" }
      ]
    },

    /* --- D5 检查（分管副职：本部门监管）--- */
    {
      id: 'dept.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '双随机检查抽到一家监管对象，现场发现问题',
      body: '检查组回来报：台账不全，两项操作不合规，但都不算重。对方态度挺好，说马上改，还问能不能不处罚。检查记录已经写了。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按裁量规则处理并安排复查：依查实情节判断整改、不罚或罚款条件，不因态度好自动从轻" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法采用整改与复查路径：仅在符合不予或暂不处罚法定条件时先限期改正，列明再犯后果，接受监督周期增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交现场证据法制审核：登记两项不合规与台账问题，待审核定处罚种类后送达" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改轻检查记录照顾对象：把已写明违法事实删减成小问题，逃掉应有处理" }
      ]
    },

    /* --- D6 处置（分管副职：投诉举报）--- */
    {
      id: 'dept.D6.a', affair: 'service', phase: 6, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一封举报信转到本部门，说的是三年前的一件旧事',
      body: '举报人指名道姓，说当年办件时有人打了招呼。事情过去三年，经办换了两茬，材料还在档案室。上面要求{days}内报结果。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核原档案并依法处理举报：调原始档案逐页核，找当年经办人谈，事实清楚的按程序处理，不清楚的如实说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核书证再谈关键人员：集中查流程与留痕，只有矛盾点安排面谈，接受调查深度分期展开" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交旧案举报审查：附原卷索引与人员变动情况，报监督部门按管辖办理，书面告知进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意拖延举报：不调仍在的档案，等待上级不再催问" }
      ]
    },

    /* --- E2 协调（常务副职：跨部门）--- */
    {
      id: 'dept.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '平级部门要本部门出人出材料，配合一项联合任务',
      body: '对方牵头，要我们派两个人跟一个月，还要调本部门的台账数据。可我们手上正压着几件硬任务，人一抽走就转不动。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按职责保障联合任务人员数据：先看联合任务的职责划分，该我们担的派人派到位，不该我们担的明确说清，避免变成长期借人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用一人驻点加远程支持：依法按清单供数，本部门其他人员远程补位，接受联合现场资源少于对方所求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调人手冲突：列明硬任务与联合职责，请分管确定人员与期限后派出" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借缺人拒绝法定配合：不核本部门应担任务，直接让牵头单位自行解决" }
      ]
    },

    /* --- E3 会签（常务副职：文件会签）--- */
    {
      id: 'dept.E3.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '别的部门起草的文件送到本部门会签，里面有一句压到我们头上',
      body: '文件主体跟我们关系不大，但有一句把我们写成「配合单位」，还要按季度报进展。真签了，往后这活就是我们的。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "修改职责条款后会签：把职责边界那条改清楚，只认我们法定职责内的部分，改完再签，并留一份修改说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留配合但限具体任务：将季度报送缩为本部门法定事项清单，接受少量持续协调工作" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交会签责任争议请示：列明超职责条款报负责人审定，暂缓签署" },
        { tier: 'poor', mods: {}, attr: { net: -1 }, decide: 'improper', text: "压稿不签逃避沟通：不反馈修改意见，用拖延逼对方放弃协同" }
      ]
    },

    /* --- E5 迎检（常务副职：上级督查）--- */
    {
      id: 'dept.E5.a', affair: 'supervisory', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级督查组下周到，要看三样东西：台账、现场、整改',
      body: '台账年年做，但今年的还没归档；现场有两个点位问题没整改完；上一轮督查提的三条，有一条只写了整改措施没见结果。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实补台账并推进未完整改：按督查清单倒排：台账三天内归档，两个点位先应急处理并报进度，未闭环那条如实说明原因和下步安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障高风险点位整改：优先消除两个现场险情，其他台账与制度缺项分期补齐，如实报未闭环" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调整未完整改期限：附三条真实进度和原因，申请督查复核，不标虚假完成" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任各科室临场糊弄：不统一真实台账与未完事项，安排现场遮掩问题" }
      ]
    },

    /* --- E7 总结（常务副职：季度总结与整改）--- */
    {
      id: 'dept.E7.a', affair: 'service', phase: 7, roles: ['E'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '季度总结要报，可这个季度实在没什么可写的',
      body: '常规件办了不少，能拿出手的亮点一件没有。分管说别写成流水账，也别吹，写清楚干了什么、卡在哪、下季度怎么办。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "用真实指标写总结与措施：把办件量、时限、投诉率这些硬数据拉出来，卡点写实、下季度措施写成可检查的几件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用常规办件专题总结：按真实服务量和专项问题说明，承认没有突出创新，接受亮点较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交季度台账审定重点：汇总真实件量和卡点，待分管选定重点后报总结" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "盗用其他部门亮点：把未参与的工作写成自身成绩" }
      ]
    },

    /* --- M3 拍板（正职：科室意见不一致）--- */
    {
      id: 'dept.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '局务会上两个科室吵起来，一件事两种办法',
      body: '一个说按老规矩办稳妥，一个说老规矩早该改、按新口径办才不出事。两边都有依据，谁也不让。会开到最后，都在等你一句话。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按现行依据定统一口径：让两边各拿一个案例摆到桌上，按现行法规判哪个站得住，当场定口径并记进会议纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "在合法范围内局部试行新法：明确适用事项和反馈期限，合法旧方式保留非试点部分，接受阶段差异" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交争议规则法制审核：记录两科依据，暂缓争议做法，待审核后定统一口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "纵容科室各行其是：不判断合法性，只要求别把尺度差异传到外面" }
      ]
    },

    /* --- M5 定标准（正职：裁量统一）--- */
    {
      id: 'dept.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同类违法行为的处罚幅度，各科室给出的结果差一倍',
      body: '一样的案子，一个科室罚了下限，一个罚了上限。被罚的几家已经在私下比对，有人直接把两份决定书拍照发到网上问：凭什么。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "公开细化裁量并纠正失衡：组织法制审核，按情节、后果、整改态度定裁量基准档次，出文公布并回溯纠正明显失衡的几件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一常见情形内部指引：依法明确从轻从重条件，复杂情形另行审核，接受完整公开标准分步形成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两案裁量复核：附事实与理由，待法制审核认定差错后依法纠正" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "默许处罚随意差一倍：只因金额在法定幅度内就不查理由，放任同案不同罚" }
      ]
    },

    /* --- M6 内务（正职：人事与分工）--- */
    {
      id: 'dept.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '科室负责人位置空了一个，几个人都在活动',
      body: '空的是个要紧科室，管着本部门最实的那块事。有资历老的，有能干但脾气冲的，也有上面打过招呼的。分管催你尽快定。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依岗位条件考察选任：按岗位要求列出条件，看近三年考核和承办实绩，人选定了连理由一起报上级备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排符合条件人员依法代理：明确权限与考察期，正式选任继续按程序，接受短期岗位不定任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送候选人待组织审查：如实附实绩与考核，请有权部门完成推荐考察后再定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按打招呼强弱选人：无视岗位与实绩，用科室任职偿还人情" }
      ]
    },

    /* --- P2 部署（委员会正职：把方向）--- */
    {
      id: 'dept.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要求本部门年内解决一件拖了很久的老问题',
      body: '这问题跨了好几任，涉及多个部门，谁牵头都不愿意。上级点了本部门的名，要求年内有说法。班子成员意见不一，有的说接，有的说别揽。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确牵头边界并按节点解决：接，但先把牵头边界和配合单位写进方案报上级确认，再按节点推，每季度向班子交账" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "解决可行部分：承担上级明确任务，优先办能落实事项，其余列协同计划，接受老问题分阶段化解" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交跨部门责任方案审定：列明历史卡点与牵头资源，待上级确认后组织推进" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "等领导更换逃避任务：故意不启动已明确工作，拖到上级改变口径" }
      ]
    },

    /* --- P3 上会（委员会正职：议题把关）--- */
    {
      id: 'dept.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一份材料要上会，程序上还差一道',
      body: '议题材料写得漂亮，但征求意见那一栏只有两个单位签了字，另几家没回。按规定没走完不能上会，可这次会期是定死的。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐真实征求意见程序：逐家催收并留痕，仅在有明确规则允许时适用逾期处理，法定必需意见未齐不表决" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改作非表决讨论：会上只听取方案建议，补齐法定意见后另行表决，接受决策时间延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓议题上会：书面列明未反馈单位与程序要求，待手续齐备再排会" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造未回单位签字：让起草科室找人代签，制造已征求意见" }
      ]
    },

    /* --- P6 问责（委员会正职：出事之后）--- */
    {
      id: 'dept.P6.a', affair: 'supervisory', phase: 6, roles: ['P'], size: 2, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '本部门管辖范围内出了事，上级要问责到人',
      body: '事不大，但发生在敏感时候。现场处置已经做完，现在要回答的是：为什么会出、谁该负责、以后怎么防。上级要{days}内报问责意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, decide: 'accomplish', text: "按制度执行两层查责整改：先查制度和执行两个层面，责任到岗到人分档，处分与整改一并报，不护短也不扩大" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开事故处置与责任复核：先把整改落实，直接与管理责任按证据各自审查，接受正式处分较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交调查材料待有权部门认责：报事实、岗位职责与制度漏洞，不自行确定免责或处分" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造客观原因推责：隐去已查明执行缺失，把本部门过错写成上级条件不足" }
      ]
    },

    /* ======================= 内务 6 张 ======================= */

    {
      id: 'dept.C1.b', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '收文系统里堆了几十件没办，督办单下来了',
      body: '系统里未办件越攒越多，有几件已经超期。督办单上写着「限期清零」，主任把截图发到群里，点了你的名。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类清理超期收文并协调办结：按超期时长排一遍，能当场办结的办掉，要别的科室配合的逐个上门对接，一天内清到只剩需要上会的；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中清理最久超期件：其他件按计划分批办理，如实留未完清单，接受清零目标延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定积压处置计划：逐件列责任科室与卡点，待主任确定上会和协调事项；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑易件制造清理成绩：把需协调的超期件长期挂起，不反馈也不报风险" }
      ]
    },
    {
      id: 'dept.C4.b', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '档案室催着归档，去年的件还有一半没交',
      body: '档案室说再不来交就要通报。你手上这些件当时办得急，有几份签字不全，直接交过去怕被挑出来。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核签批并如实补档归档：按卷逐件核签字，缺的找经办补，补不齐的写明情况一并归档；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批交付齐整卷宗：缺签卷单列合法补正，接受全部归档较晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查缺签归档条件：附缺项清单与查找记录，待档案负责人确认后交卷；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "谎称仍整理掩盖缺签：不联系经办也不提交缺项，拖过通报节点" }
      ]
    },
    {
      id: 'dept.D4.b', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个科室都说这份材料该对方出，谁也不接',
      body: '一份要报上级的汇总材料，涉及到两个科室的业务。两边都说自己只管一半，凑起来没人统。时限只剩{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分工起草并统一两科口径：把材料拆成两段，各写各的，你这边统稿并对口径，署名两个科室" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "指定一科牵头另一科供数：牵头科统稿，分管协调分歧，接受主办科工作增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交统稿职责请示：附两科业务界限与时限，请主任确定主办配合后办理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把责任推主任后放手：不做职责内协调，等上级点名谁写才行动" }
      ]
    },
    {
      id: 'dept.D5.b', affair: 'clerical', phase: 5, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要来调研，接待方案还没定',
      body: '来的是上级业务处的处长，级别不高但管着我们的考核。行程半天，看一个点、听一次汇报。办公室问你：规格怎么定。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按标准对口接待并报实情：按业务对口接待，不搞层层陪同；汇报只讲实情和困难，点位选最能说明问题的" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用单点座谈减少陪同：安排必要业务人员和一个有代表性点位，接受调研覆盖较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审核接待方案：附行程与经费标准，待办公室负责人审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "堆点位抬接待规格讨好上级：为考核好感增加无必要陪同与行程，不按业务需要安排" }
      ]
    },
    {
      id: 'dept.E5.b', affair: 'service', phase: 5, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '办公用房调整，几个科室都想要那间朝南的',
      body: '腾出来的房间就一间，采光好。几个科室都来打招呼，理由都很充分。后勤把钥匙先压着，等你发话。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按人数与接待需求公开配房：按在编人数和接待需求定规则，公开说明，钥匙按规则交" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障高频来访科室用房：在办公面积规范内把房间作业务接待用途，接受其他科室采光不变" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交用房分配会审：核各科人数与实际面积，待办公室审定后交钥匙" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按招呼强弱分配好房：不看办公需求，把资源给关系最硬的科室" }
      ]
    },
    {
      id: 'dept.M6.b', affair: 'executive', phase: 6, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度考核指标下来，比去年多了两项硬指标',
      body: '新增的两项都要留痕，可人手没加。科室报上来的分解意见是「按人头摊」，几位老同志明显不服。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按职责分解指标并合并留痕：按职责对应分解，谁主管谁背，把留痕要求压到最低，能合并的台账合并" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中补人到重任务科室：依法调配人力与台账责任，接受其他科室工作安排变化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交指标人力缺口审议：附任务量与必要留痕要求，待班子确定分工和支援" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接指标后拖到年底甩账：不明确责任与统计口径，考核时再让下属补记录" }
      ]
    }

  ], 'dept');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
