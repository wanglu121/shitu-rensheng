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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清口径协调整体答复：逐件核当年口径，能答复的答复，对不齐的列出分歧与依据，约委员会督查室当面碰一次；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按职责拆单分批办理：按各部门现职责分工拆单，限期各自拟稿，办公室统稿后集中答复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定争议牵头：提交旧口径和现职责差异，待统一部署；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意等二次催办：只挑急件应付，放任其他督办超期" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协商人选期限并落实交接：和组织部当面商定人选与时间表，抽调与工作交接同步安排，留好AB角" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采取分批轮换抽调：在专班同意前提下保留必要在岗骨干，衔接岗位职责" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请组织部门调整名单：说明人手约束，等待正式抽调决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "答应抽调却拖人不报到：表面配合，实际阻挠专班组建" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对两家数据形成签审稿：约两家业务口逐数核对，分歧处注明统计口径，稿子两家分管领导先签再上会；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟沿政府公开数据编稿并附差异说明：以政府公开数据为准统一口径，差异附脚注，按期送审；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请分管领导核定数据：并列原始来源及疑点，待审定再统一成稿；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意把争议丢到会上：不核不报请审定，让会议现场代替经办核对" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类交办重点建议并当面沟通：分类定承办单位，连续两年提的列重点，约领衔代表面对面沟通后再书面答复；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按职责分解逐件书面答复：按职责分解交办，明确联络员，逐件按期答复并抄送主席团；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定重复建议办理方案：提交历年答复及争议，待审定后转办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚写已列计划骗过时限：实际无方案却模糊承诺" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实修改报告接受监督：当面向常委会工作机构请教关注点，问题部分写实写透，数据逐条给来源" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批补充深度材料：先补核心问题和数据，其他证明附后续补交时间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请工作机构明确退回要求：提交差异和待核事项，待审定后再报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "原稿重送谎称已改：明知未按意见修改，虚假附注蒙混过关" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "合法调整施工组织并如实展示进度：调整施工组织抢收尾，同时备一套如实进度表，视察路线加一段未完工说明牌" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按现状开放视察说明收尾计划：按现状开放视察，提前准备完整的进度与收尾计划汇报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认视察安全安排：如实标出未完工程，等待工作机构审定路线" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "彩布遮挡未完工现场：介绍只讲成效，隐瞒真实进度" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实口径如实准备执行答询：逐组数据定口径出说明，专人与常委会工作机构预对一遍，备好典型案件实例" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定报送为统一统计数据：注明时点和算法，个案说明依法另补" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定统计口径：并列内部两组数和来源，待负责人核定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "明知不一致仍直接报数：把核对责任推给询问现场，掩盖数据问题" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实庭审程序整改并逐条反馈：逐条对照整改，回函附具体措施与时限，邀请代表复盘旁听流程" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分庭室分期整改：先改秩序和说明问题，制度调整另报审，不改个案判决" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定整改边界：整理意见和法定程序依据，待有权审判负责人决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借独立审判挡掉全部意见：把合法程序建议也拒之门外" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟归集原始证据依法组织应诉：组建应诉专班，逐项列证据清单，找不到的如实说明并补做情况说明，与法院沟通举证安排；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟由法律顾问集中拟答辩：各科室提供真实现有证据，缺项单列后续核查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟依法申请举证安排：提交缺项原因和已有材料，等待法院决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借延期故意拖延举证：申请后仍不核不交，赌开庭前再应付" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "合并新旧建议落实整改：把旧账一并摆上桌，去年未完项定时间表，回函如实说明进度与计划，约法院当面通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期先补旧账再纠新问题：如实报告两批进度，新问题不隐瞒" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定整改资源和期限：提交旧欠项及新建议，待集体方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "空称推进掩盖整改停滞：不列时限措施，隐去去年未完成整改" }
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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "协调法定职责内口径和安置方案：会前与法院、税务、社保逐家对口径，职工安置先出兜底草案，会上只定分歧项" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "落实职工救助再对资产口径：不干预法院处置，税社保分歧依法另报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请府院会研究程序衔接：并列三方依据，未授权不承诺负担" },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, decide: 'improper', text: "空表支持私下推卸责任：不准备安置方案，会上把法定负担甩给别人" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "修订审批流程并接受复核：按建议书逐条改流程，修订审批细则，回函附新流程文本，请监察院复核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段改本岗流程：跨科室争议另报协调，回函说明真实安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定流程修改权限：列建议及职责接口，待有权负责人决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用旧制度挡整改：明知漏洞仍只解释不改，放任风险" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调程序堵点维护独立办案：只谈流程堵点与数据，纪要写「建议」不写「定论」，涉及个案的一律退出议题" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定认领为本系统接口：先改职责内衔接问题，不代其他机关定案" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定会议协调边界：提交流程依据，涉及实体事项依法退出议题" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借协调会预定个案倾向：推动统一判案认识，干预独立审判" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法确定共享范围和保密责任：先与政法委商定数据清单与密级范围，能共享的共享，敏感项说明依据，台账按期建" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "共享公开统计暂缓敏感项：报统计口径内的公开数据，敏感项暂缓并说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审批敏感数据共享：列清密级和用途，待授权后交付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泛称涉密拒绝所有报送：明知含公开数据仍整体拖延" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实统一事实并协调三方时序：定一套统一事实口径，三份材料同源出具，主动约三家碰一次对齐进度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "共用底稿分别按职责报送：指定一个科室出底稿，三家要的材料从底稿派生，按期报送" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认争议事实和出口：提交三方需求及疑点，待审核后供稿" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "分别编漂亮材料迎合三方：明知口径冲突仍虚报成效" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实三方关注点并纠正程序：按三家关注点分别备材料，补偿标准逐条带依据，程序瑕疵提前自纠并在会上如实说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定本部门答询范围：其他问题完整记录转有权单位，按时补充" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定听证材料：提交补偿依据与程序疑点，待主管负责人审核" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推下属上台承担难题：把本岗应回应问题全甩给下属单位" }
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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "承担汇总协调并保留各方决定权：主动承担牵头并限定范围：只汇总不裁定，分歧项列明各家口径报联席会议定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "沿惯例分段牵头汇总：本系统先核指标，跨系统争议提请联席会" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请联席会确定牵头：并列各方口径和职责，等待合法分工" },
        { tier: 'poor', mods: {}, attr: { net: -1 }, decide: 'improper', text: "压住指标表不签：用拖延逼其他单位担责，妨碍会签" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实差异提出补救时限：未完成项如实列原因、补救措施与新的时限，口径变化项附变更依据，会前送各家；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中补齐可完成事项：不能赶完的如实说明，口径变化保留依据；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定承诺调整：提交未完成原因和变更依据，待主管负责人确认；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚填基本完成：隐去欠办事实，等被追问才补细节" }
      ]
    }

  ], 'xsys');
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
