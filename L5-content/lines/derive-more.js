/* 仕途人生 · L5 内容 · 衍生事件扩充（derive 线第二批，用户 m13510）
 * ------------------------------------------------------------------
 * 第一批 derive.js 只有 19 张，合当前角色/阶段的更少，一局下来同一张派生
 * 卡能撞上七八回——用户的原话是「还都是同样的事情在重复」。
 * 这一批补的是**后果形态**的多样性（规格 :271 / :563）：舆情发酵、上级问责、
 * 群体性事件、媒体追问、督查暗访、复议诉讼、函询约谈、考核降档…
 * 全部 line='derive'、source='bureau'、decay=false，只由 generate.js 派生段取用。
 * ------------------------------------------------------------------ */
(function () {
  'use strict';
  var ST = window.ST;
  if (!ST || !ST.content) return;
  var C = ST.content;

  C.addTemplates([    /* ================= 经办位（C）：跑腿、写说明、被叫去核对 ================= */
    {
      id: 'drv2.C2.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '12345 一周内收到七件同一事的投诉',
      body: '同一件事一周被投诉七次，工单都转到了你这里，要求 {days}内逐件答复并回访，答复口径要一致。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把七件工单归并成一条线，逐件回访、逐件留痕' },
        { tier: 'good', mods: {}, text: '先按模板逐件答复，愿意留电话的再回访' },
        { tier: 'pass', mods: {}, text: '统一复制一段解释，系统里点「已办结」' },
        { tier: 'poor', mods: {}, text: '把工单转到别的科室，注明「不属我职责」' }
      ]
    },
    {
      id: 'drv2.C3.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '当事人拿着材料来要一份书面答复',
      body: '那件事一直没给结论，当事人第三次来单位，要求出具书面答复，说不给就去申请复议。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '据实出一份书面答复，把依据、时限、救济途径都写清' },
        { tier: 'good', mods: {}, text: '先口头解释清楚，书面答复走流程报批' },
        { tier: 'pass', mods: {}, text: '让他下周再来，说领导不在' },
        { tier: 'poor', mods: {}, text: '只给一张没有落款的白条，让他签收了事' }
      ]
    },
    {
      id: 'drv2.C4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级退回你报的情况说明',
      body: '报上去的情况说明被打回，批注写着「与台账不符、请重新核实」——那份台账当初是按旧口径做的。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把新旧口径的差异列成对照表，一并报上去' },
        { tier: 'good', mods: {}, text: '按台账改说明，附一句「口径调整」带过' },
        { tier: 'pass', mods: {}, text: '把日期改到台账那个月，重新报一次' },
        { tier: 'poor', mods: {}, text: '把责任推给前任经办人，写「历史遗留」' }
      ]
    },
    {
      id: 'drv2.C5.b', noDerive: true, affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '纪检组来电话要你去谈一次',
      body: '纪检组的同志来电话，说就那件事「了解点情况」，让你 {days}内过去，不用带材料，自己来就行。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把经办经过按时间线写清带去，实话实说' },
        { tier: 'good', mods: {}, text: '如实回答，记不清的直接说记不清' },
        { tier: 'pass', mods: {}, text: '只说流程，具体细节推给科室集体决定' },
        { tier: 'poor', mods: {}, text: '先找相关人统一口径，再过去' }
      ]
    },
    {
      id: 'drv2.C6.a', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '本地自媒体发了一篇带图的稿子',
      body: '一篇题为「一件事拖了半年」的稿子在本地球圈里转开，配图是单位门口，评论区点了你的科室。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '当天把事实与进度整理成通报，请宣传口统一对外' },
        { tier: 'good', mods: {}, text: '先按程序报宣传口，自己不在群里回应' },
        { tier: 'pass', mods: {}, text: '给作者打电话，请他删稿' },
        { tier: 'poor', mods: {}, text: '在工作群里骂一句「造谣」，截图随后外流' }
      ]
    },
    /* ================= 副职／分管位（D）：签字、协调、被问责 ================= */
    {
      id: 'drv2.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '十几位群众在接访大厅坐下来不走',
      body: '那件事没办成，十几位群众在接访大厅坐下不走，要求见分管领导。信访口把电话打到了你这里。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '到场听完整诉求，当场定下答复时限和责任人' },
        { tier: 'good', mods: {}, text: '到场解释政策，把诉求收下转办' },
        { tier: 'pass', mods: {}, text: '让信访口按程序登记，自己不出面' },
        { tier: 'poor', mods: {}, text: '叫保安清场，先把人劝出去再说' }
      ]
    },
    {
      id: 'drv2.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '对方申请了行政复议',
      body: '那件事的处理决定被申请复议，法制口把答辩材料送到你桌上，要求 {days}内提交证据和依据。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把事实、程序、依据三段写实，证据原件一并交' },
        { tier: 'good', mods: {}, text: '按法制口给的样子交材料，缺的说明原因' },
        { tier: 'pass', mods: {}, text: '强调「符合惯例」，不提供具体依据' },
        { tier: 'poor', mods: {}, text: '临时补一份会议记录当依据' }
      ]
    },
    {
      id: 'drv2.D3.a', affair: 'executive', phase: 2, roles: ['D', 'E'], size: 1.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '市委督查室发来督办单',
      body: '督办单上写着「逾期未办结」，要求 {days}内书面说明原因和下一步措施，逾期将列入年度考核扣分。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 0.5 }, text: '如实说明卡在哪一环，同步报请协调解决' },
        { tier: 'good', mods: {}, text: '写清已做工作和时间表，先回单' },
        { tier: 'pass', mods: {}, text: '把「逾期」改成「正在办理」报上去' },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '让科室编一个「已协调到位」的结论' }
      ]
    },
    {
      id: 'drv2.D4.b', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计组进驻，点名要看这件事',
      body: '审计组进驻第三天就点了这件事，要调全套过程资料，还要经办人和分管领导分别作说明。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '资料一次交全，主动说明当时的判断依据' },
        { tier: 'good', mods: {}, text: '按清单交资料，说明另附' },
        { tier: 'pass', mods: {}, text: '只交结论性文件，过程材料说已归档调不出' },
        { tier: 'poor', mods: {}, text: '把关键几页抽出来，别送过去' }
      ]
    },
    {
      id: 'drv2.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几位村民带着锄头堵在工地门口',
      body: '工程停了半个月，补偿还没到位，几位村民堵在工地门口不让机械进场，施工方要求单位出面。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '现场核对补偿台账，讲清兑付节点并书面承诺' },
        { tier: 'good', mods: {}, text: '先把人请到会议室，答应一周内答复' },
        { tier: 'pass', mods: {}, text: '让施工方自己去谈，单位只做见证' },
        { tier: 'poor', mods: {}, text: '请公安来维持秩序，把人带离现场' }
      ]
    },
    {
      id: 'drv2.D6.a', noDerive: true, affair: 'executive', phase: 5, roles: ['D', 'E'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '纪委监委发来函询通知书',
      body: '函询通知书列了三个问题，要求 {days}内书面回复，说明要「实事求是、不得隐瞒」。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐条据实回复，该认的认，该说明的说明' },
        { tier: 'good', mods: {}, text: '按事实回复，把不确定的部分说明为「记不清」' },
        { tier: 'pass', mods: {}, text: '只回答程序性问题，实质问题绕开' },
        { tier: 'poor', mods: {}, text: '写成「均按集体研究办理」，把自己摘干净' }
      ]
    },
    {
      id: 'drv2.D7.a', affair: 'executive', phase: 5, roles: ['D', 'E'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度考核被提了扣分意见',
      body: '考核组把这件事写进了扣分意见，理由「推进不力」，要你在 {days}内签字确认。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '签，同时附一页说明客观原因和后续措施' },
        { tier: 'good', mods: {}, text: '签字确认，口头向考核组说明情况' },
        { tier: 'pass', mods: {}, text: '先不签，拖着等领导发话' },
        { tier: 'poor', mods: {}, text: '把扣分理由改成科室原因，报上去' }
      ]
    },
    /* ================= 分管／执行位（E）：协调、担责、被约谈 ================= */
    {
      id: 'drv2.E1.a', affair: 'executive', phase: 2, roles: ['E', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级约谈的分管领导里有你',
      body: '因为这件事，上级要约谈分管领导，名单里有你，要求带着整改措施去，不能只带解释。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '带一份能落地的整改清单，逐项定时限责任人' },
        { tier: 'good', mods: {}, text: '带整改措施去，承认推进慢' },
        { tier: 'pass', mods: {}, text: '把原因归到客观条件，措施写得笼统些' },
        { tier: 'poor', mods: {}, text: '让科室先写一份，会上照着念' }
      ]
    },
    {
      id: 'drv2.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省里专项督查组要下沉检查',
      body: '督查组下周下沉，明确要看这件事的现场和资料，还要随机走访 {place}的群众。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, text: '现场先走一遍，问题不遮，路线和名单如实给' },
        { tier: 'good', mods: {}, text: '资料备齐，现场按实际情况介绍' },
        { tier: 'pass', mods: {}, text: '提前打招呼，把沿线收拾干净' },
        { tier: 'poor', mods: {}, text: '安排「可靠」的群众接受走访' }
      ]
    },
    {
      id: 'drv2.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '生态环境督察组交办一件信访件',
      body: '督察组交办的信访件写着「长期存在、屡查屡犯」，要求 {days}内报送查处和整改情况。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场核查、取样留证，该停的停、该改的定时限' },
        { tier: 'good', mods: {}, text: '现场核查后如实报情况，整改限期推进' },
        { tier: 'pass', mods: {}, text: '报「已核查、未发现异常」，附两张照片' },
        { tier: 'poor', mods: {}, text: '让企业先停产几天，等督察组走了再开' }
      ]
    },
    {
      id: 'drv2.E4.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '财政局发来债务风险提示函',
      body: '提示函点名这件事涉及的 {money} 支出未按期结算，要求说明资金来源和化解安排。',
      slots: { money: { kind: 'money', min: 200, max: 6000 } },
      opts: [
        { tier: 'great', mods: {}, text: '如实报缺口，提出分年化解方案并纳入预算' },
        { tier: 'good', mods: {}, text: '报清已付未付，承诺年内结清一部分' },
        { tier: 'pass', mods: {}, text: '把支出拆到几个科目里，先应付过去' },
        { tier: 'poor', mods: {}, text: '让施工方先垫，账上做成「已结算」' }
      ]
    },
    {
      id: 'drv2.E5.b', noDerive: true, affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '巡视组移交了一条问题线索',
      body: '巡视移交的线索直指这件事，要求 {days}内报送核查情况和处理意见，材料要经得起复核。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐项核查到人到账，该处理的按程序处理' },
        { tier: 'good', mods: {}, text: '核查主要问题，边查边改并如实报告' },
        { tier: 'pass', mods: {}, text: '写「未发现违纪」，把程序瑕疵轻描淡写' },
        { tier: 'poor', mods: {}, text: '先找被反映的人谈话，让他自己想办法' }
      ]
    },
    {
      id: 'drv2.E6.a', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几十名职工到单位门口讨要说法',
      body: '欠付的款项拖了太久，几十名职工在门口拉起横幅，本地媒体已经到场。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '现场对话、当场定兑付时间表并公开监督电话' },
        { tier: 'good', mods: {}, text: '先请代表进来谈，承诺限期内答复' },
        { tier: 'pass', mods: {}, text: '让信访和公安先维持秩序，等单位研究' },
        { tier: 'poor', mods: {}, text: '把横幅收了、记者请走，事后再谈' }
      ]
    },
    {
      id: 'drv2.E7.b', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统计执法检查认定数据失实',
      body: '检查认定这件报表里的数据与原始记录不符，要求 {days}内整改并追究相关人员责任。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按原始记录重报，说明原因并处理责任人' },
        { tier: 'good', mods: {}, text: '限期改正重报，责任人批评教育' },
        { tier: 'pass', mods: {}, text: '补一份「更正说明」，数据不动' },
        { tier: 'poor', mods: {}, text: '把原始记录也改成一致' }
      ]
    },
    /* ================= 主官位（M）：拍板、担责、被追责 ================= */
    {
      id: 'drv2.M1.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '班子会上有人把这件事摆到了桌面上',
      body: '会上有人直接问「这件事到底卡在哪」，会议室里的目光都落到你这边。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '如实说卡点、说自己责任，当场定下时间表' },
        { tier: 'good', mods: {}, text: '说明进展和困难，请班子支持' },
        { tier: 'pass', mods: {}, text: '说「正在推进」，把议题带过去' },
        { tier: 'poor', mods: {}, text: '把原因推到科室和前任身上' }
      ]
    },
    {
      id: 'drv2.M2.a', noDerive: true, affair: 'executive', phase: 3, roles: ['M', 'E'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级纪委来单位宣布立案决定',
      body: '立案决定涉及一名班子成员，宣布会上要求你代表单位表态，还要配合后续调查。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '表态支持、如实配合，同步启动内部整改' },
        { tier: 'good', mods: {}, text: '表态配合，等调查结论再谈整改' },
        { tier: 'pass', mods: {}, text: '只说「坚决拥护」，具体事一句不多说' },
        { tier: 'poor', mods: {}, text: '先打电话打听案情，替人说话' }
      ]
    },
    {
      id: 'drv2.M4.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政务院大督查转办一件问题',
      body: '大督查转办的问题指向这件事，要求 {days}内报送核查结果，报送材料将公开。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '成立专班核查，问题不遮、整改到点、材料可公开' },
        { tier: 'good', mods: {}, text: '按实核查报送，边报边改' },
        { tier: 'pass', mods: {}, text: '口径统一成「已整改」，先报上去' },
        { tier: 'poor', mods: {}, text: '找关系打听转办来源，先把报送压住' }
      ]
    },
    {
      id: 'drv2.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '中央环保督察组下沉，点名要见你',
      body: '督察组下沉第一天就点名要见主要负责人，问的是这件事为什么长期没有解决。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '当面讲清事实与责任，当场认领整改任务' },
        { tier: 'good', mods: {}, text: '如实汇报进展与困难，提出整改方案' },
        { tier: 'pass', mods: {}, text: '介绍已做工作，尽量少提问题' },
        { tier: 'poor', mods: {}, text: '让分管和科室先答，自己只作总结' }
      ]
    },
    {
      id: 'drv2.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'own', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '这件事上了省台晚间新闻',
      body: '省台用两分钟讲了这件事，画面里有单位大门，记者已发来采访函要求 {days}内答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '不回避，安排采访并同步公布整改举措' },
        { tier: 'good', mods: {}, text: '按宣传口安排接受采访，讲清事实' },
        { tier: 'pass', mods: {}, text: '让宣传口回一句「正在核实」，其余不谈' },
        { tier: 'poor', mods: {}, text: '托人找台里把片子撤下来' }
      ]
    },
    {
      id: 'drv2.M7.a', affair: 'executive', phase: 6, roles: ['M'], size: 2.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '离任审计把这件事列进了问题清单',
      body: '审计报告征求意见稿里，这件事被列为「决策程序不规范」，要你在 {days}内提出书面意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐条对照程序如实回应，该认的认' },
        { tier: 'good', mods: {}, text: '对主要问题作说明，承认程序有瑕疵' },
        { tier: 'pass', mods: {}, text: '一律回「经集体研究」，不涉及个人' },
        { tier: 'poor', mods: {}, text: '补做一份当时的会议记录附上去' }
      ]
    },
    /* ================= 一把手／主官（P）：全局后果 ================= */
    {
      id: 'drv2.P1.a', noDerive: true, affair: 'executive', phase: 3, roles: ['P', 'M'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省委巡视组反馈意见里点了这件事',
      body: '反馈意见写「群众反映强烈、长期未得到解决」，整改方案要 {days}内报省委巡视办。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '列入班子整改台账，明确牵头人和时限，公开进度' },
        { tier: 'good', mods: {}, text: '制定整改方案，按季度报进展' },
        { tier: 'pass', mods: {}, text: '方案写得全面，具体措施留给部门' },
        { tier: 'poor', mods: {}, text: '把「长期未解决」改成「正在推进」报上去' }
      ]
    },
    {
      id: 'drv2.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '事故调查组进驻，要你作书面检查',
      body: '调查组认定这件事负有领导责任，要求你 {days}内提交书面检查，并配合问询。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '检查写到具体环节和自身责任，配合调查到底' },
        { tier: 'good', mods: {}, text: '如实写检查，承认领导责任' },
        { tier: 'pass', mods: {}, text: '检查写得原则，多谈客观少谈自己' },
        { tier: 'poor', mods: {}, text: '把责任压到具体经办人身上' }
      ]
    },
    {
      id: 'drv2.P4.a', affair: 'executive', phase: 3, roles: ['P', 'M'], size: 2.0, cluster: 'livelihood',
      source: 'bureau', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几百名群众聚集，市里要求你到现场',
      body: '聚集人数已经上百，市里电话打来要求主要负责人到场处置，现场情绪很激动。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '到场直接对话，当场给出兑付时间表和责任人' },
        { tier: 'good', mods: {}, text: '到场听取诉求，承诺限期答复' },
        { tier: 'pass', mods: {}, text: '先派分管到场，自己在指挥部调度' },
        { tier: 'poor', mods: {}, text: '要求公安先清场，再谈后续' }
      ]
    },
    {
      id: 'drv2.P5.a', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '区域限批的函摆到了你面前',
      body: '因为这件事整改不到位，上级对 {place} 实行区域限批，新项目一律暂停审批。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, text: '集中力量攻坚整改，定期向上报告争取解限' },
        { tier: 'good', mods: {}, text: '制定整改清单，先解决突出问题' },
        { tier: 'pass', mods: {}, text: '向上说明客观困难，争取豁免几个项目' },
        { tier: 'poor', mods: {}, text: '先让项目换个名目继续报批' }
      ]
    },
    {
      id: 'drv2.P6.b', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省政府发来债务风险预警函',
      body: '预警函把 {place} 列入重点关注名单，这件事涉及的 {money} 被点了名。',
      slots: { place: { kind: 'place', local: true }, money: { kind: 'money', min: 500, max: 9000 } },
      opts: [
        { tier: 'great', mods: {}, text: '如实上报债务底数，压减支出、分年化解' },
        { tier: 'good', mods: {}, text: '上报化解方案，先控增量' },
        { tier: 'pass', mods: {}, text: '把债务挪到平台公司账上，报表好看些' },
        { tier: 'poor', mods: {}, text: '继续举债把眼前的窟窿填上' }
      ]
    },
    {
      id: 'drv2.C7.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '补偿兑付名单公示后收到实名反映',
      body: '那件事的兑付名单刚公示，就有实名反映说「名单里有经办人亲属」，要求 {days}内核查并书面答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐户核对台账与银行流水，核查结果书面公开' },
        { tier: 'good', mods: {}, text: '按程序复核名单，发现问题即纠正并答复' },
        { tier: 'pass', mods: {}, text: '把反映件转给纪检组，自己不再跟进' },
        { tier: 'poor', mods: {}, text: '直接答复「反映不实」，不作核查' }
      ]
    },
    {
      id: 'drv2.C8.a', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上报的经营数据被要求逐笔核对',
      body: '那件事之后，上级要对涉及的经营数据逐笔核对，经办的台账、凭证、流水都得能对上，{days}内报自查结果。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐笔核对，差异如实说明并同步调账' },
        { tier: 'good', mods: {}, text: '核对主要科目，差异附情况说明' },
        { tier: 'pass', mods: {}, text: '只对报表，凭证抽几张应付过去' },
        { tier: 'poor', mods: {}, text: '让企业自己出一份「核对一致」的证明' }
      ]
    },
    {
      id: 'drv2.D8.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审计点名将那笔资产处置违规',
      body: '审计报告认定那件事涉及的资产处置程序违规，要求 {days}内整改并追回损失，整改清单要分管领导签字。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐项整改，该追回的追回，同步完善制度' },
        { tier: 'good', mods: {}, text: '按清单整改，损失分步追偿' },
        { tier: 'pass', mods: {}, text: '补齐程序文件，实质问题不动' },
        { tier: 'poor', mods: {}, text: '把损失做成「历史包袱」挂账了事' }
      ]
    },
    {
      id: 'drv2.E8.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '防汛检查把那处隐患点挂了牌',
      body: '上级防汛检查把那件事涉及的隐患点挂牌督办，要求 {days}内报送整改方案和度汛措施，汛前必须销号。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场定方案，资金人员到位，倒排工期销号' },
        { tier: 'good', mods: {}, text: '先落应急措施，整改方案按期报送' },
        { tier: 'pass', mods: {}, text: '方案照模板抄一份，现场维持原样' },
        { tier: 'poor', mods: {}, text: '报「已完成整改」，实际只补了台账' }
      ]
    },
    {
      id: 'drv2.M8.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要你就那件事作专题汇报',
      body: '因为那件事迟迟没有闭环，上级要求你在视频会议上作专题汇报，材料要提前报送审查，主要领导都会参会。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '讲透问题与整改，主动领责，当场承诺时限' },
        { tier: 'good', mods: {}, text: '如实汇报进度与困难，附整改时间表' },
        { tier: 'pass', mods: {}, text: '成绩讲足，问题一句带过' },
        { tier: 'poor', mods: {}, text: '让办公室代写，照本宣科还把责任推给下面' }
      ]
    },
    {
      id: 'drv2.P7.a', affair: 'executive', phase: 6, roles: ['P'], size: 2.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级决定对这件事启动问责调查',
      body: '问责调查组已经成立，明确要查清决策、执行、监督三个环节，你会是第一个被谈话的人。 这件事拖不了几天，{days}内得有个说法。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '主动说明全过程，接受调查、承担该担的责任' },
        { tier: 'good', mods: {}, text: '如实说明，承认决策把关不严' },
        { tier: 'pass', mods: {}, text: '强调集体决策、分工负责' },
        { tier: 'poor', mods: {}, text: '找人打招呼，把调查范围缩小' }
      ]
    }
  ], 'derive');
})();
