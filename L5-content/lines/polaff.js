/* ============================================================================
 * L5-content/lines/polaff.js —— 条线「政法委员会」（委员会工作部门，核心档）
 * ----------------------------------------------------------------------------
 * 依据 P0316：政法工作领导与统筹协调、政法队伍建设、维稳与社会治安综合治理
 *   协调；主办典型——重大疑难复杂案件协调、政法队伍教育整顿、
 *   群体性事件的政法口统筹协调（只协调、不代替具体办案）。
 *
 * 本线的味道：权力不大，位置极重——开会时坐主位，散会时无权办。
 *   ① 所有事都卡在「我是协调，不是主办」这条线上：越一步就是越权
 *   ② 案子在公安、检察、法院手里，你只能催、只能问、只能记纪要
 *   ③ 出事之后第一个被问的往往是政法口：你们不是统着吗
 *
 * 8 张：C 3 / D 2 / M 2 / P 1。口径：模板不写数值，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'polaff',
    name: '政法委员会',
    tier: '核心',
    depts: ['政法委员会', '政法部'],
    clusters: ['justice', 'office_affairs', 'statistics'],
    note: '政法口：统筹协调、队伍建设、维稳综治；只协调不办案，定程序不定实体，涉具体案件一律交办案单位'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：把各家的说法收齐）--- */
    {
      id: 'polaff.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一起疑难案子，几家单位都在推',
      body: '一起疑难案子，公安说证据不够，检察说退回补充，法院说超期了。三家各说各的理，基层把材料报上来，要求政法口出面协调。 要求{days}内把材料补齐。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核三家意见并列争点报协调：先把三家的书面意见收齐，按争议点列成清单，报分管确定协调会时间和议题；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟电话核卡点形成阶段说明：分别打电话问清卡在哪，整理成一份情况说明报上去；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转材料报请分管审定协调议程：把材料原样转给分管，附一句「请指示」；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, decide: 'improper', text: "压材料等三家自行解决：先压着，等三家自己商量好再说" }
      ]
    },

    /* --- C4 审批执行（科员：教育整顿的台账关口）--- */
    {
      id: 'polaff.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '教育整顿整改材料，几家交的是同一套',
      body: '队伍教育整顿要报阶段台账，几个政法单位交上来的整改材料是同一套模板，措施都写着「加强学习教育」。上级要看具体到人到事的。 要求{days}内把材料补齐。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退回按具体责任结果重报：把材料退回，按问题清单要求逐条写清整改人、时限和结果，收齐后统一报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报阶段材料并附补正清单：先报上去，另附一份说明，指出哪几家需要补正；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交雷同整改材料专项复核：原件保留，未核实措施不计已完成；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "替各单位编整改事实凑报告：自己替几家把材料重写一遍，看着像样就行" }
      ]
    },

    /* --- C7 结果回写（科员：考核数据的口径）--- */
    {
      id: 'polaff.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '综治考核数据，各家报的口径不一',
      body: '综治考核要汇总各单位的数，公安报的发案、司法报的调解、信访报的件数，统计年度和口径都不一样。报上去要排名，谁都不想垫底。 要求{days}内把材料补齐。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟统一时间口径再核算排名：统一口径和时间区间，把差异项标出来，重算一遍再排名，调整理由一并说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留原数分项报告弱化排名：按各单位原数汇总，另附口径说明，排名只作参考；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交统计口径会审：原始数据分列，未统一前暂缓综合排名；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑好看数据拼出考核名次：谁报的数好看用谁的，先把名次做上去" }
      ]
    },

    /* --- D2 前置把关（分管副职：维稳预案，越权的诱惑在这里）--- */
    {
      id: 'polaff.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'key', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '征地聚了人，政法口要出维稳预案',
      body: '一个项目征地引发群众聚集，连着几天有人到工地。政府那边在处理，政法口要出预案：谁到场、谁谈、什么情况下请警力支援。 要求{days}内把材料补齐。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确协调职责与法定处置权限：预案只写政法口的协调职责和到场顺序，处置权限留给属地政府和公安，重大措施报批" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排现场沟通警力另依法审批：先出协调方案，明确政法口派人到场沟通，动用警力另按程序报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交维稳预案合法性审查：旧预案仅作参考，按本次风险报审" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "越权命令控制聚集带头人：直接给公安下指令，先把带头的几个控制起来" }
      ]
    },

    /* --- D6 监督问责（分管副职：违纪线索要不要自己先处理）--- */
    {
      id: 'polaff.D6.a', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '干警违纪线索转来，要不要先内部谈',
      body: '一条反映干警办案不规范的线索转到政法口，涉事的是个老同志。有人建议先在队伍内部谈话提醒，别往纪检报。上级要{days}内给说法。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法移送线索并完善队伍管理：按规定把线索移送纪检，同时把队伍管理上的漏洞写成整改建议，一并报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核基本性质再依法分流：先核实基本事实，属违纪的移送，属作风问题的内部提醒并留记录" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交办案不规范线索专项审查：单位可说明情况，不用谈话替代法定移送" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "内部谈话压住应移送线索：先压下来做内部谈话，不往纪检报，保住队伍的面子" }
      ]
    },

    /* --- M3 决策拍板（正职：协调会上的那条边界）--- */
    {
      id: 'polaff.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '案件协调会上，三家政法单位谁也不让',
      body: '协调会上，公安要捕、检察要退、法院要判，谁也不让。案子拖了快一年，当事人家属一直在跑。会议纪要怎么写，等于给案子定了调。 要求{days}内把材料补齐。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纪要只列合法程序与反馈要求：纪要只写协调结论和下一步程序要求，不碰案件实体判断，要求三家限期书面反馈" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "记全争点并由各办案机关依法把关：不让协调会替公安检察法院定实体结论" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交程序分歧请专题审议：各机关意见原文入档，待合法衔接指导" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "拍板个案实体让三家照办：当场拍板定个结论，让三家照这个办" }
      ]
    },

    /* --- M5 要素与资金配置（正职：政法经费的分配）--- */
    {
      id: 'polaff.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '政法口的专项经费，几家都在争',
      body: '政法口的专项经费要分到公安、检察、法院、司法几家，报上来的需求加起来远超盘子。谁多一点谁少一点，背后都是班子的面子。 要求{days}内把材料补齐。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按人数装备与执行率配置预算：按各家实有人数、装备年限和上年执行率测算，定分配原则并公示，报班子审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保障急需装备办案经费：先保几家最急的装备和办案经费，其余按比例往下压" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专项经费方案班子会审：列合法用途与总量缺口，待审定分配" },
{ tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "给关系近单位多分经费：跟谁关系近多给点，反正都在盘子里" }
      ]
    },

    /* --- P2 前置把关（委员会正职：改革试点表不表态）--- */
    {
      id: 'polaff.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要政法口报改革试点方案',
      body: '上级推一项政法领域改革试点，要地方先报方案。涉及公安、检察、法院的职权调整，谁都不愿先动自己那一块。上级要{days}内报。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "摸清权责后报可依法试点部分：先摸清三家的权责边界和顾虑，方案只写能试的部分，风险点写实并报上级确认" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按框架申报并列待授权事项：按上级框架报一版，把涉及职权调整的部分标为待商" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级确认试点授权边界：原权责不擅改，获批后再定方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "包装无法落地职权调整骗试点：把最难的那块写得很漂亮，反正试点不一定真落地" }
      ]
    }

  ], 'polaff');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
