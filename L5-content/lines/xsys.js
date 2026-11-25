/* ============================================================================
 * L5-content/lines/xsys.js —— 跨系统协作线（用户 2026-11-10）
 * ----------------------------------------------------------------------------
 * 五组系统对：委员会↔政府、民众代表大会↔政府、民大↔法检监、
 * 政府↔法检监、委员会↔法检监。跨系统事件对所有条线玩家开放
 * （pickable 白名单并入，不算「穿错制服」——这件事本来就跨系统）。
 * 来源一律 cross（跨部门/跨系统转交），语料遵守架空设定：
 * 委员会（党委）/ 民众代表大会（人大）/ 政务院与各级政府 / 法院·检察院·监察院。
 * 挂闸口径（用户 2026-11-25 裁定）：xsys 模板若事务实质上只属于某一系统口
 * （如民大→政府的监督链、法院→政府的司法建议），必须声明 sysGate 限定投放口；
 * 确实四方通用的（X1.a/b/c/d 及 theme 主题族）须显式声明 crossAll: true，
 * 由 _dev/lint.js 校验，二者必居其一。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var C = ST.content;
  if (!C.lineOrder || C.lineOrder.indexOf('xsys') < 0) {
    C.defineLine({
      key: 'xsys', name: '跨系统协作', tier: '一般',
      depts: [],
      clusters: ['office_affairs', 'justice', 'livelihood'],
      note: '跨系统转交与协作：委员会/民大/政府/法检监四系统之间的事务'
    });
  }

  C.addTemplates([

    /* ============ 委员会 ↔ 政府 ============ */
    {
      id: 'xsys.C1.a', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 1, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 0,
      seatGate: ['head'],   /* 政府口整体事务：督办单打包转政府办公室，只投政府班子/政府办 */
      sysGate: ['gov'],   /* 委员会督办单的接收方是政府办（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '委员会办公室转来{cnt}件督办单，件件要政府口答复',
      body: '委员会督查室把{cnt}件督办单打包转到政府办公室，要求逐件书面答复、附佐证材料。有几件的口径当年就没对齐，现在翻出来重说，谁来牵头都没写明。',
      slots: { cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐件核当年口径，能答复的答复，对不齐的列出分歧与依据，约委员会督查室当面碰一次' },
        { tier: 'good', mods: {}, text: '按各部门现职责分工拆单，限期各自拟稿，办公室统稿后集中答复' },
        { tier: 'pass', mods: {}, text: '按督办单顺序原样转给相关部门，要求按期交材料，汇总即报' },
        { tier: 'poor', mods: {}, text: '先拖着，等委员会催第二遍再挑急的答几件' }
      ]
    },
    {
      id: 'xsys.C1.b', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      sysGate: ['gov'],   /* 抽调的是政府口骨干，被抽单位必是政府部门（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '委员会要抽调政府口的骨干进专班，点名要你们的人',
      body: '专项工作专班组建，委员会组织部点名要你们{cnt}名业务骨干，一去至少半年。人走了手里的摊子没人接；不去，专班牵头单位的面子挂不住。',
      slots: { cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '和组织部当面商定人选与时间表，抽调与工作交接同步安排，留好AB角' },
        { tier: 'good', mods: {}, text: '按名单放人，要求专班明确回岗时间，内部先把交接排出来' },
        { tier: 'pass', mods: {}, text: '报告在岗人手紧张，请组织上考虑换别人' },
        { tier: 'poor', mods: {}, text: '答应得痛快，人拖着不报到，等专班催再说' }
      ]
    },
    {
      id: 'xsys.C1.c', affair: 'clerical', phase: 4, roles: ['C'], size: 1, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      seatGate: ['head'],   /* 政府口专项汇报，政府班子视角 */
      sysGate: ['gov'],   /* 汇报主体是政府口（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '委员会全会要听政府口专项汇报，材料还没对齐',
      body: '委员会全会{days}后听取专项工作汇报，汇报稿要政府与委员会两家口径一致。初稿里几处数字两家各有一套，谁的说法为准没人拍板。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '约两家业务口逐数核对，分歧处注明统计口径，稿子两家分管领导先签再上会' },
        { tier: 'good', mods: {}, text: '以政府公开数据为准统一口径，差异附脚注，按期送审' },
        { tier: 'pass', mods: {}, text: '用上次汇报的框架改一改，数字沿用政府年报口径' },
        { tier: 'poor', mods: {}, text: '把分歧原样写进稿子，让会上现场争' }
      ]
    },

    /* ============ 民众代表大会 ↔ 政府 ============ */
    {
      id: 'xsys.P1.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1, cluster: 'livelihood',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      sysGate: ['gov'],   /* 代表建议的承办方是政府部门（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民大主席团转来代表建议{cnt}件，办结时限卡在两个月',
      body: '民大主席团交办代表建议{cnt}件，其中几件连续两年提出、答复年年一样。代表联名要求当面答复，办理方案还没影。',
      slots: { cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '分类定承办单位，连续两年提的列重点，约领衔代表面对面沟通后再书面答复' },
        { tier: 'good', mods: {}, text: '按职责分解交办，明确联络员，逐件按期答复并抄送主席团' },
        { tier: 'pass', mods: {}, text: '按惯例格式答复，能引用政策的多引几段' },
        { tier: 'poor', mods: {}, text: '答复先写「已列入计划」，措辞模糊一点，先过时限' }
      ]
    },
    {
      id: 'xsys.P1.b', affair: 'deliberative', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      seatGate: ['head'],   /* 政府专项报告被审议，政府班子视角 */
      sysGate: ['gov'],   /* 被审议的报告是政府专项报告（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民大常委会要审议政府专项报告，初稿被退回两次',
      body: '专项报告初稿送民大常委会工作机构征求意见，两次被退：一次说成绩写太满，一次说问题部分只有半页。{days}后就要上会，报告再不过审就得换议题。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当面向常委会工作机构请教关注点，问题部分写实写透，数据逐条给来源' },
        { tier: 'good', mods: {}, text: '按两次意见逐条改，问题部分扩到与成绩相当篇幅，按期重报' },
        { tier: 'pass', mods: {}, text: '文字上再修饰一轮，问题部分加两句「正在研究」' },
        { tier: 'poor', mods: {}, text: '原稿再送一遍，附一句「已按意见修改」' }
      ]
    },
    {
      id: 'xsys.P1.c', affair: 'executive', phase: 5, roles: ['M'], size: 1, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 2, decay: 0,
      sysGate: ['gov'],   /* 被视察的是政府重点项目（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表视察点定了你们的项目，现场还有一处没完工',
      body: '民大视察{days}后来看你们的重点项目，路线定死了。现场有一处附属工程还差收尾，围挡一拆就是工地裸露，代表要是问进度计划，数字得对得上。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调整施工组织抢收尾，同时备一套如实进度表，视察路线加一段未完工说明牌' },
        { tier: 'good', mods: {}, text: '按现状开放视察，提前准备完整的进度与收尾计划汇报' },
        { tier: 'pass', mods: {}, text: '把视察动线改到已完工区段，围挡后侧不动' },
        { tier: 'poor', mods: {}, text: '连夜围彩布把未完工部分挡死，介绍材料只讲已完工段' }
      ]
    },

    /* ============ 民大 ↔ 法检监 ============ */
    {
      id: 'xsys.J1.a', affair: 'deliberative', phase: 2, roles: ['D'], size: 1, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['legal'],
      title: '民大常委会要专题询问执行工作，数据要提前对',
      body: '民大常委会{days}后专题询问执行工作，要求法院提前报送结案率、到位率等数据。有几组数据内部两个口径，问询现场对不上就是事件。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐组数据定口径出说明，专人与常委会工作机构预对一遍，备好典型案件实例' },
        { tier: 'good', mods: {}, text: '按统一口径重报一遍，标注统计时点，问询前送达' },
        { tier: 'pass', mods: {}, text: '把去年答问的底稿翻出来改改数据送上去' },
        { tier: 'poor', mods: {}, text: '数据先照内部通报报，口径问题等现场问起来再解释' }
      ]
    },
    {
      id: 'xsys.J1.b', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['legal'],
      title: '代表旁听庭审后的意见函转到了院里',
      body: '民大组织的旁听活动结束，代表意见函转来：庭审节奏、法言法语太多听不懂、法庭秩序有瑕疵。函上{days}日内要书面反馈整改安排。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐条对照整改，回函附具体措施与时限，邀请代表复盘旁听流程' },
        { tier: 'good', mods: {}, text: '把意见分解到庭室，限期反馈，汇总后书面答复' },
        { tier: 'pass', mods: {}, text: '回函写「已转相关庭室研究落实」，不展开细节' },
        { tier: 'poor', mods: {}, text: '回函强调「庭审依法独立进行」，把意见挡回去' }
      ]
    },

    /* ============ 政府 ↔ 法检监 ============ */
    {
      id: 'xsys.J2.a', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      seatGate: ['head'],   /* 政府决定被诉、政府口应诉，政府班子视角 */
      sysGate: ['gov'],   /* 被诉的是政府决定，应诉责任在政府口（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政府项目被诉，应诉材料散在各科室',
      body: '一纸诉状把政府的{subject}决定告了，应诉举证责任在政府口。证据散在几个科室，有的原始记录找不到，答辩期只剩{days}。',
      slots: { days: { kind: 'days' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '组建应诉专班，逐项列证据清单，找不到的如实说明并补做情况说明，与法院沟通举证安排' },
        { tier: 'good', mods: {}, text: '指定牵头科室汇齐现有材料，委托法律顾问起草答辩状，按期提交' },
        { tier: 'pass', mods: {}, text: '把材料堆给法律顾问，答辩状让人家看着写' },
        { tier: 'poor', mods: {}, text: '申请延期，先拖着，等开庭前再说' }
      ]
    },
    {
      id: 'xsys.J2.b', affair: 'supervisory', phase: 3, roles: ['M'], size: 1, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      sysGate: ['gov'],   /* 司法建议书的接收方是政府部门（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '司法建议书又来了，去年那份还没整改完',
      body: '法院就{subject}的合规问题发来司法建议书，要求{days}内书面回复。去年同类建议的整改只做了半截，台账还在，这次回复绕不开上次的旧账。',
      slots: { days: { kind: 'days' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把旧账一并摆上桌，去年未完项定时间表，回函如实说明进度与计划，约法院当面通报' },
        { tier: 'good', mods: {}, text: '先补齐去年未完项，再对新建议逐条回应，按期回函' },
        { tier: 'pass', mods: {}, text: '只回应新建议，回函不提去年那份' },
        { tier: 'poor', mods: {}, text: '回函写「整改正在推进」，不附任何时限与措施' }
      ]
    },
    {
      id: 'xsys.J2.c', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 1,
      seatGate: ['head'],   /* 职工安置政府兜底方案，政府班子视角 */
      sysGate: ['gov'],   /* 府院联动里政府是兜底与协调方（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '破产处置府院联动会，政府的口子和法院的程序对不上',
      body: '辖区一家企业进入破产程序，府院联动会{days}后开：职工安置要政府兜底方案，资产处置要法院主导，税务、社保的欠账口径三家各说一套。',
      slots: { days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '会前与法院、税务、社保逐家对口径，职工安置先出兜底草案，会上只定分歧项' },
        { tier: 'good', mods: {}, text: '按各自职责准备材料，会上指定牵头单位再合口径' },
        { tier: 'pass', mods: {}, text: '带部门现有报表参会，会上边听边记' },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, text: '先表态「支持法院工作」，具体负担会上再推' }
      ]
    },
    {
      id: 'xsys.J2.d', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      sysGate: ['gov'],   /* 监察建议书点名的是政府审批环节（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监察院发来监察建议书，点名一个审批环节',
      body: '监察院在案件调查中发现{subject}的审批环节有制度漏洞，发来监察建议书要求{days}内书面反馈整改情况。整改就要动审批流程，牵涉好几个科室。',
      slots: { days: { kind: 'days' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按建议书逐条改流程，修订审批细则，回函附新流程文本，请监察院复核' },
        { tier: 'good', mods: {}, text: '能改的先改，涉及跨科室的重拟方案报分管定，按期回函' },
        { tier: 'pass', mods: {}, text: '回函说明「已组织学习、将研究完善」' },
        { tier: 'poor', mods: {}, text: '回函强调流程「有制度依据」，不改只解释' }
      ]
    },

    /* ============ 委员会 ↔ 法检监 ============ */
    {
      id: 'xsys.J3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 1, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['party'],
      title: '委员会政法口的协调会，议题是程序衔接不是案子本身',
      body: '委员会政法委{days}后召集程序衔接会：侦查、起诉、审判的期限衔接有堵点，各家都提对家的问题。会议纪要怎么写，写重了就像在定案子。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '只谈流程堵点与数据，纪要写「建议」不写「定论」，涉及个案的一律退出议题' },
        { tier: 'good', mods: {}, text: '按准备的材料陈述本系统困难，衔接问题认领到岗' },
        { tier: 'pass', mods: {}, text: '会上多听少说，纪要送审时再把把关' },
        { tier: 'poor', mods: {}, text: '借会提个别案件的倾向意见，推动「统一认识」' }
      ]
    },
    {
      id: 'xsys.J3.b', affair: 'clerical', phase: 4, roles: ['D'], size: 1, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      sysGate: ['party'],
      title: '委员会要政法系统数据台账，月底前建好',
      body: '委员会政法委要建跨系统的数据台账，法院{days}内要报送首批数据。案件数据涉密范围、报什么不报什么，内部还没定过规矩。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先与政法委商定数据清单与密级范围，能共享的共享，敏感项说明依据，台账按期建' },
        { tier: 'good', mods: {}, text: '报统计口径内的公开数据，敏感项暂缓并说明' },
        { tier: 'pass', mods: {}, text: '把现有报表原样交一份' },
        { tier: 'poor', mods: {}, text: '以「数据涉密」为由暂不报送，等催再说' }
      ]
    },

    /* ============ 跨系统民生类（多点联动）============ */
    {
      id: 'xsys.X1.a', affair: 'executive', phase: 3, roles: ['M'], size: 1, cluster: 'livelihood',
      source: 'cross', urgency: 1, priority: 2, decay: 2,
      seatGate: ['head'],   /* 三线材料统一口径，牵头统筹视角 */
      crossAll: true,   /* 欠薪案三方（政府/法院/委员会信访）都可能是玩家所在口（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一件欠薪案牵出三方，政府、法院、委员会都要材料',
      body: '一起欠薪纠纷同时走了三条线：人社在调解、法院在立案、委员会信访室在督办。三个口子各要一套材料，口径不一致马上就会互相打架，{days}内都要交。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定一套统一事实口径，三份材料同源出具，主动约三家碰一次对齐进度' },
        { tier: 'good', mods: {}, text: '指定一个科室出底稿，三家要的材料从底稿派生，按期报送' },
        { tier: 'pass', mods: {}, text: '谁催得急先给谁，各写各的' },
        { tier: 'poor', mods: {}, text: '每家给的材料都往好看了写，口径不一致以后再说' }
      ]
    },
    {
      id: 'xsys.X1.b', affair: 'executive', phase: 5, roles: ['D', 'M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 1, priority: 2, decay: 0,
      seatGate: ['head'],   /* 「政府这边要回应工期与就业」，政府班子视角 */
      crossAll: true,   /* 听证会民大/政府/监察院都派人，四方通用（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '重点项目的听证会，人大、政府、监察院都派了人',
      body: '{place}重点项目听证会{days}后开，民大代表要问征地补偿标准，监察院关注程序合规，政府这边要回应工期与就业。三家的关注点写在一张议程上。',
      slots: { place: { kind: 'place' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, text: '按三家关注点分别备材料，补偿标准逐条带依据，程序瑕疵提前自纠并在会上如实说明' },
        { tier: 'good', mods: {}, text: '准备好本部门职能范围的答问口径，其余如实记录带回研究' },
        { tier: 'pass', mods: {}, text: '带现成项目材料参会，问什么答什么' },
        { tier: 'poor', mods: {}, text: '让下属单位替会上台，难答的问题往他们身上引' }
      ]
    },
    {
      id: 'xsys.X1.c', affair: 'executive', phase: 6, roles: ['M'], size: 1, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      seatGate: ['head'],   /* 四系统考核牵头汇总，政府班子/综合协调视角 */
      crossAll: true,   /* 会签四方都可能轮到牵头（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '四系统联席的年度考核指标要会签，谁牵头定不下来',
      body: '年度跨系统考核指标表{days}后会签，委员会、政府、民大、监察院各有各的口径，牵头栏空着，谁牵头谁就要担汇总责任。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '主动承担牵头并限定范围：只汇总不裁定，分歧项列明各家口径报联席会议定' },
        { tier: 'good', mods: {}, text: '建议按历史惯例确定牵头单位，本系统指标先自查一遍' },
        { tier: 'pass', mods: {}, text: '本系统部分先签，牵头问题等别人表态' },
        { tier: 'poor', mods: {}, attr: { net: -1 }, text: '把指标表压在手里不签，等联席会开完再说' }
      ]
    },
    {
      id: 'xsys.X1.d', affair: 'executive', phase: 7, roles: ['C'], size: 1, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 0,
      crossAll: true,   /* 对账会上四方都要逐项说明（用户 2026-11-25 裁定） */
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终四系统工作对账，你们有{cnt}项进度对不上',
      body: '跨系统年度对账会前，对照表上你们有{cnt}项进度与年初承诺对不上：有的口径变了，有的确实没做完。对账会上要逐项说明。',
      slots: { cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '未完成项如实列原因、补救措施与新的时限，口径变化项附变更依据，会前送各家' },
        { tier: 'good', mods: {}, text: '能赶的赶一赶，赶不上的写说明，对账会上如实报' },
        { tier: 'pass', mods: {}, text: '挑说得过去的几项重点讲，其余一笔带过' },
        { tier: 'poor', mods: {}, text: '对账表先填「基本完成」，细节等人追问再补' }
      ]
    }

  ], 'xsys');
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
