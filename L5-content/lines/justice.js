/* ============================================================================
 * L5-content/lines/justice.js —— 条线「司法」（司法局／司法厅）
 * ----------------------------------------------------------------------------
 * 依据 P0312：司法行政序列承担行政复议纠错、行政执法监督、律师公证鉴定
 * 行业惩戒、社区矫正与安置帮教，属「重要」档（涉群众与企业，出事即上访）。
 *
 * 本线的味道：管的是别人手里的权——复议要纠兄弟单位的错，监督要找执法队的茬，
 * 惩戒要对律师行业开刀。法条在手里，人情在门外，两头都不好落笔。
 * 八张覆盖：C1 复议申请受理／C4 投诉材料被压下／C7 矫正台账补录／
 * D4 撤销处罚决定／D6 逐利性罚款被点名／M3 与法院协调衔接／
 * M5 案卷评查同案不同罚／E7 行业惩戒整改评估。
 * 口径：正文不写具体数值，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'justice',
    name: '司法',
    tier: '重要',
    depts: ['司法局', '司法厅'],
    clusters: ['justice', 'office_affairs', 'livelihood'],
    note: '司法行政口：行政复议纠错、执法监督与逐利性罚款整治、律师公证鉴定惩戒、社区矫正脱管，纠别人的错也担自己的责'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：复议申请进来）--- */
    {
      id: 'justice.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一份复议申请，受理期限眼看要过',
      body: '申请人寄来的材料缺一份证据清单，信封上的邮戳已经过去好几天。登记在你这儿，受理期限只剩{days}，逾期不受理也是要担责的。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联系补正并保全受理期限：当日联系申请人补正并留痕，按邮寄时间起算受理期限，书面告知补正事项；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟登记补正再依法决定受理：先电话通知补正，同步把受理底稿做出来，等他补齐；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定补正与受理期限：附邮戳和缺件，书面告知申请人依法补正；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压件至过期后借缺件退回：把申请压在抽屉里，等过了期限再说材料不合格" }
      ]
    },

    /* --- C4 审批执行（科员：投诉材料被要求压）--- */
    {
      id: 'justice.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 1, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '当事人投诉律师收费，有人打招呼让缓一缓',
      body: '投诉人带着转账记录来了三趟，情绪很冲。所里有人递话来，说这家所的主任跟上面熟，让先放一放再办。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟受理投诉并固定收费证据：按程序当日登记受理，把证据固定下来，向投诉人书面告知办理时限，不受打招呼影响；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调双方核对收费依据：登记受理，先组织双方核对收费依据，程序照走；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交投诉材料按流程审查：书面告知期限，办理意见由主管依法审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾关系劝撤投诉：以打了也赢不了阻止当事人依法投诉" }
      ]
    },

    /* --- C7 总结评估（科员：台账补录）--- */
    {
      id: 'justice.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '矫正对象脱管，系统里却是按期报到',
      body: '一次抽查发现某矫正对象连着{days}没露面，平台记录却显示按时签到。台账是你经手录入的，考核前要报整改。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实更正并报查失联对象：立即核查行踪、报上级并启动查找程序，如实更正平台记录，把签到核验改成现场加视频双确认；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报告失联并集中核实录入差错：先找人和补做教育，再试行视频核验而不全面改平台；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报签到疑点提请脱管审查：保全平台记录，依规启动查找并等待主管认定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补假签到应付考核：替他补几个签到，考核先过了再说" }
      ]
    },

    /* --- D4 审批执行（分管副职：撤销兄弟单位处罚）--- */
    {
      id: 'justice.D4.a', affair: 'service', phase: 4, roles: ['D'], size: 1, cluster: 'justice',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '复议要撤一份处罚，作出单位说不给面子',
      body: '审查下来，那份处罚认定事实不清、程序有瑕疵，依法应当撤销。作出单位的副局长打来电话，说撤了队伍就不好带了。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法撤销并提出同类执法整改：按法定条件作出撤销决定，把理由和建议写透，同时函告该单位规范同类执法" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "撤销本案并提供程序指导：先纠正个案，不立即开展全单位同类案专项复查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交复议案件集体审议：附事实及程序瑕疵，依法在审限内作出决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾单位面子维持错误处罚：维持原处罚，写几句「建议今后注意」" }
      ]
    },

    /* --- D6 处置问责（分管副职：逐利性罚款被点名）--- */
    {
      id: 'justice.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: true },
      title: '执法队罚款冲收入，被上面点名通报',
      body: '上级通报指出某执法队把罚款当收入指标，同类违法罚额悬殊。队长来汇报，说都是按目标任务压下来的。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "取消罚款指标并倒查裁量：暂停该队罚款考核挂钩，倒查案卷纠正畸重畸轻，把裁量基准和罚没分离写进整改方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "复核明显异常案件再整改考核：组织案卷复核，纠正明显不当的处罚，对队长诫勉谈话并报整改情况" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报罚款考核问题申请专项审查：保全案卷和指标文件，依程序审定责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒通报所指问题：未核实便称只是个别现象" }
      ]
    },

    /* --- M3 协调会商（正职：与法院衔接）--- */
    {
      id: 'justice.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '法院要人，矫正机构说管不了，会开成僵局',
      body: '一名矫正对象被法院传唤未到，法院认为是监管不力，矫正机构说人早就不在辖区。两边都要对方先出证明。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立交付与查找协作流程：推动建立交付执行与查找协作的书面流程，明确各自出具材料的情形和时限，会上形成纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "联合查找本案再讨论常设机制：先就这一案联合查找，出具情况说明，衔接机制下次专题再议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交双方说明提请联席审议：保持依法查找，等会议确认各自责任边界" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把查找责任全部推给法院：把责任推给法院，说人不在辖区不归我们管" }
      ]
    },

    /* --- M5 监督检查（正职：案卷评查同案不同罚）--- */
    {
      id: 'justice.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案卷评查翻出同案不同罚，差的不是一点',
      body: '评查比对同类案件，罚额上下差得离谱，卷里还夹着几张没入卷的谈话记录。评查报告要不要点具体案号，室里等你定。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐案公开问题并完善裁量机制：报告如实点案号点问题，同步推行裁量基准和案卷全程留痕，明确整改责任和时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分层通报单位问题并移交个人责任：整改报告点单位及案号，个人线索另走问责程序" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评查报告专项复核：附异常案卷，待复核意见后确定整改和公开范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "将问题报告改为经验总结：把评查报告改成经验总结，问题一笔带过" }
      ]
    },

    /* --- E7 总结评估（常务副职：行业惩戒整改评估）--- */
    {
      id: 'justice.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '律师行业惩戒整改到期，效果要如实评',
      body: '上一轮指出的惩戒偏轻、公示不及时，整改期限已过{days}。协会报来自评「全部完成」，但你手头的投诉台账还在往上走。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐项核实惩戒整改并明确后续要求：调取整改期内的惩戒决定和公示记录逐项对，未达标的写清理由并提出下一阶段要求" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点抽查后作阶段评估：只对已核实部分下结论，未查部分注明待复核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交协会自评申请复核：附投诉趋势，待专项审查后确认是否完成" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "直接签整改到位推责他口：直接签「整改到位」，反正投诉的事归别的口" }
      ]
    }

  ], 'justice');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
