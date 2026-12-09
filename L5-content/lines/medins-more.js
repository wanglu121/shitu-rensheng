/* ============================================================================
 * L5-content/lines/medins-more.js —— 医保线补充（薄条线加卡 6 张）
 * ----------------------------------------------------------------------------
 * 原文件 medins.js 8 张打底；本文件只 addTemplates，不再 defineLine。
 * 原库写过：飞检前翻账、慢特病备案容缺、基金支出增幅说明、民营定点
 * 打招呼、挂床稽核、总额预算、集采结余留用、骗保移送；本批写——
 * 异地备案照片过期、生育津贴证明拉锯、参保扩面到账数、新增定点准入
 * 口径、药店内外价差处置、医共体预付清算口径。
 * 6 张：C×3（C1/C4/C7）、D×2（D2/D5）、M×1（M3）。id 从 .e 起排。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：异地备案影像退回）--- */
    {
      id: 'medins.C1.e', affair: 'clerical', line: 'medins', phase: 1, roles: ['C'], size: 0.5,
      cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '备案被退回，就为一张照片过期',
      body: '{place}几个去市里看病的农民办异地就医备案，被系统退回，说影像资料是{days}前的要重新传。就这一件事，一个微信群骂了三天，有人说窗口故意卡人。经办说是省平台统一规则，可解释发出去没人信。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟建立备案代办并申请规则优化：把退回规则截图和经办流程整理成一页纸发到乡镇群，对不会用手机的老人开代办通道，向省平台反馈影像时限是否可放宽；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟逐人指导重传保留现有规则：安排经办员逐个电话指导重传，把常见退回原因列成清单贴在窗口；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报退件争议申请平台复核：登记群众申请及退回原因，依法告知补正期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造新影像绕过时限：用新拍照片冒充有效检查资料批量上传" }
      ]
    },

    /* --- C4 审批执行（科员：生育津贴佐证材料）--- */
    {
      id: 'medins.C4.f', affair: 'clerical', line: 'medins', phase: 4, roles: ['C'], size: 0.5,
      cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '生育津贴差一截，婆婆要你在备注里松一松',
      body: '{person}来领生育津贴，医院开的休假天数和单位的缴费工资基数对不上，按规程核定要少发{money}。材料怎么认定就差你审核栏一句话，她婆婆隔着柜台把一沓证明推过来，让你「松一松」。',
      slots: { person: { kind: 'person' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟协查休假与工资后按实核定：发函医院核休假证明、调工资发放表核基数，两头补齐按实核定，把计算过程打一份给她，够不上补差额的部分书面说明依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补正单项材料再核定津贴：缺哪头补哪头，给单位发协查函，材料齐了再核定，不凭口头改数；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交津贴计算争议复核：保留申请及证明，按审定依据形成书面核算结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "从高拼凑依据违规放款：不核工资与休假差异，在备注中凑足津贴" }
      ]
    },

    /* --- C7 结果回写（科员：参保扩面到账数）--- */
    {
      id: 'medins.C7.g', affair: 'executive', line: 'medins', phase: 7, roles: ['C'], size: 0.5,
      cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '参保率报百分之百，系统里钱没到账',
      body: '参保扩面进度表，{place}报已参保率百分之百。你电话抽查，报了名的老人有相当一部分说在村里交了现金，系统查无到账。主任说先报上去、钱随后补缴，反正是时间问题。{days}后上报，完成率这格归你录。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际到账核参保进度：以税务到账数为口径重新核，代收未缴的单列并限期入库，附催缴责任人名单，据实上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批计入到账人数再补报：到账的计入完成率，代收未缴的如实标注，让村里限期入库后再补录；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报代收未缴资金请求核查：如实列待到账名单，申请确认统计及入库责任；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把代收现金虚报成已入库：先把村里收的现金做成缴存表格报上去，入库等考核过了再补" }
      ]
    },

    /* --- D2 前置把关（分管：新增定点准入口径）--- */
    {
      id: 'medins.D2.h', affair: 'clerical', line: 'medins', phase: 2, roles: ['D'], size: 1.0,
      cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '开发区要加两家定点，方案送到你桌上',
      body: '开发区申请新增两家医保定点诊所，{dept}转方案来征求口径。县城定点药店诊所已经扎堆，新申请的都开在国道边，跑运输的司机确实方便。准入标准怎么定都有人说你偏心，标准起草这活儿落在你头上。',
      slots: { dept: { kind: 'dept' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "公示统一准入评分后依法评估：按服务半径、药师配置、监控接入拉统一评分表，达到即纳入、达不到书面告知缺项，标准先公示再执行" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "沿用现行标准受理两家申报：维持现行标准不放宽，两家按流程申报，材料缺的书面一次性告知" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交定点布局方案会审：核实服务半径与药师条件，审定前不调整标准" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放行缺药师诊所挂牌：同意先营业后招人，并暗示检查时借人充数" }
      ]
    },

    /* --- D5 要素把关（分管：定点药店内外价差）--- */
    {
      id: 'medins.D5.i', affair: 'supervisory', line: 'medins', phase: 5, roles: ['D'], size: 1.0,
      cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '同一盒药，医保柜台贵出三倍',
      body: '比价系统预警，{place}一家定点药店柜台内医保结算价比门外自售价高出一大截，差额累计{money}。查过去，店员说门外是引流价、柜台内没人看价签。医保局要求{days}内报送处理意见：约谈、暂停结算还是解除定点，单子等你定。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法暂停争议结算并整改价格：核查同品价差和协议义务，追回违规基金，复查后恢复结算" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限期改价复查后再决定暂停：约谈负责人限期改价改标价签，到期复查，不整改再暂停结算" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送价差与结算问题专项审查：保全价格和交易证据，审定后依法处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撤除价签逃避比价监管：让药店把价签撤了，比价系统抓不到明细就算过关" }
      ]
    },

    /* --- M3 决策拍板（正职：医共体预付清算）--- */
    {
      id: 'medins.M3.j', affair: 'executive', line: 'medins', phase: 3, roles: ['M'], size: 1.0,
      cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '预付的钱多出来一截，两头拿着两张表',
      body: '医共体年终清算，总额预付给县医院的多出{money}，医院说口径要算上一般诊疗和转回病人，医保中心说按上年的表就该扣回。{dept}两套测算各摆各的理，都等你定清算口径。年底了，扣狠了怕病房推病人，放多了明年盘子更紧。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一口径复核后分类清算：请第三方按统一口径复核结算数据，争议部分挂账待核，无争议部分按期拨付，明年口径报集体研究后提前公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按既定口径清算并单列争议：按上年既定口径清算，争议项单独列表谈判，医院接受的先拨" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交清算口径集体审议：争议金额挂账待核，无争议部分按期支付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跨年挪账掩盖争议支出：把争议数挪到明年指标里，今年报表两边都好看" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
