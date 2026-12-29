/* 事务核心拆分文件：纵向组织玩法（空缺触发/提名审议/后果写回）。
 * 2026-12-24 wang 定：任命本来就有会议可以决定，不另开事件
 * 外壳。有会议表决权的座位（班子正职/部门主官）空缺只进议程
 * 队列，挂进当月既有会议事项作人事议题，候选人材料在议题内
 * 呈现，表决决定任命；无表决权座位（经办被选、内设推荐、副职
 * 建议、组织部长做方案、纪委书记廉政意见）保留低频事项形态。
 * 同一空缺只走一条路。部门主官没有会议供给（部门线会议供给
 * 为 0），空缺到点低频召开以人事为唯一议题的局长办公会，
 * 不排队等不存在的会议。会前沟通/圆融占 1 亲办，硬推/暂缓
 * 不占。任命质量半年后核验进政绩长期账，不刷绩效。结果写
 * core.org，panel.systemRoster overlay 到一方部门列表。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};

  MC.orgState = function (core) {
    if (!core.org) core.org = { seq: 0, nextDueMonth: null, pending: null,
      agendaQueue: null,
      appointments: [], log: [], originCounts: {}, deptTendency: {} };
    if (core.org.agendaQueue === undefined) core.org.agendaQueue = null;
    core.org.appointments = core.org.appointments || [];
    core.org.log = core.org.log || [];
    core.org.originCounts = core.org.originCounts || {};
    core.org.deptTendency = core.org.deptTendency || {};
    return core.org;
  };

  /* 组织权分层：座位决定能动谁、动到哪一步，人物卡/事项选项
   * 随层变，不发通用任命按钮。 */
  MC.orgPowerFor = function (profile) {
    if (!profile) return null;
    var role = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
    var kind = profile.kind || '', seat = profile.seat || '';
    var line = profile.line || '';
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (gaopei) return { tier: 'chief', role: role, gaopei: true,
      label: '下级辖区干部提名', verb: '提名' };
    /* 中央人事权（2026-12-29 wang 定版）：5常委决定非常委调动；
     * 普通副国级（政议局委员、列席）无人事发起权，空缺事项里
     * 只有建议/表态。部长按本单位、副部长按分管内设发起，
     * 上政议局常委会表决。司长以下只推荐。临江书记在省内按
     * 省委书记行使省级人事权，不走中央口径。 */
    if (profile.band === 'central') {
      if (['chairman','premier','npcChair','superv','office'].indexOf(role) >= 0)
        return { tier: 'chief', role: role, scope: 'all',
          label: '提名经政议局常委会审议', verb: '提名' };
      if (['vp1','vp2','vp3','vp4','org','prop','united','polaff',
           'npcVice','supervVice','govSecGen','police','court','proc',
           'npcVice2','npcVice3','npcVice4'].indexOf(role) >= 0)
        return { tier: 'local-deputy', role: role, scope: null,
          label: '普通副国级无人事发起权，非常委调动由五常委决定',
          verb: '建议' };
      if (kind === 'staff' || kind === 'clerk')
        return { tier: 'staff', role: role, label: '被选的人', verb: '表态' };
      if (kind === 'inner' || seat === 'inner-chief' ||
          seat === 'inner-deputy' || /-inner$/.test(seat))
        return { tier: 'inner', role: role, label: '推荐人选', verb: '推荐' };
      if (kind === 'chief' || kind === 'chair' || /chief$/.test(seat))
        return { tier: 'chief', role: role, scope: 'unit',
          label: '本单位发起调动经政议局常委会审议', verb: '发起' };
      if (kind === 'deputy' || kind === 'exec' || /deputy|exec/.test(seat))
        return { tier: 'chief', role: role, scope: 'inner',
          label: '分管内设发起调动经政议局常委会审议', verb: '发起' };
      return { tier: 'local-deputy', role: role,
        label: '分管口考察建议', verb: '建议' };
    }
    /* 地方人事权限（2026-12-29 wang 定版）：五人小组自主决定
     * 正职级及以下（县正科/市正处/省正厅/乡镇街道正股），跨到
     * 上一级副职只能推荐上报上级审批；三人小组（书记、政府
     * 正职、专职副书记）额外调整其他常委分工；其他常委只调换/
     * 免职副职级干部。组织/纪委本职（做方案/廉政意见）保留。 */
    var localBand = profile.band || '';
    var deputyRank = { province: '副厅', city: '副处', county: '副科',
      town: '副股', street: '副股' }[localBand] || null;
    var fiveLocal = ['secretary', 'head', 'deputySec', 'org', 'superv']
      .indexOf(role) >= 0;
    if (line === 'org' && (kind === 'chief' || role === 'org'))
      return { tier: 'org-minister', role: role, scope: 'all',
        label: '考察酝酿做方案', verb: '做方案' };
    if ((line === 'superv' && (kind === 'chief' || role === 'superv')) ||
        seat === 'discipline-chief')
      return { tier: 'discipline', role: role, scope: 'all',
        label: '廉政意见卡任命', verb: '出具意见' };
    if (seat === 'party-chief' || seat === 'gov-chief' ||
        ['secretary', 'head', 'chairman', 'premier', 'deputySec',
         'linjiang'].indexOf(role) >= 0)
      return { tier: 'chief', role: role, scope: 'all', three: true,
        ceilRank: { province: '正厅', city: '正处', county: '正科',
          town: '正股', street: '正股' }[localBand] || null,
        aboveRank: { province: '副部', city: '副厅', county: '副处',
          town: '副科', street: '副科' }[localBand] || null,
        label: '三人小组：自主决定正职级及以下、推荐上一级副职、' +
          '调整其他常委分工，经' + (localBand === 'town' ? '镇委会'
          : localBand === 'street' ? '街道工委' : '常委会') + '审议',
        verb: '发起' };
    if (deputyRank && (profile.standing || seat === 'standing-member' ||
        (role && ['prop', 'united', 'polaff', 'exec', 'viceStanding']
          .indexOf(role) >= 0)))
      return { tier: 'chief', role: role, scope: 'deputy-rank',
        rankLevel: deputyRank,
        label: '调换/免职' + deputyRank + '级干部经' +
          (localBand === 'town' ? '镇委会'
            : localBand === 'street' ? '街道工委' : '常委会') + '审议',
        verb: '发起' };
    if (role || ['gov-deputy', 'party-deputy', 'gov-exec',
        'standing-member'].indexOf(seat) >= 0)
      return { tier: 'local-deputy', role: role, label: '分管口考察建议', verb: '建议' };
    if (kind === 'chief' || kind === 'chair' ||
        (/chief$/.test(seat) && seat !== 'inner-chief' && !/-inner$/.test(seat)))
      return { tier: 'dept-chief', role: role, label: '内设任免提名经单位会议审议', verb: '提名' };
    if (kind === 'deputy' || kind === 'exec' || /deputy|exec/.test(seat))
      return { tier: 'dept-deputy', role: role, label: '分管内提名建议', verb: '建议' };
    if (kind === 'inner' || seat === 'inner-chief' || /-inner$/.test(seat))
      return { tier: 'inner', role: role, label: '推荐人选', verb: '推荐' };
    return { tier: 'staff', role: role, label: '被选的人', verb: '表态' };
  };

  /* 空缺岗位池：主官任命目标是辖区部门/乡镇正职（lineId 与
   * panel.systemRoster 部门行对齐，任命后一方地区段直接换人）；
   * 其余层级是本单位/分管口的下一层岗位。岗位名按层级拼，
   * 不写框架词。 */
  var CHIEF_LINES = ['fin', 'dev', 'housing', 'agri', 'health', 'edu',
    'hrss', 'transport', 'natres', 'water', 'mee', 'culture', 'justice',
    'audit', 'mca', 'mem', 'tech', 'data'];
  var LINE_NEED = { fin: '财政盘子紧，要懂预算又压得住各单位伸手',
    dev: '项目盘子大，要跑得动审批又守得住债务边界',
    housing: '老旧小区和保交楼压着，要能跟开发商和住户两头谈',
    agri: '粮食和耕地红线在头上，要懂农村又压得住乡镇',
    health: '医保基金和医院改革撞在一起，要懂行又不怕得罪人',
    edu: '学位和教师编制年年吵，要能把学校和家长都稳住',
    hrss: '就业和社保欠账多，要算得清账又接得住上访',
    transport: '路桥项目多、养护钱少，要排得出先后',
    natres: '用地指标和耕地保护两头卡，要守得住红线',
    water: '防汛和水利工程都要人盯，要能跑现场',
    mee: '环保督察整改没清零，要敢查又留得住企业',
    culture: '文旅项目热闹、账却难算，要懂经营又守得住底线',
    justice: '行政复议和社区矫正都要稳，要懂法又压得住场',
    audit: '审计整改年年回头看，要敢碰硬又讲程序',
    mca: '救助养老殡葬都是民生底线，要细致又压得住乡镇',
    mem: '安全生产和防灾救灾不能出事，要能半夜赶到现场',
    tech: '产业扶持钱往哪投，要懂企业又防得住套补',
    data: '数据归集和政务服务改革，要推得动各部门交数' };
  var VACANCY_REASONS = ['现任到龄，月底办退休手续',
    '现任交流到上级部门任职，岗位空出来',
    '现任调任邻近地区，组织部已经谈完话',
    '现任任期届满，考核后决定交流调整'];

  /* 内设机构名（词干，级别后缀由职务称谓带：综合股股长/综合科
   * 科长/综合处处长/综合司司长）。 */
  var INNER_UNITS = ['综合', '政策法规', '监督检查', '规划财务',
    '人事', '业务指导'];
  function bandOf(profile) {
    return I.teamKind ? I.teamKind(profile) : (profile.band || 'county');
  }
  function deptNameOf(line, band, place) {
    var PN = ST.svc.panel;
    if (PN && PN.lineDept) {
      var d = PN.lineDept(line, band === 'town' || band === 'street'
        ? 'county' : band, place || '');
      if (d) return d;
    }
    return { dept: (place || '') + '有关部门', chief: '局长' };
  }
  function vacancyFor(core, profile, power, seq) {
    var band = bandOf(profile), place = profile.place || '';
    var h = I.hash((core.seed || 20261218) + '|org-vac|' + profile.id + '|' + seq);
    var reason = VACANCY_REASONS[Math.floor(h * VACANCY_REASONS.length)];
    if (power.tier === 'chief' && band !== 'town' && band !== 'street') {
      if (power.scope === 'unit' || power.scope === 'inner') {
        var deptU = profile.deptName || profile.dept ||
          deptNameOf(profile.line, band, '').dept;
        var innerU = INNER_UNITS[(Math.floor(h * INNER_UNITS.length) +
          seq * 2) % INNER_UNITS.length];
        return { post: deptU + innerU + '司司长', dept: deptU,
          title: '司长', lineId: null, band: band, place: place,
          reason: reason,
          need: '内设岗位是单位的中枢，要业务熟又带得动人' };
      }
      var scoped = (profile.lines || []).filter(function (l) {
        return CHIEF_LINES.indexOf(l) >= 0;
      });
      if (!scoped.length && CHIEF_LINES.indexOf(profile.line) >= 0)
        scoped = [profile.line];
      if (power.scope === 'vice-minister') {
        var vmLine = CHIEF_LINES[(Math.floor(h * CHIEF_LINES.length) +
          seq * 5) % CHIEF_LINES.length];
        var vmDept = deptNameOf(vmLine, 'central', '');
        return { post: vmDept.dept + '副' + vmDept.chief,
          dept: vmDept.dept, title: '副' + vmDept.chief,
          lineId: vmLine, band: 'central', place: place,
          reason: reason, need: LINE_NEED[vmLine] || '副部级岗位要能独当一面' };
      }
      if (power.scope === 'deputy-rank') {
        var drLine = CHIEF_LINES[(Math.floor(h * CHIEF_LINES.length) +
          seq * 5) % CHIEF_LINES.length];
        var drDept = deptNameOf(drLine, band, place);
        return { post: drDept.dept + '副' + drDept.chief,
          dept: drDept.dept, title: '副' + drDept.chief,
          lineId: drLine, band: band, place: place, reason: reason,
          need: LINE_NEED[drLine] || '副职岗位要能独当一面' };
      }
      var line = (power.scope === 'system') &&
          scoped.length
        ? scoped[(Math.floor(h * scoped.length) + seq * 5) % scoped.length]
        : CHIEF_LINES[(Math.floor(h * CHIEF_LINES.length) + seq * 5) % CHIEF_LINES.length];
      var d = deptNameOf(line, band, band === 'central' ? '' : place);
      return { post: d.dept + d.chief, dept: d.dept, title: d.chief,
        lineId: line, band: band, place: place, reason: reason,
        need: LINE_NEED[line] || '这个岗位牵动面大，要稳得住局面' };
    }
    if (band === 'town' || band === 'street') {
      var units = band === 'town'
        ? [['经济发展办公室', '主任', 'gen:townEconOffice'],
           ['社会事务办公室', '主任', 'gen:townSocialOffice'],
           ['平安建设办公室', '主任', 'gen:townPeaceOffice'],
           ['农业农村服务中心', '主任', 'gen:townAgri'],
           ['综合行政执法队', '队长', 'gen:townLaw']]
        : [['综合治理办公室', '主任', 'gen:streetGeneralOffice'],
           ['社会事务办公室', '主任', 'gen:streetSocialOffice'],
           ['城市管理办公室', '主任', 'gen:streetUrbanOffice'],
           ['平安建设办公室', '主任', 'gen:streetPeaceOffice'],
           ['综合行政执法队', '队长', 'gen:streetLaw']];
      var u = units[(Math.floor(h * units.length) + seq * 2) % units.length];
      var deputyRankPost = power.scope === 'deputy-rank';
      return { post: (place || '') + u[0] + (deputyRankPost ? '副' : '') + u[1],
        dept: (place || '') + u[0],
        title: (deputyRankPost ? '副' : '') + u[1],
        lineId: u[2], band: band, place: place, reason: reason,
        need: '基层岗位直接对群众，要能跑村社又压得住场面' };
    }
    var dept = profile.deptName || profile.dept ||
      deptNameOf(profile.line, band, band === 'central' ? '' : place).dept;
    var innerTitle = { county: '股长', city: '科长', province: '处长',
      central: '司长' }[band] || '科长';
    var subTitle = { county: '副股长', city: '副科长', province: '副处长',
      central: '副司长' }[band] || '副科长';
    var innerSuffix = { county: '股', city: '科', province: '处',
      central: '司' }[band] || '科';
    if (power.tier === 'dept-chief' || power.tier === 'org-minister' ||
        power.tier === 'discipline') {
      var line2 = CHIEF_LINES[(Math.floor(h * CHIEF_LINES.length) + seq * 5) % CHIEF_LINES.length];
      var d2 = deptNameOf(line2, band, band === 'central' ? '' : place);
      if (power.tier !== 'dept-chief')
        return { post: d2.dept + d2.chief, dept: d2.dept, title: d2.chief,
          lineId: line2, band: band, place: place, reason: reason,
          need: LINE_NEED[line2] || '这个岗位牵动面大，要稳得住局面' };
      var innerName = INNER_UNITS[(Math.floor(h * INNER_UNITS.length) +
        seq * 2) % INNER_UNITS.length];
      return { post: dept + innerName + innerSuffix + innerTitle, dept: dept,
        title: innerTitle,
        lineId: null, band: band, place: place, reason: reason,
        need: '内设岗位是单位的中枢，要业务熟又带得动人' };
    }
    if (power.tier === 'local-deputy') {
      var line3 = CHIEF_LINES[(Math.floor(h * CHIEF_LINES.length) + seq * 5) % CHIEF_LINES.length];
      var d3 = deptNameOf(line3, band, band === 'central' ? '' : place);
      return { post: d3.dept + '副' + d3.chief, dept: d3.dept,
        title: '副' + d3.chief, lineId: null, band: band, place: place,
        reason: reason, need: LINE_NEED[line3] || '分管口需要一个能扛事的副手' };
    }
    var innerName2 = INNER_UNITS[(Math.floor(h * INNER_UNITS.length) +
      seq * 2) % INNER_UNITS.length];
    return { post: dept + innerName2 + innerSuffix +
        (power.tier === 'inner' ? subTitle : innerTitle),
      dept: dept, title: power.tier === 'inner' ? subTitle : innerTitle,
      lineId: null, band: band, place: place, reason: reason,
      need: '这个岗位是科室的顶梁柱，要业务拿得起又压得住同事' };
  }

  /* 候选人：出身旧账写进正文，适配度是内部值不外露（只给
   * 组织评价的定性话）。三人出身不同，任命结果改变出身结构，
   * 影响下次表决的酝酿难度。 */
  var ARCHETYPES = [
    { origin: '乡镇历练', current: '乡镇书记', strength: '跑过征地拆迁和信访积案，基层账算得清',
      weakness: '没管过大盘子资金，财政口径要人带', fit: 72, integrity: 12 },
    { origin: '部门副职', current: '分管副职', strength: '业务熟、台账清，上手不用磨合',
      weakness: '在原单位圈子深，调整下属时容易被说护短', fit: 68, integrity: 18 },
    { origin: '上级机关下派', current: '上级机关处室负责人', strength: '政策口径准，跑上级部门有门路',
      weakness: '没在基层待过，群众工作要从头学', fit: 64, integrity: 8 },
    { origin: '国企转任', current: '平台公司负责人', strength: '懂项目懂融资，推进速度快',
      weakness: '程序意识弱，审计整改留过尾巴', fit: 58, integrity: 34 },
    { origin: '业务骨干', current: '业务科室负责人', strength: '专业过硬，下属服气，历年考核靠前',
      weakness: '不善协调，跨部门的事容易卡在自己手里', fit: 66, integrity: 6 },
    { origin: '交流干部', current: '邻近地区同职级干部', strength: '没有本地牵连，调整人事放得开手脚',
      weakness: '人地两生，第一年要靠班子带', fit: 62, integrity: 10 }
  ];
  function candidatesFor(core, profile, vacancy, seq) {
    var out = [], usedArch = {};
    for (var i = 0; i < 3; i++) {
      var h = I.hash((core.seed || 20261218) + '|org-cand|' + profile.id +
        '|' + seq + '|' + i);
      var ai = Math.floor(h * ARCHETYPES.length) % ARCHETYPES.length;
      while (usedArch[ai]) ai = (ai + 1) % ARCHETYPES.length;
      usedArch[ai] = true;
      var a = ARCHETYPES[ai];
      var name = ST.svc.entity && ST.svc.entity.claimPerson
        ? ST.svc.entity.claimPerson(core,
            'org|' + profile.id + '|' + seq + '|' + i)
        : ['陈建国', '刘晓梅', '王志强', '张丽华', '李国栋'][Math.floor(h * 5) % 5];
      var fit = Math.max(35, Math.min(92,
        a.fit + Math.round((I.hash(name + '|' + vacancy.post) - 0.5) * 22)));
      out.push({ id: 'cand-' + seq + '-' + i, name: name, origin: a.origin,
        current: a.current, strength: a.strength, weakness: a.weakness,
        fit: fit, integrityRisk: a.integrity });
    }
    return out;
  }
  function candidateText(cands) {
    return cands.map(function (c, i) {
      return '人选' + '一二三'[i] + c.name + '，现任' + c.current + '，' +
        c.strength + '；短板是' + c.weakness + '。';
    }).join('');
  }

  function orgOptions(power, vacancy, cands, seq) {
    /* 候选人与选法位置轮换：会前沟通不恒等于最优人选，
     * 玩家要在人选适配与程序成本之间取舍。 */
    var perm = [[0, 1, 2], [1, 2, 0], [2, 0, 1]][seq % 3];
    var c = perm.map(function (i) { return cands[i]; });
    var fx = function (perf, trust, team, risk) {
      return { perf: perf, perfWeight: 0.3, trust: trust, team: team,
        rep: 0, risk: risk };
    };
    var post = vacancy.post;
    if (power.tier === 'chief') return [
      { label: '提名' + c[0].name + '任' + post + (power.role === 'head' || power.role === 'premier'
          ? '，先与书记通气再报常委会审议' : '，会前逐个找常委通气再上会'),
        strategy: 'robust', orgCandidateId: c[0].id, effects: fx(84, 1, 1, -1) },
      { label: '提名' + c[1].name + '任' + post + '，直接上常委会表决',
        strategy: 'aggressive', orgCandidateId: c[1].id, effects: fx(76, 1, -2, 2) },
      { label: '提名' + c[2].name + '任' + post + '，先专题酝酿缩小争议再上会',
        strategy: 'harmonious', orgCandidateId: c[2].id, effects: fx(80, 0, 2, -1) },
      { label: '暂缓提名，让组织部再考察一轮人选',
        strategy: 'delay', orgCandidateId: null, effects: fx(56, -1, 0, 2) }];
    if (power.tier === 'org-minister') return [
      { label: '方案把' + c[0].name + '排首位，逐个找常委跑沟通',
        strategy: 'robust', orgCandidateId: c[0].id, effects: fx(85, 1, 1, -1) },
      { label: '方案把' + c[1].name + '排首位，直接报书记定',
        strategy: 'aggressive', orgCandidateId: c[1].id, effects: fx(74, 0, -2, 2) },
      { label: '方案把' + c[2].name + '排首位，先听纪委意见再报',
        strategy: 'harmonious', orgCandidateId: c[2].id, effects: fx(81, 1, 2, -1) },
      { label: '扩大考察范围，方案下月再出',
        strategy: 'delay', orgCandidateId: null, effects: fx(58, -1, 0, 1) }];
    if (power.tier === 'discipline') return [
      { label: '附条件出具意见：' + cands[0].name + '旧账核清前暂缓到任',
        strategy: 'robust', orgCandidateId: cands[0].id, orgOpinion: 'conditional',
        effects: fx(84, 1, 0, -2) },
      { label: '出具无异议意见，' + cands[0].name + '按程序到任',
        strategy: 'aggressive', orgCandidateId: cands[0].id, orgOpinion: 'clear',
        effects: fx(72, 0, 1, 2) },
      { label: '出具意见并同步提醒谈话，盯住' + cands[0].name + '的旧账',
        strategy: 'harmonious', orgCandidateId: cands[0].id, orgOpinion: 'remind',
        effects: fx(80, 1, 1, -1) },
      { label: '暂缓出具意见，先核清信访反映再说',
        strategy: 'delay', orgCandidateId: null, orgOpinion: 'hold',
        effects: fx(62, -1, -1, -1) }];
    if (power.tier === 'dept-chief') return [
      { label: '提名' + c[0].name + '，先跟副职们通气再上单位会议',
        strategy: 'robust', orgCandidateId: c[0].id, effects: fx(84, 1, 1, -1) },
      { label: '提名' + c[1].name + '，单位会议上直接定',
        strategy: 'aggressive', orgCandidateId: c[1].id, effects: fx(75, 0, -2, 2) },
      { label: '提名' + c[2].name + '，先听分管副职意见再上会',
        strategy: 'harmonious', orgCandidateId: c[2].id, effects: fx(80, 0, 2, -1) },
      { label: '岗位先空着，扩大推荐范围再议',
        strategy: 'delay', orgCandidateId: null, effects: fx(56, -1, -1, 2) }];
    if (power.tier === 'staff') return [
      { label: '谈心时如实表态：想争取这个岗位，服从组织安排',
        strategy: 'robust', orgCandidateId: 'self', effects: fx(82, 1, 0, 0) },
      { label: '推荐同事' + c[0].name + '，把他的业务长处说清',
        strategy: 'harmonious', orgCandidateId: c[0].id, effects: fx(80, 0, 2, 0) },
      { label: '直接找分管领导表达意愿，请他帮忙说话',
        strategy: 'aggressive', orgCandidateId: 'self', effects: fx(70, -1, -1, 2) },
      { label: '安心本职，不参与这次推荐',
        strategy: 'delay', orgCandidateId: null, effects: fx(66, 0, 0, 0) }];
    var verb = power.tier === 'inner' ? '推荐' : '提名建议';
    return [
      { label: verb + c[0].name + '，当面向一把手汇报理由',
        strategy: 'robust', orgCandidateId: c[0].id, effects: fx(83, 1, 1, -1) },
      { label: verb + c[1].name + '，找组织部先通气再报一把手',
        strategy: 'aggressive', orgCandidateId: c[1].id, effects: fx(74, 0, -1, 2) },
      { label: verb + c[2].name + '，书面材料报上去等酝酿',
        strategy: 'harmonious', orgCandidateId: c[2].id, effects: fx(79, 0, 1, 0) },
      { label: '这次不提名，只谈岗位需要什么样的人',
        strategy: 'delay', orgCandidateId: null, effects: fx(60, 0, 0, 1) }];
  }

  /* 有会议表决权的档位：班子正职（常委会）与部门主官（单位
   * 会议/局长办公会）。其余档位是推荐/建议/方案/意见，不表决。 */
  function isVotingTier(tier) {
    return tier === 'chief' || tier === 'dept-chief';
  }
  MC.orgVotingTier = isVotingTier;

  function orgAsk(power, cands) {
    return { chief: power.role === 'head' || power.role === 'premier'
        ? '组织部报来三名人选，政府部门负责人由你提名、先与书记通气、常委会审议。提名谁、通气到什么程度，你定。'
        : '组织部报来三名人选，提名谁上会表决、会前沟通到什么程度，你定。',
      'org-minister': '书记等你拿方案：谁排首位、沟通跑到什么程度，你定。',
      discipline: '组织部来征求廉政意见：' + cands[0].name +
        '拟任这个岗位，意见怎么出，你定。',
      'dept-chief': '人事科报来三名人选，提名谁上会表决，你定。',
      'local-deputy': '一把手酝酿前征求你的意见，你只有建议权，定不定在他。',
      'dept-deputy': '一把手酝酿前征求你的意见，你只有建议权，定不定在他。',
      inner: '单位征求推荐意见，你推荐的人能不能上，还要过一把手那关。',
      staff: '组织谈心谈到你：这个岗位，你是争取、推荐同事，还是安心本职。'
    }[power.tier];
  }
  function orgBody(power, vacancy, cands) {
    return vacancy.post + '空缺：' + vacancy.reason + '。' +
      vacancy.need + '。' + candidateText(cands) + orgAsk(power, cands);
  }

  /* 空缺到点：表决档只入议程队列（不生成卡），等当月会议挂载；
   * 非表决档照旧生成低频事项。同一空缺只走一条路：队列、已挂载
   * 的会议议题、非表决事项三者互斥，任一存在都不再生成。 */
  MC.ensureOrgSupply = function (core, profile) {
    var power = MC.orgPowerFor(profile);
    if (!power || power.gaopei) return [];
    var org = MC.orgState(core);
    var month = Math.max(1, core.month || 1);
    if (org.agendaQueue &&
        (org.agendaQueue.place !== (profile.place || '') ||
         (org.agendaQueue.seatProfileId &&
          org.agendaQueue.seatProfileId !== profile.id))) {
      /* 调离旧属地或同属地换座位：排队中的人事议题移交
       * 继任者，不跟人走、不借新座位会议上会。 */
      org.agendaQueue = null; org.pending = null;
    }
    if (org.pending && org.pending.seatProfileId &&
        org.pending.seatProfileId !== profile.id)
      org.pending = null;
    if (org.nextDueMonth == null) {
      var lowTier = power.tier === 'staff' || power.tier === 'inner';
      org.nextDueMonth = month + (lowTier ? 8 : 3) +
        Math.floor(I.hash((core.seed || 20261218) + '|org-due|' +
          profile.id) * 4);
    }
    if (month < org.nextDueMonth) return [];
    if (org.agendaQueue) return [];
    var openOrg = I.openMatters(core).some(function (m) { return m.org; });
    if (openOrg) return [];
    var vacancy = org.pending && org.pending.place === (profile.place || '') &&
        !(org.pending.seatProfileId &&
          org.pending.seatProfileId !== profile.id)
      ? org.pending : vacancyFor(core, profile, power, org.seq + 1);
    vacancy.seatProfileId = vacancy.seatProfileId || profile.id;
    /* 人事链门控：空缺先酝酿、再考察，考察完成才入队上会；
     * 未走完上游阶段本月不出人事议题。 */
    if (isVotingTier(power.tier) && MC.personnelChainGate &&
        !MC.personnelChainGate(core, profile, vacancy)) {
      org.pending = vacancy; org.nextDueMonth = month + 1;
      return [];
    }
    org.seq += 1;
    var seq = org.seq;
    var cands = candidatesFor(core, profile, vacancy, seq);
    if (isVotingTier(power.tier)) {
      org.pending = vacancy;
      org.agendaQueue = { seq: seq, tier: power.tier, role: power.role,
        vacancy: vacancy, candidates: cands, queuedMonth: month,
        place: profile.place || '', seatProfileId: profile.id };
      /* 安全阀：议题若因故没挂上会，最迟 6 个月后重新排期，
       * 不让空缺永远卡在队列里；正常挂载后由任命/缓议改写。 */
      org.nextDueMonth = month + 6;
      org.log.push({ month: month, post: vacancy.post, name: '',
        outcome: '空缺列入会议议程，待上会表决' });
      return [];
    }
    org.pending = null;
    var orgSpec = { seq: seq, tier: power.tier, vacancy: vacancy,
      candidates: cands, createdMonth: month };
    var matter = MC.createMatter(core, {
      seedId: 'org-vacancy-' + seq + '-' + month,
      title: vacancy.post + '空缺：' + power.label,
      body: orgBody(power, vacancy, cands),
      source: 'org-vacancy',
      identityClass: MC.isLeadershipProfile(profile) ? 'team' : 'line',
      kind: 'matter', weight: 2, urgency: 78, impact: 70,
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band,
        kind: profile.kind || 'staff', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'org-vacancy',
      deadlineMonth: month + 1, place: profile.place || null,
      actors: [{ role: 'org-dept', name: '组织部' }],
      context: { object: vacancy.post + '人选', opponent: '组织部',
        resource: '考察酝酿', sticking: '人选未定',
        deadlineText: '本月内', decisionObject: '推荐谁' },
      org: orgSpec,
      options: orgOptions(power, vacancy, cands, seq)
    });
    I.recordRepetition(core, matter);
    return [matter];
  };

  function unitMeetingName(profile) {
    var t = profile.title || '';
    if (/部长$/.test(t)) return '部务会';
    if (/厅长$/.test(t)) return '厅长办公会';
    if (/局长$/.test(t)) return '局长办公会';
    if (/院长$/.test(t)) return '院长办公会';
    if (/主任$/.test(t)) return '主任办公会';
    if (/检察长$/.test(t)) return '检察长办公会';
    return '单位会议';
  }
  function chiefMeetingName(core, profile, power) {
    /* 镇街主官在各自会议上议人事；县以上政府正职提名政府部门
     * 负责人，先与书记通气、常委会审议，不在政府常务会上定。 */
    var band = bandOf(profile);
    if (band === 'town')
      return power.role === 'head' ? '镇长办公会' : '镇委会会议';
    if (band === 'street')
      return power.role === 'head' ? '街道主任办公会' : '街道工委会议';
    return I.meetingNameFor(profile, 'party');
  }
  function orgSpecFromQueue(q, month, attachedTo) {
    return { seq: q.seq, tier: q.tier, vacancy: q.vacancy,
      candidates: q.candidates, createdMonth: q.queuedMonth,
      queuedMonth: q.queuedMonth, attachedMonth: month,
      seatProfileId: q.seatProfileId || null,
      attachedTo: attachedTo };
  }

  /* 把排队的人事议题挂进当月会议：优先挂进本月已生成的既有
   * 会议事项（不新增卡、不占额外格），原议题与人事议题同会
   * 审议、同一表决姿态；政府正职的政府常务会不议人事，改为
   * 当月会议转常委会人事议题（仍只占一个会议格）。当月没有
   * 会议时排队等下次会议，最多等 1 个月，逾期召开以人事为
   * 唯一议题的会议；部门主官没有会议供给，到点即召开局长
   * 办公会——低频（一任期几次），不与会议供给节奏冲突。 */
  MC.attachOrgMeetingAgenda = function (core, profile) {
    var org = MC.orgState(core);
    var q = org.agendaQueue;
    if (!q) return null;
    var power = MC.orgPowerFor(profile);
    if (!power || power.gaopei || !isVotingTier(power.tier)) return null;
    if (q.place !== (profile.place || '') ||
        (q.seatProfileId && q.seatProfileId !== profile.id)) {
      /* 队列原座位与当前座位对不上：移交继任者，不挂新会。 */
      org.agendaQueue = null; org.pending = null; return null;
    }
    var month = Math.max(1, core.month || 1);
    var body = orgBody(power, q.vacancy, q.candidates);
    var options = orgOptions(power, q.vacancy, q.candidates, q.seq);
    if (power.tier === 'chief') {
      var target = I.openMatters(core).filter(function (m) {
        return MC.isMeetingMatter(m) && !m.org &&
          m.createdMonth === month && m.seatProfileId === profile.id;
      })[0];
      if (target) {
        var wantName = chiefMeetingName(core, profile, power);
        var venueOk = target.meeting && target.meeting.name === wantName;
        var orgTitle = q.vacancy.post + '人选提名';
        target.org = orgSpecFromQueue(q, month, 'existing-meeting');
        target.options = options;
        target.urgency = Math.max(target.urgency || 0, 88);
        target.context = { object: q.vacancy.post + '人选',
          opponent: '组织部', resource: '会议议程',
          sticking: '人选酝酿未统一', deadlineText: '本月内',
          decisionObject: '提名谁上会表决' };
        if (venueOk) {
          target.title = target.meeting.name + '：' +
            target.meeting.topic.title + '、' + orgTitle;
          target.body = target.body + '本次会议另加一项人事议题：' + body;
          target.meeting.topic = { key: target.meeting.topic.key +
              '|org-' + q.seq,
            title: target.meeting.topic.title + '、' + orgTitle,
            domain: 'personnel', meeting: target.meeting.topic.meeting,
            risk: 58, quality: 0,
            proposerRole: target.meeting.topic.proposerRole || 'org' };
        } else {
          /* 政府正职：人事议题转常委会，当月只开这一场会。 */
          target.meeting.name = wantName;
          target.title = wantName + '：' + orgTitle;
          target.body = body;
          target.meeting.topic = { key: 'org-vacancy-' + q.seq + '-' + month,
            title: orgTitle, domain: 'personnel', meeting: 'party',
            risk: 58, quality: 0, proposerRole: 'org' };
          var proposer = I.teamMember(core, 'org');
          target.meeting.proposer = proposer
            ? { name: proposer.name, title: proposer.title, role: 'org' }
            : target.meeting.proposer;
          target.actors = [{ role: 'team-member',
            name: proposer ? proposer.title + proposer.name : '组织部部长' }];
        }
        target.history.push({ month: month, from: target.status,
          to: target.status,
          reason: '人事议题列入本次会议议程：' + orgTitle });
        org.agendaQueue = null;
        return target;
      }
      if (month - q.queuedMonth < 1) return null; /* 排队等下次会议 */
    }
    /* 召开以人事为唯一议题的会议（部门主官常态路径；主官是
     * 当月无会议且已排队满 1 个月时的兜底）。 */
    var meetingName = power.tier === 'dept-chief'
      ? unitMeetingName(profile) : chiefMeetingName(core, profile, power);
    var isUnit = power.tier === 'dept-chief';
    if (!isUnit) MC.ensureTeam(core, profile);
    var proposer2 = isUnit ? null : I.teamMember(core, 'org');
    var matter = MC.createMatter(core, {
      seedId: 'org-meeting-' + q.seq + '-' + month,
      title: meetingName + '：' + q.vacancy.post + '人选提名',
      body: body,
      source: 'team-meeting',
      identityClass: isUnit ? 'line' : 'team',
      kind: 'matter', weight: 2, urgency: 90, impact: 78,
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief',
        scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'org-meeting',
      deadlineMonth: month + 1, place: profile.place || null,
      actors: [{ role: isUnit ? 'org-dept' : 'team-member',
        name: isUnit ? '人事科'
          : proposer2 ? proposer2.title + proposer2.name : '组织部部长' }],
      context: { object: q.vacancy.post + '人选',
        opponent: isUnit ? '人事科' : '组织部',
        resource: '会议议程', sticking: '人选酝酿未统一',
        deadlineText: '本月内', decisionObject: '提名谁上会表决' },
      team: { kind: 'meeting', memberRole: isUnit ? null : 'org' },
      meeting: { name: meetingName, unit: isUnit,
        topic: { key: 'org-vacancy-' + q.seq + '-' + month,
          title: q.vacancy.post + '人选提名', domain: 'personnel',
          meeting: isUnit ? 'unit' : 'party', risk: 58, quality: 0,
          proposerRole: isUnit ? null : 'org' },
        result: null, votes: null,
        proposer: proposer2 ? { name: proposer2.name,
          title: proposer2.title, role: 'org' } : null },
      org: orgSpecFromQueue(q, month,
        isUnit ? 'unit-meeting' : 'personnel-meeting'),
      options: options
    });
    I.recordRepetition(core, matter);
    org.agendaQueue = null;
    return matter;
  };

  function appointmentWriteback(core, matter, cand, via, fitAdjust) {
    var org = MC.orgState(core);
    var month = Math.max(1, core.month || 1);
    var vacancy = matter.org.vacancy;
    var appt = { id: 'appt-' + matter.org.seq, post: vacancy.post,
      dept: vacancy.dept, title: vacancy.title, lineId: vacancy.lineId,
      band: vacancy.band, place: vacancy.place, name: cand.name,
      origin: cand.origin, from: '前任交流调整', month: month, via: via,
      fit: Math.max(30, Math.min(95, cand.fit + (fitAdjust || 0))),
      integrityRisk: cand.integrityRisk, verified: false };
    org.appointments.push(appt);
    if (MC.personnelChainDone) MC.personnelChainDone(core, vacancy, 'appointed');
    if (org.appointments.length > 60) org.appointments.splice(0, 20);
    /* 任命真写回一方名册（2026-12-29 联动审计）：此前只记
     * appointments 日志，名册仍是旧人/空缺，与注释「任命后
     * 一方地区段直接换人」不符。落槽 id 记 appt.rosterSlot。 */
    if (ST.svc.orgRoster && ST.svc.orgRoster.applyAppointmentToRoster) {
      try {
        appt.rosterSlot = ST.svc.orgRoster
          .applyAppointmentToRoster(core, vacancy, cand);
      } catch (e) { appt.rosterSlot = null; }
    }
    org.originCounts[cand.origin] = (org.originCounts[cand.origin] || 0) + 1;
    org.deptTendency[vacancy.dept] = cand.origin === '乡镇历练' ? '基层导向'
      : cand.origin === '上级机关下派' ? '向上对接'
      : cand.origin === '国企转任' ? '项目导向' : '业务导向';
    var losers = matter.org.candidates.filter(function (x) {
      return x.id !== cand.id; });
    losers.forEach(function (x) {
      org.log.push({ month: month, post: vacancy.post, name: x.name,
        outcome: '落选，留任原职，后续交流再议' });
    });
    org.log.push({ month: month, post: vacancy.post, name: cand.name,
      outcome: '任命：' + via });
    if (org.log.length > 120) org.log.splice(0, 40);
    if (org.pending && org.pending.post === vacancy.post)
      org.pending = null;
    if (org.agendaQueue && org.agendaQueue.seq === matter.org.seq)
      org.agendaQueue = null;
    org.nextDueMonth = month + 9 +
      Math.floor(I.hash(appt.id + '|' + month) * 6);
    MC.scheduleConsequence(core, { originMatterId: matter.id,
      kind: 'org-appointment-verify', dueMonth: month + 6,
      payload: { orgVerify: { appointmentId: appt.id } } });
    return appt;
  }
  MC.orgAppointmentWriteback = appointmentWriteback;

  /* 任命质量验证：上任半年看单位表现，进政绩长期账（可正可负），
   * 不进当年绩效。适配差的人选大概率出问题，廉政风险高的人选
   * 可能暴露旧账。 */
  MC.verifyOrgAppointment = function (core, payload) {
    var org = MC.orgState(core);
    var appt = org.appointments.filter(function (a) {
      return a.id === (payload && payload.appointmentId); })[0];
    if (!appt || appt.verified) return null;
    appt.verified = true;
    var month = Math.max(1, core.month || 1);
    var roll = I.hash((core.seed || 20261218) + '|org-verify|' + appt.id);
    var exposed = appt.integrityRisk >= 30 && roll < 0.45;
    var good = !exposed && appt.fit + (roll - 0.5) * 30 >= 62;
    var amount = exposed ? -1.2 : good ? 1.1 : -0.7;
    MC.applyLedger(core, { source: 'org-appointment-verify',
      reason: appt.post + appt.name + '上任半年核验：' +
        (exposed ? '旧账被审计查出，任命质量追责'
          : good ? '单位局面稳住，任命经得起检验'
          : '单位表现不及预期，任命质量打折'),
      effects: exposed ? { trust: -2, team: -1, rep: -2, risk: 4 }
        : good ? { trust: 1, team: 1, rep: 1, risk: -1 }
        : { trust: -1, team: -1, rep: -1, risk: 2 },
      achievement: { amount: amount, kind: 'long-term-verified',
        account: 'leadership' },
      riskEntry: exposed ? appt.name + '任命后旧账暴露' : null });
    core.resultLog = core.resultLog || [];
    core.resultLog.push({ month: month, matterId: null, seedId: null,
      title: appt.post + '任命核验',
      outcome: exposed ? 'org-exposed' : good ? 'org-verified-good'
        : 'org-verified-weak',
      label: exposed ? '任命后旧账暴露' : good ? '任命经得起检验'
        : '任命质量打折',
      detail: appt.name + '任' + appt.post + '半年，' +
        (exposed ? '审计查出其任职前的旧账，提名责任被追问。'
          : good ? '单位主要指标稳住，班子对这次任命服气。'
          : '单位工作推不动，干部私下议论这次人选没选对。') });
    return appt;
  };

  function deferVacancy(core, matter, months) {
    var org = MC.orgState(core);
    org.pending = matter.org.vacancy;
    if (org.pending && !org.pending.seatProfileId)
      org.pending.seatProfileId = matter.seatProfileId ||
        (matter.org && matter.org.seatProfileId) || null;
    if (org.agendaQueue && org.agendaQueue.seq === matter.org.seq)
      org.agendaQueue = null;
    org.nextDueMonth = Math.max(1, core.month || 1) + (months || 2);
    org.log.push({ month: Math.max(1, core.month || 1),
      post: matter.org.vacancy.post, name: '',
      outcome: '空缺暂缓，组织部再考察一轮' });
  }

  /* 非表决档结算：建议/推荐/方案/意见不等于任命，一把手或
   * 常委会的决定由适配度与选法共同决定；没采纳时组织部排序
   * 第一的人选上，落选去向照样写账。表决档（班子正职/部门
   * 主官）不走这里，走会议表决；dept-chief 分支只兜旧档里
   * 已生成的非会议组织件。 */
  MC.resolveOrgMatter = function (core, matter, option) {
    var month = Math.max(1, core.month || 1);
    MC.applyEffects(core, matter, option);
    matter.choice = { label: option.label, strategy: option.strategy || null,
      month: month };
    matter.history.push({ month: month, from: matter.status,
      to: matter.status, reason: '作出选择：' + option.label });
    var cands = (matter.org && matter.org.candidates) || [{ id: 'topic', fit: 68 }];
    var chosen = cands.filter(function (x) {
      return x.id === option.orgCandidateId; })[0] || null;
    var outcome, appt = null;
    if (option.strategy === 'delay' && matter.org.tier !== 'staff') {
      deferVacancy(core, matter, 2);
      outcome = 'deferred';
    } else if (matter.org.tier === 'discipline') {
      var nominee = cands[0];
      if (option.orgOpinion === 'hold') {
        deferVacancy(core, matter, 2);
        outcome = 'deferred';
      } else {
        appt = appointmentWriteback(core, matter, nominee,
          option.orgOpinion === 'conditional' ? '廉政意见附条件，核清旧账后到任'
            : option.orgOpinion === 'remind' ? '廉政意见出具并提醒谈话后到任'
            : '廉政意见无异议，按程序到任',
          option.orgOpinion === 'conditional' ? 6
            : option.orgOpinion === 'clear' ? -4 : 2);
        outcome = 'appointed';
      }
    } else if (option.orgCandidateId === 'self') {
      var selfRoll = I.hash((core.seed || 20261218) + '|org-self|' +
        matter.id + '|' + option.strategy);
      var selfWin = selfRoll < (option.strategy === 'robust' ? 0.55 : 0.35);
      var winner = selfWin
        ? { id: 'self', name: core.playerName || '你', origin: '本单位骨干',
            fit: 70, integrityRisk: 5 }
        : cands.slice().sort(function (a, b) { return b.fit - a.fit; })[0];
      appt = appointmentWriteback(core, matter, winner,
        selfWin ? '组织谈心后列入考察，竞争上岗' : '组织考察排序后任命', 0);
      outcome = selfWin ? 'self-appointed' : 'other-appointed';
      if (!selfWin) MC.applyLedger(core, { matterId: matter.id,
        source: 'org-self-lost', reason: '争取' + matter.org.vacancy.post +
          '未果，组织安排了其他人选',
        effects: { trust: -0.5, team: 0.5 } });
    } else if (chosen) {
      var score = chosen.fit +
        (option.strategy === 'robust' ? 14
          : option.strategy === 'harmonious' ? 8 : -6) +
        (core.ledgers.team - 55) * 0.3;
      var roll = I.hash((core.seed || 20261218) + '|org-adopt|' +
        matter.id + '|' + chosen.id) * 100;
      if (roll < score) {
        appt = appointmentWriteback(core, matter, chosen,
          matter.org.tier === 'dept-chief' ? '单位会议审议通过'
            : matter.org.tier === 'org-minister' ? '方案经书记审定、常委会通过'
            : '建议被一把手采纳，组织程序任命', 0);
        outcome = 'appointed';
      } else {
        var other = cands.filter(function (x) { return x.id !== chosen.id; })
          .sort(function (a, b) { return b.fit - a.fit; })[0];
        appt = appointmentWriteback(core, matter, other,
          '酝酿后组织排序任命（你的建议未被采纳）', 0);
        outcome = 'other-appointed';
        MC.applyLedger(core, { matterId: matter.id,
          source: 'org-recommendation-lost',
          reason: '推荐' + chosen.name + '任' + matter.org.vacancy.post +
            '未被采纳，' + other.name + '到任',
          effects: { trust: -0.5, team: -0.5 } });
      }
    } else {
      var first = cands.slice().sort(function (a, b) {
        return b.fit - a.fit; })[0];
      appt = appointmentWriteback(core, matter, first,
        '未表态，组织部按考察排序任命', 0);
      outcome = 'other-appointed';
    }
    matter.org.outcome = outcome;
    matter.org.appointedName = appt ? appt.name : null;
    MC.transition(core, matter, 'monitoring',
      outcome === 'deferred' ? '空缺暂缓，再考察一轮' : '任命落定，进入监测');
    MC.scheduleConsequence(core, { originMatterId: matter.id,
      kind: 'org-matter-close', dueMonth: month + 1,
      payload: { transitionMatterId: matter.id, to: 'closed' } });
    core.resultLog = core.resultLog || [];
    core.resultLog.push({ month: month, matterId: matter.id,
      seedId: matter.seedId, title: matter.title,
      outcome: 'org-' + outcome,
      label: outcome === 'deferred' ? '空缺暂缓再考察'
        : appt.name + '任' + matter.org.vacancy.post,
      detail: outcome === 'deferred'
        ? '岗位继续空缺，组织部再考察一轮人选。'
        : appt.name + '到任，落选人选留任原职，后续交流再议。' });
    return { ok: true, matter: matter, option: option, outcome: outcome,
      appointment: appt };
  };

  /* 会议表决结算钩子（resolveTeamMeeting / resolveUnitMeeting
   * 调用）：表决通过才任命，缓议/未过空缺保留、下轮会议再议
   * 或组织部再考察；任命不刷绩效，质量半年后核验进政绩。 */
  MC.afterOrgMeeting = function (core, matter, option, outcome) {
    /* 主动人事（一方点人发起）：写回名册图谱，不走空缺提名账。 */
    if (matter.org.action && ST.svc.orgRoster &&
        ST.svc.orgRoster.applyAction)
      return ST.svc.orgRoster.applyAction(core, matter, outcome);
    var cands = (matter.org && matter.org.candidates) || [{ id: 'topic', fit: 68 }];
    var chosen = cands.filter(function (x) {
      return x.id === option.orgCandidateId; })[0] ||
      cands.slice().sort(function (a, b) { return b.fit - a.fit; })[0];
    var meetingName = (matter.meeting && matter.meeting.name) || '会议';
    if (outcome === 'adopted' || outcome === 'modified') {
      var appt = appointmentWriteback(core, matter, chosen,
        outcome === 'modified'
          ? meetingName + '附条件通过，谈话后到任'
          : meetingName + '表决通过',
        outcome === 'modified' ? -3 : 0);
      matter.org.outcome = 'appointed';
      matter.org.appointedName = appt.name;
      if (matter.org.tier === 'chief' && MC.adjustRelation)
        MC.adjustRelation(core, 'org', 2,
          matter.org.vacancy.post + '提名过会', matter);
      return appt;
    }
    deferVacancy(core, matter, 2);
    matter.org.outcome = outcome;
    matter.org.appointedName = null;
    return null;
  };

  /* 部门主官单位会议表决：副职与内设负责人参会，人选成色与
   * 会前沟通决定票型倾向；只显倾向与理由，不显精确票数。
   * 缺席时由副职主持、按人事科排序第一人选上会表决。 */
  MC.resolveUnitMeeting = function (core, matter, option) {
    var month = Math.max(1, core.month || 1);
    MC.applyEffects(core, matter, option);
    var cands = (matter.org && matter.org.candidates) || [{ id: 'topic', fit: 68 }];
    var chosen = cands.filter(function (x) {
      return x.id === option.orgCandidateId; })[0] ||
      cands.slice().sort(function (a, b) { return b.fit - a.fit; })[0];
    var profile = core.seatProfile || {};
    var deputyTitle = { county: '副局长', city: '副局长',
      province: '副厅长', central: '副部长' }[profile.band] || '副职';
    var innerTitle = { county: '股长', city: '科长',
      province: '处长', central: '司长' }[profile.band] || '科长';
    var voters = [
      { title: deputyTitle, role: 'deputy-1', concern: '分管业务衔接' },
      { title: deputyTitle, role: 'deputy-2', concern: '队伍稳定' },
      { title: innerTitle, role: 'inner-1', concern: '科室运转' },
      { title: innerTitle, role: 'inner-2', concern: '考核指标' },
      { title: '人事科长', role: 'personnel', concern: '考察程序' }
    ];
    if (profile.band === 'central' || profile.band === 'province')
      voters[4].title = profile.band === 'central' ? '人事司长' : '人事处长';
    var posture = { robust: 0.5, harmonious: 0.38,
      aggressive: -0.7, delay: 0 }[option.strategy] || 0;
    var votes = voters.map(function (v, i) {
      var name = ST.svc.entity && ST.svc.entity.claimPerson
        ? ST.svc.entity.claimPerson(core,
            'org-unit|' + (profile.id || '') + '|' + v.role)
        : ['周明轩', '吴秀英', '郑国强', '冯丽娟', '何建平'][i];
      var score = (chosen.fit - 65) / 22 + posture +
        (core.ledgers.team - 55) / 60 +
        (I.hash(matter.id + '|' + v.role + '|' + chosen.id) - 0.5) * 1.1;
      var position = option.strategy === 'delay' ? 'defer'
        : score >= 0.55 ? 'support'
        : score >= -0.35 ? 'modify'
        : score >= -1.1 ? 'defer' : 'reject';
      var reason = option.strategy === 'delay' ? '议题暂缓，未进入表决'
        : position === 'support' ? v.concern + '与人选长处对得上'
        : position === 'modify' ? '原则同意，但' + v.concern + '要先交接清'
        : position === 'defer' ? v.concern + '的材料没看全，主张缓议'
        : '担心' + v.concern + '被这次调整打乱';
      return { role: v.role, name: name, title: v.title,
        portfolio: v.concern, position: position, reason: reason,
        isPlayer: false };
    });
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    votes.forEach(function (v) { counts[v.position] += 1; });
    var outcome = option.strategy === 'delay' ? 'deferred'
      : counts.support > votes.length / 2 ? 'adopted'
      : counts.reject > counts.support ? 'rejected'
      : counts.support + counts.modify > votes.length / 2 &&
        counts.modify >= 1 ? 'modified' : 'deferred';
    var outcomeText = { adopted: '表决通过',
      modified: '附条件通过，交接清单先定清',
      deferred: '缓议，补齐材料后重议',
      rejected: '表决未通过' }[outcome];
    /* 财政/家业账按表决结果入账（与班子会议同口径）。 */
    if (option.panelEffect && MC.queuePanelEffectScaled)
      MC.queuePanelEffectScaled(core, matter, option,
        outcome === 'adopted' ? 1 : outcome === 'modified' ? 0.6 : 0);
    if (MC.applyProjectVoteEffect)
      MC.applyProjectVoteEffect(core, matter, option, outcome);
    if (MC.resolveChainMeeting) MC.resolveChainMeeting(core, matter, outcome);
    matter.choice = { label: option.label,
      strategy: option.strategy || null, month: month };
    matter.meeting.result = outcome; matter.meeting.votes = votes;
    matter.meeting.counts = counts; matter.meeting.decidedMonth = month;
    matter.meeting.negotiation = option.strategy;
    var voteText = MC.meetingVoteText
      ? MC.meetingVoteText(votes) : '';
    matter.history.push({ month: month, from: matter.status,
      to: matter.status,
      reason: matter.meeting.name + outcomeText + '：' + voteText });
    MC.applyLedger(core, { matterId: matter.id,
      source: 'unit-meeting-vote',
      reason: matter.meeting.name + '审议' + matter.meeting.topic.title +
        '：' + outcomeText,
      effects: { adopted: { trust: 0.6, team: 0.6, rep: 0.3, risk: -0.3 },
        modified: { trust: 0.3, team: 0.8, rep: 0, risk: -0.4 },
        deferred: { trust: -0.6, team: -0.3, rep: -0.3, risk: 0.7 },
        rejected: { trust: -1, team: -0.8, rep: -0.5, risk: 0.8 }
      }[outcome],
      perf: matter.org ? null : { score: { adopted: 88, modified: 82,
        deferred: 58, rejected: 52 }[outcome], weight: 1,
        label: matter.meeting.topic.title },
      riskEntry: outcome === 'rejected'
        ? matter.meeting.topic.title + '上会未通过'
        : outcome === 'deferred'
        ? matter.meeting.topic.title + '缓议' : null });
    var appt = matter.org ? MC.afterOrgMeeting(core, matter, option, outcome)
      : null;
    MC.transition(core, matter, 'monitoring',
      matter.org ? (appt ? appt.name + '任命落定，进入监测'
        : '提名未过，空缺保留再考察')
        : outcomeText + '，交承办科室落实');
    MC.scheduleConsequence(core, { originMatterId: matter.id,
      kind: 'org-matter-close', dueMonth: month + 1,
      payload: { transitionMatterId: matter.id, to: 'closed' } });
    core.resultLog = core.resultLog || [];
    core.resultLog.push({ month: month, matterId: matter.id,
      seedId: matter.seedId, title: matter.meeting.topic.title,
      outcome: 'meeting-' + outcome,
      label: matter.org && matter.org.outcome === 'dismissed'
        ? matter.org.appointedName + '免职，' + matter.org.vacancy.post + '空出'
        : matter.org && matter.org.appointedName
        ? matter.org.appointedName + '任' + matter.org.vacancy.post
        : matter.meeting.name + outcomeText,
      detail: voteText });
    return { ok: true, matter: matter, option: option,
      vote: { votes: votes, outcome: outcome, counts: counts },
      outcome: outcome };
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
