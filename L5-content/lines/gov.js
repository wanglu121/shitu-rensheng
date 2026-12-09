/* ============================================================================
 * L5-content/lines/gov.js —— 条线「政府综合」（政府办／综合协调口）
 * ----------------------------------------------------------------------------
 * 19 格 × 2 变体 = 38 个模板（M2-6 首批，供试手感）。
 * 格号＝3.5.14 角色位字母 + 阶段号：C1＝科员/经办·动议酝酿，M5＝政府正职·要素与资金配置…
 * 口径：模板不写数值，只写「谁、在哪一段、办什么事、三个选项分别是什么档」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'gov',
    name: '政府综合',
    tier: '核心',
    depts: ['县人民政府办公室', '市人民政府办公室', '省人民政府办公厅'],
    clusters: ['agri_water', 'transport', 'commerce_soe', 'tech', 'livelihood', 'justice',
      'culture', 'urban', 'supply', 'office_affairs'],
    note: '政府办口：承上启下、协调左右、兜底督办；本线不主办涉刑与特大资金，遇之转政法与财政条线'
  });

  ST.content.addTemplates([

    /* ======================= C 科员／经办 ======================= */

    /* --- C1 动议酝酿（科员：摸底、起草、汇总）--- */
    {
      id: 'gov.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要报{subject}的试点意向，让先摸底',
      body: '上级下来个函，问我们有没有意愿申报{subject}试点。主任把函转给你：先摸个底，报个数，能不能干、干得起来干不起来，得有个说法。',
      slots: { subject: { kind: 'word' }, unit: { kind: 'unit' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实核试点条件提出可行申报意见：把{unit}拉上实地过一遍，能不能干、缺什么，一并写清报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟申报小范围试点：核清最成熟单元，缩小覆盖和投入，其余单位列储备，接受试点规模减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交试点意向条件审查：如实说明能力及资源缺口，请主管审定是否申报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "空承诺试点意愿隐瞒实施条件：先应下来，说我们有意愿，细节以后再谈" }
      ]
    },
    {
      id: 'gov.C1.b', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的老问题反映了好几年，要不要往上报',
      body: '一份材料转了几道手，落到你桌上。{place}群众为{subject}的事年年反映，历年的答复都差不多。主任说：你看着办，要么拟个建议，要么就按老样子回。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实查症结提出解决旧问题方案：下去跑两天，把症结写成一页纸的建议报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟复核旧材料先纠正答复堵点：核清历年处理轨迹，优先推动已有依据事项，实地复杂问题另核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交反复诉求专项会商：保留历史答复和本次材料，交主管明确牵头及办理路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "转出材料甩掉多年诉求跟踪：材料转给{dept}，让他们自己答复" }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'gov.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的整改要销号，材料还得补齐',
      body: '上季度检查发现的问题，{dept}报了整改完成。销号要过你这道手：现场照片、整改台账、验收签字，缺一样都过不去。他们催得急，说月底要交差。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟现场逐项核实合格后销号：到现场照台账逐项核，不合格的不销号，把缺项如实报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按规则分项销号：可以独立确认的整改项先核销，缺照片或验收依据的暂留，不把部分完成当全卡完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回缺项销号材料审核：列明照片、台账和签字缺口，主管审定齐备后再销号；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇熟人关系跳过核验签销号：都是熟人，签个字就过了" }
      ]
    },
    {
      id: 'gov.C4.b', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{person}的转办件超期了，系统里红着',
      body: '{person}反映{subject}，转办到{dept}已经过了承诺的期限。系统里这条记录标红了，月底要通报超期率。{dept}那边说人手不够，让你再宽几天。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟协调超期转办责任与办结时限：把{person}和{dept}叫到一处，当场定谁办、几时办结，超期缘由如实报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟答复阶段进度再解决实质事项：向{person}说明真实卡点，督促承办按新合法计划推进，保留既有超期记录；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送转办超期申请督办：将承诺期限及缺人原因报主管，依法确定后续安排，不改状态掩盖逾期；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚记已答复直接办结：直接办结，理由填「已答复」" }
      ]
    },

    /* --- C5 要素与资金配置（科员：报账、核拨材料）--- */
    {
      id: 'gov.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{subject}专项{amount}的报账资料对不上',
      body: '{dept}报来{amount}的支出凭证，其中几笔的发票日期在合同签订之前。经办人说是赶工期先干的活，手续后补。这笔钱月底前不报出去就要被收回。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实真实支出与工程据实重报：把每笔凭证和实物的进度逐一对上，该补的补、该退的退，按实际重排再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分项办理已核合规支出：真实履约和票据一致部分先报，先干后补及日期疑点单独审查，不倒造手续；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回疑点凭证申请延期审核：如实报资金及工期状态，缺证补真实依据，主管审定后办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "换不实发票抹平报账异常：先把票换了，把账做平再说" }
      ]
    },
    {
      id: 'gov.C5.b', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的钱拨不下去，卡在你这道手续',
      body: '{amount}的{subject}资金已经下了文，但拨付需要本级配套的证明材料。{dept}催了三次，说工期等不起，工人的钱也拖不得了。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清配套证明协调合法补件拨付：当天把材料清单拉出来，缺的陪着{dept}一起补；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批办理已具付款条件事项：规则允许时先核实可独立拨付部分，其余配套材料继续补齐，减少全面等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交配套证明缺口审核：明确材料清单及实际资金情况，请主管协调，不伪造配套到位；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住拨款材料推卸催办责任：放在手里等，反正不是我这道卡住的" }
      ]
    },

    /* --- C7 结果回写（科员：台账、数据、总结）--- */
    {
      id: 'gov.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '台账和系统里的数对不上，差{amount}',
      body: '月度台账汇总时，{subject}这项的纸面数和系统里差{amount}。{dept}说是统计口径不一样，往年也这么报的。上级这个月要抽查数据一致性。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分口径逐笔解释台账系统差额：两个口径都列出来，差额逐笔说明后一并上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报已确认系统数并单列台账差额：正式统计和待核项分别展示，核实后申请更正，不改原记录抹平；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交统计口径争议复核：附两套数据及{dept}说明，报统计主管审定后报送；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "沿旧数掩盖已知数据差异：按往年的报法，抽查到再说" }
      ]
    },
    {
      id: 'gov.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终总结要报亮点，{dept}报上来的数字太漂亮',
      body: '{dept}交来的材料里，{subject}的增长写着三位数。你翻了下原始报表，实际增幅不到两位数。这篇总结要挂到政府网站上。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按原始数据重算改写真实成果：按原始报表重算，亮点改用能查证的做法，核过{dept}再送审；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟舍弃增长亮点改写已核做法：不用无据高增长叙述，以可核流程改进展示成效，接受亮点力度减弱；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回夸大数字提交素材审核：附原始报表和差额，主管核定后发布；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发布虚高增幅美化政务成果：照发，反正年年如此" }
      ]
    },

    /* ======================= D 分管副职 ======================= */

    /* --- D1 动议酝酿（分管：要不要立项）--- */
    {
      id: 'gov.D1.a', affair: 'executive', line: 'gov', phase: 1, roles: ['C', 'D', 'E', 'M', 'P'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件专项整治立项，科员登记台账、分管查根子定立项、主官定口径并担责。 */
      variants: {
        'C': { affair: 'executive', phase: 1, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清反复问题形成治理拟案：按时间地点和整改结果查症结，提出职责、投入与措施建议，报主管负责人审定；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟试行一个月重点整治：先覆盖反复最集中的点位，按权限报审警力经费和评价条件，接受覆盖范围较小" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交专项立项审议：将部门方案、反复记录和资金需求报主管，不自行同意立项" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "虚写大型专项声势充治理成果：立个大项，把声势做出来" }
          ]
        },
        'D': { affair: 'executive', phase: 1, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "查清反复根因依法确定治理方案：先查清反复出现的根子在哪，再决定要不要立项" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩短周期试行重点整治：按权限核定人员经费和退出条件，一个月评估后再扩面" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专项必要性及资源方案审议：获审定前由{dept}依法继续日常监管，不悬空任务" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "虚立大项目造势不落实治理：立个大项，把声势做出来" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹治理资源去重并明确合法实施计划：把专项整治的人力、财力与时序算清楚，与其他专项排重，可行的列进计划，缺口如实上报" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "推动一个月试点减少新增投入：在现有监管资源内集中关键点，依法报审后实施，覆盖暂小于三个月方案" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交整治资源与职责集体审核：列明跨部门任务和缺口，获批准后组织" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "堆大专项宣传掩盖人员资金未落实：立个大项，把声势做出来" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "依法审定根因治理与责任预算方案：定口径并担责：立项与否按问题根子和成本收益定，周期、牵头、经费写进纪要，本级政府负总责" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "试点重点点位再评估推广：依法确定一个月安排及效果标准，人员资金经合法审批后落实" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体研究专项立项：明确本级职责与资金权限，获审定后组织，不以口头同意开支" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "虚设大专项只求活动声势：立个大项，把声势做出来" }
          ]
        },
        'P': { affair: 'deliberative', phase: 2, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "提出根因治理方向并督促部门依法论证：把专项整治的方向与必要性作为议题提出，要求先查根子、防止层层加码，不直接批钱批项" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议小范围试点集中治理：要求有权部门形成一个月任务和预算方案，按程序审议，接受暂不全面铺开" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专项必要性集体讨论：完整摆明部门成本和反复原因，由有权部门办理立项预算" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "要求夸大专项声势制造治理成绩：立个大项，把声势做出来" }
          ]
        }
      }
    },
    {
      id: 'gov.D1.b', affair: 'deliberative', phase: 1, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{org}的诉求要不要摆到议事桌上',
      body: '{org}通过{dept}递了材料，说{subject}办不下来，投产要往后推。这事涉及三个部门，谁都说不归自己。企业说再拖就转去邻县。',
      slots: { org: { kind: 'org' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1, net: 1 }, decide: 'accomplish', text: "现场会商明确合法卡点责任：召集三方现场办公，一次把卡点拆开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "提交会议集中确定分工：由三部门带完整依据上会，形成有权限的处理安排，承担会议等待时间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转入正式跨部门协调程序：登记企业材料和权限分歧，请主管明确牵头及办理时限" },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: -1 }, decide: 'improper', text: "借不归本口转出后拒跟踪：这不是我们口子的事，转出去了事" }
      ]
    },

    /* --- D2 前置把关（分管：给主席把关）--- */
    {
      id: 'gov.D2.a', affair: 'deliberative', line: 'gov', phase: 2, roles: ['C', 'D', 'E', 'M', 'P'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件上会材料把关，科员对照新旧文件、分管附新依据、主官定口径并担责。 */
      variants: {
        'C': { affair: 'clerical', phase: 4, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对新旧权限提出合法修改拟案：逐条标明收回审批权的事项，建议移交有权机关并改正方案，报主管负责人审定；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留本级合法办理部分：分开准备可由本级实施事项和应报上级事项，降低全案等待，拟案报主管审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回旧依据方案复审：列明权限变化，请{dept}补正后报主管及有权机关审核" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒审批权收回让旧方案过会：不吭声，反正主席不一定细看" }
          ]
        },
        'D': { affair: 'deliberative', phase: 2, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按现行权限补正方案并说明变化：附新政策和受影响条款，要求本级无权事项改走有权机关审批，补齐后依法上会" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分拆合法本级事项与上报事项：已具条件的本级内容先准备，收回权限部分单独报有权机关，减少整案等待" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "退回旧依据方案复审：列清新旧差异和权限变更，补正审查后再排议题" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "隐去权限变更让旧方案过会：不吭声，反正主席不一定细看" }
          ]
        },
        'E': { affair: 'executive', phase: 3, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "核清现行权限退回补正并协调报批：把新政策对审批权限的影响核清，材料退回补齐依据，会上按统一口径说明，不替会上拍板" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项推进仍属本级的合法内容：审批权收回部分依法上报，其他可独立事项先审，接受执行范围缩小" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交权限变更合法性复核：由{dept}补齐新依据，审查后按统一口径上会" },
            { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "隐瞒权限收回支持旧方案实施：不吭声，反正主席不一定细看" }
          ]
        },
        'M': { affair: 'deliberative', phase: 3, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按现行依据明确合法办理路径：定口径并担责：依据以现行文件为准，会上说明权限变化与后续办理路径，纪要如实记录分歧" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法分阶段办理方案：本级可办内容先审，需上级权限部分另报，纪要明确不授权越权实施" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交方案权限与政策审查：补齐现行依据和合法意见后集体研究" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "默许失效权限方案过会：不吭声，反正主席不一定细看" }
          ]
        },
        'P': { affair: 'deliberative', phase: 2, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "把关现行权限并督促补正论证：把政策依据的时效性与审批权限变更作为前置把关要点，要求补充论证后依程序上会，不替行政定个案" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议分开本级任务与上级审批：有权部门依法办理各部分，集体只研究合法范围，承担整体启动慢的取舍" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "退回议题补齐现行政策审查：要求各部门核权限后再上会，不用方向意见替代行政许可" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒行政权限变化放行旧方案：不吭声，反正主席不一定细看" }
          ]
        }
      }
    },
    {
      id: 'gov.D2.b', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '方案和上级文件顶着来，要不要提出来',
      body: '{subject}的方案要占{amount}的耕地指标，但省里的文件明确这类项目不得占用。{dept}说指标可以「先占后补」。这份方案已经走到会前最后一步。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "指出禁止占耕地并改合法方案：明确指出违规，请{dept}另找{amount}的替代方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整规模选合法替代用地：放弃禁止占用部分，核实存量合法建设用地条件，接受项目规模或区位变化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回违法占地方案合法性审查：未获合法替代依据前不提交实施议题，明确不能先占后补" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "借集体决策同意违法占耕地：同意了，反正出了事是集体决策" }
      ]
    },

    /* --- D4 审批执行（分管：签批、审核）--- */
    {
      id: 'gov.D4.a', affair: 'executive', line: 'gov', phase: 4, roles: ['C', 'D', 'E', 'M', 'P'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      /* 变体族（升官差异）：同一件核查结论签批，科员核卷宗、分管回绝从轻、主官定口径并担责。
       * corrupt 档随顶层 flags 保留、poor 涉腐选项各档一致，结算零改动。 */
      variants: {
        'C': { affair: 'executive', phase: 4, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清整改事实提出合法处理拟案：对照卷宗现场和期限，核实能否依法从轻或调整措施，报主管负责人审定；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用合法分段整改：在不延续重大风险且规定允许时分片停业，减少全面中断，拟案报主管审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交整改认定法制复核：完整列负责人请求和现场依据，请有权负责人审核，未审定不签结论" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "伪称情况复杂压下已核违法事实：改成「情况复杂、建议再核」压下来" }
          ]
        },
        'D': { affair: 'executive', phase: 4, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按核查事实和法定裁量确定整改：当面回绝从轻，把卷宗和现场再核一遍，期限按实情定死" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分片整改减轻合法经营影响：符合法规和安全要求时分段停业实施，期限依法审定，不为说情改轻事实" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交整改定性与期限法制审核：保留负责人请求，按核查依据审定后签发" },
            { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "虚称复杂压住整改结论：改成「情况复杂、建议再核」压下来" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "协调停业补救并依法落实整改期限：把整改停业的影响面与替代方案算清楚，期限由核查结论定，涉及多部门的报主官协调" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织分阶段整改保障合法营业：让有权部门评估分片方案，依法减少全面停业影响，不能靠加期限放任隐患" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交多部门整改方案会审：完整列事实、停业影响及替代措施，报主官协调后依法执行" },
            { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "借再核名义推迟已查明整改：改成「情况复杂、建议再核」压下来" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按法定事实裁量明确整改责任：定口径并担责：认定与期限以核查事实为准，回绝从轻，纪要写明依据与责任，本级对执行负总责" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法分段整改并安排经营补救：确认不损害安全和法定时限后调整施工顺序，承担多批次监督成本" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交整改结论集体及法制复核：保留事实与请求，获合法审定后执行" },
            { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "改称复杂压案照顾说情负责人：改成「情况复杂、建议再核」压下来" }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "督促有权部门依法整改并跟踪：把依法依规整改作为监督要点提出，要求不得从轻变通，跟踪整改落实，不干预具体个案" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "提出分段整改与保障经营原则：要求主管部门依法评估安全、比例和时限，具体个案仍由有权机关办理" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "移交核查争议依法复核：保留请求和证据，由有权部门决定认定及期限，按程序报告落实情况" },
            { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "施加领导影响压下已核整改：改成「情况复杂、建议再核」压下来" }
          ]
        }
      }
    },
    {
      id: 'gov.D4.b', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的隐患整改方案，签了就得停水停电',
      body: '{place}的{subject}问题被列为重大隐患，方案要求限期断水断电整改，涉及几十户居民和两家小厂。方案送到你这里，签下去明天就得罪一片人。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: { frontline: 1 }, decide: 'accomplish', text: "核现场风险明确合法停供与补救：依法核验停水停电权限及必要性，居民基本生活先保障，组织安全整改和告知" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分片实施依法批准的停供整改：签，但要求分片实施、先保居民用水" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交重大隐患与停供方案审查：列明居民、工厂影响及替代措施，按权限获审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖住隐患方案等待上级催促：先不签，等上级来催再说" }
      ]
    },

    /* --- D5 要素与资金（分管：配置、口径）--- */
    {
      id: 'gov.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'tech',
      source: 'cross', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个口子抢同一笔{amount}的专项',
      body: '{dept}和另一个口子都报了{subject}的用款计划，加起来超出{amount}的上限一倍。两边都有领导打过招呼，都说是急事。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按成熟度绩效排序分专项：按项目成熟度和绩效目标排序，公开说明取舍依据" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "压缩可调整项目规模并分期：按规则保证两方基本任务，减少非必要投入，后续资金另申请，不平均砍掉不可压支出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方用款计划集体审核：列明超额及急迫依据，请有权负责人审定分配" },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: 1 }, decide: 'improper', text: "偏拨给说情强的部门：先给打招呼更硬的那一边" }
      ]
    },
    {
      id: 'gov.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{amount}的资金能不能用在{subject}上',
      body: '{dept}问：专项{amount}的钱，能不能挪一部分用于{subject}的配套。文件写的是「专款专用」，但实际操作里往年都这么调过。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "坚持专项用途依法申请调整：按文件执行，确实需要就按程序申请调整用途" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留专项原任务另筹合法配套：压减可调整配套规模，另申请合规预算，减少原项目扩张" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交用途调整申请财务审查：附专项规定及必要性，获批准前不挪款" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "口头同意挪专项款不留痕：点头，但别留书面痕迹" }
      ]
    },

    /* --- D6 监督问责（分管：问责建议）--- */
    {
      id: 'gov.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{dept}有人上班时间不在岗，被拍到了',
      body: '暗访组拍到{dept}三名工作人员上班时间在附近茶馆，其中一人是科里的负责人。片子已经交到你手上，纪检那边问要不要立案。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "移送违纪事实并整改考勤机制：如实移送，同时把该单位的考勤制度一并整改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "移交纪检并先落实岗位保障：移交纪检，单位内部先作检查、通报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交暗访材料纪律核查：保全原片和工作安排，按权限认定缺岗事实及处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借再核实压下缺岗茶馆视频：压下来，让暗访组「再核实」" }
      ]
    },
    {
      id: 'gov.D6.b', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的隐患去年就报过，今年出了事',
      body: '{place}的{subject}去年检查就提过，整改报告也交过，写着「已完成」。今年出了事故，虽然没有伤人，但责任链条一路查到分管。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "主动提供历史整改与事故资料：主动向组织说明，把去年的整改报告调出来一并交" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "配合责任调查并开展面上隐患核查：配合调查，同时启动全口径隐患排查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按调查程序完整报送资料：将去年整改及验收链提供有权部门，依结论处理，不自定免责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推验收单位责任掩盖分管失察：把责任往{dept}那边推，说验收是他们签的" }
      ]
    },

    /* ======================= E 常务副职 ======================= */

    /* --- E2 前置把关（常务：会前协调、财力可行）--- */
    {
      id: 'gov.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '三个方案都要钱，财力只够一个',
      body: '明早的会要议三件事：{subject}、另一个口子的改造、还有一笔到期债务的周转。账上能动的钱只够一件。三个分管都以为自己的能过。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "比较支出底线和效益形成合法排序：会前分别谈，把排序和代价讲清楚，会上一次定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保到期合法债务并分期其他任务：先保到期债务，其余两个给时间表" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交财力缺口集体审议：核实工资民生、债务义务和项目效益，按预算权限确定取舍" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撒小额资金换人情隐瞒剩余缺口：各给一点，谁也不得罪，缺口以后再说" }
      ]
    },
    {
      id: 'gov.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'transport',
      source: 'cross', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个部门的方案互相打架',
      body: '{subject}这件事，{dept}和另一个部门各报了一个方案，一个要「限期关停」，一个要「限期达标」。两个方案都写进了各自的会上材料。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1, net: 1 }, decide: 'accomplish', text: "依法核清关停达标条件形成统一方案：会前把两家叫到一起，合成一个分阶段方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采取允许范围内的限期达标：符合法定条件且安全可控的限期整改，达不到条件依法关停，不统一先达标后关停" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方案合法性会审：核明适用条件、证据和权限，集体研究依法办理路径" },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: -1 }, decide: 'improper', text: "偏选一部门方案压住另一合法意见：挑一个报上去，另一个先压着" }
      ]
    },

    /* --- E3 决策拍板（常务：上会、把关）--- */
    {
      id: 'gov.E3.a', affair: 'deliberative', phase: 3, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上会议题排了九项，只有两项能真议',
      body: '这次会议的议题单有九项，其中{subject}涉及{amount}，需要真讨论；其余多是程序性事项。主席只给了一个半小时。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法改书面办理普通事项保障重点审议：程序性事项书面传阅，把时间全留给{subject}" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "精简本次议题优先审成熟重点项：压缩到五项，重要的先议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交议题与时长安排审核：按会议规则保留必需审议节点，非紧迫事项依法顺延并通知" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意挪走争议重点躲决策责任：把争议最大的那项挪到下次，避开" }
      ]
    },
    {
      id: 'gov.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '主席要政府先出个意见，明天就要',
      body: '关于{subject}，委员会常委会要听政府这边的意见。分管出去学习了，材料只有{dept}报来的一页纸。明天上午就要。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清底数形成有依据政府意见：当晚把{dept}叫来把底数问清，意见写成三条" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定意见范围保留待核事项：只对材料已证实部分提出原则建议，缺依据部分申请后续补充，不原则同意实施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报告材料不足申请补充审议：提交现有事实及核查问题，依法申请延限或阶段答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借分管外出压住意见不协调：拖着，等分管回来再说" }
      ]
    },

    /* --- E5 要素与资金（常务：调度）--- */
    {
      id: 'gov.E5.a', affair: 'service', phase: 5, roles: ['E'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '账上还够发两个月工资，{amount}的项目还上不上',
      body: '{subject}的项目已经开工，后续{amount}的资金没有着落。民生支出和工资是硬支出，项目的钱一旦停，工地就要散。审计上半年刚提过政府债务率。',
      slots: { subject: { kind: 'word' }, org: { kind: 'org' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "保工资民生并分期项目申请资金：先保工资与民生，项目按进度分期、同步报上级争取资金" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "压减合法可调支出续建关键阶段：保障工资民生及债务底线，预算调整获批准后投入项目，其他项目暂缓" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交项目后续资金预算审查：如实报告债务风险和停工影响，获合法资金后续建，不要求企业无偿垫资" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "通过平台违法举债填项目缺口：通过平台公司再借一笔，把眼前的洞先补上" }
      ]
    },
    {
      id: 'gov.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的要素保障，三个部门各缺一环',
      body: '{subject}要落地，卡在三件事：用地指标、能耗指标、还有{amount}的配套资金。三个部门都说自己那一环没问题，是别人的问题。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1, net: 1 }, decide: 'accomplish', text: "会商三项要素明确合法保障责任：开一次要素保障会，三张清单当场对，缺的定人定时" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项准备成熟条件待全要素齐备：资金、用地及能耗各自依法申报，先完成可办前期事项，未满足开工条件不施工" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交要素缺口联席审议：各部门提供真实指标与配套状态，按权限审核后再决定实施时序" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "缺要素仍办开工并启动施工：先把项目开工仪式办了，要素慢慢补" }
      ]
    },

    /* --- E7 结果回写（常务：指标、考核）--- */
    {
      id: 'gov.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '考核指标被上级质疑，要个说法',
      body: '上报的{subject}指标比上年增长明显，上级统计部门来函要求说明。{dept}的解释是口径调整，但你翻了下，调整前后的数差得有点多。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按新旧口径核算并解释真实差额：按新旧两个口径各算一遍，差额说明白再回函" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按现口径更正有依据数据：报送可核本期数，旧口径对照另分阶段补充，说明不能直接同比之处" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交指标变化统计复核：附原始数及部门说明，请主管审定回函，不原样转含疑点材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖延回函掩盖指标异常：先拖一拖，等对方不再问" }
      ]
    },
    {
      id: 'gov.E7.b', affair: 'supervisory', phase: 7, roles: ['E'], size: 1.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督查反馈了{subject}的问题，整改报告怎么写',
      body: '上级督查反馈{subject}存在三方面问题，要求一个月内报整改情况。实际情况是其中两条短期内改不完，第三条是督查组理解有偏差。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分项制定真实整改与申辩方案：改得完的写时限，改不完的写阶段目标，理解有偏的附材料说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段整改先解决可完成项：短期能改立即改，其余列阶段目标，理解争议按证据申请更正，不虚写全部整改" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交督查意见与整改计划审核：附争议依据和长期任务，请主管审定阶段安排后回复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未经核验原样报部门虚假整改：让{dept}写，写完直接报" }
      ]
    },

    /* ======================= M 政府正职 ======================= */

    /* --- M3 决策拍板（正职：签发、总责）--- */
    {
      id: 'gov.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{amount}的项目，签还是不签',
      body: '{org}要在{place}投{amount}建{subject}，条件是政府先承诺配套的道路和用地。招商部门的意见是「先签下来再说」，财政和自然资源都说配套拿不出来。',
      slots: { org: { kind: 'org' }, place: { kind: 'place' }, subject: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实合法配套后谈分期投资条件：道路和用地由有权部门论证报批，资金落实范围内约定分期履约及退出，不承诺无保障配套" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "签非约束性合作框架继续论证：明确不作未批准用地资金承诺，实质条件具备再签实施协议，接受落地进度较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交项目配套条件集体审核：附财政和自然资源缺口，合法方案未确定前暂缓签实施合同" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "空诺配套诱导签约开工：全答应下来，先把项目落地数字拿到手" }
      ]
    },
    {
      id: 'gov.M3.b', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '这份文件签下去，程序上是缺的',
      body: '{dept}报来的{subject}事项，需要你签发。但按规定应当先经合法性审查，材料里没有这道手续。今天不签，{amount}的资金这个月就拨不出去。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "完成合法性审查后签发协调资金：让法制口当天出审查意见，程序走完再签，资金另行协调" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "并行审查和资金准备：财务整理合规付款资料，法制依法审核，审查通过再签发，减少串行等待" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回缺审事项法制复核：附资金期限请求加急，不以签请审核后办理代替实际审查" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "跳过合法性审查直接签发：直接签，程序是形式" }
      ]
    },

    /* --- M5 要素与资金（正职：举债、卖地、上项目）--- */
    {
      id: 'gov.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '差{amount}：举债、卖地，还是压支出',
      body: '年底缺口{amount}。三条路：一是通过平台公司举债，债务率要破线；二是出让{place}的一块地，地价正低，卖了吃亏；三是压减各部门支出，明年的活就别干了。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "压减可调支出并依法筹合法资金：保障工资民生及到期债务，土地出让依法评估和公开程序办理，不用平台越线举债周转" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法出让成熟地块补缺：经合法评估及批准后择合规地块公开出让，接受当前价格机会成本，支出同步压减" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交年底资金缺口预算审议：核实法定债务边界和可压项目，获批准后调整，不把表外债当资金来源" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "让平台公司违法表外举债：让平台公司举债，账做在表外" }
      ]
    },
    {
      id: 'gov.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的用地指标从哪儿挤',
      body: '{project}列入省重点，需要{amount}的用地指标，本级的指标池早就分完了。省里说「先开工、指标后补」，但上一轮督察刚通报过未批先建。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "申请合法指标并后移开工时序：按程序报省申请追加指标，开工时序相应后移，风险写清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改用合法存量地块：核实规划、用途及供地条件后依法调整选址和报批，减少等待新增指标，承担区位变化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交用地指标缺口上级审批：附项目需要及存量方案，依法取得用地手续前不开工" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "未获用地批准直接开工：先开工，出了督察问题再说" }
      ]
    },

    /* --- M6 监督问责（正职：问责与保护）--- */
    {
      id: 'gov.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}出了事故，问责名单上有三个人',
      body: '{place}的{subject}出了事故，调查组建议对三名干部问责，其中一位是刚提上来半年的{person}。名单要经你这一道。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按调查责任分别处理并补制度漏洞：按责任大小分别处理，同时把制度漏洞一并改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法问责并配套教育帮助：同意问责建议，另对当事人作教育帮助" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交问责建议程序复核：对照责任和申辩核查，按权限集体审定后处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "处罚基层掩护其他责任干部：只处理最下面那个，其余免了" }
      ]
    },
    {
      id: 'gov.M6.b', affair: 'service', phase: 6, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '有人匿名举报{person}，材料转到你手上',
      body: '举报信说{person}在{subject}这件事上「打招呼」。信里没有具体证据，但提到了两处细节，看起来不是凭空编的。{person}是你一手带起来的。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "移交纪检说明关系并申请回避：按规定报纪检，主动说明与{person}的过往关系、申请回避" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "由独立承办核查你仅提供客观材料：按程序报告关系，不参与定性，降低熟识干扰，及时交接" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交匿名举报按规程审查：保留细节和来源，交纪检依法决定核查路径，不自行向{person}递话" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "压信并告知熟人躲避调查：把信压下来，告诉他以后小心点" }
      ]
    },

    /* ======================= P 委员会中央主席 ======================= */

    /* --- P2 前置把关（主席：议方案、议干部）--- */
    {
      id: 'gov.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '干部任用方案上会前，先到你这儿',
      body: '这次拟调整{dept}的{person}，提名材料写着「群众公认、实绩突出」。你听到的说法是，这个人选在单位内部争议不小。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补核干部争议后集体研究任用：让组织部门补一份考察情况，把争议点写清再上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留原提名并补充比较考察：组织部门把争议事实和其他合格人选列清再上会，接受准备时间增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交组织部门任用材料复核：补充群众评价及实绩依据，未达到程序条件暂缓上会" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭个人偏好压人选换亲信：直接压下去，换个人选" }
      ]
    },
    {
      id: 'gov.P2.b', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的方案上会前，方向得先定',
      body: '{subject}的方案已经改了三稿。政府那边希望你上会前给个方向，免得会上再推翻。但方案的核心是「先花钱还是先改革」，两边都不让步。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提出试点方向并依法统筹改革经费：定方向不定细节：先试点、后推开，钱跟着试点走" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择机制改革优先的方案：先依法完成可少投入的制度调整，经效果评估再申请资金，接受见效较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方案集体比较审议：完整列资金、效果与权限依据，不用会前个人意见替代决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "绕过集体按个人偏好定方案：按你个人倾向定一个，别开会了" }
      ]
    },

    /* --- P3 决策拍板（主席：委员会常委会拍板）--- */
    {
      id: 'gov.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个方案摆在委员会常委会上，票数差不多',
      body: '{subject}的两个方案都过了前置关，一个见效快要花{amount}，一个见效慢但省。会上意见分成两派，最后都要看你的态度。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组合合法快见效措施与节支机制：取「分两步走」：先上见效快的部分，同步推省钱的机制" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择节支方案集中完善机制：按集体程序决定较慢但成本低的路径，明确阶段目标并接受短期成效较小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方案复议补充比较：列明分歧、成本和效果，请集体按规则表决，未形成合法意见暂缓实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按个人偏好终止讨论强行决定：按自己的偏好拍，不再讨论" }
      ]
    },
    {
      id: 'gov.P3.b', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的事要你定调，定错了要担责',
      body: '{place}的{subject}牵扯两类群众，一边要保生产、一边要保安全，两边都在等委员会常委会的态度。气象预报说{place}下个月进主汛期。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "坚持安全底线统筹补偿安置报批：安全优先，同步定补偿与安置方案，汛前完成" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分片落实安全措施减少生产中断：定「安全优先、分片实施」，具体由政府细化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交汛前治理方案集体研究：要求政府依法测算风险、补偿和资金，按权限审定后落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任主汛期风险优先保生产：先保生产，安全问题等汛期过了再说" }
      ]
    },

    /* --- P6 监督问责（主席：巡察整改、监督）--- */
    {
      id: 'gov.P6.a', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '巡察反馈了{dept}的问题，整改责任压到谁头上',
      body: '巡察反馈{dept}存在{subject}问题，其中一条涉及前任负责人。整改报告要由现任牵头，现任说「有些事不是我任内的」。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分类落实现任整改并核历史责任：现任完成当前可改任务，历史问题由有权部门追责，制度漏洞同步完善" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "现任牵头分阶段整改历史另审：现任牵头整改，历史问题单列说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交历史与现任责任整改审核：分别列事实、职责和未完成项，集体审定后报告真实进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "归责前任并虚记整改已说明：把责任划到前任，整改就写「已说明」" }
      ]
    },
    {
      id: 'gov.P6.b', affair: 'service', phase: 6, roles: ['P'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的事群众反复告，问的是一把手',
      body: '{subject}的问题群众告了两年，答复一直在部门之间转。这次信直接寄到你这里，问的是「一把手到底知不知道」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "听取实情明确牵头限时依法答复：亲自听一次汇报，定责任单位和时限，公开答复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "交部门依法办理并安排阶段督办：要求{dept}明确承办、反馈和跨部门需求，先解决可控部分，复杂事项再会商" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按程序转办并指定期限反馈：按程序转办，定期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泛写依法处理推卸两年诉求督办：批示「请依法处理」，转回去" }
      ]
    },

    /* ================= M2-6 补厚：E/M/P 三档各补一变体 ================= */

    {
      id: 'gov.E2.d', affair: 'service', phase: 2, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的名单要过会，两家口径对不上',
      body: '{dept}把{subject}的补贴名单报上来了。财政核出来一批重复申报，比上报的少了一截；民政说删了这些人就要闹。两家都不肯先签字，明天上会必须定一个版本。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清重复申报形成真实统一名单：会前把两家的底数并到一张表上，差异逐条列出，谁改谁签字" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批办理已确认补贴名单：疑似重复者单列待核，非争议合格对象先审，减少整批等待但暂不覆盖存疑户" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两部门差额名单联合复核：保留全部依据，由有权部门审定资格，不用会议投票替代核实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑版本隐去重复补贴差异：挑一版报上去，差异不提" }
      ]
    },
    {
      id: 'gov.E3.d', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两条街同时报上来，钱只排得下一个',
      body: '一条是{place}的管网，一条是学校门口那段路。都写进了明年的盘子，可财力只够动一处。两个街道的人都来找过你，都说自己那条更急。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按安全需求施工窗口排序：按施工窗口和影响人数排个序，把理由写成会前说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整修学校路段分年安排管网：核实影响和预算后先解决学生通行，管网列后续计划，不承诺未批时点" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两街项目预算比较审议：列明需求、影响和资金，报有权会议研究排序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按街道施压先后安排工程：谁催得紧先动谁" }
      ]
    },
    {
      id: 'gov.E5.d', affair: 'executive', phase: 5, roles: ['E'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '汛前查出三处隐患，限期整改',
      body: '{dept}在{place}查出三处堤段有问题，两处是去年就该修的。整改要钱要人，钱只能从应急口子里挪，挪了别处的计划就得往后放。汛期说来就来。',
      slots: { dept: { kind: 'dept' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法统筹应急资金优先加固险段：核实三处风险，按应急权限申报和实施抢险，非急工程分期安排，不任意挪专项" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "三处先做安全应急加固：按合法授权采取必要措施，永久修复另申请专项，接受短期重复施工成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送堤段隐患申请应急处置：明确风险和现有防范，报主管审定资源及后续整改，不能只转单放任险情" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "未经授权挪其他专项修堤：为抢进度直接调走有指定用途资金，不履行法定调整程序" }
      ]
    },
    {
      id: 'gov.E7.d', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终材料里，{subject}这组数不好看',
      body: '统计口径今年调过一次，按新口径这组数比去年低了一截。写材料的人问你怎么办：按新口径如实写，还是沿用能对上的旧口径。数字一上会就有人问。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按新口径如实说明变化：按新口径写，另附一段口径调整说明，把原因讲透" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按新口径报数并标不可比：简化历史重算，保留新旧定义和本期来源，接受不能直接排名同比" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交口径变化数据审核：附新旧统计规则及实际数据，审定后形成材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改两年数据掩盖下降：把两年都调成同一个口径，别让它降" }
      ]
    },
    {
      id: 'gov.M5.d', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'transport',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}这个盘子，交给谁做',
      body: '{dept}报了方案，总投资{amount}。另一家国企愿意接，条件是要连带把{place}一起开发。你手上没有第三份方案，开会前也没人给你算过两家的账。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' },
        amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "比较合法条件和风险后选择实施方案：让两家各报一份带条件的方案，比完再定，附风险评估" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留单一建设范围再依法采购：不接受连带开发附加条件，按现有项目范围和规则选择实施主体，放弃捆绑收益" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两家方案成本风险审核：补足条件、预算及采购依据，获合法审定后确定主体" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按先来关系定实施主体：谁先来定谁，别拖" }
      ]
    },
    {
      id: 'gov.M6.d', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '{place}的人围到政府门口了',
      body: '来了二十几个人，说的是{subject}的补偿没到位。分管的还在外地，公安在边上等着你表态。人群里有人放话，今天见不到人就不走。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "接待群众核清补偿责任和时限：出去见，当场听诉求，定下答复时间和责任人，把人请进会议室" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分管部门先接待并按阶段协调：由{dept}核实补偿依据，你听完整汇报后依法协调，承担接访反馈时间增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按信访程序受理并提请协调：登记补偿证据，明确承办及答复期限，不让公安代替办理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指使公安无依据清场压诉求：让公安先清场，回头再谈" }
      ]
    },
    {
      id: 'gov.P2.d', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一件要「依法强制」的事，上会前得问一句',
      body: '{dept}报来一个处置方案，写着依法强制推进。你问了一句有没有胜诉把握，没人答得上来。上会时间已经定了，通知也发了。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "审查强制权限和救济风险后上会：由法制核合法性，不请法院预判胜诉，完善合法替代及保障措施后提交集体研究" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改为自愿整改与合法协商优先：在法定职责内先尝试协商，确需强制时依法另审，接受见效较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回强制方案法律审核：补齐权力依据、事实和程序条件，未达法定条件不启动" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "绕过合法性审查强推事项：先拍板强推，出了问题再说" }
      ]
    },
    {
      id: 'gov.P3.d', affair: 'executive', phase: 3, roles: ['P'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的盘子，会上有两种声音',
      body: '一边主张把{amount}一次投进去，抢时间；一边主张分期，先看一期效果。两边都拿出数据，听着都有道理。今天必须拍。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分期投入并设合法绩效验收节点：分期投，一期定死考核指标，达标记继续" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议一次投入整体实施：依法核预算、风险及验收保障后经集体研究决定，承担较高资金占用换启动效率" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交投入两方案集体审定：完整列数据及分歧，按权限完成预算程序后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "反复拖议推卸紧迫取舍：先不定，让两家再吵一轮" }
      ]
    },
    {
      id: 'gov.P6.d', affair: 'executive', phase: 6, roles: ['P'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '考核报表出来了，{dept}排末位',
      body: '按这份报表{dept}排在最末。分管说数据有问题，是口径把新上的项目算进了基数。改数据要动上个月的报表，不改就要在会上点名。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实口径依法说明真实考核结果：发现真实统计错误按规则申请更正，单纯算法争议另提改进，不擅改原表或预定下一年算法" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留本期排名附口径说明：确认原表按现规则无误后接受本期结果，下一周期改进另报审，放弃本次重排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交统计差额与算法复核：由考核主管依法审查应否更正，未有结论前不私调排名" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改造报表掩盖末位结果：让他们把报表改一版，别在会上难看" }
      ]
    },

    /* ============================================================================
     * 2026-11-24 补写：省级 M/P 体系视角与制度设计模板（Task #287-289）
     * 用户口径「忠于设定」：同一件事各级都有，但看的东西不同——
     *   省级政府正职（M）看体系搭建、机制运转；
     *   省级委员会主席（P）看制度设计、把关定向；
     *   全国委员会主席（P）看制度顶层设计。
     * bandGate 限定层级，确保体系视角模板只出现在对应层级，不被基层抽到。
     * 注：变体字母避开 gen-gov.js 已占用的 gov.M3.e/f、gov.M5.e/f/g、
     *     gov.P3.e/f、gov.P6.e~k，从空闲字母起编。
     * ========================================================================== */

    /* ======================= 省级 M 政府正职·体系视角 ======================= */

    /* --- M3 决策拍板（省级正职：体系搭建的决策）--- */
    {
      id: 'gov.M3.g', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '民生诉求年年有，该建个体系了',
      body: '各类民生诉求源源不断：有热线工单，有来信来访，有网络留言，各去各的部门，各办各的，成效参差。你觉得该建一个统一的民生体系，但建体系要定职责、要配资源，各部门各有各的主张。',
      slots: { subject: { kind: 'word', words: ['民生诉求体系', '热线工单体系', '民生反馈机制', '诉求办理机制', '民生服务体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立统一入口督办反馈职责体系：统一入口、统一督办、统一反馈，先定职责分工，把民生体系立起来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分领域试点民生闭环再推广：先在几个领域试点，体系成型后再推开" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交民生体系职责资源集体审议：明确入口、主办和合法预算，获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发文开会虚称民生体系建成：建个名义上的体系，多开个会、多发个文就算" }
      ]
    },
    {
      id: 'gov.M3.h', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '改革试点要推开，制度得先立起来',
      body: '改革试点方案即将全省推开。试点好做，但试点之后如何转化为常态制度、如何界定权责边界、如何防止试点成了一次性动作，这些得在推开前先立好。',
      slots: { subject: { kind: 'word', words: ['改革试点制度', '审批改革体系', '营商环境机制', '政务服务体系', '监管改革机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确试点转化退出制度再依法推开：先设计转化机制，定好试点退出标准与转化后的制度安排，再推开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分区推广同步完善常态制度：只在合法授权和已有规则内扩面，其他地区待评估后纳入，接受统一速度减缓" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交试点扩面与转化方案审核：列明授权、退出和常态职责，审定后推广" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "越过必需制度授权直接推开：直接推开，制度以后再补" }
      ]
    },
    {
      id: 'gov.M3.i', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '乡村振兴是长期的事，不能靠一阵风',
      body: '乡村振兴工作干了一段时间，但多是运动式：检查来了一阵风，检查过了又散了。你觉得该建一个长效机制，但农村情况复杂，各村条件不一，统一模式不好设计。',
      slots: { subject: { kind: 'word', words: ['乡村振兴体系', '乡村治理机制', '产业帮扶体系', '驻村帮扶机制', '乡村建设体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立分类长期投入与考核机制：建长效机制，定常态投入与考核标准，一年接着一年干" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分村试点再分类推广：优先有条件村落实常态投入，其他村明确过渡安排，减少一刀切投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交乡村长效机制预算审议：核清村情和法定资金用途，获批准后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "迎检时动员虚报常态工作：先放一放，检查来了再抓" }
      ]
    },
    {
      id: 'gov.M3.j', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '项目监管不能靠人盯着人',
      body: '全省重点项目不少，监管一直靠人到现场去看，效率不高，也容易掺进人为因素。你觉得该建一个项目监管体系，但建体系要定标准、定流程、定责任，会动到一些人的奶酪。',
      slots: { subject: { kind: 'word', words: ['项目监管体系', '重点项目机制', '工程督办体系', '项目审批机制', '项目调度体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立全过程项目监管标准责任：建全过程监管体系，标准、流程、责任一并立起来，靠体系管项目" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试运行统一台账与关键节点监管：先建监管台账与流程，逐步向体系化过渡" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交项目监管制度集体审核：明确流程、职责和合法数据要求，获审定后发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "保人为特权拒建透明监管：继续由少数人说了算，隐去检查标准和责任" }
      ]
    },

    /* --- M5 要素与资金（省级正职：体系运转的投入）--- */
    {
      id: 'gov.M5.h', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '热线工单越积越多，该建体系了',
      body: '热线工单一年比一年多，现在办理靠各部门自觉，有的工单被转来转去，有的办了没回音，群众对热线的信任在磨损。你觉得该建一个热线体系，但建体系要经费、要人员、要定职责。',
      slots: { subject: { kind: 'word', words: ['热线体系建设', '工单督办体系', '热线办理机制', '诉求反馈体系', '热线运行机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实热线闭环人员经费与问责：建闭环热线体系，定工单督办、反馈、问责，经费人员一并落实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "设置督办反馈试行重点工单闭环：先建督办与反馈机制，体系逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交热线资源和职责预算申请：列明积压、人员及经费，由有权部门审定后推进" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "另开号码冒充闭环体系建成：建个名义体系，多开一条热线就算" }
      ]
    },
    {
      id: 'gov.M5.i', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'supply',
      source: 'own', urgency: 2, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '应急处置不能每次都靠临时动员',
      body: '上一轮应急处置，靠临时动员顶上去，物资、人员、指挥都打了折扣。你觉得该建一个常态应急体系，但建体系要经费投物资储备、要人员训练、要定指挥机制。',
      slots: { subject: { kind: 'word', words: ['应急体系', '应急处置机制', '应急储备体系', '应急指挥机制', '应急救援体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法建立储备备勤指挥体系：建常态应急体系，定物资储备、人员备勤、指挥流程，经费落实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "储备物资备勤再完善调度：按批准资金先补关键短板，复杂指挥协作分期试训，接受暂不覆盖全部场景" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交应急体系资源与训练计划：按预算和职责权限获审定后实施，现预案照规维护" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝常态保障任由出事临时凑人：不建体系，出事再说" }
      ]
    },
    {
      id: 'gov.M5.j', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'tech',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '数字政府不能只是多一个系统',
      body: '各种系统建了不少，但彼此不打通，数据散在各部门，想摸清全貌得一个个部门去问。你觉得该建一个统一的数字政府体系，但建体系要打破部门壁垒，数据标准不好定。',
      slots: { subject: { kind: 'word', words: ['数字政府体系', '数据共享机制', '政务服务系统', '数字治理体系', '数据协同机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一合法数据标准和共享流程：建统一数字体系，定数据标准与共享机制，打破壁垒" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留现系统建设共享接口：按安全与数据权限连接必要信息，减少整体重建投入，接受界面不统一" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交数据共享范围与架构会审：核明权限、标准和预算，获审定后对接" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "维护部门数据壁垒拒绝必要协作：不建统一体系，各干各的" }
      ]
    },
    {
      id: 'gov.M5.k', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '民生体系要运转，钱得跟上',
      body: '民生体系建起来了，但运转经费没着落，体系有而不行，工单依旧积压。得把经费安排下去，但财政紧张，钱得花在最需要的地方。',
      slots: { subject: { kind: 'word', words: ['民生体系运转', '热线运行经费', '诉求办理经费', '民生服务运转', '体系运维经费'] }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按运行优先级依法安排民生预算：按体系运转需要安排经费，定投入优先级，确保体系转起来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期投入保关键办理节点：分步安排经费，先保最关键的运转需求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交体系运转经费缺口审核：列明刚需与可调整项目，预算获批准后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建体系后拒配资源推卸积压：不安排经费，体系搁着" }
      ]
    },

    /* --- M6 监督问责（省级正职：体系运转的监督）--- */
    {
      id: 'gov.M6.e', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '工单督办得制度化',
      body: '工单督办一直靠催、靠压，紧的时候部门动得快，松的时候就滑过去。你觉得该把督办制度化，但制度化要定督办标准、督办流程、督办责任，有的部门会觉得不自在。',
      slots: { subject: { kind: 'word', words: ['工单督办机制', '督办制度', '工单办理督办', '诉求督办体系', '督办运转机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立标准流程责任督办制度：督办制度化，定标准、流程、责任，靠制度督办" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试行台账加定期通报督办：先建督办台账与定期通报，逐步制度化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交督办职责和规则会审：明确法定承办、超期反馈与监督流程，获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭个人催压替制度偏袒部门：不制度化，照旧催" }
      ]
    },
    {
      id: 'gov.M6.f', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '数据有了，却没用来研判',
      body: '各种数据天天报，但多是报了就算，少有人分析，更少有人用来研判。出了问题，还是靠报表和检查才发现。你觉得该建一个数据分析研判机制，但数据散在各部门，口径不一。',
      slots: { subject: { kind: 'word', words: ['数据分析研判', '数据研判机制', '数据监测体系', '数据研判分析', '数据预警机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一合法数据口径建立分析研判：建数据分析研判机制，汇总数据、定研判标准，用数据辅助决策与监督" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建立必要数据汇总分析：聚焦现有关键指标，跨部门复杂研判分期建设，减少新系统投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交数据使用和研判规则审核：核明共享权限、质量与职责，审定后运行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收报表虚称已开展数据研判：不建机制，数据照报" }
      ]
    },
    {
      id: 'gov.M6.g', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '监督不能靠一阵风',
      body: '监督工作一直靠一阵风：领导关注时严，领导不关注时松。你觉得该建一个机制化监督体系，但制度化要定监督主体、监督对象、监督流程，需要长期运转。',
      slots: { subject: { kind: 'word', words: ['机制化监督', '监督机制', '常态监督体系', '监督运转机制', '监督闭环机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确监督主体对象流程常态运行：建机制化监督体系，定主体、对象、流程，靠机制运转" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试点高风险领域制度监督：先建监督机制框架，在运转中完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监督体系职责边界审议：按法定权限确定对象与流程，获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按领导关注选择性监督护关系：不建机制，靠一阵风" }
      ]
    },
    {
      id: 'gov.M6.h', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '政策落地得有制度来督',
      body: '各项政策出了不少，落地却参差：有的快、有的慢、有的名义上落地。你觉得该建一个政策落地监督体系，但制度化要定落地标准、监督流程、问责安排。',
      slots: { subject: { kind: 'word', words: ['政策落地监督', '政策落实机制', '政策督办体系', '落地监督机制', '政策执行监督'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立政策落地标准监督和责任闭环：建政策落地监督体系，定标准、流程、问责，确保落地" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核关键政策台账再扩制度覆盖：先建落地台账与监督机制，逐步制度化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交政策落地评价与督办规则：明确适用标准及部门职责，获审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任部门虚称政策落地不核实：不建体系，各落地各的" }
      ]
    },

    /* ======================= 省级 P 委员会主席·制度设计 ======================= */

    /* --- P2 前置把关（省级主席：制度方向把关）--- */
    {
      id: 'gov.P2.e', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '制度设计方案上来前，先过你这一关',
      body: '这次制度设计方案已经拟好，上会前先到你这儿把关。方案涉及制度的方向：建什么、怎么建、职责怎么定。方向对了，后面顺；方向偏了，整个都得返工。',
      slots: { subject: { kind: 'word', words: ['制度设计方案', '体系建设方案', '机制设计方案', '制度框架方案', '体系设计方案'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清制度目标权限完善职责边界：把关方向，定制度目标与职责边界，确保方向正" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议分领域试行制度：保留必要共通规则，允许合法范围内分类实施，减少统一制度启动成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交制度方案合法性集体审核：附权限和职责依据，未成熟条款补证后再议" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "免审职责冲突直接放行制度：不审，直接上会" }
      ]
    },
    {
      id: 'gov.P2.f', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '改革试点框架上来前，方向得先把关',
      body: '这次改革试点框架已经拟好，上会前先到你这儿把关。框架涉及改革的方向：怎么试、权责边界怎么定、如何防止试点成了一次性动作。',
      slots: { subject: { kind: 'word', words: ['改革试点框架', '改革方案', '试点制度框架', '改革设计框架', '试点方案'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "把关合法试点目标边界与退出路径：把关方向，定试点目标与边界，确保方向正" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择小范围试点再评估扩面：在授权内保留基层调整空间，暂不全面统一，接受成果形成较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交改革框架授权与风险审核：补足合法依据和评估条件后集体审议" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过授权核验直接放行改革框架：不审，直接上会" }
      ]
    },
    {
      id: 'gov.P2.g', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '热线体系制度框架上来前，方向得先把关',
      body: '这次热线体系制度框架已经拟好，上会前先到你这儿把关。框架涉及热线体系的方向：职责怎么定、督办流程怎么定、闭环怎么保证。',
      slots: { subject: { kind: 'word', words: ['热线体系框架', '热线制度设计', '热线体系方案', '热线机制框架', '热线制度框架'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确热线闭环目标和合法部门职责：把关方向，定体系目标与职责，确保方向正" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议先试点督办反馈：集中处理高频工单，其他环节分阶段完善，减少一次性人员投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交热线制度框架会审：核实主办、转办和反馈权限，完善后再上会" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过职责核验放行热线框架：不审，直接上会" }
      ]
    },

    /* --- P3 议事定案（省级主席：制度设计议定）--- */
    {
      id: 'gov.P3.g', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '民生体系制度设计，委员会得议一议',
      body: '民生体系制度设计已经拟好，该委员会议定。制度设计涉及职责划分、资源配置、体系成效，委员们各有看法，有的强调投入，有的强调职责，有的强调落地。',
      slots: { subject: { kind: 'word', words: ['民生体系制度', '民生制度设计', '民生服务体系', '诉求办理制度', '民生机制设计'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "集体比较资源职责形成可行制度：深入议定，平衡各方意见，形成可落地的制度设计" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择试点领域先行验证：统一基本入口和反馈，复杂资源配置分期安排，接受暂不全覆盖" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交民生制度方案集体审议：完整记录各方意见，补齐预算和权限审核再决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过集体议事直接通过民生制度：不议，直接通过" }
      ]
    },
    {
      id: 'gov.P3.h', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '监督机制制度设计，委员会得议一议',
      body: '监督机制制度设计已经拟好，该委员会议定。制度设计涉及监督主体、监督对象、监督流程，委员们各有看法，有的强调从严，有的强调可行，有的强调长期运转。',
      slots: { subject: { kind: 'word', words: ['监督机制制度', '监督制度设计', '监督体系设计', '督办制度设计', '监督机制设计'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "集体比较资源职责形成可行制度：深入议定，平衡各方意见，形成可落地的制度设计" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择试点领域先行验证：统一基本入口和反馈，复杂资源配置分期安排，接受暂不全覆盖" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交民生制度方案集体审议：完整记录各方意见，补齐预算和权限审核再决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过集体议事直接通过民生制度：不议，直接通过" }
      ]
    },

    /* --- P6 监督（省级主席：制度落实监督）--- */
    {
      id: 'gov.P6.l', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '制度设计发了文，落实得督',
      body: '制度设计已经发文，但落实参差：有的部门认真落地，有的部门流于形式。你觉得委员会得督制度落实，但督导要定督导标准、督导流程。',
      slots: { subject: { kind: 'word', words: ['制度落实', '制度执行监督', '制度落地', '制度督导', '制度实施监督'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立落实督导标准流程并纠正空转：督导制度落实，定标准、流程，确保制度落地" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采取重点抽查与书面反馈结合：重点查问题部门，其他部门先核证据，减少全面督导成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交制度落实督查计划审议：明确对象、职责和合法检查安排，获审定后督办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任部门形式落实拒绝监督：不督，随它去" }
      ]
    },
    {
      id: 'gov.P6.m', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '制度成效得评一评，委员会得督',
      body: '体系运转了一段时间，成效却不清楚：有的体系真见效，有的名义上运转，有的还藏着问题。你觉得委员会得督制度成效评估，但评估要定评估标准、评估流程。',
      slots: { subject: { kind: 'word', words: ['制度成效评估', '体系成效评价', '制度效果评估', '成效评价机制', '制度评估'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立真实成效评估促制度改进：督导成效评估，定标准、流程，以成效促改进" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "抽评重点体系再扩评估范围：先看积压和投诉突出的领域，其他体系按阶段评估，减少当期全面评估成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交体系评估标准集体审议：明确数据依据、流程和整改衔接，获审定后开展" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒评空转体系掩盖既有问题：不评，体系照转" }
      ]
    },

    /* ======================= 全国 P 委员会主席·制度顶层设计 ======================= */

    /* --- P2 前置把关（全国主席：顶层设计方向把关）--- */
    {
      id: 'gov.P2.h', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '顶层设计方案上来前，方向得先把关',
      body: '这次全国层面制度顶层设计方案已经拟好，上会前先到你这儿把关。顶层设计决定制度的总体方向：建什么、怎么建、各层级职责怎么定。方向对了，全国照着走；方向偏了，代价很大。',
      slots: { subject: { kind: 'word', words: ['顶层设计方案', '顶层制度设计', '总体制度方案', '顶层体系设计', '制度顶层设计'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核明全国制度目标与各级权限：把关方向，定顶层设计目标与职责，确保方向正" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留统一底线实行地区分类：全国共通职责先明确，合法差异允许试点，接受全国整齐度降低" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交顶层设计合法性及职责审议：补齐层级权限、成本和风险论证后集体研究" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过前置论证放行全国制度：不审，直接上会" }
      ]
    },
    {
      id: 'gov.P2.i', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '全国改革框架上来前，方向得先把关',
      body: '这次全国层面改革框架已经拟好，上会前先到你这儿把关。框架涉及改革的总体方向：怎么推进、权责边界怎么定、如何统筹顶层设计与基层灵活。',
      slots: { subject: { kind: 'word', words: ['全国改革框架', '顶层改革方案', '改革顶层设计', '改革总体框架', '顶层改革设计'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确全国改革目标授权与基层边界：把关方向，定改革目标与边界，确保方向正" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用分类试点渐进改革：统一法定底线，允许授权内调整，成熟地区先行其他分期，接受全国速度不一" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交全国改革框架集体审核：列明权责、转化和评估规则，获合法审定后推进" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "忽略权限边界放行改革：不审，直接上会" }
      ]
    },

    /* --- P3 议事定案（全国主席：顶层制度议定）--- */
    {
      id: 'gov.P3.i', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '全国体系制度设计，委员会得议一议',
      body: '全国层面体系制度设计已经拟好，该委员会议定。制度设计涉及中央与地方职责划分、资源配置、体系成效，委员们各有看法，有的强调顶层设计，有的强调基层灵活，有的强调落地。',
      slots: { subject: { kind: 'word', words: ['全国体系制度', '顶层制度设计', '全国制度设计', '顶层体系制度', '全国制度框架'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "集体比较资源职责形成可行制度：深入议定，平衡各方意见，形成可落地的制度设计" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择试点领域先行验证：统一基本入口和反馈，复杂资源配置分期安排，接受暂不全覆盖" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交民生制度方案集体审议：完整记录各方意见，补齐预算和权限审核再决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过集体议事直接通过民生制度：不议，直接通过" }
      ]
    },
    {
      id: 'gov.P3.j', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '全国监督体系制度设计，委员会得议一议',
      body: '全国层面监督体系制度设计已经拟好，该委员会议定。制度设计涉及全国层面监督主体、监督对象、监督流程，委员们各有看法，有的强调从严，有的强调可行，有的强调长期运转。',
      slots: { subject: { kind: 'word', words: ['全国监督体系', '顶层监督制度', '监督体系设计', '全国监督制度', '顶层监督设计'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "集体比较资源职责形成可行制度：深入议定，平衡各方意见，形成可落地的制度设计" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择试点领域先行验证：统一基本入口和反馈，复杂资源配置分期安排，接受暂不全覆盖" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交民生制度方案集体审议：完整记录各方意见，补齐预算和权限审核再决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过集体议事直接通过民生制度：不议，直接通过" }
      ]
    },

    /* --- P6 监督（全国主席：顶层制度落实监督）--- */
    {
      id: 'gov.P6.n', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '顶层设计发了文，各地落实得督',
      body: '顶层设计已经发文，但各地落实参差：有的地区认真落地，有的地区流于形式。你觉得委员会得督各地制度落实，但督导要定督导标准、督导流程。',
      slots: { subject: { kind: 'word', words: ['各地落实', '制度落实监督', '顶层落实', '落实督导', '制度实施监督'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立地区落实督导标准与反馈：督导各地落实，定标准、流程，确保制度落地" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点督高风险地区并分期扩面：其他地区先报可核材料，抽查发现问题再加密，减少重复全面检查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交地区督查计划集体审议：明确检查权限、标准和频次，获审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任各地虚报落实不督查：不督，随它去" }
      ]
    },

    /* ============================================================================
     * 2026-11-25 补写：县级 / 市级主官体系视角模板（Task #298①）
     * 用户「忠于设定」分层口径：同一件事各级都有，但看的东西不同——
     *   县级政府正职（M）看县乡联动、具体办理率与处理率（12315 热线县乡看接线率）；
     *   县级委员会书记（P）看基层治理体系、干部梯队与县域全局；
     *   市级政府正职（M）看市区统筹、反馈通畅与跨区协同（市级看反馈通畅）；
     *   市级委员会书记（P）看党建引领、干部规划与区域协同制度。
     * 与省级（体系建设）/全国（制度顶层设计）拉开层次：县市两层更贴办理与统筹。
     * bandGate 限定层级，id 避开主文件+扩展+gen-gov 三方占用。
     * ========================================================================== */

    /* ======================= 县级 M 政府正职·县乡联动 ======================= */
    {
      id: 'gov.M3.l', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '热线工单转下去就没人管，县里得有个说法',
      body: '县里的热线工单转给乡镇和部门后，有的办了没回音，有的被转来转去。群众盯的是接线率和处理率——号码打得通、事有人办、办完有回话。你要把这套闭环在全县立起来。',
      slots: { subject: { kind: 'word', words: ['热线办理闭环', '工单转办机制', '诉求回访制度', '县乡联动办理', '接诉即办机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确县乡工单时限回访和提级督办：定县乡两级办理时限与回访规则，接线率、处理率按月通报，久拖工单提级督办" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试行回访通报再完善全部时限：先把回访和通报建起来，办理时限分步明确" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交县乡热线闭环规则审议：附积压清单和职责分歧，按权限审定后运行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建空台账掩盖工单循环转办：建个台账应付检查，工单照旧转来转去" }
      ]
    },
    {
      id: 'gov.M3.m', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '涉农资金撒在十几个口子，凑不成一件事',
      body: '涉农资金分布在农业、水利、交通、扶贫等多个口子，各管一摊、各记一本账。村里的路和渠要一起修，钱却凑不到一处。你要定一个县里统筹的办法，让资金跟着项目走。',
      slots: { subject: { kind: 'word', words: ['涉农资金统筹', '资金跟着项目走', '县级资金整合', '涉农项目整合机制', '支农资金协同'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法统筹涉农项目资金并试点联合验收：核明各专项可整合范围，合法归集资金，统一台账和项目监督，不擅自跨用途调拨" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留各专项账目协同施工：共享台账与施工时序，分别按专项规则出资验收，接受手续较多但减少调资金需求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金整合权限和项目方案审查：附道路渠系需求和用途限制，获批准后统筹" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住涉农资金按私交随意拨给项目：资金先放着，谁要谁再单独申请" }
      ]
    },
    {
      id: 'gov.M5.n', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '群众办事还是要跑好几趟，县里该理一理',
      body: '群众办一件事，还是要村、乡、县跑好几趟，材料重复交、证明来回开。你想把县乡村三级的办事环节理顺，但每个环节都牵着部门和乡镇的事权。',
      slots: { subject: { kind: 'word', words: ['县乡村三级代办', '办事环节精简', '一次性告知', '就近办机制', '办事流程再造'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法梳理三级职责与代办流程：梳理高频事项，定县乡村三级职责与代办清单，一窗受理、内部流转" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试点精简几项高频办事流程：先挑几件高频事做流程精简，跑通再扩" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交县乡村事项授权与代办审核：核明法定职责及可委托范围，获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂代办牌不改重复跑腿流程：挂个代办牌子，流程照旧" }
      ]
    },

    /* ======================= 县级 P 委员会书记·基层治理制度 ======================= */
    {
      id: 'gov.P2.j', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '基层治理靠突击，得定个常态的规矩',
      body: '县里的基层治理多是运动式：检查来了抓一阵，过后又散。村里的事、网格的事、矛盾调解的事，各干各的。你觉得委员会得定一套常态治理的制度框架。',
      slots: { subject: { kind: 'word', words: ['基层治理体系', '网格化治理机制', '县乡村治理框架', '常态治理制度', '矛盾化解机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确基层治理职责赋能与评价框架：定县级治理框架：明责、赋能、考核一体，先试点再推广" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试行职责清单议事规则再完善资源：先定职责清单与议事规则，制度逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交基层治理制度集体审议：附村网格调解职责和资源需求，按权限审定后落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "继续迎检突击虚报常态治理：照旧突击抓，检查来了再说" }
      ]
    },
    {
      id: 'gov.P2.k', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '乡镇班子配不齐，后备干部得成体系',
      body: '几个乡镇的班子岗位空缺，临时抽调顶上，懂农村工作的干部越来越少。选人用人不能临时抱佛脚，后备干部的选、育、用得有个长远安排。',
      slots: { subject: { kind: 'word', words: ['后备干部梯队', '乡镇干部培养', '干部选育用机制', '基层干部储备', '年轻干部锻炼'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立合法后备培养与任用梯队：核清乡镇岗位条件、后备人选和锻炼安排，正式补缺仍履行干部任用程序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建立后备名单分批安排锻炼：先摸清缺口、建立后备名单，培养逐步跟上" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交乡镇缺岗与后备规划组织审查：按干部管理权限核人选、编制与培养需求，审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按方便关系临时派人长期不育梯队：谁方便派谁，梯队以后再说" }
      ]
    },
    {
      id: 'gov.P3.l', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '县域发展路径会上争起来，方向得先定',
      body: '县里的发展思路分成两派：一派要上工业项目，一派要保生态农业。两个方案都能说出道理，部门各站一边。作为书记，你要先把方向定下来，再让政府去出方案。',
      slots: { subject: { kind: 'word', words: ['县域发展定位', '产业方向', '发展与保护取舍', '县域功能定位', '主导产业选择'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按资源底线集体确定分类发展方向：定功能区与发展底线：宜工则工、宜农则农，把方向写清再让政府细化方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择生态农业优先发展：在合法规划和资源条件内少上工业、集中农业提质，接受短期工业产出较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两条发展路径集体论证：由政府提供合法规划、成本和风险比较，研究后依法细化" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按个人偏好绕会定发展路径：按你个人倾向拍一个，不必再议" }
      ]
    },

    /* ======================= 市级 M 政府正职·市区统筹 ======================= */
    {
      id: 'gov.M3.o', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '市区两级权责说不清，一件事两头推',
      body: '市里和区里的权责边界模糊：有的事两个都要管，有的事两个都不管。群众和企业办事，被在市区之间推来推去。你要把两级的事权和责任划清楚。',
      slots: { subject: { kind: 'word', words: ['市区事权划分', '两级权责清单', '市区分工机制', '权责边界厘清', '属地责任清单'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法厘清市区权责与配套预算：按法定权限明确责任主体，不能自行转移上级确定事权，资金调整另履行预算程序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "解决高频争议事项再扩清单：在合法权限内明确主办和协作，其他清单分期完善，减少全面一次调整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交市区事权争议上级或集体审查：附法律依据、群众堵点及财力安排，按权限确定边界" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "维持职责模糊让群众两头跑：维持现状，谁碰到谁办" }
      ]
    },
    {
      id: 'gov.M3.p', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '城市更新零敲碎打，得有个整体机制',
      body: '各区都在做城市更新，但各干各的：路修到区界就断了，管网改造各定各的标准。你想把全市的更新统筹起来，但涉及各区的利益和既有的项目安排。',
      slots: { subject: { kind: 'word', words: ['城市更新统筹', '更新项目协同机制', '市区更新衔接', '整体更新规划', '基础设施一体推进'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一更新标准项目接口和实施时序：定全市更新一张图，标准统一、项目衔接、时序协同，区里按框架实施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一跨区标准接口再统筹项目：先统一标准与接口，项目统筹分步推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交全市更新规划与预算会审：核明各区利益、现有合同及法定权限，获批准后衔接" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任各区重复建设断头管网：不统筹，各区自己报项目" }
      ]
    },
    {
      id: 'gov.M5.q', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '各区热线各接各的，全市反馈对不上',
      body: '市民诉求分散在各区各局的热线里，同一类问题各区口径不一、办结标准不同。市里想摸清全市的办理情况，报上来的数对不上。反馈是否通畅，成了市里要抓的事。',
      slots: { subject: { kind: 'word', words: ['全市热线统筹', '诉求反馈机制', '跨区工单协同', '统一办理口径', '市民诉求闭环'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一热线受理办结和反馈口径：建全市统一受理与反馈口径，工单跨区流转、办理结果统一回告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一分类标准保留各区平台：通过合法数据接口汇总必要信息，减少整个平台重建，接受界面差异" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交跨区工单规则及数据权限审核：明确主办、流转和公开范围，审定后运行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "汇总失真数字掩盖办结口径冲突：汇总一下数字就行，口径不强求" }
      ]
    },

    /* ======================= 市级 P 委员会书记·党建引领与区域协同 ======================= */
    {
      id: 'gov.P2.m', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '党建引领基层治理，制度怎么落到区里',
      body: '市里提出党建引领基层治理，但各区理解不一：有的停留在挂牌子，有的真把组织和资源沉下去了。你要定一个可落地的制度框架，让引领不流于形式。',
      slots: { subject: { kind: 'word', words: ['党建引领治理机制', '基层组织体系建设', '治理资源下沉', '党建引领制度', '市区联动治理'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确组织职责资源下沉和实际成效标准：定引领机制与考核标准：组织覆盖、资源下沉、事项认领一体推进" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选试点区先落事项认领：在法定职责内共用现有资源，其他区按评估结果扩面，接受暂不统一" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交基层引领机制集体审议：明确组织与行政边界，预算依法报批后落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂牌补材料冒充资源下沉：挂牌子、补材料，算落实了" }
      ]
    },
    {
      id: 'gov.P2.n', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '全市干部一盘棋，得有个长远规划',
      body: '市直和区县的干部流动不畅：市直不愿下、区县上不来，专业干部和综合干部各成一块。干部资源要统筹，选育用的规划得先立起来。',
      slots: { subject: { kind: 'word', words: ['干部统筹规划', '干部交流机制', '市县干部流动', '干部梯队建设', '选育用体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立合法干部交流培养使用规划：定全市干部规划：常态交流、梯队培养、专业与综合干部统筹使用" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建立交流机制和后备名单：先建交流机制和后备名单，规划逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交干部资源与编制规划组织审核：按任用和交流权限审查岗位、人选及程序，获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任各管各的靠关系调干部：各管各的，规划以后再说" }
      ]
    },
    {
      id: 'gov.P3.o', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '相邻市县各画各的圈，区域协同没人牵头',
      body: '周边的市县在产业、交通、环保上各有规划，接壤地带的项目对不上、标准不统一。单个地方都解决不了，需要市里牵头把协同的机制搭起来。',
      slots: { subject: { kind: 'word', words: ['区域协同机制', '跨区域议事', '毗邻地区协作', '都市圈协同', '流域治理协同'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法牵头跨区域议事与项目衔接：牵头建跨区域议事与协同机制，先易后难推产业、交通、环保对接" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "从交通接口会商逐步扩协同领域：先解决可明确的接壤问题，产业环保各循合法权限另谈，减少一次协调范围" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交跨区域协作议题会商：明确本地与毗邻地区权限，形成合法合作安排再报集体研究" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝协调让接壤规划继续冲突：各画各的圈，协同以后再说" }
      ]
    },
    {
      id: 'gov.M6.public_service', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5,
      cluster: 'office_affairs', scope: 'internal', source: 'people', urgency: 1, priority: 1, decay: 1,
      lvMin: 8, lvMax: 11, bandGate: ['province', 'national'], flags: {},
      title: '在线服务改版后，申领人找不到补件入口',
      body: '多地反馈{subject}系统改版后，补件入口被藏进新的页面，客服还在照旧模板答复。申领人反复上传又反复被退回，留言中已有截图。承办单位说先撑过上线考核，下一版再改。整改和责任如何处置，所属单位等你的监督意见。',
      slots: { subject: { kind: 'word', words: ['资格核验', '补助申领', '异地证明', '服务预约'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: '责成承办单位核对退件原因，恢复清晰的补件入口和人工通道，先处理已受影响申请，再如实反馈整改结果' },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: '先在首页增加人工登记入口，复杂功能分批修复；承担额外人工核验，保证申请人不必重复提交' },
        { tier: 'pass', mods: {}, decide: 'procedural', text: '将截图和退件记录转承办单位核验，要求明确临时办理渠道，并报送修改计划' },
        { tier: 'poor', mods: { consequence: { kind: 'publicity', loss: 0, deaths: 0, injuries: 0,
          description: '按你的要求清理投诉留言并维持旧答复，申请人截图传播，引发对服务整改造假的质疑' } },
          decide: 'improper', text: '先让客服清理重复留言，继续按现有模板答复；考核材料照原上线计划报送，入口改动放到下一版' }
      ]
    },
    {
      id: 'gov.M6.relief_accounts', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5,
      cluster: 'office_affairs', scope: 'internal', source: 'people', urgency: 1, priority: 1, decay: 1,
      lvMin: 8, lvMax: 11, bandGate: ['province', 'national'], flags: {},
      title: '救助拨款台账对不上，受助人还在等到账',
      body: '{subject}拨款汇总里有一批重复收款账户，承办单位说是合并台账时的格式问题，申请人又在催到账。复核组建议核清差异后拨付无争议部分，项目负责人担心影响全批次的进度考核。款项核查与责任如何处置，所属单位等你的监督意见。',
      slots: { subject: { kind: 'word', words: ['灾后临时救助', '困难群众救助', '临时生活补贴', '应急安置补助'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: '要求核对原始申请与收款账户，先依法拨付无争议部分，重复记录暂停并逐笔告知申请人' },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: '安排专人复核差异账户，其余批次先走合法拨付流程，接受分批到账并公开解释时间差' },
        { tier: 'pass', mods: {}, decide: 'procedural', text: '将账户差异和群众诉求提交财务复核，要求给出合法拨付范围与核查时限' },
        { tier: 'poor', mods: { consequence: { kind: 'accident', loss: 420000, deaths: 0, injuries: 0,
          description: '未核重复账户便要求全批拨付，款项错付且部分无法追回，新增公共资金损失' } },
          decide: 'improper', text: '先按合并后的台账全批拨付，账户差异等月底对账时处理，不能让这次进度考核掉下来' }
      ]
    }

  ], 'gov');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
