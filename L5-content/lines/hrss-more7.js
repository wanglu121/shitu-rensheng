/* ============================================================================
 * L5-content/lines/hrss-more7.js —— 人社线补写 12 张（基准批 4:1:1:2，20→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'hrss'。
 * 本批构成：own 6 / bureau 1 / cross 2 / people 3。
 * 本线味道：饭碗是天大的事，工钱是命根子的事——仲裁庭的钟，走慢一天都烫手。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：工伤认定台账）--- */
    {
      id: 'hrss.C1.e', affair: 'clerical', line: 'hrss', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '工伤认定台账，{amount}件卡在「下班顺路买菜算不算」',
      body: '工伤认定台账：{amount}件疑似工伤卡在上下班途中要件认定——顺路接送孩子、绕道买药、给同事捎饭。同类情形不同结论，台账{days}内要出统一口径建议。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按法定要件逐案统一认定：逐案核查合理路线和出行事由，形成案例口径，同类情形同尺度；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟将疑难件提交集体会商：明确案件依法办理期限，先统一争议尺度再形成认定意见；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请上级解释争议口径：附案件事实和两种意见，依法办理待审程序并告知申请人；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "排除所有绕行申请：把拿不准一律当不符合，免去核查和说理" }
      ]
    },

    /* --- C5 要素与资金配置（own：技能培训补贴台账）--- */
    {
      id: 'hrss.C5.e', affair: 'clerical', line: 'hrss', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '培训补贴台账，{amount}人「结业即失业」没就业记录',
      body: '技能培训补贴台账：{amount}人拿了证，可就业跟踪全是空白——机构只管拿补贴不管就业率。下季度补贴{days}内要核拨，按人头还是按就业率拨，意见要你出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按协议依法调整就业结果拨付机制：本期按有效协议核拨，下期结业与就业分段支付并明确跟踪义务；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留人头拨付并加履约考核：本期依协议支付，下期以就业率决定续约资格而不改变单期计价；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请会审补贴分配规则：提交两种方案及预算影响，审定前按现行协议执行；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造就业跟踪记录：将无去向人员一律填作灵活就业，掩盖机构未履约" }
      ]
    },

    /* --- D4 审批执行（own：事业单位招聘方案）--- */
    {
      id: 'hrss.D4.c', affair: 'executive', line: 'hrss', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '事业单位招聘方案，{dept}把条件写成「量身定做」',
      body: '{dept}报来的招聘岗位条件：专业冷僻、年龄卡线、还要求「有相关单位工作经历」——圈内人都看得出是给特定人选铺路。方案{days}内要批，放行还是打回，要你定。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回定向条件重新论证：打回重报：岗位条件按履职必需逐项论证，公开公告接受社会监督，疑似量身条款书面说明理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "删减定向条款保留必要经验要求：以岗位职责论证经历条件，扩大专业范围后依法核准" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交招聘条件专项会审：暂缓核准，要求用人单位说明每项限制的必要性" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放行定向招聘条件：明知为特定人设门槛仍予批准" }
      ]
    },

    /* --- D5 处置（own：欠薪联合约谈）--- */
    {
      id: 'hrss.D5.f', affair: 'supervisory', line: 'hrss', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '欠薪{amount}的企业答应「下周解决」，已经答应{cnt}次',
      body: '欠薪{amount}的建材企业第{cnt}次约谈，每次都签「下周解决」的承诺书——签了{cnt}份。工人代表手里攥着全部承诺书复印件。还要不要信第{cnt}次？处置升级方案要你定。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法升级欠薪处置：核实违约事实，符合条件的列入失信名单，执行线索移送法院，涉嫌犯罪移送公安" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "给予有担保的最后履约期：要求提交可执行还款安排及担保，逾期依法启动失信和移送程序" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请联合处置专班定案：附历次承诺和资产线索，依法继续案件办理并向工人说明进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "继续采信空头承诺：明知屡次失约仍让工人等待，不采取应有追偿措施" }
      ]
    },

    /* --- D6 处置问责（own：仲裁超期问责）--- */
    {
      id: 'hrss.D6.b', affair: 'service', line: 'hrss', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '仲裁案件超期{amount}件，「年底结案冲刺」成了潜规则',
      body: '仲裁案件超期{amount}件，内部口径是「年底统一突击结案」——程序合规的帽子扣在拖延的头上。当事人{person}已经写了第二封投诉信。纠偏方案与责任认定{days}内要出。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "取消年底集中结案惯例：超期案件依法限时办结并说明原因，将办案质效纳入考核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "增援积压案件而暂缓改考核：调配人员分流办结，先解决积压再修订考核细则" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审议审限整改方案：列明超期件、原因及责任，依法处理延期和投诉答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "免除拖延办案责任：笼统归咎人手不足，拒绝逐案核实人为拖延" }
      ]
    },

    /* --- M6 处置问责（own：社保基金违规追责）--- */
    {
      id: 'hrss.M6.f', affair: 'supervisory', line: 'hrss', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '社保基金{amount}被违规出借，经办说「领导打过招呼」',
      body: '社保基金{amount}被借给一家企业周转两年，账上挂着「往来款」。经办翻出当时的工作签批单——签字的是已调走的领导。追缴、追责、堵漏，三件事{days}内要给上级交代。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追缴并追究违规出借责任：本金利息依法追回，签批链条不因调任免查，基金拨付实行双人复核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中追缴再分线处理责任：集中资源追回基金，责任线索移交纪检依法调查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报基金损失和签批材料：提请上级审定追缴追责方案，保全资金证据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "冲销违规出借账目：以领导已调走为由掩盖借款，不追缴不报告" }
      ]
    },

    /* --- E2 方案与部署（bureau：省厅就业数据报送）--- */
    {
      id: 'hrss.E2.b', affair: 'executive', line: 'hrss', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅就业数据月报，{amount}家企业的用工数据「回不来」',
      body: '省厅就业月报{days}内报，{amount}家样本企业的用工数据催了三轮回不来——有的嫌烦、有的确实没人管报表。报估算数还是硬催，要你定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "替换失效样本并交叉核验：按统计规程调整样本，以社保数据校核，估算缺口和方法如实披露" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "报送已回收样本后滚动补报：注明回收率和缺口，保持本期时效但暂不作全量估计" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请延期或统计口径指导：列明未回企业及催报记录，请省厅确定缺数处理办法" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造本期就业数：照上月数据微调后冒充本月企业回报" }
      ]
    },

    /* --- M3 跨部门协调（cross：农民工欠薪联合清欠）--- */
    {
      id: 'hrss.M3.f', affair: 'executive', line: 'hrss', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '年底清欠专班，{dept}的工程款和{amount}工钱「一环扣一环」',
      body: '年底清欠专班：政府项目层层转包，{dept}工程款没结清，{amount}的工钱就发不动。住建说按合同追，财政说按进度拨，施工方说先给钱再干活。专班方案你牵头，{days}内要破题。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分离工资支付与工程款争议：按「工资与工程款分离」破题：先行启用农民工工资专用账户与保证金兜底发放，工程款纠纷另行结算，欠薪线索逐项目销号" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "启用保证金先保障工资：依法核定垫付范围，剩余工资列追偿清单，工程款另行协商" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请专班会审各方清欠责任：函请三方提交合同和支付材料，明确法定办理期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "召开专班会掩盖不处置：拖到年底等企业自行解决，不落实工资支付责任" }
      ]
    },

    /* --- M5 要素与资金配置（cross：灵活就业参保衔接）--- */
    {
      id: 'hrss.M5.c', affair: 'executive', line: 'hrss', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '灵活就业参保衔接方案，{dept}说「系统对不上是常态」',
      body: '灵活就业人员参保衔接方案会审：社保、税务两套系统数据不同步，断缴补缴要跑两个窗口。{dept}表态「系统对不上是常态，人工登记顶一顶」。方案{days}内要定稿。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实行一窗受理和接口限期改造：方案写死「一窗受理、后台流转」：数据接口限期打通并列为督办事项，过渡期人工代办但全程留痕，断缴争议由受理方首问负责" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留人工后台流转作为常设备份：先设统一受理窗口，以双人复核保障准确性，接口分期改造" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请省级平台协调数据接口：报送对账差异和整改需求，审定前按现行流程依法办理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "将全部责任推给省级系统：拒绝本地代办和纠错，让群众继续跑两个窗口" }
      ]
    },

    /* --- C4 审批执行（people：社保断保咨询）--- */
    {
      id: 'hrss.C4.f', affair: 'service', line: 'hrss', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的养老金断缴{days}，「能不能补」三个窗口三个说法',
      body: '{person}临近退休发现断缴{days}，跑三个窗口问了三种答案：能补、不能补、「去问税务」。他坐在大厅椅子上不走了：哪个说法是真的？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟落实首问责任逐项核定：首问负责到底：当场调档案按政策逐条判，能补的现场受理，不能补的书面说明依据，口径同步挂网统一；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟安排书面政策咨询再预约办理：先核断缴类型并出具依据，符合补缴条件的另约时间受理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请主管部门确认争议情形：收齐档案和窗口意见，书面告知核定流程与期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让群众反复跑窗口：明知口径矛盾仍称都没错，不承担首问核实责任" }
      ]
    },

    /* --- D5 处置（people：工伤认定家属奔走）--- */
    {
      id: 'hrss.D5.g', affair: 'service', line: 'hrss', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的丈夫工地坠落，公司说「他是临时叫来帮忙的」',
      body: '{person}的丈夫从工地脚手架坠落致残，公司翻脸说「临时帮工、无劳动关系」，工牌工资记录都说没有——工资是微信转的、工牌工友都见过。认定材料{days}内要齐。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按用工事实取证认定：调取转账、工友证言和现场资料，依法核定劳动关系并协调医疗垫付" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "受理补证后依法认定：保留申请日期，指导家属取证，不先安排医疗垫付" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送劳动关系争议程序：对确须确认的争议说明依据并衔接仲裁，依法办理认定中止" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借没有合同直接拒认：忽视转账和实际用工证据，把认定责任推给家属" }
      ]
    },

    /* --- M6 处置问责（people：讨薪堵门升级）--- */
    {
      id: 'hrss.M6.g', affair: 'supervisory', line: 'hrss', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '讨薪{days}堵了{dept}大门，{person}爬上了楼顶围挡',
      body: '欠薪{amount}讨了{days}没结果，{person}带着{cnt}名工友把{dept}大门堵了，本人爬上三楼围挡喊「不解决不下来」。楼下有人拍视频，消防已到。现场处置与欠薪根子，两件事都要你抓。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' }, amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "同步救险与依法清欠：配合消防劝离危险位置，现场接访核账，符合条件的启用周转资金并公布清欠安排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展救险再集中办理欠薪：劝下当事人并登记诉求，约定限时处置，不当场承诺资金垫付" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请应急指挥协调救援：立即移交危险情况，欠薪材料登记立案并告知办理时限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借治安处置压下清欠：强行带离当事人，把工资问题当作扰乱秩序一并压下" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
