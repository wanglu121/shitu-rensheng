/* 新事务核心：统一 Matter 状态机、五本账、绩效/政绩分离、长项目状态。
 * Android 单端新核心，不兼容旧存档；旧模板只作内容种子，不再决定结算骨架。
 * 结算边界：新核心所有指标变化只经 MC.applyLedger 的 sourced ledger 入口，
 * 不调用旧 ST.svc.apply / ST.svc.perf / ST.cfg.settle 的档位发奖；第5步起 gen 月度供给/实例/结算入口全部切到本核心，旧供给仅作未引用兼容壳。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = {};
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967296;
  }
  MC.hash = hash;

  MC.newLedgers = function () {
    return { trust: 50, team: 55, rep: 52, risk: 18, achievement: 0 };
  };
  MC.newProject = function (id, name, impact) {
    return { id: id, name: name, impact: impact || 30, status: 'active',
      progress: 0, quality: 55, cost: 0, debt: 0, legitimacy: 60,
      support: 55, political: 55, demand: 55, risk: 15, responsibility: 0.7,
      months: 0, completedMonth: null, achievementCredited: 0 };
  };
  MC.init = function (s) {
    s.core2 = {
      schema: 3, month: 0, attention: 3, agenda: null, matterSeq: 0, consequenceSeq: 0, consequences: [],
      ledgerSeq: 0, ledgerEntries: [],
      ledgers: MC.newLedgers(), routineLog: [], seatProfileId: null, supplyProfileId: null,
      repetition: { seed: {}, conflict: {}, skeleton: {} }, supplyLog: [], handlingLog: [],
      archive: { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
        ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
        consequencesFired: 0, routineLog: 0, supplyLog: 0 },
      perfYear: { weighted: 0, weight: 0, items: [] },
      perfHistory: [], achievementLedger: [], riskLedger: [], pendingPromotionPol: [],
      matters: [], projects: [
        MC.newProject('mca-care', '养老照护体系', 42),
        MC.newProject('mca-relief', '救助精准化', 38),
        MC.newProject('mca-community', '社区治理规则', 30)
      ]
    };
    return s.core2;
  };
  MC.ensure = function (s) {
    if (!s.core2) return MC.init(s);
    var core = s.core2;
    if (core.schema === 2) {
      var oldMatters = core.matters || [];
      core.schema = 3; core.agenda = null; core.matterSeq = 0; core.consequenceSeq = 0;
      core.consequences = []; core.matters = [];
      oldMatters.forEach(function (m) {
        var entity = MC.createMatter(core, {
          seedId: m.id || 'legacy', title: m.title || '历史事项', body: '',
          source: 'legacy-history', status: 'closed', weight: 1,
          choice: m.choice ? { label: m.choice, month: m.month || core.month } : null
        });
        entity.history.push({ month: m.month || core.month, from: null, to: 'closed', reason: 'schema2历史记录迁入' });
      });
    }
    if (core.schema !== 3) return MC.init(s);
    core.matters = core.matters || []; core.consequences = core.consequences || []; core.routineLog = core.routineLog || [];
    core.ledgerEntries = core.ledgerEntries || []; core.ledgerSeq = core.ledgerSeq || core.ledgerEntries.length;
    core.achievementLedger = core.achievementLedger || []; core.riskLedger = core.riskLedger || [];
    core.pendingPromotionPol = core.pendingPromotionPol || [];
    core.matterSeq = core.matterSeq || core.matters.length;
    core.repetition = core.repetition || { seed: {}, conflict: {}, skeleton: {} };
    core.repetition.seed = core.repetition.seed || {}; core.repetition.conflict = core.repetition.conflict || {};
    core.repetition.skeleton = core.repetition.skeleton || {}; core.supplyLog = core.supplyLog || [];
    core.handlingLog = core.handlingLog || [];
    core.archive = core.archive || { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
      ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
      consequencesFired: 0, routineLog: 0, supplyLog: 0 };
    core.archive.matterStatuses = core.archive.matterStatuses || {};
    core.archive.supplyHistory = core.archive.supplyHistory || [];
    core.archive.ledgerBySource = core.archive.ledgerBySource || {};
    core.archive.achievementByKind = core.archive.achievementByKind || {};
    core.consequenceSeq = core.consequenceSeq || core.consequences.length;
    return core;
  };
  function project(core, id) {
    return core.projects.filter(function (p) { return p.id === id; })[0];
  }
  /* ---- 第3步：结算单入口 ----
   * 所有新核心指标变化（信任/班子/口碑/风险/绩效/政绩）只经 applyLedger。
   * 每笔 entry 记录 month/matterId/source/reason 与 before/after/delta；
   * 绩效只进当年 perfYear；政绩只允许长期影响核验类入账，普通选项带
   * achievement 会被拒绝并记入 entry.rejectedAchievement。 */
  MC.ACHIEVEMENT_KINDS = ['project-completed', 'project-operating', 'project-failed-clawback', 'long-term-verified'];
  MC.applyLedger = function (core, spec) {
    spec = spec || {};
    if (!spec.source || !spec.reason) return { ok: false, error: 'ledger-source-reason-required' };
    core.ledgerEntries = core.ledgerEntries || [];
    core.ledgerSeq = (core.ledgerSeq || 0) + 1;
    var month = Math.max(1, core.month || 1);
    var L = core.ledgers;
    var entry = {
      id: 'ledger-' + core.ledgerSeq, month: month,
      matterId: spec.matterId || null, matterIds: spec.matterIds || null, source: spec.source, reason: spec.reason,
      before: { trust: L.trust, team: L.team, rep: L.rep, risk: L.risk, achievement: L.achievement },
      delta: {}, after: null, perf: null, achievement: null, riskEntry: null
    };
    var e = spec.effects || {};
    ['trust', 'team', 'rep', 'risk'].forEach(function (k) {
      if (typeof e[k] !== 'number' || !e[k]) return;
      var cur = L[k], delta = e[k];
      if (spec.scale === 'option') {
        delta = e[k] * (k === 'risk' && e[k] > 0 ? 0.18 : 0.35);
        var factor = k === 'risk'
          ? (delta > 0 ? 1 : Math.max(0.15, cur / 100))
          : (delta > 0 ? Math.max(0.15, 1 - cur / 100) : Math.max(0.15, cur / 100));
        delta = delta * factor;
      }
      L[k] = clamp(cur + delta, 0, 100);
      entry.delta[k] = L[k] - cur;
    });
    if (spec.perf != null) {
      var perf = typeof spec.perf === 'number' ? { score: spec.perf } : spec.perf;
      var weight = perf.weight == null ? 1 : perf.weight;
      core.perfYear.weighted += perf.score * weight;
      core.perfYear.weight += weight;
      var item = { label: perf.label || spec.reason, score: perf.score, weight: weight,
        month: month, matterId: entry.matterId, source: spec.source, reason: spec.reason };
      core.perfYear.items.push(item);
      entry.perf = item;
    }
    if (spec.perfClose) {
      var archived = core.perfYear.weight ? Math.round(core.perfYear.weighted / core.perfYear.weight) : null;
      if (archived != null) core.perfHistory.push(archived);
      entry.perfArchive = archived;
      core.perfYear = { weighted: 0, weight: 0, items: [] };
    }
    if (spec.achievement != null) {
      var ach = typeof spec.achievement === 'number' ? { amount: spec.achievement } : spec.achievement;
      if (MC.ACHIEVEMENT_KINDS.indexOf(ach.kind) < 0 || !ach.amount) {
        entry.rejectedAchievement = { amount: ach.amount || 0, kind: ach.kind || null,
          error: 'achievement-requires-long-term-verification' };
      } else {
        var beforeAch = L.achievement;
        L.achievement += ach.amount;
        entry.delta.achievement = ach.amount;
        entry.achievement = { amount: ach.amount, kind: ach.kind, projectId: ach.projectId || null,
          before: beforeAch, after: L.achievement };
        var achRow = { month: month, matterId: entry.matterId, source: spec.source,
          reason: spec.reason, project: ach.projectId || null, amount: ach.amount, kind: ach.kind,
          before: beforeAch, after: L.achievement, ledgerId: entry.id };
        core.achievementLedger.push(achRow);
        /* 第8步：核验政绩同时排入晋升账本待同步队列。队列独立于年度归档，
         * syncAttrs 以 ledgerId 幂等写入 s.polLedger，避免归档后丢失或重复记账。 */
        core.pendingPromotionPol = core.pendingPromotionPol || [];
        core.pendingPromotionPol.push(Object.assign({}, achRow));
      }
    }
    if (spec.riskEntry) {
      var riskItem = { month: month, matterId: entry.matterId, source: spec.source, reason: spec.reason,
        text: spec.riskEntry, amount: entry.delta.risk || 0, ledgerId: entry.id };
      core.riskLedger.push(riskItem);
      entry.riskEntry = riskItem;
    }
    entry.after = { trust: L.trust, team: L.team, rep: L.rep, risk: L.risk, achievement: L.achievement };
    core.ledgerEntries.push(entry);
    return { ok: true, entry: entry };
  };

  MC.STATUSES = ['inbox','active','awaiting_authorization','implementing','monitoring','closed','escalated','failed'];
  MC.TRANSITIONS = {
    inbox: ['active','escalated','closed','failed'],
    active: ['awaiting_authorization','implementing','monitoring','escalated','closed','failed'],
    awaiting_authorization: ['active','implementing','escalated','closed','failed'],
    implementing: ['monitoring','escalated','closed','failed'],
    monitoring: ['active','escalated','closed','failed'],
    escalated: ['active','awaiting_authorization','implementing','closed','failed'],
    closed: [],
    failed: []
  };
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  MC.findMatter = function (core, id) {
    return (core.matters || []).filter(function (m) { return m.id === id; })[0] || null;
  };
  MC.createMatter = function (core, spec) {
    spec = spec || {};
    core.matterSeq = (core.matterSeq || 0) + 1;
    var month = Math.max(1, core.month || 1);
    var matter = {
      id: spec.id || ('matter-' + core.matterSeq),
      seedId: spec.seedId || spec.id || ('seed-' + core.matterSeq),
      title: spec.title || '未命名事项', body: spec.body || '',
      source: spec.source || 'seed', kind: spec.kind || 'matter',
      seat: clone(spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' }),
      actors: clone(spec.actors || []),
      resources: clone(spec.resources || { attention: 1 }),
      deadlineMonth: spec.deadlineMonth || (month + 2),
      urgency: spec.urgency == null ? 50 : spec.urgency,
      impact: spec.impact == null ? 50 : spec.impact,
      weight: spec.weight || 1,
      status: spec.status || 'inbox',
      createdMonth: spec.createdMonth || month,
      updatedMonth: month,
      history: [{ month: month, from: null, to: spec.status || 'inbox', reason: spec.reason || '事项创建' }],
      choice: clone(spec.choice || null),
      consequences: [],
      options: clone(spec.options || []),
      authorization: clone(spec.authorization || null),
      projectId: spec.projectId || null, projectMatterId: spec.projectMatterId || null,
      seatProfileId: spec.seatProfileId || null, seedLine: spec.seedLine || null,
      topic: spec.topic || null, conflict: spec.conflict || null,
      disposition: spec.disposition || null, adapter: clone(spec.adapter || null),
      interrupt: !!spec.interrupt, routine: clone(spec.routine || null),
      conflictKey: spec.conflictKey || null, skeletonKey: spec.skeletonKey || null,
      scopeFactor: spec.scopeFactor == null ? 1 : spec.scopeFactor,
      attentionCost: spec.attentionCost == null ? ((spec.resources && spec.resources.attention) || 0) : spec.attentionCost,
      inboxMonth: spec.inboxMonth || null, inboxSourceKind: spec.inboxSourceKind || null,
      handledMonth: spec.handledMonth || null, handling: clone(spec.handling || null),
      deferrals: spec.deferrals || 0
    };
    if (MC.STATUSES.indexOf(matter.status) < 0) throw new Error('未知 Matter 状态: ' + matter.status);
    core.matters.push(matter);
    return matter;
  };
  MC.transition = function (core, matterOrId, next, reason) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter) return { ok: false, error: 'matter-not-found' };
    if (matter.status === next) return { ok: true, matter: matter, unchanged: true };
    var allowed = MC.TRANSITIONS[matter.status] || [];
    if (allowed.indexOf(next) < 0) {
      return { ok: false, error: 'illegal-transition', from: matter.status, to: next, matter: matter };
    }
    var from = matter.status;
    matter.status = next; matter.updatedMonth = Math.max(1, core.month || 1);
    matter.history.push({ month: matter.updatedMonth, from: from, to: next, reason: reason || '' });
    return { ok: true, matter: matter };
  };
  MC.scheduleConsequence = function (core, spec) {
    spec = spec || {};
    core.consequenceSeq = (core.consequenceSeq || 0) + 1;
    var c = {
      id: spec.id || ('consequence-' + core.consequenceSeq),
      originMatterId: spec.originMatterId || null,
      kind: spec.kind || 'followup',
      dueMonth: spec.dueMonth || (Math.max(1, core.month || 1) + 1),
      status: 'pending',
      payload: clone(spec.payload || {}),
      createdMonth: Math.max(1, core.month || 1),
      firedMonth: null
    };
    core.consequences.push(c);
    var origin = c.originMatterId && MC.findMatter(core, c.originMatterId);
    if (origin) origin.consequences.push(c.id);
    return c;
  };
  MC.applyEffects = function (core, matter, option, context) {
    var e = (option && option.effects) || {};
    context = context || {};
    var result = MC.applyLedger(core, {
      matterId: matter && matter.id || null,
      source: context.source || 'matter-option',
      reason: context.reason || ((matter && matter.title || '事项') + '：' + (option && option.label || '作出选择')),
      scale: 'option',
      effects: { trust: e.trust, team: e.team, rep: e.rep, risk: e.risk },
      perf: typeof e.perf === 'number' ? { score: e.perf, weight: e.perfWeight || (matter && matter.weight) || 1,
        label: matter && matter.title } : null,
      /* 普通选项即使带 achievement 也走同一入口并被拒绝：政绩不是点击奖励。 */
      achievement: e.achievement != null ? { amount: e.achievement, kind: e.achievementKind || 'option' } : null,
      riskEntry: e.riskEntry || null
    });
    if (e.project) {
      var p = project(core, e.project.id);
      if (p && p.status === 'active') {
        ['progress', 'quality', 'cost', 'debt', 'legitimacy', 'support', 'political', 'demand', 'risk'].forEach(function (k) {
          if (typeof e.project[k] === 'number') p[k] = clamp(p[k] + e.project[k] * (k === 'progress' ? 0.45 : 0.7), 0, k === 'cost' || k === 'debt' ? 200 : 100);
        });
        if (e.project.status) p.status = e.project.status;
      }
    }
    if (e.project && MC.syncProjectMatter) MC.syncProjectMatter(core, e.project.id);
    return result.ok ? option : null;
  };
  MC.resolveMatter = function (core, matterOrId, option) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || !option) return { ok: false, error: 'matter-or-option-not-found' };
    if (['active','escalated'].indexOf(matter.status) < 0) {
      return { ok: false, error: 'matter-not-resolvable', status: matter.status, matter: matter };
    }
    MC.applyEffects(core, matter, option);
    var wasFollowUp = !!matter.followUpPending;
    matter.followUpPending = false;
    matter.choice = { label: option.label, strategy: option.strategy || null, month: Math.max(1, core.month || 1) };
    matter.history.push({ month: matter.choice.month, from: matter.status, to: matter.status, reason: '作出选择：' + option.label });
    var month = matter.choice.month;
    if (wasFollowUp && option.strategy !== 'delay') {
      MC.transition(core, matter, 'monitoring', '核验完成，监测期满关闭');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification-close',
        dueMonth: month + 1, payload: { transitionMatterId: matter.id, to: 'closed' } });
    } else if (option.strategy === 'delay') {
      matter.urgency = clamp(matter.urgency + 18, 0, 100);
      matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 3);
      MC.transition(core, matter, 'escalated', '选择延期，事项升级并等待后果到期');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'deferred-followup', dueMonth: month + 2,
        payload: { activateMatterId: matter.id, effects: { rep: -2, risk: 3, riskEntry: matter.title + '延期后果到期' } } });
    } else if ((option.effects && option.effects.requiresAuthorization) || matter.weight >= 3) {
      MC.transition(core, matter, 'awaiting_authorization', '重大事项进入授权程序');
      MC.prepareAuthorization(core, matter, null, option);
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'authorization', dueMonth: month + 1,
        payload: { authorizationMatterId: matter.id } });
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification', dueMonth: month + 3,
        payload: { followUpMatterId: matter.id } });
    } else if (option.strategy === 'aggressive') {
      MC.transition(core, matter, 'implementing', '强力推进，进入实施');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'backlash-check', dueMonth: month + 2,
        payload: { followUpMatterId: matter.id, effects: { rep: -1, risk: 2 } } });
    } else {
      MC.transition(core, matter, 'monitoring', '已作出安排，进入监测核验');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification', dueMonth: month + 2,
        payload: { followUpMatterId: matter.id } });
    }
    return { ok: true, matter: matter, option: option };
  };
  /* 兼容旧调用：种子对象先实体化，再走同一状态机；不再直接写历史记录。 */
  MC.resolveOption = function (core, seed, option) {
    var matter = seed && seed.id && MC.findMatter(core, seed.id);
    if (!matter) {
      matter = MC.createMatter(core, {
        seedId: seed.id, title: seed.title, body: seed.body, source: 'seed-compat',
        weight: seed.weight || 1, options: seed.options || [], status: 'active'
      });
    } else if (matter.status === 'inbox' || matter.status === 'escalated') {
      MC.transition(core, matter, 'active', '兼容调用激活事项');
    }
    var result = MC.resolveMatter(core, matter, option);
    return result.ok ? option : null;
  };

  /* ---- 第2步：会议/项目/突发/日常统一入口 ---- */
  MC.prepareAuthorization = function (core, matterOrId, state, option) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter) return null;
    if (matter.authorization && matter.authorization.status === 'pending') {
      if (state && ST.svc.meeting && !matter.authorization.access) {
        try {
          var ids0 = ST.svc.meeting.identities(state);
          matter.authorization.route = ids0.partyChief ? 'party' : 'gov';
          matter.authorization.meetingName = ST.svc.meeting.name(state, matter.authorization.route);
          matter.authorization.access = ST.svc.meeting.access(state, matter.authorization.route,
            { line: matter.seat && matter.seat.line });
        } catch (e) {}
      }
      return matter.authorization;
    }
    var route = 'gov', participants = [], access = null, meetingName = '县政府常务会议';
    if (state && ST.svc.meeting) {
      try {
        var identities = ST.svc.meeting.identities(state);
        route = identities.partyChief ? 'party' : 'gov';
        access = ST.svc.meeting.access(state, route, { line: matter.seat && matter.seat.line });
        meetingName = ST.svc.meeting.name(state, route);
      } catch (e) { /* 无完整岗位状态时用事项座位推导，不回退旧 decisionCases。 */ }
    }
    var concerns = [
      ['主持人','direction'],['分管领导','execution'],['财政部门','resources'],
      ['合法性审查部门','law'],['承办部门','evidence'],['基层执行单位','coverage']
    ];
    participants = concerns.map(function (row, i) {
      var position = 'support';
      if (row[1] === 'resources' && core.ledgers.risk >= 55) position = 'modify';
      if (row[1] === 'law' && option && option.strategy === 'aggressive') position = 'modify';
      if (row[1] === 'evidence' && core.ledgers.team < 35) position = 'defer';
      if (row[1] === 'coverage' && core.ledgers.rep < 35) position = 'modify';
      return { key: route + ':' + i, title: row[0], concern: row[1], position: position,
        reason: position === 'support' ? '方案可进入实施并按期核验' :
          position === 'modify' ? '须收缩本期范围并明确责任' : '材料与执行条件待补齐' };
    });
    matter.authorization = {
      id: 'authorization:' + matter.id, status: 'pending', route: route,
      meetingName: meetingName, access: access, participants: participants,
      positions: participants.map(function (x) { return { title: x.title, position: x.position, reason: x.reason }; }),
      result: null, scopeFactor: 1, createdMonth: Math.max(1, core.month || 1), decidedMonth: null,
      proposal: option ? { label: option.label, strategy: option.strategy || null } : clone(matter.choice)
    };
    matter.history.push({ month: matter.authorization.createdMonth, from: matter.status, to: matter.status,
      reason: '生成授权议程：' + meetingName });
    return matter.authorization;
  };
  MC.evaluateAuthorization = function (core, matter) {
    var auth = matter.authorization || MC.prepareAuthorization(core, matter);
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    auth.participants.forEach(function (x) { counts[x.position] = (counts[x.position] || 0) + 1; });
    if (counts.reject > auth.participants.length / 2) return 'rejected';
    if (counts.defer >= 2 || core.ledgers.team < 25) return 'deferred';
    if (counts.modify > 0 || core.ledgers.risk >= 55) return 'modified';
    return 'adopted';
  };
  MC.decideAuthorization = function (core, matterOrId, result) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || matter.status !== 'awaiting_authorization') {
      return { ok: false, error: 'matter-not-awaiting-authorization', matter: matter || null };
    }
    var auth = matter.authorization || MC.prepareAuthorization(core, matter);
    result = result || MC.evaluateAuthorization(core, matter);
    if (['adopted','modified','deferred','rejected'].indexOf(result) < 0) {
      return { ok: false, error: 'unknown-authorization-result', matter: matter };
    }
    auth.status = 'decided'; auth.result = result;
    var authEffects = {
      adopted: { trust: 0.3, team: 0.2, rep: 0, risk: -0.1 },
      modified: { trust: 0.2, team: 0.3, rep: -0.2, risk: -0.2 },
      deferred: { trust: -0.4, team: -0.1, rep: -0.2, risk: 0.5 },
      rejected: { trust: -0.6, team: -0.2, rep: -0.3, risk: 0.2 }
    }[result];
    MC.applyLedger(core, { matterId: matter.id, source: 'meeting-authorization',
      reason: matter.title + '授权结果：' + result, effects: authEffects,
      riskEntry: result === 'deferred' ? matter.title + '会议暂缓' : null });
    auth.decidedMonth = Math.max(1, core.month || 1);
    auth.scopeFactor = result === 'modified' ? 0.6 : result === 'adopted' ? 1 : 0;
    matter.scopeFactor = auth.scopeFactor;
    if (result === 'adopted' || result === 'modified') {
      MC.transition(core, matter, 'implementing', result === 'modified' ? '会议修改通过，范围收缩后实施' : '会议批准实施');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification',
        dueMonth: auth.decidedMonth + 2, payload: { transitionMatterId: matter.id, to: 'monitoring' } });
    } else if (result === 'deferred') {
      matter.urgency = clamp(matter.urgency + 12, 0, 100);
      MC.transition(core, matter, 'escalated', '会议暂缓，补齐条件后重议');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'authorization-retry',
        dueMonth: auth.decidedMonth + 1, payload: { reactivateAuthorizationId: matter.id } });
    } else {
      MC.transition(core, matter, 'closed', '会议否决，事项关闭');
    }
    return { ok: true, matter: matter, authorization: auth, result: result };
  };

  MC.ensureProjectMatters = function (core) {
    return core.projects.map(function (p) {
      var matter = p.projectMatterId && MC.findMatter(core, p.projectMatterId);
      if (!matter) {
        matter = MC.createMatter(core, {
          id: 'project:' + p.id, seedId: 'project-' + p.id, title: p.name,
          body: '长周期项目事项：普通月份只进简报，关键节点、异常和验收才进入议程。',
          source: 'project', kind: 'project', projectId: p.id,
          seat: { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
          actors: [{ role: 'project-owner', name: '县民政局' }, { role: 'beneficiaries', name: '服务对象' }],
          resources: { attention: 0 }, urgency: 40, impact: p.impact, weight: 2,
          status: p.status === 'failed' ? 'failed' : p.status === 'operating' ? 'monitoring' : 'implementing',
          options: []
        });
        p.projectMatterId = matter.id; matter.projectMatterId = matter.id;
        p.lastNodeProgress = p.lastNodeProgress || 0;
      }
      return matter;
    });
  };
  MC.syncProjectMatter = function (core, projectId) {
    MC.ensureProjectMatters(core);
    var p = project(core, projectId); if (!p) return null;
    var matter = MC.findMatter(core, p.projectMatterId);
    var target = p.status === 'failed' ? 'failed' : p.status === 'operating' ? 'monitoring' : 'implementing';
    if (matter.status !== target && ['closed','failed'].indexOf(matter.status) < 0) {
      /* 项目实体可由监测回到实施等内部同步，绕过普通议程迁移但保留历史。 */
      var from = matter.status; matter.status = target;
      matter.history.push({ month: Math.max(1, core.month || 1), from: from, to: target, reason: '项目状态同步：' + p.status });
    }
    matter.urgency = clamp(Math.max(p.risk, p.debt, 100 - p.support), 0, 100);
    matter.updatedMonth = Math.max(1, core.month || 1);
    return matter;
  };
  MC.createProjectNode = function (core, p, nodeKind, reason) {
    var seedId = 'project-node-' + p.id + '-' + nodeKind + '-' + core.month;
    var existing = core.matters.filter(function (m) { return m.seedId === seedId; })[0];
    if (existing) return existing;
    var matter = MC.createMatter(core, {
      seedId: seedId, title: p.name + '：' + reason,
      body: '项目进度' + Math.round(p.progress) + '%，质量' + Math.round(p.quality) +
        '，债务' + Math.round(p.debt) + '，支持' + Math.round(p.support) + '，风险' + Math.round(p.risk) + '。',
      source: 'project-node', kind: 'project-node', inboxSourceKind: 'project-node', projectId: p.id, projectMatterId: p.projectMatterId,
      seat: { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
      actors: [{ role: 'project-owner', name: '县民政局' }, { role: 'reviewer', name: '财政与审计' }],
      resources: { attention: nodeKind === 'acceptance' || nodeKind === 'anomaly' ? 2 : 1 }, urgency: nodeKind === 'anomaly' ? 88 : 72,
      impact: p.impact, weight: nodeKind === 'acceptance' ? 3 : 2,
      options: [
        { label: '按节点计划继续推进', strategy: 'robust', effects: { perf: 86, trust: 2, team: 1, rep: 2, risk: -2, project: { id: p.id, quality: 5, support: 3, cost: 4 } } },
        { label: '收缩范围保质量', strategy: 'harmonious', effects: { perf: 76, trust: 1, team: 3, rep: 1, risk: -1, project: { id: p.id, progress: -2, quality: 7, debt: -4 } } },
        { label: '加码抢进度', strategy: 'aggressive', effects: { perf: 80, trust: 3, team: -2, rep: 0, risk: 5, project: { id: p.id, progress: 8, debt: 8, risk: 5 } } },
        { label: '暂停并等待条件', strategy: 'delay', effects: { perf: 45, trust: -3, team: 0, rep: -3, risk: 6, project: { id: p.id, support: -5, risk: 6 } } }
      ]
    });
    return matter;
  };
  MC.projectNodeCheck = function (core, p, beforeProgress, beforeStatus) {
    MC.ensureProjectMatters(core);
    var nodes = [];
    [25,50,75].forEach(function (mark) {
      if (beforeProgress < mark && p.progress >= mark) nodes.push(MC.createProjectNode(core, p, 'milestone-' + mark, '到达' + mark + '%关键节点'));
    });
    if (p.status === 'active' && (p.risk >= 60 || p.debt >= 60 || p.support <= 30 || p.quality <= 35)) {
      var last = p.lastAnomalyMonth || 0;
      if (!last || core.month - last >= 3) { p.lastAnomalyMonth = core.month; nodes.push(MC.createProjectNode(core, p, 'anomaly', '项目异常需要决策')); }
    }
    if (beforeStatus !== p.status && (p.status === 'operating' || p.status === 'failed')) {
      nodes.push(MC.createProjectNode(core, p, 'acceptance', p.status === 'operating' ? '建成验收与影响核验' : '烂尾清算与责任核验'));
    }
    MC.syncProjectMatter(core, p.id);
    return nodes;
  };

  MC.createInterrupt = function (core, spec) {
    spec = spec || {};
    var matter = MC.createMatter(core, {
      seedId: spec.seedId || ('interrupt-' + core.month + '-' + (core.matterSeq + 1)),
      title: spec.title || '突发事项', body: spec.body || '突发情况需要立即处置。',
      source: 'emergency', kind: 'emergency', interrupt: true, inboxSourceKind: 'emergency', attentionCost: 2,
      seat: spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
      actors: spec.actors || [{ role: 'affected-group', name: '受影响群众' }, { role: 'responder', name: '基层处置单位' }],
      resources: { attention: 2 }, deadlineMonth: Math.max(1, core.month || 1),
      urgency: 100, impact: spec.impact == null ? 90 : spec.impact, weight: spec.weight || 3,
      options: spec.options && spec.options.length ? spec.options : [
        { label: '立即组织处置并公开进展', strategy: 'robust', effects: { perf: 90, trust: 3, team: -2, rep: 5, risk: -3 } },
        { label: '先控制现场再核实责任', strategy: 'aggressive', effects: { perf: 82, trust: 3, team: -2, rep: 2, risk: 2 } },
        { label: '协调属地和部门共同处置', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 4, rep: 3, risk: 0 } },
        { label: '等待进一步消息', strategy: 'delay', effects: { perf: 35, trust: -5, team: -1, rep: -7, risk: 9, riskEntry: (spec.title || '突发事项') + '处置拖延' } }
      ]
    });
    MC.transition(core, matter, 'active', '突发事项抢占本月议程');
    if (core.agenda && core.agenda.month === core.month) {
      var ids = core.agenda.matterIds.slice();
      if (ids.indexOf(matter.id) < 0) {
        var displacedId = ids.length >= (core.agenda.inboxSize || ids.length) ? ids.pop() : null;
        ids.unshift(matter.id);
        core.agenda.matterIds = ids;
        core.agenda.inboxCount = ids.length;
        if (core.agenda.composition) core.agenda.composition.emergency += 1;
        if (displacedId) {
          var displaced = MC.findMatter(core, displacedId);
          if (displaced) {
            displaced.deferrals += 1;
            displaced.urgency = clamp(displaced.urgency + 10, 0, 100);
            displaced.deadlineMonth += 1;
            MC.applyLedger(core, { matterId: displaced.id, source: 'emergency-displacement',
              reason: displaced.title + '被突发事项挤出收件箱', effects: { risk: 0.8 },
              riskEntry: displaced.title + '被突发挤占延期' });
            displaced.history.push({ month: core.month, from: displaced.status, to: displaced.status,
              reason: '被突发事项挤出收件箱，延期一个月' });
            if (displaced.status === 'active') MC.transition(core, displaced, 'escalated', '被突发挤占后升级等待');
            core.agenda.displacedMatterId = displaced.id;
          }
        }
      }
    }
    return matter;
  };

  MC.createRoutine = function (core, spec) {
    spec = spec || {};
    var anomaly = !!spec.anomaly || (spec.metric != null && spec.threshold != null && spec.metric >= spec.threshold);
    return MC.createMatter(core, {
      seedId: spec.seedId || ('routine-' + core.month + '-' + (core.matterSeq + 1)),
      title: spec.title || '日常运行监测', body: spec.body || '',
      source: 'routine', kind: 'routine', inboxSourceKind: anomaly ? 'routine-anomaly' : 'routine', attentionCost: anomaly ? 1 : 0,
      seat: spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
      actors: [{ role: 'routine-system', name: '运行监测' }],
      resources: { attention: anomaly ? 1 : 0 },
      urgency: anomaly ? 78 : 20, impact: anomaly ? 65 : 25, weight: anomaly ? 2 : 0.5,
      routine: { metric: spec.metric == null ? null : spec.metric, threshold: spec.threshold == null ? null : spec.threshold, anomaly: anomaly },
      options: spec.options && spec.options.length ? spec.options : [
        { label: '立即核查异常并处置', strategy: 'robust', effects: { perf: 85, trust: 2, team: 0, rep: 3, risk: -2 } },
        { label: '限期整改责任单位', strategy: 'aggressive', effects: { perf: 78, trust: 2, team: -2, rep: 1, risk: 2 } },
        { label: '基层先行自查自纠', strategy: 'harmonious', effects: { perf: 72, trust: 0, team: 3, rep: 1, risk: 1 } },
        { label: '继续观察', strategy: 'delay', effects: { perf: 45, trust: -2, team: 0, rep: -3, risk: 5, riskEntry: (spec.title || '日常异常') + '未处置' } }
      ]
    });
  };
  MC.settleRoutine = function (core, matterOrId) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || matter.kind !== 'routine') return { ok: false, error: 'not-routine' };
    if (matter.routine && matter.routine.anomaly) {
      MC.applyLedger(core, { matterId: matter.id, source: 'routine-anomaly',
        reason: matter.title + '日常监测异常升级', effects: { risk: 0.4 },
        riskEntry: matter.title + '日常异常' });
      if (matter.status === 'inbox') MC.transition(core, matter, 'active', '日常监测异常升级');
      core.routineLog.push({ month: core.month, matterId: matter.id, title: matter.title, result: 'anomaly-escalated' });
      return { ok: true, matter: matter, escalated: true };
    }
    if (matter.status === 'inbox') MC.transition(core, matter, 'active', '日常事项自动结算');
    MC.applyEffects(core, matter, { label: '日常自动结算', effects: { perf: 72 } }, { source: 'routine-auto-settle', reason: matter.title + '日常自动结算' });
    matter.choice = { label: '日常自动结算', strategy: 'routine', month: Math.max(1, core.month || 1) };
    MC.transition(core, matter, 'closed', '日常运行正常，自动结算并进入简报');
    core.routineLog.push({ month: core.month, matterId: matter.id, title: matter.title, result: 'auto-settled' });
    return { ok: true, matter: matter, escalated: false };
  };



  /* ---- 第7步：收件箱与注意力取舍 ----
   * 收件箱大于亲自办理能力。亲自决策耗注意力（大事2、普通1、简报0）；
   * 未亲自办必须处置：交办副职/压给下级/暂缓观察/退回重报。处置不耗
   * 注意力，但都经 sourced ledger 入账并排入后果队列，回报事项复用同一
   * Matter 实体重新进入后续收件箱，避免靠翻倍消耗新鲜 seed 填满收件箱。 */
  MC.DISPOSITIONS = {
    'delegate-deputy': { label: '交办副职牵头办理，下月回报', dueIn: 1,
      effects: { trust: 0, team: 0, rep: 0, risk: 0 }, perf: 78 },
    'push-downward': { label: '压给下级单位限期办理', dueIn: 2,
      effects: { trust: -1, team: -2, rep: -1, risk: 1 }, perf: 70 },
    'defer-observe': { label: '暂缓观察，下月再议', dueIn: 1,
      effects: { trust: -1, team: 0, rep: -1, risk: 2 }, perf: 60 },
    'return-resubmit': { label: '退回重报，补齐依据后再上会', dueIn: 1,
      effects: { trust: 0, team: -1, rep: -1, risk: 0 }, perf: 72 }
  };
  MC.FOLLOWUP_OPTIONS = [
    { label: '核验落实情况，确认办结', strategy: 'robust',
      effects: { perf: 88, perfWeight: 0.5, trust: 0, team: 0, rep: 0, risk: 0 } },
    { label: '发现落实打折，限期整改', strategy: 'aggressive',
      effects: { perf: 74, perfWeight: 0.5, trust: 0, team: -1, rep: 0, risk: 1 } },
    { label: '协调相关单位补齐短板后关闭', strategy: 'harmonious',
      effects: { perf: 80, perfWeight: 0.5, trust: 0, team: 0, rep: 0, risk: 0 } },
    { label: '暂缓核验，下月再看', strategy: 'delay',
      effects: { perf: 55, perfWeight: 0.5, trust: -1, team: 0, rep: -1, risk: 2 } }
  ];
  MC.optionsForMatter = function (matter) {
    return matter && matter.followUpPending ? MC.FOLLOWUP_OPTIONS : (matter ? matter.options : []);
  };
  MC.attentionCostOf = function (matter) {
    if (!matter || matter.source === 'routine-briefing') return 0;
    if (matter.status === 'awaiting_authorization' || matter.followUpPending) return 1;
    if (typeof matter.attentionCost === 'number' && matter.attentionCost > 0) return matter.attentionCost;
    if (matter.resources && typeof matter.resources.attention === 'number' && matter.resources.attention > 0)
      return matter.resources.attention;
    return matter.weight >= 3 || matter.interrupt ? 2 : 1;
  };
  MC.attentionState = function (core) {
    var agenda = core.agenda || {};
    var budget = agenda.attentionBudget == null ? (core.attention || 3) : agenda.attentionBudget;
    var used = agenda.attentionUsed || 0;
    return { budget: budget, used: used, remaining: Math.max(0, budget - used),
      inboxSize: agenda.inboxSize || (agenda.matterIds || []).length,
      handled: (agenda.handledMatterIds || []).length };
  };
  MC.disposeMatter = function (core, matterOrId, action, context) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    var spec = MC.DISPOSITIONS[action];
    if (!matter || !spec) return { ok: false, error: 'matter-or-disposition-not-found' };
    if (['inbox','active','escalated','awaiting_authorization'].indexOf(matter.status) < 0)
      return { ok: false, error: 'matter-not-disposable', status: matter.status, matter: matter };
    var month = Math.max(1, core.month || 1);
    if (matter.status === 'inbox') MC.transition(core, matter, 'active', '进入收件箱处置');
    if (matter.status === 'awaiting_authorization' && action !== 'defer-observe')
      MC.transition(core, matter, 'active', '授权事项改走收件箱处置');
    matter.handling = { action: action, label: spec.label, month: month,
      assignee: action === 'delegate-deputy' ? '分管副职' :
        action === 'push-downward' ? '下级单位' :
        action === 'return-resubmit' ? '承办单位' : '本座位观察',
      outcome: null };
    matter.handledMonth = month;
    matter.choice = { label: spec.label, strategy: action, month: month };
    if (action === 'defer-observe') {
      matter.deferrals += 1;
      matter.urgency = clamp(matter.urgency + 10, 0, 100);
      matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 2);
    }
    if (action === 'return-resubmit') matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 2);
    MC.applyLedger(core, { matterId: matter.id, source: 'disposition-' + action,
      reason: matter.title + '处置：' + spec.label, effects: clone(spec.effects),
      riskEntry: action === 'defer-observe' ? matter.title + '暂缓观察' :
        action === 'push-downward' ? matter.title + '压给下级办理' : null });
    var consequence = MC.scheduleConsequence(core, { originMatterId: matter.id,
      kind: 'disposition-return', dueMonth: month + spec.dueIn,
      payload: { dispositionReturn: { action: action, matterId: matter.id } } });
    if (action === 'defer-observe') {
      MC.transition(core, matter, 'escalated', '暂缓观察，等待下月再议');
    } else {
      MC.transition(core, matter, 'monitoring', spec.label + '，等待回报');
    }
    core.handlingLog = core.handlingLog || [];
    core.handlingLog.push({ month: month, matterId: matter.id, seedId: matter.seedId,
      action: action, personal: false, attentionCost: 0, consequenceId: consequence.id });
    if (core.agenda && core.agenda.month === month) {
      core.agenda.handledMatterIds = core.agenda.handledMatterIds || [];
      if (core.agenda.handledMatterIds.indexOf(matter.id) < 0) core.agenda.handledMatterIds.push(matter.id);
    }
    return { ok: true, matter: matter, action: action, consequence: consequence };
  };
  MC.processDispositionReturn = function (core, matter, action) {
    if (!matter || ['closed','failed'].indexOf(matter.status) >= 0) return null;
    var month = Math.max(1, core.month || 1);
    var roll = hash((core.seed || 20261218) + '|' + matter.id + '|' + action + '|' + month);
    var team = core.ledgers.team;
    var outcome, effects, perf;
    if (action === 'delegate-deputy') {
      var delegateChance = clamp(0.55 + team / 250 - matter.impact / 600, 0.25, 0.9);
      if (roll < delegateChance) {
        outcome = 'deputy-delivered'; effects = { trust: 0, team: 0.5, rep: 0, risk: 0 }; perf = 86;
      } else {
        outcome = 'deputy-out-of-control'; effects = { trust: 0, team: -0.5, rep: 0, risk: 0 }; perf = 68;
        matter.urgency = clamp(matter.urgency + 14, 0, 100);
      }
    } else if (action === 'push-downward') {
      var downChance = clamp(0.42 + team / 300 - matter.impact / 500, 0.18, 0.8);
      if (roll < downChance) {
        outcome = 'downward-delivered'; effects = { trust: 0, team: -1, rep: 1, risk: 0 }; perf = 76;
      } else {
        outcome = 'downward-dragged-bigger'; effects = { trust: -1, team: -2, rep: -1, risk: 1 }; perf = 55;
        matter.urgency = clamp(matter.urgency + 18, 0, 100);
        matter.impact = clamp(matter.impact + 10, 0, 100);
        matter.weight = Math.max(matter.weight, 3);
        matter.attentionCost = 2;
        if (matter.resources) matter.resources.attention = 2;
      }
    } else if (action === 'return-resubmit') {
      if (roll < 0.72) {
        outcome = 'resubmitted-improved'; effects = { trust: 1, team: -1, rep: 0, risk: -1 }; perf = 74;
        matter.urgency = clamp(matter.urgency - 5, 0, 100);
      } else {
        outcome = 'resubmitted-resentful'; effects = { trust: -1, team: -2, rep: -1, risk: 1 }; perf = 62;
        matter.urgency = clamp(matter.urgency + 8, 0, 100);
      }
    } else {
      outcome = 'deferred-returned'; effects = { trust: -1, team: 0, rep: -1, risk: 1 }; perf = 60;
      matter.urgency = clamp(matter.urgency + 8, 0, 100);
    }
    matter.handling = matter.handling || { action: action };
    matter.handling.outcome = outcome;
    matter.handling.returnMonth = month;
    matter.inboxSourceKind = 'disposition-return';
    MC.applyLedger(core, { matterId: matter.id, source: 'disposition-return-' + action,
      reason: matter.title + '处置回报：' + outcome, effects: effects,
      perf: { score: perf, weight: 0.25, label: matter.title },
      riskEntry: /out-of-control|dragged-bigger/.test(outcome) ? matter.title + '交办/下压失控' : null });
    if (outcome === 'deputy-delivered' || outcome === 'downward-delivered') {
      /* 办成回报也进收件箱核验确认，复用同一实体而非直接消失。 */
      matter.followUpPending = true;
      matter.attentionCost = 1;
      if (matter.resources) matter.resources.attention = 1;
      if (matter.status === 'monitoring') MC.transition(core, matter, 'active', '处置回报办成，等待核验确认');
      else if (matter.status === 'escalated') MC.transition(core, matter, 'active', '处置回报办成，等待核验确认');
    } else if (matter.status === 'monitoring') {
      matter.followUpPending = false;
      MC.transition(core, matter, 'active', '处置回报未结，重新进入收件箱');
    } else if (matter.status === 'escalated') {
      MC.transition(core, matter, 'active', '暂缓到期，重新进入收件箱');
    }
    matter.history.push({ month: month, from: matter.status, to: matter.status,
      reason: '处置回报：' + outcome });
    return { matter: matter, outcome: outcome };
  };

  MC.advanceProjects = function (core, seed) {
    MC.ensureProjectMatters(core);
    core.projects.forEach(function (p) {
      var beforeProgress = p.progress, beforeStatus = p.status;
      if (p.status === 'operating') {
        if (core.month % 12 === 0) {
          /* 运营影响随年限衰减：建成后前十年核验，之后不再永久发政绩。 */
          var operatingYears = Math.max(1, Math.ceil((core.month - (p.completedMonth || core.month)) / 12));
          var decay = Math.max(0, 1 - (operatingYears - 1) / 10);
          var yearly = Math.round(p.impact * 0.06 * (p.quality / 70) * p.responsibility * decay);
          if (yearly) {
            MC.applyLedger(core, { matterId: p.projectMatterId, source: 'project-operating',
              reason: p.name + '运营影响年度核验',
              achievement: { amount: yearly, kind: 'project-operating', projectId: p.id } });
            p.achievementCredited += yearly;
          }
        }
        MC.projectNodeCheck(core, p, beforeProgress, beforeStatus);
        return;
      }
      if (p.status !== 'active') { MC.syncProjectMatter(core, p.id); return; }
      p.months += 1;
      var noise = hash(seed + ':' + p.id + ':' + core.month) - 0.5;
      var capacity = 0.55 + core.ledgers.team / 160 + p.political / 220;
      var drag = 1 - p.risk / 260 - Math.max(0, p.debt - 35) / 260;
      p.progress = clamp(p.progress + 1.75 * capacity * Math.max(0.25, drag) + noise * 1.2, 0, 100);
      p.quality = clamp(p.quality + (core.ledgers.team - 55) / 90 - Math.max(0, p.risk - 35) / 70 + noise, 0, 100);
      p.cost += 0.7 + p.progress / 90;
      p.debt = clamp(p.debt + Math.max(0, p.cost - p.progress * 0.85) / 110, 0, 200);
      p.support = clamp(p.support + (p.quality - 55) / 80 - Math.max(0, p.risk - 40) / 60, 0, 100);
      /* 项目不是自动推进：口碑/信任崩底或风险账爆表会反噬支持、政治条件与项目风险。 */
      if (core.ledgers.rep < 25) p.support = clamp(p.support - 0.8, 0, 100);
      if (core.ledgers.trust < 25) p.political = clamp(p.political - 0.8, 0, 100);
      if (core.ledgers.risk > 75) p.risk = clamp(p.risk + 0.8, 0, 100);
      if (p.risk >= 82 || p.debt >= 95) {
        p.status = 'failed';
        var loss = Math.round(p.impact * 0.45 * p.responsibility);
        MC.applyLedger(core, { matterId: p.projectMatterId, source: 'project-failed',
          reason: p.name + '项目烂尾清算', effects: { rep: -8, trust: -6, risk: 4 },
          achievement: { amount: -loss, kind: 'project-failed-clawback', projectId: p.id },
          riskEntry: p.name + '烂尾清算' });
      } else if (p.progress >= 100) {
        p.status = 'operating'; p.completedMonth = core.month;
        var gain = Math.round(p.impact * (0.45 + p.quality / 130) * (0.55 + p.support / 140) * p.responsibility - p.debt * 0.12);
        MC.applyLedger(core, { matterId: p.projectMatterId, source: 'project-completed',
          reason: p.name + '建成运营并核验影响',
          achievement: { amount: gain, kind: 'project-completed', projectId: p.id } });
        p.achievementCredited = gain;

      }
      MC.projectNodeCheck(core, p, beforeProgress, beforeStatus);
    });
  };

  var MCA_MATTERS = [
    { id: 'care-night', title: '养老院夜班只有一人', body: '县里三家养老机构夜班长期单人值守，家属已两次投诉。补人要花钱，处罚可能让机构缩减床位；继续拖延，事故责任会直接落到局里。', weight: 2, options: [
      { label: '县级补贴补齐夜班并公开排班', strategy: 'robust', effects: { perf: 88, trust: 2, team: 1, rep: 4, risk: -2, project: { id: 'mca-care', quality: 8, support: 6, cost: 8, debt: 3 } } },
      { label: '限期整改并处罚机构', strategy: 'aggressive', effects: { perf: 82, trust: 3, team: -3, rep: 2, risk: 1, project: { id: 'mca-care', progress: 5, quality: 3, support: -4 } } },
      { label: '协调机构先内部调班', strategy: 'harmonious', effects: { perf: 68, trust: 0, team: 3, rep: 0, risk: 3, project: { id: 'mca-care', progress: 2, quality: -2 } } },
      { label: '等下月专项检查再处理', strategy: 'delay', effects: { perf: 42, trust: -3, team: 0, rep: -4, risk: 6, riskEntry: '养老机构夜班隐患拖延', project: { id: 'mca-care', quality: -6, risk: 8 } } }
    ] },
    { id: 'relief-list', title: '补贴名单与资格对不上', body: '残疾人补贴名单中仍有已注销资格人员，新申请家庭却在排队。停错、补漏和公开口径必须同时处理，否则财政、群众和审计三边都会追问。', weight: 2, options: [
      { label: '逐户复核，停错补漏同步公开', strategy: 'robust', effects: { perf: 90, trust: 3, team: -1, rep: 5, risk: -3, project: { id: 'mca-relief', quality: 9, legitimacy: 7, support: 5, cost: 5 } } },
      { label: '先批量停发再申诉恢复', strategy: 'aggressive', effects: { perf: 76, trust: 2, team: 1, rep: -6, risk: 4, project: { id: 'mca-relief', progress: 8, support: -9, risk: 5 } } },
      { label: '乡镇街道先自查自纠', strategy: 'harmonious', effects: { perf: 70, trust: 0, team: 4, rep: 1, risk: 1, project: { id: 'mca-relief', progress: 3, quality: 2 } } },
      { label: '维持名单等审计口径', strategy: 'delay', effects: { perf: 45, trust: -4, team: 0, rep: -3, risk: 7, riskEntry: '救助错发持续', project: { id: 'mca-relief', legitimacy: -7, risk: 8 } } }
    ] },
    { id: 'community-rule', title: '十七个社区议事规则各行其是', body: '十七个社区推进停车收费和公共收益议事，三个街道口径互相矛盾并引发集体投诉。普通个案本应由街道处理，如今需要县级统一规则。', weight: 2, options: [
      { label: '出台县级示范规则并培训街道', strategy: 'robust', effects: { perf: 86, trust: 2, team: 2, rep: 4, risk: -2, project: { id: 'mca-community', quality: 8, legitimacy: 9, support: 5, cost: 4 } } },
      { label: '统一核定各社区收费方案', strategy: 'aggressive', effects: { perf: 72, trust: 1, team: -2, rep: -5, risk: 5, project: { id: 'mca-community', progress: 7, legitimacy: -8, support: -7 } } },
      { label: '选三个社区试点', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 3, rep: 2, risk: 0, project: { id: 'mca-community', progress: 4, quality: 5, support: 3 } } },
      { label: '只发指导意见', strategy: 'delay', effects: { perf: 52, trust: -2, team: 1, rep: -2, risk: 4, project: { id: 'mca-community', progress: 1, legitimacy: -3 } } }
    ] },
    { id: 'funding', title: '财政压减民政专项资金', body: '县财政要求压减民政专项资金。救助、养老和社区项目都不能停摆，保哪一项、砍哪一项，会改变后续几年的项目走向。', weight: 3, options: [
      { label: '保救助和养老，砍低效购买服务', strategy: 'robust', effects: { perf: 84, trust: 4, team: -2, rep: 2, risk: -2, project: { id: 'mca-care', debt: -5, quality: 3 } } },
      { label: '举债保全部项目进度', strategy: 'aggressive', effects: { perf: 80, trust: 2, team: 2, rep: 3, risk: 8, riskEntry: '专项资金举债推进', project: { id: 'mca-care', progress: 9, debt: 18, risk: 7 } } },
      { label: '各项目等比例压减', strategy: 'harmonious', effects: { perf: 66, trust: 0, team: 3, rep: -1, risk: 2, project: { id: 'mca-relief', progress: -2, quality: -3 } } },
      { label: '先拖欠机构补贴', strategy: 'delay', effects: { perf: 40, trust: -5, team: -3, rep: -6, risk: 9, riskEntry: '机构补贴拖欠', project: { id: 'mca-care', support: -9, risk: 9 } } }
    ] }
    ,{ id: 'funeral-fee', title: '殡葬减免仍被打包收费', body: '殡葬服务机构把本应减免的项目重新打包收费，群众投诉集中。查处会影响机构经营，不查则惠民政策落空。', weight: 2, options: [
      { label: '逐项退费并公开价目', strategy: 'robust', effects: { perf: 87, trust: 2, team: 0, rep: 5, risk: -2, project: { id: 'mca-community', legitimacy: 5, support: 4, cost: 3 } } },
      { label: '停业整顿涉事机构', strategy: 'aggressive', effects: { perf: 78, trust: 3, team: -2, rep: 1, risk: 2, project: { id: 'mca-community', progress: 4, support: -3 } } },
      { label: '约谈机构限期自查', strategy: 'harmonious', effects: { perf: 69, trust: 0, team: 3, rep: 0, risk: 2, project: { id: 'mca-community', quality: 1 } } },
      { label: '等价格部门统一检查', strategy: 'delay', effects: { perf: 44, trust: -3, team: 0, rep: -5, risk: 6, riskEntry: '殡葬违规收费拖延', project: { id: 'mca-community', legitimacy: -5, risk: 6 } } }
    ] },
    { id: 'veteran-post', title: '一个安置岗位九人符合条件', body: '退役军人安置只有一个合适岗位，九人均符合条件。规则、年限和家庭困难如何排序，会决定后续信访和班子压力。', weight: 2, options: [
      { label: '公开评分并为其余人对接岗位', strategy: 'robust', effects: { perf: 86, trust: 2, team: -1, rep: 4, risk: -2, project: { id: 'mca-relief', legitimacy: 6, support: 4, cost: 3 } } },
      { label: '优先安置最困难一人', strategy: 'aggressive', effects: { perf: 74, trust: 1, team: -1, rep: -2, risk: 3, project: { id: 'mca-relief', progress: 3, legitimacy: -4 } } },
      { label: '协调多家单位共同分担', strategy: 'harmonious', effects: { perf: 79, trust: 1, team: 4, rep: 2, risk: 0, project: { id: 'mca-relief', quality: 3, support: 3 } } },
      { label: '暂缓安置等下一批岗位', strategy: 'delay', effects: { perf: 43, trust: -4, team: -1, rep: -5, risk: 6, riskEntry: '退役军人安置积压', project: { id: 'mca-relief', support: -6, risk: 6 } } }
    ] },
    { id: 'shelter-rain', title: '暴雨避险床位不足', body: '暴雨预警升级，现有避险点床位不足，学校和社区活动中心可以临时开放，但物资、值守和责任边界需要局里拍板。', weight: 3, options: [
      { label: '提前开放并配齐物资值守', strategy: 'robust', effects: { perf: 91, trust: 3, team: 1, rep: 6, risk: -3, project: { id: 'mca-community', quality: 6, support: 7, cost: 6 } } },
      { label: '强制征用场所先安置', strategy: 'aggressive', effects: { perf: 80, trust: 2, team: -3, rep: 2, risk: 4, project: { id: 'mca-community', progress: 6, legitimacy: -5 } } },
      { label: '街道社区分片互助', strategy: 'harmonious', effects: { perf: 76, trust: 1, team: 4, rep: 3, risk: 1, project: { id: 'mca-community', quality: 3, support: 4 } } },
      { label: '等雨势明确再启动', strategy: 'delay', effects: { perf: 38, trust: -5, team: -2, rep: -7, risk: 9, riskEntry: '避险准备拖延', project: { id: 'mca-community', support: -8, risk: 9 } } }
    ] },
    { id: 'adoption-backlog', title: '三十七户收养登记积压', body: '三十七户收养登记因材料口径不一致积压，个案已由基层初审，现需要县级统一标准并承担复核责任。', weight: 2, options: [
      { label: '统一口径并逐户复核', strategy: 'robust', effects: { perf: 85, trust: 2, team: 0, rep: 4, risk: -2, project: { id: 'mca-relief', quality: 5, legitimacy: 6 } } },
      { label: '先办材料齐全户', strategy: 'aggressive', effects: { perf: 75, trust: 2, team: 1, rep: -2, risk: 2, project: { id: 'mca-relief', progress: 5, support: -3 } } },
      { label: '联合司法和街道逐户补件', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 4, rep: 2, risk: 0, project: { id: 'mca-relief', quality: 3, support: 3 } } },
      { label: '继续等上级细则', strategy: 'delay', effects: { perf: 45, trust: -3, team: 0, rep: -4, risk: 5, riskEntry: '收养登记长期积压', project: { id: 'mca-relief', legitimacy: -4, risk: 5 } } }
    ] }

  ];
  MC.mcaMatters = MCA_MATTERS;

  /* ---- 第4步：座位约束与旧模板种子适配 ----
   * 旧模板只提供 seedId/line/topic/conflict/actorsHint/projectHint/scale。
   * tier/decide/mods/startProject/旧选项骨架一律不进入新核心；选项、动词、
   * 资源、期限、紧急度、影响和结算效果由 seatProfile 与冲突规模生成。
   * 县民政8个种子是新核心手工种子，其策略效果作为 curated hint 保留，
   * 但仍必须通过同一座位禁区与升级门槛校验。 */
  function seatProfile(spec) {
    spec.lines = spec.lines || (spec.line ? [spec.line] : []);
    spec.resources = spec.resources || [];
    spec.verbs = spec.verbs || [];
    spec.forbidden = spec.forbidden || [];
    spec.escalationThreshold = spec.escalationThreshold || { minScale: 1, requiresAny: [] };
    spec.attention = spec.attention || 3;
    if (!spec.inboxSize) {
      spec.inboxSize = spec.seat === 'staff' || spec.seat === 'inner-chief' ||
        /-inner$/.test(spec.seat || '') ? 4 :
        spec.seat === 'gov-chief' || spec.seat === 'party-chief' ? 8 : 6;
    }
    if (!spec.freshSeedCap) spec.freshSeedCap = spec.attention;
    return spec;
  }
  MC.SEAT_PROFILES = {
    'county-mca-chief': seatProfile({ id: 'county-mca-chief', title: '县民政局长', rank: '正科级',
      platform: 'department', system: 'gov', seat: 'department-chief', band: 'county', affairBand: 'county',
      line: 'mca', scope: 'department', jurisdiction: '全县民政条线',
      resources: ['民政专项资金', '救助与安置名额', '养老机构监管', '基层治理规则'],
      verbs: ['定名单', '调资金', '管机构', '定规则', '督办', '协调', '请示'],
      forbidden: ['管干部任免', '办纪律案件', '实施他线项目', '替社区街道处理日常个案', '直接核定社区收费', '决定社区书记人选'],
      escalationThreshold: { minScale: 3, requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'] },
      attention: 3, crossLineRole: '核受益人' }),
    'county-head': seatProfile({ id: 'county-head', title: '县长', rank: '正处级',
      platform: 'territorial', system: 'gov', seat: 'gov-chief', band: 'county', affairBand: 'county',
      line: 'gov', lines: ['*'], scope: 'government', jurisdiction: '全县政府工作',
      resources: ['县级财政统筹', '政府部门分工', '重大项目推进', '属地协调'],
      verbs: ['统筹资金', '分配任务', '决定实施', '协调部门', '督办', '请示'],
      forbidden: ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
      escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'major-project', 'fiscal-risk', 'collective-complaint'] },
      attention: 4, crossLineRole: '统筹实施' }),
    'county-party-secretary': seatProfile({ id: 'county-party-secretary', title: '县委书记', rank: '正处级',
      platform: 'territorial', system: 'party', seat: 'party-chief', band: 'county', affairBand: 'county',
      line: 'party-lead', lines: ['*'], scope: 'committee', jurisdiction: '全县方向与干部队伍',
      resources: ['委员会常会议事', '干部任免建议与决定程序', '班子分工', '政治动员'],
      verbs: ['定方向', '管干部', '主持议事', '压实责任', '督办', '协调'],
      forbidden: ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'],
      escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'cadre', 'major-risk', 'direction'] },
      attention: 4, crossLineRole: '定方向并压实责任' }),
    'city-bureau-chief': seatProfile({ id: 'city-bureau-chief', title: '市局长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'department-chief', band: 'city', affairBand: 'city',
      line: 'mca', scope: 'department', jurisdiction: '全市民政条线',
      resources: ['市级条线资金分配', '区县考核口径', '市级试点', '督查通报'],
      verbs: ['分资金', '定口径', '压区县', '督查', '协调', '请示'],
      forbidden: ['直接决定一户待遇', '调动全市财政', '管区县干部任免', '实施他线项目'],
      escalationThreshold: { minScale: 4, requiresAny: ['cross-county', 'city-rule', 'city-funding', 'major-institution-risk'] },
      attention: 3, crossLineRole: '核区县受益范围' }),
    'discipline-deputy': seatProfile({ id: 'discipline-deputy', title: '纪委副书记', rank: '正处级',
      platform: 'department', system: 'discipline', seat: 'discipline-deputy', band: 'city', affairBand: 'city',
      line: 'superv', scope: 'department', jurisdiction: '监督执纪与线索处置',
      resources: ['问题线索', '初核力量', '谈话函询', '纪律审查建议'],
      verbs: ['筛线索', '初核', '谈话函询', '提出处置建议', '督办整改'],
      forbidden: ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
      escalationThreshold: { minScale: 3, requiresAny: ['clue', 'discipline-risk', 'major-case'] },
      attention: 3, crossLineRole: '查责任线索' }),
    'provincial-division-chief': seatProfile({ id: 'provincial-division-chief', title: '省厅处长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'inner-chief', band: 'province', affairBand: 'province',
      line: 'mca', scope: 'inner', jurisdiction: '省厅分管业务处室',
      resources: ['政策草案', '资金分配建议', '试点方案', '督查清单'],
      verbs: ['拟政策口径', '提分配建议', '选试点建议', '督查', '请示', '协调'],
      forbidden: ['最终批准资金', '直接指挥县级个案', '决定市县干部', '替代厅长拍板'],
      escalationThreshold: { minScale: 3, requiresAny: ['province-rule', 'cross-city', 'policy'] },
      attention: 2, crossLineRole: '拟本线接口口径' }),
    'ministry-division-chief': seatProfile({ id: 'ministry-division-chief', title: '部委处长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'inner-chief', band: 'central', affairBand: 'central',
      line: 'mca', scope: 'inner', jurisdiction: '部委分管业务处室',
      resources: ['制度框架草案', '全国试点建议', '标准草案', '部省协调'],
      verbs: ['拟制度框架', '提试点建议', '拟标准', '协调部省', '请示'],
      forbidden: ['直接给县拨款', '指挥地方人事', '决定一户待遇', '替代部长拍板'],
      escalationThreshold: { minScale: 3, requiresAny: ['national-rule', 'cross-province', 'system-reform'] },
      attention: 2, crossLineRole: '拟全国接口标准' }),
    'street-director': seatProfile({ id: 'street-director', title: '街道主任', rank: '正科级',
      platform: 'street', system: 'gov', seat: 'territorial-chief', band: 'county', affairBand: 'town',
      line: 'gov', lines: ['*'], scope: 'territorial', jurisdiction: '街道辖区与社区',
      resources: ['社区网格', '属地协调', '救助初审', '物业与居民议事协调'],
      verbs: ['现场处置', '协调社区', '初审上报', '督办物业', '请示县级部门'],
      forbidden: ['定县级规则', '调县级专项资金', '决定救助待遇', '管干部任免'],
      escalationThreshold: { minScale: 1, requiresAny: [] },
      attention: 3, crossLineRole: '属地协调与初审' })
  };

  /* 座位对齐设定文档与岗位生成代码（docs/GLOBAL-SYSTEM-DESIGN.md、
   * L0-config/posts.js 建制表、deptprofiles 条线总册、office.describe）：
   * sys 五系统 + postSys 细分（disc/supervisory/court/procuratorate/police/
   * peoplecongress/party/gov）、orgClass 机关类、standing 入常、requires
   * 绑定兼任、boardSeat 组委会席位、条线 duties 共同决定座位约束，
   * 不只靠 8 个手写 profile。 */
  function lineProfile(line) {
    var DP = ST.cfg && ST.cfg.deptprofiles;
    return DP && DP.byId ? DP.byId(line) : null;
  }
  function enrichSeatProfile(profile, id) {
    if (!profile || !id) return profile;
    profile = clone(profile);
    var P = ST.cfg && ST.cfg.posts;
    var lp = lineProfile(profile.line || id.line);
    profile.sys = id.sys || profile.system;
    profile.system = profile.sys;
    profile.dept = id.dept || profile.dept || null;
    profile.title = id.title || profile.title;
    profile.standing = !!id.standing;
    profile.requires = id.requires ? clone(id.requires) : null;
    profile.committee = !!id.committee; profile.govHead = !!id.govHead;
    profile.authority = id.authority || null;
    profile.duty = id.duty || null;
    if (P) {
      try { profile.orgClass = P.orgClassOf({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, deptName: id.dept }); } catch (e) {}
      try { profile.sysClass = P.sysOf({ title: id.title, deptName: id.dept, sys: id.sys }); } catch (e) {}
      try { profile.boardSeat = P.boardSeat({ kind: id.kind, title: id.title, band: id.band, sys: id.sys, deptName: id.dept }); } catch (e) {}
      try { profile.topChief = P.isTopChief({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, dept: id.dept }); } catch (e) {}
      try { var g = P.gradeOf({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, deptName: id.dept });
        if (g) { profile.baseLv = g.baseLv; profile.careerLv = g.careerLv; } } catch (e) {}
    }
    if (lp) {
      profile.lineName = lp.name; profile.lineDuties = lp.duties;
      if (profile.jurisdiction && profile.jurisdiction.indexOf(id.line) >= 0)
        profile.jurisdiction = profile.jurisdiction.replace(id.line, lp.name);
      if (lp.duties && profile.resources.indexOf(lp.duties) < 0)
        profile.resources = profile.resources.concat([lp.duties]);
    }
    if (profile.standing) {
      profile.attention = Math.min(4, (profile.attention || 3) + 1);
      if (profile.resources.indexOf('常会议事席位') < 0) profile.resources.push('常会议事席位');
    }
    if (profile.requires && profile.requires.post)
      profile.resources.push('绑定兼任：' + profile.requires.post);
    return seatProfile(profile);
  }
  MC.enrichSeatProfile = enrichSeatProfile;
  function specialSeatProfile(id) {
    var bandName = { town: '乡镇', county: '县级', city: '市级', province: '省级', central: '中央' }[id.band] || id.band;
    var kind = id.kind || 'staff', title = id.title || '';
    function mk(seat, verbs, forbidden, resources, attention, crossRole, lines) {
      return enrichSeatProfile(seatProfile({
        id: id.band + '-' + (id.line || id.sys) + '-' + seat, title: title || seat,
        rank: kind === 'chief' || kind === 'chair' ? '正职' : kind === 'exec' ? '常务副职' :
          kind === 'deputy' ? '副职' : kind === 'inner' ? '内设负责人' : '科员级',
        platform: id.territorial ? (id.platformType || 'township') : 'department',
        system: id.sys || 'gov', seat: seat, band: id.band,
        affairBand: id.affairBand || id.band, line: id.line, lines: lines || [id.line],
        scope: id.scope || 'department',
        jurisdiction: bandName + (id.dept || '') + '职责范围',
        resources: resources, verbs: verbs, forbidden: forbidden,
        escalationThreshold: { minScale: kind === 'staff' || kind === 'clerk' ? 1 :
          kind === 'inner' || kind === 'deputy' || kind === 'exec' ? 2 : 3,
          requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding',
            'major-institution-risk', 'clue', 'discipline-risk', 'major-case', 'county-wide'] },
        attention: attention, crossLineRole: crossRole }), id);
    }
    if (id.sys === 'disc' || id.sys === 'supervisory' || id.line === 'superv') {
      if (kind === 'chief') return mk('discipline-chief',
        ['定处置方向', '主持议事', '批准初核', '督办整改', '协调委员会'],
        ['替代主管部门定业务政策', '调拨业务资金', '实施业务项目', '绕过集体议事单独定处分'],
        ['问题线索', '监督执纪力量', '谈话函询', '纪律审查建议'], 4, '查责任线索');
      if (kind === 'inner') return mk('discipline-inner',
        ['核查线索', '谈话函询', '提出处置建议', '督办整改', '请示'],
        ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
        ['监察室核查力量', '问题线索', '证据材料'], 2, '查责任线索');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '核对证据', '拟稿', '汇报', '留痕', '请示'],
        ['决定处分', '承诺处置结果', '对外拍板', '实施业务项目'],
        ['线索台账', '核查记录'], 2, '查责任线索');
      return mk('discipline-deputy',
        ['筛线索', '初核', '谈话函询', '提出处置建议', '督办整改'],
        ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
        ['问题线索', '初核力量', '谈话函询', '纪律审查建议'], 3, '查责任线索');
    }
    if (id.sys === 'court' || id.line === 'court') {
      if (kind === 'chief') return mk('court-chief',
        ['主持审判委员会', '司法行政管理', '督办审判质效', '协调委员会政府'],
        ['干预个案裁判', '替代合议庭决定', '调拨财政资金', '管干部任免'],
        ['审判委员会', '审判管理', '司法行政'], 3, '审合法性');
      if (kind === 'inner') return mk('court-inner',
        ['组织庭审', '把关裁判文书', '拟审理方案', '请示审判委员会'],
        ['替代合议庭决定', '干预其他法官个案', '对外承诺裁判结果'],
        ['合议庭', '审判团队'], 2, '审合法性');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['审理辅助', '记录', '核对证据', '汇报', '留痕'],
        ['独立裁判', '承诺裁判结果', '对外拍板'],
        ['案件材料', '庭审记录'], 2, '审合法性');
      return mk('court-deputy',
        ['分管审判业务', '督办审判质效', '协调', '请示院长'],
        ['干预个案裁判', '替代合议庭决定', '管干部任免'],
        ['分管审判庭', '审判管理'], 3, '审合法性');
    }
    if (id.sys === 'procuratorate' || id.line === 'proc') {
      if (kind === 'chief') return mk('procuratorate-chief',
        ['主持检察委员会', '决定检察事项', '法律监督', '协调委员会政府'],
        ['替代法院裁判', '调拨财政资金', '管干部任免', '干预侦查个案细节'],
        ['检察委员会', '法律监督', '公益诉讼'], 3, '审合法性');
      if (kind === 'inner') return mk('procuratorate-inner',
        ['组织办案', '把关检察文书', '拟处理意见', '请示检察委员会'],
        ['替代检察委员会决定', '承诺处理结果', '对外拍板'],
        ['办案组', '检察业务'], 2, '审合法性');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['办案辅助', '核对证据', '拟稿', '汇报', '留痕'],
        ['独立决定检察事项', '承诺处理结果', '对外拍板'],
        ['案件材料', '检察记录'], 2, '审合法性');
      return mk('procuratorate-deputy',
        ['分管检察业务', '督办办案质效', '协调', '请示检察长'],
        ['替代法院裁判', '管干部任免', '单独决定重大检察事项'],
        ['分管检察部门', '法律监督'], 3, '审合法性');
    }
    if (id.sys === 'peoplecongress' || id.line === 'npc') {
      if (kind === 'chief' || kind === 'chair') return mk('npc-chief',
        ['主持常务委员会', '监督政府工作', '任免程序', '协调委员会'],
        ['替代政府实施项目', '直接拨付财政资金', '干预个案裁判', '替代委员会定方向'],
        ['常务委员会会议', '执法检查', '代表议案建议'], 3, '监督与任免程序');
      if (kind === 'inner') return mk('npc-inner',
        ['组织调研', '拟监督方案', '把关文稿', '请示常委会'],
        ['替代常委会决定', '直接拨款', '实施政府项目'],
        ['专门委员会', '调研材料'], 2, '监督与任免程序');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '拟稿', '汇报', '留痕', '请示'],
        ['决定监督结论', '承诺任免结果', '对外拍板'],
        ['代表联络', '会议材料'], 2, '监督与任免程序');
      return mk('npc-deputy',
        ['分管监督工作', '组织执法检查', '协调', '请示主任'],
        ['替代政府实施项目', '直接拨款', '干预个案裁判'],
        ['分管专门委员会', '执法检查'], 3, '监督与任免程序');
    }
    if (id.sys === 'police' || id.line === 'pub') {
      if (kind === 'chief') return mk('police-chief',
        ['指挥警务', '治安处置', '督办案件', '协调政府'],
        ['替代法院裁判', '替代检察决定', '管干部任免', '绕过预算程序拨款'],
        ['警力调度', '治安管理', '刑事侦查'], 4, '治安与侦查处置');
      if (kind === 'inner') return mk('police-inner',
        ['组织侦查', '现场处置', '拟行动方案', '请示局领导'],
        ['替代法院裁判', '承诺案件结果', '对外拍板'],
        ['支队警力', '案件材料'], 2, '治安与侦查处置');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '现场处置', '记录', '汇报', '留痕'],
        ['决定案件定性', '承诺处理结果', '对外拍板'],
        ['警情记录', '执法记录'], 2, '治安与侦查处置');
      return mk('police-deputy',
        ['分管警务', '督办案件', '协调', '请示局长'],
        ['替代法院裁判', '管干部任免', '单独决定重大警务行动'],
        ['分管警种', '治安管理'], 3, '治安与侦查处置');
    }
    if (id.sys === 'party' && id.scope !== 'committee') {
      var partyVerbs = {
        org: ['管干部程序', '组织考核', '提出任免建议', '督办组织建设'],
        prop: ['定宣传口径', '组织宣传', '舆情研判', '督办意识形态'],
        united: ['协调统战对象', '凝聚共识', '提出政策建议', '督办落实'],
        polaff: ['协调政法单位', '督办平安建设', '提出政法建议', '协调委员会'],
        office: ['统筹文电', '督办落实', '协调会议', '服务委员会决策'],
        policy: ['拟政策建议', '调研论证', '提出改革方案', '请示委员会'],
        cyber: ['网信监管', '舆情处置', '协调平台', '督办整改']
      }[id.line] || ['协调', '督办', '提方案', '请示委员会'];
      var partyForbidden = ['替代政府实施项目', '直接拨付财政资金', '干预个案裁判', '替代纪委办案'];
      if (kind === 'chief' || kind === 'chair')
        return mk('party-dept-chief', partyVerbs, partyForbidden,
          ['委员会工作部门职能', '常会议事接口', '督查督办'], 3, '协调委员会工作');
      if (kind === 'inner')
        return mk('party-dept-inner', ['分活', '把关', '拟方案', '督办', '请示'],
          partyForbidden.concat(['替代部长拍板']), ['内设科室', '业务把关'], 2, '协调委员会工作');
      if (kind === 'staff' || kind === 'clerk')
        return mk('staff', ['查清', '拟稿', '汇报', '留痕', '请示'],
          partyForbidden.concat(['对外拍板', '承诺人事结果']), ['承办材料', '请示报告'], 2, '协调委员会工作');
      return mk('party-dept-deputy', ['协调分管领域', '督办', '提方案', '请示部长'],
        partyForbidden.concat(['替代部长全局拍板']), ['分管业务', '协调会议'], 3, '协调委员会工作');
    }
    if (id.scope === 'committee' && /常委/.test(title) && kind !== 'chief' && kind !== 'chair') {
      return mk('standing-member',
        ['参与常会议事', '分管督办', '协调班子', '压实责任'],
        ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪'],
        ['常会议事席位', '分管领域'], 4, '定方向并压实责任', ['*']);
    }
    if (id.scope === 'committee' && (kind === 'deputy' || kind === 'exec')) {
      return mk('party-deputy',
        ['群团协调', '组织建设', '审核分管议题', '督办落实'],
        ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'],
        ['群团协调', '组织建设', '常会议事席位'], 4, '定方向并压实责任', ['*']);
    }
    if (id.scope === 'government' && kind === 'exec') {
      return mk('gov-exec',
        ['统筹财政', '协调部门', '督办重大项目', '请示主要领导'],
        ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
        ['财政统筹', '政府常务会议', '部门分工'], 4, '统筹实施', ['*']);
    }
    return null;
  }
  MC.specialSeatProfile = specialSeatProfile;
  MC.seatProfileFor = function (input) {
    if (!input) return MC.SEAT_PROFILES['county-mca-chief'];
    if (typeof input === 'string') return MC.SEAT_PROFILES[input] || null;
    if (input.seat && input.verbs && input.forbidden) return seatProfile(clone(input));
    if (input.id && MC.SEAT_PROFILES[input.id]) return MC.SEAT_PROFILES[input.id];
    if (input.seatProfileId && MC.SEAT_PROFILES[input.seatProfileId]) return MC.SEAT_PROFILES[input.seatProfileId];
    var id = input.line && input.band && input.kind ? input : null;
    if (!id && input.post && ST.svc.office) id = ST.svc.office.describe(input);
    if (id) {
      var special = specialSeatProfile(id);
      if (special) return special;
      if (id.platformType === 'street' && id.kind === 'chief') return enrichSeatProfile(MC.SEAT_PROFILES['street-director'], id);
      if (id.line === 'mca' && id.band === 'county' && id.kind === 'chief' && id.scope === 'department')
        return enrichSeatProfile(MC.SEAT_PROFILES['county-mca-chief'], id);
      if (id.scope === 'government' && id.kind === 'chief' && id.band === 'county') return enrichSeatProfile(MC.SEAT_PROFILES['county-head'], id);
      if (id.scope === 'committee' && id.kind === 'chief' && id.band === 'county') return enrichSeatProfile(MC.SEAT_PROFILES['county-party-secretary'], id);
      if (id.line === 'superv' && (id.kind === 'deputy' || id.kind === 'exec')) return enrichSeatProfile(MC.SEAT_PROFILES['discipline-deputy'], id);
      if (id.band === 'city' && id.kind === 'chief' && id.scope === 'department') {
        var city = clone(MC.SEAT_PROFILES['city-bureau-chief']);
        city.line = id.line; city.lines = [id.line]; city.jurisdiction = '全市' + id.line + '条线';
        return enrichSeatProfile(seatProfile(city), id);
      }
      if (id.band === 'province' && id.scope === 'inner') {
        var prov = clone(MC.SEAT_PROFILES['provincial-division-chief']);
        prov.line = id.line; prov.lines = [id.line]; return enrichSeatProfile(seatProfile(prov), id);
      }
      if (id.band === 'central' && id.scope === 'inner') {
        var central = clone(MC.SEAT_PROFILES['ministry-division-chief']);
        central.line = id.line; central.lines = [id.line]; return enrichSeatProfile(seatProfile(central), id);
      }
      /* 第5步：通用座位——副职/内设/科员/属地/政府与委员会班子都生成座位约束，
       * 不再只有县民政局长有 profile。attention 决定月度议程容量。 */
      var bandName = { town: '乡镇', county: '县级', city: '市级', province: '省级', central: '中央' }[id.band] || id.band;
      var crossRole = id.line === 'fin' ? '审钱' : id.line === 'justice' ? '审合法性' :
        id.line === 'audit' ? '审程序与资金' : id.line === 'mca' ? '核受益人' :
        id.line === 'superv' ? '查责任线索' : '协调本线接口';
      if (id.territorial || id.platformType === 'street' || id.platformType === 'township') {
        var terrChief = id.kind === 'chief' || id.kind === 'chair';
        return enrichSeatProfile(seatProfile({ id: 'territorial-' + id.band + '-' + id.kind, title: id.title || '属地岗位',
          rank: terrChief ? '正科级' : '科员级', platform: id.platformType || 'township', system: id.sys || 'gov',
          seat: terrChief ? 'territorial-chief' : id.kind === 'staff' || id.kind === 'clerk' ? 'staff' : 'territorial-deputy',
          band: id.band, affairBand: 'town', line: 'gov', lines: ['*'], scope: id.scope || 'territorial',
          jurisdiction: '属地辖区与社区（' + bandName + '）',
          resources: ['社区网格', '属地协调', '救助初审', '居民议事协调'],
          verbs: terrChief ? ['现场处置', '协调社区', '初审上报', '督办物业', '请示县级部门'] :
            id.kind === 'staff' || id.kind === 'clerk' ? ['查清', '初审', '汇报', '留痕', '请示'] :
            ['分片协调', '督办社区', '初审上报', '请示'],
          forbidden: ['定县级规则', '调县级专项资金', '决定救助待遇', '管干部任免', '实施他线项目'],
          escalationThreshold: { minScale: 1, requiresAny: [] },
          attention: terrChief ? 3 : 2, crossLineRole: '属地协调与初审' }), id);
      }
      if (id.scope === 'committee' || id.scope === 'government') {
        var isParty = id.scope === 'committee';
        return enrichSeatProfile(seatProfile({ id: (isParty ? 'party' : 'gov') + '-' + id.band + '-' + id.kind,
          title: id.title || (isParty ? '委员会领导' : '政府领导'), rank: '领导班子',
          platform: 'territorial', system: id.sys || (isParty ? 'party' : 'gov'),
          seat: isParty ? (id.kind === 'chief' || id.kind === 'chair' ? 'party-chief' : 'party-deputy') :
            (id.kind === 'chief' ? 'gov-chief' : 'gov-deputy'),
          band: id.band, affairBand: id.affairBand || id.band, line: isParty ? 'party-lead' : 'gov',
          lines: ['*'], scope: id.scope, jurisdiction: bandName + (isParty ? '方向与干部队伍' : '政府工作'),
          resources: isParty ? ['委员会议事', '干部工作程序', '班子分工', '政治动员'] :
            ['财政统筹', '部门分工', '重大项目推进', '属地协调'],
          verbs: isParty ? ['定方向', '管干部', '主持议事', '压实责任', '督办', '协调'] :
            ['统筹资金', '分配任务', '决定实施', '协调部门', '督办', '请示'],
          forbidden: isParty ? ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'] :
            ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
          escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'major-project', 'fiscal-risk', 'collective-complaint', 'cadre', 'major-risk', 'direction'] },
          attention: id.kind === 'chief' || id.kind === 'chair' ? 4 : 3,
          crossLineRole: isParty ? '定方向并压实责任' : '统筹实施' }), id);
      }
      if (id.kind === 'staff' || id.kind === 'clerk' || id.scope === 'staff') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-staff', title: id.title || '科员',
          rank: '科员级', platform: 'department', system: id.sys || 'gov', seat: 'staff',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'staff',
          jurisdiction: bandName + id.line + '条线承办环节',
          resources: ['承办台账', '核查记录', '请示报告'],
          verbs: ['查清', '核对', '拟稿', '汇报', '留痕', '请示'],
          forbidden: ['决定待遇', '调动资金', '承诺名额', '对外拍板', '管干部任免', '实施他线项目'],
          escalationThreshold: { minScale: 1, requiresAny: [] }, attention: 2, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'inner' || id.scope === 'inner') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-inner', title: id.title || '内设负责人',
          rank: '内设负责人', platform: 'department', system: id.sys || 'gov', seat: 'inner-chief',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'inner',
          jurisdiction: bandName + id.line + '条线内设科室',
          resources: ['科室分工', '业务把关', '方案草案', '督查清单'],
          verbs: id.band === 'central' ? ['拟制度框架', '提试点建议', '拟标准', '协调部省', '请示'] :
            id.band === 'province' ? ['拟政策口径', '提分配建议', '选试点建议', '督查', '请示', '协调'] :
            ['分活', '把关', '拟方案', '督办', '请示', '协调'],
          forbidden: ['最终拍板', '跨部门调钱', '决定干部任免', '替代主官决定', '实施他线项目'],
          escalationThreshold: { minScale: id.band === 'county' || id.band === 'town' ? 2 : 3,
            requiresAny: ['province-rule', 'cross-city', 'policy', 'national-rule', 'cross-province', 'system-reform', 'county-rule'] },
          attention: 2, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'deputy' || id.kind === 'exec') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-deputy', title: id.title || '部门副职',
          rank: '副职', platform: 'department', system: id.sys || 'gov', seat: 'department-deputy',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'department',
          jurisdiction: bandName + id.line + '条线分管领域',
          resources: ['分管业务', '协调会议', '督办通报', '方案建议'],
          verbs: ['协调', '督办', '提方案', '分管处置', '请示', '汇报'],
          forbidden: ['替代主官全局拍板', '管干部任免', '办纪律案件', '实施他线项目', '绕过主官调钱'],
          escalationThreshold: { minScale: 2, requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'] },
          attention: 3, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'chief' && id.scope === 'department') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-chief', title: id.title || '部门主官',
          rank: id.band === 'county' ? '正科级' : '正处级', platform: 'department', system: id.sys || 'gov',
          seat: 'department-chief', band: id.band, affairBand: id.affairBand || id.band, line: id.line,
          scope: 'department', jurisdiction: id.band + '级' + id.line + '条线',
          resources: ['本线资金与名额', '本线机构监管', '本线规则执行'],
          verbs: ['定方案', '调资源', '督办', '协调', '请示'],
          forbidden: ['管干部任免', '办纪律案件', '实施他线项目', '替基层处理日常个案'],
          escalationThreshold: { minScale: id.band === 'county' ? 3 : 4,
            requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk', 'cross-county', 'city-rule', 'city-funding'] },
          attention: 3,
          crossLineRole: id.line === 'fin' ? '审钱' : id.line === 'justice' ? '审合法性' :
            id.line === 'audit' ? '审程序与资金' : id.line === 'mca' ? '核受益人' : '协调本线接口' }), id);
      }
    }
    if (input.line && input.band) {
      return MC.seatProfileFor({ line: input.line, band: input.band, kind: input.kind || 'chief',
        scope: input.scope || 'department', sys: input.system || input.sys || 'gov', title: input.title });
    }
    return null;
  };

  var MCA_SEED_META = {
    'care-night': { scale: 3, flags: ['major-institution-risk', 'collective-complaint'], projectId: 'mca-care' },
    'relief-list': { scale: 3, flags: ['county-rule', 'county-funding'], projectId: 'mca-relief' },
    'community-rule': { scale: 3, flags: ['cross-township', 'collective-complaint', 'county-rule'], projectId: 'mca-community' },
    'funding': { scale: 4, flags: ['county-funding'], projectId: 'mca-care' },
    'funeral-fee': { scale: 3, flags: ['collective-complaint', 'major-institution-risk'], projectId: 'mca-community' },
    'veteran-post': { scale: 3, flags: ['county-rule'], projectId: 'mca-relief' },
    'shelter-rain': { scale: 4, flags: ['cross-township', 'major-institution-risk'], projectId: 'mca-community' },
    'adoption-backlog': { scale: 3, flags: ['cross-township', 'county-rule'], projectId: 'mca-relief' }
  };
  /* 填充文本不进入新 Matter 正文：占位符、职责样板、材料份数/工作日/原件缺页/
   * 台账销号等伪具体填充句整句剔除，只留冲突本身。 */
  var FILLER_RE = /原件|缺页|个工作日|份材料|销号|台账|依据：|边界：|职责：|催办|不同意见交给/;
  function cleanSeedText(text) {
    var cleaned = String(text || '')
      .replace(/\{[^}]+\}/g, '有关方面')
      .replace(/本机关拟实施/g, '有关项目拟实施')
      .replace(/职责：[^。\n]*(。|\n|$)/g, '');
    cleaned = cleaned.split(/(?<=[。；\n])/).filter(function (sentence) {
      return sentence.trim() && !FILLER_RE.test(sentence);
    }).join('');
    return cleaned.replace(/\s+/g, ' ').trim();
  }
  MC.cleanSeedText = cleanSeedText;
  MC.extractSeed = function (input) {
    input = input || {};
    var meta = MCA_SEED_META[input.id] || {};
    var curated = !!MCA_SEED_META[input.id] || !!input.curated;
    var facts = input.facts || {};
    var scale = input.scale || meta.scale;
    if (!scale) {
      if (input.projectType || input.crossLine) scale = 3;
      else if ((input.size || 0) >= 2 || (input.priority || 0) >= 2) scale = 4;
      else if ((input.size || 0) >= 1.5 || (input.phase || 0) >= 6 || input.source === 'key') scale = 3;
      else if ((input.size || 0) >= 1 || (input.phase || 0) >= 5) scale = 2;
      else scale = 1;
    }
    var derivedFlags = clone(input.escalationFlags || meta.flags || []);
    if (!derivedFlags.length && scale >= 3) {
      derivedFlags = ['cross-township', 'collective-complaint', 'county-rule', 'county-funding',
        'major-institution-risk', 'cross-county', 'city-rule', 'city-funding', 'county-wide',
        'province-rule', 'cross-city', 'policy', 'national-rule', 'cross-province', 'system-reform'];
    }
    var topicText = cleanSeedText(input.topic || input.title || '未命名主题');
    var conflictText = cleanSeedText(input.conflict || facts.issue || input.body || input.title || '');
    var archetype = topicText.indexOf('：') >= 0 ? topicText.split('：').slice(1).join('：') :
      /已经办完|能算办完|算完成/.test(conflictText) ? '完成认定' :
      /谈不拢|分歧|争议/.test(conflictText) ? '双方分歧' :
      /对不上|不一致|口径/.test(conflictText) ? '说法对不上' :
      /先做|优先|排序/.test(conflictText) ? '先后排序' :
      /还没解决|积压|逾期/.test(conflictText) ? '久拖未决' :
      /查出|发现.*问题|隐患/.test(conflictText) ? '查出问题' : topicText.slice(0, 12);
    return {
      seedId: input.seedId || input.id || 'seed',
      line: input.ownerLine || input.line || (curated ? 'mca' : 'unknown'),
      topic: topicText,
      conflict: conflictText,
      archetype: archetype,
      actorsHint: clone(input.actorsHint || (input.slots ? Object.keys(input.slots) : [])),
      projectHint: input.projectHint || input.projectType || meta.projectId || null,
      projectId: input.projectId || meta.projectId || null,
      crossLine: !!input.crossLine,
      genre: input.genre || null, affair: input.affair || null, cluster: input.cluster || null,
      bandGate: clone(input.bandGate || []), sourceKind: input.source || null,
      scale: scale,
      escalationFlags: derivedFlags,
      weight: input.weight || (scale >= 4 ? 3 : scale >= 3 ? 2 : 1),
      curated: curated,
      curatedOptions: curated ? clone(input.curatedOptions || input.options || []) : [],
      proposedOptions: clone(input.proposedOptions || []),
      ignoredLegacy: {
        optionCount: (input.opts || []).length,
        tiers: (input.opts || []).map(function (o) { return o.tier || null; }).filter(Boolean),
        decides: (input.opts || []).map(function (o) { return o.decide || null; }).filter(Boolean),
        hasStartProject: (input.opts || []).some(function (o) { return !!o.startProject; })
      }
    };
  };
  function forbiddenHit(profile, label) {
    var text = String(label || '');
    return profile.forbidden.filter(function (rule) {
      var key = rule.replace(/^(直接|替代|替|绕过)/, '');
      return text.indexOf(rule) >= 0 || (key.length >= 4 && text.indexOf(key) >= 0) ||
        (/核定.*收费/.test(text) && /核定社区收费/.test(rule)) ||
        (/任免|调整.*干部|决定.*人选/.test(text) && /干部任免|决定社区书记人选/.test(rule)) ||
        (/实施.*项目|拟实施/.test(text) && /实施他线项目|替代政府实施项目/.test(rule)) ||
        (/拨付|拨款/.test(text) && /拨付财政资金|最终批准资金|直接给县拨款/.test(rule));
    })[0] || null;
  }
  function fallbackVerb(profile) {
    var preferred = ['请示', '协调', '督办', '提出处置建议', '提分配建议', '初审上报', '压实责任'];
    for (var i = 0; i < preferred.length; i++) {
      if (profile.verbs.some(function (v) { return v.indexOf(preferred[i]) >= 0; })) return preferred[i];
    }
    return profile.verbs[profile.verbs.length - 1] || '协调';
  }
  function generatedEffects(strategy, scale, crossLineRole) {
    var base = {
      robust: { perf: 84 + scale, trust: 2, team: 0, rep: 3, risk: -2 },
      aggressive: { perf: 76 + scale, trust: 2, team: -2, rep: -1, risk: 4 },
      harmonious: { perf: 72 + scale, trust: 0, team: 3, rep: 1, risk: 1 },
      delay: { perf: 42, trust: -3, team: -1, rep: -4, risk: 6 }
    }[strategy];
    if (crossLineRole) {
      if (strategy === 'robust') { base.perf += 2; base.risk -= 1; }
      if (strategy === 'aggressive') { base.team -= 1; base.risk += 2; }
    }
    return base;
  }
  function generatedOptions(profile, seed, crossLineRole) {
    var labels;
    if (crossLineRole) {
      labels = {
        robust: '按本座位职责' + crossLineRole + '，形成书面意见后交主责部门',
        aggressive: '从严' + crossLineRole + '，不合规部分退回主责部门整改',
        harmonious: '与主责部门联合核对，先' + crossLineRole + '已明确部分',
        delay: '暂缓出具' + crossLineRole + '意见，等待主责部门补齐材料'
      };
    } else if (/^discipline-/.test(profile.seat)) {
      labels = profile.seat === 'discipline-chief' ?
        { robust: '批准初核并督办整改', aggressive: '扩大核查并谈话函询', harmonious: '督促责任单位自查整改', delay: '暂存线索继续观察' } :
        { robust: '初核线索并提出处置建议', aggressive: '扩大核查范围并谈话函询', harmonious: '督促责任单位自查整改', delay: '暂存线索继续观察' };
    } else if (/^court-/.test(profile.seat)) {
      labels = { robust: '依法组织审理并把关裁判质效', aggressive: '限期清理积案并督办质效', harmonious: '协调诉源治理与信访衔接', delay: '暂缓排期等待证据补齐' };
    } else if (/^procuratorate-/.test(profile.seat)) {
      labels = { robust: '依法审查并提出检察意见', aggressive: '扩大法律监督范围并限期整改', harmonious: '与侦查机关沟通补证后处理', delay: '暂缓决定等待证据补齐' };
    } else if (/^npc-/.test(profile.seat)) {
      labels = { robust: '组织监督调研并形成审议意见', aggressive: '开展执法检查并限期整改', harmonious: '协调政府部门先行整改', delay: '暂缓审议继续调研' };
    } else if (/^police-/.test(profile.seat)) {
      labels = { robust: '依法处置并督办案件进展', aggressive: '集中警力限期攻坚', harmonious: '协调属地与部门共同处置', delay: '继续侦查等待时机成熟' };
    } else if (/^party-dept-/.test(profile.seat)) {
      labels = { robust: '按委员会工作职责协调落实并督办', aggressive: '专题督办并明确完成时限', harmonious: '协调相关单位共同推进', delay: '暂缓推进请示委员会' };
    } else if (profile.seat === 'standing-member' || profile.seat === 'party-deputy') {
      labels = { robust: '参与常会议事并压实分管责任', aggressive: '专题议事明确时限与责任', harmonious: '协调班子成员分步推进', delay: '暂缓决策继续调研' };
    } else if (profile.seat === 'gov-exec') {
      labels = { robust: '统筹财政和部门限期落实', aggressive: '先行启动重点部分并每日督办', harmonious: '分部门分阶段推进', delay: '暂缓启动并重新论证' };
    } else if (profile.seat === 'party-chief') {
      labels = { robust: '定方向并交政府和部门限期落实', aggressive: '专题议事压实责任并明确时限',
        harmonious: '协调班子分工分步推进', delay: '暂缓决策，继续调研论证' };
    } else if (profile.seat === 'gov-chief') {
      labels = { robust: '统筹资金和部门限期落实', aggressive: '先行启动重点部分并每日督办',
        harmonious: '分部门分阶段推进', delay: '暂缓启动并重新论证' };
    } else if (profile.seat === 'discipline-deputy') {
      labels = { robust: '初核线索并提出处置建议', aggressive: '扩大核查范围并谈话函询',
        harmonious: '督促责任单位自查整改', delay: '暂存线索继续观察' };
    } else if (profile.seat === 'inner-chief' && (profile.band === 'county' || profile.band === 'town' || profile.band === 'city')) {
      labels = { robust: '分活把关并拟处置方案报机关领导审定', aggressive: '先行处置本科室环节并限期补齐',
        harmonious: '协调相关科室共同办理', delay: '暂缓拟稿等待领导明确口径' };
    } else if (profile.seat === 'inner-chief' && profile.band === 'central') {
      labels = { robust: '拟全国制度框架和标准草案并报部领导审定', aggressive: '提出全国从严标准供部领导决策',
        harmonious: '选择省份试点后完善全国规则', delay: '暂缓拟稿等待地方数据补齐' };
    } else if (profile.seat === 'inner-chief') {
      labels = { robust: '拟省级口径和分配建议并报厅领导审定', aggressive: '提出省级从严口径供厅领导决策',
        harmonious: '征求市县意见后分步试点', delay: '暂缓拟稿等待市县数据补齐' };
    } else if (profile.seat === 'staff') {
      labels = { robust: '查清事实并形成书面汇报报主管审定', aggressive: '先行核对重点部分并同步请示',
        harmonious: '协调基层补齐情况后汇报', delay: '登记在办并等待主管明确口径' };
    } else if (profile.seat === 'department-deputy') {
      labels = { robust: '协调分管领域并提出处置方案报主官', aggressive: '限期督办分管单位整改',
        harmonious: '召集相关单位共同分担推进', delay: '暂缓处置并向主官汇报风险' };
    } else if (profile.seat === 'territorial-deputy') {
      labels = { robust: '分片协调社区现场处置并上报', aggressive: '限期督办物业和社区整改',
        harmonious: '协调居民与部门共同解决', delay: '继续观察并请示属地主官' };
    } else if (profile.seat === 'party-deputy' || profile.seat === 'gov-deputy') {
      labels = { robust: '按分工协调落实并向主要领导汇报', aggressive: '专题督办并明确完成时限',
        harmonious: '协调班子成员分步推进', delay: '暂缓决策继续调研' };
    } else if (profile.seat === 'territorial-chief') {
      labels = { robust: '组织社区和街道现场处置', aggressive: '限期整改并每日督办',
        harmonious: '协调居民、物业和部门共同解决', delay: '继续观察并请示县级部门' };
    } else if (profile.band === 'city' || profile.band === 'province' || profile.band === 'central') {
      labels = { robust: '定口径分资源并督查下级落实', aggressive: '通报排名并限期整改',
        harmonious: '选点试点后逐步推广', delay: '暂缓下发口径等待基层反馈' };
    } else {
      labels = { robust: '全面核清后按权限定方案并公开结果', aggressive: '先行处置重点部分并限期整改',
        harmonious: '协调基层与相关部门共同分担', delay: '暂缓处置等待条件成熟' };
    }
    return ['robust', 'aggressive', 'harmonious', 'delay'].map(function (strategy) {
      return { label: labels[strategy], strategy: strategy, verb: profile.verbs[0],
        effects: generatedEffects(strategy, seed.scale, crossLineRole) };
    });
  }
  function adaptOptions(profile, seed, crossLineRole, audit) {
    var source = seed.curated && seed.curatedOptions.length ? seed.curatedOptions :
      seed.proposedOptions.length ? seed.proposedOptions : null;
    if (!source) return generatedOptions(profile, seed, crossLineRole);
    return source.map(function (option) {
      var label = option.label || option.text || '';
      var hit = forbiddenHit(profile, label);
      var effects = clone(option.effects || generatedEffects(option.strategy || 'robust', seed.scale, crossLineRole));
      delete effects.achievement; delete effects.achievementKind;
      if (hit) {
        var rewritten = fallbackVerb(profile) + '有权主体处理，并督办本座位职责范围内的接口事项';
        audit.rewrites.push({ from: label, to: rewritten, forbidden: hit });
        label = rewritten;
      }
      return { label: label, strategy: option.strategy || 'robust', verb: hit ? fallbackVerb(profile) : profile.verbs[0],
        effects: effects, rewritten: !!hit };
    });
  }
  MC.adaptSeed = function (core, input, seatInput, opts) {
    opts = opts || {};
    var profile = MC.seatProfileFor(seatInput);
    if (!profile) return { ok: false, disposition: 'rejected', error: 'seat-profile-not-found' };
    var seed = MC.extractSeed(input);
    var audit = { rewrites: [], filtered: [], ignoredLegacy: seed.ignoredLegacy, crossLineRole: null,
      legacyForbiddenOptions: (input && input.opts || []).filter(function (o) {
        return !!forbiddenHit(profile, o.text || o.label || '');
      }).length };
    var ownLine = profile.lines.indexOf('*') >= 0 || profile.lines.indexOf(seed.line) >= 0;
    var isProjectSeed = !!(seed.projectHint || seed.crossLine);
    var disciplineClue = profile.line === 'superv' && seed.escalationFlags.some(function (f) {
      return ['clue', 'discipline-risk', 'major-case'].indexOf(f) >= 0;
    });
    if (!ownLine && !isProjectSeed && !disciplineClue) {
      audit.filtered.push({ reason: 'outside-jurisdiction', seedLine: seed.line, seatLine: profile.line });
      return { ok: true, disposition: 'rejected', seed: seed, seatProfile: profile, audit: audit, matter: null };
    }
    var crossLineRole = !ownLine && (isProjectSeed || disciplineClue) ? profile.crossLineRole : null;
    audit.crossLineRole = crossLineRole;
    var threshold = profile.escalationThreshold;
    var meetsThreshold = seed.scale >= threshold.minScale ||
      seed.escalationFlags.some(function (f) { return threshold.requiresAny.indexOf(f) >= 0; });
    var disposition = meetsThreshold ? 'agenda' : 'routine-downward';
    var options = adaptOptions(profile, seed, crossLineRole, audit);
    var title = crossLineRole ? seed.topic + '（本座位只办：' + crossLineRole + '）' : seed.topic;
    var body = crossLineRole ?
      '他线事项进入本座位收件箱，只处理本座位这一环：' + crossLineRole + '。主责部门负责实施，本座位不替代实施。冲突：' + seed.conflict :
      seed.conflict;
    var actors = [
      { role: 'responsible-seat', name: profile.title },
      { role: 'affected-group', name: seed.actorsHint.length ? seed.actorsHint.join('、') : '服务对象与基层执行单位' },
      { role: crossLineRole ? 'lead-department' : 'counterparty', name: crossLineRole ? '项目主责部门' : '相关部门与基层单位' }
    ];
    if (seed.projectId) actors.push({ role: 'project', name: seed.projectId });
    var spec = {
      seedId: seed.seedId, title: title, body: body,
      source: opts.source || (seed.curated ? 'curated-seed-adapter' : 'legacy-seed-adapter'),
      kind: disposition === 'agenda' ? 'matter' : 'routine',
      seat: { profileId: profile.id, platform: profile.platform, system: profile.system, seat: profile.seat,
        band: profile.band, affairBand: profile.affairBand, line: profile.line, scope: profile.scope,
        jurisdiction: profile.jurisdiction, verbs: clone(profile.verbs), forbidden: clone(profile.forbidden) },
      seatProfileId: profile.id, seedLine: seed.line, topic: seed.topic, conflict: seed.conflict,
      disposition: disposition,
      conflictKey: seed.line + '|' + (seed.archetype || seed.topic.slice(0, 12)),
      skeletonKey: profile.seat + '|' + (seed.genre || 'matter') + '|' + (seed.archetype || 'general'),
      adapter: { crossLineRole: crossLineRole, rewrites: audit.rewrites, filtered: audit.filtered,
        ignoredLegacy: audit.ignoredLegacy, scale: seed.scale, escalationFlags: seed.escalationFlags,
        threshold: clone(threshold), generatedOptions: !seed.curated },
      actors: actors,
      resources: { attention: disposition === 'agenda' ? (seed.weight >= 3 || seed.scale >= 4 ? 2 : 1) : 0, weight: seed.weight,
        seatResources: clone(profile.resources) },
      deadlineMonth: Math.max(1, core.month || 1) + (seed.scale >= 4 ? 1 : 2),
      urgency: disposition === 'agenda' ? clamp(48 + seed.scale * 9, 0, 100) : 20,
      impact: clamp(35 + seed.scale * 13, 0, 100),
      weight: seed.weight, options: options,
      attentionCost: disposition === 'agenda' ? (seed.weight >= 3 || seed.scale >= 4 ? 2 : 1) : 0,
      inboxSourceKind: 'fresh-seed',
      routine: disposition === 'agenda' ? null : { anomaly: false, downward: true,
        reason: '低于' + profile.title + '升级门槛，转日常监测或下级处理' }
    };
    var matter = null;
    if (!opts.dryRun) {
      matter = MC.createMatter(core, spec);
      if (disposition !== 'agenda') MC.settleRoutine(core, matter);
    }
    return { ok: true, disposition: disposition, seed: seed, seatProfile: profile,
      audit: audit, matter: matter, spec: spec };
  };
  MC.auditSeedAdapter = function (templates, seatInput) {
    var core = { month: 1, matters: [], matterSeq: 0, consequences: [], routineLog: [],
      ledgers: MC.newLedgers(), perfYear: { weighted: 0, weight: 0, items: [] },
      ledgerEntries: [], achievementLedger: [], riskLedger: [], projects: [] };
    var stats = { total: 0, agenda: 0, routineDownward: 0, rejected: 0, crossLineRole: 0,
      ignoredTierOptions: 0, ignoredStartProject: 0, rewrites: 0, filtered: 0,
      legacyForbiddenOptions: 0 };
    (templates || []).forEach(function (template) {
      var result = MC.adaptSeed(core, template, seatInput, { dryRun: true });
      stats.total += 1;
      if (result.disposition === 'agenda') stats.agenda += 1;
      else if (result.disposition === 'routine-downward') stats.routineDownward += 1;
      else stats.rejected += 1;
      if (result.audit && result.audit.crossLineRole) stats.crossLineRole += 1;
      if (result.audit && result.audit.ignoredLegacy) {
        stats.ignoredTierOptions += result.audit.ignoredLegacy.tiers.length;
        if (result.audit.ignoredLegacy.hasStartProject) stats.ignoredStartProject += 1;
      }
      stats.rewrites += result.audit ? result.audit.rewrites.length : 0;
      stats.filtered += result.audit ? result.audit.filtered.length : 0;
      stats.legacyForbiddenOptions += result.audit ? result.audit.legacyForbiddenOptions || 0 : 0;
    });
    return stats;
  };
  MC.seedToMatter = function (core, seed, source) {
    var result = MC.adaptSeed(core, seed, 'county-mca-chief', { source: source || 'mca-seed' });
    return result.matter;
  };
  function openMatters(core) {
    return core.matters.filter(function (m) {
      if (m.source === 'routine-briefing' || m.kind === 'project') return false;
      if (m.kind === 'routine' && !(m.routine && m.routine.anomaly)) return false;
      return ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0;
    });
  }
  /* ---- 第5步：新 Matter 议程成为月度供给主路径 ----
   * 种子来自旧模板池，但只经 adaptSeed 进入：本线优先，跨线项目只生成本座位
   * 角色事项；抽取带重复账本冷却（seed 24月 / conflict 6月 / skeleton 2月，
   * 冷却内严格跳过，放宽轮次才允许 skeleton 与 conflict 复演，seed 永不短期复演）。 */
  MC.COOLDOWN = { seed: 24, conflict: 6, skeleton: 2 };
  function recordRepetition(core, matter) {
    core.repetition = core.repetition || { seed: {}, conflict: {}, skeleton: {} };
    var month = Math.max(1, core.month || 1);
    if (matter.seedId) core.repetition.seed[matter.seedId] = month;
    if (matter.conflictKey) core.repetition.conflict[matter.conflictKey] = month;
    if (matter.skeletonKey) core.repetition.skeleton[matter.skeletonKey] = month;
  }
  MC.recordRepetition = recordRepetition;
  function cooldownHit(core, spec) {
    var month = Math.max(1, core.month || 1), rep = core.repetition || {};
    function recent(table, key, span) {
      var last = key && table && table[key];
      return last != null && month - last < span;
    }
    return {
      seed: recent(rep.seed, spec.seedId, MC.COOLDOWN.seed),
      conflict: recent(rep.conflict, spec.conflictKey, MC.COOLDOWN.conflict),
      skeleton: recent(rep.skeleton, spec.skeletonKey, MC.COOLDOWN.skeleton)
    };
  }
  MC.cooldownHit = cooldownHit;
  MC.ensureSeedSupply = function (core, profile, state) {
    var month = Math.max(1, core.month || 1);
    profile = profile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
    var supplyKey = month + '|' + profile.id;
    if (core.supplyKey === supplyKey) return [];
    core.supplyKey = supplyKey; core.supplyMonth = month; core.supplyProfileId = profile.id;
    var created = [], openSeedIds = {};
    core.matters.filter(function (m) { return ['closed','failed'].indexOf(m.status) < 0 && m.source !== 'routine-briefing'; })
      .forEach(function (m) { openSeedIds[m.seedId] = true; });
    var openCount = openMatters(core).length;
    var inboxSize = profile.inboxSize || 6;
    var target = inboxSize;
    /* 收件箱扩容不翻倍烧新鲜 seed：每月新鲜增量上限约等于注意力，
     * 其余靠在办、后果到期、项目节点、日常异常与交办回报复用填充。
     * 首月无存量时允许一次填满，之后严格控制增量并写入 supplyLog。 */
    function accept(matter) {
      if (!matter) return false;
      created.push(matter); openSeedIds[matter.seedId] = true;
      recordRepetition(core, matter);
      return true;
    }
    /* 县民政主官保留手工种子优先（curated），仍走同一 adapter 与冷却账本。 */
    var freshCap = profile.freshSeedCap || profile.attention || 3;
    var freshBudget = Math.max(0, Math.min(target - openCount,
      openCount === 0 && core.matters.filter(function (m) { return m.kind === 'matter'; }).length === 0
        ? target : freshCap));
    if (profile.id === 'county-mca-chief') {
      for (var i = 0; i < MCA_MATTERS.length && created.length < Math.min(3, freshBudget); i++) {
        var curated = MCA_MATTERS[(month + i) % MCA_MATTERS.length];
        if (openSeedIds[curated.id]) continue;
        var dry = MC.adaptSeed(core, curated, profile, { dryRun: true });
        if (dry.disposition !== 'agenda' || cooldownHit(core, dry.spec).seed) continue;
        var curatedMade = MC.adaptSeed(core, curated, profile, { source: 'mca-seed' });
        if (accept(curatedMade.matter)) {
          core.supplyLog.push({ month: month, profileId: profile.id, seedId: curated.id,
            seedLine: curatedMade.seed.line, crossLineRole: curatedMade.audit.crossLineRole,
            conflictKey: curatedMade.matter.conflictKey, skeletonKey: curatedMade.matter.skeletonKey,
            fresh: true });
        }
      }
    }
    if (openCount >= target || freshBudget <= created.length) return created;
    var templates = (ST.content && ST.content.templates) || [];
    var seedBase = (state && state.seed) || core.seed || 20261218;
    var band = profile.affairBand || profile.band;
    var ownLine = function (t) {
      return profile.lines.indexOf('*') >= 0 || profile.lines.indexOf(t.ownerLine || t.line) >= 0;
    };
    var pool = templates.filter(function (t) {
      if (openSeedIds[t.id]) return false;
      if (t.bandGate && t.bandGate.length && t.bandGate.indexOf(band) < 0 &&
          t.bandGate.indexOf(profile.band) < 0) return false;
      return ownLine(t) || t.projectType || t.crossLine;
    }).sort(function (a, b) {
      return hash(seedBase + '|' + month + '|' + profile.id + '|' + a.id) -
             hash(seedBase + '|' + month + '|' + profile.id + '|' + b.id);
    });
    /* 本线严格冷却优先；不足时先补至多1件跨线本座位角色事项，再放宽本线
     * conflict/skeleton 冷却，避免同月同原型连排。seed 冷却永不放宽。 */
    var rounds = [
      { cross: false, relax: false }, { cross: true, relax: false },
      { cross: false, relax: true }, { cross: true, relax: true }
    ];
    var createdCross = 0;
    for (var r = 0; r < rounds.length && openCount + created.length < target && created.length < freshBudget; r++) {
      for (var j = 0; j < pool.length && openCount + created.length < target && created.length < freshBudget; j++) {
        var tpl = pool[j];
        var isCross = !ownLine(tpl);
        if (isCross !== rounds[r].cross) continue;
        if (isCross && createdCross >= 1) continue;
        if (openSeedIds[tpl.id]) continue;
        var result = MC.adaptSeed(core, tpl, profile, { dryRun: true });
        if (result.disposition !== 'agenda') continue;
        var hit = cooldownHit(core, result.spec);
        if (hit.seed) continue;
        if (!rounds[r].relax && (hit.conflict || hit.skeleton)) continue;
        var made = MC.adaptSeed(core, tpl, profile, { source: 'legacy-seed-supply' });
        if (accept(made.matter)) {
          if (isCross) createdCross += 1;
          core.supplyLog.push({ month: month, profileId: profile.id, seedId: tpl.id,
            seedLine: made.seed.line, crossLineRole: made.audit.crossLineRole,
            conflictKey: made.matter.conflictKey, skeletonKey: made.matter.skeletonKey,
            fresh: true });
        }
      }
    }
    return created;
  };
  MC.buildAgenda = function (core, profileOrState) {
    var profile = null;
    if (profileOrState && profileOrState.post) profile = MC.seatProfileFor(profileOrState);
    else if (profileOrState) profile = MC.seatProfileFor(profileOrState);
    if (profile) { core.seatProfileId = profile.id; }
    else profile = MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
    if (!core.month) core.month = 1;
    if (core.agenda && core.agenda.month === core.month &&
        (!core.agenda.profileId || core.agenda.profileId === profile.id)) {
      return core.agenda.matterIds.map(function (id) { return MC.findMatter(core, id); }).filter(Boolean);
    }
    if (core.agenda && core.agenda.month === core.month) core.supplyKey = null;
    MC.ensureProjectMatters(core);
    MC.ensureSeedSupply(core, profile, profileOrState && profileOrState.post ? profileOrState : null);
    var month = core.month;
    var routineSeed = 'routine-' + month;
    if (!core.matters.some(function (m) { return m.seedId === routineSeed; })) {
      var routine = MC.createRoutine(core, { seedId: routineSeed, title: profile.title + '日常运行监测',
        body: '本座位职责范围日常运行指标自动监测，正常自动结算，异常才升级议程。',
        metric: Math.round(core.ledgers.risk), threshold: 70 });
      MC.settleRoutine(core, routine);
    }
    /* 任职变动后旧座位未结事项移交继任者，不串到新座位议程。 */
    openMatters(core).forEach(function (m) {
      if (m.kind === 'matter' && m.seatProfileId && m.seatProfileId !== profile.id &&
          m.createdMonth < month) {
        MC.transition(core, m, 'closed', '任职变动，事项移交继任者');
      }
    });
    var candidates = openMatters(core).slice().sort(function (a, b) {
      function score(m) {
        return (m.interrupt ? 1000 : 0) + (m.status === 'awaiting_authorization' ? 500 : 0) + m.urgency + m.impact / 5 + m.deferrals * 6 +
          Math.max(0, month - m.deadlineMonth) * 22 + (m.status === 'escalated' ? 18 : 0);
      }
      return score(b) - score(a) || a.createdMonth - b.createdMonth || a.id.localeCompare(b.id);
    });
    /* 第7步：buildAgenda 返回收件箱而非亲自办理清单。收件箱按优先级
     * 装满 inboxSize；注意力预算只在 resolveInstance 亲自决策时扣减。 */
    var budget = profile.attention || core.attention || 3;
    core.attention = budget;
    var inboxSize = profile.inboxSize || 6;
    var selected = candidates.slice(0, inboxSize);
    var composition = { freshSeed: 0, carryover: 0, projectNode: 0, routineAnomaly: 0,
      dispositionReturn: 0, consequence: 0, authorization: 0, emergency: 0, other: 0 };
    selected.forEach(function (m) {
      if (!m.inboxSourceKind) {
        m.inboxSourceKind = m.interrupt ? 'emergency' :
          m.status === 'awaiting_authorization' ? 'authorization' :
          m.source === 'project-node' ? 'project-node' :
          m.source === 'routine' ? 'routine-anomaly' :
          m.createdMonth === month ? 'fresh-seed' : 'carryover';
      }
      if (m.inboxMonth !== month) {
        if (m.createdMonth < month && m.inboxSourceKind === 'fresh-seed') m.inboxSourceKind = 'carryover';
        if (m.inboxSourceKind === 'disposition-return' &&
            !(m.handling && m.handling.returnMonth === month)) m.inboxSourceKind = 'carryover';
        m.inboxMonth = month;
      }
      var key = m.inboxSourceKind === 'fresh-seed' ? 'freshSeed' :
        m.inboxSourceKind === 'project-node' ? 'projectNode' :
        m.inboxSourceKind === 'routine-anomaly' ? 'routineAnomaly' :
        m.inboxSourceKind === 'disposition-return' ? 'dispositionReturn' :
        composition.hasOwnProperty(m.inboxSourceKind) ? m.inboxSourceKind : 'other';
      composition[key] += 1;
    });
    var freshThisMonth = (core.supplyLog || []).filter(function (x) {
      return x.month === month && x.profileId === profile.id;
    }).length;
    var deferredMatters = [];
    candidates.forEach(function (m) {
      if (selected.indexOf(m) >= 0) {
        if (['inbox','escalated'].indexOf(m.status) >= 0) MC.transition(core, m, 'active', '进入本月议程');
      } else {
        m.deferrals += 1;
        m.urgency = clamp(m.urgency + 6, 0, 100);
        deferredMatters.push(m);
        m.history.push({ month: month, from: m.status, to: m.status, reason: '收件箱已满，本月未入箱延期' });
        if (m.deadlineMonth < month && m.status !== 'escalated') {
          MC.transition(core, m, 'escalated', '超过期限仍未进入收件箱');
        }
      }
    });
    if (deferredMatters.length) {
      MC.applyLedger(core, { matterIds: deferredMatters.map(function (m) { return m.id; }),
        source: 'agenda-deferral',
        reason: deferredMatters.length + '件事项收件箱已满本月未入箱延期：' +
          deferredMatters.map(function (m) { return m.title; }).join('、'),
        effects: { risk: 0.3 * deferredMatters.length } });
    }
    var briefing = core.matters.filter(function (m) {
      return m.seedId === 'briefing-' + month;
    })[0];
    if (!briefing) {
      briefing = MC.createMatter(core, {
        seedId: 'briefing-' + month, title: profile.title + '运行简报', body: '',
        source: 'routine-briefing', status: 'monitoring', weight: 0.5,
        actors: [{ role: 'routine-system', name: '日常运行监测' }],
        resources: { attention: 0 },
        options: [{ label: '阅知简报，按既定节奏推进', strategy: 'briefing', effects: { perf: 80, perfWeight: 0.5 } }]
      });
    }
    core.agenda = { month: month, matterIds: selected.map(function (m) { return m.id; }),
      briefingId: briefing.id, attentionUsed: 0, attentionRemaining: budget,
      handledMatterIds: [], profileId: profile.id, attentionBudget: budget,
      inboxSize: inboxSize, inboxCount: selected.length, composition: composition,
      freshSeedCount: freshThisMonth,
      backlogCount: Math.max(0, candidates.length - selected.length) };
    return selected;
  };
  MC.processConsequences = function (core) {
    var fired = [];
    (core.consequences || []).filter(function (c) {
      return c.status === 'pending' && c.dueMonth <= core.month;
    }).sort(function (a, b) { return a.dueMonth - b.dueMonth || a.id.localeCompare(b.id); })
    .forEach(function (c) {
      c.status = 'fired'; c.firedMonth = core.month;
      var payload = c.payload || {}, origin = c.originMatterId && MC.findMatter(core, c.originMatterId);
      if (payload.effects) MC.applyEffects(core, origin || { title: c.kind, weight: 0.5 }, { label: '后果到期', effects: payload.effects }, { source: 'consequence-due', reason: (origin ? origin.title : c.kind) + '后果到期：' + c.kind });
      if (payload.dispositionReturn) {
        var dm = MC.findMatter(core, payload.dispositionReturn.matterId);
        c.dispositionResult = MC.processDispositionReturn(core, dm, payload.dispositionReturn.action);
      }
      if (payload.seedId) {
        var seed = MCA_MATTERS.filter(function (m) { return m.id === payload.seedId; })[0];
        if (seed) {
          var created = MC.seedToMatter(core, seed, 'consequence');
          MC.transition(core, created, 'active', '后果到期生成事项');
          c.createdMatterId = created.id;
        }
      }
      if (payload.activateMatterId) {
        var target = MC.findMatter(core, payload.activateMatterId);
        if (target && target.status === 'escalated') MC.transition(core, target, 'active', '延期后果到期，重新进入议程');
        else if (target && target.status === 'inbox') MC.transition(core, target, 'active', '后果到期激活事项');
      }
      if (payload.authorizationMatterId) {
        var am = MC.findMatter(core, payload.authorizationMatterId);
        if (am && am.status === 'awaiting_authorization') c.authorizationResult = MC.decideAuthorization(core, am);
      }
      if (payload.reactivateAuthorizationId) {
        var rm = MC.findMatter(core, payload.reactivateAuthorizationId);
        if (rm && rm.status === 'escalated') {
          MC.transition(core, rm, 'awaiting_authorization', '补齐条件后重新进入授权程序');
          rm.authorization = null; MC.prepareAuthorization(core, rm);
          MC.scheduleConsequence(core, { originMatterId: rm.id, kind: 'authorization',
            dueMonth: core.month + 1, payload: { authorizationMatterId: rm.id } });
        }
      }
      if (payload.followUpMatterId) {
        var fm = MC.findMatter(core, payload.followUpMatterId);
        if (fm && ['monitoring','implementing'].indexOf(fm.status) >= 0) {
          if ((fm.followUpCount || 0) >= 2) {
            MC.transition(core, fm, fm.status === 'implementing' ? 'monitoring' : 'closed',
              '核验轮次完成');
            if (fm.status === 'monitoring')
              MC.scheduleConsequence(core, { originMatterId: fm.id, kind: 'verification-close',
                dueMonth: core.month + 1, payload: { transitionMatterId: fm.id, to: 'closed' } });
          } else {
            fm.followUpCount = (fm.followUpCount || 0) + 1;
            fm.followUpPending = true;
            fm.inboxSourceKind = 'consequence';
            fm.attentionCost = 1;
            if (fm.resources) fm.resources.attention = 1;
            MC.transition(core, fm, 'active', '后果到期，核验回报进入收件箱');
          }
        }
      }
      if (payload.transitionMatterId && payload.to) {
        var tm = MC.findMatter(core, payload.transitionMatterId);
        if (tm) c.transitionResult = MC.transition(core, tm, payload.to, '后果到期：' + c.kind);
      }
      fired.push(c);
    });
    return fired;
  };
  /* 年度归档压缩：完整生涯不能把每件已结事项、每笔账和每项已到期后果
   * 永久留在存档里。保留最近24个月明细，更早的只留状态/来源/政绩汇总与
   * 紧凑供给历史（月份、seed、conflict、skeleton），供重复审计。 */
  MC.archiveCore = function (core, keepMonths) {
    var cutoff = Math.max(1, core.month || 1) - (keepMonths == null ? 24 : keepMonths);
    if (cutoff <= 1) return { cutoff: cutoff, matters: 0, ledgerEntries: 0 };
    core.archive = core.archive || { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
      ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
      consequencesFired: 0, routineLog: 0, supplyLog: 0 };
    var archivedMatters = 0;
    core.matters = core.matters.filter(function (m) {
      var oldClosed = ['closed','failed'].indexOf(m.status) >= 0 && m.kind !== 'project' &&
        (m.updatedMonth || m.createdMonth || 1) < cutoff;
      if (!oldClosed) return true;
      archivedMatters += 1; core.archive.matters += 1;
      core.archive.matterStatuses[m.status] = (core.archive.matterStatuses[m.status] || 0) + 1;
      if (m.kind === 'matter' && ['legacy-seed-supply','mca-seed','curated-seed-adapter','consequence'].indexOf(m.source) >= 0)
        core.archive.supplyHistory.push([m.createdMonth, m.seedId, m.conflictKey, m.skeletonKey]);
      return false;
    });
    var archivedLedger = 0;
    core.ledgerEntries = core.ledgerEntries.filter(function (e) {
      if (e.month >= cutoff) return true;
      archivedLedger += 1; core.archive.ledgerEntries += 1;
      var row = core.archive.ledgerBySource[e.source] ||
        (core.archive.ledgerBySource[e.source] = { count: 0, trust: 0, team: 0, rep: 0, risk: 0, achievement: 0 });
      row.count += 1;
      ['trust','team','rep','risk','achievement'].forEach(function (k) { row[k] += e.delta[k] || 0; });
      return false;
    });
    core.achievementLedger = core.achievementLedger.filter(function (e) {
      if (e.month >= cutoff) return true;
      var row = core.archive.achievementByKind[e.kind] ||
        (core.archive.achievementByKind[e.kind] = { count: 0, amount: 0 });
      row.count += 1; row.amount += e.amount;
      return false;
    });
    core.riskLedger = core.riskLedger.filter(function (e) {
      if (e.month >= cutoff) return true;
      core.archive.riskEntries += 1;
      return false;
    });
    core.consequences = core.consequences.filter(function (c) {
      if (!(c.status === 'fired' && (c.firedMonth || c.dueMonth) < cutoff)) return true;
      core.archive.consequencesFired += 1;
      return false;
    });
    core.archive.handlingByAction = core.archive.handlingByAction || {};
    core.handlingLog = (core.handlingLog || []).filter(function (r) {
      if (r.month >= cutoff) return true;
      core.archive.handlingByAction[r.action] = (core.archive.handlingByAction[r.action] || 0) + 1;
      return false;
    });
    core.routineLog = core.routineLog.filter(function (r) {
      if (r.month >= cutoff) return true;
      core.archive.routineLog += 1;
      return false;
    });
    core.supplyLog = core.supplyLog.filter(function (r) {
      if (r.month >= cutoff) return true;
      core.archive.supplyLog += 1;
      return false;
    });
    return { cutoff: cutoff, matters: archivedMatters, ledgerEntries: archivedLedger };
  };
  MC.regressLedgers = function (core) {
    /* 关系与风险不会永久停在极值：信任/班子/口碑向中枢回归，风险向常态
     * 暴露回归。仍经 applyLedger 入账，避免无来源改账。 */
    var base = { trust: 52, team: 55, rep: 52, risk: 25 }, effects = {}, moved = false;
    Object.keys(base).forEach(function (k) {
      var delta = (base[k] - core.ledgers[k]) * 0.04;
      if (Math.abs(delta) >= 0.05) { effects[k] = delta; moved = true; }
    });
    if (!moved) return null;
    return MC.applyLedger(core, { source: 'ledger-regression',
      reason: '月度关系与风险自然回归', effects: effects });
  };
  MC.closePerfYear = function (core) {
    var result = null;
    if (core.perfYear.weight)
      result = MC.applyLedger(core, { source: 'perf-year-close', reason: '年度绩效归档', perfClose: true });
    MC.archiveCore(core, 24);
    return result;
  };
  MC.advanceMonth = function (core, seed) {
    /* 收件箱未处置不能免费跨月：月末自动暂缓观察，入账并排回报。 */
    if (core.agenda && core.agenda.month === core.month) {
      var handledIds = core.agenda.handledMatterIds || [];
      (core.agenda.matterIds || []).slice().forEach(function (id) {
        if (handledIds.indexOf(id) >= 0) return;
        var m = MC.findMatter(core, id);
        if (m && ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0)
          MC.disposeMatter(core, m, 'defer-observe', { automatic: true });
      });
    }
    if (core.month > 0 && core.month % 12 === 0) MC.closePerfYear(core);
    core.month = Math.max(1, (core.month || 0) + 1);
    core.agenda = null;
    var fired = MC.processConsequences(core);
    core.matters.forEach(function (m) {
      if (['inbox','active','escalated'].indexOf(m.status) >= 0 &&
          m.kind !== 'project' && m.source !== 'routine-briefing' &&
          m.deadlineMonth + 12 < core.month) {
        /* 长期拖延不能无限积压：逾期一年仍未处置，事项失败并留下账本后果。 */
        MC.applyLedger(core, { matterId: m.id, source: 'matter-expired',
          reason: m.title + '逾期一年未处置，事项失败', effects: { trust: -1, rep: -2, risk: 1 },
          riskEntry: m.title + '长期拖延失败' });
        MC.transition(core, m, 'failed', '逾期一年未处置');
      } else if (['inbox','active'].indexOf(m.status) >= 0 && m.deadlineMonth < core.month) {
        m.urgency = clamp(m.urgency + 10, 0, 100);
        MC.applyLedger(core, { matterId: m.id, source: 'matter-overdue',
          reason: m.title + '超过处理期限', effects: { risk: 0.5 },
          riskEntry: m.title + '逾期未办' });
        MC.transition(core, m, 'escalated', '超过处理期限');
      } else if (m.status === 'monitoring' && m.source !== 'routine-briefing' &&
          m.updatedMonth < core.month &&
          !core.consequences.some(function (c) { return c.originMatterId === m.id && c.status === 'pending'; })) {
        MC.transition(core, m, 'closed', '监测期结束且无待到期后果');
      }
    });
    core.matters.filter(function (m) { return m.kind === 'routine' && m.status === 'inbox'; })
      .forEach(function (m) { MC.settleRoutine(core, m); });
    MC.regressLedgers(core);
    MC.advanceProjects(core, seed);
    return { month: core.month, firedConsequences: fired };
  };


  MC.isCountyMcaChief = function (s) {
    if (!s || !ST.svc.office) return false;
    var id = ST.svc.office.describe(s);
    return id.line === 'mca' && id.band === 'county' && id.kind === 'chief' && id.scope === 'department';
  };
  MC.profileForState = function (s) {
    var profile = MC.seatProfileFor(s);
    if (profile) return profile;
    var id = ST.svc.office ? ST.svc.office.describe(s) : {};
    return MC.seatProfileFor({ line: id.line || 'gov', band: id.band || 'county',
      kind: id.kind || 'staff', scope: id.scope || 'staff', sys: id.sys || 'gov', title: id.title }) ||
      MC.SEAT_PROFILES['county-mca-chief'];
  };
  /* 月度供给主路径：收件箱 + 简报写入 monthEvents 兼容壳。
   * slotN 等于收件箱+简报数量（每件都须亲自办或处置）；注意力另行表达。 */
  MC.monthlySupply = function (s) {
    var core = MC.ensure(s);
    if (!core.month) core.month = 1;
    var profile = MC.profileForState(s);
    core.seatProfileId = profile.id;
    core.attention = profile.attention || 3;
    var instances = MC.monthlyInstances(s);
    MC.syncAttrs(s);
    var prevDone = (s.monthEvents && s.monthEvents.coreMonth === core.month &&
      s.monthEvents.profileId === profile.id) ? (s.monthEvents.done || []) : [];
    s.monthEvents = {
      y: s.date && s.date.y, m: s.date && s.date.m, coreMonth: core.month,
      profileId: profile.id, core2: true, officeVersion: 5,
      items: instances.map(function (ins) {
        return { uid: ins.uid, tplId: ins.tplId, matterId: ins.matterId, core2: true,
          required: !!ins.required, incident: !!ins.incident,
          inbox: !!ins.inbox, attentionCost: ins.attentionCost,
          inboxSourceKind: ins.inboxSourceKind };
      }),
      done: prevDone, slotN: instances.length,
      inboxSize: core.agenda ? core.agenda.inboxSize : instances.length - 1,
      inboxCount: core.agenda ? core.agenda.inboxCount : instances.length - 1,
      attentionBudget: core.agenda ? core.agenda.attentionBudget : core.attention,
      attentionUsed: core.agenda ? core.agenda.attentionUsed : 0,
      attentionRemaining: core.agenda ? core.agenda.attentionRemaining : core.attention,
      inboxComposition: core.agenda ? core.agenda.composition : null,
      freshSeedCount: core.agenda ? core.agenda.freshSeedCount : 0,
      incidentQueue: instances.filter(function (ins) { return ins.incident; })
        .map(function (ins) { return ins.uid; }),
      incidentShown: false
    };
    return s.monthEvents;
  };
  MC.monthlyInstances = function (s) {
    var core = MC.ensure(s);
    if (!core.month) core.month = 1;
    var profile = MC.profileForState(s);
    core.seatProfileId = profile.id;
    if (!core.agenda || core.agenda.month !== core.month || core.agenda.profileId !== profile.id)
      core.attention = profile.attention || 3;
    var agenda = MC.buildAgenda(core, s);
    var done = (s.monthEvents && s.monthEvents.coreMonth === core.month ?
      (s.monthEvents.done || []) : []);
    var att = MC.attentionState(core);
    var arr = agenda.map(function (matter, i) {
      var uid = 'core2:' + matter.id + (matter.status === 'awaiting_authorization' ? ':authorization:' + ((matter.authorization && matter.authorization.createdMonth) || core.month) : '');
      var cost = MC.attentionCostOf(matter);
      var personalAvailable = !!matter.interrupt || cost <= att.remaining;
      var personalOpts = matter.status === 'awaiting_authorization' ? [
          { tier: 'great', text: '会议批准实施', decide: 'authorization-adopted', d: {}, core2Authorization: 'adopted' },
          { tier: 'good', text: '修改后实施，收缩本期范围', decide: 'authorization-modified', d: {}, core2Authorization: 'modified' },
          { tier: 'good', text: '暂缓，补齐条件后重议', decide: 'authorization-deferred', d: {}, core2Authorization: 'deferred' },
          { tier: 'poor', text: '否决该方案', decide: 'authorization-rejected', d: {}, core2Authorization: 'rejected' }
        ] : MC.optionsForMatter(matter).map(function (o) {
          return { tier: o.strategy === 'robust' ? 'great' : o.strategy === 'delay' ? 'poor' : 'good',
            text: o.label, decide: o.strategy, d: {}, core2Option: o };
        });
      personalOpts.forEach(function (o) {
        o.personal = true; o.attentionCost = cost; o.available = personalAvailable;
        if (!personalAvailable) o.text += '（注意力不足）';
      });
      var dispositionOpts = Object.keys(MC.DISPOSITIONS).map(function (action) {
        return { tier: action === 'delegate-deputy' ? 'good' : 'pass',
          text: MC.DISPOSITIONS[action].label, decide: action, d: {},
          core2Disposition: action, personal: false, attentionCost: 0, available: true };
      });
      var displayTitle = matter.title, displayBody = matter.body;
      if (matter.followUpPending) {
        displayTitle = '核验回报：' + matter.title;
        displayBody = '承办回报已到，需要核验是否真正落实。' + matter.body;
      } else if (matter.inboxSourceKind === 'disposition-return' && matter.handling && matter.handling.outcome) {
        displayTitle = (matter.handling.outcome === 'deferred-returned' ? '暂缓到期：' :
          /resubmitted/.test(matter.handling.outcome) ? '退回重报：' : '回报未结：') + matter.title;
        displayBody = '上次处置回报未结，事项重新回到收件箱，需要亲自办或再次处置。' + matter.body;
      }
      return { uid: uid, tplId: 'core2.' + matter.seedId, title: displayTitle, body: displayBody,
        bodyFull: matter.title + '｜' + matter.body + (matter.authorization ?
          '｜授权程序：' + matter.authorization.meetingName + '，' +
          matter.authorization.participants.map(function (x) { return x.title + ':' + x.position; }).join('，') : ''),
        source: matter.interrupt ? 'incident' : cost >= 2 ? 'key' : 'own', cluster: 'livelihood',
        incident: !!matter.interrupt, seatProfileId: matter.seatProfileId, seedLine: matter.seedLine,
        conflictKey: matter.conflictKey, skeletonKey: matter.skeletonKey, adapter: matter.adapter,
        size: cost >= 2 ? 1.5 : 1, required: !!matter.interrupt, core2: true,
        inbox: true, inboxSize: att.inboxSize, inboxSourceKind: matter.inboxSourceKind,
        attentionCost: cost, attentionBudget: att.budget, attentionUsed: att.used,
        attentionRemaining: att.remaining, personalAvailable: personalAvailable,
        matterId: matter.id, seedId: matter.seedId,
        status: matter.status, deadlineMonth: matter.deadlineMonth, urgency: matter.urgency,
        personalOpts: personalOpts, dispositionOpts: dispositionOpts,
        opts: personalOpts.concat(dispositionOpts),
        done: done.filter(function (d) { return d.uid === uid; })[0] || null };
    });
    var briefing = MC.findMatter(core, core.agenda.briefingId);
    var briefingUid = 'core2:' + briefing.id;
    var projectText = core.projects.map(function (p) {
      return p.name + '：' + (p.status === 'operating' ? '已运营' : p.status === 'failed' ? '已烂尾' : '进度' + Math.round(p.progress) + '%、质量' + Math.round(p.quality) + '、债务' + Math.round(p.debt));
    }).join('；');
    var openText = openMatters(core).length + '件事项在办，' +
      core.consequences.filter(function (c) { return c.status === 'pending'; }).length + '项后果待到期。';
    var comp = core.agenda.composition || {};
    var inboxText = '本月收件箱' + core.agenda.inboxCount + '/' + core.agenda.inboxSize +
      '件，注意力剩余' + att.remaining + '/' + att.budget +
      '（大事亲自办耗2、普通耗1、简报0；未亲自办须交办/压下级/暂缓/退回）。' +
      '收件箱构成：新鲜事项' + (comp.freshSeed || 0) + '、在办延续' + (comp.carryover || 0) +
      '、项目节点' + (comp.projectNode || 0) + '、日常异常' + (comp.routineAnomaly || 0) +
      '、处置回报' + (comp.dispositionReturn || 0) + '、授权' + (comp.authorization || 0) +
      '、突发' + (comp.emergency || 0) + '。';
    arr.push({ uid: briefingUid, tplId: 'core2.briefing', title: briefing.title, core2: true,
      inbox: false, briefing: true, attentionCost: 0, attentionBudget: att.budget,
      attentionUsed: att.used, attentionRemaining: att.remaining, inboxSize: att.inboxSize,
      matterId: briefing.id, seedId: briefing.seedId, status: briefing.status,
      body: inboxText + projectText + '。日常监测：' + (core.routineLog.filter(function (r) { return r.month === core.month; }).map(function (r) { return r.result; }).join('，') || '正常') + '。' + openText + '上级信任' + Math.round(core.ledgers.trust) + '，班子僚属' + Math.round(core.ledgers.team) +
        '，民心口碑' + Math.round(core.ledgers.rep) + '，风险账' + Math.round(core.ledgers.risk) + '，政绩存量' + core.ledgers.achievement + '。',
      bodyFull: briefing.title, source: 'own', cluster: 'livelihood', size: 0.5, required: false,
      personalOpts: briefing.options.map(function (o) { return { tier: 'good', text: o.label, decide: o.strategy, d: {}, core2Option: o, personal: true, attentionCost: 0, available: true }; }),
      dispositionOpts: [],
      opts: briefing.options.map(function (o) { return { tier: 'good', text: o.label, decide: o.strategy, d: {}, core2Option: o, personal: true, attentionCost: 0, available: true }; }),
      done: done.filter(function (d) { return d.uid === briefingUid; })[0] || null });
    return arr;
  };
  /* 第8步：新核心五本账是晋升评分的唯一来源。
   * trust→net（上级信任/人脉）、team→sub、rep→rep、risk→risk/reviewRisk；
   * achievement 只经核验队列幂等写入 polLedger，attrs.pol 读台账总额，
   * 不再用 core 存量覆盖台账（旧年度治理等遗留入账也不会被抹掉或双记）。 */
  MC.syncAttrs = function (s) {
    var core = MC.ensure(s); s.attrs = s.attrs || {};
    s.polLedger = s.polLedger || [];
    var known = {};
    s.polLedger.forEach(function (e) { if (e.coreLedgerId) known[e.coreLedgerId] = true; });
    (core.pendingPromotionPol || []).forEach(function (a) {
      if (known[a.ledgerId]) return;
      s.polLedger.push({ y: s.date ? s.date.y : 1, m: s.date ? s.date.m : 1,
        amount: Math.round(a.amount * 100) / 100,
        note: '新核心政绩核验 · ' + a.reason, coreLedgerId: a.ledgerId,
        coreKind: a.kind, coreProject: a.project || null, coreMonth: a.month,
        decayExempt: true });
      known[a.ledgerId] = true;
    });
    core.pendingPromotionPol = [];
    s.attrs.rep = core.ledgers.rep; s.attrs.sub = core.ledgers.team;
    s.attrs.net = core.ledgers.trust; s.attrs.circle = core.ledgers.trust;
    s.attrs.risk = core.ledgers.risk;
    s.attrs.pol = s.polLedger.reduce(function (n, e) { return n + (e.amount || 0); }, 0);
    /* 审查风险以新核心风险账为基线；处分/资产等外加审查增量保留衰减后的超出部分，
     * 不被月度同步直接抹掉。 */
    var prevReview = typeof s.reviewRisk === 'number' ? s.reviewRisk : core.ledgers.risk;
    var prevSynced = typeof core.lastSyncedReviewRisk === 'number' ? core.lastSyncedReviewRisk : prevReview;
    var excess = Math.max(0, prevReview - prevSynced) * 0.9;
    var floor = ST.svc.punish && ST.svc.punish.riskFloor ? ST.svc.punish.riskFloor(s) : 0;
    s.reviewRisk = clamp(Math.max(core.ledgers.risk + excess, floor), 0, 100);
    core.lastSyncedReviewRisk = s.reviewRisk;
    /* 绩效兼容壳：旧 perf.yearScore 只读 acc，数值来自新核心当年 perfYear；
     * 保留 acc.penalty 等年度修正，不被同步清掉。 */
    var penalty = s.acc && typeof s.acc.penalty === 'number' ? s.acc.penalty : 0;
    s.acc = { sum: core.perfYear.weighted / 10, count: core.perfYear.weight,
      byTier: { poor: 0, pass: 0, good: 0, great: 0 }, penalty: penalty };
    return s.attrs;
  };
  MC.resolveInstance = function (s, uid, optIdx) {
    var ins = MC.monthlyInstances(s).filter(function (x) { return x.uid === uid; })[0];
    if (!ins || ins.done || !ins.opts[optIdx]) return null;
    s.monthEvents = s.monthEvents || { items: [], done: [], slotN: 0 };
    s.monthEvents.done = s.monthEvents.done || [];
    var core = MC.ensure(s);
    var matter = MC.findMatter(core, ins.matterId);
    var chosen = ins.opts[optIdx];
    var option = chosen.core2Option;
    var result;
    if (chosen.core2Disposition) {
      result = MC.disposeMatter(core, matter, chosen.core2Disposition);
    } else {
      var cost = ins.briefing ? 0 : MC.attentionCostOf(matter);
      var att = MC.attentionState(core);
      /* 突发抢注意力：即使剩余不足也可亲自处置并透支，其余事项只能处置。 */
      if (!matter.interrupt && cost > att.remaining) return null;
      if (chosen.core2Authorization) {
        MC.prepareAuthorization(core, matter, s, null);
        result = MC.decideAuthorization(core, matter, chosen.core2Authorization);
      } else if (matter.source === 'routine-briefing') {
        MC.applyEffects(core, matter, option, { source: 'routine-briefing', reason: '运行简报阅知' });
        matter.choice = { label: option.label, strategy: option.strategy, month: core.month };
        result = MC.transition(core, matter, 'closed', '简报已阅知');
      } else {
        result = MC.resolveMatter(core, matter, option);
        if (result && result.ok && matter.status === 'awaiting_authorization') {
          MC.prepareAuthorization(core, matter, s, option);
        }
      }
      if (!result || !result.ok) return null;
      if (!ins.briefing) {
        matter.handledMonth = core.month;
        matter.handling = { action: 'personal', label: chosen.text, month: core.month,
          attentionCost: cost, outcome: matter.status };
        core.handlingLog = core.handlingLog || [];
        core.handlingLog.push({ month: core.month, matterId: matter.id, seedId: matter.seedId,
          action: 'personal', personal: true, attentionCost: cost });
        if (core.agenda && core.agenda.month === core.month) {
          core.agenda.attentionUsed = (core.agenda.attentionUsed || 0) + cost;
          core.agenda.attentionRemaining = Math.max(0,
            core.agenda.attentionBudget - core.agenda.attentionUsed);
          core.agenda.handledMatterIds = core.agenda.handledMatterIds || [];
          if (core.agenda.handledMatterIds.indexOf(matter.id) < 0)
            core.agenda.handledMatterIds.push(matter.id);
        }
      }
    }
    if (!result || !result.ok) return null;
    MC.syncAttrs(s);
    var attAfter = MC.attentionState(core);
    if (s.monthEvents) {
      s.monthEvents.attentionUsed = attAfter.used;
      s.monthEvents.attentionRemaining = attAfter.remaining;
      s.monthEvents.attentionBudget = attAfter.budget;
    }
    var rec = { uid: uid, tplId: ins.tplId, opt: optIdx, tier: chosen.tier,
      text: chosen.text, decide: chosen.decide, title: ins.title,
      d: {}, source: ins.source, required: !!ins.required, noSlot: false,
      matterId: matter.id, matterStatus: matter.status,
      disposition: chosen.core2Disposition || null,
      attentionCost: chosen.attentionCost || 0, attentionRemaining: attAfter.remaining,
      outcome: chosen.core2Disposition ?
        '事项已处置：' + chosen.text + '；后果已入队，回报将重新进入收件箱。' :
        '事项已进入' + matter.status + '状态；绩效当年结算，政绩只在项目影响核验后入账。',
      effects: { attrs: {}, panels: {} } };
    s.monthEvents.done.push(rec);
    (s.cvLog = s.cvLog || []).push({ uid: uid, tplId: ins.tplId, y: s.date && s.date.y, m: s.date && s.date.m,
      kind: '办事', title: ins.title, body: rec.text, decide: rec.decide, outcome: rec.outcome });
    return rec;
  };
  /* 模拟/自动策略：按收件箱顺序亲自办到注意力耗尽，其余按策略处置。 */
  MC.handleInboxMonth = function (core, strategy, state) {
    var agenda = MC.buildAgenda(core, state || core.seatProfileId);
    var summary = { inbox: agenda.length, personal: 0, attentionUsed: 0, dispositions: {} };
    agenda.slice().forEach(function (matter) {
      if (['closed','failed','monitoring','implementing'].indexOf(matter.status) >= 0) return;
      var cost = MC.attentionCostOf(matter);
      var att = MC.attentionState(core);
      var canPersonal = matter.interrupt || cost <= att.remaining;
      /* delay 策略也先亲自选拖延方案耗注意力，剩余才暂缓，保留旧对照含义。 */
      if (canPersonal) {
        var result;
        if (matter.status === 'awaiting_authorization') {
          var decision = strategy === 'delay' ? 'deferred' :
            strategy === 'harmonious' ? 'modified' : 'adopted';
          result = MC.decideAuthorization(core, matter, decision);
        } else {
          var matterOptions = MC.optionsForMatter(matter);
          var option = matterOptions.filter(function (o) { return o.strategy === strategy; })[0] ||
            matterOptions[0];
          result = MC.resolveMatter(core, matter, option);
          if (result && result.ok && matter.status === 'awaiting_authorization' && state)
            MC.prepareAuthorization(core, matter, state, option);
        }
        if (result && result.ok) {
          matter.handledMonth = core.month;
          matter.handling = { action: 'personal', month: core.month, attentionCost: cost };
          core.handlingLog.push({ month: core.month, matterId: matter.id, seedId: matter.seedId,
            action: 'personal', personal: true, attentionCost: cost });
          core.agenda.attentionUsed += cost;
          core.agenda.attentionRemaining = Math.max(0,
            core.agenda.attentionBudget - core.agenda.attentionUsed);
          core.agenda.handledMatterIds.push(matter.id);
          summary.personal += 1; summary.attentionUsed += cost;
          return;
        }
      }
      var action = strategy === 'delay' ? 'defer-observe' :
        strategy === 'aggressive' ? 'push-downward' : 'delegate-deputy';
      var disposed = MC.disposeMatter(core, matter, action);
      if (disposed.ok) summary.dispositions[action] = (summary.dispositions[action] || 0) + 1;
    });
    return summary;
  };
  /* 第5步：UI instances/resolve 与月度供给全部切新核心（所有座位）。
   * 旧 generate/supply/pool/instantiate/decision/project 入口保留在
   * _legacySupply 仅供审计对照，运行时不再被调用；非 core2 uid 直接拒绝，
   * 防止旧八选四卡片被重新带回。逐卡委托选项由旧 leader/instantiate 注入，
   * 新议程选项只来自 Matter.options，因此不会出现。 */
  if (ST.svc.gen && !ST.svc.gen._core2Hooked) {
    var legacy = {
      instances: ST.svc.gen.instances, resolve: ST.svc.gen.resolve,
      monthly: ST.svc.gen.monthly, slotsLeft: ST.svc.gen.slotsLeft,
      ensureYear: ST.svc.gen.ensureYear, purge: ST.svc.gen.purge,
      reconcileOffice: ST.svc.gen.reconcileOffice,
      reinstateDeferredIncidents: ST.svc.gen.reinstateDeferredIncidents
    };
    ST.svc.gen._legacySupply = legacy;
    ST.svc.gen.monthly = function (s) { return MC.monthlySupply(s); };
    ST.svc.gen.instances = function (s, uid) {
      var arr = MC.monthlyInstances(s);
      return uid == null ? arr : arr.filter(function (x) { return x.uid === uid; });
    };
    ST.svc.gen.byUid = function (s, uid) {
      return MC.monthlyInstances(s).filter(function (x) { return x.uid === uid; })[0] || null;
    };
    ST.svc.gen.resolve = function (s, uid, optIdx) {
      if (String(uid).indexOf('core2:') !== 0) return null;
      return MC.resolveInstance(s, uid, optIdx);
    };
    ST.svc.gen.slotsLeft = function (s) {
      var arr = MC.monthlyInstances(s);
      return arr.filter(function (ins) { return !ins.done; }).length;
    };
    ST.svc.gen.ensureYear = function (s) { return MC.monthlySupply(s); };
    ST.svc.gen.purge = function (s) { return MC.monthlySupply(s); };
    ST.svc.gen.reconcileOffice = function (s) { return MC.monthlySupply(s); };
    ST.svc.gen.reinstateDeferredIncidents = function () { return 0; };
    ST.svc.gen._core2Hooked = true;
  }

  MC.runMcaTerm = function (strategy, seed, months) {
    var s = {}; MC.init(s); var core = s.core2;
    months = months || 60;
    core.month = 1;
    for (var m = 1; m <= months; m++) {
      MC.handleInboxMonth(core, strategy);
      if (m < months) MC.advanceMonth(core, seed || 1);
      else { MC.advanceProjects(core, seed || 1); MC.closePerfYear(core); }
    }
    return {
      strategy: strategy, ledgers: core.ledgers, perfHistory: core.perfHistory,
      matters: core.matters.length,
      matterStatuses: core.matters.reduce(function (acc, m) { acc[m.status] = (acc[m.status] || 0) + 1; return acc; }, {}),
      pendingConsequences: core.consequences.filter(function (c) { return c.status === 'pending'; }).length,
      projects: core.projects.map(function (p) {
        return { id: p.id, status: p.status, progress: Math.round(p.progress), quality: Math.round(p.quality),
          debt: Math.round(p.debt), support: Math.round(p.support), completedMonth: p.completedMonth,
          achievementCredited: p.achievementCredited };
      }),
      achievementLedger: core.achievementLedger, riskEntries: core.riskLedger.length,
      ledgerEntries: core.ledgerEntries.length
    };
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
