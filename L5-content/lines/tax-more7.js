/* ============================================================================
 * L5-content/lines/tax-more7.js —— 税务线补写 7 张（基准批 4:1:1:2，25→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'tax'。
 * 本批构成：own 3 / bureau 1 / cross 1 / people 2。
 * 本线味道：发票是纸，税是钱，征纳之间隔着一张看得见却撕不破的脸。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：留抵退税台账核对）--- */
    {
      id: 'tax.C1.f', affair: 'clerical', line: 'tax', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '留抵退税台账复核，{amount}退税的进项链条对不上',
      body: '留抵退税台账复核：一笔{amount}的退税，企业进项发票里有{amount}来自后来的走逃户，链条存疑。退税已到账，追回还是放行，台账意见{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核查进项链条依法处理退税风险：保全发票及交易资料，发函协查，证实违法后按程序追缴，对后续业务仅依法采取必要审核措施；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟逐笔审核后续退税并协查上游：发函上游主管税务机关协查，回函前该企业退税逐笔审核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交退税风险线索审查：如实列已退金额和链条疑点，报风险主管决定协查及合法处置，不自行认定走逃户交易全部虚假；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "摘除存疑退税掩盖风险敞口：退税都退了，台账把这几笔摘出去别写" }
      ]
    },

    /* --- D5 处置（own：走逃户欠税追缴）--- */
    {
      id: 'tax.D5.c', affair: 'clerical', line: 'tax', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 2, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '欠税{amount}的老板失联了，名下还挂着三家开票企业',
      body: '欠税{amount}的企业法人失联，名下新注册的三家公司仍在对外开票。追缴走程序要{days}，继续开票窟窿还会大。强制措施、非正常户认定、新户管控，处置意见要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查失联欠税及关联开票：核实非正常户条件和新户真实经营，按权限采取催缴、强制及风险措施，达到法定条件才作名单公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分线追缴旧欠税与核新户：先依法催缴旧户，关联新户逐笔审核交易和额度，降低一刀切对真实经营的影响" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交欠税与关联开票处置审核：附失联、资产和新户数据，报主管审定非正常户及强制措施条件" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚列待核销欠税逃避追缴：人都跑了追不回来，报表上把欠税做成「待核销」" }
      ]
    },

    /* --- D2 方案与部署（own：稽查虚开案件定性）--- */
    {
      id: 'tax.D2.c', affair: 'clerical', line: 'tax', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '稽查案子定性会，虚开{amount}是补税了事还是移送',
      body: '稽查发现某贸易公司虚开发票{amount}，账面看是「富余票」代开。企业主动补税态度好，但下游{cnt}户受票方尚未核查。定性会要你表态：补罚了结，还是移送。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查下游并移送犯罪线索：按程序先查下游再定性，涉嫌犯罪的依法移送，不因补税态度折抵移送标准" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "主案移送并继续协查下游：已达涉嫌犯罪移送条件即依法移送，未查完受票方列独立协查清单，不用补税换不移送" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交虚开定性法制审核：完整列主案证据及未核下游，在期限内按程序审定处罚和移送，不以等待审核隐匿线索" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾补税企业改轻案情压卷：税补齐了就是好企业，案卷写轻一点结了" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：减税降费专项督导）--- */
    {
      id: 'tax.E5.b', affair: 'supervisory', line: 'tax', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省局减税降费督导在即，{amount}户该退未退挂在账上',
      body: '省局专项督导下周进场，自查发现{amount}户符合条件该退未退，卡在销户资料不全和系统权限两类问题。督导材料、补退方案都要在{days}内定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法补退并解决资料权限堵点：逐户核清资格和真实材料，按权限加急补退，系统问题申请上级支持，督导材料如实说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批办理齐料户与待补户：先补退资料齐全户，缺口户列清单限期办结" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交补退缺口及权限申请：将销户材料、系统卡点和可办理名单报上级审查，给出真实办理进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖延应退税款躲过督导：该退的拖着又不生息，等督导过了再说" }
      ]
    },

    /* --- M3 跨部门协调（cross：破产重整税收债权）--- */
    {
      id: 'tax.M3.b', affair: 'executive', line: 'tax', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '破产企业的{amount}欠税，法院说申报过了债权期限',
      body: '{dept}辖区一家制造企业破产重整，欠税{amount}。法院复函：债权申报期已过，按程序只能作普通债权后位清偿，可能分文不回。申报经办换了三任人。补申报的口子开不开，要和法院坐下来谈。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法申请补报税收债权并核查失职：对照破产程序核实可补报范围、税收债权性质和清偿规则，向法院依法申报，逾期责任另核查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项主张有依据的债权权益：先依法补报可确认税款，担保与优先受偿依实际证据及法律条件主张，争议部分另会商" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交逾期债权法律复核：附法院复函、欠税和交接记录，报主管审定补报与后续账务处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借经办更换放弃债权申报：人都换了几任谁也说不清，别去碰法院的钉子" }
      ]
    },

    /* --- C4 审批执行（people：办税大厅系统故障）--- */
    {
      id: 'tax.C4.f', affair: 'service', line: 'tax', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '办税大厅系统瘫痪一小时，{amount}人堵在窗口',
      body: '申报期最后一天，金税系统瘫痪{days}，大厅{amount}人滞留，有人要赶末班车去外地投标。系统恢复时间没人说得准，现场开始拍视频。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟启动申报应急受理并依法申请期限处理：登记故障与滞留业务，提供可用替代渠道，按权限报请延期或免除非纳税人原因的不利后果，不擅自延长申报期；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提供可用渠道分流并预约补录：说明故障、记录申请时间，对急件人工登记，系统恢复后核实办理，期限问题依法报请处理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告故障申请上级应急指引：如实登记受影响业务，按批准应急规则受理和反馈，未获授权不承诺顺延；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把系统故障责任推给纳税人：系统的事归上面管，让纳税人改天再来" }
      ]
    },

    /* --- D5 处置（people：个体户发票投诉）--- */
    {
      id: 'tax.D5.d', affair: 'service', line: 'tax', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '个体户投诉领发票「跑四趟、退三回」',
      body: '{person}经营小餐馆，申请发票四次被退：一次缺租赁合同、一次缺流水、一次说系统里地址不符——可他每月都在交税。投诉信写到{dept}，附了四次退件的截图。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纠正重复退件并统一发票审核口径：核查四次退件依据，合法资料齐备即办理，不合理材料要求予以纠正，复盘经办责任" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "专人一次帮办并说明合法材料要求：专人帮办一次办结，退件理由书面说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交退件依据复核：保留四次截图和材料，由主管审查发票申请条件，按时书面答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭小店身份无依据限制领票：小餐馆用不了那么多发票，严一点没坏处" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
