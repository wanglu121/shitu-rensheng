/* ==========================================================================
 * L5-content/lines/dept-more.js —— 部门事务（通用）· 第二批
 *
 * 为什么要有这个文件（用户 m10175④「事件重复还是有点高」）：
 *   具名条线 28 条各只有 8 张模板，再经角色位（C/D/E/M/P）+ 阶段（1~7）过滤，
 *   一个县级科员能推的只剩个位数，于是同一件事隔一两个月又回来。
 *   通用部门事务不分专业口（收文、台账、会务、督办、报销、值班、考核……），
 *   任何部门都能用，是薄条线最便宜的库存补充。
 *
 * 口径：19 个合法格（(role,phase)）各再补 1 张；金额用 {amount}、时限用 {days}。
 *       角色位能共用的（科员/副科都能办的事）就写成多角色，进一步放宽窗口。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员/副科：摸底、汇数、起草）--- */
    {
      id: 'dept.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '办公室催本部门年度工作要点的初稿',
      body: '往年这份要点都是抄上级文件，今年主任说要写点自己的东西。他把去年要点和今年的上级文件一起丢给你，说{days}内出一稿，别写成决心书。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按职责形成可执行工作要点：把上级文件逐条对成本部门职责，能落的落成指标，落不了的写明理由，再排时间节点；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分科室申报重点任务：各科室提出两项能落实的任务，汇总后协调排序，接受跨科室衔接需再会商；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交要点框架请示：列出上级要求与本部门职责疑点，报主任确定年度优先序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照搬上级文件冒充落实方案：摘录精神换标题，不明确本部门任务与责任" }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'dept.C4.c', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一项常规审批在系统里卡了半个月，办事人找上门',
      body: '流程停在前一个环节，系统里只显示「待审」。办事人来了三趟，说再办不下来就要误了投标。你去问，前一个环节的人说材料没转过来，转材料的人说早就转了。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清流转断点并依法恢复办理：对照系统与纸质签收补转材料，仅在政策允许的缺项范围内提出容缺建议，断点报分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补转材料后依原流程办理：现场催齐前环节签收再续办，接受时限较长但避免容缺争议；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报流转争议待协调：附两边记录报负责人确定承办环节，向办事人书面说明待办节点；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给前环节拒绝跟踪：明知材料流转争议仍让办事人自行找人，不登记也不协调" }
      ]
    },

    /* --- C5 要素与资金配置（科员/副科：钱和物从手上过）--- */
    {
      id: 'dept.C5.c', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 1, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一笔{amount}的报销单缺了两张凭证',
      body: '是上个月下乡的差旅，住宿票和一张车票都找不到了。经办人说当时急着回来，票据后来丢了。财务那边说没凭证过不了账，让他自己想办法。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按财务规则核实遗失凭证：收情况说明、同行证明和可查支付记录，依法补凭后提出报销意见，不以口头证明替代必备票据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补取原始票据后报销：联系住宿与运输服务方取得合法补开凭证，接受办理时间延长；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺票报销审核：列明遗失凭证与支出证据，请财务负责人审查，审核前暂不支付；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拼凑他人票据报销：拿无关住宿和车票顶替真实支出骗过账" }
      ]
    },

    /* --- C7 复盘问责（科员/副科：写材料、被问话）--- */
    {
      id: 'dept.C7.c', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '领导要一份近期工作小结，明天开会要用',
      body: '不是年度总结，就是这三个月干了什么、还差什么。主任说别光写成绩，问题也要写，但要写得下去。手头只有零散的台账和几条批示。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据实汇总成绩问题与整改：台账、批示、办件量各拉一遍，成绩按数据说，问题挑两条能改的写，附下一步措施；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟围绕重点卡点写短版小结：保留真实数据与未完成事项，只选当前最需协调的问题，接受其他工作说明较少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交台账待确定小结口径：将零散办件与批示清单报主任，待审定重点后形成正式材料；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去问题虚报成绩：把未完成事项删掉，只写成绩与空泛加强掩盖真实卡点" }
      ]
    },

    /* --- D1 动议酝酿（副科：拿方案、提意见）--- */
    {
      id: 'dept.D1.c', affair: 'executive', phase: 2, roles: ['D', 'E'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级下发一个新文件，分管让你提本部门的落实意见',
      body: '文件写得很宽，落到本部门能干的其实就那么几条。分管要的是「我们准备怎么办」，不是「文件很重要」。他提醒：别把别人的活揽进来。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "对照职责制定落实任务：逐条对出本部门该干的、不该干的，列出三件今年能落地的事和时间表，需要别的部门配合的单列" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期实施本部门重点事项：先安排资源可保障的任务，需外部门协同的后续会商，接受覆盖面分批到位" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请明确文件职责边界：列明本部门与其他部门分工疑点，待上级审定后部署" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "作空泛表态推卸落实责任：只写高度重视并让上级重新部署，不承担已明确的本部门任务" }
      ]
    },

    /* --- D2 协商协同（副科：对外对接）--- */
    {
      id: 'dept.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'statistics',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '外单位要一份数据，口径跟本部门对不上',
      body: '对方按他们的口径要数，我们按自己的口径报数，两边差了三成。对方说先按他们的报，回头再核；你这边知道，一旦报出去，后面就按这个数走了。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "对齐统计口径再报数：把两边口径逐项列出来对，差异写清楚，能调的调，不能调的注明，双方签字确认后再报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "沿用本部门法定口径：据实报数并附换算说明，由对方按用途转换，接受两份数字表面不一致" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交口径差异会商：列明三成差距的来源，报双方统计负责人审定后再报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "同时丢出矛盾数字甩责：不核差异也不说明适用范围，让外单位任选一个作为正式数" }
      ]
    },

    /* --- D4 审批执行（副科：把关）--- */
    {
      id: 'dept.D4.c', affair: 'executive', phase: 4, roles: ['D'], size: 1, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一项沿用多年的做法，新规定出来后被否了',
      body: '这个做法在本部门用了七八年，一直没人说什么。新规明确不许，但改成按新规办，办件时间要翻倍，办事群众肯定有意见。窗口那边问：先按老办法过渡行不行。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "停用违规旧法并优化新流程：立即停用老做法，把新流程做出来并公示，同时在窗口加一个引导，把时限压下来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法缩小办理环节负担：立即执行新规，把合法可并行的步骤合并和预约辅导，接受增加窗口人力成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定新规衔接方案：停止被明令禁止的步骤，提交待办件处理请示，获审定后按新规续办" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放任窗口继续旧法：明知新规禁止仍授意各自通融，只要求别被发现" }
      ]
    },

    /* --- D5 要素与资金配置（副科/正科：预算、采购）--- */
    {
      id: 'dept.D5.c', affair: 'executive', phase: 5, roles: ['D', 'E'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度预算执行偏慢，财政那边来催进度',
      body: '到三季度，本部门项目支出才走了四成。财政说年底要考核执行率，让加快；可几个项目还在等验收，提前付款不合规。分管让你拿个办法。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法加快验收与真实付款：逐个过项目，能验收的抓紧验收付款，确实走不动的说明原因并申请结转，不搞虚假支出" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调减无法实施的年度预算：先付已验收项目，将确实不能完成的资金依规调整到成熟事项，接受原项目延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送预算执行困难请示：逐项列明验收卡点与未支付金额，申请结转或调整，不提前虚付" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "提前开票违规付款：项目未验收就支出资金，以虚假进度冲执行率" }
      ]
    },

    /* --- D6 复盘问责（副科：整改、被点名）--- */
    {
      id: 'dept.D6.c', affair: 'clerical', phase: 6, roles: ['D'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度考核材料要报，一项老问题又被点了名',
      body: '这个问题去年整改过一轮，今年督查又发现了同样的情况。材料里写「已整改」显然过不去，写「正在整改」又要被追问时间表。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实说明反弹并落实责任：如实写清为什么反弹，把制度化措施和责任人列出来，主动提出请上级复核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点修复反弹环节：集中改导致复发的流程，其他措施维持常态督查，接受全面整改分期完成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交反弹事实复核：附去年措施与今年证据，申请上级审定整改期限，不继续标已整改" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除被点名老问题：把复发事项从考核材料拿掉，隐瞒整改失败" }
      ]
    },

    /* --- E2 动议酝酿（正科：接任务、定方向）--- */
    {
      id: 'dept.E2.c', affair: 'executive', phase: 3, roles: ['E', 'M'], size: 1, cluster: 'livelihood',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级部署一项专项行动，明确要本部门牵头',
      body: '行动涉及五个部门，本部门牵头但不掌握别人的资源。别的部门态度客气，话里意思是「你们定，我们配合」。分管问你：这个头怎么牵。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拆分任务并建立联合调度：先把任务拆成几家能各自认领的清单，定联合办公和定期调度，第一次会就把责任分下去" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用分部门履职与集中汇报：明确各家法定任务，不集中抽人办公，定期会商衔接，接受协调速度较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报联合任务权责方案：列明资源缺口与分工，待上级确认牵头权限后组织" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "汇总报表甩掉牵头责任：把应由本部门协调的任务全分出去，问题出现不组织解决" }
      ]
    },

    /* --- E3 协商协同（正科：联合行动）--- */
    {
      id: 'dept.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 1, cluster: 'urban',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一项联合整治启动，边界上的事谁也不认',
      body: '整治范围跨了两个辖区，交界那一段谁也不愿意先动，说不是自己的责任区。群众已经把问题反映了两次。再拖下去，整治验收过不了。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法协调临时责任段并整治：现场核边界，经有权部门确认临时分工后双方签字实施，长期归属另行审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "自愿承担临时协助整治：经授权先处理紧急问题，费用和长期管辖后续会商，接受本部门短期工作增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报边界争议待划分：保留现场风险处置，将两地职责证据报上级明确，不擅改管辖" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "圈掉交界段逃验收：把两次群众反映的问题排除在整治范围，制造完成假象" }
      ]
    },

    /* --- E5 要素与资金配置（正科：资源分配）--- */
    {
      id: 'dept.E5.c', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一项服务要外包，几家都来打招呼',
      body: '外包金额不大，但后面年年有。来的几家资质都够，报价差得不多，其中一家是熟人介绍，另一家干过类似项目。分管说程序要合规，别的没多说。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按采购规则公开评审外包：按政府采购程序走，把服务标准和考核办法写细，评审全程留痕，熟人那家照常参评" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小首期服务范围：依法采购最必要服务并加强验收，后续年度再评估续采，接受分期采购成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交采购方案审核：列明标准、资质与考核办法，报采购负责人审定后组织评审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "量身设条件照顾熟人：把资格和评分写成介绍对象的优势，排斥其他合格供应商" }
      ]
    },

    /* --- E7 复盘问责（正科：总结、问责）--- */
    {
      id: 'dept.E7.c', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要一份可复制的经验材料，本部门其实没做出什么',
      body: '工作按部就班完成了，但要说「经验」，实在拿不出成套的做法。上级催得紧，说别的部门都报了，就剩你们。写虚了，现场会一开就露底。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实提炼已办成的小经验：挑一件真做成的事，把做法、卡点、怎么解决的原原本本写出来，宁可小一点" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "总结常规工作的可用流程：以真实办件环节和责任分工成文，承认尚无突出创新，接受亮点较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认经验申报范围：提交实际工作清单与成效证据，待负责人确定可推荐事项" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挪用他人成果申报：把其他部门经验改名冒充本部门已完成工作" }
      ]
    },

    /* --- M3 协商协同（正科/副处：对上对外的会）--- */
    {
      id: 'dept.M3.c', affair: 'executive', phase: 3, roles: ['M', 'P'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '人大代表建议交办下来，办起来要动别人的利益',
      body: '建议本身合理，但落实要调整现有分配，牵涉到另一个部门的存量。对方明确说「原则上支持」，具体到数字就不松口。答复期限在下个月。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协商可行方案并据实答复：先跟代表当面沟通边界，再拿两个可行方案去跟对方谈，谈成一个就答复一个" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "办理不争议的建议部分：依法落实本部门能做的事项，涉及存量调整另报协调，接受建议不能一次完整实现" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报利益调整争议：把合理建议与协同障碍提交政府协调，按时告知代表待审进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造职责理由拒办建议：明知属于本部门任务仍写不属职责转走" }
      ]
    },

    /* --- M5 要素与资金配置（正科/副处：定人定钱）--- */
    {
      id: 'dept.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '关键岗位的人要被借调走，一时没人顶',
      body: '借调是上级要的，推不掉。这个岗位手上的事只有他熟，台账、系统权限、对外联系都在他一个人身上。他一走，下个月的报表就没人报。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "交接清单并安排跟岗：先让他用两周把台账、权限、联系人交接成书面清单，指定一个能接的人跟岗，再放人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分拆岗位安排多人接手：如实移交台账与权限，一人负责报表、其他人接外联，接受协调成本增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请延后借调交接：报告报表断档风险，请上级批准缓期并确定交接期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放人后推掉未交接责任：不安排替岗也不核权限，下月报表失报再归咎借调人员" }
      ]
    },

    /* --- M6 复盘问责（正科/副处：追责到人）--- */
    {
      id: 'dept.M6.c', affair: 'supervisory', phase: 6, roles: ['M', 'P'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一项工作出了纰漏，上面要追责，追到哪一层没人说清',
      body: '纰漏是经办环节出的，但流程本身也有漏洞，定流程的是上一任。现在要报处理意见，重了下面不服，轻了上面不认。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分层认责并修补制度：把责任分成经办、审核、制度三层写清，经办按情节处理，制度和流程的漏洞由本级认下来并改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分别处理操作差错与制度整改：按查实情节先处理直接与审核责任，制度责任另审，不因旧流程自动免责" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交责任调查待审定：把经办、审核和制度证据交有权部门，待结论后报正式处理意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让已调前任独背责任：不核现任执行与审核问题，把纰漏全写给无法在场解释的前任" }
      ]
    },

    /* --- P2 动议酝酿（副处/正处：定盘子）--- */
    {
      id: 'dept.P2.c', affair: 'service', phase: 2, roles: ['P'], size: 2, cluster: 'livelihood',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一项民生实事要报项目，报多了完不成，报少了不好看',
      body: '上级要各条线报明年的实事项目，数量、投资、完成时限都要写死。报得实，考核好看但亮点不足；报得大，年底完不成要说明。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 2 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按财力与能力报实事项目：按现有财力和实施能力倒推，报三件能落地的，附资金测算和节点，宁可少报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中续建兼顾少量新建：在可兑现资金内安排续建项目和少数新任务，接受亮点规模较小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定实事盘子：提交资金测算与实施条件，待班子决定承诺数量与时限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报大项目抢亮点：明知钱和能力不足仍报大规模，以力争措辞掩盖无法完成" }
      ]
    },

    /* --- P3 协商协同（副处/正处：跨部门博弈）--- */
    {
      id: 'dept.P3.c', affair: 'supervisory', phase: 3, roles: ['P'], size: 2, cluster: 'urban',
      source: 'cross', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一项跨部门机制要签文件，对方把责任条款改软了',
      body: '会签稿回来，对方把「应当」改成了「可」，把「按时」改成了「及时」，还删了一条联合督办。签了，出了事就没人担；不签，这事推不动。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "谈实关键责任并报协调：把关键条款逐条摆出来谈，责任和时限写实，谈不下来的报本级政府协调" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留督办改用节点清单：接受部分弹性文字，但以附件明确责任人和截止日期，增加协同管理成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回会签争议待协调：列明被删责任条款，提交政府会商，暂不签发机制文件" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "签下免责条款放弃督办：明知无人承担关键任务仍照签，把未来问题留给执行人员" }
      ]
    },

    /* --- P6 复盘问责（副处/正处：兜底、担责）--- */
    {
      id: 'dept.P6.c', affair: 'executive', phase: 6, roles: ['P', 'M'], size: 2, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度考核排名靠后，上级要本部门说明原因',
      body: '排名是按一套指标算的，其中两项本部门先天吃亏：一项是基数，一项是历史欠账。真按指标解释，等于承认工作不行；强调客观，又像推责任。 上面给的期限是{days}内报回。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实说明差距并提出改进：先认自己的问题，把能改的指标列出改进措施；再如实说明基数与欠账的客观因素，附测算" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "承诺可控指标重点整改：如实附基数与欠账，将明年资源集中到本部门能改变的指标，接受其他差距短期保留" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请核查考核口径：提交历史基数和计算资料，请上级复核，排名未调整前不改正式数据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借客观因素拒绝整改：只责怪指标与历史欠账，隐去本部门可改的失误" }
      ]
    },

    /* ---- 补池 2026-11-14：people（原 4 张）---- */
    {
      id: 'dept.P6.b', affair: 'service', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '工单连续两个月排末位，市政府点名要听整改',
      body: '12345 工单满意率连续两个月排全市末位，{count}件集中在办事大厅「最多跑一次」不落地。市政府办公室发来约谈通知，{dept}连夜准备了一摞说明材料。',
      slots: { count: { kind: 'count' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "携真实台账复盘并落实整改：带着工单台账去约谈，逐件复盘堵点，能当场改的当场改，改不了的列时限责任到人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中整改大厅高频堵点：先解决最多跑一次的共性问题，其他工单按期限分批回访，接受满意率改善渐进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交工单评价复核申请：附真实争议件和整改计划，依法申请复核，现有未解决件继续登记" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "申诉排名拒办工单：把所有低满意归咎评价机制，不解决已查实窗口问题" }
      ]
    },
    {
      id: 'dept.C4.d', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '低保公示名单写混了两个重名户，经办人说「系统改不了」',
      body: '{place}的低保公示名单把重名的两家写混了，被错摘牌的那户找上门，下月就领不到钱。经办人说名单是系统批量生成的，改一条要走流程，让你「先别声张」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对原档案并办理更正：当日核对原始档案出更正函，同步报分管，向当事人书面说明致歉；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依法恢复应有待遇并行更正：核验资格后按允许的紧急补发路径申请恢复，公示和系统更正同步进行，增加对账工作；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定重名更正：提交两户原档与错误清单，申请负责人确定待遇恢复和公开更正流程；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住错摘名单不处理：明知当事人下月断款仍要求等批量更新，不报告错误" }
      ]
    }

  ], 'dept');

})(window.ST);
