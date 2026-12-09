/* ============================================================================
 * L5-content/lines/proc.js —— 条线「检察院」（人民检察院）
 * ----------------------------------------------------------------------------
 * 依据 P0323：检察机关承担审查起诉、侦查活动监督、公益诉讼、羁押必要性
 * 审查与线索移送；属「核心」档（法律监督者，既监督别人也受别人监督）。
 *
 * 本线的味道：手里一半是追诉权，一半是放过权。诉与不诉之间，隔着一整个人的
 * 人生；监督别人取证违法，自己却常被问「凭什么管」。
 * 八张覆盖：C1 阅卷证据瑕疵／C4 羁押必要性审查／C7 线索移送台账／
 * D2 公益诉讼线索评估／D5 侦查违法取证监督／M3 认罪认罚协调／
 * M6 说情与不诉压力／E7 案件质量评查。
 * 口径：正文不写具体数值，时限用 {days}，金额用 {amount}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'proc',
    name: '检察院',
    tier: '核心',
    depts: ['人民检察院', '检察院'],
    clusters: ['justice', 'office_affairs', 'statistics'],
    note: '检察机关：审查起诉、侦查活动监督、公益诉讼、羁押必要性审查、线索移送，诉与不诉都是权力'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：阅卷发现瑕疵）--- */
    {
      id: 'proc.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '卷宗里一份笔录，时间和讯问记录对不上',
      body: '审查起诉阅卷时发现，一份关键笔录的起止时间和同期的提讯登记差了一截。侦查人员说记得大概，让你别再抠这个。 办案期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟书面补证并依法审排除条件：书面提出补正说明要求，无法补正的依法排除该证据并记录在案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟要求书面解释再提交证据争点：先要求侦查机关书面说明，说明不清的提交检察官联席会议；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请关键笔录合法性审查：差异如实注明，不能未核便当足以认定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "忽略讯问时间冲突继续采口供：当没看见，反正口供和其他证据能对得上" }
      ]
    },

    /* --- C4 审批执行（科员：羁押必要性审查）--- */
    {
      id: 'proc.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 1, cluster: 'justice',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '在押人员家属递来病历，申请变更强制措施',
      body: '一份羁押必要性审查申请递上来，附了病历和家庭情况。案子还在侦查阶段，办案单位说人放出去可能串供。 办案期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核病历健康与办案风险提审查意见：依职权调取病历、核对在押健康记录，听取办案单位意见后按条件提出审查意见；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟征询办案单位后补齐材料审查：书面征询办案单位意见，材料齐全后提交审查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交羁押审查申请有权机关办理：记录本人病情线索，不能只采原单位意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压病历等移送逃避及时审查：材料太多没空看，先压着等案子移过来再说" }
      ]
    },

    /* --- C7 总结评估（科员：线索移送台账）--- */
    {
      id: 'proc.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '移送的线索台账，一半没有回执',
      body: '办案中发现的职务违法线索按程序移送出去，台账上记着，回执却没回来。上级检查要核对移交情况，你手上只有寄件单。 办案期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐件补真实回执闭合移送台账：逐件核对寄送凭证并请接收单位补出回执，形成台账闭环，说明未回执原因；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批补回执缺项另说明：能补的补回执，补不上的列出清单说明情况；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交未回执移送清单专项复核：附寄件凭证，不将寄出当已正式接收；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "自行伪造回执凑检查：自己补几张回执复印件，凑齐检查材料" }
      ]
    },

    /* --- D2 调研论证（分管副职：公益诉讼线索）--- */
    {
      id: 'proc.D2.a', affair: 'supervisory', phase: 2, roles: ['D'], size: 1, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一条公益诉讼线索，赔偿数额算下来不小',
      body: '群众反映某处水体长期受污，初查发现损害确实存在，鉴定要花{amount}。立案还是不立案，谁出钱做鉴定，室里要拿主意。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "固定公益损害并申请经费依法立案：先固定现场证据与走访材料，按条件立案，鉴定费用按程序申请专项经费" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展诉前督促再评估鉴定：符合立案条件即依法立案，必要鉴定分阶段安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交公益线索与鉴定预算审查：事实如实报有权机关，程序意见待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "假称证据不足压公益损害案件：压着不办，说证据不足、经费没着落" }
      ]
    },

    /* --- D5 监督检查（分管副职：侦查违法监督）--- */
    {
      id: 'proc.D5.a', affair: 'supervisory', phase: 5, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 2, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '查出一起超期羁押，办案单位说手续正在补',
      body: '监督发现某案羁押期限已过，卷里没有延押决定。办案单位说正在补办手续，希望检察机关「给个面子」不写进通报。 办案期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "书面纠正并督促依法结束超期羁押：依法提出纠正违法意见，要求限期整改并书面回复，超期期间立即督促依法处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正本案并限缩通报范围：责任仍依法核，不以未公开替代纠正" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交超期事实专项审查：即时督促有权机关合法处置，不倒签延押" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去超期等后补手续：不记录，反正手续最后会补齐" }
      ]
    },

    /* --- M3 协调会商（正职：认罪认罚协调）--- */
    {
      id: 'proc.M3.a', affair: 'supervisory', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '认罪认罚的量刑建议，法院说幅度不合适',
      body: '联席会上，法院提出检察院的量刑建议幅度过宽、类案不统一。检察院这边说幅度是为了给法庭留裁量空间。两边各执一词。 办案期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立类案量刑比对与偏差纠正：建立类案量刑比对机制，定期通报偏差，量刑建议精确化的同时保留合理幅度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一常见罪名合法量刑尺度：先就几类常见罪名统一幅度口径，会签纪要" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两院幅度分歧联席审议：各机关依法独立办理，待统一指导后改类案规则" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "轻提所有量刑避免部门争执：为了不吵架，量刑建议一律往轻里提" }
      ]
    },

    /* --- M6 处置问责（正职：不诉压力）--- */
    {
      id: 'proc.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '一件案子拟不起诉，说情的人排到了门口',
      body: '案件事实清楚，依法可以相对不起诉。消息传出去后，当事人的关系人接连打招呼，提出愿意「补偿损失」，只求别起诉。 办案期限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法听证不起诉并报告说情：按法定条件审查并公开听证，说情情况如实记录、报告纪检部门，不受干预作决定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法办本案后书面释法：说情依法记录报告，听证按案件需要安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交相对不起诉条件集体审查：附补偿与干预记录，不以私下协议替代审查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭关系补偿协议放弃合法审查：不核条件便办理不起诉并隐去说情" }
      ]
    },

    /* --- E7 总结评估（常务副职：案件质量评查）--- */
    {
      id: 'proc.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '质量评查发现几件不捕不诉说理太薄',
      body: '案件质量评查抽了{days}的卷，几件不批捕、不起诉的文书说理只有两三句。评查报告要定性，办案人说案多人少，实在写不动。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "认定说理缺口并建模板抽查：按评查标准认定为说理不充分，提出整改要求并建立文书说理模板与抽查机制" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补个案说理再纳下轮评查：认定为瑕疵，要求补充说理并纳入下轮评查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评查说理标准专项复核：保留薄弱文书，不笼统按总体良好过审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "更换坏样本造优秀评查：把抽到的几件换成写得好的，评查结论写优秀" }
      ]
    }

  ], 'proc');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
