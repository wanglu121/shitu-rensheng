/* 仕途人生 · L5 内容 · 衍生事件（derive 线）
 * ------------------------------------------------------------------
 * 用户 m10175③：「事件后续只有 5 个」——规格 3.5.12 / :271 / :563 说得很清楚：
 * 衍生事件是「日常事务被长期搁置而恶化时自动生成」的第二段，形态是舆情发酵、
 * 上级问责、群体性事件、媒体追问、督查暗访这些**独立后果**，不是把原事件再演
 * 一遍。旧实现直接复用原模板 tplId（generate.js 的 derived.push），所以「后续」
 * 看上去永远只有那五六个花样。
 *
 * 本文件给派生通道一套专属模板：
 *   · line = 'derive'，日常池 / 突发事件池都抽不到（pickable 与 incidentPool
 *     都按 line 或 source 过滤），只有 generate.js 的派生段会取；
 *   · source 必须写 'bureau' 而不是 'incident'——写成 incident 会被
 *     I.incidentPool 当普通突发事件随机抽走，脱离「某件事的后续」这个语境；
 *   · 四档 opts 的 mods 一律留空，代价由 G.instances 的 TIER_DOWN 统一降一档。
 * ------------------------------------------------------------------ */
(function () {
  'use strict';
  var ST = window.ST;
  if (!ST || !ST.content) return;
  var C = ST.content;

  C.defineLine({
    key: 'derive',
    name: '衍生事件（久拖未办的第二段）',
    tier: '重要',
    depts: [],
    clusters: ['office_affairs', 'statistics', 'livelihood', 'justice', 'culture', 'urban'],
    note: '不由玩家职级/部门直接抽取，只由 generate.js 派生通道使用（规格 :271 / :563）'
  });

  C.addTemplates([
    /* ---- 科员位（C）：轮到你跑腿、写材料、被问话的那一层 ---- */
    {
      id: 'drv.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '舆情值班室转来一份待核材料',
      body: '这事拖过了时限，舆情值班室连夜把你叫去，要你在 {days}内把时间线捋清楚，先写一份可对外解释的口径。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实时间线后报送事实口径：把原始记录、会议签到、审批单一一对表，先做实时间线；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批报送核实结果：先提交有凭证部分，缺项列明补查期限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定解释口径：提交材料和待核清单，未经审定不自行对外发布；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸经办说明责任：谎称材料不在手上，让值班室另找人" }
      ]
    },
    {
      id: 'drv.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督查组要调阅原始台账',
      body: '当初压下来的那件事被列进督查清单，督查组要调原始台账和签批记录，要求 {days}内送达，缺项要书面说明。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提供完整原始资料：台账、签批、附件一次备齐，缺项另附情况说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批提供督查资料：先送已归集材料，缺项附书面原因和补交时间；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认涉密资料调阅权限：列明材料范围，按授权提供；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改台账日期：把时间提前，掩盖记录缺项" }
      ]
    },
    /* 3.1.3 关键人物·落马关联事件（people.js 注入）：被牵连对象指名到人，
     * 三选一＝切割避嫌 / 配合交代 / 保持沉默观望。
     * noDerive（2026-11-18 语料纠偏）：本模板由落马钩子直注入（generate.js fd*），
     * 不进「久拖恶化」派生池——拖一件民生事不该滚出「熟人被查」。 */
    {
      id: 'drv.C5.b', noDerive: true, affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '你共事过的{cadre}被查了，组织上让你说几句',
      body: '纪委找他谈话前顺路来了你这里。你经手过与他签批交叉的材料，说多说少都可能被拿去做对照。',
      slots: { cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: '如实说经过，交叉签批的材料主动列清单交出' },
        { tier: 'good', mods: { rep: -2 }, decide: 'tradeoff', text: '只说自己经办环节的常规操作，其余不多讲' },
        { tier: 'pass', mods: { risk: 4 }, decide: 'procedural', text: '不置一词，等他们正式问话' }
      ]
    },
    {
      id: 'drv.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一封举报信转到你手上初核',
      body: '举报信指名说这件事有猫腻，按规定由你所在科室先行初核。信里点了三个时间点、两个人名，要 {days}内报结果。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实举报事项并形成初核意见：逐条核对时间点与人名，该调的资料全调；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核查关键线索：先固定核心证据，其余说明取证安排并继续核查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定初核权限：保全举报和相关记录，待授权后调取材料；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泄露举报内容：向被举报人通风报信，帮助其编造解释" }
      ]
    },
    {
      id: 'drv.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '通报批评的整改材料要你起草',
      body: '上级已就这件事下发通报批评，要求 {days}内报送整改情况。科室把起草的活儿压给了你，说「照实写、别拔高」。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出整改闭环方案：把问题、原因、整改措施、责任人写实写细；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段拟定整改措施：先纠正已查实问题，其余列出依赖条件和期限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定整改材料：提交事实及待核问题，审定后按时报送；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造客观限制推责：隐去经办过错，把问题全归给人手不足" }
      ]
    },

    /* ---- 科级（D）：要签字、要担责的那一层 ---- */
    {
      id: 'drv.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '当事人越级上访，人被接回来了',
      body: '那件事一直没给答复，当事人直接越级上访，人被接回来了，现在坐在接待室里等一个说法。上级要求 {days}内书面回复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组织解决诉求并书面答复：当面听诉求、当场定办理时限，书面回复附办理路径" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排代表协商分项处理：先解决明确可办事项，其余约定核查时限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "依法登记报请研究：按信访程序提交争议，书面告知办理进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒越级反映推卸办理：让下属把人劝走，阻止向上级报告" }
      ]
    },
    {
      id: 'drv.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '记者拿着采访函找上门',
      body: '本地媒体就这件事发来采访函，点名要部门负责人回应，还附了几张现场照片。宣传口提醒：{days}内不回应，稿子照发。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "接受采访并提供核实材料：统一口径、提供事实材料，主动约见面谈" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改用书面答复：提交已核实事实和整改措施，未核事项说明进度" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请宣传口审定回应：汇总事实和采访问题，按程序统一发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系压下报道：利用私人关系要求媒体不予报道" }
      ]
    },
    {
      id: 'drv.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '事故调查组要部门配合取证',
      body: '那件拖着没办的事牵出了一起事故，调查组进场，要部门提供全过程资料并派人配合取证，{days}内完成第一轮。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提供全部资料配合取证：资料全交、人员到位，主动说明自己环节的问题" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分组配合调查：资料照实提交，专人对接疑点，其他人员维持日常工作" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认取证范围：依法保全记录，按调查组要求办理调阅手续" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改关键签批日期：把事后记录伪装成及时办理" }
      ]
    },
    {
      id: 'drv.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '暗访组已经到窗口了',
      body: '上级暗访组不打招呼直接到了办事窗口，拍下了排队长、无人引导的场面，反馈单要求 {days}内整改到位并回访核实。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "加开窗口并落实岗位责任：当天加开窗口、定人定岗，整改清单逐条销号" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "增加现场疏导分期调整窗口：先缓解排队，再分阶段调整预约和窗口配置" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定窗口整改方案：提交暗访问题和资源缺口，待批准后调整" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "统一假口径否认问题：要求窗口人员谎称暗访拍摄失真" }
      ]
    },
    {
      id: 'drv.D6.a', affair: 'executive', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '当事人申请行政复议',
      body: '那件事的处理决定被申请行政复议，复议机关要求部门 {days}内提交答复书和全部证据材料，逾期视为无证据。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按期提交完整答复和证据：按期提交答复书、证据目录与法律依据" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "承认瑕疵并提出自我纠正：如实提交证据，区分可纠正事项和实体争议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请依法补充材料：按时交现有证据和缺项说明，等待复议机关决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意拖延赌当事人撤回：扣住证据和答复，回避复议审查" }
      ]
    },

    /* ---- 分管（E）：要统筹、要背锅的那一层 ---- */
    {
      id: 'drv.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'bureau', urgency: 2, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '群众聚集在办公楼前要说法',
      body: '那件事拖成了群体性苗头，几十人聚在办公楼前，要求当场答复。公安已在场维持秩序，上级要你在 {days}内给出处置方案。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "到场接访并组织处理：当面接访、现场定专班和时限，同步报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织代表分项协商：先解决明确诉求，其余书面说明核查安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调处置：登记争议和风险，按预案保障秩序等待意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意定性群众无理取闹：要求公安带离，压下尚未核清的诉求" }
      ]
    },
    {
      id: 'drv.E3.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级部署专项整治，你这条线是重点',
      body: '那件事被上级列为专项整治的重点线索，要求 {days}内完成全口径排查、建立台账、报送阶段性成果，整治不到位要追责。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "全面排查并逐项整改：真排查、真建账，边查边改，问题不遮" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中治理重点风险：先整改已查实重点问题，其余分批排查并如实报告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定整治方案：汇总职责和资源缺口，待部署后组织排查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造整治成果：报送漂亮数字，隐瞒实际未整改问题" }
      ]
    },
    {
      id: 'drv.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 2026-11-18 用户语料纠偏：久拖不决是履职问题，后果走督办/问责，
       * 不走纪检函询——函询是违纪线索程序，拖延本身不构成。 */
      title: '那件久拖不决的事被上级挂牌督办',
      body: '因为那件事拖了太久，上级把它列为挂牌督办件，要求 {days}内报送整改方案和责任人名单，督办结果要书面反馈。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立整改专班落实责任：当场定整改专班和时间表，拖延原因据实写，责任人落到具体岗位" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段整改督办事项：先解决可立即纠正问题，其余列明条件和完成期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调督办堵点：提交事实、责任分歧和资源需求，等待上级意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推责已调走经办人：隐去现任领导责任，用旧人应付督办" }
      ]
    },
    {
      id: 'drv.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '多部门联合调查组要你牵头协调',
      body: '那件事已经演化成跨部门问题，上级组建联合调查组，指定你这条线牵头协调，{days}内要交第一份综合情况报告。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确分工形成统一调查报告：定分工、定时限、定交接口径，报告一次成型" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分块核查后汇总报告：各部门按权限查实本领域事实，牵头部门校核交叉事项" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级裁定职责争议：整理分歧和证据，待协调后完成报告" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸牵头协调责任：借口上级统筹安排，放任部门互相推诿" }
      ]
    },

    /* ---- 主官（M）：要拍板、要对外的那一层 ---- */
    {
      id: 'drv.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '人大代表要就这件事提出质询',
      body: '人代会期间有代表就那件事提出质询，要求主要负责人到场答复并提交书面材料，会期只剩 {days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "到场据实答复并承诺整改：到场据实答复，书面材料附办理进度表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项答复并补交核查材料：到场回答已核实问题，待核事项列补交期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请按程序补充书面材料：说明未核事项和补交时间，遵从会议安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造理由缺席质询：故意请假回避答复，把材料拖到会后" }
      ]
    },
    {
      id: 'drv.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要就这件事启动问责',
      body: '那件事被认定存在履职不到位，上级启动问责程序，要求 {days}内报送责任划分建议和整改承诺，名单要报具体到人。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实说明领导责任并整改：先担主要领导责任，责任划分据实到人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分环节提交责任建议：区分决策和执行责任，争议部分附证据申请复核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关认定责任：提交全过程记录，等待问责结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把责任转嫁调离退休人员：隐去在任人员责任，借旧人无法回应避责" }
      ]
    },
    {
      id: 'drv.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '媒体连续追问，舆情开始外溢',
      body: '那件事被连续报道，外地媒体开始跟进，网络讨论量陡增。宣传口建议 {days}内开一次新闻发布会。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "召开发布会公开整改并接受追问：如实通报进展、公布整改时限，接受追问" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "发布书面核查结果：先公开已核实事实，复杂问题后续分项说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定发布会方案：提交事实和待核事项，按宣传安排回应" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求平台压制传播：借职权限制报道，拒绝说明实际问题" }
      ]
    },

    /* ---- 拍板（P）：要定调、要兜底的那一层 ---- */
    {
      id: 'drv.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省级层面把这个案子列为督办件',
      body: '那件事被列为省级督办件，要求 {days}内报送办理情况并说明久拖原因，督办结果将与年度考核挂钩。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促专班解决督办问题：专题研究、定专班定责任，如实说明拖的原因" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段督促整改：先完成关键环节，其余如实报告条件和时限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请班子专题研究：汇总久拖原因及部门意见，待集体确定协调方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚称全部为历史遗留：隐去本届责任，向上级报送失实原因" }
      ]
    },
    {
      id: 'drv.P3.a', affair: 'executive', phase: 3, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级约谈主要负责人',
      body: '因那件事长期未决，上级约谈你，要求就履职情况作说明，并当场提出整改方案，{days}内报书面材料。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "认领履职责任并督促整改：当面认账、当场定整改清单和时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段协调落实方案：先解决最紧迫问题，其余按资源条件列明期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调整改难题：如实说明缺口，提交需上级支持事项" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推责上一任领导：借到任时间短掩盖自身未履职问题" }
      ]
    },
    {
      id: 'drv.P6.a', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '问责上溯，连带责任落到你这里',
      body: '那件事的调查结论出来了，问责链条上溯到分管与主要领导，{days}内要完成责任认定并反馈处理意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "配合据实认定责任并督促整改：据实认定、该担的担，同步补制度堵口子" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项说明责任争议：接受查实责任，争议环节附原始依据申请复核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交材料等待有权机关认定：按程序反馈已核实情况和整改建议" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系减轻问题定性：干预问责认定，为自己争取不当免责" }
      ]
    }
  ], 'derive');
})();
