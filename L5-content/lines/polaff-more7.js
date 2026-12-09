/* ============================================================================
 * L5-content/lines/polaff-more7.js —— 政法委线补写 14 张（基准批 4:1:1:2，18→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'polaff'。
 * 本批构成：own 7 / bureau 1 / cross 2 / people 4。
 * 本线味道：只协调、不代替办案——但协调不到位，出了事第一个找的就是政法委。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：政法干警违纪线索台账）--- */
    {
      id: 'polaff.C1.e', affair: 'clerical', line: 'polaff', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '干警违纪线索台账，{amount}条「待分流」压了{days}',
      body: '政法干警违纪违法线索台账：{amount}条待分流，其中一条涉及{place}办案人员与当事人私下会面。分流口径不清就会烂在台账里，{days}内要出分流意见。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按纪法性质分流并跟踪实名反馈：按线索性质分流：涉纪线索转纪检监察，涉执法问题转所在单位督察并跟踪督办，实名件优先且限期反馈；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按单位分流并集中督涉纪线索：涉纪转纪检，其余按单位分流督办；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交争议线索归口审查：原线索登记保全，待主管确定移送主体；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借真伪难辨归档压线索：线索真假难辨，台账归档不再动" }
      ]
    },

    /* --- C5 要素与资金配置（own：司法救助资金台账）--- */
    {
      id: 'polaff.C5.e', affair: 'clerical', line: 'polaff', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '司法救助资金{amount}，{cnt}个符合条件的案子卡在「内部流程」',
      body: '司法救助资金台账：{amount}够救{cnt}户刑事被害人家庭，可三家办案单位的申报都卡在「内部流程走一半」。被害人{person}家孩子等着开学。协调函{days}内要发。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联动并联预审并依法急拨救助：政法委牵头并联审批：三家材料同步预审、缺项限期补齐，救命钱{days}内先行发放到最困难的一户；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟催齐材料集中审最困难户：催办三家限期报齐，优先审最困难户；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请司法救助审批协调：列各单位流程缺口，依法等批准后发放；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任资金结转拖救命申请：资金年底结转，明年再办也来得及" }
      ]
    },

    /* --- D2 方案与部署（own：涉法涉诉信访改革）--- */
    {
      id: 'polaff.D2.e', affair: 'executive', line: 'polaff', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '涉法涉诉信访改革方案，「导流入库」还是「捂住不放」',
      body: '涉法涉诉信访改革方案起草：按改革要求信访件导入司法程序「诉访分离」，可基层怕「管不住的人进了程序反而闹更大」。{amount}件积案怎么导、导出去谁接，方案{days}内要定稿。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法导入并明确告知与包案督办：定「依法导入+程序告知+个案包案」三条：符合条件的逐件书面告知救济途径，责任到办案单位，政法委按月督办销号" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批导简单件并专人跟难案：先导简单件，难案挂包案领导" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交积案导流方案审议：依现行救济程序登记告知，待会审确定衔接职责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借稳定捂住司法救济申请：稳字当头，信访件继续在信访口捂着" }
      ]
    },

    /* --- D4 审批执行（own：案件评查安排）--- */
    {
      id: 'polaff.D4.e', affair: 'clerical', line: 'polaff', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '案件评查抽样，{amount}件「三类案件」各口都想换掉',
      body: '年度案件评查抽样：按规则抽中{amount}件涉访、涉舆情、涉退查案件，各口都以「敏感」为由申请更换样本。评查公信力就在抽签上，换还是不换，{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保留随机样本并依法第三方评查：抽样结果一律不换：评查全程留痕、律师第三方参与，敏感件恰是评查重点，评查报告直报政法委" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留样本封卷处理涉密证据：按原样本评，涉密材料封卷调阅" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交更换样本合法性审查：争议件暂缓评定，未经审定不更换敏感样本" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让单位自挑样本掩盖问题：评查就是走形式，样本各单位自己定" }
      ]
    },

    /* --- D5 处置（own：疑难案件协调督办）--- */
    {
      id: 'polaff.D5.h', affair: 'executive', line: 'polaff', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「顶包肇事」案三家各执一词，{days}了还没进入起诉',
      body: '{place}肇事顶包案：公安说证据链完整，检察说关键笔录存疑退查两次，法院催开庭。当事人家属在政法各单位之间跑成了「钉子户」。协调会{days}内开，会议纪要你出。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促程序衔接并依法分办补证：实体判断归办案机关，纪要写争议与合法办理期限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "逐项会商证据争点再由机关依法处理：不以协调意见代替检察审查结论" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交程序衔接督办函审定：列逾期情况并请依法报告，不指令定罪" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借司法独立完全拒绝协调：不督应有程序与材料衔接，放任案件空转" }
      ]
    },

    /* --- D6 处置问责（own：干警违纪处置）--- */
    {
      id: 'polaff.D6.e', affair: 'executive', line: 'polaff', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '干警酒驾被查，{dept}请示「内部消化行不行」',
      body: '{dept}一名干警酒驾被交警查获，单位请示政法委：能不能「批评教育、内部消化」，别走纪律程序。当事人是业务骨干，手里{amount}个案子正在办。答复{days}内要给。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法移送纪律责任并交接在办案件：依法依纪处理不留口子：行政处罚照办，纪律程序启动，案件办理交接不受影响——「内部消化」四个字本身就是问题" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排工作交接再分线依法处理：酒驾和纪律各依程序办理，不以交接拖移送" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交酒驾事实纪律适用审查：行政程序照常进行，纪律线索按规定移送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "给交警打招呼保护业务骨干：骨干难得，打个招呼让交警那边「依法从轻」" }
      ]
    },

    /* --- M6 处置问责（own：干预司法记录追责）--- */
    {
      id: 'polaff.M6.f', affair: 'supervisory', line: 'polaff', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '干预司法记录{amount}条「记而不报」，现在要动真格了',
      body: '记录报告制度倒查：{amount}条干预司法活动记录「记了没报」，最久压了{days}——都是打招呼说情的，报告上去得罪人。补报与追责的口径{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补报全部记录并分类核干预责任：全部补报并逐条核查：属说情干预的按规定处理并通报，属正常工作过问的说明排除，制度执行纳入年度考核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补报再分期核实并约谈：先补报，涉事领导约谈提醒" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交记录性质与未报责任审查：保存原件，待有权机关定性，不留作私下掌握" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把说情记录改成正常联系：那些记录「补录」成正常工作联系" }
      ]
    },

    /* --- E2 方案与部署（bureau：平安建设考核迎检）--- */
    {
      id: 'polaff.E2.c', affair: 'service', line: 'polaff', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '平安建设考核{days}后测评，「群众安全感」指标垫底',
      body: '平安建设考核{days}后实地测评，前期数据里群众安全感指标全区靠后——主要是{place}两起案件处置慢被挂了差评。迎检方案与整改重点{days}内要报。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "真实回访案件并补巡逻调解短板：把整改做在测评前：两案处置进展上门回访当事群众，安全感短板（夜间巡逻、纠纷调解）排期补强，迎检材料如实报差评处置" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中回访两案并加密巡逻：差评案件限期回访销号，巡逻排班加密" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交安全感短板整改会审：如实报差评原因，按审定措施安排迎检" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "暗示单位操纵问卷保考核：安全感问卷的事各单位自己想办法" }
      ]
    },

    /* --- M3 跨部门协调（cross：群体性事件政法口统筹）--- */
    {
      id: 'polaff.M3.g', affair: 'deliberative', line: 'polaff', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 2, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '欠薪工人围了{place}政府，公安要「清场」民政要「先接访」',
      body: '{place}建筑工人{amount}人围住政府大院讨薪，公安到位请示「依法清场」，民政建议「先接访算账」，属地乡镇两头受气。现场随时升级。政法口处置方案{days}分钟内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹接访清欠与合法秩序维护：「接访为主、秩序为底线」统一定调：设接访点登记造册清欠责任当场明确，公安只控外围防极端，禁止硬清场激化" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "接工人代表并由清欠专班现场反馈：代表进院接谈，欠薪专班当场亮方案" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请应急协调机构确定分工：公安依法维护安全，诉求登记并按职责移交" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "任意控制带头工人作震慑：依法处理带头的人，杀一儆百" }
      ]
    },

    /* --- M5 要素与资金配置（cross：反诈禁毒联合行动）--- */
    {
      id: 'polaff.M5.d', affair: 'executive', line: 'polaff', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '反诈宣传经费{amount}，{dept}和公安都要「主抓」',
      body: '反诈专项行动经费{amount}：{dept}要做「全域覆盖」宣传，公安要建「预警劝阻」平台——都想主抓。经费切分与考核口径{days}内要定，定不好两家各干各的。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保障预警劝阻并以实效配置宣传：按「劝阻保底、宣传增效」定盘子：公安预警平台必保，宣传经费与劝阻成功率挂钩考核，政法委按月调度一张表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按固定比例分配并联合考核：公开预算依据，保留两路功能而不各干各的" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两类反诈预算集体审议：核成本与效益，审定前不私定份额" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按会来事程度分反诈经费：把钱给会来事的那个，出了事再说" }
      ]
    },

    /* --- C4 审批执行（people：涉法涉诉来访）--- */
    {
      id: 'polaff.C4.f', affair: 'service', line: 'polaff', phase: 4, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的案件「三家各退半步」，来访时已跑了{days}',
      body: '{person}的赔偿纠纷案：法院说执行难、公安说属民事、司法所说法援不覆盖——三家各退半步。他今天第五次来政法委登记，登记台账上他的名字已经有{amount}条。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟落实首接并明确法定办理主办：按首接责任交办定责：明确主办单位{days}内出办理意见，三家衔接环节当面理清，回访{person}当面告知；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟召集三家确定本案衔接职责：约三家会商一次，确定主办单位；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交赔偿执行诉求归口审查：登记既有转办和反馈，依法书面告知渠道；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把反复来访直接推回法院：告诉他这事不归政法委管，去法院" }
      ]
    },

    /* --- D5 处置（people：案件久拖申诉）--- */
    {
      id: 'polaff.D5.i', affair: 'supervisory', line: 'polaff', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 0, priority: 2, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '故意伤害案拖了{days}，「伤情鉴定」还没出',
      body: '{person}被伤害案拖了{days}：伤情鉴定机构换了三次，每次都说「排队」。打人者照常开店营业，{person}的医药费账单攒了{amount}。申诉信已经寄到省里。督办{days}内要出。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调加急鉴定并督程序救助：期限按法定规则，符合救助条件依法办理，不直接替机关决定案结" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督函列合法时限并申请鉴定加急：督办函明确各环节时限，鉴定加急" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交鉴定延误材料专项审查：按程序移交办案与鉴定主管，告知申诉人进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借全省排队不查拖延：鉴定排队是全省现象，让他们等" }
      ]
    },

    /* --- M6 处置问责（people：执法不公引发聚集）--- */
    {
      id: 'polaff.M6.g', affair: 'service', line: 'polaff', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '「同案不同罚」传开，{amount}名车主围了执法站',
      body: '同类超载「有的罚{amount}、有的罚放行」的截图传开，{amount}名车主围住{place}执法站讨说法。涉事站所嘴硬「都合规」。政法委牵头核查的口径{days}内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, decide: 'accomplish', text: "调卷比对并督依法处理放水责任：调卷核查不过夜：同类案件处罚逐单比对公开结果，确有放水即停职调查，涉事单位负责人当面答复车主代表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限期公布核卷结论再分线问责：先调卷比对，结论{days}内公布" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交裁量差异专项评查：附同案截图及卷宗，待主管审定后依法公开" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借裁量空间拒核不公处罚：执法裁量本来就有机动，别助长闹的" }
      ]
    },

    /* --- E3 跨部门协调（people：涉稳风险源头研判）--- */
    {
      id: 'polaff.E3.a', affair: 'service', line: 'polaff', phase: 3, roles: ['E'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '涉稳风险研判会，{amount}条线索「家家都有火苗」',
      body: '月度涉稳风险研判：{amount}条线索——拆迁补偿攀比、物业集体拒缴、传销返乡人员聚集。三家单位都说「稳得住」。研判会要分出「先灭哪一处」，意见{days}内报政府。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按风险与化解窗口分级交办：按「人数×烈度×缓释窗口」三维排序交办：风险最高的列政府督办件，逐条明确牵头单位与化解时限，研判纪要直报主要领导" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中督前两项并限期属地办其余：前两条列重点督办，其余属地消化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交研判线索政府会审：各条事实和风险待核点列明，按审定确定次序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借未出事归档风险线索：没出事就别自己吓自己，线索归档" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
