/* ============================================================================
 * L5-content/lines/audit.js —— 条线「审计」（单列母条线；统计事务并入本线）（审计局／审计厅／统计局）
 * ----------------------------------------------------------------------------
 * 依据 P0306：审计机关承担经济责任审计、专项资金与政府投资项目审计、
 * 问题线索移送与整改督查，属「重要」档（碰硬、耗人、得罪人）。
 *
 * 本线的味道：账本里的每一行都可能指向某个人的前途。你在别人的账里找问题，
 * 别人在你的报告里找措辞；定性一个词，挪一挪就是两种结局。
 * 八张覆盖：C1 进点要资料／C4 挪用迹象／C7 整改销号／D2 责任定性口径／
 * D6 超概算来求情／M3 移送与部门协调／M6 线索被压／E7 整改回头看。
 * 另四张为统计事务（并入本线）：C4 数据质量核查／D2 口径争议／E3 抽样调查落地／M5 数字被要求调整。
 * 口径：正文不写具体数值，金额用 {amount}，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'audit',
    name: '审计（含统计事务）',
    tier: '重要',
    depts: ['审计局', '审计厅', '审计署', '统计局', '统计厅', '国家统计局', '统计调查队'],
    clusters: ['statistics', 'office_affairs', 'commerce_soe'],
    note: '审计口：经济责任审计、专项资金挪用移送、政府投资超概算、整改问责，账里找问题、报告里争定性；统计事务并入：数据质量、口径争议、抽样调查'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：进点要资料）--- */
    {
      id: 'audit.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '要的资料清单送过去，对方说会计休假了',
      body: '审计进点前把资料清单递过去，对方办公室说会计休假、档案在整理。离进点只剩{days}，清单上大半还没回话。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法催取资料并提出进点协调意见：按审计程序下达书面通知，逐项列明报送时限，同步报请分管领导协调被审计单位主要负责人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用电子数据先行审查：纸质原件限期补交，以较晚核原件换取进点前先锁定重点；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审计组决定资料缺失处置：附催办记录，按程序通知补交，进点安排由组长审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把对方不配合当借口拖延进点：不发正式通知和缺件清单，将准备责任推给对方" }
      ]
    },

    /* --- C4 审批执行（科员：挪用迹象）--- */
    {
      id: 'audit.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 1, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '专项资金有一笔挪去填了别的窟窿',
      body: '比对流水发现，一笔专项资金绕了两道账，最后进了另一个项目的支出。凭证都齐，签字的人来打招呼说先别往报告里写。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟固定专项资金挪用链条并报审：把资金流向逐笔追踪成链条，固定证据和经办人证言，写入审计底稿并按程序上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开资金追回与责任取证：已证实用途不符的提出整改，干预和签批责任另核，以分段形成结论换取违规资金先得到纠正；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审计组审议资金用途定性：附两道账流向和批复，审定前不自行修改问题披露；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "答应说情人删去挪用凭证：从抽样中剔除证据，隐瞒专项资金被挪作他用" }
      ]
    },

    /* --- C7 总结评估（科员：整改销号）--- */
    {
      id: 'audit.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '整改台账要求全部销号，实际只改了头两条',
      body: '上轮审计提出的问题，整改报告说已全部完成。你手上只有前两项的佐证材料，后面的都写着「持续推进」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按逐项证据核验提出真实销号意见：逐条要佐证材料，未完成的如实标注并列入下一轮跟踪，把销号条件写清楚；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批销号已核实整改事项：前两项确认完成，其余退回补证，以延后整体销号换取不混同已改和未改；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请明确缺证事项销号标准：附持续推进清单，未满足条件前保持待核状态；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补造整改说明凑齐销号：替责任单位编写未证实完成内容" }
      ]
    },

    /* --- D2 调研论证（分管副职：责任定性）--- */
    {
      id: 'audit.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '经济责任审计定性，一个词能改人一生',
      body: '审计发现的问题，是写「直接责任」还是「领导责任」，两边都有依据。被审计的同志刚提任不久，组里意见不一。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按职责与决策证据确定经济责任：按职责分工、决策记录和签批留痕逐项比对，该定什么定什么，理由写进底稿备查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项定性证据充分的责任：已明事项先认定，争议部分交业务会议研判，以较晚全部定责换取不把不同责任混写" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审计业务会议裁定责任争议：并列直接与领导责任依据，本级暂不确定结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情减轻干部经济责任：因其刚提任而弱化事实和责任，影响依法定性" }
      ]
    },

    /* --- D6 处置问责（分管副职：超概算）--- */
    {
      id: 'audit.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '政府投资项目超概算，建设单位带着方案来了',
      body: '一个项目结算超概算{amount}，建设单位说都是设计变更，材料里夹着几份补签的手续。他们提出把超支摊到后续年度消化。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实披露超概算与补签程序问题：核查变更审批的时序和签批权限，超概算照实披露并移送主管部门，整改建议写明追责路径" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开合法变更与违规超支整改：合法新增按规定申请概算调整，未批准部分另追责，以分项处置换取合规建设不被整体否定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主管部门复核变更审批权限：附时序和超支金额，未认定前不接受摊到后年的结案方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接受建设单位私下方案删除超支：隐去补签证据，掩盖未经批准的概算突破" }
      ]
    },

    /* --- M3 协调会商（正职：移送协调）--- */
    {
      id: 'audit.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '线索要移送，接的部门说要先看看轻重',
      body: '审计查出的问题够得上移送，对口部门说希望先「内部整改」，别一上来就走程序。会上一半人主张移送，一半人主张缓。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按移送标准依法处置审计线索：按移送标准和证据条件判断，够格就移送并做好材料交接，不够格的写清整改与跟踪安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开应移送线索与一般整改问题：证据达标的立即移送，其他限期整改，以分类处理换取不把普通问题一概司法化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请业务会议审定移送条件：附证据和对口部门意见，审定前暂不自行改变线索性质" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "替对口部门压下达标线索：用内部整改替代必须履行的移送程序" }
      ]
    },

    /* --- M6 处置问责（正职：线索被压）--- */
    {
      id: 'audit.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '已移送的线索被退回来，说证据不够',
      body: '移送出去的线索被退回，理由是「证据尚不充分」。被审计单位随即表示愿意「主动说明情况」，希望审计这边先结项。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按补正要求补证移送并拒绝结项交换：按退回意见补充证据再移送，不合格的转为整改事项跟踪，不接受「先结项」的交换" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开项目整改与线索补证：整改独立跟踪，线索满足标准即重新移送，以分轨管理换取项目工作不整体停住" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请接收机关确认补证清单：保留线索和现有证据，明确要求后依法补正" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把移送线索降成会计差错结案：迎合被审计单位撤回调查，放弃必要补证" }
      ]
    },

    /* --- E7 总结评估（常务副职：整改回头看）--- */
    {
      id: 'audit.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '整改回头看，制度文件发了但没执行',
      body: '整改期限刚过{days}，被审计单位报来材料，新制度也发了，看文件挺齐整。回头看抽查发现，报销审批还是老样子在走，制度挂在墙上。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按制度实际执行认定整改并继续督办：按整改标准认定「未实质整改」，列明抽查证据，提出再整改期限并纳入下一年度跟踪审计" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项确认制度与执行整改：制度文本完成部分记录在案，报销执行单独限期纠正，以分段结论换取承认真实进展而保留未改责任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请复核整改销号条件：附旧流程抽查证据，待业务会议审定执行标准" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "违规签销号掩盖制度未执行：隐去抽查发现的继续违规，伪装制度已运行" }
      ]
    },

    /* ================= 统计事务（并入审线） ================= */

    /* --- C4 推动落实（科员：数据质量核查）--- */
    {
      id: 'audit.C4.b', affair: 'clerical', phase: 4, roles: ['C'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '月度报表增速太齐整，一眼看出是凑的',
      body: '十几个乡镇报上来的月度指标，增速都刚好落在目标线上下零点几个点，齐整得不像话。你把{place}的原始台账调出来，分项加起来对不上总数。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对原始台账后提出数据更正：逐家调阅原始台账与凭证，把对不上的重算，形成核查记录并要求书面说明后修正数据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批更正异常乡镇数据：先核风险最高两家，其他保留待核状态不作正式汇总，以延后全部入库换取有限人力优先查重点；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核指标口径和总分差异：附原始台账，确认前暂不出具可信总数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "将明显凑数数据直接汇总：忽略分项与总数不符，掩盖统计造假" }
      ]
    },

    /* --- D2 方案细化（分管：口径争议）--- */
    {
      id: 'audit.D2.b', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同一个数，两种口径，差出一个百分点',
      body: '上级要的本月{project}数据，按老口径算和按新口径算差了一截。业务科室说按新口径报好看，综合科室说新旧不可比、得注明。两边都等你定。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "并列口径差异并依法确认报数：两个口径同时报出并注明差异原因与可比性说明，报请上级确认采用哪一个，留档备查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按最近有效通知口径报主表：老口径另附可比对照，以增加说明篇幅换取主报数符合现行要求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请上级确认新旧口径适用：列差值与不可比原因，未定前暂缓争议数据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑好看的数报送而隐去口径：用报表美化替代合法统计标准" }
      ]
    },

    /* --- E3 协调推进（执行层：抽样调查落地）--- */
    {
      id: 'audit.E3.a', affair: 'service', phase: 3, roles: ['E'], size: 1, cluster: 'statistics',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '抽样调查抽到的户，一半没人在家',
      body: '样本框里抽中的户，跑了两天只访到一半，剩下的要么外出务工、要么不愿配合。期限还剩{days}，数据缺一块就交不了差。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法使用备用户保持样本结构：按抽样方案启动备用户替换并记录替换理由，联系村社干部陪同上门，确保样本结构与原方案一致" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改用预约回访保留原样本：电话约时或远程访谈在方案允许范围内采集，以增加等待换取避免替换造成样本偏移" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调查负责人调整抽样安排：如实列未访户和原因，获得批准前不自行补值或换户" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拿邻居情况冒填未访户：虚构调查记录，掩盖样本未完成" }
      ]
    },

    /* --- M5 跨部门协调（正职：数字被要求调整）--- */
    {
      id: 'audit.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '会前有人打招呼：这个数能不能「再核一核」',
      body: '汇总数出来比预期低了一截。开会前，{person}打来电话，说能不能「再核一核」，别在会上太难看。核与不核，数都在你手里。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按凭证复核并如实向会议报告：按核查程序复核一遍，复核结论与原始凭证一并报会，并在会上说明数据来源与不可调整的理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分列实绩与未实现目标报告：保留原始数，另附差距原因和改进计划，以承受较低当期评价换取会议能判断真实改进空间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请业务口复核争议数据：附原始凭证与来电要求，结论未定前不调整数值" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按说情要求虚增统计数：缺凭证也把数据调高，承诺以后补证" }
      ]
    }

  ], 'audit');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
