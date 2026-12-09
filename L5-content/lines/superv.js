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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法开展外围初核：先做外围了解：查其分管事项、关联企业往来，能核实的固定，不能核实的如实说明暂存；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按可查性分项核实线索：按可查性分类，先核实能查的部分，其余列待查清单；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交模糊线索初核方案审核：列明现有信息和可核事项，按规程报审，不因匿名直接销毁或了结；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未经初核直接了结收钱举报：线索太虚，直接了结归档" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法加急报批并保全证据：按程序加急报批并同步做好保密与安全预案，对可能灭失的证据先行固定；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟并行固定合法证据和安排办案保障：在现有授权范围内防止证据灭失，立案和需特别批准的措施仍待法定审批；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交加急审批及安全预案：如实说明跑风和材料转移风险，获批准前不使用超权限措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "绕过审批使用调查措施后补手续：跳过审批先找人谈话，事后再补手续" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟封存现场核查涉案财物差异：立即封存现场、逐件复核并调取交接记录，如实报告差异并提请核查责任；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟复核交接链后分批核实实物：先确认可追溯交接记录和真实清点状态，疑点单列报告，其他财物按程序移交；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告账物差额申请核查：保留原台账与移交单，请主管启动独立清点和责任审查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改台账掩盖涉案财物缺失：把台账那一行改一改，让两边都对得上" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按易灭失程度安排初核：按证据易灭失程度排序，先固定书证与电子数据，谈话放在最后，方案报批后执行" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用外围取证为主的调查路线：先核公开及依法可调资料，谈话视证据需要报批安排，减少提前惊动相关人员" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交初核顺序与保密方案审批：列明不同路线风险，获审定后执行，不提前向可能涉事领导通气" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "提前通风报信让单位应付核查：先找单位领导通气，让他们配合做工作" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实列明岗位风险督促整改：建议书如实写问题与岗位风险，提出岗位分离、流程留痕等整改要求，限期书面回复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "点岗位不点姓名提出制度整改：点岗位不点姓名，整改要求写实，跟踪回复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监察建议内容依法审核：将岗位风险和个人责任线索分列，按权限审查建议公开及责任调查范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去问题只写成绩出空建议：建议书只写成绩和建议，问题不写" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按身份管辖明确归口会商：按管辖规定与身份属性明确归口，建立线索分流与会商机制，会上形成书面纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分流有权部分先核查：监察办理本机关管辖事项，涉嫌公安管辖的及时交接，关联事实协调取证，不越权包办" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交管辖争议上级审定：登记保全线索，依法报有权机关明确归口，跟踪交接不悬空" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "退回审计推卸线索受理责任：把线索退回审计，让他们重新分" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "调查泄密并登记拒收说情送礼：立即启动保密自查与泄密追责，拒收并登记所有说情送礼情况，报上级备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小知情范围并移交泄密核查：先保护在办案件和证据，把说情记录完整上报，泄密责任由监督人员独立核查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报泄密说情情况请求监督：保全接触记录，按程序转纪检及保密部门审查，案件依法继续" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收财物承诺降低处分：把「心意」收下，答应在处分档次上照顾一下" }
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
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, decide: 'accomplish', text: "按法定依据集体研究处分：按处分规定与情节逐项对照说明档次依据，集体研究表决并如实记录不同意见" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补核从轻事实后再议处分：只核查可依法评价的表现及情节，成立才调整建议，不成立维持原档，承担延期审议成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交从轻建议审理复核：完整记载人情意见，按法定条件审查后交集体表决" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按人情改轻案情和处分档次：按人情定个最轻的，案卷里把情节写轻一点" }
      ]
    }

  ], 'superv');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
