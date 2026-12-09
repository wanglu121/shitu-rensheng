/* ============================================================================
 * L5-content/lines/agri-more.js —— 农业农村线 补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'agri'。
 * 与原 agri.js 的 8 张错开题材：农机补贴代办、养殖粪污、储备化肥出库、
 * 耕地「非粮化」整改、灾后保险理赔口径、户厕改造验收与尾款。
 * 本线味道不变：农时等不了人，地界说不清理还乱；钱从手上过，字往下签，
 * 每一张都有人盯着你那一笔。
 * 6 张：C×3（C1/C4/C5）、D×2（D4/D5）、M×1（M3）。
 * 变体字母按「格」续排（含 spec-gap.js 借用本线条目的格）：
 *   C1 已有 a/b→c；C4 已有 a→b；C5 已有 a→b；
 *   D4 无→a；D5 无→a；M3 无→a。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：补贴材料初审）--- */
    {
      id: 'agri.C1.c', affair: 'clerical', line: 'agri', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '农机补贴集中申报，一家经销商代办了一大摞',
      body: '农机购置补贴集中申报交给你初审，{days}内要审完。一家经销商替{place}几十户统一代办，发票和身份证复印件齐得像同一台打印机出来的，补贴打到谁的卡上材料里看不出来。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐户核实农机补贴申请后报审：按机身编号逐台核对，电话问农户本人知情与否，批量代办的那批实地走访；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批审查补贴申请：先办理身份、机号和收款账户均已核实的农户，疑点批次单独核查，以分次发放换取不拖住清楚的申请；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回代办材料补证：列明机号、农户知情及收款账户缺项，补齐后重新初审；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "迁就经销商放行补贴申请：整摞签字，不核农户与收款账户就报送拨付" }
      ]
    },

    /* --- C4 审批执行（科员：养殖粪污投诉）--- */
    {
      id: 'agri.C4.b', affair: 'service', line: 'agri', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '养猪场粪水流进排水沟，下游几户不放心吃水',
      body: '一家规模养猪场的粪水淌进排水沟，下游{place}几户的水井受了影响，代表来反映好几趟。畜牧口说该场手续齐全，环保说没到立案标准，这条子转到你手上，{days}内要给答复。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出截污和饮水检测的联合处置方案：会同有权部门取样，督促截污，核清影响后书面答复村民；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保障临时饮水并封堵排口：建议乡镇安排替代水源，补偿待检测定责后处理，以延后赔偿换取先解除饮水风险；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请环保和乡镇联合核查：移送排污线索及村民材料，待有权部门确定检测和处置结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸饮水风险核查：拒绝登记饮水受影响线索，让村民喝出问题再来" }
      ]
    },

    /* --- C5 要素与资金配置（科员：储备化肥出库）--- */
    {
      id: 'agri.C5.b', affair: 'clerical', line: 'agri', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '储备化肥应急投放，仓库账实差了几十吨',
      body: '上级调度一批应急化肥从{place}储备库投放，保管员说台账和实数差着几十吨，盘点表{days}前才签过字。出库单压在你手上，等着化肥下地的乡镇天天来催。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟暂停出库并核实库存差额：暂停出库重新盘点，查明差异原因再排投放，台账问题单独上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按实点库存分批投放：对已核明数量办理出库，差额另立调查单，以缩小本次投放量换取不耽误已确认的化肥供应；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报账实差异请示出库：附盘点记录与乡镇需求，待主管部门明确投放依据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "隐去库存缺口放行出库：按未核实台账签单投放，事后不再追查差额" }
      ]
    },

    /* --- D4 审批执行（分管副职：非粮化整改）--- */
    {
      id: 'agri.D4.a', affair: 'executive', line: 'agri', phase: 4, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '基本农田种上果树，限期恢复的通知发不发',
      body: '卫星图斑指出一块基本农田改了果园，村里说是前年动员种的，果树刚挂果。上级限{days}内整改到位，村干部说挖树就要出事，反映最凶的{person}正是当年签字的受益户。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法确定恢复耕地及责任处置方案：查图斑时间和动员责任，新旧问题分开，定分步恢复和青苗补助方案并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期恢复并先止新增：在法定整改要求内报批恢复时序，依法核定青苗处置，以增加协调时间换取避免集中损失" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请上级明确恢复时限和补偿依据：附图斑、动员经过及群众意见，审定前暂不自行确定砍树方案" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "绕过法定告知程序连夜砍树：只拍照报销号，不核动员责任和农户合法权益" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：保险理赔）--- */
    {
      id: 'agri.D5.a', affair: 'service', line: 'agri', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '灾后保险理赔定三成，农户说庄稼全泡光了',
      body: '报灾之后保险公司下来查勘，定的受灾比例比乡里报的低一截，农户说地都泡光了怎么才算三成。涉及理赔{money}，名单要公示，上级要{days}内给出协调结果。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联合复勘后按保险条款确定理赔：组织乡、村、保险三方联合复勘，按条款重定比例并公示，口径分歧书面上报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开兑付无争议与争议理赔：已认可地块先按条款赔付，其余申请复勘，以分次到账换取不整体等待" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请保险主管渠道复核定损：并列乡报数据、查勘依据和农户异议，待复核后确定协调口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用来年投保倾斜逼农户接受低赔：不复核受灾事实，以无依据承诺换取撤回异议" }
      ]
    },

    /* --- M3 决策拍板（正职：改厕验收与尾款）--- */
    {
      id: 'agri.M3.a', affair: 'executive', line: 'agri', phase: 3, roles: ['M'], size: 1.0, cluster: 'agri_water',
      source: 'key', urgency: 1, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '户厕改造验收不合格，尾款拨不拨要拍板',
      body: '户厕改造还差折{money}的任务没过验收，财政说不合格的户不拨尾款，施工方说验收标准太严，乡里报的进度两边都不认。{days}后要向上级报整体进度，会上等你定调。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按统一验收结果支付户厕改造尾款：先联合复核几户统一验收标准，欠账列清单交办，尾款与复验结果挂钩" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分合格与整改户结算：合格户按合同结尾款，不合格户限期整改复验，以分批结算换取不拖住已达标施工" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓尾款议决并提请复验：如实报未达标任务，待联合验收明确后再签批" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报完成量冒充验收通过：把进度报满，掩盖不合格户仍未整改" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
