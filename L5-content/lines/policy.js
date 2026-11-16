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
        { tier: 'great', mods: {}, text: '先列出要摸的指标和口径，选两个有代表性的点实地跑一趟，回来再补面上的数' },
        { tier: 'good', mods: {}, text: '从年报和统计年鉴里扒一层数，缺的标出来，先搭个框架' },
        { tier: 'pass', mods: {}, text: '把往年同类报告翻出来，改个题目先交提纲' },
        { tier: 'poor', mods: {}, text: '按印象写几条，数据空着，等领导问了再说' }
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
        { tier: 'great', mods: {}, text: '把每个数的来源和算法附在后面，难看的照实写，另加一段原因分析' },
        { tier: 'good', mods: {}, text: '数据不动，把表述缓一缓，加一句「受多重因素影响」' },
        { tier: 'pass', mods: {}, text: '把最扎眼的两个数换成区间说法，其余不动' },
        { tier: 'poor', mods: {}, text: '按「好看」的方向把数调一遍，反正没人真核' }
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
        { tier: 'great', mods: {}, text: '把报告里的建议拆成几条可执行事项，找对口部门当面谈一次，争取进他们的工作计划' },
        { tier: 'good', mods: {}, text: '写一份简短的政策建议摘要报分管，附关键数据和可行路径' },
        { tier: 'pass', mods: {}, text: '归档了事，等下次有相关课题再拿出来用' },
        { tier: 'poor', mods: {}, text: '把报告改头换面再报一次，凑个成果数' }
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
        { tier: 'great', mods: {}, text: '把课题拆成本室能做的和政策评估两块，只把技术性强的部分外包，采购流程和成果验收标准写进方案' },
        { tier: 'good', mods: {}, text: '先自己做前期，形成框架后再定要不要买外部服务，{amount}的预算按需报' },
        { tier: 'pass', mods: {}, text: '照往年做法，找熟悉的机构报个价，走流程' },
        { tier: 'poor', mods: {}, text: '先报一笔经费，人不请，钱留着年底再想办法' }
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
            { tier: 'great', mods: {}, text: '把点名段落对应的原始数据表逐行核对，标出出处与口径，做成一页核对说明随报告报上' },
            { tier: 'good', mods: {}, text: '表述改客观一些，事实不动，另附一段对方意见' },
            { tier: 'pass', mods: {}, text: '把点名那段删掉，改成「部分单位」' },
            { tier: 'poor', mods: {}, text: '整段拿掉，换个表扬的段子补上' }
          ]
        },
        'D': { affair: 'service', phase: 6, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把依据的材料和口径摆出来逐条对，确有出入就改，站得住就保留，并说明修改或保留的理由' },
            { tier: 'good', mods: {}, text: '表述改客观一些，事实不动，另附一段对方意见' },
            { tier: 'pass', mods: {}, text: '把点名那段删掉，改成「部分单位」' },
            { tier: 'poor', mods: {}, text: '整段拿掉，换个表扬的段子补上' }
          ]
        },
        'E': { affair: 'service', phase: 5, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把报告数据与部门报送记录对齐，出入的逐条更正并留痕，口径问题统一后报上去，不替部门背锅' },
            { tier: 'good', mods: {}, text: '表述改客观一些，事实不动，另附一段对方意见' },
            { tier: 'pass', mods: {}, text: '把点名那段删掉，改成「部分单位」' },
            { tier: 'poor', mods: {}, text: '整段拿掉，换个表扬的段子补上' }
          ]
        },
        'M': { affair: 'service', phase: 6, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：事实与表述分开处理，出入的改、站得住的保留，修改理由写进办理意见' },
            { tier: 'good', mods: {}, text: '表述改客观一些，事实不动，另附一段对方意见' },
            { tier: 'pass', mods: {}, text: '把点名那段删掉，改成「部分单位」' },
            { tier: 'poor', mods: {}, text: '整段拿掉，换个表扬的段子补上' }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 1,
          title: '报告点了某部门的名，对方找上门来',
          body: '报告里一段写了某部门执行走样，数据都是从他们报的表里来的。对方分管带着科长来，说这样写影响不好。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把监督报告的客观公正作为方向性意见提出，要求以事实为依据、不回避问题，不替部门定个案' },
            { tier: 'good', mods: {}, text: '表述改客观一些，事实不动，另附一段对方意见' },
            { tier: 'pass', mods: {}, text: '把点名那段删掉，改成「部分单位」' },
            { tier: 'poor', mods: {}, text: '整段拿掉，换个表扬的段子补上' }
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
        { tier: 'great', mods: {}, text: '把两份报告的分歧点列成一页对照，摆出各自证据强弱，合成一份带条件的结论报上去' },
        { tier: 'good', mods: {}, text: '以证据更扎实的那份为主，另一份作为附议一并报送' },
        { tier: 'pass', mods: {}, text: '两份都报，让领导自己看' },
        { tier: 'poor', mods: {}, text: '挑结论更顺耳的那份报，另一份压着' }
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
        { tier: 'great', mods: {}, text: '把两套口径的差异逐项列清，注明各自适用范围，按上级要求口径填报并附说明' },
        { tier: 'good', mods: {}, text: '用上级明确的那套口径填，差异在备注里说明' },
        { tier: 'pass', mods: {}, text: '取两套数的中间值报上去' },
        { tier: 'poor', mods: {}, text: '哪个数好看报哪个，反正报表只留一个数' }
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
        { tier: 'great', mods: {}, text: '走数据共享的正式渠道发函，写清用途和范围，同时请上级协调，能拿多少拿多少并注明来源' },
        { tier: 'good', mods: {}, text: '先用公开数据搭骨架，缺的用访谈补，报告里注明数据局限' },
        { tier: 'pass', mods: {}, text: '就用去年那份，报告里不提年份' },
        { tier: 'poor', mods: {}, text: '自己估一组数填进去，反正读者核不出来' }
      ]
    }

  ], 'gov');
  /* 归属说明（m11677 核查）：政策研究室属综合口，deptprofiles.js:328 把 office/policy 并入 gov 线，
   * 模板注册到 'gov' 才能被玩家抽到；条目 28 的覆盖由 gov 线共同承担。 */
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
