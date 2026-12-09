/* ==========================================================================
 * L5-content/lines/thin-more3.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var MORE3 = [
{
      id: 'npc.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表建议要分类交办，有几件不知道该给哪个部门',
      body: '这次人代会收到代表建议一百二十件要交办。有几件写着「加强管理」，既像城管又像市场监管；还有一件只有一个标题，没有具体诉求。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核代表诉求后按职责分办：逐件与代表沟通确认诉求要点，按职责边界提出主办协办意见，争议件提请主任会议协调；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分明确件并单列待定归口：先按主要职责分，拿不准的列一张待定清单；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交模糊诉求与归口争议审定：登记每条建议，依法联系代表补明；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "平均分给大部门免归口核查：平均分给几个大部门，谁办都是办" }
      ]
    },
    {
      id: 'npc.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '视察现场有群众拦着反映问题，随行人员想把人劝走',
      body: '{place}组织代表视察一个项目，现场有十几位群众举着材料要反映征迁补偿。随行的同志低声说「先请他们让一让，别影响视察」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟现场听群众并登记转办回访：请群众把材料交给工作人员登记，安排代表就地听取意见并记录，事后按规定转办并回访；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟收件听两名代表后继续视察：收下材料登记，请群众派两位代表简短说明情况；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交现场诉求按流程登记转办：告知接收单位与期限，不现场承诺补偿结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "驱离反映人保护既定动线：让随行把人劝开，视察照原计划走" }
      ]
    },
    {
      id: 'npc.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '常委会会议材料少三份，明天就要开',
      body: '明天{place}召开常委会，材料袋里少了三份：一份是政府专项工作报告，一份是人事任免说明，还有一份是上次会议审议意见的落实情况。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补齐核数据并如实报缺件：连夜补齐并逐一核对数据口径，来不及印的当面送达并说明，缺件情况在会前向主持人报告；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批补件并提前报送任免缺项：不等会上才补关键说明，来不及按规则申请顺延；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请主持机构决定缺件议题处理：依法说明缺件，不用口头汇报替代必要文件；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改上次材料日期顶缺件：把上次的材料改个日期顶上" }
      ]
    },
    {
      id: 'npc.C7.c', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表履职情况要汇总，一半代表全年零建议',
      body: '年底要报代表履职情况，{place}有一半代表全年没提过建议，个别连活动都没参加。领导问「这个数能不能好看点」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报真实履职结构并完善培训保障：如实统计并分析原因（不会提、不便提、没时间），提出培训、联系群众和履职保障的改进措施；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报真实比例附原因和次年安排：如实统计，附一段原因分析和明年打算；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交履职统计口径复核：建议与活动分项列明，待审定形成汇总；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把活动次数当建议数量凑履职：把参加活动的次数算成履职，凑够比例" }
      ]
    },

    /* ==================== power 电网 ==================== */
    {
      id: 'power.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'tech',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '下季度停电计划要排，两个村刚反映过电压低',
      body: '季度停电计划要报，{place}两个村刚反映过末端电压低。检修窗口只有一个，同一时段还有一条线路要配合市政施工。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟合并检修改造并保障重要用户：把低电压台区改造和市政施工合并到一个窗口，提前七天逐户通知，重要用户单独对接备用电源；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟合并窗口重点通知养殖户：合并窗口，提前通知并给养殖户打电话；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交停电窗口与通知方案审批：依规提前告知，待审定后安排现场；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "偏保市政排期拖低压改造：先排市政那条，低压改造等下季度" }
      ]
    },
    {
      id: 'power.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'tech',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '计划停电通知没送到，冷库里的货全化了',
      body: '{place}按计划停电检修，一户养殖户的冷库没接到通知，停电六小时后货全化。户主带着手机录音来所里，说要赔。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核通知损失并依法赔付改机制：先核通知送达记录、如实说明并启动赔付流程，同时把重要用户清单和通知方式整改到位；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按规则报赔并加重要用户通知：查通知记录，按规定报赔，把该户列入重要用户；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交计划停电通知争议复核：记录公告与实际送达，待依法定责；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用村口贴纸直接宣称免责：说通知贴在村口了，责任不在供电所" }
      ]
    },
    {
      id: 'power.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '抢修车的轮胎磨平了，安全员不让出车',
      body: '所里两台抢修车，一台轮胎已经磨平，安全员说不符合出车条件。换四条胎要{money}，报上去没人批，可报修电话一天十几个。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报急件并依法租车保障抢修：把安全风险和出车需求写清按急件报，同时申请租用临时车辆保障抢修，台账留痕；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟加急换胎并借邻所合格车：急件再报一次，同时跟邻所借一台车应急；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交车辆安全与资金审批：不合格车停用，依法调配现有安全资源；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "继续派磨平轮胎车辆抢修：照常出车，轮胎的事以后再说" }
      ]
    },
    {
      id: 'power.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '供电可靠性指标要报，计划停电被剔出去了',
      body: '上级要报供电可靠性，{place}的报表把计划停电全部剔除，数字很好看。但用户体感是「一个月停三回」，投诉量在涨。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按规定主口径报并附用户体感指标：按规定口径报，同时单列计划停电时长和用户平均停电次数，说明压降计划并提改进措施；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补列计划时长保持既有主报：按口径报，附一行计划停电时长；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交可靠性口径专项复核：如实列停电类型，等待统计主管确认；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压低投诉量掩盖反复停电：把投诉量也压一压，别太显眼" }
      ]
    },

    /* ==================== proc 检察院 ==================== */
    {
      id: 'proc.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案件受理审查要排期，有两件缺关键笔录',
      body: '{place}移送来的案卷里，有两件缺关键笔录：一件缺讯问笔录末页签字，一件缺现场辨认记录。公安说「补起来要时间」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟列明缺项依法补查并核期限：退回与期限计算依刑诉规则，不自行约定重算审限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中补核心缺件并依法定期限：列出缺件清单退回补查，约定十个工作日内补齐；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟依法受理并报请边审边补方案：是否退补由有权检察官审定，必要证据未齐不推进结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按卷内内容伪造缺失笔录：缺的页自己按卷内内容补写一份" }
      ]
    },
    {
      id: 'proc.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '认罪认罚具结书签了，被害人家属当场不认',
      body: '一件{samr}案子的认罪认罚具结书刚签完，被害人家属在接待室拍桌子，说「赔偿都没谈拢凭什么从宽」，要求见承办人。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟听被害方并释明从宽与诉权：当面听取被害方意见并记录在卷，释明从宽的法律依据和救济途径，赔偿未达成的不影响其诉讼权利；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟记录异议并告知附带民诉：接待听取意见做笔录，告知可提起附带民事诉讼；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交具结与被害方异议复核：由承办人员依法答复，不让书记员随意认定无问题；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "谎称承办出差躲家属接谈：避而不见，让门卫说承办人出差了" }
      ]
    },
    {
      id: 'proc.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '检察建议要归档，回复函只有一张纸',
      body: '一份发往{place}的检察建议，回复函只有一页，写着「已整改到位」，没有具体措施和佐证。归档要求附整改材料。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补真实整改佐证必要时实核：退回要求补充整改措施、责任人和佐证材料，必要时实地核查后再归档；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟索取书面清单后分批核实：电话要求补充整改清单，收到后再归档；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定缺佐证归档条件：已回函与未落实分列，待审查后归档；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "自行编整改情况凑附件：自己写一份整改情况附上，凑齐材料" }
      ]
    },
    {
      id: 'proc.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '检察建议采纳率要报，回复的都算采纳了',
      body: '年度统计里检察建议采纳率{place}%，实际上有几份回复是「正在研究」。领导说数字要经得起查，让你重新核。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际采纳与在研究分类统计：按是否采纳整改措施分档统计，正在研究的单列为未采纳，如实报并附原因；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟剔待研究件重算真实采纳率：把正在研究的剔除，重算一个数报；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认回复与采纳统计定义：旧口径和实际落实并列，待审定重报；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "擅加回复函采纳字样凑率：给回复函补一句「采纳」，让数字好看" }
      ]
    },

    /* ==================== prop 宣传部 ==================== */
    {
      id: 'prop.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '理论宣讲的台账要报，场次里有重复的',
      body: '{place}要报年度理论宣讲台账，你翻记录发现同一个村报了三场，讲的内容一模一样，听众名单也是同一批人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核原始记录并去实际重复：按实际场次核减重复，补充宣讲主题和听众构成，台账附照片和签到原件；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核减确认重复其余待复验：核减重复场次，把名单补齐；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交同村同内容场次专项核查：同听众不自动重复，依日期记录确定真实次数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补假签到表凑宣讲场次：场次不够就再补两张签到表" }
      ]
    },
    {
      id: 'prop.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一段短视频半天转了上万次，讲的是本地一所学校',
      body: '早上发现一段短视频在本地群里传，画面是{place}一所学校的食堂，配文说「孩子吃的就是这个」。学校说视频是去年的，已经整改过。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟联合核时效并公开整改证据：会同教育部门当日核实并发布事实说明，附整改证据，同时联系平台标注时间信息，避免二次传播；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟发布已核简短事实再补细节：先发一条简短说明，把核查情况讲清楚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交旧食堂视频真假复核：保存原片，待核后决定公开说明；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "逼学校找发布人删片压投诉：让学校自己去找发布的人删视频" }
      ]
    },
    {
      id: 'prop.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '发布会的背景板做错了，明天上午就用',
      body: '明天上午{place}有一场发布会，背景板上把主办单位写错了一个字，重新做要{money}、{days}。办公室问你能不能将就。',
      slots: { place: { kind: 'place' }, money: { kind: 'money', size: 0.5 }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟加急改错并准备准确备用背景：当晚联系制作方加班改字，同步准备备用方案（遮挡+桌牌），发布口径不受影响；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟用合规贴字低成本修正并复验：用同色贴字先改，明早提前到场检查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交背景板错字应急方案审定：未改品不作正式展示，获批后调整物料；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求镜头避背景隐瞒错字：让摄影只拍人不拍背景板" }
      ]
    },
    {
      id: 'prop.C7.c', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '舆情月报要报，正面报道数和实际发稿对不上',
      body: '舆情月报要统计正面报道，{place}台账写{place}篇，你数了数实际见报的不到一半，有些是转载重复计。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟原创转载去重并改真实考核口径：按原创、转载分类统计并去重，附链接清单，同时把考核口径改成原创为主；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟去重报实数保留现行考核：去重后按实际数报，附说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交报道数量定义专项复核：附链接，待审定区分原转计次；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把转载虚报成原创稿：把转载都算成原创，数字先交上去" }
      ]
    },

    /* ==================== tax 税务 ==================== */
    {
      id: 'tax.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新办企业核查名单下来了，一半是虚拟地址',
      body: '{place}新办企业要实地核查，名单{place}户里有一半注册在同一个写字楼同一个房间，联系人也重号。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按地址聚类核实真实经营：实查托管和联系方式，失联及虚假登记线索按法定条件审查，涉嫌违法移交有权部门，不自动列异常；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点实查同址重号企业：先跑那个写字楼，核实不了的上报异常；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请同址名单风险复核：附地址、电话及核实记录，按权限确定后续检查，不把虚拟地址等同违法；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚标全部企业已核查：全部标记「已核查」，先销号" }
      ]
    },
    {
      id: 'tax.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人在大厅吵，说退税三个月没到账',
      body: '{place}一位纳税人在大厅提高了嗓门，说退税申请交了三个月，钱一直没到。窗口查了一下，卡在上级复核，没有进度反馈。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查明退税节点协调依法办理：告知实际卡点、预计进度及联系人，催办复核并建立可查询渠道，不承诺无权决定的到账时间；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核实本笔退税并预约回访：查清环节，告知预计时间并留电话；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交超期退税催办申请：附申请时间与上级复核状态，报主管跟踪并向纳税人说明进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借上级复核拒绝查询反馈：说是上级的事，我们也没办法" }
      ]
    },
    {
      id: 'tax.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '办税厅的自助终端要换，采购流程还没走完',
      body: '两台自助办税终端老化，一天要重启七八次。换新要走采购，流程排到后面，大厅窗口排队越来越长。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟申请终端更新并借设备增窗口：按急件申请采购、同时申请临时借用和增开窗口分流，把排队时长公示并接受监督；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟增开人工窗口过渡再按程序采购：急件申报，先增开一个窗口；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交终端故障采购申请：附排队和故障记录，报主管财务审核，维持合规人工受理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撤掉故障设备隐瞒服务能力缺口：把坏机器先撤走，少一台也没人发现" }
      ]
    },
    {
      id: 'tax.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '税收收入要报，增长主要靠清欠',
      body: '{place}本月税收增长十一点二%，其中大半来自清缴欠税。上级问「增长质量怎么样」，分管领导让你准备口径。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按税种与来源分析真实增长：拆分税种和增长来源，如实说明清欠占比并分析主体税种走势，附后续研判；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报实收总额并单列清欠影响：把清欠部分单列说明，其余按实际报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交税收增长质量分析审查：附主体税种、清欠及正常申报数据，报主管核对口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挪动清欠入库月份美化走势：把清欠挪到下月，让本月增长看起来平缓" }
      ]
    },

    /* ==================== tobacco 烟草 ==================== */
    {
      id: 'tobacco.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '零售户数量要核，许可证上的地址很多已经变了',
      body: '{place}要核零售户底数，系统里{place}户，实地看有一批门店已经换成别的生意，许可证还挂着。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分区核验并依法更新许可证状态：按片区实地核验并分类处置（歇业、变更、注销），把核验结果和照片入档，同步更新系统；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核重点街道后分批覆盖：先记录已换业及关店，注销仍履行法定程序，其余按期限核验；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交门店变动证照审核：如实标注实查和待核户，报主管决定变更、注销与补查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照系统数虚报已核经营底数：照系统数报，不实地核" }
      ]
    },
    {
      id: 'tobacco.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有人卖外地烟，摊主说是自己抽的',
      body: '接到举报说{place}集市有人卖外地卷烟。你到现场，摊主三轮车上放着一箱，说是给自家办事用的，只卖了两条给熟人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟取证核实卷烟来源和销售违法：现场清点取证、做询问笔录，查明来源和数量，涉嫌违法的依法处理并追溯上游；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟控制涉事销售再分步追货源：依法采取适当措施、登记数量和实际销售，来源与上游分线调查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交现场销售及来源审核：保全本人说明和交易证据，报所长依法判断，不以自用口头说明结案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借少量销售放过违法线索：看只卖了两条，登记一下就走了" }
      ]
    },
    {
      id: 'tobacco.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '涉案卷烟要入库，仓库已经堆不下',
      body: '{place}近期查扣的卷烟堆在仓库过道，有几箱受潮。内管要求月末清点入库，可库位早就满了。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟盘清涉案卷烟申请合法库位处置：先盘清数量并分区码放，申请临时库位和处置流程，受潮的单独登记评估；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟整理现库并借用合规库位：真实清点、隔离受潮批次，按程序申请共享保管空间，减少新增场地费用；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交仓储超容量和受潮报告：附数量及保管风险，请主管审定临时保管和后续处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私自处理受潮涉案卷烟藏损失：受潮的几箱先处理掉，别让人看见" }
      ]
    },
    {
      id: 'tobacco.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '内管报表要报，有一批烟的去向写不清',
      body: '内管月报里，{place}一批卷烟的流向记录只写了「已销售」，没有客户和订单号。上级要抽查，让你先自查。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐笔追溯配送流向并核倒卖线索：逐笔追溯订单和配送记录补齐流向，无法追溯的如实说明并排查是否存在违规倒卖；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟用订单系统补齐可核记录：按订单系统补齐，补不上的注明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺客户订单批次复核：保留原始已销售记录，报内管核查真实去向，未核明不虚填客户；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除缺记录批次美化报表：把缺少记录的批次从报表里删掉" }
      ]
    },

    /* ==================== united 统战部 ==================== */
    {
      id: 'united.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新的社会阶层人士摸底，名单要报但没人愿意填',
      body: '{place}要报新的社会阶层人士名单，你联系了十几位自由职业者和网络主播，多数回一句「这跟我有什么关系」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟自愿摸底并说明用途保密要求：先通过行业协会和平台找联系人做小范围座谈，讲清用途和保密要求，自愿填报、不摊派指标；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟从自愿参与者开展试点联系：找两三个愿意配合的先做，再逐步扩；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报摸底参与不足：如实说明联系范围与意愿，请主管审定后续自愿沟通方式，不摊派名单；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强令街道收集网红名单凑数：让各街道把辖区网红的名字都报上来" }
      ]
    },
    {
      id: 'united.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '宗教场所安全检查，负责人说「我们自己会管」',
      body: '{place}一处场所检查时发现电线老化、灭火器过期。负责人说场所是信众自己管的，不同意整改队进场。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法督促消防隐患整改：当场下达隐患告知书，讲清责任和后果，协调消防和属地共同督促，改造期间落实临时防范措施；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟消除用电和过期器材风险：协调消防指导更换器材和危险线路，其他整改分期安排，严重隐患依法停用；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告拒绝整改及隐患情况：保全现场记录，交宗教事务和消防部门按权限处置，告知合法程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚签已检查掩盖未整改隐患：既然不配合，就登记「已检查」回去" }
      ]
    },
    {
      id: 'united.C5.c', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民族工作专项经费超了，报账时差一张发票',
      body: '{place}的民族团结进步活动经费花了{money}，超预算一成，报账时发现有一笔场地费没有发票，只有一张收据。',
      slots: { place: { kind: 'place', local: true }, money: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实票据并依法申请预算调整：补齐合规票据或按规定说明情况，超支部分走调整程序，同时把后续活动预算细化到项；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分笔申报合规支出：先办理预算内且真实有据的款项，场地票据和超支部分单独审核，不用替代票顶账；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交超支与缺票情况审核：附实际合同、收据和付款记录，请财务决定合规补证及预算调整；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拆分超支藏入其他科目：把超支的金额拆到别的科目里" }
      ]
    },
    {
      id: 'united.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统战对象统计要报，几个类别是空的',
      body: '年度统计表里{place}有好几个类别填的是 0，包括新的社会阶层人士、留学人员。上级问「是真的没有还是没摸」，让你说明。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实解释统计范围并安排补摸：如实说明摸底范围和口径限制，提出通过协会、园区、平台补摸的计划，不硬凑数字；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中补摸园区重点类别：说明口径，并去园区补摸一轮再报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交零值类别口径复核：分别标明未摸和已核为零的类别，申请补摸计划审核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按人口比例编造统战统计：按人口比例估几个数填上" }
      ]
    },

    /* ==================== superv 监察院 ==================== */
    {
      id: 'superv.C1.c', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '线索台账要清，有十几条是同一件事重复报的',
      body: '线索台账两百多条，你发现同一个反映人报了十几次，内容基本相同；还有几条是别的单位转来又转回去的。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟合并重复事项并明确主办反馈：按反映人和事项合并去重、标注处理状态，重复件书面告知处理结果，转办件明确主办单位；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟合并重复举报答复反映人：合并重复件，给反映人一个书面答复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交循环转办线索管辖审查：保留各渠道来源及交接轨迹，报主管明确主办及待办事项；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删掉重复举报掩盖未处置线索：把重复的删掉，台账数就少了" }
      ]
    },
    {
      id: 'superv.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '谈话核实时，被谈话人一直在绕圈子',
      body: '就{place}一件反映的问题谈话核实，被谈话人反复说「都是按程序办的」，问到具体签字环节就说「记不清了」，两个小时过去没进展。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对客观材料逐项询问：调整问话顺序，先问客观事实（时间、签字、经手人）再问判断，出示已有材料逐项核对；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段补充具体事实：先核时间和签字，尚不清事项依法另安排补问及书证核查，减少一次谈话时长；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交谈话无进展情况审查：如实记录回答和缺证事项，报主管确定补查方案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "仅收自写说明替代必要核实：让他回去写个情况说明交上来" }
      ]
    },
    {
      id: 'superv.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '处分决定要送达，本人拒签',
      body: '{place}一名干部的处分决定要送达，本人拒签，说「我不认可」。家属在旁边，单位说「我们按程序走完了」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法记录拒签并告知申诉：邀请见证人到场、笔录记录拒签事实和理由，告知申诉渠道和期限，同时书面通知本人所在单位；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用合法替代送达方式：符合条件时依规留置、邮寄或其他有效送达，保存过程证据，不强求本人签字；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请审核拒签送达程序：附现场情况和单位说明，依法确认有效送达方式和申诉告知；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造本人签名完成送达：代签一个名字，程序先走完" }
      ]
    },
    {
      id: 'superv.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '处分执行情况要报，工资和级别没动',
      body: '{place}上年度处分执行情况要报，你抽查发现有两人的工资档次和级别没按规定调整，单位说「人事那边忘了」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐案核实处分影响并督办补正：逐案核对执行到位情况、限期补正并书面反馈，把执行情况纳入年度考核；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中纠正已发现执行遗漏：通知单位限期补正，报之前再核一遍；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交执行差额复核：将工资级别现状与处分决定报执行部门和主管审查，未经核实不填已执行；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报未调整处分为已执行：那两件写成「已执行」，先报上去" }
      ]
    }
  ];

  MORE3.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE3);
})(window.ST);
