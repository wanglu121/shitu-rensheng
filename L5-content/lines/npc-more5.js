/* ============================================================================
 * L5-content/lines/npc-more5.js —— 民众代表大会（民大）机关线补写 14 张
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'npc'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：代表的话要有人接，接了要有回音——「已阅」两个字最伤代表心。
 * 架构口径：民大机关不设党组、不进政府序列；监督对象是「政府、监察院与法检两院」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：代表建议分办台账）--- */
    {
      id: 'npc.C1.e', affair: 'executive', line: 'npc', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '代表建议分办，{amount}件里多件「主办会办扯不清」',
      body: '民代会议案建议分办：{amount}件建议里多件涉及多部门，主办与会办单位互相推——道路交通类建议三家都像主办。分办单{days}内要发出去，发错一次，代表就多等一年。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按职能核主办并开分办认领会：按「职能对应」逐件研判定主办，拿不准的召开分办会当面认领，分办口径书面告知代表并留调整通道；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按惯例分办并限期确认争议件：先按惯例分办，争议件标注「待认领」限一周反馈；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请主任会议审定争议归口：明确件先发，争议件附职责依据待审；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把争议全推给繁忙大部门：都转给最忙的那个大局，他们习惯了" }
      ]
    },

    /* --- C4 审批执行（own：视察调研方案）--- */
    {
      id: 'npc.C4.e', affair: 'executive', line: 'npc', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '代表视察方案，被视察单位把「现场」刷了一遍漆',
      body: '代表集中视察{place}的方案报批，联络员收到线人消息：被视察点位连夜刷新了围墙、补种了绿化，连座谈名单都「精挑细选」。视察方案要不要调整动线，材料等你批。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟增设随机点位与现场抽取座谈人员：临时调整动线：增加不打招呼的随机点位，代表分组自带车辆，座谈人员由代表现场抽取，方案备注调整理由；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留原动线并加未预告点位：原方案不变，追加一处未预告点位，视察纪要如实记录所见；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交视察动线调整报审：附突击粉饰线索，获批准后执行既定方案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泄露监督线索帮单位粉饰现场：把线人消息告诉被视察单位，让接待做圆满些" }
      ]
    },

    /* --- C5 要素与资金配置（own：代表活动经费）--- */
    {
      id: 'npc.C5.b', affair: 'supervisory', line: 'npc', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '代表活动经费下拨，{amount}花成了「聚餐加纪念品」',
      body: '代表小组活动经费{amount}下拨后，某小组的报销明细是三次聚餐加一批纪念品——没有一次正经视察调研。经费按「下拨即自主使用」管理的口子，要你把关要不要收回来。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法追违规经费并改革报销审核：该组经费冻结并退还结余，同步改「活动方案预审+据实报销」管理，指引下发各组，典型问题在代表工作会上点名；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟暂停下期拨付并督促本组整改：约谈小组召集人，经费改方案预审制，本组下期拨付暂停；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交活动经费合规性复核：保全报销明细，等待有权机关审定退款与制度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把聚餐礼品当履职支出放行：代表活动本来也是联络感情，睁只眼闭只眼" }
      ]
    },

    /* --- C7 归档检查（own：执法检查报告归档）--- */
    {
      id: 'npc.C7.e', affair: 'clerical', line: 'npc', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '执法检查报告归档，审议意见「采纳率百分百」的水分',
      body: '年度执法检查报告归档，附件里政府部门的整改回复全部写「已采纳、已整改」。抽查两项：一项整改了开头，一项把「研究研究」写成了落实。归档就是定案，要不要附上抽查情况，等你意见。',
      slots: {},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟附真实抽查结果并列跟踪督办：归档同时附抽查核实情况专页，「已整改」与「纸面整改」分开列明，供下年度跟踪督办立项；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟对不实两项另列下年督办：抽查不实的两项转下年跟踪督办清单，归档加备注；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定整改回复归档结论：原回复保留，存疑项附待核记录；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去纸面整改保全采纳率：都写采纳了就体面收场，抽查的事别写进档案" }
      ]
    },

    /* --- D1 方案与部署（own：年度监督计划）--- */
    {
      id: 'npc.D1.a', affair: 'deliberative', line: 'npc', phase: 1, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '年度监督计划编制，政府「怕什么」与群众「盼什么」对不上',
      body: '年度监督计划征集议题：政府部门报的选题全是「取得成效的领域」，群众来信与代表建议集中的却是{subject}等老大难。计划要上常委会定盘，{days}内成稿——「挑软柿子」还是「啃硬骨头」，基调要你定。',
      slots: { subject: { kind: 'word', cluster: 'office_affairs' , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按群众诉求优先列重点监督：硬骨头立两项，成效领域合并听取，附议题来源" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择一项难题并保留常规议题：硬骨头列一项先试水，其余按政府建议安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两类议题主任会议审定：说明力量约束与群众来信，不自行取代常委会计划决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑成绩领域回避突出问题：监督是挑刺，多一事不如少一事，全部按报送的来" }
      ]
    },

    /* --- D4 审批执行（own：质询转办）--- */
    {
      id: 'npc.D4.a', affair: 'clerical', line: 'npc', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '代表联名声讨「烂尾广场」，要启动质询的程序材料送到你手上',
      body: '{place}文化广场项目烂尾两年，{amount}位代表联名提出质询案。程序材料到了你手上：质询对象是政府还是企业？书面答复还是当面答复？牵头部门打来电话「能不能先沟通再启动」——每一步都是程序，每一步都有人盯。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法受理质询并明确有权主体：答复方式按议事程序确定，沟通不替代质询" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "受理后协商答复安排：依法允许范围内听取代表意见，再由有权会议决定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交质询程序事项审查：核对象和要件，依法告知代表受理结果，不擅自降格" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "劝代表撤质询保护政府面子：质询是给政府难堪，劝代表改成联名信反映" }
      ]
    },

    /* --- P6 处置问责（own：「被满意」追责）--- */
    {
      id: 'npc.P6.a', affair: 'supervisory', line: 'npc', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '建议办理满意度「被满意」，{person}的签名是打印的',
      body: '建议办理满意度回访：{person}等代表反映从没被回访过，测评表上的「满意」签名是打印体——承办单位为通过率造了假。回访造假不仅骗考核，更骗的是民众代表大会制度本身。处理意见要你定调。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促重测全体并移送造假责任：测评推倒重来：真实回访全体代表，造假承办单位通报并进年度考核负面清单，直接责任人移送处理，结果向代表作报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中重办涉事建议并核真实回访：涉事件重新办理并真实回访，造假单位书面检查，负责人约谈" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请满意度造假专项复核：封存打印签名与代表反馈，依法确定责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "施压代表改满意保护通过率：通过率是面子，代表那边做做工作，别扩大化" }
      ]
    },

    /* --- D6 处置问责（people：群众反映没回音）--- */
    {
      id: 'npc.D6.a', affair: 'service', line: 'npc', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '群众给代表反映问题{days}没回音，代表说「我也转了呀」',
      body: '{person}等村民通过代表联络站反映灌溉渠失修，{days}过去没动静。代表委屈：意见我转了，转给谁、办没办、怎么办的，没人告诉我也没人告诉我。联络站的「转办-反馈」链条是断的。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立编号督办回告并办本案：建立「转办-督办-反馈」闭环：联络站意见编号管理、办理时限入档、结果必须回告反映人，本案{person}的灌溉渠问题先行交办并限时回复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督办本案再分期建设反馈机制：本案先行交办督办，闭环机制列入下季度制度建设" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报转办链条申请归口审定：如实列未回复项目，按程序再次交办并告知期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把联络站诉求全部推给热线：联络站就是个摆设，群众的事让政府热线管去" }
      ]
    },

    /* --- M3 跨部门协调（people：联络站名实不符）--- */
    {
      id: 'npc.M3.b', affair: 'supervisory', line: 'npc', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '代表联络站「上墙不上班」，检查来开门、检查走落锁',
      body: '上级要求代表联络站全覆盖，{place}的站牌挂了、制度上墙了，可代表进站接待选民一个月一次都难——代表本职工作忙，乡镇说「没人组织」。{person}等选民去了三次吃三次闭门羹，在群里发「联络站是个招牌」。要牵头定整改方案。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实行轮值预约线上三种接待：定「定期+预约+线上」三通道：代表轮值排班公示、选民可预约、线上留言限时回，排班与接访记录每季通报，名实不符的站摘牌" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "固定每月接待日再扩展线上：先落实每月固定接待日并公示排班，线上通道下一步建" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交联络站整改方案审议：附关门记录，获审定后公布排班和职责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "检查前开门伪装运行：牌子挂着就是成绩，检查前打声招呼开门应付" }
      ]
    },

    /* --- M6 处置问责（people：选民资格争议）--- */
    {
      id: 'npc.M6.a', affair: 'service', line: 'npc', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '换届选举在即，{person}的选民资格被「户口说了算」',
      body: '县乡两级换届启动，{person}户籍在{place}但常年务工居住在城区，申请在居住地参选被拒——选区口径是「按户口」。同期有企业主既在户籍地登记又在居住地参选。选民资格争议处理决定，选举日前必须出。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依选举规则统一登记并排除重复：核实转移资格和证明，按法定条件办理，不仅凭居住意愿直接登记" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核本案资格后先办理登记：全局口径同步请有权选举机构解释，不拖到选举后纠错" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交选民资格争议依法审查：按法定期限答复并告知申诉渠道" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系决定选民登记资格：谁关系硬谁说了算，个案按领导批的办" }
      ]
    },

    /* --- P3 审议部署（people：民生实事票决制）--- */
    {
      id: 'npc.P3.b', affair: 'deliberative', line: 'npc', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '民生实事票决制首轮上会，政府候选项目「避开」了最难的',
      body: '民生实事项目民大代表票决制首轮：政府报的候选项目个个「便宜好干」，代表征集上来的老旧小区管网改造（{amount}投入、要挖半年路）没进候选。票决还没开始，代表的意见先炸了。会议要你定处置基调。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促依票决规则补候选与资金方案：会前增补：代表联名推荐项目达到门槛的必须进候选，管网改造带着资金方案上会一并票决，「好干的不等于该干的」定成票决规则" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "本轮保留成熟项目并另督管网立项：依据现行票决规则处理增补建议，给难项明确补报期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请有权会议审议候选增补：保留代表联名意见，规则内再确定本轮安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把票决当过场排除代表意见：票决制就是走个程序，别让代表真拿主权" }
      ]
    },

    /* --- E2 方案与部署（cross：监督成果共享）--- */
    {
      id: 'npc.E2.a', affair: 'deliberative', line: 'npc', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '审计报告在民代会「念一遍」，问题清单没人对账',
      body: '年度审计工作报告提交民代会，报告里{amount}个问题与代表视察发现的高度重叠——审计查过的、民大督过的，政府部门各答各的。监督成果共享机制方案要你出，{days}后两家要联席。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "共享审计监督清单并联合跟踪：建「问题清单对账」机制：审计问题与民大督办事项并表管理、整改双向抄送，重合问题联合跟踪，方案联席会签后报常委会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "共享重合个案材料再完善制度：先个案互通：重合问题两家共享整改材料，机制写进联席纪要" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方成果共享方案会签：互送法定报告，跨职责事项待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "刻意隔离两家线索逃避联合监督：监督是得罪人的活，别扎堆，一家一家来" }
      ]
    },

    /* --- E3 方案与部署（cross：垂直部门监督对接）--- */
    {
      id: 'npc.E3.a', affair: 'executive', line: 'npc', phase: 3, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '垂直管理部门「监督够不着」，代表建议寄出去石沉大海',
      body: '代表建议里{amount}件指向垂直管理部门（税务、供电、市监分局）：人财物在上级，本级民大监督「名不正言不顺」，建议转过去就没了下文。{person}代表说「最大的部门反而最没人管」。对接机制要你出。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法建立上级转办与属地反馈机制：报告要求依职权落实，不对无属地隶属部门强加管辖" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调上级先办重点建议再建制度：个案先与相关上级机关沟通交办，机制写报告请示上级民大" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级民大明确监督衔接：附未回建议清单，依法转办并告知代表范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借垂直管理只说转达不跟踪：垂直的衙门惹不起，代表那边说句「已转达」" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：上级执法检查进驻）--- */
    {
      id: 'npc.E5.a', affair: 'deliberative', line: 'npc', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级民大常委会执法检查组进驻，抽查「督办台账」发现两年前的老件',
      body: '上级执法检查组进驻{place}，抽查建议督办台账：{days}前一件「占道经营整治」的建议，办理答复写「已整改完毕」，检查组现场回访——占道依旧。检查组要求说明督办机制，{days}内交。民大机关自己的督办流程被摆上台面。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实认领督办缺陷并重建闭环：如实说明并现场复盘：督办止于「转办」的环节缺陷主动认领，附整改后的闭环机制方案，被督办事项重新限期办理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重新交办本项再补跟踪流程：说明承认跟踪不到位，被检事项重新交办并限时办结上报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交整改回复专项复核：保留现场不符证据，等有权会议确定追督方式" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "突击整理现场掩盖长期未整改：让承办部门连夜把现场「整理」一下，检查组不回头" }
      ]
    },

    /* --- C1 动议酝酿（people：联络站登记件转办）--- */
    {
      id: 'npc.C1.h', affair: 'service', line: 'npc', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '代表联络站的登记簿厚了一截，{cnt}件群众反映没转出去',
      body: '{place}代表联络站开门一个月，群众来反映的{cnt}件事里，有半数卡在「该谁接」——物业的推住建、供热的推城管。登记簿上日期一天天往后拖，驻站代表催着要个转办口径。',
      slots: { place: { kind: 'place' }, cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按首接责任逐件归口并督反馈：当场定「首接负责」：登记件按职责清单当日转办、限时反馈，推诿的写进督办单，办理结果逐一回访反映人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分类转办并集中盯重点件：按惯例分类转办，重点件盯住到回复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定未认领事项归口：整理登记簿和职责差异，已确定事项按流程转办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系决定转不转群众意见：登记归登记，转不转看关系" }
      ]
    },

    /* --- C4 审批执行（people：民代会前建议征集认领）--- */
    {
      id: 'npc.C4.h', affair: 'service', line: 'npc', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '民代会前征集民生建议，{cnt}条意见卡在「谁来认领」',
      body: '民代会前征集民生实事，收到{cnt}条意见：小区飞线充电、背街小巷路灯、老年食堂送餐——条条有人提，条条没主。牵头科室说要等领导定调，你的转办单还压着。',
      slots: { cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按职责属地双清单认领反馈：按「事项归口+属地兜底」双清单认领：能立行的先办，需立项的进民生实事候选，每条意见书面回告提出人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分类交办并会前审重点条目：先分类转办，重点条目上会前过一遍；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交民生意见认领会审：所有意见登记，待会议决定立项和承办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按个人心情压群众建议：建议归建议，办不办看心情" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
