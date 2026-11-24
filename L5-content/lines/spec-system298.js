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
        { tier: 'great', mods: {}, text: '定统一考察标尺与酝酿程序：实绩、口碑、群众意见分列成项，全程留痕可倒查' },
        { tier: 'good', mods: {}, text: '先统一考察表与评价口径，程序逐步规范' },
        { tier: 'pass', mods: {}, text: '让各科室按老规矩报，部里汇总' },
        { tier: 'poor', mods: {}, text: '谁的声音大按谁的意见办' }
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
        { tier: 'great', mods: {}, text: '定干部队伍长期规划：梯次配备、后备库、轮岗锻炼一体设计，按年度盘点' },
        { tier: 'good', mods: {}, text: '先做结构分析与后备名单，规划逐步成形' },
        { tier: 'pass', mods: {}, text: '缺岗时临时物色，规划以后再议' },
        { tier: 'poor', mods: {}, text: '等上面统一部署，本部先不动' }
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
        { tier: 'great', mods: {}, text: '定会商议事规则：明确牵头、议题范围、决定效力与留痕，按程序协调不替代办案' },
        { tier: 'good', mods: {}, text: '先把牵头和记录定下来，规则逐步完善' },
        { tier: 'pass', mods: {}, text: '一案一协调，暂时按老办法' },
        { tier: 'poor', mods: {}, text: '谁急谁牵头，议完就算' }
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
        { tier: 'great', mods: {}, text: '定记录—核查—处置闭环，定期汇总分析，该问责的移送，制度刚性立起来' },
        { tier: 'good', mods: {}, text: '先明确记录的归口与核查责任，处置逐步跟进' },
        { tier: 'pass', mods: {}, text: '记录照报，先存档备查' },
        { tier: 'poor', mods: {}, text: '记录归记录，办案归办案' }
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
        { tier: 'great', mods: {}, text: '定责任清单与研判、检查、问责流程，阵地管理落到岗到人，定期通报' },
        { tier: 'good', mods: {}, text: '先明确责任清单与检查频次，机制逐步完善' },
        { tier: 'pass', mods: {}, text: '让各单位自查，部里汇总情况' },
        { tier: 'poor', mods: {}, text: '文件发过就算落实' }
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
        { tier: 'great', mods: {}, text: '定统一审核与发布流程，明确分级响应和口径底线，预案常态化演练' },
        { tier: 'good', mods: {}, text: '先把审核与发布职责定清，预案逐步补齐' },
        { tier: 'pass', mods: {}, text: '有事临时碰头定口径' },
        { tier: 'poor', mods: {}, text: '谁先说谁负责，部里不兜底' }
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
        { tier: 'great', mods: {}, text: '建统一台账与分级联系机制，明确界别责任人与活动制度，定期梳理' },
        { tier: 'good', mods: {}, text: '先整合台账、明确联系人，机制逐步完善' },
        { tier: 'pass', mods: {}, text: '各科照旧联系，部里做汇总' },
        { tier: 'poor', mods: {}, text: '台账放着，有活动再翻' }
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
        { tier: 'great', mods: {}, text: '定常态沟通与问题闭环机制，收集、分办、反馈有章可循，守住亲清界限' },
        { tier: 'good', mods: {}, text: '先建沟通渠道与问题台账，制度逐步完善' },
        { tier: 'pass', mods: {}, text: '企业来找就接待，问题转相关部门' },
        { tier: 'poor', mods: {}, text: '靠私人关系维系，不立规矩' }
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
        { tier: 'great', mods: {}, text: '建立立法项目库与年度计划，立项先论证、调研先行，按轻重缓急排序列入' },
        { tier: 'good', mods: {}, text: '先归集项目、明确论证要求，规划逐步成形' },
        { tier: 'pass', mods: {}, text: '部门报一件算一件' },
        { tier: 'poor', mods: {}, text: '谁催得紧先立谁的' }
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
        { tier: 'great', mods: {}, text: '定预算审议与跟踪问效规则，重点项目建立台账、按节点询问、结果公开' },
        { tier: 'good', mods: {}, text: '先挑重点项目跟踪，监督制度逐步完善' },
        { tier: 'pass', mods: {}, text: '按报告审一遍，问题记在会上' },
        { tier: 'poor', mods: {}, text: '预算过会就算监督到位' }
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
        { tier: 'great', mods: {}, text: '建案款专户与节点核对制度，系统留痕、定期清理、异常预警，责任到岗' },
        { tier: 'good', mods: {}, text: '先定台账与核对责任，系统管控逐步跟上' },
        { tier: 'pass', mods: {}, text: '让经办自己核，院里定期抽查' },
        { tier: 'poor', mods: {}, text: '账上有数就行，细节以后再说' }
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
        { tier: 'great', mods: {}, text: '定试点评估与推广机制，统一标准、总结可复制经验，分步全院推开' },
        { tier: 'good', mods: {}, text: '先统一评估口径，试点经验逐步总结' },
        { tier: 'pass', mods: {}, text: '各庭继续试，院里收集材料' },
        { tier: 'poor', mods: {}, text: '各干各的，谁出成绩算谁的' }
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
        { tier: 'great', mods: {}, text: '建监督线索发现与纠正反馈闭环，明确审查程序与跟踪问效，形成常态' },
        { tier: 'good', mods: {}, text: '先明确线索归口与反馈要求，机制逐步完善' },
        { tier: 'pass', mods: {}, text: '办案中发现问题再监督' },
        { tier: 'poor', mods: {}, text: '监督是别的部门的事，检察院只管办案' }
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
        { tier: 'great', mods: {}, text: '定建议发出—回复—跟踪—督促闭环，逾期不落实的按规定升级处理' },
        { tier: 'good', mods: {}, text: '先建回复台账与跟踪责任，刚性逐步加强' },
        { tier: 'pass', mods: {}, text: '建议照发，落实看对方自觉' },
        { tier: 'poor', mods: {}, text: '发了就是完成，落实不归我们管' }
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
        { tier: 'great', mods: {}, text: '建线索统一登记与移交闭环，明确责任边界和时限，全程留痕可倒查' },
        { tier: 'good', mods: {}, text: '先规范移交手续与登记表，闭环逐步完善' },
        { tier: 'pass', mods: {}, text: '按老办法转办，手续后补' },
        { tier: 'poor', mods: {}, text: '线索转出去就不管了' }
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
        { tier: 'great', mods: {}, text: '定整改评估与回头看制度，以案促改、堵住制度漏洞，成效纳入监督台账' },
        { tier: 'good', mods: {}, text: '先定整改反馈与抽查规则，评估逐步完善' },
        { tier: 'pass', mods: {}, text: '收齐书面整改材料就算办结' },
        { tier: 'poor', mods: {}, text: '建议发过即了，改不改看自觉' }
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
        { tier: 'great', mods: {}, text: '按法定程序逐项核对：提名来源、决定机关、公布名义分清楚，措辞严谨后再签署' },
        { tier: 'good', mods: {}, text: '让办公厅先核一遍程序与措辞，重点项亲自过目' },
        { tier: 'pass', mods: {}, text: '按惯例签发，格式照旧' },
        { tier: 'poor', mods: {}, text: '合并到委员会文件里一起发，不必分那么细' }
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
        { tier: 'great', mods: {}, text: '会同外交部门逐份审定致辞与礼宾规格，口径与当前对外方针一致' },
        { tier: 'good', mods: {}, text: '先核礼宾安排与基本口径，重点表述亲自把关' },
        { tier: 'pass', mods: {}, text: '按礼宾惯例办，稿子由部门起草' },
        { tier: 'poor', mods: {}, text: '走过场，致辞照念旧稿' }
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
        { tier: 'great', mods: {}, text: '定决策落实的跟踪与评估机制，按节点听取汇报、发现问题提请常委会研究' },
        { tier: 'good', mods: {}, text: '先明确跟踪事项与汇报频次，机制逐步完善' },
        { tier: 'pass', mods: {}, text: '让政府办自己报进展' },
        { tier: 'poor', mods: {}, text: '定了就不管，等下次会上再说' }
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
        { tier: 'great', mods: {}, text: '先定人选标准与考察方向，把导向立起来，依法依规交村民选举' },
        { tier: 'good', mods: {}, text: '先摸清各村情况与候选人，人选逐村研究' },
        { tier: 'pass', mods: {}, text: '等上报名单来了再看' },
        { tier: 'poor', mods: {}, text: '谁活动得厉害就倾向谁' }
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
        { tier: 'great', mods: {}, text: '重新定分工与轮岗安排，重点岗位配强、年轻人压担子培养' },
        { tier: 'good', mods: {}, text: '先摸清担子分布，分工逐步调整' },
        { tier: 'pass', mods: {}, text: '谁手上空就分给谁' },
        { tier: 'poor', mods: {}, text: '能人一直用，别人闲着没人管' }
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
        { tier: 'great', mods: {}, text: '定分配标准与公开制度，按事定额、结果公示，专款专用留痕可查' },
        { tier: 'good', mods: {}, text: '先明确使用范围与公示要求，标准逐步细化' },
        { tier: 'pass', mods: {}, text: '按各村上报数分下去' },
        { tier: 'poor', mods: {}, text: '账上趴着就先放着，谁要谁再申请' }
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
        { tier: 'great', mods: {}, text: '按各村资源禀赋定发展定位，分类施策，镇里统筹项目与基础设施' },
        { tier: 'good', mods: {}, text: '先梳理各村条件，思路逐步明确' },
        { tier: 'pass', mods: {}, text: '各村自己报项目，镇里汇总' },
        { tier: 'poor', mods: {}, text: '哪个村喊得响就支持哪个' }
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
        { tier: 'great', mods: {}, text: '按权责边界厘清责任，该村里的归村里、该镇里担的担起来，程序公开' },
        { tier: 'good', mods: {}, text: '先查清事实与职责关系，再定处理' },
        { tier: 'pass', mods: {}, text: '交给村里自己处理' },
        { tier: 'poor', mods: {}, text: '都是村里的事，镇里不插手' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
