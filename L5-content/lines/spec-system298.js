/* ============================================================================
 * L5-content/lines/spec-system298.js —— 非政府部门条线体系/制度视角模板（#298③）
 * ----------------------------------------------------------------------------
 * 2026-11-25 用户口径：上轮 A 方案给政府部门补了体系视角，非政府部门
 * （党委口/人大/法检监）也要按体系和制度补。
 * 覆盖 8 条线 × 2 张（M 正职制度体系 + P 主席制度设计）= 16 张。
 *
 * 分层口径（用户「忠于设定」）：
 *   M 看本系统的制度体系怎么建、机制怎么转；
 *   P 看制度方向怎么定、重大议题怎么把关。
 * 不加 bandGate：体系搭建是本系统正职本职，县/市/省各级都适用（与上轮政府部门条线同口径）。
 * id 避开主文件+-more扩展+gen 三方占用；顶层 title/body 写全（兼容校验器与工具）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ===================== org 组织部：干部与编制制度体系 ===================== */
    {
      id: 'org.M3.g', affair: 'executive', line: 'org', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '干部考察各说各话，选人得有统一标尺',
      body: '各科室报上来的考察材料，评价口径五花八门：同样一个人，有的写「敢担当」，有的写「不稳重」。选人用人不能靠印象，考察、评价、酝酿的规矩得成体系。部长要定这套制度。',
      slots: { subject: { kind: 'word', words: ['干部考察体系', '选人用人机制', '考察评价标尺', '干部酝酿规则', '实绩评价制度'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立实绩口碑意见统一考察制度：定统一考察标尺与酝酿程序：实绩、口碑、群众意见分列成项，全程留痕可倒查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一评价表再分期规范酝酿：先统一考察表与评价口径，程序逐步规范" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交各科评价差异会审：原始意见保留，按审定标准再作综合结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按声音大小选采干部评价：谁的声音大按谁的意见办" }
      ]
    },
    {
      id: 'org.P3.z', affair: 'deliberative', line: 'org', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '干部队伍断档，得从制度上谋长远',
      body: '一批骨干到了年龄线，年轻干部又接不上，几个关键岗位出现断档风险。干部队伍建设不能等缺人再补，年龄结构、专业结构、后备梯队得有个长远的制度安排。',
      slots: { subject: { kind: 'word', words: ['干部梯队制度', '队伍结构规划', '后备干部体系', '年轻干部培养机制', '干部长远建设'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促建立梯队规划与年度盘点：定干部队伍长期规划：梯次配备、后备库、轮岗锻炼一体设计，按年度盘点" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "做结构后备库再分期推进轮岗：先做结构分析与后备名单，规划逐步成形" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交队伍断档规划审议：现有岗位依程序补配，长远资源等审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借等待上级部署放任断档：等上面统一部署，本部先不动" }
      ]
    },

    /* ===================== polaff 政法委：执法司法监督制度 ===================== */
    {
      id: 'polaff.M3.h', affair: 'executive', line: 'polaff', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案件协调各说各理，得有个议事规矩',
      body: '重大疑难案件协调时，公安、检察、法院各讲各的程序，谁牵头、怎么议、议了算不算数，都没有明确规矩。协调变成扯皮，案子一拖再拖。执法司法衔接的制度要立起来。',
      slots: { subject: { kind: 'word', words: ['案件协调机制', '执法司法衔接', '议事规则', '疑难案件会商', '办案协同制度'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立程序会商与全程留痕规则：定会商议事规则：明确牵头、议题范围、决定效力与留痕，按程序协调不替代办案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "明确牵头记录再完善协调流程：先把牵头和记录定下来，规则逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交会商议题与效力范围审议：依现有法定程序办理个案，规则待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让催案者随意牵头定协调结论：谁急谁牵头，议完就算" }
      ]
    },
    {
      id: 'polaff.P3.z', affair: 'deliberative', line: 'polaff', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '干预司法的记录记了没人用，制度得硬起来',
      body: '干预司法、插手案件的记录报上来不少，但大多是记完归档、没有下文。记录制度若不接通处置和问责，就成了一纸空文。书记要把这套监督制度从「记」做到「用」。',
      slots: { subject: { kind: 'word', words: ['干预司法记录制度', '过问案件监督', '记录处置衔接', '执法监督机制', '问责联动制度'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促形成记录核查移送闭环：定记录—核查—处置闭环，定期汇总分析，该问责的移送，制度刚性立起来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "明确归口核查后分批处置：先明确记录的归口与核查责任，处置逐步跟进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审议记录核查计划：原始记录依规归档，处置由有权机关依法审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把记录与处置永久割裂免责：记录归记录，办案归办案" }
      ]
    },

    /* ===================== prop 宣传部：意识形态责任制 ===================== */
    {
      id: 'prop.M3.d', affair: 'executive', line: 'prop', phase: 3, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '意识形态责任挂在墙上，落实没人盯',
      body: '意识形态责任制文件发了，但各单位大多挂在墙上：谁负责、负什么责、出了问题怎么追，都没有具体的检查和问效。责任制要从文件落到日常运行。',
      slots: { subject: { kind: 'word', words: ['意识形态责任制', '责任落实机制', '阵地管理制度', '舆情研判制度', '责任考核体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立责任研判检查问责流程：定责任清单与研判、检查、问责流程，阵地管理落到岗到人，定期通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "明确责任与检查频次再完善问效：先明确责任清单与检查频次，机制逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交各单位自查与制度方案审议：未核实落实情况单列，不把汇总当验收" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把发文件当责任制已落实：文件发过就算落实" }
      ]
    },
    {
      id: 'prop.P3.z', affair: 'deliberative', line: 'prop', phase: 3, roles: ['P'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 2, decay: 1,   /* 舆情应对事项：拖延会升级，标易恶化（attrtagtest 口径） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '舆论引导临场发挥，得有制度底线',
      body: '遇到突发舆情，各单位临场应对、口径不一，有的抢先表态、有的迟迟不吭声。引导不能靠临场发挥，议题设置、口径审核、发布流程要有制度底线。',
      slots: { subject: { kind: 'word', words: ['舆论引导机制', '口径审核制度', '发布流程规范', '舆情应对预案', '议题设置制度'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促统一审核发布并演练响应：定统一审核与发布流程，明确分级响应和口径底线，预案常态化演练" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "明确审核发布职责再完善预案：先把审核与发布职责定清，预案逐步补齐" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审议突发回应流程：个案依法临时会商，常态底线待定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让先发者独担责任拒统筹：谁先说谁负责，部里不兜底" }
      ]
    },

    /* ===================== united 统战部：统一战线工作体系 ===================== */
    {
      id: 'united.M5.f', affair: 'executive', line: 'united', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统战对象信息各管一段，联系没成体系',
      body: '民主党派、工商联、无党派、新的社会阶层，各界别的信息散在不同科室，联系靠熟人、活动靠临时。统战工作要走制度化，就得先把对象和联系机制建起来。',
      slots: { subject: { kind: 'word', words: ['统战对象信息', '联系交友机制', '界别工作档案', '统战工作体系', '联谊交友制度'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立统一台账与分级联系制度：建统一台账与分级联系机制，明确界别责任人与活动制度，定期梳理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整合台账后分界别试点联系：先为主要界别明确联系人和定期沟通，其余逐步完善机制，减少全面铺开负担" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交统战联系机制审议：将现有对象信息、科室职责和活动需求列清，获审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "搁置台账推卸日常联系责任：仅在办活动时找熟人凑对象，长期不维护信息和反馈" }
      ]
    },
    {
      id: 'united.P3.z', affair: 'deliberative', line: 'united', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民营经济统战靠打招呼，机制得建起来',
      body: '服务民营经济靠的是临时打招呼、个别接待，企业反映的问题没有统一的收集与反馈渠道。统战要凝聚共识，得把常态沟通和问题解决的机制立住。',
      slots: { subject: { kind: 'word', words: ['民营经济统战机制', '政企沟通制度', '问题收集反馈', '亲清政商关系', '常态联系机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立亲清沟通与问题闭环机制：定常态沟通与问题闭环机制，收集、分办、反馈有章可循，守住亲清界限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建立统一沟通入口分步完善反馈：先收集并依法分办企业诉求，优先跟踪高频问题，其他制度逐步建立" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交常态沟通制度集体研究：报送职责边界、问题转办及反馈规则，审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "依私交替企业办事绕开制度：靠私人关系维系，不立规矩" }
      ]
    },

    /* ===================== npc 民大：立法与监督制度体系 ===================== */
    {
      id: 'npc.M3.z', affair: 'executive', line: 'npc', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '立法项目临时报，缺少通盘安排',
      body: '各口报来的立法项目零散，轻重缓急说不清，有的重复立项、有的急需的没人提。立法不能等项目上门，规划、调研、论证的程序要成体系。',
      slots: { subject: { kind: 'word', words: ['立法规划机制', '立法项目储备', '年度立法计划', '立项论证制度', '立法调研体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立论证调研与年度项目库：建立立法项目库与年度计划，立项先论证、调研先行，按轻重缓急排序列入" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "归集项目并统一论证门槛：先归集项目、明确论证要求，规划逐步成形" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交零散项目会审排序：先登记需求，按审定结果列计划" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按催促力度随意决定立法先后：谁催得紧先立谁的" }
      ]
    },
    {
      id: 'npc.P3.c', affair: 'deliberative', line: 'npc', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '预算监督看热闹，得盯到项目上去',
      body: '预算报告年年审，但审议多停留在数字增减，几个项目一分没动也没人追问。监督要真见效，得把审阅、询问、跟踪问效的制度建起来。',
      slots: { subject: { kind: 'word', words: ['预算监督机制', '跟踪问效制度', '审议询问规则', '项目绩效监督', '闭环监督体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促建立项目审议询问问效制度：定预算审议与跟踪问效规则，重点项目建立台账、按节点询问、结果公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "跟踪重点项目再推广监督规则：先挑重点项目跟踪，监督制度逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请主任会议审议预算监督安排：依法听报告并记录问题，后续措施待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把预算过会等同完成全部监督：预算过会就算监督到位" }
      ]
    },

    /* ===================== court 法院：审判监督与司法改革制度 ===================== */
    {
      id: 'court.M5.b', affair: 'executive', line: 'court', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案款管理靠人工盯，制度得补上',
      body: '执行案款进出的账册靠人工核对，暂存款躺着没人清理，廉政风险就藏在这些细节里。案款管理要从「靠人盯」变成「靠制度管」。',
      slots: { subject: { kind: 'word', words: ['案款管理制度', '执行款监管机制', '账册核对制度', '暂存款清理机制', '办案流程留痕'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立案款节点管控制度：建案款专户与节点核对制度，系统留痕、定期清理、异常预警，责任到岗" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行双人核账先行：先落实专户、双签核对和定期清理，系统预警分期建设，以人工成本换取较低初期投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金管理制度会审：汇总专户风险和岗位职责方案，报院务会议审定，暂不改变资金操作规则" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任案款自查自报：让经办一人管款一人核账，拒绝设置复核以包庇资金异常" }
      ]
    },
    {
      id: 'court.P3.c', affair: 'deliberative', line: 'court', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '司法改革各自试点，标准得统一',
      body: '各庭都在搞改革试点，繁简分流、庭审方式各有各的做法，经验没法推广、问题也看不清。改革要往下推，得先把评估和推广的机制立起来。',
      slots: { subject: { kind: 'word', words: ['司法改革推进机制', '试点评估制度', '改革经验推广', '统一裁判标准', '改革协同机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立统一改革评估机制：定试点评估与推广机制，统一标准、总结可复制经验，分步全院推开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留分庭试点并统一评估：允许做法差异，先以同一指标比较成效，待成熟后推广，接受短期模式不一致" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交试点总结待审议：收集各庭材料交改革会议研究，暂缓全院推广" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按报表成绩袒护试点：不评程序问题，只让各庭挑好看的成果申报并隐去失败经验" }
      ]
    },

    /* ===================== proc 检察院：法律监督制度体系 ===================== */
    {
      id: 'proc.M5.b', affair: 'executive', line: 'proc', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '法律监督靠个案推动，缺少常态机制',
      body: '立案监督、侦查监督多是办案中碰到才做，没形成常态的发现和纠正机制。监督要成体系，得把线索来源、审查程序、纠正反馈串成一条线。',
      slots: { subject: { kind: 'word', words: ['法律监督机制', '立案监督制度', '监督线索发现', '纠正反馈闭环', '侦查监督体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立法律监督线索审查反馈闭环：建监督线索发现与纠正反馈闭环，明确审查程序与跟踪问效，形成常态" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "明确线索归口再完善跟踪：先明确线索归口与反馈要求，机制逐步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交常态监督机制会审：依现有办案规范办理，制度和资源待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推监督责任给其他部门：监督是别的部门的事，检察院只管办案" }
      ]
    },
    {
      id: 'proc.P3.b', affair: 'deliberative', line: 'proc', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '检察建议发了没人理，刚性从哪来',
      body: '检察建议发出去，不少单位回一句「高度重视」就没了下文。建议要真管用，得有跟进、督促和必要的刚性，制度上不能只发不督。',
      slots: { subject: { kind: 'word', words: ['检察建议制度', '建议落实监督', '跟踪督促机制', '刚性约束设计', '类案监督体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促建立回复跟踪与依法升级机制：定建议发出—回复—跟踪—督促闭环，逾期不落实的按规定升级处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建回复台账再分批强化督促：先建回复台账与跟踪责任，刚性逐步加强" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请检委会审定建议跟进规则：原建议依规保管，未核落实不计完成" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把发建议等同落实完成：发了就是完成，落实不归我们管" }
      ]
    },

    /* ===================== superv 监察院：监察制度与协作机制 ===================== */
    {
      id: 'superv.M6.c', affair: 'executive', line: 'superv', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '问题线索转来转去，监督链条接不上',
      body: '问题线索在多个部门间转手，移交手续不齐、责任边界不清，有的线索就这么悬在半空。线索管理要有制度，从受理到处置每一步都得留痕、可追溯。',
      slots: { subject: { kind: 'word', words: ['线索管理制度', '移交闭环机制', '监督责任链条', '留痕追溯制度', '线索处置规则'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立线索登记移交闭环：建线索统一登记与移交闭环，明确责任边界和时限，全程留痕可倒查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一登记与移交凭证：先明确每件线索接收单位和在办状态，时限督办及评价制度分步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交线索管理规则审议：列明受理、移交和责任边界问题，获审定后统一执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "转出线索后拒绝跟踪责任：线索转出去就不管了" }
      ]
    },
    {
      id: 'superv.P6.b', affair: 'supervisory', line: 'superv', phase: 6, roles: ['P'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监察建议落不下去，制度得长出牙齿',
      body: '监察建议提出后，整改情况参差：有的真改，有的书面应付。监督的成效不能只看发了多少建议，得看制度漏洞补没补、问题会不会反复。',
      slots: { subject: { kind: 'word', words: ['监察建议落实', '整改评估机制', '以案促改制度', '制度漏洞修补', '监督成效评估'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立整改评估与回头看制度：定整改评估与回头看制度，以案促改、堵住制度漏洞，成效纳入监督台账" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行书面反馈加风险抽查：对高风险、重复问题重点实查，其余先核书面证据，减少全面回访成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监察建议落实规则审议：明确反馈、证据和复查要求，集体审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发出监察建议即虚记整改完成：建议发过即了，改不改看自觉" }
      ]
    },

    /* ============================================================================
     * 2026-11-25 补写 #298②：镇委书记专属视角 + 中央主席/元首视角
     * 用户「县长/县委书记、镇长/镇委书记、市长/市委书记、委员会中央主席、
     * 国家元首和政务院总理也是有区分的」——县/市/省 M/P 池已基本分开，
     * 实测乡镇 M/P 重合 57/63（书记池几乎全是执行/服务），中央主席与总理已分池，
     * 但「主席兼国家元首」的国务视角（签署元首令、接受国书）尚缺内容。
     * ========================================================================== */

    /* ---------- 中央主席兼国家元首：党务视角 / 国务视角（与政府总理分开） ---------- */
    {
      id: 'gov.P2.t', affair: 'deliberative', line: 'gov', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['party'],   /* #298② 只党委口（主席兼国家元首）可推，政务院总理 gov 口不混入 */
      bandGate: ['national'],
      title: '元首令的措辞，关系的是国家的体面',
      body: '一批国家职务的任免待公布，元首令的措辞、署名、公布程序都要过一遍。这是国家的名义，与委员会内部的人事程序不是一套文书。',
      slots: { subject: { kind: 'word', words: ['元首令公布', '国家任免程序', '国务文书规范', '国家职务任免', '元首署名'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按法定决定与公布名义核签元首令：按法定程序逐项核对：提名来源、决定机关、公布名义分清楚，措辞严谨后再签署" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批公布已核实任免令：程序与决定机关已齐项先签，存疑文书待核，接受公布不同时" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交任免公布文书程序复核：核清提名、决定和国家名义，不合条件暂缓签署" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把国家任免混入委员会文件：合并到委员会文件里一起发，不必分那么细" }
      ]
    },
    {
      id: 'gov.P3.u', affair: 'deliberative', line: 'gov', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['party'],   /* #298② 只党委口（主席兼国家元首）可推，政务院总理 gov 口不混入 */
      bandGate: ['national'],
      title: '国书递交在即，礼宾和口径都得对',
      body: '几个国家的新任大使要递交国书，礼宾规格、致辞口径、双边关系的表述都要事先审定。这是国家元首的礼节，也是对外释放的信号。',
      slots: { subject: { kind: 'word', words: ['国书递交', '元首礼宾', '外交口径', '对外表态', '国家礼宾规格'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法审定礼宾规格与对外表述：会同外交部门逐份审定致辞与礼宾规格，口径与当前对外方针一致" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "简化礼宾并采用核准基本致辞：维持适用规格和当前方针，减少个别长篇表述，接受交流内容较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交礼宾与国书致辞外交审核：由有权部门核身份、方针和程序，审定后安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照念过时口径制造对外错误信号：走过场，致辞照念旧稿" }
      ]
    },
    {
      id: 'gov.P6.y', affair: 'supervisory', line: 'gov', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['party'],   /* #298② 只党委口（主席兼国家元首）可推，政务院总理 gov 口不混入 */
      bandGate: ['national'],
      title: '委员会定的方向，政府那边落实得怎么样',
      body: '委员会常委会定了几项方向性决策，政府那边出了方案、定了措施，但落实的进度和成效如何，需要有人从全局上盯。这是委员会主席该过问的事，不是代替总理去抓行政。',
      slots: { subject: { kind: 'word', words: ['决策落实督导', '方向执行情况', '委员会决策跟踪', '全局落实评估', '议定事项督查'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立决策落实评估并集体研究问题：定决策落实的跟踪与评估机制，按节点听取汇报、发现问题提请常委会研究" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "设置节点汇报重点跟踪：优先盯紧迫决策，全面评估制度分期完善，不代替政府行政执行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交落实进度常委会听取：由政府依法汇报，问题按权限交集体研究后督促" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "确定方向后拒绝跟踪落实：定了就不管，等下次会上再说" }
      ]
    },

    /* ============================================================================
     * 2026-11-25 补写 #298②（续）：乡镇委员会书记专属模板
     * 用户拍板放宽 P 格 phase 白名单（matrix.legal.P 由 2/3/6 → 1/2/3/4/5/6），
     * 乡镇书记固定 lv3、stageGate=[1,4,5] 终于有可用的 P 格阶段。
     * bandGate:['town'] 限本级；sysGate:['party'] 隔离政府正职（镇长 gov 口推不到）。
     * ========================================================================== */

    /* 书记 P1 动议酝酿：村级班子换届人选谋划 */
    {
      id: 'gov.P1.a', affair: 'deliberative', line: 'gov', phase: 1, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['town'], sysGate: ['party'],
      title: '村里的班子要换届，人选得先琢磨',
      body: '几个村的班子任期届满，候选人各路人马都在活动。村委会换届是村民的事，但村党组织的人选和导向，得镇党委先琢磨清楚。',
      slots: { subject: { kind: 'word', words: ['村党组织人选', '村级班子导向', '换届人选把关', '带头人选拔', '村级组织建设'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "区分党组织考察与村委依法选举：镇党委按权限研究党组织人选，村委候选和选举保障村民依法自主，不替村民定人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分村考察分类培养：对党组织薄弱村优先培养，村委选举依法提供程序保障，减少统一人选安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交党组织人选组织审核：村委换届事项按法定选举程序另办，不用党委名单替村民表决" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按活动说情倾向村级人选：谁活动得厉害就倾向谁" }
      ]
    },
    /* 书记 P4 审批执行：镇村干部调配 */
    {
      id: 'gov.P4.a', affair: 'supervisory', line: 'gov', phase: 4, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 口径：议干部（定分工、压担子）是 P 格 authority 明写的职权，非「代替行政」 */
      bandGate: ['town'], sysGate: ['party'],
      title: '镇上的事都压给几个干部，得调一调',
      body: '镇里人手紧，几件大事都压在同一批干部身上，有的岗位长期兼着。镇党委要把干部用在刀刃上，还得顾着年轻人的培养。',
      slots: { subject: { kind: 'word', words: ['干部分工调整', '岗位配备机制', '年轻干部使用', '镇村干部分工', '干部培养安排'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法调整重点分工并安排培养轮岗：重新定分工与轮岗安排，重点岗位配强、年轻人压担子培养" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批轮岗保关键工作连续：先调负担最重的兼岗，年轻人按能力逐步承担任务，减少一次调整冲击" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交干部分工与轮岗方案集体审议：核岗位职责、人员能力和法定权限，获审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "长期压能人给关系人员空闲岗位：能人一直用，别人闲着没人管" }
      ]
    },
    /* 书记 P5 要素资金：村级运转经费 */
    {
      id: 'gov.P5.a', affair: 'supervisory', line: 'gov', phase: 5, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 口径（2026-11-25 用户裁定）：乡镇党委与村同属基层治理组织，
       * 对村级经费「定分配标准+建公开制度+督专款专用」是把方向建机制，非个案批钱签批 */
      bandGate: ['town'], sysGate: ['party'],
      title: '村里的运转经费怎么分，得有个说法',
      body: '各村报来的运转经费用途差别很大：有的修路、有的发补贴、有的账上趴着。钱怎么分、按什么标准分，村民盯着，镇党委得拿个公道办法。',
      slots: { subject: { kind: 'word', words: ['村级经费分配', '运转经费标准', '经费使用监督', '村级财务公开', '以奖代补机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按合法用途定村级经费与公开标准：定分配标准与公开制度，按事定额、结果公示，专款专用留痕可查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期保障各村基本运转：先核预算内刚需，建设及补贴另按专项条件审查，接受本期项目投入较少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交村级经费方案预算审核：核用途和额度，按集体及财务权限审定后拨付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按谁来要拨钱放任用途失真：账上趴着就先放着，谁要谁再申请" }
      ]
    },
    /* 书记 P1 动议：全镇发展思路 */
    {
      id: 'gov.P1.b', affair: 'deliberative', line: 'gov', phase: 1, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['town'], sysGate: ['party'],
      title: '各村发展路子不一，镇里得有个总的考虑',
      body: '有的村靠种植、有的村想办旅游、有的村守着老厂房。各村都想上项目，镇党委要从全镇角度琢磨个方向，不能村村都走一条路。',
      slots: { subject: { kind: 'word', words: ['全镇发展思路', '村级产业定位', '因地制宜布局', '镇域发展规划', '一村一策'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按村资源分类确定合法发展定位：按各村资源禀赋定发展定位，分类施策，镇里统筹项目与基础设施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试点成熟村项目再统筹其余：核合法条件后集中有限资源，其他村列后续计划，接受当期受益范围较小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交村级发展方案集体比较：附资源、成本和合法规划依据，按权限审定项目安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按喊声关系分村项目支持：哪个村喊得响就支持哪个" }
      ]
    },
    /* 书记 P4 监督：村干部问题追责边界 */
    {
      id: 'gov.P4.b', affair: 'supervisory', line: 'gov', phase: 4, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 口径：追责边界＝监督问责（affair=supervisory），phase4 仅为乡镇 lv3 可达性适配 */
      bandGate: ['town'], sysGate: ['party'],
      title: '村里的干部出了问题，追到哪一层',
      body: '一个村的干部被反映有问题，镇里查了，有人说是村里的私事，有人追问镇里的指导责任。追责的边界和程序得有个说法。',
      slots: { subject: { kind: 'word', words: ['村级干部监督', '追责边界', '镇村责任划分', '问题线索处置', '监督程序'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核事实与镇村职责依法分责：按权责边界厘清责任，该村里的归村里、该镇里担的担起来，程序公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正村级问题另线审镇指导：村内违法由有权机关处理，镇指导责任同步登记核查，减少一次合并定责" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交村干部问题按管辖审核：保留反映和镇指导材料，由有权监督部门依法认定责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借村私事逃避镇指导责任：都是村里的事，镇里不插手" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
