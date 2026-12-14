/* 决定 → 审定 → 实际兑现。只有 resolve 创建案件；markDone 仍是低层记账原语。
 * 每次兑现留存应用标记。后续卡是处理入口，普通回复自动记月报与档案。 */
(function (ST) {
  'use strict';
  var D = ST.svc.decision = {};
  function cfg() { return ST.cfg.decisionPlay; }
  function now(s) { return ST.svc.pool.monthIndex(s); }
  function scope(s) { return ST.svc.project.scopeOf(s.post); }
  function find(s, id) { return (s.decisionCases || []).filter(function (c) { return c.id === id; })[0]; }
  function plan(c) { return cfg().plans[c.executionPlan || c.plan]; }
  function copy(o) { return JSON.parse(JSON.stringify(o || {})); }
  D.policyFor = function (tpl, o, index) {
    if (o.policy) return copy(o.policy);
    var keys = cfg().options[tpl.id], key = keys && keys[index];
    return key && key !== '-' ? { plan: key } : null;
  };
  /* 债务收入比只衡量承压；同单位同期承诺和在建项目也占用协调能力。
   * 不把年度财政收入误作本月银行余额。 */
  D.resources = function (s, owner, except) {
    var p = s.panels || {}, ratio = Math.max(0, p.debt || 0) / Math.max(1, p.budget || 0);
    var commitments = 0, projects = 0;
    (s.decisionCases || []).forEach(function (c) {
      if (c.id !== except && c.ownerScope === owner && !c.closed && c.status !== 'returned' &&
          c.status !== 'proposed' && c.status !== 'meetingDeferred' && plan(c)) commitments += plan(c).load * c.size;
    });
    (s.projects || []).forEach(function (p0) { if (!p0.done && !p0.scheduled && p0.ownerScope === owner) projects++; });
    return { ratio: +ratio.toFixed(3), commitments: +commitments.toFixed(2), projects: projects,
      pressure: Math.min(1, ratio / 5 + commitments * 0.075 + projects * 0.07) };
  };
  function cv(s, c) { return (s.cvLog || []).filter(function (r) { return r.uid === c.uid; })[0]; }
  function announce(s, c, text, log) {
    var entry = { y: s.date.y, m: s.date.m, text: text };
    (c.history = c.history || []).push(entry);
    var row = cv(s, c);
    if (row) { row.outcome = text; row.caseId = c.id; row.decisionHistory = c.history; }
    if (log) log.push(c.title + '：' + text);
  }
  function apply(s, c, d, label) {
    /* 原业务收益不得进入新单位，个人风险与责任可以跟随本人。 */
    var same = c.ownerScope === scope(s), delta = copy(d);
    if (!same) {
      delta.pol = 0; delta.panelPending = true;
      delete delta.rep; delete delta.sub; delete delta.net; delete delta.health;
    }
    ST.svc.apply.delta(s, delta, { polNote: label });
    if (same && typeof delta.debtFromRevenue === 'number' && delta.debtFromRevenue) {
      s.panels.debt = Math.max(0, (s.panels.debt || 0) + (s.panels.budget || 0) * delta.debtFromRevenue / 1000);
      s._flash.panel.debt = delta.debtFromRevenue > 0 ? -1 : 1;
      if (ST.svc.panel) ST.svc.panel.derive(s);
    }
  }
  function perfAdjust(s, c, amount) {
    if (!s.acc) ST.svc.perf.resetYear(s);
    s.acc.penalty = (s.acc.penalty || 0) + amount;
    c.perfAdjust = (c.perfAdjust || 0) + amount;
  }
  /* 宣布文本扩池（2026-12-13 第二轮）：宣布进 history/cvLog 是持久记录，
   * 按「uid+分支」哈希确定性取变体，重建稳定、不进随机流。 */
  function annPick(c, salt, pool) {
    var h = 0, str = 'ann:' + c.uid + ':' + salt;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return pool[h % pool.length];
  }
  function queues(s, fn) {
    (s.followQueue || []).concat(s.followBacklog || []).forEach(fn);
  }
  function alignFollow(s, c) {
    queues(s, function (fw) {
      if (fw.originUid !== c.uid) return;
      fw.caseId = c.id;
      fw.dueAt = Math.max(fw.dueAt || 0, c.dueAt);
      if (c.status === 'proposed' || c.status === 'meetingDeferred') fw.waitingAuthority = true;
    });
  }
  function phaseApply(s, c, factor) {
    var p = plan(c);
    if (!p || c.started) return;
    c.started = true;
    c.factor = factor;
    apply(s, c, { rep: p.rep * c.size * factor, health: p.health * c.size,
      debtFromRevenue: p.debt * c.size * factor }, '依法安排·' + c.title);
  }
  D.before = function (s, item, ins, opt, meetingAction) {
    var errors = ST.svc.template.checkOptionInstance(ins, opt);
    if (errors.length) return null;
    if (item.follow && item.fw && item.fw.caseId) return {
      d: Object.assign(copy(opt.d), { panelPending: true,
        pol: opt.decide === 'improper' && opt.advance ? opt.d.pol : 0, pendingAuthority: true })
    };
    var meeting = opt.decide !== 'improper' && ST.svc.meeting && ST.svc.meeting.preview(s,item,ins,opt,meetingAction);
    if (meetingAction && !meeting) return null;
    if (meeting) return { d:Object.assign(copy(opt.d), { pol:0, panelPending:true, pendingAuthority:true }),
      policy:opt.policy, meeting:meeting };
    var policy = opt.policy, dk = opt.decide, role = ST.svc.inst.roleOf(s);
    var needsAuthority = role === 'C' && (ins.scope !== 'internal' || opt.d.businessResult || policy) &&
      dk !== 'improper' && !(opt.mods && typeof opt.mods.heal === 'number') &&
      !item.incident && !item.chain && (!item.follow || item.fw && item.fw.businessFlow) &&
      !item.link && !item.person;
    var violation = dk === 'improper' && opt.advance && !item.chain && !item.follow && !item.link;
    if (!needsAuthority && !policy && !violation) return { d: opt.d };
    /* 拟案与分期兑现的经济变化由本服务落值，取消通用按档位面板奖励。 */
    var d = copy(opt.d);
    d.panelPending = true;
    if (needsAuthority || policy) d.pol = 0;
    d.pendingAuthority = needsAuthority;
    return { d: d, policy: policy, needsAuthority: needsAuthority, violation: violation };
  };
  D.after = function (s, item, ins, opt, rec, pending) {
    if (item.follow && item.fw && item.fw.caseId) D.respond(s, item.fw.caseId, opt, rec, item.fw);
    if (!pending.needsAuthority && !pending.policy && !pending.violation && !pending.meeting) return;
    var p = pending.policy && cfg().plans[pending.policy.plan];
    var c = {
      v: 1, id: 'decision:' + rec.uid, uid: rec.uid, tplId: rec.tplId, title: ins.title,
      ownerScope: rec.ownerScope, ownerPlace: rec.ownerPlace, ownerLine:ins.ownerLine,
      size: ins.size, decide: rec.decide, plan: pending.policy && pending.policy.plan || '',
      createdAt: now(s), dueAt: now(s) + (pending.needsAuthority ? cfg().authorityDelay : p ? p.delay : 2),
      status: pending.needsAuthority ? 'proposed' : pending.violation ? 'irregular' : 'implementing',
      violationKind: ST.svc.gen.FOLLOW_PROFILES[rec.tplId] || '',
      nature: opt.d.nature || 'duty',
      originPol: opt.d.deferredPol != null ? opt.d.deferredPol : (opt.d.pol || 0), internal: !!opt.d.internal,
      businessResult: opt.d.businessResult === true,
      initialTier: opt.tier,
      originalPan: !pending.policy && !pending.violation && !opt.startProject && rec.decide !== 'procedural' ? {
        pan: copy(ST.cfg.settle.panelDelta[opt.tier]), panW: copy(opt.d.panW), panSize: opt.d.panSize
      } : null,
      resourceAtChoice: D.resources(s, rec.ownerScope),
      quality: Math.max(0, Math.min(100, Math.round((s.attrs.sub || 0) * 0.55 + (s.attrs.rep || 0) * 0.25 +
        (s.attrs.net || 0) * 0.2 + (rec.decide === 'accomplish' ? 12 : rec.decide === 'tradeoff' ? 6 : 0) +
        (ST.svc.rng.at(s.seed, 'authority:' + rec.uid).next() * 20 - 10)))),
      history: []
    };
    if (opt.factResult) c.factResult = copy(opt.factResult);
    if (rec.businessFlow) c.businessEpisode=rec.businessFlow;
    (s.decisionCases = s.decisionCases || []).push(c);
    if (pending.meeting) {
      c.meeting = pending.meeting;
      c.projectDirective = opt.startProject ? copy(opt.startProject) : null;
      c.originalPan = opt.startProject ? null : c.originalPan;
      c.ownerBand = ST.svc.office.describe(s).band;
      c.meeting.rounds.push({ at:now(s), result:c.meeting.result, sessions:copy(c.meeting.sessions) });
      D.acceptMeeting(s,c);
      rec.caseId = c.id; rec.authority = c.status; rec.outcome = cv(s,c).outcome;
      cv(s,c).meetingId = c.meeting.id;
      alignFollow(s,c);
      return;
    }
    if (!pending.needsAuthority && p && p.kind !== 'deferred') phaseApply(s, c, 1);
    announce(s, c, pending.needsAuthority ? annPick(c, 'prop', [
        '拟办已送主管审定，实施成果尚未兑现',
        '拟办意见已报主管，审定前不实施，成果还未兑现',
        '方案已送审，主管未定前不启动，实际成果待授权'
      ])
      : pending.violation ? annPick(c, 'viol', [
        '违规推进已留下短期进度，资金与责任将在后续核查',
        '违规抢跑换来一时进度，资金缺口与责任留待核查',
        '绕开程序推进已留记录，后续核查会追资金与责任'
      ])
      : p.kind === 'deferred' ? p.note + annPick(c, 'def', [
        '，等待正式回复', '，正式回复未到前不实施', '，批复回来前维持现状'])
      : p.note + annPick(c, 'impl', [
        '，实际履行结果待到期核对', '，到期再核对实际履行情况', '，履行成效等节点核验']));
    rec.caseId = c.id; rec.authority = c.status; rec.outcome = cv(s, c).outcome;
    alignFollow(s, c);
  };
  D.isReady = function (s, fw) {
    var c = fw.caseId && find(s, fw.caseId);
    return !c || ['proposed','meetingDeferred','meetingRejected'].indexOf(c.status) < 0;
  };
  D.acceptMeeting = function (s,c,log) {
    var m = c.meeting, p = plan(c), pass = m.result === 'adopted' || m.result === 'modified';
    c.status = pass ? 'implementing' : m.result === 'rejected' ? 'meetingRejected' : 'meetingDeferred';
    c.closed = m.result === 'rejected';
    /* 追责到工序（第三波）：会议因拟稿材料成色不足而暂缓/否决时，
     * 案卷记一笔拟稿质量问题（act 是承办端当时所选动作），宣布时点名。 */
    var draftBad = !pass && m.draft && m.draft.band === 'bad';
    if (draftBad) c.draftIssue = { at: now(s), act: m.draft.act, clue: m.draft.clue };
    if (c.closed) ['followQueue','followBacklog'].forEach(function (key) {
      s[key] = (s[key] || []).filter(function (fw) { return fw.originUid !== c.uid; });
    });
    c.factor = m.factor;
    c.dueAt = now(s) + (p ? p.delay : 1);
    m.tasks = pass ? [{ unit:m.route === 'party' ? '委员会分管工作部门' : '政府主责部门',
      responsibility:m.route === 'party' ? '落实统筹与督办任务，不代行政审批' : '核齐审批和资源，按审定范围实施',
      dueAt:c.dueAt, status:'待核验', range:c.factor < 1 ? '本期范围；余项单列' : '审定范围' }] : [];
    if (pass && p && p.kind !== 'deferred') phaseApply(s,c,c.factor);
    announce(s,c,ST.svc.meeting.summary(m) + (pass
      ? '；已列责任单位与反馈期限，实际成果待落实核验'
      : m.result === 'rejected' ? (draftBad ? '；拟稿材料成色不足，方案未获授权，不进入实施'
        : '；本方案未获授权，不进入实施')
      : (draftBad ? '；拟稿材料成色不足，承办端重拟后再议，不另占办件名额'
        : '；材料、权限或资源条件待补齐，同议题可修订重议，不另占办件名额')),log);
    queues(s,function (fw) {
      if (fw.originUid === c.uid) { fw.waitingAuthority = !pass; fw.authority = c.status; }
    });
  };
  D.reviewMeeting = function (s,id,index,action) {
    var c = find(s,id), M = ST.svc.meeting;
    if (!c || !M.canReview(s,c) || s.over || !Number.isInteger(index)) return null;
    var ins = c.meeting.proposal.ins, opt = ins.opts[index];
    if (!opt || ST.svc.template.checkOptionInstance(ins,opt).length) return null;
    var fresh = M.preview(s,{},ins,opt,Object.assign({},action,{except:c.id}));
    if (!fresh) return null;
    fresh.rounds = c.meeting.rounds.concat([{ at:now(s), result:fresh.result, sessions:copy(fresh.sessions) }]);
    fresh.supplements = c.meeting.supplements || [];
    c.meeting = fresh; c.plan = opt.policy && opt.policy.plan || ''; c.decide = opt.decide;
    c.originPol = opt.d.deferredPol != null ? opt.d.deferredPol : (opt.d.pol || 0); c.initialTier = opt.tier;
    if (opt.factResult) c.factResult = copy(opt.factResult); else delete c.factResult;
    c.projectDirective = opt.startProject ? copy(opt.startProject) : null;
    c.originalPan = !c.plan && !c.projectDirective && c.decide !== 'procedural' ? {
      pan:copy(ST.cfg.settle.panelDelta[opt.tier]),panW:copy(opt.d.panW),panSize:opt.d.panSize } : null;
    D.acceptMeeting(s,c);
    alignFollow(s,c);
    return c;
  };
  D.supplementMeeting = function (s,id) {
    var c = find(s,id), M = ST.svc.meeting;
    if (!c || !M.canReview(s,c) || s.over) return null;
    var records = c.meeting.supplements = c.meeting.supplements || [];
    if (records.some(function (r) { return r.status === 'waiting'; })) return null;
    var facts = c.meeting.proposal.ins.values.caseFacts || {};
    if (!Object.keys(facts).length) return null;
    var request = { at:now(s), dueAt:now(s)+1, status:'waiting', original:copy(facts),
      quality:(s.attrs.sub || 0)*0.65+(s.attrs.rep || 0)*0.35,
      tasks:'原始材料补核、专业意见与有权机关独立办理条件复核' };
    records.push(request);
    announce(s,c,'已组织补证并向有权机关申请专业与权限复核；等待书面回复，不提前授权实施');
    return request;
  };
  function supplementReply(s,c,log) {
    var records = c.meeting.supplements || [], request = records.filter(function (r) {
      return r.status === 'waiting' && r.dueAt <= now(s);
    })[0];
    if (!request) return;
    var resource = D.resources(s,c.ownerScope,c.id);
    request.repliedAt = now(s); request.resource = resource;
    if (request.quality < 60 || resource.pressure >= 0.85) {
      request.status = 'returned';
      request.reply = '有权单位要求继续补齐原始资料和承接条件，尚未确认可独立实施';
    } else {
      request.status = 'received';
      request.reply = '原始材料与专业意见已核对；有权机关书面确认本环节的独立办理条件。原法定审批记录仍分别留存';
      var ins = c.meeting.proposal.ins, facts = Object.assign({},ins.values.caseFacts,{
        evidence:'complete',scope:'independent',resource:'available',method:'originals'
      });
      ins.values.caseFacts = facts;
      var source = ST.content.all().filter(function (t) { return t.id === c.tplId; })[0];
      var effective = source && ST.svc.inst.effectiveTpl(source,s);
      ins.opts.forEach(function (o) {
        if (o.factResult) {
          o.factResult = ST.content.scenarioFill.result(facts,o.decide);
          if (effective) o.d = ST.svc.inst.optDelta(s,o.tier,ins.size,o.mods,effective,o.attr,{
            decide:o.decide,advance:o.advance,act:o.act||'',uid:ins.uid
          });
          /* 待核事实：政绩先存后清（2026-12-13 裁定，与实例化同口径），
           * 否则重议后兑现时 originPol 读到已清零值，政绩凭空丢失。 */
          if (o.factResult.status === 'pending') { o.d.deferredPol = o.d.pol; o.d.pol = 0; o.d.panelPending = true; }
        }
      });
      request.verified = copy(facts);
    }
    announce(s,c,request.reply + '；仍须回原会议重议，不自动改为通过',log);
  }
  function revisionFollow(s, c) {
    if (c.businessEpisode) return; // 专属业务按原节点补证，不转成通用两环。
    if ((c.revisions || 0) >= 2 || (c.lastFollowRing || 0) >= 2) return;
    var exists = false;
    queues(s, function (fw) {
      if (fw.originUid !== c.uid) return;
      exists = true; fw.caseId = c.id; fw.route = fw.kind = 'authorityReturn';
      fw.authority = 'returned'; fw.dueAt = now(s); fw.waitingAuthority = false;
    });
    if (exists) return;
    var row = cv(s, c), root = {
      uid: c.uid, tplId: c.tplId, title: c.title,
      choice: { text: row && row.body || '', decide: c.decide }
    };
    var fw = { v: 2, ring: 1, route: 'authorityReturn', kind: 'authorityReturn',
      caseId: c.id, root: root, parent: root, originUid: c.uid, originTplId: c.tplId,
      origin: c.title, subject: c.title, profile: '', values: {}, cluster: 'office_affairs',
      ownerScope: c.ownerScope, ownerPlace: c.ownerPlace, ownerLine:c.ownerLine, queuedAt: now(s), dueAt: now(s) };
    s.followQueue = s.followQueue || []; s.followBacklog = s.followBacklog || [];
    (s.followQueue.length < ST.svc.gen.FOLLOW_QUEUE_MAX ? s.followQueue : s.followBacklog).push(fw);
  }
  function authority(s, c, log) {
    var p = plan(c), same = c.ownerScope === scope(s);
    /* 调动后不能用新领导/新资源审原单位提案，业务随交接留档。 */
    if (!same) {
      c.status = 'handedOver'; c.closed = true;
      announce(s, c, '拟案已移交原单位审定，本人经办记录保留', log);
      return;
    }
    var r = D.resources(s, c.ownerScope, c.id);
    c.resourceAtReview = r;
    /* 退回分两类（2026-12-15 用户裁定）：拟案材料不扎实（quality）是经办人的事，
     * 记绩效修正；单位财力承压（pressure）是辖区条件，不归经办人，只退回、
     * 不扣经办人绩效。两条都成立时按材料不足记——材料问题经办人可以补。 */
    var weak = c.quality < 45, strained = r.pressure >= 0.92;
    c.status = weak || strained ? 'returned'
      : c.quality < 60 || r.pressure + (p ? p.load * c.size * 0.09 : 0) >= 0.7 ? 'modified' : 'adopted';
    queues(s, function (fw) {
      if (fw.caseId === c.id) { fw.authority = c.status; fw.waitingAuthority = false; }
    });
    if (c.status === 'returned') {
      c.closed = true;
      c.returnReason = weak ? 'quality' : 'resources';
      if (weak) {
        perfAdjust(s, c, -1);
        announce(s, c, '主管退回拟案：材料支撑不足，未获实施授权；须补证修订', log);
      } else {
        announce(s, c, '主管退回拟案：本单位当前财力与在办事项已满负荷，暂不授权实施；拟案留档，可待条件具备后修订再报', log);
      }
      revisionFollow(s, c);
      return;
    }
    c.factor = c.status === 'modified' ? 0.6 : 1;
    if (p && p.kind !== 'deferred') phaseApply(s, c, c.factor);
    c.dueAt = now(s) + (p ? p.delay : 1);
    announce(s, c, c.status === 'modified'
      ? '主管修改后采纳：收缩本期范围，原拟整体成果尚未兑现'
      : '主管采纳拟案：按授权进入办理，实际结果待后续核验', log);
    alignFollow(s, c);
  }
  function mature(s, c, log) {
    var p = plan(c), same = c.ownerScope === scope(s);
    if (c.status === 'irregular') {
      c.status = 'accountability'; c.closed = true;
      var loss = (same ? D.resources(s, c.ownerScope, c.id).pressure : c.resourceAtChoice.pressure);
      var financial = ['funding', 'payment', 'works', 'settlement'].indexOf(c.violationKind) >= 0 &&
        c.followIssue !== 'concealment';
      apply(s, c, { rep: -1.5 * c.size, review: 5 + loss * 5, risk: 2,
        nature: c.nature, debtFromRevenue: financial ? 2.5 * c.size : 0 },
      '违规推进后续核查·' + c.title);
      perfAdjust(s, c, -2);
      announce(s, c, (financial
        ? '核查发现绕过前置条件的实施记录，资金安排留下缺口与投诉线索；审计责任待有权机关认定'
        : c.followIssue === 'concealment'
          ? '复核发现本次回复隐瞒待核记录，责任线索已登记；原已核结论保留，具体责任待有权机关认定'
          : '复核发现绕过必要核查或权限的办理记录，投诉与责任线索已登记；具体责任待有权机关认定') +
        (same ? '' : '。原单位处理业务问题，本人责任线索随档保留'), log);
      return;
    }
    if (!same) {
      c.status = 'handedOver'; c.closed = true;
      announce(s, c, '原单位继续核对履行，本人经办与原决定记录保留', log);
      return;
    }
    var r = D.resources(s, c.ownerScope, c.id);
    c.resourceAtMaturity = r;
    if (!p && c.factResult && c.factResult.status === 'pending') {
      c.closed = true; c.status = 'awaitingPermission';
      /* 待核事项到期：办理与核验工作已随事件完成，政绩按事件决定类型随案结清，
       * 不再因待核挂失（2026-12-13 用户裁定：政绩随事件关联结算）。
       * 资金/实施方案（p）仍走「不提前算成果」的原口径。 */
      if (c.originPol) apply(s, c, { pol: c.originPol * (c.factor || 1),
        internal: c.internal, businessResult: c.businessResult === true },
      '实际兑现·' + c.title);
      announce(s,c,ST.content.scenarioFill.outcome(c.factResult, c.uid),log);
      return;
    }
    if (!p && c.decide === 'procedural' && !c.factResult) {
      c.closed = true; c.status = 'awaitingPermission';
      announce(s, c, '主管已确认程序办理意见，未授权实施原业务方案', log);
      return;
    }
    if (p && p.kind === 'deferred') {
      c.closed = true; c.status = 'awaitingPermission';
      if (p.support) {
        c.support = c.quality >= 45 && r.pressure < 0.85 ? 'granted' : 'pending';
        if (c.support === 'granted') apply(s, c, { net: 0.6 }, '依法申请回复·' + c.title);
        announce(s, c, c.support === 'granted'
          ? p.support === 'window' ? '申报部门同意保留补报窗口，正式批复及开工条件仍须齐备'
            : '上级支持继续核实用地指标需求，须完成法定审批后方可开工'
          : '上级要求补充论证，申请继续待核，未获实施批准', log);
      } else announce(s, c, '所选退回、报审或等待程序已复核，仍未形成实施授权', log);
      return;
    }
    var factor = c.factor || 1, supported = p && p.support === 'funds' && c.quality >= 45 && r.pressure < 0.85;
    var failed = p && r.pressure + p.load * c.size * 0.09 - (supported ? 0.2 : 0) >= 0.83;
    c.status = failed ? 'shortfall' : 'fulfilled'; c.closed = true;
    if (failed) {
      apply(s, c, { rep: -1 * c.size, review: 1.5, nature: 'duty' }, '履行缺口·' + c.title);
      perfAdjust(s, c, -1);
      announce(s, c, '本期资源不足，原定范围尚未全部履行；未办任务与诉求登记，须调整安排', log);
      return;
    }
    var d = { pol: c.projectDirective || p && (p.kind === 'preparation' || p.kind === 'deferred') ? 0
      : (c.resultPol != null ? c.resultPol : c.originPol) * factor,
      internal: c.internal, businessResult: c.businessResult === true };
    if (p) {
      d.pan = {};
      Object.keys(p.pan).forEach(function (k) { d.pan[k] = p.pan[k] * c.size * factor; });
      if (supported) { d.debtFromRevenue = -0.8 * c.size; c.support = 'granted'; }
    } else if (c.originalPan) {
      Object.assign(d,c.originalPan);
      if (c.meeting) d.panSize = (typeof d.panSize === 'number' ? d.panSize : 1) * factor;
    }
    var totalBefore = ST.model.polTotal(s);
    apply(s, c, d, '实际兑现·' + c.title);
    if (c.meeting) {
      if (c.projectDirective && !c.projectCreated) {
        var directive = c.projectDirective, ins = c.meeting.proposal.ins;
        var project = ST.svc.project.start(s, {
          name:directive.name || ins.values.project || ins.values.subject || c.title,
          size:directive.size || c.size, line:ins.line, cluster:directive.cluster || ins.cluster,
          place:ins.values.place, typeKey:directive.typeKey, range:c.factor < 1 ? '审定首期范围' : c.meeting.proposal.opt.text,
          approved:true, tier:c.factor < 1 ? 'good' : c.initialTier, next:c.factor < 1 ? 'staged' : directive.next,
          origin:{uid:c.uid,tplId:c.tplId,title:c.title,choice:c.meeting.proposal.opt.text}
        });
        c.projectCreated = project.id;
        ST.svc.project.creditApproval(s,project,{uid:c.uid,startProject:project.id,
          tier:c.factor < 1 ? 'good' : c.initialTier,decide:c.decide});
        var row = cv(s,c); if (row) row.projectId = project.id;
      }
      ST.svc.meeting.credit(s,c,ST.model.polTotal(s)-totalBefore);
      c.meeting.tasks.forEach(function (t) { t.status = '审定范围已核验'; t.verifiedAt = now(s); });
    }
    var special = ST.cfg.score && ST.cfg.score.formula && ST.cfg.score.formula.special;
    if (special && special.greatSettle && !c.yearGreatRecorded &&
        (c.executionTier || c.initialTier) === 'great' && c.size >= 1.5 && !c.internal &&
        (!p || ['payment', 'funding', 'settlement'].indexOf(p.kind) >= 0)) {
      s.yearGreat = (s.yearGreat || 0) + 1;
      c.yearGreatRecorded = true;
    }
    announce(s, c, (supported ? '上级合法补助已落实，减轻本期筹资压力；' : '') +
      (p ? p.note : '获准拟办的实际结果已核验') +
      (c.status === 'fulfilled' && factor < 1 ? '；按主管修改后的范围兑现，其余另列安排' : ''), log);
  }
  D.tick = function (s, log) {
    if (!cfg()) return;
    (s.decisionCases || []).forEach(function (c) {
      if (!c.closed && c.status === 'meetingDeferred' && c.ownerScope !== scope(s)) {
        c.status = 'handedOver'; c.closed = true;
        announce(s,c,'待议方案已移交原单位，本人拟案与议事记录保留',log);
      }
      if (!c.closed && c.status === 'meetingDeferred') supplementReply(s,c,log);
      if (c.closed || c.status === 'meetingDeferred' || c.dueAt > now(s)) return;
      if (c.status === 'proposed') authority(s, c, log);
      else mature(s, c, log);
      if (c.closed && c.businessEpisode && ST.svc.gen.businessAuthority)
        ST.svc.gen.businessAuthority(s,c);
      if (c.meeting && c.closed) {
        c.meeting.implementation = c.status;
        (c.meeting.tasks || []).forEach(function (t) {
          if (c.status !== 'fulfilled') t.status = c.status === 'shortfall' ? '履行缺口待调整' :
            c.status === 'handedOver' ? '原单位接续落实' : '条件待核，尚未办结';
        });
      }
    });
  };
  D.followContext = function (s, fw) {
    var c = fw.caseId && find(s, fw.caseId);
    if (!c) return '';
    return '\n实际办理记录：' + (c.history.length ? c.history[c.history.length - 1].text : '') +
      (c.status === 'returned' ? '\n本次先补证和修订拟案，未获采纳前不能实施原方案。' : '');
  };
  /* ---------------- 压的传导链（第四波）：领导催办落案卷 ----------------
   * 设计稿第四节：领导催进度→承办者赶工→工序质量降。落点三处：
   * 到期提前（最紧次日，不改已到期案卷）、工序质量降 10（赶工丢细节）、
   * c.pressed 标记——被催后的修订质量增益减半（D.respond 读，赶工出来的
   * 修订补不回真核查）。返回案卷供回执引用；已结案无可催，返回 null。 */
  D.press = function (s, id) {
    var c = find(s, id);
    if (!c || c.closed || c.status === 'fulfilled') return null;
    c.pressed = true;
    c.dueAt = Math.min(c.dueAt, now(s) + 1);
    c.quality = Math.max(0, c.quality - 10);
    announce(s, c, '领导催办：限期收紧，办理转入赶工——工序质量下降，此后的修订质量增益减半');
    return c;
  };

  D.respond = function (s, id, opt, rec, fw) {
    var c = find(s, id);
    if (!c) return;
    /* 重要调整仍回原会议；复核已兑现事项不重议、不重领。 */
    if (c.meeting && c.ownerScope === scope(s) && c.status !== 'fulfilled' && opt.decide !== 'improper') {
      var ins0 = copy(c.meeting.proposal.ins);
      if (opt.factResult) ins0.values.caseFacts = copy(opt.factResult.caseFacts || fw && fw.caseFacts || ins0.values.caseFacts);
      var adjusted = copy(opt), keys = cfg().followPlans[c.violationKind];
      if (!adjusted.policy && keys && opt.decide !== 'procedural')
        adjusted.policy = {plan:keys[opt.decide === 'tradeoff' ? 1 : 0]};
      ins0.opts = [adjusted];
      var fresh = ST.svc.meeting.preview(s,{},ins0,adjusted,{except:c.id,
        approach:opt.decide === 'tradeoff' ? 'phased' : 'coordinate',
        position:opt.decide === 'procedural' ? 'defer' : 'support'});
      if (fresh) {
        fresh.rounds = c.meeting.rounds.concat([{at:now(s),result:fresh.result,sessions:copy(fresh.sessions)}]);
        fresh.supplements = c.meeting.supplements || [];
        c.meeting = fresh; c.closed = false; c.plan = adjusted.policy && adjusted.policy.plan || c.plan;
        c.factResult = opt.factResult ? copy(opt.factResult) : c.factResult;
        c.resultPol = opt.d.deferredPol != null ? opt.d.deferredPol : (opt.d.pol || 0);
        D.acceptMeeting(s,c);
        rec.caseId = id; rec.authority = c.status; rec.outcome = c.history[c.history.length - 1].text;
        alignFollow(s,c);
        return;
      }
    }
    c.lastFollowRing = Math.max(c.lastFollowRing || 0, fw && fw.ring || 1);
    var dk = opt.decide, same = c.ownerScope === scope(s);
    if (opt.factResult && same && dk !== 'improper') {
      var returned = c.status === 'returned', fulfilled = c.status === 'fulfilled';
      c.factResult = copy(opt.factResult);
      if (fulfilled) {
        // 复核既有成果不能再次兑现同一件事的政绩。
        announce(s,c,'前次成果结算保留；本轮只登记复核意见与新增待核事项');
      } else {
        if (c.factResult.status === 'verified') {
          c.resultPol = opt.d.deferredPol != null ? opt.d.deferredPol : (opt.d.pol || 0);
          c.originalPan = { pan:copy(ST.cfg.settle.panelDelta[opt.tier]),
            panW:copy(opt.d.panW),panSize:opt.d.panSize };
        }
        c.closed = false;
        var needsReview = returned || ST.svc.inst.roleOf(s) === 'C';
        if (returned) c.revisions = (c.revisions || 0) + 1;
        c.status = needsReview ? 'proposed' : c.factResult.status === 'pending' ? 'awaitingPermission' : 'implementing';
        c.dueAt = now(s) + (needsReview ? cfg().authorityDelay : 1);
        announce(s,c,needsReview ? '本轮核验意见已送主管审定，实际成果尚未兑现' :
          ST.content.scenarioFill.outcome(c.factResult, c.uid));
        alignFollow(s,c);
      }
      rec.caseId = id; rec.authority = c.status;
      rec.outcome = c.history[c.history.length - 1].text;
      return;
    }
    if (dk === 'improper') {
      c.priorStatus = c.status;
      c.followIssue = opt.advance ? 'unauthorized' : 'concealment';
      c.closed = false; c.status = 'irregular'; c.dueAt = now(s) + 2;
      announce(s, c, opt.advance ? '未获合法授权仍继续实施，原退件与责任记录保留'
        : '本次回复隐瞒待核材料，原办理事实保留，后续复核责任线索');
      alignFollow(s, c);
    } else if (c.status === 'returned' && same) {
      c.revisions = (c.revisions || 0) + 1;
      c.closed = false; c.status = 'proposed'; c.dueAt = now(s) + cfg().authorityDelay;
      /* 压的传导链（第四波）：被催后赶工修订，质量增益减半（25/15→12/6） */
      c.quality = Math.min(100, c.quality + (dk === 'accomplish' ? (c.pressed ? 12 : 25)
        : dk === 'tradeoff' ? (c.pressed ? 6 : 15) : 0));
      announce(s, c, '已提交补证与修订，等待主管重新审定');
      alignFollow(s, c);
    } else if (['awaitingPermission', 'shortfall', 'accountability'].indexOf(c.status) >= 0 && same) {
      if (dk === 'procedural') {
        c.remedy = 'submitted';
        announce(s, c, '补充条件与责任材料已报审，原授权边界和未办问题保留');
      } else {
        var keys = cfg().followPlans[c.violationKind] || ['data', 'dataStage'];
        if (c.plan === 'data' || c.plan === 'dataStage') keys = ['data', 'dataStage'];
        if (c.plan === 'superviseAll' || c.plan === 'superviseStage') keys = ['superviseAll', 'superviseStage'];
        c.executionPlan = keys[dk === 'tradeoff' ? 1 : 0];
        c.executionTier = opt.tier;
        c.resultPol = opt.d.deferredPol != null ? opt.d.deferredPol : (opt.d.pol || 0);
        /* 新回复不改变原案所属的业务成果类别，也不把机关内务变成发展成果。 */
        c.remedy = 'rescheduled'; c.started = false; c.factor = 1;
        c.closed = false; c.followIssue = '';
        c.status = ST.svc.inst.roleOf(s) === 'C' ? 'proposed' : 'implementing';
        /* 压的传导链（第四波）：被催后重拟安排，质量增益减半（20/10→10/5） */
        c.quality = Math.min(100, c.quality +
          (dk === 'accomplish' ? (c.pressed ? 10 : 20) : (c.pressed ? 5 : 10)));
        c.dueAt = now(s) + (c.status === 'proposed' ? cfg().authorityDelay : plan(c).delay);
        if (c.status === 'implementing') phaseApply(s, c, 1);
        announce(s, c, c.status === 'proposed'
          ? '已按补充条件重拟办理安排，送主管审定；原缺口和责任记录保留'
          : '已按实际资源重新安排合法办理，待新节点核验；原缺口和责任记录保留');
        alignFollow(s, c);
      }
    } else if (!same) {
      announce(s, c, '本人说明和原始资料已提交，原业务继续由原单位处理；责任待有权机关核定');
    }
    rec.caseId = id;
    rec.authority = c.status;
    if (c.history.length) rec.outcome = c.history[c.history.length - 1].text;
    var reply = (s.cvLog || []).filter(function (row) { return row.uid === rec.uid; })[0];
    if (reply) { reply.caseId = id; reply.outcome = rec.outcome; }
  };
  D.find = find;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
