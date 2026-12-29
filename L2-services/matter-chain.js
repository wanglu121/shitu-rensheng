/* 政策/项目/人事全链条：会议议题只能来自上游实体状态。
 * 政策：调研→起草→征求意见→会议审议→发布→督查
 * 项目：谋划→论证→立项审批(会)→建设→验收(会)
 * 人事：酝酿→考察→会议任命（org 队列只在考察完成后开放）
 * 非会议阶段按月推进并留痕；会议阶段停在 ready 等表决，
 * 表决结果决定推进/退回/终止，不凭空生成议题。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  var STAGES = {
    policy: ['research', 'draft', 'consult', 'review', 'publish', 'inspect', 'done'],
    project: ['plan', 'feasibility', 'approval', 'build', 'acceptance', 'done'],
    personnel: ['brew', 'inspect-candidate', 'meeting', 'done']
  };
  var STAGE_CN = { research: '调研', draft: '起草', consult: '征求意见',
    review: '会议审议', publish: '发布', inspect: '督查', plan: '谋划',
    feasibility: '论证', approval: '立项审批', build: '建设',
    acceptance: '验收', brew: '酝酿', 'inspect-candidate': '考察',
    meeting: '会议任命', done: '完成' };
  var MEETING_STAGE = { review: 1, inspect: 1, approval: 1, acceptance: 1 };
  MC.CHAIN_STAGES = STAGES; MC.CHAIN_STAGE_CN = STAGE_CN;

  function monthOf(core) { return Math.max(1, core.month || 1); }
  function chains(core) {
    core.chains = core.chains || { policy: [], project: [], personnel: [], seq: 0 };
    ['policy', 'project', 'personnel'].forEach(function (k) {
      core.chains[k] = core.chains[k] || [];
    });
    return core.chains;
  }
  MC.chainState = chains;
  function linesFor(profile) {
    var lines = (profile.portfolioLines || []).filter(function (l) { return l !== '*'; });
    /* 合成座位（总理/主席/书记/政府正职）teamRole 常为空，角色
     * 真源是 playerTeamRole；只认 teamRole 时总理管线全挤在 gov
     * 一条线、主席挤在 party-lead，政策标题六个主题打转。 */
    var role = profile.teamRole ||
      (MC.playerTeamRole ? MC.playerTeamRole(profile) : null);
    if (!lines.length && role) {
      var roleLines = { vp1: ['dev','fin','mee','natres'], vp2: ['fsr','dev','tax','audit'],
        vp3: ['agri','water','health','mca','hrss'], vp4: ['tech','mem','housing','transport'],
        premier: ['dev','fin','govOffice'], chairman: ['office','org','prop'],
        secretary: ['office','org','prop'], head: ['dev','fin','govOffice'],
        npc: ['npc'], superv: ['superv'], office: ['office','policy'] };
      lines = roleLines[role] || [];
    }
    if (!lines.length && profile.line) lines = [profile.line];
    if (!lines.length) lines = ['gov'];
    return lines;
  }
  function lineCn(l) {
    return { dev: '发展改革', fin: '财政', agri: '农业农村', water: '水利',
      health: '卫生健康', mca: '民政', hrss: '人力资源和社会保障',
      edu: '教育', tech: '技术发展', mee: '生态环境', housing: '住房城乡建设',
      transport: '交通运输', culture: '文化旅游', mem: '应急管理',
      natres: '自然资源', data: '数据统计', audit: '审计', tax: '税务',
      fsr: '金融资产监督', org: '组织', prop: '宣传', united: '统战',
      polaff: '政法', pub: '公安', justice: '司法', npc: '民大',
      superv: '纪检监察', office: '办公厅', policy: '政策研究',
      gov: '政府综合', govOffice: '政府办公厅', court: '法院',
      proc: '检察院', cyber: '网信', power: '电网', tobacco: '烟草',
      'party-lead': '委员会' }[l] || l;
  }
  /* 政策主题带决策领域：会议选项按领域×阶段分化，不再所有
   * 政策件都走 reform 通用四选项（总理 60 月 183 件同选项根源）。
   * 主题是决策对象（适用范围/资金考核/督查整改…），与条线
   * 组合成具体文件，同一主题不在途重复。 */
  var POLICY_THEMES = [
    { theme: '适用范围与过渡期', domain: 'reform' },
    { theme: '试点扩围与授权边界', domain: 'reform' },
    { theme: '资金分配与考核权重', domain: 'fiscal' },
    { theme: '预算执行与结转清理', domain: 'fiscal' },
    { theme: '执行督查与整改时限', domain: 'discipline' },
    { theme: '数据责任与口径统一', domain: 'evaluation' },
    { theme: '政策效果评估与口径调整', domain: 'evaluation' },
    { theme: '跨部门分工与逾期责任', domain: 'coordination' },
    { theme: '基层报表清理与负担压减', domain: 'coordination' },
    { theme: '群众诉求集中事项处置', domain: 'livelihood' },
    { theme: '风险排查与隐患整改', domain: 'emergency' },
    { theme: '干部培训与队伍建设', domain: 'personnel' }
  ];
  var PROJECT_THEMES = ['补短板', '服务提升', '更新改造', '监管平台',
    '网点建设', '应急保障', '数据底座', '设施维修', '流程再造',
    '风险防控', '队伍培训', '群众服务网点'];
  /* 在途封顶：政策/项目实体从立项到关闭全程计数。此前只数
   * 会议前阶段，审议/立项一过就补新实体，会议定额越大管线
   * 周转越快——班子成员（6+2）一任链条项目是部门正职（6+1）
   * 的两倍、政绩翻倍，总理（4+4）政策件月月同题。封顶后
   * 周转速度由链条周期决定，不由会议格数决定。 */
  function policyCap(quota) { return quota && quota.viceNational ? 10 : 3; }
  function projectCap(core, quota) {
    if (!quota && core && core.seatProfile && MC.quotaForProfile)
      quota = MC.quotaForProfile(core.seatProfile);
    return quota && quota.viceNational ? 8 : 3;
  }
  function activeOf(core, kind, profile) {
    return chains(core)[kind].filter(function (e) {
      if (e.status !== 'active') return false;
      /* 封顶只数本座位在途实体：旧座位链实体停在会议阶段
       * 等不到本座位表决，若计入封顶会把新座位管线长期堵死。 */
      if (profile && e.seatProfileId && e.seatProfileId !== profile.id)
        return false;
      return true;
    });
  }
  /* 生涯绝对月数（1-based）→ 真实年月文本：留痕此前印「57月」
   * 这种生涯序号，玩家读不出是哪年哪月。走日历真源换算
   * （局内第1月=2026年1月），无日历模块时同口径兜底。 */
  function ymText(absMonth) {
    var idx = Math.max(0, (Number(absMonth) || 1) - 1);
    var cal = ST.cfg && ST.cfg.calendar;
    if (cal && cal.ymFromIndex && cal.fmtReal) {
      var ym = cal.ymFromIndex(idx);
      return cal.fmtReal(ym.y, ym.m);
    }
    return (2026 + Math.floor(idx / 12)) + '年' + ((idx % 12) + 1) + '月';
  }
  function add(core, kind, fields) {
    var c = chains(core); c.seq += 1;
    var e = Object.assign({ id: kind + '-' + c.seq, kind: kind,
      stage: STAGES[kind][0], stageMonth: monthOf(core),
      createdMonth: monthOf(core), history: [], status: 'active' }, fields || {});
    e.history.push({ month: e.createdMonth, stage: e.stage,
      note: e.origin || '上游状态触发' });
    c[kind].push(e); return e;
  }
  function setStage(core, e, stage, note) {
    e.stage = stage; e.stageMonth = monthOf(core);
    if (stage === 'done') e.status = 'done';
    e.history.push({ month: monthOf(core), stage: stage, note: note || '' });
    if (e.history.length > 24) e.history.splice(0, 8);
  }
  function nextStage(e) {
    var arr = STAGES[e.kind], i = arr.indexOf(e.stage);
    return i >= 0 && i < arr.length - 1 ? arr[i + 1] : 'done';
  }

  /* 上游信号：财政压力/债务、项目风险、指标短板、空缺、已发布
   * 政策。没有信号不硬造政策；中央副国级分管面宽，逐条线
   * 维护在途管线（初始实体带既往阶段留痕，不是当月凭空审议）。 */
  function seedPipelines(core, profile, state, quota) {
    var c = chains(core), month = monthOf(core);
    var lines = linesFor(profile);
    var fv = null;
    if (state && ST.svc.panel && ST.svc.panel.fiscalView) {
      try { fv = ST.svc.panel.fiscalView(state); } catch (e) { fv = null; }
    }
    var signals = [];
    if (fv && (fv.debtRatio >= 70 || fv.monthlySurplus < 0))
      signals.push({ line: 'fin', origin: '财政债务率' + Math.round(fv.debtRatio) +
        '%、月结余' + fv.monthlySurplus.toFixed(1) + '亿元，支出排序与化债口径须立规矩' });
    (MC.projectsForProfile ? MC.projectsForProfile(core, profile)
      : (core.projects || [])).filter(function (p) {
      return p.status === 'active' && ((p.risk || 0) >= 55 || (p.quality || 100) <= 45);
    }).slice(0, 2).forEach(function (p) {
      signals.push({ line: p.line || lines[0], origin: p.name + '风险' +
        Math.round(p.risk || 0) + '、质量' + Math.round(p.quality || 0) +
        '，同类项目立项与验收口径须统一' });
    });
    var env = state && state.panels && state.panels.env;
    if (typeof env === 'number' && env < 55)
      signals.push({ line: 'mee', origin: '环境指标' + Math.round(env) + '低于55，治理责任与考核口径须调整' });
    var wantPolicy = policyCap(quota);
    var activePolicy = activeOf(core, 'policy', profile);
    var guard = 0;
    while (activePolicy.length < wantPolicy && guard++ < 12) {
      var sig = signals[activePolicy.length] || null;
      var line = sig ? sig.line : lines[activePolicy.length % lines.length];
      if (!sig && !(quota && quota.viceNational) && activePolicy.length >= 1) break;
      /* 主题轮转且不与在途文件重题：起点随生涯序号推进，
       * 同条线同主题在途时顺延到下一个主题。 */
      var themePick = null;
      for (var ti = 0; ti < POLICY_THEMES.length; ti++) {
        var cand = POLICY_THEMES[(c.policy.length + ti) % POLICY_THEMES.length];
        var candTitle = lineCn(line) + cand.theme + '政策';
        if (!activePolicy.some(function (x) { return x.title === candTitle; })) {
          themePick = cand; break;
        }
      }
      if (!themePick) break;
      var e = add(core, 'policy', { line: line,
        theme: themePick.theme, subject: themePick.theme,
        domain: themePick.domain,
        title: lineCn(line) + themePick.theme + '政策',
        origin: sig ? sig.origin : '分管' + lineCn(line) +
          '条线年度立法与政策计划到期，部门已报调研提纲',
        owner: lineCn(line) + '部门', place: profile.place || null,
        seatProfileId: profile.id });
      /* 初始管线错峰：既有在途文件分别处于调研/起草/征求意见，
       * 留痕写明此前月份，审议只能等它走到 review。 */
      if (!c.policySeeded) {
        var stagger = ['consult', 'draft', 'research', 'consult', 'draft', 'research'];
        var st = stagger[activePolicy.length % stagger.length];
        e.createdMonth = Math.max(1, month - STAGES.policy.indexOf(st));
        e.stageMonth = month - 1; e.stage = st;
        e.history = [{ month: e.createdMonth, stage: 'research', note: e.origin }];
        if (st !== 'research') e.history.push({ month: e.createdMonth + 1,
          stage: 'draft', note: '调研报告与草案初稿形成' });
        if (st === 'consult') e.history.push({ month: month,
          stage: 'consult', note: '已征求相关部门与下级意见，分歧清单形成' });
      }
      activePolicy.push(e);
    }
    c.policySeeded = true;

    /* 项目管线：已发布政策派生谋划；无政策时由在建项目缺口/
     * 财政盘子派生。立项审批前不进 core.projects、不扣钱。 */
    /* 通用谋划播种留一槽：政策发布派生的落地项目是链条语义，
     * 管线被通用项目占满时发布无处派生；总量封顶不变。 */
    var wantProj = Math.max(1, projectCap(core, quota) - 1);
    var activeProj = activeOf(core, 'project', profile);
    guard = 0;
    while (activeProj.length < wantProj && guard++ < 10) {
      var pub = c.policy.filter(function (e) {
        return (e.stage === 'publish' || e.stage === 'inspect' || e.stage === 'done') &&
          !(e.seatProfileId && e.seatProfileId !== profile.id);
      })[activeProj.length];
      var pline = pub ? pub.line : lines[activeProj.length % lines.length];
      var ptheme = null;
      for (var pi = 0; pi < PROJECT_THEMES.length; pi++) {
        var pcand = PROJECT_THEMES[(c.project.length + pi) % PROJECT_THEMES.length];
        var pcandTitle = lineCn(pline) + pcand + '项目';
        if (!activeProj.some(function (x) { return x.title === pcandTitle; })) {
          ptheme = pcand; break;
        }
      }
      if (!ptheme) break;
      var pe = add(core, 'project', { line: pline,
        theme: ptheme, subject: ptheme + '项目', domain: 'project',
        title: lineCn(pline) + ptheme + '项目',
        origin: pub ? '依据已发布《' + pub.title + '》谋划，承办单位报来建设需求'
          : lineCn(pline) + '条线在建项目与年度投资计划缺口，承办单位报来谋划方案',
        owner: lineCn(pline) + '部门', place: profile.place || null,
        seatProfileId: profile.id, policyId: pub ? pub.id : null });
      if (!c.projectSeeded) {
        var pst = ['feasibility', 'plan', 'feasibility', 'plan'][activeProj.length % 4];
        pe.createdMonth = Math.max(1, month - STAGES.project.indexOf(pst));
        pe.stageMonth = month - 1; pe.stage = pst;
        pe.history = [{ month: pe.createdMonth, stage: 'plan', note: pe.origin }];
        if (pst === 'feasibility') pe.history.push({ month: month,
          stage: 'feasibility', note: '可研、用地、资金来源论证材料已报' });
      }
      activeProj.push(pe);
    }
    c.projectSeeded = true;
  }

  /* 场景投资选项生成项目谋划实体：定案只是提出谋划，带抽件时
   * 算定的投入账（首投/月投/总投/回收期）进链条，逐月论证后
   * 上立项审批会；审批前不进 core.projects、不扣首投。按
   * sourceMatterId 幂等，回箱重选不重复生成。 */
  MC.proposeSceneProject = function (core, item) {
    if (!core || !item || !item.effect || !item.effect.investAbs)
      return null;
    var c = chains(core);
    var exists = c.project.filter(function (e) {
      return e.sourceMatterId && e.sourceMatterId === item.matterId;
    })[0];
    if (exists) return exists;
    var ia = item.effect.investAbs;
    return add(core, 'project', {
      title: item.title || '新谋划项目',
      subject: item.title || '新谋划项目', domain: 'project',
      line: item.seatLine || 'gov', band: item.seatBand || 'county',
      origin: '场景事项「' + (item.title || '') + '」定案提出谋划，' +
        '承办单位报建设需求与投入测算',
      owner: '项目承办单位', place: item.place || null,
      seatProfileId: item.seatProfileId || null,
      sourceMatterId: item.matterId || null,
      investAbs: { first: ia.first, monthly: ia.monthly,
        months: ia.months || 6, total: ia.total,
        paybackYears: ia.paybackYears || 6,
        enterprise: !!ia.enterprise } });
  };

  /* 非会议阶段逐月推进；会议阶段停住等表决。建设阶段与
   * core.projects 真值同步：建成转验收，验收表决后关闭。 */
  MC.advanceChains = function (core, profile, state, quota) {
    if (!core || !profile) return chains(core || {});
    var c = chains(core), month = monthOf(core);
    var key = month + '|' + profile.id;
    if (c.advancedKey === key) return c;
    c.advancedKey = key;
    seedPipelines(core, profile, state, quota);
    ['policy', 'project', 'personnel'].forEach(function (kind) {
      c[kind].forEach(function (e) {
        if (e.status !== 'active' || MEETING_STAGE[e.stage]) return;
        if (e.stage === 'meeting') return; /* 人事等 org 会议 */
        if (e.kind === 'project' && e.stage === 'build') {
          var p = (core.projects || []).filter(function (x) {
            return x.id === e.projectId; })[0];
          if (p && (p.status === 'operating' || (p.progress || 0) >= 100))
            setStage(core, e, 'acceptance', p.name + '建成，验收材料已报');
          return;
        }
        if (month > e.stageMonth)
          setStage(core, e, nextStage(e),
            STAGE_CN[e.stage] + '完成，进入' + STAGE_CN[nextStage(e)]);
      });
    });
    return c;
  };

  /* 会议就绪议题：只取停在会议阶段的链实体，带上游留痕。 */
  MC.chainMeetingTopics = function (core, profile) {
    var c = chains(core), out = [];
    ['policy', 'project'].forEach(function (kind) {
      c[kind].forEach(function (e) {
        if (e.status !== 'active' || !MEETING_STAGE[e.stage]) return;
        /* 议题门 OR：座位不同或属地不同任一成立即排除。此前
         * AND 口径下同属地换座位、中央 place 为空时旧座位链
         * 实体照样进新座位会议；中央靠座位比对拦截。 */
        if (profile && ((e.seatProfileId && e.seatProfileId !== profile.id) ||
            (e.place && profile.place && e.place !== profile.place))) return;
        var trail = e.history.map(function (h) {
          return ymText(h.month) + (STAGE_CN[h.stage] || h.stage);
        }).join('→');
        var title, body;
        if (e.kind === 'policy' && e.stage === 'review') {
          title = '审议《' + e.title + '》';
          body = e.origin + '。文件经' + trail + '，' + e.owner +
            '牵头起草，征求意见分歧集中在' + (e.subject || e.title) +
            '的范围、过渡期与考核权重。' +
            '审议通过后印发，附条件通过按收缩范围印发，缓议退回修改，否决终止。';
        } else if (e.kind === 'policy') {
          title = '《' + e.title + '》发布后督查';
          body = '文件已发布实施，现督查' + (e.subject || e.title) +
            '在下级的执行、资金拨付与考核落实。' +
            '督查结论决定继续执行、调整口径还是问责整改。链条：' + trail + '。';
        } else if (e.stage === 'approval') {
          title = e.title + '立项审批';
          body = e.origin + '。项目经' + trail + '，可研、用地与资金来源已论证。' +
            (e.investAbs ? '投入测算：首投约' + e.investAbs.first.toFixed(1) +
              '亿元、建设期月投约' + e.investAbs.monthly.toFixed(1) +
              '亿元、总投约' + e.investAbs.total.toFixed(1) + '亿元。' : '') +
            '批准后才立项建账并扣首投，附条件批准收缩规模，缓议补论证，否决不立项不扣钱。';
        } else {
          title = e.title + '建成验收';
          body = e.origin + '。项目经' + trail + '，建设完成待验收。' +
            '验收通过转运营回收，附条件通过限期整改，缓议复验，否决清算追责。';
        }
        out.push({ key: 'chain-' + e.id + '-' + e.stage,
          domain: e.domain || (e.kind === 'policy' ? 'reform' : 'project'),
          subject: e.subject || e.theme || e.title,
          meeting: e.kind === 'policy' ? 'party' : 'gov',
          title: title, body: body, entityType: 'chain-' + e.kind,
          entityId: e.id, trigger: e.stage, sourceKind: 'chain-' + e.kind,
          chainId: e.id, chainKind: e.kind, chainStage: e.stage,
          risk: e.stage === 'approval' || e.stage === 'review' ? 66 : 58 });
      });
    });
    /* 政策/项目议题交替：政策就绪件排前面时 4 场会议全是
     * 审议/督查，项目立项/验收长期排不上会。 */
    var pol = out.filter(function (t) { return t.chainKind === 'policy'; });
    var proj = out.filter(function (t) { return t.chainKind === 'project'; });
    var mixed = [];
    for (var i = 0; i < Math.max(pol.length, proj.length); i++) {
      if (pol[i]) mixed.push(pol[i]);
      if (proj[i]) mixed.push(proj[i]);
    }
    return mixed;
  };

  /* 表决结算：推进/退回/终止链实体；项目批准才建账。 */
  MC.resolveChainMeeting = function (core, matter, outcome) {
    var topic = matter && matter.meeting && matter.meeting.topic;
    if (!topic || !topic.chainId) return null;
    var c = chains(core);
    var e = (c[topic.chainKind] || []).filter(function (x) {
      return x.id === topic.chainId; })[0];
    if (!e || e.status !== 'active') return null;
    /* 表决结算同样认原座位：会议件座位与链实体座位对不上
     * （换座位后旧会议残留）不结算、不建账。 */
    if (e.seatProfileId && matter.seatProfileId &&
        e.seatProfileId !== matter.seatProfileId) return null;
    var pass = outcome === 'adopted' || outcome === 'modified';
    if (outcome === 'deferred') {
      /* 退回上一非会议阶段补材料，下月重新走到会议阶段。 */
      var back = e.kind === 'policy' ? 'consult'
        : e.stage === 'acceptance' ? 'build' : 'feasibility';
      setStage(core, e, back, '会议缓议，退回' + STAGE_CN[back] + '补齐条件');
      return e;
    }
    if (!pass) {
      e.status = 'terminated';
      e.history.push({ month: monthOf(core), stage: e.stage, note: '会议否决，链条终止' });
      return e;
    }
    if (e.kind === 'policy' && e.stage === 'review') {
      setStage(core, e, 'publish', outcome === 'modified'
        ? '附条件通过，收缩范围后印发' : '审议通过，印发实施');
      /* 发布派生项目谋划：政策落地要有项目承接，但受在途
       * 封顶约束——管线满时不硬塞新项目，政策先靠督查闭环，
       * 项目缺口由 seedPipelines 在有空位时补谋划。 */
      if (activeOf(core, 'project', { id: e.seatProfileId }).length < projectCap(core)) {
        var spawnTheme = null;
        for (var si = 0; si < PROJECT_THEMES.length; si++) {
          var scand = PROJECT_THEMES[(c.project.length + si) %
            PROJECT_THEMES.length];
          var scandTitle = lineCn(e.line) + scand + '项目';
          if (!activeOf(core, 'project', { id: e.seatProfileId }).some(function (x) {
            return x.title === scandTitle;
          })) { spawnTheme = scand; break; }
        }
        if (spawnTheme) add(core, 'project', { line: e.line,
          theme: spawnTheme, subject: spawnTheme + '项目',
          domain: 'project',
          title: lineCn(e.line) + spawnTheme + '项目',
          origin: '依据刚发布《' + e.title + '》谋划，承办单位报建设需求',
          owner: e.owner, place: e.place, seatProfileId: e.seatProfileId,
          policyId: e.id });
      }
    } else if (e.kind === 'policy' && e.stage === 'inspect') {
      setStage(core, e, 'done', '督查结论落定，政策链条关闭');
    } else if (e.kind === 'project' && e.stage === 'approval') {
      setStage(core, e, 'build', outcome === 'modified'
        ? '附条件批准，收缩规模立项' : '批准立项');
      if (MC.newProject && !(core.projects || []).some(function (p) {
        return p.chainId === e.id; })) {
        var proj = MC.newProject('chain-proj-' + e.id, e.title, 40,
          e.line || 'gov', e.band ||
          (core.seatProfile && core.seatProfile.band) || 'county');
        proj.chainId = e.id; proj.createdMonth = monthOf(core);
        proj.progress = 3; proj.placeName = e.place;
        proj.seatProfileId = e.seatProfileId ||
          (core.seatProfile && core.seatProfile.id) || null;
        /* 责任份额按审批身份：本部门项目部门正职全责份额，
         * 班子/政府/委员会主官批的是分管条线项目，份额与
         * 班子项目同档，不与部门正职同额重复认定。 */
        var approver = core.seatProfile || null;
        var teamApprover = approver &&
          (approver.scope === 'government' ||
           approver.scope === 'committee' ||
           (MC.quotaForProfile &&
            MC.quotaForProfile(approver).tier === 'team' &&
            e.line !== approver.line));
        proj.responsibility = teamApprover ? 0.55 : 0.7;
        if (outcome === 'modified') proj.impact = Math.round((proj.impact || 40) * 0.6);
        /* 审批通过才扣首投建账：投入账真值从谋划实体带入项目账，
         * 附条件批准按六成收缩；首投经 panelQueue 在 flush 时真扣
         * 财政余额（resolve 无 state），缓议/否决不排扣账。 */
        if (e.investAbs) {
          var f = outcome === 'modified' ? 0.6 : 1, ia = e.investAbs;
          proj.investTotal = ia.total * f;
          proj.firstInvest = ia.first * f;
          proj.monthInvest = ia.monthly * f;
          proj.buildMonths = ia.months || 6;
          proj.paybackYears = ia.paybackYears || 6;
          proj.investedSoFar = ia.first * f;
          proj.recoveredSoFar = 0;
          proj.sourceMatterId = e.sourceMatterId || null;
          proj.ownerName = '项目承办单位';
          proj.beneficiaries = '辖区群众与相关单位';
          proj.nodeActions = ['按节点推进并公开质量口径',
            '收缩范围先保核心部分', '加码抢进度并接受反弹',
            '暂停等待条件成熟'];
          proj.verifiedMilestones = [];
          proj.verifiedProgress = proj.progress;
          core.panelQueue = core.panelQueue || [];
          core.panelQueue.push({ month: monthOf(core),
            matterId: e.sourceMatterId || e.id,
            title: e.title + '立项首投',
            label: '立项审批通过',
            effect: { investApproval: { first: ia.first * f,
              enterprise: !!ia.enterprise } },
            seatLine: e.line, seatBand: proj.band, place: e.place });
        }
        core.projects.push(proj); e.projectId = proj.id;
        if (MC.ensureProjectMatters) MC.ensureProjectMatters(core);
      }
    } else if (e.kind === 'project' && e.stage === 'acceptance') {
      setStage(core, e, 'done', outcome === 'modified'
        ? '附条件验收，限期整改转运营' : '验收通过，转运营回收');
      var p2 = (core.projects || []).filter(function (x) {
        return x.id === e.projectId; })[0];
      if (p2 && p2.status === 'active') p2.status = 'operating';
    }
    return e;
  };

  /* 人事链门控：空缺先酝酿、再考察，考察完成才允许 org 入队
   * 上会。返回 true=可上会；false=本月只推进链条不出议题。 */
  MC.personnelChainGate = function (core, profile, vacancy) {
    var c = chains(core), month = monthOf(core);
    var key = (vacancy.post || '') + '|' + (vacancy.place || profile.place || '');
    /* 人事链认座位：同属地换座位后旧座位酝酿/考察进度不
     * 继承给新座位同名空缺，新座位重新走上游阶段。 */
    var e = c.personnel.filter(function (x) {
      return x.status === 'active' && x.key === key &&
        !(x.seatProfileId && x.seatProfileId !== profile.id); })[0];
    if (!e) {
      e = add(core, 'personnel', { key: key, title: vacancy.post + '人选',
        origin: vacancy.post + '空缺：' + (vacancy.reason || '岗位空出') +
          '，组织部门启动酝酿', place: vacancy.place || profile.place || null,
        seatProfileId: profile.id });
      return false;
    }
    if (month > e.stageMonth && e.stage !== 'meeting')
      setStage(core, e, nextStage(e),
        STAGE_CN[e.stage] + '完成，进入' + STAGE_CN[nextStage(e)]);
    return e.stage === 'meeting';
  };
  MC.personnelChainDone = function (core, vacancy, outcome) {
    var c = chains(core);
    var key = ((vacancy && vacancy.post) || '') + '|' +
      ((vacancy && vacancy.place) || '');
    c.personnel.forEach(function (e) {
      if (e.status === 'active' && (e.key === key ||
          e.title === ((vacancy && vacancy.post) || '') + '人选')) {
        if (outcome === 'appointed') setStage(core, e, 'done', '会议任命落定');
        else setStage(core, e, 'inspect-candidate', '未任命，退回再考察');
      }
    });
  };
})(window.ST = window.ST || {});
