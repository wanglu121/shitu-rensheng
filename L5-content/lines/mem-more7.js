/* ============================================================================
 * L5-content/lines/mem-more7.js —— 应急管理线补写 15 张（基准批 4:1:1:2，17→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mem'。
 * 本批构成：own 7 / bureau 2 / cross 2 / people 4。
 * 本线味道：隐患不出事就没人信，出了事就晚了——应急的账，永远记在出事前。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：隐患排查台账）--- */
    {
      id: 'mem.C1.f', affair: 'clerical', line: 'mem', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '隐患排查台账，{amount}处「已通知整改」原地踏步',
      body: '隐患排查台账：{amount}处上季度就标了「已通知整改」，复查记录一片空白——通知发了、人没再去。台账{days}内要出复核计划，复核就是揭盖子。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按风险复核并依法处理逾期隐患：按风险度排复核顺序：危化、有限空间、人员密集场所先行，逐处复查留影像，逾期未改的当场下文书；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中复核高风险其余分期：本月先复核高风险处，其余排期；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定复核范围与排期：如实列未查点位，不把电话在改答复当完成；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "增加关注栏掩盖隐患未复查：台账加一列「持续关注」，翻篇" }
      ]
    },

    /* --- C5 要素与资金配置（own：应急物资采购台账）--- */
    {
      id: 'mem.C5.g', affair: 'clerical', line: 'mem', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 2, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '应急物资台账，{amount}件救生衣「十年没开封」',
      body: '物资库盘点：{amount}件救生衣库存十年未动，抽查两件浮力测试不合格；同批采购的发电机缺油锈死。汛期{days}后开始，台账{days}内要出补充采购与报废方案。',
      slots: { amount: { kind: 'count' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报废不合格物资并建立轮换储备：报废检测不合格批次并列明责任，按「最小必要+可轮换」原则补采，轮换协议挂钩企业更新机制，台账全公开；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟加急补采核心物资后分期完善轮换：先报废不合格的，救生衣与发电机加急补采；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交检测与采购报废方案审议：依法调合格储备作过渡，待审批后更新库存；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚填救生衣完好状态：台账写「完好」就行，反着没人真去水里用" }
      ]
    },

    /* --- D2 方案与部署（own：安全生产专项部署）--- */
    {
      id: 'mem.D2.e', affair: 'supervisory', line: 'mem', phase: 2, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '安全生产专项部署，{amount}家企业「自查表全打零」',
      body: '安全生产专项部署会审：企业自查表{amount}家全是「零隐患」——可执法抽查十家九家有账不查。自查流于形式，执法又查不过来。专项方案{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "倒查零隐患企业并依法追责：处罚按法定情节，不以零报告一律顶格，查实瞒报依法公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "抽查三成零报告企业再扩围：零隐患企业抽三成倒查，方案随文下发" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审定倒查与抽样方案：附自查表和抽检差异，按指导确定检查重点" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接受全零虚表当真实排查：都填零多省事，报表好看就行" }
      ]
    },

    /* --- D4 审批执行（own：危化企业复产验收）--- */
    {
      id: 'mem.D4.e', affair: 'executive', line: 'mem', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '危化企业复产验收，{person}催着「订单就在{days}内」',
      body: '危化企业停产整改后申请复产，验收清单上「可燃气体报警器」{amount}个点位还坏着。老板{person}拿订单合同压人：「误了交货期谁都担不起」。验收意见{days}内要出。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回复产申请并逐项复验：不合格坚决不予复产：逐项告知整改项与时限，复产验收全程影像留痕，订单损失属其经营风险，书面答复不留活口" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "修复报警器集中复验后准复产：整改期间完成其他事项，复产仍以全部必要条件达标为准" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交验收缺项专项审查：暂缓复产许可，书面告知补正及复验程序" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放行赶订单后补验收：先复产赶订单，验收改天补" }
      ]
    },

    /* --- D5 处置（own：有限空间事故查处）--- */
    {
      id: 'mem.D5.k', affair: 'service', line: 'mem', phase: 5, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '污水井夺走两条命，「先救人还是先通风」的教训要用制度留住',
      body: '{place}污水井作业{amount}人中毒，盲目施救又搭进去一人。查实现场无气体检测、无监护人、无审批单——「三无作业」。事故调查{days}内要出报告，追责面要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法调查主体与监管双线责任：按事故调查规程严查：企业主体责任+行业监管责任双线认定，有限空间作业审批制度全区拉网重申，调查报告直报政府" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "报直接原因并分步核监管责任：查清直接原因先报，责任认定分步走" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事故责任报告依法审议：保全三无作业事实，依调查规程确定责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用赔偿换不上报事故：给企业留面子，赔钱了事别上报" }
      ]
    },

    /* --- D6 处置问责（own：拒不整改处罚）--- */
    {
      id: 'mem.D6.d', affair: 'service', line: 'mem', phase: 6, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '「白天关门晚上开工」的黑作坊，{days}了躲了{amount}次检查',
      body: '{place}黑作坊白天锁门夜里开工，{amount}次检查扑空，{person}的举报信里附了夜间生产的视频。按《安全生产法》可以断电处置，可供电部门说「停电要有手续」。断电申请{days}内要报。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法夜查并报批停供处置：夜查锁定+依法断电：证据固定后报政府批准实施停供，供电手续专人跟办，查处结果回告举报人{person}" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "联合夜查取证同步报停供程序：联合夜查取证，断电手续同步报批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交视频线索申请执法审定：保留举报及检查记录，按程序等待批准停供" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借手续难放弃查黑作坊：手续太麻烦，让它自生自灭" }
      ]
    },

    /* --- M6 处置问责（own：事故调查问责）--- */
    {
      id: 'mem.M6.h', affair: 'service', line: 'mem', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 2, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '事故调查报告要出，「监管到位」的自查报告先到了',
      body: '事故调查收口阶段，涉事行业的监管科室先送来自查报告——通篇「监管到位」，可事故企业上季度的隐患移交单就压在他们手里。报告口径{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按独立证据写监管责任报告：调查报告按证据独立成文：移交单压案事实写入监管责任段，自查不实的科室书面说明，报告直报政府不留「一致通过」的假象" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "据实认定监管失职并要求检讨：监管责任据实写，涉事科室检讨" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交移交单与自查矛盾专项复核：待调查机关审定责任段，不先替科室免责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照自评替监管科室遮掩：家丑不外扬，按自查报告口径写" }
      ]
    },

    /* --- E2 方案与部署（bureau：上级防汛督查）--- */
    {
      id: 'mem.E2.c', affair: 'supervisory', line: 'mem', phase: 2, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '上级防汛督查{days}后到，{amount}处「竣工未验收」的工程是雷',
      body: '上级防汛督查{days}后进场，自查发现{amount}处水毁修复工程「已竣工未验收」，其中两处还是去年督查点过名的问题工程。迎检与整改{days}内要两手抓。',
      slots: { days: { kind: 'soon' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "加急合法验收并如实报未结项：验收程序加急但一步不省：能完工验收的赶在督查前闭环，不能的如实报「在验收」并附进度表，绝不造验收签字" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中验收点名工程后分批处理：两处点名工程先行验收，其余分批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报竣工未验收申请排期审定：施工完工证明只作佐证，依法标注尚未验收" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "预填验收表伪造闭环：验收表先填好，督查组来了再盖章" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：应急指挥平台建设）--- */
    {
      id: 'mem.E5.e', affair: 'executive', line: 'mem', phase: 5, roles: ['E'], size: 1.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '应急指挥平台{amount}立项，三个部门「各建各的大屏」',
      body: '上级交办应急指挥平台立项，预算{amount}。可水务有自己的监测大屏、气象有自己的发布系统——平台再建一套就是第四块屏。整合方案{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "整合现有数据建设统一指挥端：按「接入不重建」立项：三套现有系统数据接入统一指挥端，预算砍掉重复大屏部分并说明，交界职责写进联动预案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建设指挥端并分批接入两家系统：新建指挥端，先接水务气象两家数据" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交平台整合预算会审：核重复大屏，审定前暂缓相同功能采购" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "重复建大屏凑预算支出：预算花完是硬任务，大屏再亮一块" }
      ]
    },

    /* --- M3 跨部门协调（cross：森林防火联防）--- */
    {
      id: 'mem.M3.g', affair: 'executive', line: 'mem', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '山火烧到边界，{place}说「火是我们扑灭的」林业说「该森林公安管」',
      body: '{place}山火蔓延过界，扑救阶段两家各自为战，明火扑了、火场移交卡住——林草说火因侦查归公安，公安说属地扑救归地方，过火{amount}亩的档案没人接。联防机制{days}内要立。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "统一火场交接与联防机制：联席定「一张火场图」机制：扑救指挥统一、火因侦查移交清单化、边界联防卡点共设，纪要三方签认并演练一次" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "办本次交接再分期建常态机制：先清火场交接，机制问题会上议" },
        { tier: 'pass', mods: {}, attr: { net: -2 }, decide: 'procedural', text: "提交火场图与各方责任会审：依法保存现场和档案，待主管明确交接主体" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借明火扑灭拒绝交接追因：火都灭了还开什么会" }
      ]
    },

    /* --- M5 要素与资金配置（cross：防汛会商）--- */
    {
      id: 'mem.M5.f', affair: 'executive', line: 'mem', phase: 5, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '强降雨临近，{dept}说「水库不能预泄」',
      body: '强降雨{days}后到，会商会上{dept}坚持水库「保蓄水不能预泄」，下游乡镇问「淹了算谁的」。水位线上下就是{amount}的风险差。调度方案要你现场拍板。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'soon' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按批准规程预泄并通知下游：按规程「人身安全优先」拍板：分时段预泄到汛限水位并提前{days}通知下游转移准备，调度令书面化、全程留痕报政府备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依规小流量预泄并动态会商：小流量预泄试验，同步通知下游" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权指挥机构确定调度：按现行预案监测和转移准备，等待合法调度令" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖到大雨才仓促泄洪：以免惹麻烦放弃应有预泄和下游通知" }
      ]
    },

    /* --- C4 审批执行（people：隐患举报窗口）--- */
    {
      id: 'mem.C4.h', affair: 'service', line: 'mem', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}举报楼下的燃气「拧不上阀」，{days}了没人上门',
      body: '{person}举报小区餐饮店燃气阀门关不严、气味刺鼻，举报登记{days}后无人上门——转办单在两家单位之间转了一圈。{person}又来窗口：等你们上门，还是等出事？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联动上门检测并复盘转办推诿：当日转办升级为直办：联动燃气公司{days}内上门检测并留影像，处理结果当面回告{person}，转办推诿问题单独复盘；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟催责任单位限期检测回告：催办责任单位{days}内上门，结果回告；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟升级转办报请明确管辖：立即报告疑似泄漏风险，依应急流程保障现场安全；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把举报当报修推回群众：让他自己找燃气公司报修去" }
      ]
    },

    /* --- D5 处置（people：加油站选址投诉）--- */
    {
      id: 'mem.D5.l', affair: 'service', line: 'mem', phase: 5, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '加油站要建在家属区旁，{amount}户联名「安全距离不够」',
      body: '{place}家属区旁新建加油站公示，{amount}户联名投诉安全距离不足、油罐紧贴围墙。企业出示的批复齐全——可居民量的距离和批文上的对不上。复核意见{days}内要出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实测并公开安全距离复核：实地复测安全距离并公示测绘结果：不足的依法叫停整改，达标的当面答疑并附规范依据，复测过程居民代表全程参与" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "委托第三方复测再依法处置：委托第三方复测，结论公开" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交批文与现场差异专项审查：依法告知居民复核程序，争议查清前不下达合格结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借有批文拒绝实地核验：手续齐全就是合法，闹也没用" }
      ]
    },

    /* --- M6 处置问责（people：工亡赔偿协调）--- */
    {
      id: 'mem.M6.i', affair: 'service', line: 'mem', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '工亡赔偿谈崩{amount}轮，{person}一家住进了厂门口',
      body: '工亡事故赔偿谈了{amount}轮没成：企业只认「工伤标准下限」，{person}一家把铺盖搬到了厂门口。事故责任认定还没出，企业先压价。协调方案与责任进度{days}内要同步公开。',
      slots: { person: { kind: 'person' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "并行公开责任调查与法定赔偿：按法定标准测算，涉嫌转移资产的协助家属依法申请法院保全" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "加急工伤认定并指导法定赔偿：人社工伤认定加急，赔偿指导价给双方" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交赔偿争议调解程序：保留家属诉求，书面报告责任认定进度，不强定赔偿协议" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "劝家属离厂却拖延赔偿核定：先把人从厂门口劝走，别的慢慢说" }
      ]
    },

    /* --- E3 跨部门协调（people：避灾安置点诉求）--- */
    {
      id: 'mem.E3.c', affair: 'service', line: 'mem', phase: 3, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '安置点撤了「账没结」：{amount}户的过渡安置费拖了{days}',
      body: '避险搬迁安置点撤销{days}，{amount}户的过渡安置费没结——财政说按竣工节点拨、属地按入住天数算，两本账打架。{person}代表{amount}户来问：接下来住哪、钱找谁要？',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一据实安置核算并依法垫付：按「入住天数据实结算」拍板并入预算，争议部分先行垫付安置费，遗留问题列清单限期销号，结果当面答复{person}" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法审批先垫部分安置费：财政程序同步办理，不以事后补手续绕开核拨" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请财务与属地会审两本账：注明未支付户数，依法告知临时安置和结算期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借安置点撤销拖到明年结算：安置点都撤了，费用的事明年再说" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
