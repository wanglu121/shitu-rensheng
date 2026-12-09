/* ==========================================================================
 * L5-content/lines/policy.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'policy',
    name: '政策研究室',
    tier: '次重要',
    depts: ['政策研究室', '研究室'],
    clusters: ['office_affairs', 'statistics'],
    note: '调研—出稿：稿子写得再好也要有人看，写得再空也要有人签'
  });
  ST.content.addTemplates([
{
      id: 'policy.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '题目是领导随口点的，底数却没人说得清',
      body: '领导在会上提了个调研题目，让先摸情况。你打电话问了几家部门，都说没有现成的数，让自己到基层去问。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟明确指标并实地核实底数：先列出要摸的指标和口径，选两个有代表性的点实地跑一趟，回来再补面上的数；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟利用公开资料缩小调研范围：从年报和统计年鉴里扒一层数，缺的标出来，先搭个框架；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认调研口径和提纲：列出数据缺口，待主管负责人审定后调查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭印象编造调研结论：不核实数据就报判断，掩盖缺乏事实依据" }
      ]
    },

    /* --- C4 审批执行（科员：送审与修改）--- */
    {
      id: 'policy.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 1, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '报告里的数被要求「再核一核」',
      body: '初稿写完送审，反馈只有一句「有的数不太好看」。那几处正是真问题所在，改了口径，结论就站不住。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟保留真实数据并说明算法：把每个数的来源和算法附在后面，难看的照实写，另加一段原因分析；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调整表述保留原始数据：解释背景和局限，不改变数值与结论依据；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定统计口径：提交来源和算法，未获明确依据不改数据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按好看方向篡改数据：为了过审把真问题抹掉" }
      ]
    },

    /* --- C7 总结评估（科员：成果去向）--- */
    {
      id: 'policy.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '调研成果交上去，大半年没人提起过',
      body: '报告印出来分送各位领导和部门，之后再无回音。当初跑点、访谈、核数，前后折腾了{days}，全压在档案柜里。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟推动建议转化为可办事项：把报告里的建议拆成几条可执行事项，找对口部门当面谈一次，争取进他们的工作计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟压缩为政策摘要重新提请研究：写一份简短的政策建议摘要报分管，附关键数据和可行路径；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟按规定归档待相关课题调用：保留数据和访谈依据，后续依法申请使用；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改头换面重复报成果：把同一报告冒充新成果，虚增产出" }
      ]
    },

    /* --- D2 调研论证（分管副职：课题怎么办）--- */
    {
      id: 'policy.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '课题要不要请外面的人做，方案里绕不开',
      body: '一个前瞻性课题，本室人手不够，专业也不对。请高校要花钱、要走采购，自己做又怕出不来东西，预算口子有{amount}上下，分管让你拿方案。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拆分课题依法采购技术服务：把课题拆成本室能做的和政策评估两块，只把技术性强的部分外包，采购流程和成果验收标准写进方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展内部前期研究后再评估外包：先自己做前期，形成框架后再定要不要买外部服务，{amount}的预算按需报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定采购需求：列明专业缺口、预算和验收条件，待审批后采购" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报研究经费留作他用：不实施课题也不采购，挪作年底其他支出" }
      ]
    },

    /* --- D6 处置问责（分管副职：报告得罪人）--- */
    {
      id: 'policy.D6.a', affair: 'service', line: 'gov', phase: 6, roles: ['C', 'D', 'E', 'M', 'P'], size: 1, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件报告点名争议，科员核对原始表、分管逐条对口径、主官定口径并担责。 */
      variants: {
        'C': { affair: 'service', phase: 5, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清报告事实提出如实表述拟案：逐项对原始数据与执行问题，标明出处和口径，报主管负责人审定；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟改客观措辞保留事实：去除无证据评价，保留部门及数据，附对方不同意见，报主管审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交争议段落复核：完整附原报告和部门意见，请主管核事实及合法公开范围" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "删问题换表扬迎合被监督部门：整段拿掉，换个表扬的段子补上" }
          ]
        },
        'D': { affair: 'service', phase: 6, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按证据核实争议保留真实问题：把依据的材料和口径摆出来逐条对，确有出入就改，站得住就保留，并说明修改或保留的理由" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "改用客观事实陈述并附异议：表述改客观一些，事实不动，另附一段对方意见" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交报告争议数据复核：附原表及部门说明，审核真实问题与公开范围后定稿" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "撤问题段落改表扬替部门遮掩：整段拿掉，换个表扬的段子补上" }
          ]
        },
        'E': { affair: 'service', phase: 5, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "对齐报送记录据实更正并协调口径：把报告数据与部门报送记录对齐，出入的逐条更正并留痕，口径问题统一后报上去，不替部门背锅" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "保事实减评价分期核争议：已核数据照报，评价用客观描述，存疑事实单列待复核，不压实证问题" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交报告问题与部门意见审查：主管核依据后确定表述，保留原数据与修改痕迹" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "删掉走样问题替部门美化：整段拿掉，换个表扬的段子补上" }
          ]
        },
        'M': { affair: 'service', phase: 6, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "区分事实措辞据实定稿：定口径并担责：事实与表述分开处理，出入的改、站得住的保留，修改理由写进办理意见" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "改客观表述附部门异议：表述改客观一些，事实不动，另附一段对方意见" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监督报告争议审核：完整列数据、口径及反馈，获审定后发布" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "拿表扬替问题迎合说情部门：整段拿掉，换个表扬的段子补上" }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "督促监督报告真实公正不回避问题：把监督报告的客观公正作为方向性意见提出，要求以事实为依据、不回避问题，不替部门定个案" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议分开事实与评价：保留已核数据及部门意见，减少无依据定性，有权机关审核后发布" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监督报告争议集体审核：要求补齐来源和合法公开依据，不替个案作行政定性" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "施加领导影响删问题添表扬：整段拿掉，换个表扬的段子补上" }
          ]
        }
      }
    },

    /* --- M3 协调会商（正职：两个课题组打架）--- */
    {
      id: 'policy.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个课题组结论相反，都等着往上报',
      body: '同一个题目分两组做，一组说该收紧，一组说该放开，各有数据和案例。两边都在催你定哪个版本上会。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "合并证据形成附条件建议：把两份报告的分歧点列成一页对照，摆出各自证据强弱，合成一份带条件的结论报上去" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用证据较强报告并附异议：以证据更扎实的那份为主，另一份作为附议一并报送" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两份报告请集体研究：完整保留分歧和依据，等待审议结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住不顺耳结论：只报符合领导偏好的版本，隐瞒另一组证据" }
      ]
    },

    /* --- M5 监督检查（正职：口径打架）--- */
    {
      id: 'policy.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '调研数据两套口径，报上去就是两个结论',
      body: '同一项指标，业务口径和统计口径差了{amount}。上级要的报表只能填一个数，两个部门都说自己那套才对。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按指定口径填报并完整说明差异：把两套口径的差异逐项列清，注明各自适用范围，按上级要求口径填报并附说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项补充备注说明：使用上级明确口径，另一套仅作参考附注" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级核定填报口径：提交两套数和适用范围，等待正式答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "选择好看数据虚报：无视规定口径，以有利数字掩盖事实" }
      ]
    },

    /* --- E2 调研论证（常务副职：向兄弟部门要数据）--- */
    {
      id: 'policy.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '要的数据在别的部门手里，只肯给去年的',
      body: '调研需要近三年的分项数据，对口部门说涉密、说没汇总，最后只发来一份去年的报表，还是公开版本。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "通过正式共享渠道获取必要数据：走数据共享的正式渠道发函，写清用途和范围，同时请上级协调，能拿多少拿多少并注明来源" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "使用公开资料限定结论范围：先用公开数据搭骨架，缺的用访谈补，报告里注明数据局限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调数据授权：说明用途和涉密边界，待授权后调取" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "估造缺失数据冒充实数：凭空填入三年数据，误导调研判断" }
      ]
    }

  ], 'gov');
  /* 归属说明（m11677 核查）：政策研究室属综合口，deptprofiles.js:328 把 office/policy 并入 gov 线，
   * 模板注册到 'gov' 才能被玩家抽到；条目 28 的覆盖由 gov 线共同承担。 */
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
