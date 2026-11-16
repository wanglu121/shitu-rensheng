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
        { tier: 'great', mods: {}, text: '把历年办件台账翻出来，按事项名称、依据、年均件数、经办科室排成表，逐条核过再报' },
        { tier: 'good', mods: {}, text: '先照现有职责分工写一版，拿不准的几项去问老同志' },
        { tier: 'pass', mods: {}, text: '把去年的类似材料改个年份交上去' },
        { tier: 'poor', mods: {}, text: '列个大概目录报上去，具体件数写「视年度情况」' }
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
        { tier: 'great', mods: {}, text: '先核清单，若确属公示未列，当场受理并出具补正告知书，同时把清单口径报上去统一' },
        { tier: 'good', mods: {}, text: '按容缺受理先收下，让他承诺期限内补齐，把受理单给他' },
        { tier: 'pass', mods: {}, text: '跟他解释这是规定，让他回去补，补完再来' },
        { tier: 'poor', mods: {}, text: '说系统里过不去，让他下周再来问问' }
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
        { tier: 'great', mods: {}, text: '按各科室上年实际支出和今年任务量算一遍，留一成机动，方案连明细一起报分管' },
        { tier: 'good', mods: {}, text: '大体按人头分，把几项硬支出单列出来先保' },
        { tier: 'pass', mods: {}, text: '先按去年的比例抄一遍，谁有意见再调' },
        { tier: 'poor', mods: {}, text: '谁催得紧先给谁，剩下的年底再说' }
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
        { tier: 'great', mods: {}, text: '把补录件逐笔标出来，做一张口径对照说明随表报上去，说明为什么环比跳动' },
        { tier: 'good', mods: {}, text: '按统一口径重算一遍，把差异项在备注里列清楚' },
        { tier: 'pass', mods: {}, text: '把明显异常的几个数按上季度抹平，先过审' },
        { tier: 'poor', mods: {}, text: '把责任推给系统，说数据是自动生成的' }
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
        { tier: 'great', mods: {}, text: '把近两年的同类件调出来比对，定材料清单、办理时限和裁量档，出文前先让各科室过一遍' },
        { tier: 'good', mods: {}, text: '先出一份内部办理指引，把清单和时限固定下来，尺度的事后面再细化' },
        { tier: 'pass', mods: {}, text: '在局务会上口头强调一下，让大家注意统一' },
        { tier: 'poor', mods: {}, text: '让企业按经办科室说的办，别到处比' }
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
        { tier: 'great', mods: {}, text: '把上级要求逐条对到本部门职责，只留能落地的几项，明确责任科室和时间节点，报分管审定' },
        { tier: 'good', mods: {}, text: '按上级框架写，重点写清本部门承担的那部分' },
        { tier: 'pass', mods: {}, text: '套用上级文件结构，改一改主体和落款' },
        { tier: 'poor', mods: {}, text: '先报个提纲上去，具体等上级再细化' }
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
        { tier: 'great', mods: {}, text: '把前置条件拆开看，能容缺的先批，不能容缺的列清楚，给申请人一个明确的时间表' },
        { tier: 'good', mods: {}, text: '附条件通过，写明补齐期限和逾期后果，先让他动起来' },
        { tier: 'pass', mods: {}, text: '退回经办，让他按流程等前置手续走完再报' },
        { tier: 'poor', mods: {}, text: '先压着，等申请人自己把关系跑通' }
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
        { tier: 'great', mods: {}, text: '按裁量基准定档，该限期整改的限期整改、该罚的按最低档罚，把整改要求和复查时间写进决定书' },
        { tier: 'good', mods: {}, text: '责令限期整改，暂不处罚，到期复查，复查不过再罚' },
        { tier: 'pass', mods: {}, text: '口头教育，做一份检查记录归档' },
        { tier: 'poor', mods: {}, text: '把记录改轻一点，让对方签个字了事' }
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
        { tier: 'great', mods: {}, text: '调原始档案逐页核，找当年经办人谈，事实清楚的按程序处理，不清楚的如实说明' },
        { tier: 'good', mods: {}, text: '先把档案和流程走一遍，形成核查报告，该转纪检的转' },
        { tier: 'pass', mods: {}, text: '按「未发现违规」写个说明报上去，附档案复印件' },
        { tier: 'poor', mods: {}, text: '先拖着，等上面忘了这回事' }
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
        { tier: 'great', mods: {}, text: '先看联合任务的职责划分，该我们担的派人派到位，不该我们担的明确说清，避免变成长期借人' },
        { tier: 'good', mods: {}, text: '派一人配合，数据按清单提供，其余说明人手紧张' },
        { tier: 'pass', mods: {}, text: '口头答应，先把人派过去，自己的事加班干' },
        { tier: 'poor', mods: {}, text: '说人手实在抽不出，让他们自己想办法' }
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
        { tier: 'great', mods: {}, text: '把职责边界那条改清楚，只认我们法定职责内的部分，改完再签，并留一份修改说明' },
        { tier: 'good', mods: {}, text: '签是会签，但附一句「涉及本部门事项以法定职责为限」' },
        { tier: 'pass', mods: {}, text: '直接签了，反正是配合，具体怎么办以后再说' },
        { tier: 'poor', mods: {}, attr: { net: -1 }, text: '压着不签，让对方来问再谈' }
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
        { tier: 'great', mods: {}, text: '按督查清单倒排：台账三天内归档，两个点位先应急处理并报进度，未闭环那条如实说明原因和下步安排' },
        { tier: 'good', mods: {}, text: '台账和现场先补齐，未闭环的那条写成「持续推进」，附阶段成果' },
        { tier: 'pass', mods: {}, text: '把台账整理好，现场让下面人应付一下' },
        { tier: 'poor', mods: {}, text: '让各科室自己准备，到时候随机应变' }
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
        { tier: 'great', mods: {}, text: '把办件量、时限、投诉率这些硬数据拉出来，卡点写实、下季度措施写成可检查的几件' },
        { tier: 'good', mods: {}, text: '按常规件、专项事、问题与打算三段写，数据填真' },
        { tier: 'pass', mods: {}, text: '照上季度改几个数交上去' },
        { tier: 'poor', mods: {}, text: '把别的部门的亮点借两条来充数' }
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
        { tier: 'great', mods: {}, text: '让两边各拿一个案例摆到桌上，按现行法规判哪个站得住，当场定口径并记进会议纪要' },
        { tier: 'good', mods: {}, text: '定一个新口径先在部分事项试行，一个月后看效果再全面推' },
        { tier: 'pass', mods: {}, text: '让两边再商量，下次会上再定' },
        { tier: 'poor', mods: {}, text: '各按各的办，别闹到外面去就行' }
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
        { tier: 'great', mods: {}, text: '组织法制审核，按情节、后果、整改态度定裁量基准档次，出文公布并回溯纠正明显失衡的几件' },
        { tier: 'good', mods: {}, text: '先出内部裁量指引，把常见情形分档，明确从轻从重的条件' },
        { tier: 'pass', mods: {}, text: '开会强调一下，同类案件要相互通气' },
        { tier: 'poor', mods: {}, text: '让各科室自己把握，反正都在幅度内' }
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
        { tier: 'great', mods: {}, text: '按岗位要求列出条件，看近三年考核和承办实绩，人选定了连理由一起报上级备案' },
        { tier: 'good', mods: {}, text: '先让资历和实绩都够的那位代理，明确三个月的考察期' },
        { tier: 'pass', mods: {}, text: '先空着，让副科长主持工作' },
        { tier: 'poor', mods: {}, text: '谁打招呼硬就给谁，先把人情还了' }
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
        { tier: 'great', mods: {}, text: '接，但先把牵头边界和配合单位写进方案报上级确认，再按节点推，每季度向班子交账' },
        { tier: 'good', mods: {}, text: '接，先做一个可行性方案，把能解决的部分年内办掉，其余说明原因' },
        { tier: 'pass', mods: {}, text: '接，成立个小组，先把架子搭起来' },
        { tier: 'poor', mods: {}, text: '先拖着，等上级换人换口径' }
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
        { tier: 'great', mods: {}, text: '把未回意见的单位逐个催到位，实在不回的注明「逾期未反馈视为无意见」，程序补全再上会' },
        { tier: 'good', mods: {}, text: '先上会听取意见，明确表决前补齐程序，会议纪要写清这一条' },
        { tier: 'pass', mods: {}, text: '照常上会，回头补签字' },
        { tier: 'poor', mods: {}, text: '让起草科室自己想办法把字补上' }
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
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, text: '先查制度和执行两个层面，责任到岗到人分档，处分与整改一并报，不护短也不扩大' },
        { tier: 'good', mods: {}, text: '按直接责任、管理责任分开认定，处分从轻档，整改措施写实' },
        { tier: 'pass', mods: {}, text: '把责任落在具体经办身上，班子作个检查' },
        { tier: 'poor', mods: {}, text: '写一份「客观原因造成」的说明，把责任往上推' }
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
        { tier: 'great', mods: {}, text: '按超期时长排一遍，能当场办结的办掉，要别的科室配合的逐个上门对接，一天内清到只剩需要上会的' },
        { tier: 'good', mods: {}, text: '先清超期的，剩下的列个计划报主任' },
        { tier: 'pass', mods: {}, text: '先把督办单回掉，说正在办理' },
        { tier: 'poor', mods: {}, text: '挑几件容易的办掉，其余挂着' }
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
        { tier: 'great', mods: {}, text: '按卷逐件核签字，缺的找经办补，补不齐的写明情况一并归档' },
        { tier: 'good', mods: {}, text: '先交齐整的那部分，缺签字的列清单，边补边交' },
        { tier: 'pass', mods: {}, text: '整箱搬过去，让档案室自己排' },
        { tier: 'poor', mods: {}, text: '说还在整理，先拖过这阵' }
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
        { tier: 'great', mods: {}, text: '把材料拆成两段，各写各的，你这边统稿并对口径，署名两个科室' },
        { tier: 'good', mods: {}, text: '指定一个科室牵头，另一个科室按清单提供，你居中协调' },
        { tier: 'pass', mods: {}, text: '让两个科室各交一份，你拼起来' },
        { tier: 'poor', mods: {}, text: '交给主任定谁写，你先不动' }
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
        { tier: 'great', mods: {}, text: '按业务对口接待，不搞层层陪同；汇报只讲实情和困难，点位选最能说明问题的' },
        { tier: 'good', mods: {}, text: '按惯例安排，班子陪一半，汇报材料准备扎实' },
        { tier: 'pass', mods: {}, text: '让办公室按老方案办' },
        { tier: 'poor', mods: {}, text: '把行程排满，多安排几个点显得重视' }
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
        { tier: 'great', mods: {}, text: '按在编人数和接待需求定规则，公开说明，钥匙按规则交' },
        { tier: 'good', mods: {}, text: '给业务最重、来访最多的那个科室，理由在内部说明' },
        { tier: 'pass', mods: {}, text: '先空着，等大家都淡了再说' },
        { tier: 'poor', mods: {}, text: '给打招呼最硬的那个' }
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
        { tier: 'great', mods: {}, text: '按职责对应分解，谁主管谁背，把留痕要求压到最低，能合并的台账合并' },
        { tier: 'good', mods: {}, text: '按科室职能分，重的科室配人，年底统一核' },
        { tier: 'pass', mods: {}, text: '按人头平均摊下去' },
        { tier: 'poor', mods: {}, text: '先接下来，具体怎么算年底再说' }
      ]
    }

  ], 'dept');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
