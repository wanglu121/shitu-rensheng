/* ==========================================================================
 * L5-content/lines/thin-more.js —— 薄条线补充库（第二批）
 *
 * 为什么要有这个文件（用户 m10955③「事件模板、语料、事件实例你处理得还不是很好」）：
 *   654 张模板里，samr/court/culture/fsr/housing/hrss/mee/natres/npc/power/
 *   proc/prop/tax/tobacco/united/superv 这 17 条线，一个县级科员（C 角色，
 *   阶段闸门 [1,4,5,7]）能推的只有 3~5 张，一个月要 6 件、模板冷却 2 个月，
 *   于是只能靠 dept 通用事务凑数 —— 玩家看到的全是「收文、归档、报销、月报」，
 *   观感就是「跟我这个部门没关系」。
 *
 * 口径：
 *   · 只补 C 角色可推的阶段（1 动议 / 4 审批执行 / 7 总结上报），
 *     每线 3 张，id 用 .b 后缀，与既有 .a 不冲突；
 *   · 内容是**本部门业务**，不写跨条线的工程/审判/预算事；
 *   · 能同时给副科（D）办的写 roles:['C','D']，D 的阶段闸门含 1/4，
 *     但不含 7，所以 C7 只有 C；
 *   · 语料只留最少的槽位（{place}/{days}/{amount}/{dept}），
 *     实例层再由 instantiate 代入具体地名、金额、期限。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 模块内先落到局部数组，末尾统一补 line 字段再入库 —— id 前缀就是条线名
   * （samr.C1.b → samr、npc.C4.b → npc）。缺 line 会被一律当成 gov 通用线，
   * 等于这 48 张专业事务永远抽不到（用户 m10955③）。 */
  var MORE = [

    /* ==================== samr 市场监督管理 ==================== */
    {
      id: 'samr.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '「双随机」抽查名单要报，底库里一半是僵尸户',
      body: '上级要本月{samr}抽查名单，系统自动生成的名单里，有的企业三年前就注销了，有的同一地址挂了五个执照。真要照着名单去查，一半人找不到。',
      slots: { samr: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟更新主体底库后依法随机抽查：把底库和登记系统对一遍，剔掉注销与重复主体，把「名单不准」写成一条问题报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段纠正异常底库：先核实注销及重复主体，合格底库按规则随机抽取，其余疑点单列待核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交底库异常复核申请：附系统名单及登记差额，请主管审定更新和重抽程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "冒用旧名单替代本月随机抽查：从去年的名单里改几个名字交上去" }
      ]
    },
    {
      id: 'samr.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报一家小作坊无证加工，现场只有一间民房',
      body: '举报人说里面做腌菜往外批发外面的餐馆。你和同事过去，门开着，屋里摆着塑料桶和封口机，主人说是自家吃的，一年做不了几缸。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实生产销售事实依法处理：现场拍照取证、做询问笔录，查清有没有对外销售，该责令停产的依法下达，同时告知办证路径；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核查对外销售线索再定经营性质：保存现场记录并查订单、物流及餐馆购货凭证，确认违法经营后依法处置，办证指导另行提供；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核是否属于经营加工：如实记录现场和本人说明，提交主管核查，不能凭口头自用认定结案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "采信自用说法放过疑似无证经营：看是自家吃的，登记一下就走了" }
      ]
    },
    {
      id: 'samr.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '抽检不合格的线索要移送，检验报告的口径对不上',
      body: '这批{samr}抽检有三份不合格，承办人说报告上的判定依据和国标版本不一致，直接移送怕被退回，不移送又要超期。',
      slots: { samr: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清适用标准后移送线索：让承检机构出具判定依据说明，核清适用标准版本，附在移送材料里一并报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟移交事实线索并注明判定争议：在时限内把样品、原报告和标准疑点交接收部门，明确补充检验依据后再作处罚认定；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟申请承检报告复核并报告时限：将版本争议报主管和承检机构审查，依法办理补充说明或更正，不隐瞒不合格线索；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住不合格报告虚报全部合格：把不合格的三份先压着，报「未发现不合格」" }
      ]
    },

    /* ==================== court 法院 ==================== */
    {
      id: 'court.C1.b', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '诉前调解的案件要分流，卷宗堆了半人高',
      body: '立案庭转来一批{samr}纠纷，要求先做诉前调解。卷宗里有的连被告地址都没写全，有的当事人已经来过三趟。庭长让你先分个类，说别把能调的拖成诉讼。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按意愿与条件分流调解：按纠纷类型和当事人意愿分类，地址不全的先补，可调的排期，不可调的当天回转立案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中联系可达当事人：先电话征询意愿，对地址完整且愿意调解的排期，其他案件依法回转，接受覆盖面有限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认分流名单：登记卷宗缺项和联系情况，交庭长审定调解与立案路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住卷宗等待催问：为省联系工作将案件搁置，不告知当事人也不依法回转" }
      ]
    },
    {
      id: 'court.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '传票送不出去，被告的地址是两年前的',
      body: '一件{samr}案子的传票退回两次，电话停机，社区说人早搬走了。审限在走，公告送达要登报缴费，办案人问你怎么办。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟穷尽合法送达后申请公告：把送达经过逐次记录在卷，走访社区和户籍地取证，穷尽常规方式后再报请公告送达；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟并行核查户籍与电子地址：依法核对可用地址并留存送达经过，减少反复走访，无法送达再报公告；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核公告条件：附两次退件与社区记录，请承办人判断常规方式是否穷尽，获审定前暂缓公告；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意拖到审限届满：不核查地址也不申请合法送达，把耽误归咎于被告失联" }
      ]
    },
    {
      id: 'court.C7.b', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '长期未结案被通报，要写清每一件的原因',
      body: '审管办通报里，本庭有三件超六个月未结，要求逐案说明。有的在等鉴定，有的在等另案结果，还有一件是办案人自己忘了排期。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'judge' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实说明未结原因并补排期：逐案写明未结原因和下一步节点，自己庭里那件漏排期的如实写，并提排期提醒机制；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟单独纠正漏排期案件：即时申请安排庭期，其他鉴定与另案等待案件依法保留原计划，集中资源修复可控延误；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报逐案原因待审查：如实列出漏排期与外部卡点，请审管办审查下一步期限安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "违法结案凑通报数字：未完成必要审理就把漏排期案件标为结案，掩盖本人疏漏" }
      ]
    },

    /* ==================== culture 文化广电旅游 ==================== */
    {
      id: 'culture.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非遗项目申报要摸底，传承人已经七十多',
      body: '上级要报一批{samr}非遗代表性项目。你下去看，两个项目的老艺人都在七十以上，徒弟只有一个，还是自家侄子，一年演不了几场。',
      slots: { samr: { kind: 'word', cluster: 'culture' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实传承谱系并争取支持：把传承谱系、活动记录、徒弟情况都摸清，一并报上去并申请传承人补助与传习场地；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中支持濒危项目传习：核实后优先为后继乏人的项目安排传习场地与补助申请，接受短期演出场次有限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交非遗申报材料审查：如实列明年龄与徒弟情况，报评审决定是否推荐，不先承诺入选；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造活跃传承数据：把演出次数和学徒人数估大，以热闹材料挤占申报名额" }
      ]
    },
    {
      id: 'culture.C4.b', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '游客投诉景区强制消费，执法要当场取证',
      body: '游客说在{samr}景区被导游带进店，不买不让上车。你到现场，店里的监控只存七天，导游说游客自愿，游客已经跟团走了。',
      slots: { samr: { kind: 'word', cluster: 'culture' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟固定强制消费证据并立案：先固定监控和购物小票，电话回访游客做笔录，同步查旅行社行程单，该立案的立案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调解退费再分别查责：固定监控与票据，联系游客争取退款，旅行社责任继续依法调查，接受处罚结论较晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查强制消费线索：提交监控与游客联系方式，等待执法负责人审定立案及联合调查方案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借游客离场草率销号：不调七日内将消失的监控，把投诉登记成无事结案" }
      ]
    },
    {
      id: 'culture.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文保单位巡查台账要交，三处修缮一直没动',
      body: '年度巡查台账要报，{samr}三处文保单位的修缮从去年立项到现在没开工，理由是资金没下来。台账上总不能写「未开工」三个字交上去。',
      slots: { samr: { kind: 'word', cluster: 'culture' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实报告修缮卡点并申报资金：把三处的立项、资金、卡点逐项写清，附现状照片，同时报请列入下年度计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调整修缮分期顺序：按风险优先保障最危险一处，其他两处延后申请，接受全覆盖目标推迟；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送资金缺口待安排：如实写未开工与已完成前期，附照片交主管负责人审查下一年度计划；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄旧台账掩盖未开工：只改日期，把去年的推进记录冒充本年成果" }
      ]
    },

    /* ==================== fsr 金融监督管理 ==================== */
    {
      id: 'fsr.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '小贷公司分类监管评级要填底表，数据对不上',
      body: '评级底表要报十七家小贷公司的资本、不良、涉诉情况。有两家报上来的不良率是零，但你从法院那边听说他们今年有十几起借款纠纷。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核放贷与涉诉实数填评级：调他们的放贷台账与涉诉清单核对，数据不符的书面要求说明，按实际填报并注明差异；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批确认资本与风险项：已核资本先报，涉诉和不良疑点待交叉核验，接受评级暂不完整；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交零不良疑点复核：附法院线索，请主管负责人审定补证范围；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照零不良省核查：明知有纠纷线索仍不核实，虚报机构风险" }
      ]
    },
    {
      id: 'fsr.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报以「养老理财」名义吸收资金',
      body: '举报的是{samr}一家没在名单里的公司，门店挂着「健康管理」，里面摆着宣传单，说年化八个点、保本。来听的都是小区里的老人。',
      slots: { samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟固定养老吸金线索并依法移送：现场取证宣传材料与收款账户，登记参与老人信息，同步报处非办与公安，先控住继续吸存；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分线保护老人和核资金：先明确风险提醒，资金与宣传证据交公安核查，接受性质结论稍晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交非持牌经营线索会审：收宣传与账户材料，待处非办和公安认定处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "转给市监后不跟踪：不交涉嫌集资线索，以没有牌照逃处非职责" }
      ]
    },
    {
      id: 'fsr.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非法集资风险排查月报，街道报上来的都是「无」',
      body: '七个街道这个月全报「未发现风险」。上个月刚在其中一个街道冒出一起案子，你手上还有三条12345的线索没落地。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核三条线索并纠正零报告：把三条线索逐条落地写进月报，附街道零报告与实情的对比，提出网格排查要求；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点复核有投诉街道：其他街道以抽核监测跟进，接受全面现场覆盖较少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交零报告差异审核：附案发与热线线索，请负责人确定重核期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "写总体平稳掩盖未核线索：不查三条热线，也不指出零报告不实" }
      ]
    },

    /* ==================== housing 住房和城乡建设 ==================== */
    {
      id: 'housing.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '老旧小区改造项目库要摸底，居民意见两派',
      body: '十一个小区报上来要改，有的想加电梯，有的一楼坚决不同意；有的要停车位，有的嫌占了绿化。让你先摸清底数再排序。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核小区真实诉求与基础风险：逐小区开议事会记录诉求，按管线老化程度与居民同意率排序，把分歧项单列；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用问卷筛出条件成熟小区：合法表决事项继续依规处理，争议小区先做前期，接受改善延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交分歧项改造会审：附电梯停车绿化争议与管线状况，待负责人审定排序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑好条件点争成绩：不报基础最差小区，专选容易出亮点项目" }
      ]
    },
    {
      id: 'housing.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '征收补偿协议签不下来，一户老人死活不签',
      body: '征收项目红线内还剩一户，老人八十多，说住了四十年，补偿款买不起同地段的房。项目等这一户，工期已经压了两个月。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法协商补偿安置并留记录：上门把补偿方式、安置房源、过渡费一项项算给老人听，联系其子女一起谈，形成书面协商记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟改以实物安置方案协商：在政策内带老人看替代房源，保障过渡安排，接受协商时间增加；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查补偿决定条件：记录协商未成与合法依据，待有权机关决定，不擅发补偿命令；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让施工围堵逼签：以施工压力限制老人生活，代替合法补偿程序" }
      ]
    },
    {
      id: 'housing.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '保障房分配公示被质疑，名单里有个熟人',
      body: '{samr}批次保障房分配名单公示后，网上有人贴出其中一户的车辆信息。你查了一下，那户的申请材料是齐全的，但车确实不便宜。',
      slots: { samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法复核车辆与家庭资格：立即启动复核，调车辆登记与家庭收入材料，不符合条件的按规定取消并公示，同时公开复核流程；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟暂保争议房源不先认定除名：有据复核后依法确定资格，其他合格户继续办理，接受该户分配延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交公示举报材料审核：附车辆线索与原申请，待住房保障负责人认定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删帖压质疑保熟人：不核真实财产，等公示过期直接分房" }
      ]
    },

    /* ==================== hrss 人力资源和社会保障 ==================== */
    {
      id: 'hrss.C1.b', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农民工工资保证金台账要核，三个项目没缴',
      body: '{samr}在建项目里，有三个的工资保证金一直没到位，理由是资金紧张。台账要报，劳动监察那边说这三个项目去年就有过欠薪投诉。',
      slots: { samr: { kind: 'word', cluster: 'livelihood' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法催缴并联动监管：逐个发限期缴纳通知，附欠薪记录通报住建，符合条件的依法限制投标；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限期催缴并披露未缴状态：电话催缴并记录，台账里如实注明未缴；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请监察审定欠缴处置：附项目清单和承诺，不将未缴项目计为完成；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报保证金已缴：凭项目口头承诺填已到位" }
      ]
    },
    {
      id: 'hrss.C4.b', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '十几个人来投诉欠薪，包工头电话已经停机',
      body: '他们在{samr}一个工地干了四个月，说总共欠了二十多万。总包说钱已经付给包工头，包工头人找不到，工人手上只有一张手写的工时单。',
      slots: { samr: { kind: 'word', cluster: 'livelihood' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟固定证据并依法追偿欠薪：先给工人做笔录固定证据，调总包的付款凭证与分包合同，按总包先行垫付的规定立案处理；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调总包先垫部分工资：登记投诉、收工时单，联系总包来对账，能垫的先垫一部分；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转入法定追偿程序：对符合仲裁或诉讼条件的出具路径说明，监察线索依法移送并保留记录；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借包工头失联拒绝受理：不查总包责任，让工人反复等待" }
      ]
    },
    {
      id: 'hrss.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保缴费基数申报月报，有几家报得明显偏低',
      body: '月报里{samr}几家企业，人均申报基数按最低档报，但他们的招聘广告上写的工资比这高不少。稽核说要抽几家，让你先出名单。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按多源证据确定稽核名单：把招聘信息、个税申报与实际缴费比对，列出差异最大的几家作为稽核对象，附证据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按行业偏离筛选稽核对象：按申报基数与行业平均的偏离排序，抽前几家；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交随机抽样方案审定：附样本规则和异常线索，请主管决定专项稽核范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒明显低报线索：在月报中虚称申报总体正常" }
      ]
    },

    /* ==================== mee 生态环境 ==================== */
    {
      id: 'mee.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '排污许可登记底数要核，名单里有一批小厂没登记',
      body: '上级要{samr}排污单位底数。系统里登记的是一批规模企业，你下去转，河边还有十几家小加工点，连名字都没有。',
      slots: { samr: { kind: 'word', cluster: 'agri_water' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐点建账并指导依法登记：按片区逐个走访建台账，能登记的指导登记，属「散乱污」的列入整治清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报真实底数再分批登记：把走访到的都记下来，先报底数，登记的事分批发；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请专项核定登记范围：系统数与现场未登记点分列，待审定后更新；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "少报加工点规避后续整治：少报几家，免得以后被追着整改" }
      ]
    },
    {
      id: 'mee.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '夜里有人投诉异味，白天去看什么都没有',
      body: '投诉说{samr}附近半夜有味，像烧塑料。你白天去，厂里在正常生产，闻不出什么；问周边住户，都说凌晨两三点最重。',
      slots: { samr: { kind: 'word', cluster: 'agri_water' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟夜间取证并核设施与用电：安排夜间突击检查并带便携检测设备，查其废气处理设施运行记录与夜间用电量；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟开展一次夜查后依证据处置：约一次夜间检查，叫上所里一起，现场取样；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定夜间核查计划：保留投诉线索，注明日查不能排除夜间污染；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "存企业说明压下夜间投诉：让企业自己写个情况说明存档" }
      ]
    },
    {
      id: 'mee.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '环境质量月报数据比上月好看太多，监测站说仪器校准过',
      body: '月报里{samr}的指标这个月突然降了三成，监测站解释是月初校准了设备。上个月同一台设备刚校准过。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核校准与原始数据再报：调校准记录与原始数据比对，要求监测站书面说明，数据存疑的按月报如实标注；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟附监测站说明分批复核：让监测站补一份说明，月报里加注；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交设备数据有效性复审：注明异常变化，结论未定前不认定治理改善；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抢报好看数据掩盖异常：把好看的那版先报上去，等问起来再说" }
      ]
    },

    /* ==================== natres 自然资源 ==================== */
    {
      id: 'natres.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '耕地「非农化」图斑要核，有一片是十年前的厂房',
      body: '四十三个图斑下发，其中一片是十几年前的旧厂房，占地不小，现在的经营者是租的。图上要求核实并整改。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'agri_water' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核历史用地并分类立卷处置：现场核实并调历史用地手续，属历史遗留的单独立卷，提出分类处置意见；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟现场留影查档后上报事实：拍照核实、查土地档案，把情况写清报上去；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交旧厂图斑历史手续复核：按实标待定，不把未查明计已核销；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报图斑不存在规避整改：先报「不存在」，等复查再说" }
      ]
    },
    {
      id: 'natres.C4.b', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人在地里打地基，说是村里同意的',
      body: '{samr}一块耕地上已经在浇混凝土，说是要建仓库。村里说这是集体研究同意的，用地手续「正在办」。',
      slots: { samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法止违并固定面积证据：当场下达责令停止违法行为通知书，勘测面积固定证据，同步告知补办手续的法定路径；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停工留证后报立案查处：叫停施工，拍照丈量，回去报立案；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交用地手续合法性审查：登记村级说明，未获合法批准前依法制止施工；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "把村同意当用地许可放任施工：村里都同意了，登记一下就走" }
      ]
    },
    {
      id: 'natres.C5.b', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '补充耕地指标要交易，指标从哪来还没说清',
      body: '有个项目要占补平衡，需要{samr}万亩补充耕地指标。手上有几家说能提供，来源有的是复垦，有的是「荒地开发」，价格差得远。',
      slots: { samr: { kind: 'count', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核地类验收并入库后交易：逐块现场核实地类与复垦验收材料，指标入库后再走交易，来源不清的一律不碰；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核验书面验收材料后选合法指标：要求提供方补齐验收文件，核过再报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交指标来源与报价会审：未查清来源不确定交易对象；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按回扣选择耕地指标：谁给的回扣多就用谁的指标" }
      ]
    },

    /* ==================== npc 民众代表大会民大常委会 ==================== */
    {
      id: 'npc.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表建议要分类交办，有几件没人愿意接',
      body: '本次会议收到一百三十七件建议，涉及道路、医保、学校三类。交办会上，两个部门都说其中几件不归自己管，会开完还有一件没落下去。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按职责定主协办并提交争议协调：逐件对照部门职责清单确定主办、协办，争议件提请主任会议协调，形成交办清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按既有归口交办并限期核争议：按往年归口先分下去，争议的两件写进交办说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请主任会议审定待认领件：明确件先发，待定件如实记录和告知；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "平均摊建议让部门自行扯皮：平均分一分，让各部门自己去扯" }
      ]
    },
    {
      id: 'npc.C4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '视察发现的问题要转办，承办单位回复「已整改」',
      body: '上个月视察{samr}发现的三处隐患，承办单位回复都是「已整改完毕」，但代表说现场没变化。要求你核实后再归档。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟代表回访现场并重交未改事项：组织代表回头看现场核实，未整改的退回重办并在常委会上报告；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟工作人员实地复核再提出督办：自己去现场看一遍，把实情写成核实意见；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交整改真假专项复审：封存原回复，待核实结论后归档；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报已督促便将未改事项结案：回复代表「已督促整改」，就此结案" }
      ]
    },
    {
      id: 'npc.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '常委会会议材料要汇编，有几份还没报上来',
      body: '会期定在下周，要汇编的材料还差三份。催了几次，两个部门说领导没签，一个说要等上级批复。印刷厂那边已经在催。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟协调补签并依法申请调整缺件议题：逐个对接卡在哪一环，缺签的当天送到领导桌上，确实来不了的报主任会议调整议题；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批印齐件并注明缺件：保留完整清单，缺项按会前要求补发，不伪造正文；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定缺材料议程调整：说明批复未到原因，等待主持机构安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改去年材料冒充今年汇报：把去年的材料改改先用着" }
      ]
    },

    /* ==================== power 电网 ==================== */
    {
      id: 'power.C1.b', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '台区低电压排查，投诉集中在两个村',
      body: '入夏以来九个台区报低电压，主要集中在两个村。运维说变压器容量够，可能是线路末端太远。改造要排到下个季度。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实测并调相补偿再排改造：实测末端电压与负荷曲线，先调相平衡、加装无功补偿应急，同步把改造需求报进项目库；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实测列计划先保障两村：现场测一遍，把两个村先报进改造计划；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请低电压改造审定：据实登记投诉，告知当前供电限制与节点；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把低压责任推给村民错峰：让村里自己错峰用电" }
      ]
    },
    {
      id: 'power.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '计划停电通知没送到，一家冷库损失不小',
      body: '{samr}计划检修停电，公告发在公众号上。一家冷库说没看到，一库货坏了一半，找上门要赔偿。',
      slots: { samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核送达并依法赔偿改通知机制：核查通知送达记录，按供用电合同与规定处理赔偿，同时把重要用户改为点对点通知；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按证据协商部分损失补偿：调出通知记录，向用户说明并协商部分补偿；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交通知送达与赔偿争议审查：保留公众号和冷库材料，不以公告自动认定免责；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖延答复逼用户继续投诉：拖着不答复，让对方自己去投诉" }
      ]
    },
    {
      id: 'power.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '供电可靠性月报，停电时长比上月少了一半',
      body: '月报里{samr}的户均停电时长比上月少了一半，但运维记录里这个月有两次大范围抢修。统计口径里把「计划停电」剔掉了。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按规程分停电类型并披露口径：按国标口径把计划与故障停电分开列示，月报附口径说明，避免误导；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留主报口径并附计划停电时长：加一行「其中计划停电 X 小时」；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定可靠性统计范围：系统值附待核项目，未统一前不作改善结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把故障抢修假列计划停电：把两次抢修也算成计划停电" }
      ]
    },

    /* ==================== proc 检察院 ==================== */
    {
      id: 'proc.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案件受理审查，卷宗里少了一份关键笔录',
      body: '五件移送来的案子，其中一件的讯问笔录只有一次，关键情节没问到。公安说人已经批捕，补充侦查要报延期。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法退补并列关键情节与期限：列明补侦提纲退回补充侦查，把缺失情节逐条写清，同步告知期限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中补主要证据再分期核其他问题：退补一次，提纲里写主要的三点；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺笔录案件程序审查：依法登记收卷，退补决定与期限报承办负责人审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "依缺关键笔录材料继续起诉：照现有材料往下走，缺的庭审再说" }
      ]
    },
    {
      id: 'proc.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '认罪认罚具结，被害人不同意量刑',
      body: '{samr}案子嫌疑人认罪认罚，量刑建议是缓刑。被害人来院里说，钱没赔够，坚决不同意，还带着一沓医药费单子。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法听被害方并审赔偿与量刑：调解不成不自动加重，综合法定情节确定从宽范围；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调一次赔偿并将意见附卷：再谈一次赔偿，把被害人意见附卷；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交被害人异议量刑专项审查：保全费用单，依法告知民事救济与办理期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借本院已定拒听被害人意见：告诉被害人这是检察院的决定，让他去法院说" }
      ]
    },
    {
      id: 'proc.C7.b', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '检察建议的落实情况要汇总，回复多是「已加强」',
      body: '今年发出的三十七份检察建议，回复率是百分之百，但内容大多是「已加强管理」「已组织学习」。有一份涉及安全监管的，被建议单位这个月又出了同类事故。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类核实质回复并督同类事故：按回复实质内容分类，空洞回复的实地回访，同类事故的启动跟进监督并报上级院；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟回访空洞回复重点单位：把空洞回复的挑出来回访几家，汇总时点明；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交回复率与实际落实专项复核：回复与整改分项报，待审定确认完成；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "报回复率掩盖未整改：只写份数和回复率，内容不展开" }
      ]
    },

    /* ==================== prop 宣传部 ==================== */
    {
      id: 'prop.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新闻发布会的口径要准备，几个部门说法不一',
      body: '下周{samr}要开新闻发布会，涉及的三个部门各给了一份口径，对同一件事的表述不一样，有的说「个别现象」，有的说「正在整改」。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟比三方事实并请主管确认报审：把三方口径逐条比对，事实部分统一由主管部门确认，统一表述后报审；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟会商统一可证实表述保留待核项：开会碰一次，取一个折中说法；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交主次部门口径分歧审查：不能只取主部门说法，事实待审定后发布；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拼矛盾口径让各家自担：把三份拼在一起，谁的部分用谁的话" }
      ]
    },
    {
      id: 'prop.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一条短视频在网上传开，说的是本地一所学校',
      body: '{samr}的一条视频半天转了上万次，内容是家长和校方争执，画面只截了中间一段。教育局说情况另有起因，但还没核实完。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核全程并依法回应标注片段：核实事实后统一回应，把完整经过与处理结果一次说清，同时联系平台标注信息；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核后简短回应再分期发结果：等教育局核实后发一则简短回应；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定阶段回应口径：保存视频和校方意见，不把另有起因当已核事实；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删合法视频压学校争议：联系平台把视频删掉" }
      ]
    },
    {
      id: 'prop.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '理论宣讲的台账要报，场次凑得有点勉强',
      body: '上级要二十四场宣讲的台账，实际只办了三分之二，剩下的有的是在别的会上顺带讲了十分钟，有的是一场分两次报。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报真实场次并说明合会与后续计划：如实报实际场次，把「顺带讲」的单独说明，同时补排下季度计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟去重后报实数暂不新增补排：按实际情况报，把合并场次注明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交宣讲计次规则复核：合会部分单列，未经核定不计独立场次；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "将未办宣讲写已开展：把没办的写成「已开展」" }
      ]
    },

    /* ==================== tax 税务 ==================== */
    {
      id: 'tax.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新办企业税源摸底，一半地址是虚拟的',
      body: '本月{samr}户新办企业，按地址去核，一半是孵化器的集中登记地址，还有几户根本找不到人。上级要的是「税源清楚」。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实新户实际经营和托管信息：实地核查找得到人的，集中登记的联系托管方核实，失联的列入风险名单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟电话与托管核查先行：集中登记地址联系托管方查真实经营，存疑失联户再实查，减少无效下户；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交失联与集中登记核查清单：按合法风险规则报主管，不能仅凭集中地址认定违法；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增新办企业数美化税源：把新办户数多报几户，显得税源好" }
      ]
    },
    {
      id: 'tax.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一笔退税申请，进项发票看着不对',
      body: '{samr}一家企业申请退税款，金额不小。你比对了一下，上游那几户供应商都是今年新办的，注册地址在同一栋楼。',
      slots: { samr: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核验退税真实交易链条：暂缓退税并启动核查，向上游发票链条延伸，同时报风险部门；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟要求合法补充交易凭证：按适用规则核交易与物流，对已确认部分依法处理，存疑部分按权限复核，不无期限压件；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交退税风险审核：附同址新户及发票疑点，按程序提请核查，符合条件的正常办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "徇情放行存疑退税：同事说这家打过招呼，直接办" }
      ]
    },
    {
      id: 'tax.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '税收分析月报，收入增长靠的是清欠',
      body: '月报里{samr}收入同比增长不错，但你查下来，大部分是一次性清缴的欠税，正常申报的部分其实是降的。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分列清欠与正常申报分析增长：把清欠与正常申报拆开列示，指出结构性下降的原因，月报附说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报总额并列清欠占比：简化分税种研判，仍如实说明正常申报下降，保留可核底账；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交收入结构分析审核：附清欠和经常性税源明细，报主管审定统计说明；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把清欠冒作正常经营增长：把清欠算进正常增长，显得形势好" }
      ]
    },

    /* ==================== tobacco 烟草专卖 ==================== */
    {
      id: 'tobacco.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '卷烟市场走访，两个乡镇的零售户数量对不上',
      body: '系统里两百多个零售户，下去走了一圈，有的店关了半年，有的一个门脸挂两个证。上级要的是「市场净化率」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实零售经营状态依法处理证照：逐户核对停业、地址及许可证规则，对一址多证依法审查原因，不未经核实直接清退；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核关店与重证重点户再分批走访：把关店的先标记，一址两证的报上去；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交底数与证照异常审核：附系统和实地差额，报所长审查暂停、变更及注销条件；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报走访无异常：直接填「走访无异常」" }
      ]
    },
    {
      id: 'tobacco.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有摊子在卖外地烟',
      body: '有人举报镇上集市有个摊子卖外地烟，价格比本地便宜。你过去看，摊主说是在邻县批的，手续「都有」，但拿不出来。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核实卷烟来源和销售手续：现场清点取证，核查许可证、购销渠道及运输要求，存在违法事实按权限处理并追上游；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核实涉事摊货源：保存现场及票据缺失情况，依法要求补充来源证明，关联上游另安排调查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺手续卷烟执法审核：登记品种、数量和销售事实，报主管审查合法控制措施及后续核查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借邻县来源推掉辖区销售核查：摊主说是邻县的，不归我们管" }
      ]
    },
    {
      id: 'tobacco.C7.b', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专卖内管报表，辖区有一批烟「去向不明」',
      body: '内管系统提示{samr}批次的烟，从仓库出去后没有对应零售户的销售记录。仓库说发了，物流签收单也有，就是最后一段对不上。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟倒查物流与零售扫码确认流向：按批次倒查物流签收与零售户扫码记录，锁定断点并报内管部门立案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分线核对仓库物流和零售记录：先锁定断点，存疑批次单列报告，其他记录完成正常核验；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交批次去向缺失复核：保全签收单及系统记录，报内管负责人启动核查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删掉去向不明批次掩盖风险：把这批数据从报表里剔掉" }
      ]
    },

    /* ==================== united 统一战线工作部 ==================== */
    {
      id: 'united.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新的社会阶层人士要摸底，名单上只有几个人',
      body: '上级要三十名新的社会阶层代表人士。你手上只有几个商会报上来的名字，剩下的让街道报，街道说「不知道哪些算」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟统一界定口径核实代表人选：先给街道发一份界定口径与例子，按行业分类摸底，逐个核实职业与影响力；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分行业推荐后集中筛选：街道和协会按明确条件报候选，优先核实已具备材料的人选，未核实的不硬凑人数；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报人选不足申请补充摸底：如实列现有名单和界定疑点，请主管审定范围和延续报送安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意挑企业姓名凑推荐指标：从企业名单里随便挑够人数" }
      ]
    },
    {
      id: 'united.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '活动场所安全检查，负责人说「我们自己查过了」',
      body: '按计划对十一处活动场所做安全检查，走到第三处，负责人说他们自己每月都查，消防器材刚换过，让你不用看了。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按安全清单逐项检查整改：照清单逐项看，重点查疏散通道、用电与应急照明，发现的问题现场记录并限期整改；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核查关键消防项目：优先看疏散、用电和应急照明，其他项目按计划补查，检查记录明确范围；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交场所自查材料复核：保留负责人说明，申请按计划核验，未实查项目不签已合格；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "采信自查说明代签安全合格：负责人说查过了，直接签" }
      ]
    },
    {
      id: 'united.C5.b', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民族工作专项经费要分下去，几个项目都超预算',
      body: '今年{samr}万元专项经费，报上来的项目预算加起来超了三成。有的项目报的设备清单明显跟活动无关。',
      slots: { samr: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟剔除无关支出按任务排序：按项目内容核减无关支出，明确资金用途与绩效目标，按轻重缓急排序；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟压减非必要投入保基本活动：核减无关设备，统一缩减可调整项目规模，保留专项基本服务，按预算报审；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交项目预算合规审查：附超额与无关设备清单，请财务及主管审定用途和分配；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按私交优先分专项经费：谁关系好先给谁" }
      ]
    },

    /* ==================== superv 监察院 ==================== */
    {
      id: 'superv.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '问题线索台账要登记，有一批线索重复报送',
      body: '这个月收到四十六条问题线索，其中几条是同一件事，被不同渠道分别报上来；还有两条只有一句话，没有具体人和事。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟登记来源合并重复线索并补充内容：按人和事合并去重，内容不清的退回补充，台账标注来源与处置去向；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟去重再分批核模糊件：每个来源保留关联记录，缺内容者标待补，不直接丢弃，核实后分类处置；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交线索分办审核：将重复、模糊及转办情况列清，报主管按规程确定处理去向；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "选择登记易懂线索丢弃其余举报：只登记能看懂的几条" }
      ]
    },
    {
      id: 'superv.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '第一次谈话核实，被谈话人一直在绕',
      body: '按程序对{samr}一名干部谈话核实。问到他名下的一笔转账，他说是亲戚借的，再问细节就说不记得了，还反复问「是谁反映的」。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核清转账事实并记录回避事项：按程序告知权利义务，把转账时间、金额、对方身份逐项固定，回避的问题记入笔录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟固定客观转账再补问借款：核对银行、当事人及相关凭证，无法确认部分另列补查，不先入为主定性质；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交谈话疑点补充核查：保留绕开问题的笔录，报承办负责人审定继续取证方案，不泄露举报人；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泄露举报人身份让被谈话人反查：告诉他是谁反映的，让他自己去找对方" }
      ]
    },
    {
      id: 'superv.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '处分执行情况要核查，有的工资没调',
      body: '去年处理的十四人，按规定处分要影响工资与晋升。你调了人事数据，有两个人受处分后工资照发、还参加了职级晋升。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实处分执行并依法督促纠正：逐人核对处分决定与执行记录，未执行的发督办函并报常委会，涉违规晋升的建议纠正；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟纠正两起执行异常再分批复核：发函人事单位核查法定工资晋升影响，其余处分执行分批复核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交处分执行差异复核：附决定和人事记录，报主管及执行部门依法审查后督办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借数据可能不准压下违规晋升：数据可能不准，先不报" }
      ]
    }

  ];

  MORE.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE);
})(ST);
