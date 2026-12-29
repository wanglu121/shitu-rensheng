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
    if (!lines.length && profile.teamRole) {
      var roleLines = { vp1: ['dev','fin','mee','natres'], vp2: ['fsr','dev','tax','audit'],
        vp3: ['agri','water','health','mca','hrss'], vp4: ['tech','mem','housing','transport'],
        premier: ['dev','fin','govOffice'], chairman: ['office','org','prop'],
        npc: ['npc'], superv: ['superv'], office: ['office','policy'] };
      lines = roleLines[profile.teamRole] || [];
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
      proc: '检察院', cyber: '网信', power: '电网', tobacco: '烟草' }[l] || l;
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
    (core.projects || []).filter(function (p) {
      return p.status === 'active' && ((p.risk || 0) >= 55 || (p.quality || 100) <= 45);
    }).slice(0, 2).forEach(function (p) {
      signals.push({ line: p.line || lines[0], origin: p.name + '风险' +
        Math.round(p.risk || 0) + '、质量' + Math.round(p.quality || 0) +
        '，同类项目立项与验收口径须统一' });
    });
    var env = state && state.panels && state.panels.env;
    if (typeof env === 'number' && env < 55)
      signals.push({ line: 'mee', origin: '环境指标' + Math.round(env) + '低于55，治理责任与考核口径须调整' });
    var wantPolicy = quota && quota.viceNational ? 10 : 3;
    var activePolicy = c.policy.filter(function (e) { return e.status === 'active' &&
      ['research','draft','consult','review'].indexOf(e.stage) >= 0; });
    var guard = 0;
    while (activePolicy.length < wantPolicy && guard++ < 8) {
      var sig = signals[activePolicy.length] || null;
      var line = sig ? sig.line : lines[activePolicy.length % lines.length];
      if (!sig && !(quota && quota.viceNational) && activePolicy.length >= 1) break;
      var themes = ['适用范围', '资金考核', '执行督查', '试点扩围', '数据责任', '整改时限'];
      var e = add(core, 'policy', { line: line,
        title: lineCn(line) + themes[c.policy.length % themes.length] + '政策',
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
    var wantProj = quota && quota.viceNational ? 8 : 3;
    var activeProj = c.project.filter(function (e) { return e.status === 'active' &&
      ['plan','feasibility','approval'].indexOf(e.stage) >= 0; });
    guard = 0;
    while (activeProj.length < wantProj && guard++ < 6) {
      var pub = c.policy.filter(function (e) {
        return e.stage === 'publish' || e.stage === 'inspect' || e.stage === 'done';
      })[activeProj.length];
      var pline = pub ? pub.line : lines[activeProj.length % lines.length];
      var pthemes = ['补短板', '服务提升', '更新改造', '监管平台', '网点建设', '应急保障'];
      var pe = add(core, 'project', { line: pline,
        title: lineCn(pline) + pthemes[c.project.length % pthemes.length] + '项目',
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
        if (e.seatProfileId && profile && e.seatProfileId !== profile.id &&
            e.place && profile.place && e.place !== profile.place) return;
        var trail = e.history.map(function (h) {
          return h.month + '月' + (STAGE_CN[h.stage] || h.stage);
        }).join('→');
        var title, body;
        if (e.kind === 'policy' && e.stage === 'review') {
          title = '审议《' + e.title + '》';
          body = e.origin + '。文件经' + trail + '，' + e.owner +
            '牵头起草，征求意见分歧集中在适用范围、过渡期与考核权重。' +
            '审议通过后印发，附条件通过按收缩范围印发，缓议退回修改，否决终止。';
        } else if (e.kind === 'policy') {
          title = '《' + e.title + '》发布后督查';
          body = '文件已发布实施，现督查下级执行、资金拨付与考核落实。' +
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
          domain: e.kind === 'policy' ? 'reform' : 'project',
          meeting: e.kind === 'policy' ? 'party' : 'gov',
          title: title, body: body, entityType: 'chain-' + e.kind,
          entityId: e.id, trigger: e.stage, sourceKind: 'chain-' + e.kind,
          chainId: e.id, chainKind: e.kind, chainStage: e.stage,
          risk: e.stage === 'approval' || e.stage === 'review' ? 66 : 58 });
      });
    });
    return out;
  };

  /* 表决结算：推进/退回/终止链实体；项目批准才建账。 */
  MC.resolveChainMeeting = function (core, matter, outcome) {
    var topic = matter && matter.meeting && matter.meeting.topic;
    if (!topic || !topic.chainId) return null;
    var c = chains(core);
    var e = (c[topic.chainKind] || []).filter(function (x) {
      return x.id === topic.chainId; })[0];
    if (!e || e.status !== 'active') return null;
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
      /* 发布派生项目谋划：政策落地要有项目承接。 */
      add(core, 'project', { line: e.line, title: lineCn(e.line) + '政策落地项目',
        origin: '依据刚发布《' + e.title + '》谋划，承办单位报建设需求',
        owner: e.owner, place: e.place, seatProfileId: e.seatProfileId,
        policyId: e.id });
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
    var e = c.personnel.filter(function (x) {
      return x.status === 'active' && x.key === key; })[0];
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
