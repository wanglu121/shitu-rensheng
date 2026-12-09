/* ============================================================================
 * L5-content/lines/npc.js —— 条线「民众代表大会」（委员会常委会）
 * ----------------------------------------------------------------------------
 * 依据 P0322：代议机关承担法规草案审议、规划与预算审查、述职测评与专题
 * 询问、人事任免表决；属「重要」档（程序性极强，一步不合规全盘推翻）。
 *
 * 本线的味道：手里是程序权，用错一步就白忙。会要开得规矩，话说得留有余地；
 * 表决器按下之前，什么都可以商量，按下去之后什么都不能改。
 * 八张覆盖：C1 草案征求意见／C4 预算数字对不上／C7 议案归档／
 * D2 专题询问选题／D5 述职测评组织／M3 任免议案异议／
 * M5 预算执行监督／P3 会议主持与表决。
 * 口径：正文不写具体数值，金额用 {amount}，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'npc',
    name: '民众代表大会',
    tier: '重要',
    depts: ['民众代表大会', '委员会常委会'],
    clusters: ['office_affairs', 'statistics', 'archive'],
    note: '代议机关：法规草案审议、规划与预算审查、述职测评与专题询问、任免表决，程序一步错就全盘返工'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：草案征求意见）--- */
    {
      id: 'npc.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '法规草案征求意见回来，部门意见顶上了',
      body: '草案发给几家单位征求意见，回来的件里两条意见正好相反，都写「建议按此修改」。离一审只剩{days}，汇总稿要出了。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟并列依据与处理建议提交讨论：把相反意见并列摆出、各自依据写清，附处理建议，一并提交法制委员会讨论；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依据上位法提出一主一备方案：按上位法和职责边界先取一条，另一条列为审议时的备选意见；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交相反意见请法制委员会裁定：汇总稿保留争议，不拼接矛盾条款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "悄悄删掉争议意见避审议：把有争议的两条悄悄删掉，别在会上吵" }
      ]
    },

    /* --- C4 审批执行（科员：预算审查）--- */
    {
      id: 'npc.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '预算表里的数，加总对不上报告里的口径',
      body: '审查预算草案时发现，几处明细加起来和报告表述不一，差在{amount}上下。财政部门说是「口径不同」，催着尽快初审。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟列差异并要求说明后再审：逐项列出差异并书面请财政部门说明口径和依据，未说明清楚的不列入初审通过意见；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟附差异清单作有条件初审建议：先审无争议部分，争议数待书面补明，不直接认定通过；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交预算口径差异专项复核：暂缓争议部分审查结论，保留财政原表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过差额审核放预算过关：不看这几处，反正大会表决时也没人逐行核" }
      ]
    },

    /* --- C7 总结评估（科员：议案办理归档）--- */
    {
      id: 'npc.C7.a', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表对办理结果不满意，要求重新答复',
      body: '一件议案办结归档了，代表在反馈表上写了「不满意」，还附了一段现场照片。按程序要重新交办，承办单位却说是代表误解。 要求在{days}前答复代表。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟重交办并当面听代表意见：按程序重新交办并当面听取代表意见，把办理过程材料一并退回补充；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重交办限期书面整改答复：重新交办，要求承办单位限期书面答复并说明改进措施；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交不满意办理结果复核：保留照片与反馈，按程序决定重新交办方式；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住不满意反馈掩盖办理缺陷：把不满意反馈压下来，反正统计时不看这一栏" }
      ]
    },

    /* --- D2 调研论证（分管副职：专题询问选题）--- */
    {
      id: 'npc.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专题询问选什么题，几家都想避开自己的口',
      body: '拟了几个询问题目，涉及的都是群众反映集中的事。相关单位私下都表达了「希望换个角度」，题目还得你定。 要求在{days}前答复代表。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按群众反映与法定职责选题：按群众反映量和法定职责选题，题目和拟问要点一并报主任会议确定，不受私下意见影响" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中两项难题并简化其他议题：选群众反映最集中的两个，另一个换成温和些的" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交候选题请主任会议审定：附反映量与各方意见，依法确定专题询问" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把扎手题换成成绩题：把扎手的题换掉，专门挑成绩类的问" }
      ]
    },

    /* --- D5 监督检查（分管副职：述职测评组织）--- */
    {
      id: 'npc.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '述职测评票收上来，有人想看看谁投了不满意',
      body: '测评刚结束，票还在桌上。一位被测评的同志托人来说，想核对一下不满意票是哪几张，好「改进工作」。 要求在{days}前答复代表。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "封存匿名票并依规统计报告：明确测评匿名性不受干预，票当场封存按规定统计，结果按程序报主任会议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "双人统计只反馈合法汇总：当场封票、双人统计，只反馈汇总结果，不提供明细" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议审定测评信息公开范围：票据依规保管，不提供可识别投票人明细" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泄露票面笔迹让对象追不满意者：让他看一眼票面笔迹，回头自己心里有数" }
      ]
    },

    /* --- M3 协调会商（正职：任免议案异议）--- */
    {
      id: 'npc.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '任免议案上会前，有委员提出不同看法',
      body: '人事任免议案已列入议程，会前有委员反映拟任人选的情况需要说明。提名单位说材料已经报齐，不必再议。 要求在{days}前答复代表。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "请提名单位到会说明后依法表决：按程序请提名单位到会作说明，委员意见记录在案，符合规定的照常提请表决" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "会前书面回应委员关注再审议：会前安排一次沟通，把委员关注点请提名单位书面回应" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓争议任免议题报会议同意：记录尚待说明情况，按规则补充后再议" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖到无人质疑才重上议案：回避实质说明，不依法回应委员" }
      ]
    },

    /* --- M5 监督检查（正职：预算执行监督）--- */
    {
      id: 'npc.M5.a', affair: 'deliberative', phase: 5, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '预算执行过半，几个项目一分没动',
      body: '预算执行监督进行到{days}，几个重点项目支出进度几乎为零，钱躺在账上。财政部门说在等手续，项目单位说在等钱，报告怎么写？',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实点卡点并提常委会调整审议：照实写进度并列出卡点，要求限期说明并提出调整建议，纳入常委会审议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "点低进度项目并限期要说明：报告列出进度靠后的项目，要求书面说明原因" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交预算执行差异专项审查：真实报告零支出，待会审确定询问与调整" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改项目支出表制造均衡进度：把进度表改一改，看起来均衡些再报" }
      ]
    },

    /* --- P3 协调会商（正职：主持会议与表决）--- */
    {
      id: 'npc.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '表决前有人要求再议，议程已经走到这一步',
      body: '一项议案进入表决环节，有组成人员当场提出还有重要情况没说清。按规则可以暂缓表决，但会议日程已经很紧。 要求在{days}前答复代表。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法暂缓表决并另排充分审议：按议事规则处理，经会议同意暂缓表决并记录在案，另行安排审议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "当场补说明后由会议决定是否表决：要点足够才依法续表决，仍有缺口则报会议暂缓" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交程序异议请会议裁定：记录提议，依规则决定继续或延后，不自行忽略" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "装作未听见强推表决：当没听见，直接宣布进入表决" }
      ]
    }

  ], 'npc');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
