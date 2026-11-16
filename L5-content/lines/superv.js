/* ============================================================================
 * L5-content/lines/superv.js —— 条线「监察院」
 * ----------------------------------------------------------------------------
 * 依据 P0323 的监察序列：承担问题线索初核、立案调查与留置、专项监察与
 * 监察建议、政务处分；属「核心」档（对公职人员全覆盖，动一步就有震感）。
 *
 * 本线的味道：查的都是熟人。走廊里点个头的人，明天可能就是被谈话的人；
 * 打听案情的话从各个方向来，一句「就问问」背后都是人情与风险。
 * 八张覆盖：C1 线索初核／C4 立案请示与保障／C7 涉案财物台账／
 * D2 初核方案／D5 专项监察建议／M3 与审计公安协作／
 * M6 案情外泄与说情／P6 政务处分审议。
 * 口径：正文不写具体数值，金额用 {amount}，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'superv',
    name: '监察院',
    tier: '核心',
    depts: ['监察院'],
    clusters: ['justice', 'office_affairs', 'statistics'],
    note: '监察口：问题线索初核、立案调查与留置、专项监察与监察建议、政务处分；查的都是熟人，打听案情的话从四处来'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：线索初核）--- */
    {
      id: 'superv.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一封举报信，只写了「某科长收钱」几个字',
      body: '举报信没署名，没时间，没具体事由，只说某科长收了老板的钱。按规定要先做初步核实，限{days}内出结论。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先做外围了解：查其分管事项、关联企业往来，能核实的固定，不能核实的如实说明暂存' },
        { tier: 'good', mods: {}, text: '按可查性分类，先核实能查的部分，其余列待查清单' },
        { tier: 'pass', mods: {}, text: '找本人谈一次话，看反应再定' },
        { tier: 'poor', mods: {}, text: '线索太虚，直接了结归档' }
      ]
    },

    /* --- C4 审批执行（科员：立案与保障）--- */
    {
      id: 'superv.C4.a', affair: 'supervisory', phase: 4, roles: ['C'], size: 1, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '立案手续还没批下来，谈话对象已经跑了风',
      body: '初核转立案的报告还在走审批，被调查人却开始托人打听、转移材料。办案点、陪护、报批几件事挤在{days}里。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按程序加急报批并同步做好保密与安全预案，对可能灭失的证据先行固定' },
        { tier: 'good', mods: {}, text: '压缩内部流转时间，先把关键证据固定，报批同步推进' },
        { tier: 'pass', mods: {}, text: '照流程等批复，先盯着别出岔子' },
        { tier: 'poor', mods: {}, text: '跳过审批先找人谈话，事后再补手续' }
      ]
    },

    /* --- C7 总结评估（科员：涉案财物）--- */
    {
      id: 'superv.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '涉案财物台账和实物对不上，差了一件',
      body: '结案清点时，台账上登记的{amount}和实物、移交单对不齐。保管人说交接时没细点，当时在场的人已经调走了。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '立即封存现场、逐件复核并调取交接记录，如实报告差异并提请核查责任' },
        { tier: 'good', mods: {}, text: '逐件清点、补做交接记录，差异情况书面报告' },
        { tier: 'pass', mods: {}, text: '按台账数补齐手续，把账做平' },
        { tier: 'poor', mods: {}, text: '把台账那一行改一改，让两边都对得上' }
      ]
    },

    /* --- D2 调研论证（分管副职：初核方案）--- */
    {
      id: 'superv.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '初核方案要定，先动谁、先查哪一笔',
      body: '线索涉及多个事项，一动就会惊动人。是先查账面还是先找人谈，顺序不同，结果可能完全不同。方案得你来定。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按证据易灭失程度排序，先固定书证与电子数据，谈话放在最后，方案报批后执行' },
        { tier: 'good', mods: {}, text: '先外围取证，谈话环节视进展安排，方案明确保密要求' },
        { tier: 'pass', mods: {}, text: '先把当事人叫来谈谈，看他怎么说' },
        { tier: 'poor', mods: {}, text: '先找单位领导通气，让他们配合做工作' }
      ]
    },

    /* --- D5 监督检查（分管副职：专项监察建议）--- */
    {
      id: 'superv.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '专项监察发现问题，建议书要不要点名到人',
      body: '对某系统开展专项监察，发现审批环节漏洞明显，几个岗位长期一人经办。建议书初稿点了具体经办人，单位来请求改成「制度层面」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '建议书如实写问题与岗位风险，提出岗位分离、流程留痕等整改要求，限期书面回复' },
        { tier: 'good', mods: {}, text: '点岗位不点姓名，整改要求写实，跟踪回复' },
        { tier: 'pass', mods: {}, text: '改成「个别环节有待规范」，不提具体岗位' },
        { tier: 'poor', mods: {}, text: '建议书只写成绩和建议，问题不写' }
      ]
    },

    /* --- M3 协调会商（正职：协作机制）--- */
    {
      id: 'superv.M3.a', affair: 'supervisory', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计移送的线索，公安说管辖不归自己',
      body: '协作会上，审计移送的线索在监察与公安之间来回，两边都说按管辖该对方接。线索已经压了{days}，谁先动谁担风险。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按管辖规定与身份属性明确归口，建立线索分流与会商机制，会上形成书面纪要' },
        { tier: 'good', mods: {}, text: '先由监察受理初核，涉刑部分同步通报公安，边办边定' },
        { tier: 'pass', mods: {}, text: '各自登记，等上级明确再动' },
        { tier: 'poor', mods: {}, text: '把线索退回审计，让他们重新分' }
      ]
    },

    /* --- M6 处置问责（正职：说情与外泄）--- */
    {
      id: 'superv.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '案情被外面知道了，说情电话一个接一个',
      body: '一件在办案件的具体事由被人传了出去，随后不断有人来打听、说情，还有人送来「一点心意」希望从轻处理。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '立即启动保密自查与泄密追责，拒收并登记所有说情送礼情况，报上级备案' },
        { tier: 'good', mods: {}, text: '封存案卷、缩小知情范围，说情情况记录在案并报告' },
        { tier: 'pass', mods: {}, text: '提醒办案人员注意保密，说情的事口头挡回去' },
        { tier: 'poor', mods: {}, text: '把「心意」收下，答应在处分档次上照顾一下' }
      ]
    },

    /* --- P6 处置问责（委员会正职：政务处分审议）--- */
    {
      id: 'superv.P6.a', affair: 'deliberative', phase: 6, roles: ['P'], size: 2, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政务处分档次定了，会上有人主张从轻',
      body: '审议会定在{days}后，案件审理完毕，拟给予的处分档次有明确依据。会上有人提出该同志一贯表现不错，建议降一档，理由是人情不是法条。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, text: '按处分规定与情节逐项对照说明档次依据，集体研究表决并如实记录不同意见' },
        { tier: 'good', mods: {}, text: '把从轻情节和法定条件逐条比对，不符合的不予采纳' },
        { tier: 'pass', mods: {}, text: '降一档，理由写「综合考虑一贯表现」' },
        { tier: 'poor', mods: {}, text: '按人情定个最轻的，案卷里把情节写轻一点' }
      ]
    }

  ], 'superv');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
