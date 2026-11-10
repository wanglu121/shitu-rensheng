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
        { tier: 'great', mods: {}, text: '按审计程序下达书面通知，逐项列明报送时限，同步报请分管领导协调被审计单位主要负责人' },
        { tier: 'good', mods: {}, text: '电话逐项催办并把催办记录留痕，能拿的电子数据先要过来' },
        { tier: 'pass', mods: {}, text: '等他们准备，进点那天再当面要' },
        { tier: 'poor', mods: {}, text: '跟科长说对方不配合，把进点时间往后推' }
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
        { tier: 'great', mods: {}, text: '把资金流向逐笔追踪成链条，固定证据和经办人证言，写入审计底稿并按程序上报' },
        { tier: 'good', mods: {}, text: '证据固化后先向科长汇报，按审计组意见决定是否单列问题' },
        { tier: 'pass', mods: {}, text: '在底稿里记一笔「用途与批复不符」，先看后续' },
        { tier: 'poor', mods: {}, text: '答应他不写，把这份凭证从抽样里剔掉' }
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
        { tier: 'great', mods: {}, text: '逐条要佐证材料，未完成的如实标注并列入下一轮跟踪，把销号条件写清楚' },
        { tier: 'good', mods: {}, text: '能核的核，核不了的列清单退回补材料' },
        { tier: 'pass', mods: {}, text: '按报告写「已完成」，附一句持续跟踪' },
        { tier: 'poor', mods: {}, text: '自己写几句整改说明，凑齐销号条件' }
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
        { tier: 'great', mods: {}, text: '按职责分工、决策记录和签批留痕逐项比对，该定什么定什么，理由写进底稿备查' },
        { tier: 'good', mods: {}, text: '按证据强弱分类定性，拿不准的提请审计业务会议集体研究' },
        { tier: 'pass', mods: {}, text: '写得含糊些，用「负有相应责任」带过去' },
        { tier: 'poor', mods: {}, text: '看人情定，能轻就轻，别影响人家进步' }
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
        { tier: 'great', mods: {}, text: '核查变更审批的时序和签批权限，超概算照实披露并移送主管部门，整改建议写明追责路径' },
        { tier: 'good', mods: {}, text: '照实披露超概算，把变更手续问题单独列出，要求完善审批' },
        { tier: 'pass', mods: {}, text: '报告里只写「存在超概算情况」，不提补签' },
        { tier: 'poor', mods: {}, text: '收下他们的方案，把这段从报告里删掉' }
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
        { tier: 'great', mods: {}, text: '按移送标准和证据条件判断，够格就移送并做好材料交接，不够格的写清整改与跟踪安排' },
        { tier: 'good', mods: {}, text: '先移送主要线索，次要问题转整改，移送函附证据目录' },
        { tier: 'pass', mods: {}, text: '先转整改，看整改情况再说要不要移送' },
        { tier: 'poor', mods: {}, text: '压下来，跟对方说这次就算了' }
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
        { tier: 'great', mods: {}, text: '按退回意见补充证据再移送，不合格的转为整改事项跟踪，不接受「先结项」的交换' },
        { tier: 'good', mods: {}, text: '补充关键证据后再次移送，同时启动整改跟踪' },
        { tier: 'pass', mods: {}, text: '先把项目结了，线索留档，以后有需要再提' },
        { tier: 'poor', mods: {}, text: '把线索撤回来，当会计差错处理，结项了事' }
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
        { tier: 'great', mods: {}, text: '按整改标准认定「未实质整改」，列明抽查证据，提出再整改期限并纳入下一年度跟踪审计' },
        { tier: 'good', mods: {}, text: '认定部分整改到位，未执行的部分限期整改并报结果' },
        { tier: 'pass', mods: {}, text: '认定「已整改」，备注「需持续巩固」' },
        { tier: 'poor', mods: {}, text: '看到文件就签销号，抽查的事不提' }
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
        { tier: 'great', mods: {}, text: '逐家调阅原始台账与凭证，把对不上的重算，形成核查记录并要求书面说明后修正数据' },
        { tier: 'good', mods: {}, text: '通知两家限期重报，附上核对清单，其余先按报来数据入库' },
        { tier: 'pass', mods: {}, text: '电话提醒口径，让对方自行修正，不做书面留痕' },
        { tier: 'poor', mods: {}, text: '反正总量差不多，直接汇总上报' }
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
        { tier: 'great', mods: {}, text: '两个口径同时报出并注明差异原因与可比性说明，报请上级确认采用哪一个，留档备查' },
        { tier: 'good', mods: {}, text: '按上级最近一次通知的口径报，附差异说明' },
        { tier: 'pass', mods: {}, text: '先按业务科室口径报，差异口头说明' },
        { tier: 'poor', mods: {}, text: '哪个数好看报哪个，说明免了' }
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
        { tier: 'great', mods: {}, text: '按抽样方案启动备用户替换并记录替换理由，联系村社干部陪同上门，确保样本结构与原方案一致' },
        { tier: 'good', mods: {}, text: '备用户替换，替换清单报科室备案' },
        { tier: 'pass', mods: {}, text: '缺的按同类户均值估算补齐，注明「估算」' },
        { tier: 'poor', mods: {}, text: '照邻居家的情况填上去，反正看不出' }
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
        { tier: 'great', mods: {}, text: '按核查程序复核一遍，复核结论与原始凭证一并报会，并在会上说明数据来源与不可调整的理由' },
        { tier: 'good', mods: {}, text: '复核后在会上如实报告，口头说明已按程序核对' },
        { tier: 'pass', mods: {}, text: '把口径说明写细一点，数字不动，措辞上留余地' },
        { tier: 'poor', mods: {}, text: '按打招呼的意思把数调上去，凭证的事后补' }
      ]
    }

  ], 'audit');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
