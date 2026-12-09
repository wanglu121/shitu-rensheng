/* ============================================================================
 * L5-content/lines/fin-more.js —— 条线「财政」补充模板（财政局日常）
 * ----------------------------------------------------------------------------
 * 与 fin.js 的分工：fin.js 是每格一张的骨架，这一批补的是财政局里真正
 * 天天在办的事：预算编制与调整、国库集中支付、专项资金、绩效自评、
 * 政府采购、债务、国有资产、票据与报账。
 *
 * 口径：
 *   · scope:'internal' → 结算时面板 Δ 按 15% 计、政绩恒为 0
 *   · size 一律 0.5 / 1.0（科员与分管副职能碰到的量级）
 *   · 涉腐只挂在有资源处置权的格上，科员格只写越权
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C1 科员：动议酝酿（报什么上去了）======================= */
    {
      id: 'fin.C1.c', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科室报的{subject}经费，一个比一个报得高',
      body: '编制明年的部门预算，几个科室报上来的{subject}经费比去年多了{amount}，理由全都写着「业务量增加」。分管领导只在会上说了一句「你们先把关」，就把表退回来了。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按定额与任务核经费基数：按编制和支出定额逐项核定基数，超出定额的让科室补依据，核定口径发给各科室照着报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用零基预算逐项排需求：不沿用旧基数，按必要性重排科室支出，接受重新论证工作增加；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交增长依据审查：列明超定额项与缺证据，请分管审定预算标准；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照报高额需求逃把关：不核业务量与定额，将明显虚高预算推给领导处理" }
      ]
    },
    {
      id: 'fin.C1.d', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级让报{subject}的储备项目，月底要入库',
      body: '{dept}报来七个{subject}项目，总投资加起来{amount}，说要抢在月底前入项目库，不然明年一分钱没有。材料大多只有两页纸，投资构成、用地、配套都没说清，其中两个连立项批复都还没下来。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实入库条件筛储备项目：按入库条件逐项审，够格的先报，不够的列清缺项退回补；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批入库已成熟项目：有法定要件与投资依据的先报，其他退回完善，接受本批储备规模缩小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查缺项项目入库：附立项资金用地缺口，待负责人确认条件后申报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "全报缺件项目抢位：明知投资配套不清仍虚称符合条件，挤占储备顺序" }
      ]
    },
    {
      id: 'fin.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '绩效目标表今天要报，指标怎么填没人说得清',
      body: '{subject}这个项目的绩效目标表要报，产出指标、效益指标、满意度一项不能空。业务科室给的话是「你就按常规填」，可常规填出来的指标，年底自评时又对不上。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实施方案核定可验证指标：照着实施方案把{subject}指标逐条拆开，每项写明口径、数据来源和测算过程，和科室签认后再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用分阶段绩效目标：必要产出效益满意度项均填实依据，分别设年度与最终目标，接受评价需多期跟踪；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交绩效口径待业务审定：附不能量化项和测算疑点，待科室负责人确认后报表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用空泛指标规避评价：一律填明显提升与持续改善，不给可核验口径" }
      ]
    },

    /* ======================= C4 科员：审批执行（一笔一笔过手）======================= */
    {
      id: 'fin.C4.c', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '一笔{amount}的支付申请退回去了，预算单位堵在门口',
      body: '{dept}的支付申请到了国库集中支付这一环，收款账户名和合同上的对不上。对方会计说开户行改了，新的开户许可证明天才能拿到，可今天不付，这笔工程款就跨月了。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实账户变更后整笔依法支付：先把这笔冻结，让{dept}补齐账户变更证明和银行回单，核过新账户再整笔付，不拆笔不留尾；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批支付独立合法款项：账户证明齐的其他支付正常办，本笔待新账户核验，接受本月款项不同步；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓本笔支付报账户审核：附合同与开户差异，待财政负责人确认收款主体；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "向未确认账户直接付款：不核合同收款人与账户身份就支付工程款" }
      ]
    },
    {
      id: 'fin.C4.d', affair: 'clerical', phase: 4, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '{amount}的采购要改方式，{dept}说时间来不及',
      body: '一个{amount}的{subject}采购，公开招标的公告都发了，{dept}来函要求改成竞争性磋商，理由是「工期紧、潜在供应商少」。可这个金额按规定就是要公开招标的。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核变更条件并依法报批采购方式：让{dept}把变更理由、工期依据和供应商资格一次报全，够条件的按程序报批，不够的仍按原方式采购；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保持公开招标优化合法进度：不满足变更条件时维持原方式，压缩内部审批衔接，接受公告法定期限仍须等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交变更依据法制审核：收工期和供应商资料，待有权部门批准后再变方式；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "擅改方式后补审批：没有法定批准先转磋商采购，加快选定供应商" }
      ]
    },
    {
      id: 'fin.C4.e', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '跨年的发票拿来报账，日期是去年十二月的',
      body: '{dept}拿来一叠{amount}的报账单，一半发票开在去年十二月，今年才来报。经办人说年底忙忘了，钱是个人垫的，还等着。财务那边说跨年发票一律不收。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查实跨年支出并依法入账：把跨年单子单列出来，查清当时没报的原因并落到人，按规定补办特殊事项审批后再入账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批报销当年合规票据：跨年款依法核原因和预算，再按制度办理，接受垫款分次结清；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交跨年凭证特殊审核：附原经办说明与支付证据，待财务审定可报范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "混入旧票掩盖期间：不审跨年依据就一并报账，隐去应走的特殊审核" }
      ]
    },
    {
      id: 'fin.C4.f', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '专项资金检查发现挪了用途，整改报告要你会签',
      body: '检查发现{dept}把{subject}的{amount}挪去修了办公用房。他们的整改报告写的是「已调整账务、资金归位」，实际只是账面调了一下，房子还在修。报告要你会签后上报。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒认虚整改并要求资金真归位：不签，把资金被挪的金额、去向和整改要求写进核查意见，退回{dept}限期归位重报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开认定已改与未改事项：真实调整部分列明，挪用金额与仍在修房事实继续整改，接受不能全部销号；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓会签待实证复核：附资金去向与账务调整记录，请监督负责人审定归位标准；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "签虚报告掩盖挪用：资金仍修办公房却确认整改完成，只求账面平衡" }
      ]
    },

    /* ======================= C5 科员：资金与资产的具体配置 ======================= */
    {
      id: 'fin.C5.c', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '{amount}的专项资金怎么切，几家都来打招呼',
      body: '今年的{subject}专项资金{amount}，要分到几个县市区。方案初稿刚出来，就有两家托人问「能不能多给一点」，其中一家去年这笔钱花得最慢。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按合法因素核分配并公开依据：先定{subject}资金分配办法并公开征求意见，按因素法算完上会，会议纪要和分配表一并留档；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用基础保障加绩效分配：在专项规则内保必要底线，余量按上年使用成效安排，接受拨付较慢地区额度下降；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交因素测算集体审议：附人口面积与执行数据，待会议确定后出分配表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "按招呼加额徇私分配：挪走其他地区份额给关系单位，不披露真实标准" }
      ]
    },
    {
      id: 'fin.C5.d', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '一批旧车要处置，评估价低得离谱',
      body: '{dept}报来一批公务用车的处置申请，八辆车评估作价{amount}，评估机构是他们自己找的。有人提醒你，这批车里有两辆才跑了六万公里。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟复核评估并公开处置收入：重新评估后公开挂网拍卖，价高者得，处置收入全额上缴，评估和成交结果一并公示；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用公开竞价验证市场价值：依法审查评估必要性后公开拍卖，以市场竞价校正低估疑点，接受成交结果不预定；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓处置报资产评估复核：附车况与六万公里记录，待资产负责人审核底价；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "明知低估仍按关系价批售：不复核新车价值，给特定买家让利完成处置" }
      ]
    },
    {
      id: 'fin.C5.e', affair: 'supervisory', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '一本票据找不到了，核销单还差一张',
      body: '票据年检要对{subject}的领用核销，{dept}说有一本空白票据在搬家时丢了，编号还是连着的。按规定要登报声明作废、还要追责，他们说「能不能内部处理一下」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法公告作废并查票据责任：按规定登报声明作废、报上级备案，再倒查领用登记把责任厘清，把{subject}票据管理流程补上；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开票据风险止损与责任审查：依法及时作废备案，领用管理责任另核，接受责任结论较晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送遗失票据待核销审查：列清编号和领用记录，待有权负责人审定作废核销流程；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "内部掩盖空白票据遗失：不公告不备案，保留可能被冒用的风险" }
      ]
    },
    {
      id: 'fin.C5.f', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{org}的{amount}到期还不上，来谈展期',
      body: '{org}是{dept}下面的平台公司，下个月有{amount}的债到期，账上只够一半。他们提的方案是「借新还旧」，还想让财政出一份差额补足函。',
      slots: { org: { kind: 'org' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核资产现金流并提出合法展期：让{org}出资产和现金流清单，先盘活资产、置换高息，再按程序研究展期，财政不出违规担保；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协商非担保展期：不出财政兜底函，与债权人按真实资产谈期限，接受利率或处置条件变化；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交偿债风险有权审核：附资产现金流与缺口，待政府依法审定协调方案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "违规出差额补足函融资：以财政兜底换银行展期，新增隐性债务" }
      ]
    },

    /* ======================= C7 科员：结果回写（表、账、台账）======================= */
    {
      id: 'fin.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{subject}的绩效自评要打分，项目其实没做完',
      body: '年度绩效自评，{subject}这个项目的产出只完成了六成，钱却花了八成。业务科室说「分打低了明年要不到钱」，让你在自评表上「按完成情况酌情打」。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据完成度核实绩效分数：按完成度和佐证材料逐项打分，未完成的写清原因和补救安排，自评结果如实上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段评价已完成产出：区分实际六成成果与待完成任务，分别设后续验收，不把未来效益计入今年，接受评价分期；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交评分证据复核：附资金八成与产出六成差异，待绩效负责人审定等级；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚打九十分保次年资金：无视未完成产出，按业务科室要求抬自评分" }
      ]
    },
    {
      id: 'fin.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '决算报表和账面差{amount}，明天就要报',
      body: '编决算时发现{subject}这一项，报表数比账面多出{amount}。查了半天是去年一笔调整分录没同步，改起来要动好几个科目，上报时间就在明天。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核凭证并依法调整决算：把差异逐笔核到凭证，该调的做调整分录，差异说明和调整依据一并附上再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报送核实数并单列待调差异：在决算规则允许时披露原调整影响和补报期限，接受多次报表衔接；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓差异项正式报送：附调整分录与影响科目，待财务负责人审定后更新；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把差额塞进其他支出：不按真实用途与分录调整，只求报表凑平" }
      ]
    },
    {
      id: 'fin.C7.e', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '审计整改台账要销号，问题其实只写了个说明',
      body: '上半年审计提的三条问题，两条已经改实，剩一条「{subject}制度不健全」，科室交来一份新写的制度稿，还没上会、没发文。整改台账要求本月全部销号。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实整改要件核销号：先验整改要件，制度发文、问题纠正都到位才销号，没到位的如实报「整改中」并定期限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟销号已完成两项：制度问题保留整改中并设会议发文节点，接受本月无法全部清零；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核制度整改标准：附未审制度稿，待监督负责人确认发文落实后再销；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拿制度草稿虚销号：尚未上会执行就认整改完成，后续制度无人落实" }
      ]
    },

    /* ======================= D1 分管副职：动议（明年的盘子）======================= */
    {
      id: 'fin.D1.c', affair: 'deliberative', phase: 1, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '明年的{subject}专项资金盘子怎么定，两个版本都上了桌',
      body: '{amount}的{subject}专项资金，一个版本按因素法直接分到县市区，一个版本留出大半做项目竞争性分配。两个版本背后都有领导的意思，下周就要上会。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "合规测算两案并推荐可执行分配：两个版本都附测算依据和受益清单，先做合规和财力审核，再一并上会定{subject}盘子" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用因素保障加竞争项目：在政策范围内先保地区基本需求，余量竞争择优，接受行政测算与评审双重成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两分配版本集体审议：附受益与财力明细，待会议决定后再定盘子" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照旧比例分配回避评估：不核本年政策与受益变化，只求不触动既得利益" }
      ]
    },
    {
      id: 'fin.D1.d', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科室提出来要新建{subject}一体化系统，让你定',
      body: '信息科报了个方案，说要建{subject}一体化系统，预算{amount}，工期一年。可去年刚上的那套还没用顺，业务科室私下说「再上一个只会更乱」。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "评估存量需求避免重复建系统：先做需求评估和存量系统比对，能接进现有系统的不新建，确需建设的按程序立项并明确验收标准" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "在现系统分期增模块：先接最急两项业务，其他待使用评估后建设，接受一体化完整度暂有限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交系统必要性投资审查：附旧系统使用问题与新需求，待立项审批后采购" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "未核必要性先批新系统：为信息化成绩抢立项开工，造成重复建设" }
      ]
    },

    /* ======================= D2 分管副职：审批（签字这道关）======================= */
    {
      id: 'fin.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '一笔{amount}的支出超了预算，单子压在你这里',
      body: '{dept}的一笔{amount}支出超了年初预算，调整预算的指标还没下来。他们说活已经干完，供应商天天上门要钱，让你「先签了，指标下来就补」。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核预算调整后依法支付：明确超支原因和合法资金来源，预算获批且指标落地再付，不以供应商催款代审核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批支付有合法指标部分：在可独立核算且预算允许时先付合规金额，超出部分待调整，接受供应商分次回款" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓支出提交预算调整：如实报超预算事实，待有权机关批准后办理" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "虚写日期跳预算付款：未经指标批准先签支付，用未来日期对冲掩盖超支" }
      ]
    },
    {
      id: 'fin.D2.d', affair: 'clerical', phase: 2, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'key', urgency: 0, priority: 2, decay: 1, scope: 'external',
      flags: { corrupt: true },
      title: '采购方式变更的审批，{cadre}打过招呼',
      body: '一个{amount}的项目，{dept}申请把公开招标改成邀请招标，理由是「专业性强」。材料里列的三家供应商，有两家是同一个法人。{cadre}昨天在走廊里提了一句「这个项目你多支持」。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核关联供应商并依法审变更：按材料逐项审，先查供应商关联关系，理由不成立的不批，打招呼的情况一并向分管领导报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "维持公开招标分期采购：专业需求通过合法技术条件表达，不用关联三家替代竞争，接受采购时间较长" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回关联名单待审核：附法人一致事实，请采购负责人审定合法方式" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', advance: true, text: "拿关联三家假竞争批邀请：明知实际控制相同仍同意变更，违规加快定供应商" }
      ]
    },

    /* ======================= D4 分管副职：执行（科室之间）======================= */
    {
      id: 'fin.D4.c', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '预算科和国库科为一笔钱的归属吵起来了',
      body: '一笔{amount}的{subject}资金，预算科说指标已经下达、该国库科付，国库科说系统里查不到、付不了。两家的电话都打到你这里，谁也不肯先去查。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调指标核实并依法完成支付：把两个科长叫来当场对系统指标，定下谁办、几时办结，当天把这一笔在系统里走完" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开核已下达与待录入资金：合法指标完整部分正常付，未查到部分补核，接受款项分批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交系统指标争议审核：附下达文与系统记录，待预算国库确认一致再付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任两科互推支付：不查职责断点，把这笔拖到下个月" }
      ]
    },
    {
      id: 'fin.D4.d', affair: 'clerical', phase: 4, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '支出进度落后序时，上级要月底前追上来',
      body: '{subject}的支出进度只有四成，上级通报里点了名。科室建议「把还没实施的项目先拨一部分下去」，说这样进度好看，钱反正在单位账上不动。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实进度整改并调整项目：按实际进度报，逐项写清滞后原因、责任单位和赶工安排，确实花不出去的项目调出盘子" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "加快已验收合法支付：能付的尽快付，未实施部分保留预算或依法调减，接受整体进度仍落后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送滞后清单待计划审定：附项目状态与责任单位，待上级确定调整后执行" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "虚拨资金冲支出率：项目未实施就把钱转单位账，冒充真实执行成果" }
      ]
    },

    /* ======================= D5 分管副职：资金配置（挪不挪）======================= */
    {
      id: 'fin.D5.c', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '局里的工作经费见底了，有人提议从专项里列支',
      body: '年底一算，局里办公、差旅、印刷的经费花了{amount}，超了不少。有人提议从{subject}专项资金里列一笔「工作经费」，说往年也这么干过。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "压一般支出并依法申请追加：不碰专项，先把今年的支出逐项压下来，确需追加的按程序报政府，缺口和压支明细一起报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "停缓非必要办公差旅：在现有预算内保障刚性运转，追加未批前不新增一般支出，接受工作便利下降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交经费缺口预算审议：附压支明细与必要支出，待政府依法批准，不动专项" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "挪专项补办公费：以工作经费分摊名义占用限定用途资金" }
      ]
    },
    {
      id: 'fin.D5.d', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{amount}的专项资金花不出去，年底要被收回',
      body: '一笔{amount}的{subject}资金，因为前期没做通，到十一月还趴着。按规定结余要收回，{dept}提出来「先拨到项目单位账上，明年再实施」。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法调整或收回闲置专项：让{dept}把执行不了的项目逐项说明，能调的按程序调用途，调不了的按规定收回，一并如实报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批安排真正可实施部分：有条件项目依法拨付，其他按规则结转或收回，接受本年执行不满" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金结转调整审核：列前期未通原因与真实需求，待有权部门审定用途" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "全拨项目单位保住结余：没有实施条件也转款，把闲置伪装成完成支出" }
      ]
    },

    /* ======================= D6 分管副职：监督与作风 ======================= */
    {
      id: 'fin.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '科里有人替企业跑拨款，被反映上来了',
      body: '有反映说科里的小{person}帮一家{org}催过{amount}的拨款，还跟着去吃过两次饭。他自己说是「正常工作对接」，你查了一下，那笔款的排序确实被往前提了。',
      slots: { person: { kind: 'person' }, org: { kind: 'org' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "报告利益线索并核拨款排序：把情况报纪检，同时封存拨款排序和审批记录，按原顺序重排，向{org}说明办理时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开纠正排序与纪律调查：先按合法依据恢复办理次序，人员涉嫌问题交纪检，接受调查未即时定性" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交接触与排序证据审查：封存记录请纪检核实，暂不自行作免责结论" },
        { tier: 'poor', mods: { corrupt: 1 }, attr: { sub: -1 }, decide: 'improper', text: "压下饭局换优先拨款线索：只私下提醒，不报纪检也不公开排序异常" }
      ]
    },
    {
      id: 'fin.D6.d', affair: 'clerical', phase: 6, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '审计要来查{subject}的账，台账还没理齐',
      body: '审计组下周一进驻，要看{subject}这三年的拨付台账。科里现在的台账是按年装订的，跨年调阅得翻半天，还有两年的电子档只剩纸质。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按项目核完整原始拨付台账：这{days}内按项目把{subject}台账重排到位，缺的凭证补齐、电子档同步，理完再自查一遍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中整理重点项目证据：全量原档保留可调阅，重点项先电子化，接受其他项目检索较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定审计资料补齐安排：列缺失电子档与原纸本情况，请负责人确定提供期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "等待审计问到再乱找：不整理已知三年缺口，把供证责任推给现场检索" }
      ]
    },

    /* ---- 补池 2026-11-14：people（原 4 张，民生配额月月抽易重）---- */
    {
      id: 'fin.P6.d', affair: 'executive', phase: 6, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{count}个村的补贴没到账，村民代表坐在财政局不走',
      body: '耕地地力补贴发放卡了{days}，{count}个村的村民代表到政府要说法。政策一分不差，指标文件却还压在科室里没走完签批，谁签的字、卡在哪一环，一时说不清。',
      slots: { count: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "倒查签批并依法限时补发：签批流程倒查到每一环，当日走完，滞后原因与补发时限一并公告到村" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按权限并行加急签批：法定签批仍完整进行，村级通知与账户核验同步完成，接受组织调度成本增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交迟拨环节监督审核：附真实指标状态与迟办天数，请有权部门确定补发及责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "谎称上级未下指标：隐去本地压签事实，用统一假口径劝走村民" }
      ]
    },
    {
      id: 'fin.E5.d', affair: 'service', phase: 5, roles: ['E'], size: 1, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '补贴改了线上申领，窗口前的队比原来还长',
      body: '惠民补贴改成手机端申领，年轻人十分钟办完，不会用智能手机的老人在窗口排到{count}号。有人替邻居代办，系统提示「身份存疑」退了件。{days}内要向上级报一份窗口运行情况报告。',
      slots: { count: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保留线下帮办并明确合法代办：保留线下窗口并设帮办岗，代办规则当日明确，运行数据如实上报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整为双渠道自愿申领：线上保留年轻人服务，老人集中人工办理，接受人员和系统双重维护成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交代办身份规则审查：附排队和退件数据，请主管部门审定帮办权限后发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "夸大问题一刀切关线上：不评估两类需求就取消已有效线上服务，把整改责任甩给上级" }
      ]
    }

  ], 'fin');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
