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
        { tier: 'great', mods: {}, text: '逐件与代表沟通确认诉求要点，按职责边界提出主办协办意见，争议件提请主任会议协调' },
        { tier: 'good', mods: {}, text: '先按主要职责分，拿不准的列一张待定清单' },
        { tier: 'pass', mods: {}, text: '按部门名称对号入座，交出去再说' },
        { tier: 'poor', mods: {}, text: '平均分给几个大部门，谁办都是办' }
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
        { tier: 'great', mods: {}, text: '请群众把材料交给工作人员登记，安排代表就地听取意见并记录，事后按规定转办并回访' },
        { tier: 'good', mods: {}, text: '收下材料登记，请群众派两位代表简短说明情况' },
        { tier: 'pass', mods: {}, text: '让他们把材料留下，人先散了' },
        { tier: 'poor', mods: {}, text: '让随行把人劝开，视察照原计划走' }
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
        { tier: 'great', mods: {}, text: '连夜补齐并逐一核对数据口径，来不及印的当面送达并说明，缺件情况在会前向主持人报告' },
        { tier: 'good', mods: {}, text: '先补齐能补的两份，任免说明让相关部门一早送' },
        { tier: 'pass', mods: {}, text: '缺的先空着，开会时口头说明' },
        { tier: 'poor', mods: {}, text: '把上次的材料改个日期顶上' }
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
        { tier: 'great', mods: {}, text: '如实统计并分析原因（不会提、不便提、没时间），提出培训、联系群众和履职保障的改进措施' },
        { tier: 'good', mods: {}, text: '如实统计，附一段原因分析和明年打算' },
        { tier: 'pass', mods: {}, text: '只报提了建议的代表数，不提零建议的比例' },
        { tier: 'poor', mods: {}, text: '把参加活动的次数算成履职，凑够比例' }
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
        { tier: 'great', mods: {}, text: '把低电压台区改造和市政施工合并到一个窗口，提前七天逐户通知，重要用户单独对接备用电源' },
        { tier: 'good', mods: {}, text: '合并窗口，提前通知并给养殖户打电话' },
        { tier: 'pass', mods: {}, text: '按常规排，通知贴在村委门口' },
        { tier: 'poor', mods: {}, text: '先排市政那条，低压改造等下季度' }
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
        { tier: 'great', mods: {}, text: '先核通知送达记录、如实说明并启动赔付流程，同时把重要用户清单和通知方式整改到位' },
        { tier: 'good', mods: {}, text: '查通知记录，按规定报赔，把该户列入重要用户' },
        { tier: 'pass', mods: {}, text: '解释是计划停电、已公告，让他找村里' },
        { tier: 'poor', mods: {}, text: '说通知贴在村口了，责任不在供电所' }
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
        { tier: 'great', mods: {}, text: '把安全风险和出车需求写清按急件报，同时申请租用临时车辆保障抢修，台账留痕' },
        { tier: 'good', mods: {}, text: '急件再报一次，同时跟邻所借一台车应急' },
        { tier: 'pass', mods: {}, text: '让安全员通融一下，先跑着' },
        { tier: 'poor', mods: {}, text: '照常出车，轮胎的事以后再说' }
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
        { tier: 'great', mods: {}, text: '按规定口径报，同时单列计划停电时长和用户平均停电次数，说明压降计划并提改进措施' },
        { tier: 'good', mods: {}, text: '按口径报，附一行计划停电时长' },
        { tier: 'pass', mods: {}, text: '照现有报表报，不加说明' },
        { tier: 'poor', mods: {}, text: '把投诉量也压一压，别太显眼' }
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
        { tier: 'great', mods: {}, text: '书面列明补查事项和期限退回补充，同时告知补查后重新计算审查期限，逐项登记跟踪' },
        { tier: 'good', mods: {}, text: '列出缺件清单退回补查，约定十个工作日内补齐' },
        { tier: 'pass', mods: {}, text: '先收下，边审边让公安补' },
        { tier: 'poor', mods: {}, text: '缺的页自己按卷内内容补写一份' }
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
        { tier: 'great', mods: {}, text: '当面听取被害方意见并记录在卷，释明从宽的法律依据和救济途径，赔偿未达成的不影响其诉讼权利' },
        { tier: 'good', mods: {}, text: '接待听取意见做笔录，告知可提起附带民事诉讼' },
        { tier: 'pass', mods: {}, text: '让书记员解释两句，说程序没问题' },
        { tier: 'poor', mods: {}, text: '避而不见，让门卫说承办人出差了' }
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
        { tier: 'great', mods: {}, text: '退回要求补充整改措施、责任人和佐证材料，必要时实地核查后再归档' },
        { tier: 'good', mods: {}, text: '电话要求补充整改清单，收到后再归档' },
        { tier: 'pass', mods: {}, text: '把回复函归档，注明「已回复」' },
        { tier: 'poor', mods: {}, text: '自己写一份整改情况附上，凑齐材料' }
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
        { tier: 'great', mods: {}, text: '按是否采纳整改措施分档统计，正在研究的单列为未采纳，如实报并附原因' },
        { tier: 'good', mods: {}, text: '把正在研究的剔除，重算一个数报' },
        { tier: 'pass', mods: {}, text: '照原统计报，注明口径为「已回复」' },
        { tier: 'poor', mods: {}, text: '给回复函补一句「采纳」，让数字好看' }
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
        { tier: 'great', mods: {}, text: '按实际场次核减重复，补充宣讲主题和听众构成，台账附照片和签到原件' },
        { tier: 'good', mods: {}, text: '核减重复场次，把名单补齐' },
        { tier: 'pass', mods: {}, text: '照原数报，反正都是真去讲了' },
        { tier: 'poor', mods: {}, text: '场次不够就再补两张签到表' }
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
        { tier: 'great', mods: {}, text: '会同教育部门当日核实并发布事实说明，附整改证据，同时联系平台标注时间信息，避免二次传播' },
        { tier: 'good', mods: {}, text: '先发一条简短说明，把核查情况讲清楚' },
        { tier: 'pass', mods: {}, text: '等热度过去，不回应' },
        { tier: 'poor', mods: {}, text: '让学校自己去找发布的人删视频' }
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
        { tier: 'great', mods: {}, text: '当晚联系制作方加班改字，同步准备备用方案（遮挡+桌牌），发布口径不受影响' },
        { tier: 'good', mods: {}, text: '用同色贴字先改，明早提前到场检查' },
        { tier: 'pass', mods: {}, text: '先这么用，现场口头说明一下' },
        { tier: 'poor', mods: {}, text: '让摄影只拍人不拍背景板' }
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
        { tier: 'great', mods: {}, text: '按原创、转载分类统计并去重，附链接清单，同时把考核口径改成原创为主' },
        { tier: 'good', mods: {}, text: '去重后按实际数报，附说明' },
        { tier: 'pass', mods: {}, text: '照台账报，注明「含转载」' },
        { tier: 'poor', mods: {}, text: '把转载都算成原创，数字先交上去' }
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
        { tier: 'great', mods: {}, text: '按地址聚类上门核实，无法联系或地址不实的列入异常并移交稽查，同时把风险特征写进后续筛查规则' },
        { tier: 'good', mods: {}, text: '先跑那个写字楼，核实不了的上报异常' },
        { tier: 'pass', mods: {}, text: '电话核一遍，通了就算核实' },
        { tier: 'poor', mods: {}, text: '全部标记「已核查」，先销号' }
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
        { tier: 'great', mods: {}, text: '当场查清卡在哪个环节并给出明确时限，留下联系方式；同时把退税进度查询做成可自查的渠道' },
        { tier: 'good', mods: {}, text: '查清环节，告知预计时间并留电话' },
        { tier: 'pass', mods: {}, text: '让他回去等，到账会通知' },
        { tier: 'poor', mods: {}, text: '说是上级的事，我们也没办法' }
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
        { tier: 'great', mods: {}, text: '按急件申请采购、同时申请临时借用和增开窗口分流，把排队时长公示并接受监督' },
        { tier: 'good', mods: {}, text: '急件申报，先增开一个窗口' },
        { tier: 'pass', mods: {}, text: '等采购，坏了就重启' },
        { tier: 'poor', mods: {}, text: '把坏机器先撤走，少一台也没人发现' }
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
        { tier: 'great', mods: {}, text: '拆分税种和增长来源，如实说明清欠占比并分析主体税种走势，附后续研判' },
        { tier: 'good', mods: {}, text: '把清欠部分单列说明，其余按实际报' },
        { tier: 'pass', mods: {}, text: '按总数报，不提结构' },
        { tier: 'poor', mods: {}, text: '把清欠挪到下月，让本月增长看起来平缓' }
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
        { tier: 'great', mods: {}, text: '按片区实地核验并分类处置（歇业、变更、注销），把核验结果和照片入档，同步更新系统' },
        { tier: 'good', mods: {}, text: '先核一条街，把明显关门的注销' },
        { tier: 'pass', mods: {}, text: '电话核一遍，通了的算在营' },
        { tier: 'poor', mods: {}, text: '照系统数报，不实地核' }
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
        { tier: 'great', mods: {}, text: '现场清点取证、做询问笔录，查明来源和数量，涉嫌违法的依法处理并追溯上游' },
        { tier: 'good', mods: {}, text: '暂扣卷烟、登记数量，让摊主来说明来源' },
        { tier: 'pass', mods: {}, text: '口头警告，让他把箱子收起来' },
        { tier: 'poor', mods: {}, text: '看只卖了两条，登记一下就走了' }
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
        { tier: 'great', mods: {}, text: '先盘清数量并分区码放，申请临时库位和处置流程，受潮的单独登记评估' },
        { tier: 'good', mods: {}, text: '盘一遍、码整齐，申请加个临时库位' },
        { tier: 'pass', mods: {}, text: '照原样堆着，月底再说' },
        { tier: 'poor', mods: {}, text: '受潮的几箱先处理掉，别让人看见' }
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
        { tier: 'great', mods: {}, text: '逐笔追溯订单和配送记录补齐流向，无法追溯的如实说明并排查是否存在违规倒卖' },
        { tier: 'good', mods: {}, text: '按订单系统补齐，补不上的注明' },
        { tier: 'pass', mods: {}, text: '统一填「零售客户」，先报上去' },
        { tier: 'poor', mods: {}, text: '把缺少记录的批次从报表里删掉' }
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
        { tier: 'great', mods: {}, text: '先通过行业协会和平台找联系人做小范围座谈，讲清用途和保密要求，自愿填报、不摊派指标' },
        { tier: 'good', mods: {}, text: '找两三个愿意配合的先做，再逐步扩' },
        { tier: 'pass', mods: {}, text: '按平台上的公开信息填一张名单报上去' },
        { tier: 'poor', mods: {}, text: '让各街道把辖区网红的名字都报上来' }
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
        { tier: 'great', mods: {}, text: '当场下达隐患告知书，讲清责任和后果，协调消防和属地共同督促，改造期间落实临时防范措施' },
        { tier: 'good', mods: {}, text: '下发整改通知，约定复查时间' },
        { tier: 'pass', mods: {}, text: '口头提醒，让他们自己看着办' },
        { tier: 'poor', mods: {}, text: '既然不配合，就登记「已检查」回去' }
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
        { tier: 'great', mods: {}, text: '补齐合规票据或按规定说明情况，超支部分走调整程序，同时把后续活动预算细化到项' },
        { tier: 'good', mods: {}, text: '找场地方补开发票，超支部分写说明' },
        { tier: 'pass', mods: {}, text: '用别的票据顶上，先把账报了' },
        { tier: 'poor', mods: {}, text: '把超支的金额拆到别的科目里' }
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
        { tier: 'great', mods: {}, text: '如实说明摸底范围和口径限制，提出通过协会、园区、平台补摸的计划，不硬凑数字' },
        { tier: 'good', mods: {}, text: '说明口径，并去园区补摸一轮再报' },
        { tier: 'pass', mods: {}, text: '按现有数据报，附注「统计口径有限」' },
        { tier: 'poor', mods: {}, text: '按人口比例估几个数填上' }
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
        { tier: 'great', mods: {}, text: '按反映人和事项合并去重、标注处理状态，重复件书面告知处理结果，转办件明确主办单位' },
        { tier: 'good', mods: {}, text: '合并重复件，给反映人一个书面答复' },
        { tier: 'pass', mods: {}, text: '先挂着，等有空再合' },
        { tier: 'poor', mods: {}, text: '把重复的删掉，台账数就少了' }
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
        { tier: 'great', mods: {}, text: '调整问话顺序，先问客观事实（时间、签字、经手人）再问判断，出示已有材料逐项核对' },
        { tier: 'good', mods: {}, text: '换几个具体问题切入，把关键环节问清' },
        { tier: 'pass', mods: {}, text: '按提纲问完，记录「称记不清」' },
        { tier: 'poor', mods: {}, text: '让他回去写个情况说明交上来' }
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
        { tier: 'great', mods: {}, text: '邀请见证人到场、笔录记录拒签事实和理由，告知申诉渠道和期限，同时书面通知本人所在单位' },
        { tier: 'good', mods: {}, text: '找见证人记录拒签，把材料留档' },
        { tier: 'pass', mods: {}, text: '把决定书留在单位，让单位转交' },
        { tier: 'poor', mods: {}, text: '代签一个名字，程序先走完' }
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
        { tier: 'great', mods: {}, text: '逐案核对执行到位情况、限期补正并书面反馈，把执行情况纳入年度考核' },
        { tier: 'good', mods: {}, text: '通知单位限期补正，报之前再核一遍' },
        { tier: 'pass', mods: {}, text: '按单位报的填，注明「以单位报送为准」' },
        { tier: 'poor', mods: {}, text: '那两件写成「已执行」，先报上去' }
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
