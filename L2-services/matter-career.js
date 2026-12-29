/* 事务核心拆分文件：离任交接/高配人事/状态驱动生成 [MC-17]~[MC-19]。
 * 与 matter-core.js 同属 MC 命名空间，私有符号经 MC._i（下文 I）共享；
 * 加载顺序见 index.html（原 [MC] 区块序），勿单独调序。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  /* ===== [MC-17] 离任交接完整化 ===== */
  /* ---- 离任交接完整化 ---- */
  I.seatTenureKey = function seatTenureKey(profile) {
    return [profile.id, profile.title || '', profile.place || '', profile.line || '',
      profile.band || '', profile.standing ? 'standing' : '',
      profile.teamRole || '', profile.gaopei ? profile.gaopei.key : '',
      /* 同镇内设办公室互调画像 id 不变，任期/交接判定须认 inner */
      profile.inner || '', profile.deptName || '', profile.kind || '',
      profile.platformType || profile.platform || ''].join('|');
  }
  MC.recordHandover = function (core, prevProfile, nextProfile) {
    var month = Math.max(1, core.month || 1);
    var pp = MC.placeProfileFor(prevProfile, null, core && core.seed);
    var ownedProjects = (core.projects || []).filter(function (p) {
      return (p.status === 'active' || p.status === 'operating') &&
        MC.projectMatchesProfile(p, prevProfile); });
    /* 主官同时挂属地项目与综合条线项目时只按属地项目交接，
     * 同一份工作不双份认定。 */
    var leadershipProjects = ownedProjects.filter(function (p) { return p.leadership; });
    if (leadershipProjects.length) ownedProjects = leadershipProjects;
    var projects = ownedProjects.map(function (p) {
      var ri = function (v) {
        return Math.round(typeof v === 'number' && isFinite(v) ? v : 0);
      };
      return { id: p.id, name: p.name, impact: p.impact, progress: ri(p.progress),
        quality: ri(p.quality), debt: ri(p.debt), risk: ri(p.risk),
        support: ri(p.support), status: p.status,
        responsibility: p.responsibility,
        achievementCredited: Math.round((p.achievementCredited || 0) * 10) / 10 };
    });
    var backlog = I.openMatters(core).filter(function (m) {
      return !m.seatProfileId || m.seatProfileId === prevProfile.id; })
      .slice(0, 8).map(function (m) {
        return { id: m.id, title: m.originalTitle || m.title,
          status: m.status, deadlineMonth: m.deadlineMonth,
          deferrals: m.deferrals || 0 }; });
    var relations = [];
    if (core.team && core.team.members)
      relations = core.team.members.filter(function (m) { return !m.isPlayer; })
        .map(function (m) { return { title: m.title, name: m.name, relation: m.relation }; })
        .sort(function (a, b2) { return Math.abs(b2.relation) - Math.abs(a.relation); })
        .slice(0, 5);
    if (core.grassrootsCadres && core.grassrootsCadres.place === pp.place)
      relations = relations.concat(core.grassrootsCadres.cadres.map(function (c) {
        return { title: c.title, name: c.name, relation: c.relation }; })
        .sort(function (a, b2) { return Math.abs(b2.relation) - Math.abs(a.relation); })
        .slice(0, 3));
    var riskLevel = Math.round(core.ledgers.risk);
    var entitlement = projects.reduce(function (sum, p) {
      return sum + p.impact * 0.10 * p.responsibility * (p.quality / 70) *
        (p.status === 'operating' ? 1 : 0.55 + p.progress / 220);
    }, 0);
    /* 离任认定沿用离任岗位含金量：核心岗任内未核验完的影响，
     * 不因调离就按平调岗重新折算。 */
    entitlement = Math.round(entitlement * MC.postValueFactor(prevProfile) * 10) / 10;
    core.handoverSeq = (core.handoverSeq || 0) + 1;
    var highRisk = riskLevel >= 45 || projects.some(function (p) { return p.debt >= 50 || p.risk >= 50; }) ||
      backlog.length >= 5;
    var prevGaopei = MC.gaopeiFor ? MC.gaopeiFor(prevProfile) : null;
    var nextGaopei = nextProfile && MC.gaopeiFor ? MC.gaopeiFor(nextProfile) : null;
    var record = { id: 'handover-' + core.handoverSeq, month: month,
      fromTitle: prevProfile.title,
      fromPlace: prevGaopei ? prevGaopei.place : pp.place, fromBand: prevProfile.band,
      toTitle: nextProfile ? nextProfile.title : null,
      toPlace: nextProfile ? (nextGaopei ? nextGaopei.place :
        MC.placeProfileFor(nextProfile, null, core && core.seed).place) : null,
      projects: projects, backlog: backlog, relations: relations,
      riskLevel: riskLevel, entitlement: entitlement, paid: 0, highRisk: highRisk,
      followups: [
        { dueMonth: month, kind: 'confirm', done: false },
        { dueMonth: month + 3, kind: 'verify-1', done: false },
        { dueMonth: month + 6, kind: highRisk ? 'accountability' : 'verify-2', done: false }
      ] };
    core.handoverRecords = core.handoverRecords || [];
    core.handoverRecords.push(record);
    var shareText = projects.map(function (p) {
      return p.name + '责任份额' + Math.round(p.responsibility * 100) + '%'; }).join('、');
    MC.applyLedger(core, { source: 'handover-record',
      reason: '离任交接落账：' + pp.place + prevProfile.title + '离任，项目' +
        projects.length + '个（' + (shareText || '无在建项目') + '）、积压' +
        backlog.length + '件、风险账' + riskLevel + '，交接清单移交继任者',
      effects: { team: 0.3, risk: highRisk ? 0.5 : 0.1 },
      riskEntry: highRisk ? pp.place + '离任交接风险偏高，离任后回访核查' : null });
    return record;
  };
  /* 交接唯一口径（2026-12-20 双口径合并）：择岗落地换岗时先按
   * 快照认账（项目责任份额/积压/风险/关系，分期核验跟人）；项目
   * 实体跟部门由 advanceProjects 继任推进+折减核验。座位切换
   * 检测只作兜底，不重复记录。 */
  MC.noteTransfer = function (s, candidate, type) {
    if (!s || !s.core2 || !candidate) return null;
    var core = s.core2;
    if (!core.seatTenure || (core.seatTenure.servedMonths || 0) < 1) return null;
    var prevProfile = core.seatTenure.profile;
    if (!prevProfile || prevProfile.title === candidate.title &&
        (candidate.county || candidate.city || candidate.prov || '') ===
        (prevProfile.place || '')) return null;
    var nextProfile = { title: candidate.title, band: candidate.band,
      line: candidate.line || prevProfile.line,
      place: candidate.county || candidate.city || candidate.prov ||
        candidate.town || '' };
    var record = MC.recordHandover(core, prevProfile, nextProfile);
    core.handoverRecordedFor = { month: Math.max(1, core.month || 1),
      fromTitle: prevProfile.title, toTitle: candidate.title, type: type };
    return record;
  };
  /* 择岗落岗必办移交（wang 2026-12-22：择岗高于必办，调走不管旧事）：
   * 必办是旧座位恶化派生的堵门件，此前绑人——落岗同月议程/monthEvents
   * 不重建，旧必办继续堵新座位进月（buildAgenda 座位切换清理也漏
   * 同月派生、同属地换岗）。现落岗时（offers.apply，noteTransfer 快照
   * 之后、改岗之前）把全部未办必办随交接移交继任者：事项关闭并记
   * handedOverRequired、从当月议程与 monthEvents 摘除、记交接账
   * （ledger + 本月交接记录 requiredHandover 清单）。突发（interrupt）
   * 不在此列，仍按突发优先级处置。返回移交清单。 */
  MC.handoverRequiredOnTransfer = function (s, candidate) {
    if (!s || !s.core2) return [];
    var core = s.core2;
    var month = Math.max(1, core.month || 1);
    var handed = I.openMatters(core).filter(function (m) {
      return m.required && !m.interrupt;
    });
    if (!handed.length) return [];
    var list = handed.map(function (m) {
      return { id: m.id, title: m.originalTitle || m.title,
        reason: m.requiredReason || null };
    });
    handed.forEach(function (m) {
      m.handedOverRequired = { month: month,
        toTitle: candidate ? candidate.title : null };
      MC.transition(core, m, 'closed', '择岗落岗，旧座位必办移交继任者');
    });
    if (core.agenda) {
      var drop = function (ids) {
        return (ids || []).filter(function (id) {
          return !handed.some(function (m) { return m.id === id; });
        });
      };
      core.agenda.matterIds = drop(core.agenda.matterIds);
      if (core.agenda.requiredIds) core.agenda.requiredIds = drop(core.agenda.requiredIds);
    }
    if (s.monthEvents && s.monthEvents.items) {
      s.monthEvents.items = s.monthEvents.items.filter(function (it) {
        return !handed.some(function (m) { return m.id === it.matterId; });
      });
    }
    I.instancesCache.key = null; /* 实例缓存键不含事项状态，强制重建 */
    var records = core.handoverRecords || [];
    var record = records[records.length - 1];
    if (record && record.month === month) record.requiredHandover = list;
    MC.applyLedger(core, { source: 'handover-required',
      matterIds: list.map(function (x) { return x.id; }),
      reason: '离任交接：旧座位未办必办' + list.length + '件随交接移交继任者（' +
        list.map(function (x) { return x.title; }).join('、') +
        '），不堵新座位进月',
      effects: { team: 0.1 } });
    return list;
  };
  MC.createHandoverMatter = function (core, profile, record, followup, identityClass) {
    var month = Math.max(1, core.month || 1);
    var seedId = 'handover-' + record.id + '-' + followup.kind;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var proj = record.projects[0] || { name: record.fromPlace + '重点工作', progress: 0,
      quality: 55, debt: 0, risk: record.riskLevel, responsibility: 0.4 };
    var backlogRef = record.backlog[0] ? '「' + I.shortMatterTitle(record.backlog[0].title, 16) + '」' : '积压清单';
    var installment = followup.kind === 'verify-1' ? Math.round(record.entitlement * 0.4 * 10) / 10 :
      followup.kind === 'verify-2' || followup.kind === 'accountability' ?
      Math.round((record.entitlement - record.paid) * 10) / 10 : 0;
    /* 正文上屏一律取整：record 可能来自旧存档/其他路径，项目
     * progress/quality/debt/risk 与风险账未必已在 recordHandover
     * 取整，裸拼会把浮点原样印进交接正文。 */
    var rInt = function (v) {
      return Math.round(typeof v === 'number' && isFinite(v) ? v : 0);
    };
    var projProgress = rInt(proj.progress), projQuality = rInt(proj.quality),
      projDebt = rInt(proj.debt), projRisk = rInt(proj.risk),
      riskLevelText = rInt(record.riskLevel),
      sharePct = rInt((proj.responsibility || 0) * 100),
      installmentText = Math.round(installment * 10) / 10;
    var titles = { confirm: '离任交接：项目与积压清单确认',
      'verify-1': '离任回访：项目运营核验（一期认定）',
      'verify-2': '离任回访：项目运营核验（二期认定）',
      accountability: '离任回访：责任核查与二期认定' };
    var bodies = {
      confirm: '你已离开' + record.fromPlace + record.fromTitle + '岗位。交接清单报到新岗位：' +
        record.projects.length + '个项目（' + proj.name + '进度' + projProgress + '%、质量' +
        projQuality + '、债务' + projDebt + '，你的责任份额' +
        sharePct + '%）、积压' + record.backlog.length +
        '件含' + backlogRef + '、风险账' + riskLevelText +
        '。清单确认后责任份额落账，离任后分期核验认定。期限本月内。',
      'verify-1': record.fromPlace + '继任者与上级核验组来函：《' + proj.name + '》离任时进度' +
        projProgress + '%，现已运营核验一期，你的责任份额' +
        sharePct + '%对应政绩认定' + installmentText +
        '。核验材料要你确认，积压' + backlogRef + '处置情况一并附后。期限本月内。',
      'verify-2': record.fromPlace + '项目运营核验二期：《' + proj.name + '》质量与群众支持已复核，' +
        '你的责任份额对应剩余政绩认定' + installmentText +
        '。确认后离任政绩结清，' + backlogRef + '等积压处置结果归档。期限本月内。',
      accountability: record.fromPlace + '离任回访核查：《' + proj.name + '》债务' + projDebt +
        '、风险' + projRisk + '，' + backlogRef + '等积压被上级点名。你的责任份额' +
        sharePct + '%，二期认定' + installmentText +
        '与责任核查挂钩：认账整改可保留认定，推责要追扣。期限本月内。'
    };
    var matter = MC.createMatter(core, {
      seedId: seedId, title: titles[followup.kind], body: bodies[followup.kind],
      source: 'handover-' + followup.kind, identityClass: identityClass || 'line',
      channel: 'handover', kind: 'matter', weight: 2,
      urgency: 94, impact: 72, seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'handover-' + followup.kind,
      attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
      place: record.fromPlace,
      actors: [{ role: 'successor', name: record.fromPlace + '继任者' },
        { role: 'inspector', name: '上级核验组' }],
      context: { object: proj.name, opponent: record.fromPlace + '继任者',
        resource: '责任份额与政绩认定', sticking: backlogRef + '等积压处置',
        deadlineText: '本月内', decisionObject: '交接责任怎么认', form: followup.kind },
      handover: { recordId: record.id, kind: followup.kind,
        fromPlace: record.fromPlace, fromTitle: record.fromTitle,
        projectName: proj.name, installment: installment },
      options: [
        { label: followup.kind === 'confirm' ? '逐项确认清单，责任份额落账' :
            '确认核验材料，认领责任份额与认定',
          strategy: 'robust', effects: { perf: 88, trust: 2, team: 1, rep: 2, risk: -2 } },
        { label: followup.kind === 'confirm' ? '清单只签项目，积压责任推给继任者' :
            '争功推责：认定要足额，问题是继任者的',
          strategy: 'aggressive', effects: { perf: 74, trust: 0, team: -3, rep: -2, risk: 4 } },
        { label: '与继任者共同确认，问题分担整改',
          strategy: 'harmonious', effects: { perf: 80, trust: 1, team: 3, rep: 1, risk: 0 } },
        { label: '先不确认，等新岗位忙过这阵',
          strategy: 'delay', effects: { perf: 46, trust: -2, team: -1, rep: -3, risk: 6,
            riskEntry: record.fromPlace + '离任交接回访拖延' } }
      ]
    });
    followup.done = true; followup.matterId = matter.id;
    I.recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
      seedLine: profile.line, fresh: true, channel: 'handover' });
    return matter;
  };
  /* 座位切换检测：新座位首月生成交接记录（快照在项目改名、班子
   * 重建之前），到期回访事项进入新座位收件箱。同月内座位口径
   * 试探不触发，任职满1个月后切换才交接。 */
  MC.detectSeatSwitch = function (core, profile) {
    var month = Math.max(1, core.month || 1);
    var key = I.seatTenureKey(profile);
    var tenure = core.seatTenure;
    if (!tenure) {
      core.seatTenure = { key: key, profile: I.clone(profile), sinceMonth: month,
        lastServedMonth: month, servedMonths: 1 };
      return null;
    }
    if (tenure.key === key) {
      if (tenure.lastServedMonth !== month) {
        tenure.lastServedMonth = month; tenure.servedMonths += 1;
        tenure.profile = I.clone(profile);
      }
      return null;
    }
    var record = null;
    /* 择岗落地时已快照交接（MC.noteTransfer）的，不重复记录。 */
    var already = core.handoverRecordedFor &&
      core.handoverRecordedFor.month >= month - 1 &&
      core.handoverRecordedFor.fromTitle === tenure.profile.title;
    if (!already && month > tenure.sinceMonth && tenure.servedMonths >= 1)
      record = MC.recordHandover(core, tenure.profile, profile);
    core.seatTenure = { key: key, profile: I.clone(profile), sinceMonth: month,
      lastServedMonth: month, servedMonths: 1 };
    return record;
  };
  MC.ensureHandoverSupply = function (core, profile, identityClass) {
    var month = Math.max(1, core.month || 1);
    var created = [];
    (core.handoverRecords || []).forEach(function (record) {
      record.followups.forEach(function (f) {
        if (!f.done && f.dueMonth <= month) {
          var m = MC.createHandoverMatter(core, profile, record, f, identityClass);
          if (m) created.push(m);
        }
      });
    });
    return created;
  };

  /* 三类事项亲自定案后的入账钩子：干部关系账、交接分期认定与
   * 追责、诱惑收益与暴露风险、非条线红线账。政绩只经核验认定
   * 入账（long-term-verified / 追扣 clawback），不给点击政绩。 */
  MC.afterChannelResolve = function (core, matter, option) {
    if (matter.stateDriven) {
      var sdw = I.stateDriven(core), ref = matter.stateDriven.stateRef || {};
      var strategy = option && option.strategy;
      /* 债务余额只认亲自定案；交办处置不改债务账（回报再定）。 */
      if (ref.debtId && !(option && option.dispositionOnly)) {
        var debt = sdw.debts.filter(function (d) { return d.id === ref.debtId; })[0];
        if (debt) {
          /* 金额保留一位小数：处置后余额真实变化，不再每轮都是
           * 同一个整数亿、同题复演（县委书记重复率主因之一）。 */
          if (strategy === 'robust') { debt.amount = Math.round(debt.amount * 0.45 * 10) / 10; debt.dueMonth = core.month + 9; }
          else if (strategy === 'aggressive') { debt.amount = Math.round(debt.amount * 0.7 * 10) / 10; debt.dueMonth = core.month + 4; }
          else if (strategy === 'harmonious') { debt.amount = Math.round(debt.amount * 0.6 * 10) / 10; debt.dueMonth = core.month + 7; }
          else { debt.amount = Math.round(debt.amount * 1.08 * 10) / 10; debt.dueMonth = core.month + 3; debt.rolled += 1; }
          debt.rounds = (debt.rounds || 0) + 1;
        }
      }
      if (matter.stateDriven.npc) {
        var npc = matter.stateDriven.npc;
        /* NPC 关系单次记账（审计4）：此前 options.teamEffects 与
         * 这里各记一遍（robust +2+2）。teamEffects 已从 NPC 选项
         * 移除，这里是唯一记账点；交办处置也记关系，幅度减半。 */
        var delta = option && option.dispositionOnly ?
          (strategy === 'aggressive' ? -2 : strategy === 'delay' ? -1 : 1) :
          strategy === 'robust' ? 2 : strategy === 'harmonious' ? 3 :
          strategy === 'aggressive' ? -4 : -2;
        if (npc.role && core.team) MC.adjustRelation(core, npc.role, delta,
          matter.title + '处置', matter);
        if (npc.cadreId && core.grassrootsCadres &&
            core.grassrootsCadres.key === npc.rosterKey) {
          var cadre = core.grassrootsCadres.cadres.filter(function (c) {
            return c.id === npc.cadreId; })[0];
          if (cadre) {
            cadre.relation = I.clamp(cadre.relation + MC.relationDelta(cadre.relation, delta * 2), -50, 50);
            cadre.cooperation = I.clamp(cadre.cooperation +
              (strategy === 'delay' ? -6 : strategy === 'aggressive' ? -3 : 5), 0, 100);
            cadre.log.push({ month: core.month, action: npc.action, strategy: strategy });
          }
        }
        if (npc.action === 'grab' || npc.action === 'claim') {
          var proj = I.stateProjectsFor(core, core.seatProfile ||
            MC.seatProfileFor(core.seatProfileId))[0];
          if (proj) proj.momentum = I.clamp(proj.momentum +
            (strategy === 'delay' ? -4 : strategy === 'aggressive' ? -2 : 4), 0, 100);
        }
      }
    }
    if (!matter || !option) return;
    var month = Math.max(1, core.month || 1);
    var strategy = option.strategy || 'robust';
    if (matter.grassroots && core.grassrootsCadres &&
        core.grassrootsCadres.key === matter.grassroots.rosterKey) {
      var cadre = core.grassrootsCadres.cadres.filter(function (c) {
        return c.id === matter.grassroots.cadreId; })[0];
      if (cadre) {
        var relDelta = option.dispositionOnly ?
          (strategy === 'aggressive' ? -3 : strategy === 'delay' ? -2 : 2) :
          ({ robust: 4, harmonious: 6, aggressive: -6, delay: -4 }[strategy] || 0);
        relDelta = MC.relationDelta(cadre.relation, relDelta);
        cadre.relation = I.clamp(cadre.relation + relDelta, -50, 50);
        if (matter.grassroots.form === 'assessment')
          cadre.assessment = I.clamp(cadre.assessment +
            (strategy === 'robust' ? 5 : strategy === 'aggressive' ? -3 : strategy === 'delay' ? -4 : 2), 0, 100);
        if (matter.grassroots.form === 'project-coop')
          cadre.cooperation = I.clamp(cadre.cooperation +
            (strategy === 'robust' || strategy === 'harmonious' ? 6 : strategy === 'aggressive' ? -8 : -5), 0, 100);
        if (matter.grassroots.form === 'election' && strategy !== 'delay')
          cadre.termLeft = strategy === 'aggressive' ? Math.max(cadre.termLeft, 36) : 60;
        cadre.log.push({ month: month, form: matter.grassroots.form,
          strategy: strategy, relationDelta: relDelta, relation: cadre.relation });
        MC.applyLedger(core, { matterId: matter.id, source: 'grassroots-relation',
          reason: cadre.title + cadre.name + '关系账：' + option.label +
            '，关系' + (relDelta >= 0 ? '+' : '') + relDelta + '至' + cadre.relation,
          effects: { team: relDelta * 0.05 } });
      }
    }
    if (matter.handover && !option.dispositionOnly) {
      var record = (core.handoverRecords || []).filter(function (r) {
        return r.id === matter.handover.recordId; })[0];
      var installment = matter.handover.installment || 0;
      if (record && installment > 0) {
        var factor = strategy === 'robust' ? 1 : strategy === 'harmonious' ? 0.9 :
          strategy === 'aggressive' ? 0.5 : 0;
        var amount = Math.round(installment * factor * 10) / 10;
        if (amount > 0) {
          record.paid = Math.round((record.paid + amount) * 10) / 10;
          MC.applyLedger(core, { matterId: matter.id, source: 'handover-verification',
            reason: '离任政绩分期认定：' + record.fromPlace + '《' +
              matter.handover.projectName + '》运营核验，责任份额认定' + amount,
            achievement: { amount: amount, kind: 'long-term-verified',
              projectId: record.projects[0] && record.projects[0].id,
              account: 'leadership' } });
        }
        if (strategy === 'aggressive' || strategy === 'delay') {
          var claw = Math.min(1.5, Math.round(installment * 0.3 * 10) / 10);
          if (claw > 0 && core.ledgers.achievement > 0)
            MC.applyLedger(core, { matterId: matter.id, source: 'handover-accountability',
              reason: '离任回访' + (strategy === 'delay' ? '拖延确认' : '争功推责') +
                '：' + record.fromPlace + '责任核查追扣政绩' + claw,
              effects: { trust: -0.6, rep: -0.6, risk: 0.8 },
              achievement: { amount: -claw, kind: 'project-failed-clawback',
                projectId: record.projects[0] && record.projects[0].id,
                account: 'leadership' },
              riskEntry: record.fromPlace + '离任责任核查未闭环' });
        }
      } else if (record && matter.handover.kind === 'confirm') {
        MC.applyLedger(core, { matterId: matter.id, source: 'handover-confirm',
          reason: '离任交接清单确认：' + record.fromPlace + record.fromTitle +
            '项目与积压责任份额落账，认定总额' + record.entitlement + '分期核验',
          effects: { team: strategy === 'delay' ? -0.4 : 0.3,
            risk: strategy === 'aggressive' ? 0.5 : strategy === 'delay' ? 0.6 : -0.2 },
          riskEntry: strategy === 'delay' ? record.fromPlace + '交接清单未确认' : null });
      }
    }
    if (matter.nonLine) {
      var cat = matter.nonLine.category;
      core.redlineLog = core.redlineLog || [];
      if (option.redline) {
        core.redlineLog.push({ month: month, category: cat, title: matter.title,
          label: option.label });
        MC.applyLedger(core, { matterId: matter.id, source: 'nonline-redline',
          reason: I.NONLINE_LABELS[cat] + '红线入账：' + option.label,
          effects: { risk: 1.2 }, riskEntry: matter.title + '触碰红线' });
      }
      /* 处分事实入队（审计阻断2）：人事红线（定关系人/力推自己人/
       * 考察走过场）与危机强推（先定性停职/压舆情/一刀切/先抓人）
       * 是已发生的违规行为，直接生成可核查事实；诱惑接受要等暴露
       * 查实才生成（见 processConsequences），未暴露不凭风险定罪。
       * 站队/考察谈话/组织安抚的强硬表态不是违纪，不生成事实。 */
      if (!option.dispositionOnly && strategy === 'aggressive' &&
          cat === 'personnel' && matter.nonLine.kind === 'candidate') {
        MC.queueDisciplineFact(core, {
          uid: 'fact:personnel-redline:' + matter.id, nature: 'style',
          points: 10, proven: true, mitigable: false,
          note: '违规用人：' + matter.title + '，' + option.label });
      }
      if (!option.dispositionOnly && strategy === 'aggressive' && cat === 'pleading') {
        /* 说情收钱（赞助经费类）是廉政事实：实际收取金额入非法
         * 所得并记事实 amount，累计达司法门槛可移送；无金钱说情
         * 只记作风事实，不虚构金额。 */
        var pleadAmount = MC.temptationAmount(core, matter);
        if (pleadAmount > 0)
          MC.queueIllegalGain(core, { uid: 'gain:pleading:' + matter.id,
            amount: pleadAmount,
            note: '说情收取好处·' + matter.title });
        MC.queueDisciplineFact(core, {
          uid: 'fact:pleading-redline:' + matter.id,
          nature: pleadAmount > 0 ? 'integrity' : 'style',
          points: 8, proven: true, mitigable: false,
          amount: pleadAmount > 0 ? pleadAmount : undefined,
          criminal: pleadAmount >= MC.CRIMINAL_AMOUNT,
          note: '接受说情违规办事：' + matter.title + '，' + option.label +
            (pleadAmount > 0 ? '，收取好处' + I.amountText(pleadAmount) : '') });
      }
      if (!option.dispositionOnly && strategy === 'aggressive' && cat === 'crisis') {
        MC.queueDisciplineFact(core, {
          uid: 'fact:crisis-force:' + matter.id, nature: 'duty',
          points: 6, proven: true, mitigable: true,
          note: '危机处置强推：' + matter.title + '，' + option.label });
      }
      if (cat === 'temptation') {
        var activeProject = (core.projects || []).filter(function (p) {
          return p.status === 'active'; })[0];
        if (strategy === 'aggressive') {
          /* 真实收益：实际收取金额入非法所得（短期撑体面）+ 项目
           * 节点提前、关系顺畅；真实风险：暴露概率随接受次数上升，
           * 3个月后核查到期结算，暴露事实带金额进司法累计。 */
          core.temptationAccepted = (core.temptationAccepted || 0) + 1;
          var gainAmount = MC.temptationAmount(core, matter);
          if (gainAmount > 0)
            MC.queueIllegalGain(core, { uid: 'gain:temptation:' + matter.id,
              amount: gainAmount,
              note: '围猎收取好处·' + matter.title });
          if (activeProject) {
            activeProject.momentum = I.clamp(activeProject.momentum + 6, 0, 100);
            activeProject.progress = I.clamp(activeProject.progress + 1, 0, 100);
          }
          MC.applyLedger(core, { matterId: matter.id, source: 'nonline-temptation-gain',
            reason: '接受围猎好处' +
              (gainAmount > 0 ? '：收取' + I.amountText(gainAmount) + '，' : '：') +
              '项目节点提前、关系顺畅，风险账同步记入',
            effects: { team: 0.8, trust: 0.3, risk: 1 },
            riskEntry: '围猎好处已接受，核查风险未闭环' });
          MC.scheduleConsequence(core, { originMatterId: matter.id,
            kind: 'temptation-exposure', dueMonth: month + 3,
            payload: { nonLineExposure: { matterId: matter.id, title: matter.title,
              projectId: activeProject && activeProject.id,
              amount: gainAmount,
              acceptedCount: core.temptationAccepted } } });
        } else if (strategy === 'robust') {
          if (activeProject)
            activeProject.momentum = I.clamp(activeProject.momentum - 3, 0, 100);
          MC.applyLedger(core, { matterId: matter.id, source: 'nonline-temptation-refuse',
            reason: '拒绝围猎并留痕：项目配合受影响，廉洁账记入',
            effects: { trust: 0.6, team: -0.4, risk: -0.6 } });
        } else if (strategy === 'harmonious') {
          MC.scheduleConsequence(core, { originMatterId: matter.id,
            kind: 'temptation-exposure', dueMonth: month + 4,
            payload: { nonLineExposure: { matterId: matter.id, title: matter.title,
              acceptedCount: 0, soft: true } } });
          MC.applyLedger(core, { matterId: matter.id, source: 'nonline-temptation-soft',
            reason: '婉拒围猎未报告：人情账留尾巴',
            effects: { team: 0.3, risk: 0.4 },
            riskEntry: '围猎婉拒未报告，人情账未清' });
        }
      } else {
        MC.applyLedger(core, { matterId: matter.id, source: 'nonline-' + cat,
          reason: I.NONLINE_LABELS[cat] + '定案：' + option.label,
          effects: { risk: strategy === 'delay' ? 0.5 : strategy === 'robust' ? -0.3 : 0.1 },
          riskEntry: strategy === 'delay' ? matter.title + '拖延未定' : null });
        /* 浅层人事政治落账：考察谈话/组织安抚/站队风声的处置写入
         * politics 账并直接动信任（评分人脉项）与班子关系；深层
         * 提名竞争/圈子经营留横向章节，读此账即可。 */
        var politicsKind = matter.nonLine.kind;
        if (cat === 'personnel' &&
            ['inspection-talk', 'org-comfort', 'stance-rumor'].indexOf(politicsKind) >= 0 &&
            !option.dispositionOnly) {
          core.politics = core.politics || { log: [], stance: 'none',
            lastTalkMonth: 0, comfortCount: 0 };
          var trustDelta = strategy === 'robust' ? 0.8 :
            strategy === 'harmonious' ? 0.4 :
            strategy === 'aggressive' ? -0.6 : -0.4;
          if (politicsKind === 'inspection-talk') core.politics.lastTalkMonth = month;
          if (politicsKind === 'org-comfort') core.politics.comfortCount += 1;
          if (politicsKind === 'stance-rumor')
            core.politics.stance = strategy === 'aggressive' ? 'aligned' :
              strategy === 'robust' ? 'neutral' : 'hedging';
          core.politics.log.push({ month: month, kind: politicsKind,
            strategy: strategy, title: matter.title });
          MC.applyLedger(core, { matterId: matter.id, source: 'personnel-politics',
            reason: '人事事项处置：' + option.label + '，组织印象与班子关系入账',
            effects: { trust: trustDelta,
              team: strategy === 'aggressive' ? -0.5 : strategy === 'delay' ? -0.3 : 0.3 } });
        }
      }
    }
  };

  /* ===== [MC-18] 高配纵向双重身份 ===== */
  /* ---- 高配纵向双重身份 ----
   * 上级班子席位+下级主官：双重会议（上级投票、下级主持）、
   * 资源倾斜与避嫌、双重考核双账。常委高配收件箱8格=上级3/
   * 下级3/交叉2；副职高配分管收窄主抓属地=上级2/下级4/交叉2，
   * 注意力4不变。政绩：上级项目走班子账，下级
   * 项目走属地账（line account）。 */
  I.GAOPEI_CROSS_POOL = [
    { kind: 'tilt', title: '{place}多分一份盘子，{peers}盯着', object: '资源倾斜',
      body: '上级盘子切分方案里{place}比公式多分一份，{peers}已经放话：高配书记在班子里，好处都让{place}占了。纪委书记提醒，倾斜要有明账。',
      robust: '按公式分，{place}缺口用项目绩效单独争取并公开', aggressive: '坚持多分，理由是{place}承担试点任务',
      harmonious: '多分的一份拆给困难下级，{place}保基本盘', delay: '盘子先冻结，等风声过了再分' },
    { kind: 'avoid', title: '涉{place}议题要不要回避', object: '避嫌回避',
      body: '{upperMeeting}要议{place}的项目与资金，你既是汇报人又是投票人。{upperSec}问你：回避还是参加表决，程序上要留痕。',
      robust: '汇报后回避表决，意见书面留痕', aggressive: '全程参加并力主通过，责任我担',
      harmonious: '参加讨论不投票，结论服从集体', delay: '议题撤下，改由分管领导汇报' },
    { kind: 'double-assess', title: '双重考核两本账撞车', object: '双重考核',
      body: '{place}考核排名靠后，上级班子责任考核又要你牵头整改同类问题。{upperSec}说：自己辖区先过关，才有资格督别人。',
      robust: '{place}先整改并公开进度，再牵头督其他下级', aggressive: '先督别人，{place}问题内部消化',
      harmonious: '两本账合并整改，节点同步公开', delay: '考核先应付，整改下季再说' },
    { kind: 'blame', title: '{place}出事，上级会上先挨批', object: '辖区问责',
      body: '{place}安全生产事故被上级通报，{upperMeeting}上{upperSec}先点你的名：高配不是护身符，辖区责任与班子责任一起算。',
      robust: '会上认账，报整改与问责清单，班子责任一并担', aggressive: '只报企业与局长责任，班子层面不提',
      harmonious: '先处置事故，责任待调查报告', delay: '等调查报告出来再表态' },
    { kind: 'peers', title: '{peers}联名反映分配不公', object: '分配公平',
      body: '{peers}联名给{upperSec}写信：指标、资金、试点都往{place}倾斜，高配书记既当运动员又当裁判员。',
      robust: '请纪委与财政公开分配账目，倾斜项逐项说明', aggressive: '查是谁牵头联名的，考核时算账',
      harmonious: '开座谈会听意见，下轮分配公式微调', delay: '信先压着，不回应' },
    { kind: 'pilot', title: '上级试点压给{place}', object: '改革试点',
      body: '{upperSec}把改革试点压给{place}：高配书记牵头，成了是全域经验，败了两本账一起扣。{lowerHead}说基层负担已经很重。',
      robust: '接试点但要编制与资金配套，节点公开', aggressive: '全盘接下并加码，抢全域第一',
      harmonious: '先在{place}一个片区试，见效再扩', delay: '推说条件不成熟，请其他下级先试' },
    { kind: 'signal', title: '高配信号与人事风声', object: '人事信号',
      body: '组织部门考察组到了{place}，干部们都在传：高配是晋升跳板，你要走了。{lowerHead}试探问下一步安排，班子人心浮动。',
      robust: '稳住班子：任期工作清单公开，不谈个人去向', aggressive: '借风声压不同意见：谁配合谁有前途',
      harmonious: '逐个谈话稳人心，项目节点不变', delay: '不回应，风声自己会散' },
    { kind: 'quota', title: '指标切分：{place}排第几', object: '指标排序',
      body: '用地与能耗指标切分，{place}项目排第三，{peers}说排第一才配高配的脸面，财政说公式不能为一家改。',
      robust: '按成熟度排序，{place}第三就第三，理由公开', aggressive: '把{place}提到第一，公式作例外处理',
      harmonious: '{place}与困难下级各让一半指标', delay: '指标先冻结，下月再切分' },
    { kind: 'inspect', title: '上级督查先查{place}', object: '督查顺序',
      body: '上级督查组名单里{place}排第一，{upperSec}说高配辖区要经得起先查。{lowerHead}担心查出问题双账一起扣。',
      robust: '主动交问题清单，边督边改', aggressive: '统一口径，问题先内部消化',
      harmonious: '先自查整改，再迎督查', delay: '申请督查顺序往后排' },
    { kind: 'cadre', title: '{place}干部交流与上级安排', object: '干部交流',
      body: '上级组织部要从{place}交流两个骨干到其他下级，{lowerHead}不愿放人，你在上级班子里投过赞成票。',
      robust: '服从交流，{place}补位人选同步报批', aggressive: '在班子里翻案，骨干一个不放',
      harmonious: '先交流一个，另一个等项目节点过后', delay: '拖着不办手续' }
  ];
  I.GAOPEI_VICE_CROSS_POOL = [
    { kind: 'vice-portfolio-time', title: '{lightPortfolio}与{place}抢同一周', object: '分管与属地冲突',
      body: '你收窄后只挂{lightPortfolio}，本周上级要你牵头调度，{place}常委会又要定重大项目。两边都说等不起，{upperHead}问你先顾哪头。',
      robust: '属地项目先定，{lightPortfolio}调度改书面并请分管副职代会', aggressive: '先顾上级调度，{place}常委会推迟一周',
      harmonious: '上午属地定项目，下午调度，两边节点都公开', delay: '两边都先拖，等{upperHead}明确排序' },
    { kind: 'vice-portfolio-resource', title: '{lightPortfolio}资源先给谁', object: '资源排序冲突',
      body: '{lightPortfolio}的指标与资金就一份，{place}园区想要，其他下级也想要。你既是分管副职又是{place}书记，给谁都被说偏心。',
      robust: '按成熟度公开排序，{place}不占先，理由留痕', aggressive: '先给{place}，理由是属地承担试点',
      harmonious: '指标拆两份，{place}保基本盘', delay: '资源先冻结，等考核口径明确' },
    { kind: 'vice-portfolio-blame', title: '{lightPortfolio}出问题，属地也受牵连', object: '分管问责',
      body: '{lightPortfolio}被上级通报，你在{upperMeeting}上先挨批；{place}干部私下说书记精力被分管口占了，属地项目节点已经滑了。',
      robust: '会上认分管责任，属地节点同步补位清单公开', aggressive: '只报承办部门责任，属地节点不提',
      harmonious: '分管整改与属地补位合并排期', delay: '等通报正式文件再表态' }
  ];
  I.GAOPEI_UPPER_POOL = [
    { kind: 'upper-agenda', title: '上级议题排期要你表态', object: '上级议程',
      body: '下次{upperMeeting}议题排了七个，你的{place}议题与分管领导的议题撞期，只能先上一个。',
      robust: '按风险与期限排序，谁急谁先上', aggressive: '坚持{place}议题先上',
      harmonious: '两个议题各缩一半同会上', delay: '都往后放，等材料成熟' },
    { kind: 'upper-member', title: '班子成员来谈分工配合', object: '班子配合',
      body: '班子成员说上次会议决定有两项要{place}配合试点，配合占辖区人手，不配合下次议题他不松口。',
      robust: '定配合清单与时限，互相留痕', aggressive: '回绝额外配合，各管各的辖区',
      harmonious: '先配合最急一项，其余排队', delay: '先答应，排期以后再说' },
    { kind: 'upper-talk', title: '{upperSec}交办班子谈话', object: '班子谈话',
      body: '{upperSec}交办你找一位常委谈谈：会上意见对立传到下级，谈不拢下次议题更难过。',
      robust: '先听诉求再谈分工，谈完向{upperSec}回报', aggressive: '直接传达决定，要求服从大局',
      harmonious: '先缓和关系，再谈正事', delay: '等对方气消了再谈' },
    { kind: 'upper-stand', title: '班子成员请你站台', object: '调研站台',
      body: '班子成员下基层调研请你同行，你的高配身份能压住下级。去了要表态，不去显得班子不团结。',
      robust: '同行但只谈自己辖区经验，不替他背书', aggressive: '拒绝站台，各管各的',
      harmonious: '派{lowerHead}陪同，自己电话表态', delay: '先答应，临行再找理由推掉' },
    { kind: 'upper-vote', title: '上级表决前夜的票数', object: '表决经营',
      body: '明天{upperMeeting}表决全域盘子方案，你的一票很关键，两个常委轮流来谈条件。',
      robust: '按方案本身判断，条件写进纪要再投票', aggressive: '拿票换{place}倾斜，私下成交',
      harmonious: '支持附条件通过，条件公开', delay: '请假缺席，避开这一票' },
    { kind: 'upper-supervise', title: '上级分工督办到期', object: '分工督办',
      body: '你在上级班子的分工督办到期，承办部门报完成，纪委说核查对不上，{upperSec}等你回报。',
      robust: '亲自核查，属实才向{upperSec}回报', aggressive: '通报假完成并问责',
      harmonious: '先整改，核查后回报', delay: '按部门报告先回报' }
  ];
  I.GAOPEI_VICE_LOWER_POOL = [
    { kind: 'vice-check', title: '{lowerHead}不敢反对书记方案', object: '制衡失效',
      body: '{place}常委会上{lowerHead}对你的方案全程附和，私下却跟副职说：书记是副市长级，谁敢反对。制衡没了，决策风险全压你一人。',
      robust: '主动请{lowerHead}提不同意见，写进纪要再表决', aggressive: '附和就好，效率优先直接定',
      harmonious: '会前先听政府意见，会上再定', delay: '方案先压着，等意见自然冒出来' },
    { kind: 'vice-bypass', title: '部门绕过{lowerHead}直接请示你', object: '越级请示',
      body: '{place}几个局长绕过{lowerHead}直接来请示资金，理由是书记在上级班子里说话管用。{lowerHead}已经知道，脸色不好看。',
      robust: '请示退回政府程序，资金排序由{lowerHead}牵头', aggressive: '直接批了，效率就是政绩',
      harmonious: '先听汇报，决定走政府常务会', delay: '请示先放着，等两边自己谈拢' },
    { kind: 'vice-blame', title: '出了事{lowerHead}说书记定的', object: '责任边界',
      body: '{place}项目出问题，{lowerHead}在上级调研时说：这是书记定的方案，政府只是执行。你的副职身份让责任边界全糊了。',
      robust: '当场划清：方向书记定、执行政府担，纪要公开', aggressive: '把责任全推给政府执行不力',
      harmonious: '书记政府共同认账，整改清单分工', delay: '先不表态，等调查结论' },
    { kind: 'vice-signal', title: '干部只认书记不认{lowerHead}', object: '权威失衡',
      body: '{place}干部汇报工作先看你的脸色，{lowerHead}主持的政府常务会经常凑不齐人。副职高配把政府权威压没了。',
      robust: '公开支持{lowerHead}主持政府工作，书记不插手日常', aggressive: '顺势收权，政府事项一律报书记',
      harmonious: '书记县长分工清单上墙，各管一段', delay: '维持现状，效率优先' }
  ];
  I.gaopeiText = function gaopeiText(text, g) {
    return String(text).replace(/\{(\w+)\}/g, function (_, k) { return g[k] || ''; });
  }
  I.createGaopeiMatter = function createGaopeiMatter(core, profile, g, item, identityClass, seq) {
    var month = Math.max(1, core.month || 1);
    var seedId = 'gaopei-' + g.key + '-' + identityClass + '-' + item.kind + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var team = MC.ensureTeam(core, profile);
    var others = team.members.filter(function (m) { return !m.isPlayer; });
    var member = others[(month + seq * 3) % others.length];
    var chairRole = g.bureau ? 'chairman' : g.standing ? 'secretary' : 'head';
    var matter = MC.createMatter(core, {
      seedId: seedId, title: I.gaopeiText(item.title, g), body: I.gaopeiText(item.body, g) + '期限本月内。',
      source: identityClass === 'cross' ? 'team-cross' : identityClass === 'team' ? 'team-gaopei-upper' : 'team-gaopei-lower',
      identityClass: identityClass, dualRole: g.role, gaopeiKey: g.key,
      kind: 'matter', weight: 2, urgency: 80 + Math.floor(I.hash(seedId) * 12),
      impact: 70 + Math.floor(I.hash(seedId + 'i') * 18), seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: identityClass === 'cross' ? 'team-cross' : 'team-gaopei',
      attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: I.memberLabel(member) }],
      context: { object: item.object, opponent: I.memberLabel(member), resource: '上级盘子与辖区政绩',
        sticking: '双重身份的责任与避嫌', deadlineText: '本月内', decisionObject: item.object + '怎么定' },
      team: { kind: item.kind, memberRole: member.role, allyRole: chairRole },
      options: I.dualMatterOptions(item.object, I.gaopeiText(item.robust, g), I.gaopeiText(item.aggressive, g),
        I.gaopeiText(item.harmonious, g), I.gaopeiText(item.delay, g), member.role, chairRole)
    });
    I.recordRepetition(core, matter);
    return matter;
  }
  MC.ensureGaopeiSupply = function (core, profile) {
    var g = MC.gaopeiFor(profile);
    if (!g) return [];
    var team = MC.ensureTeam(core, profile);
    var month = Math.max(1, core.month || 1);
    /* 双账项目：上级班子项目走班子账，下级属地项目走属地账。 */
    MC.ensureLeadershipProjects(core, profile);
    var lowerProfile = MC.seatProfileFor({ line: 'party-lead', band: g.lowerBand, kind: 'chief',
      scope: 'committee', sys: 'party',
      /* 临江下级座位就是省委书记座位，不能再带高配标题，
       * 否则 teamKind 又认回中央、上级项目被写成属地账。 */
      title: g.bureau ? '省委书记' : g.lowerTitle });
    MC.ensureLeadershipProjects(core, lowerProfile).forEach(function (p) {
      p.achievementAccount = 'line'; p.gaopeiLower = true;
      if (g.bureau) p.name = p.name.replace('临湖省', '临江省');
      /* 双账不是双份政绩：注意力分给上级班子，下级项目责任份额
       * 低于专职书记 0.45；常委高配取 0.34，副职高配分管已收窄、
       * 主抓属地但级别弱一档，市级取 0.18、省级取 0.12，且属地
       * 项目规模市级按 0.85、省级按 0.55 折减（精力分给上级
       * 分管轻口），政绩须
       * 低于常委高配。 */
      p.responsibility = g.bureau ? 0.3 : g.standing ? 0.34 : g.upperBand === 'province' ? 0.12 : 0.18;
      if (!g.standing && !p.gaopeiImpactScaled) {
        p.impact = Math.round(p.impact * (g.bureau ? 0.85 : g.upperBand === 'province' ? 0.55 : 0.85)); p.gaopeiImpactScaled = true;
      }
    });
    var counts = I.dualOpenCounts(core, profile);
    var created = [];
    /* 上级会议每月一件：常委上常委会、副职上政府常务会，自己是投票人。 */
    var openMeeting = I.openMatters(core).some(function (m) {
      return m.meeting && m.meeting.topic && m.seatProfileId === profile.id;
    });
    if (!openMeeting && counts.team < g.mix.upper) {
      var topics = I.meetingTopicsFor(g.upperBand).filter(function (t) {
        return g.bureau ? t.meeting === 'bureau' : g.standing ? t.meeting === 'party' : t.meeting === 'gov';
      });
      var def = I.pickCareer(core, topics, function (t) {
        return { kind: 'meeting:' + t.domain + ':' + t.meeting, topic: '议题:' + t.title, seed: 'meeting-topic:' + t.key };
      }, { placeSeed: g.place });
      var proposerRole = g.upperBand === 'central' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'polaff', propaganda: 'prop',
           reform: 'office', project: 'vp4', fiscal: 'vp1', livelihood: 'vp3',
           emergency: 'vp3' }[def.domain] || 'office') :
        def.meeting === 'party' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'deputySec', propaganda: 'prop',
           reform: 'deputySec', project: 'head', fiscal: 'exec', livelihood: 'viceSocial' }[def.domain] || 'secGen') :
        ({ fiscal: 'exec', project: 'viceStanding', livelihood: 'viceSocial',
           emergency: 'policeVice', personnel: 'org' }[def.domain] || 'exec');
      if (proposerRole === g.role || !I.teamMember(core, proposerRole))
        proposerRole = g.upperBand === 'central' ? 'chairman' :
          def.meeting === 'party' ? 'secretary' : 'head';
      var meeting = MC.createTeamMeetingMatter(core, profile,
        Object.assign({}, def, { proposerRole: proposerRole }));
      if (meeting) { created.push(meeting); counts.team += 1; }
    }
    if (counts.team < g.mix.upper && MC.nonLineDue(core, profile, 3)) {
      var gaopeiNonLine = MC.createNonLineMatter(core, profile, 'team');
      if (gaopeiNonLine) { created.push(gaopeiNonLine); counts.team += 1; }
    }
    var guard = 0;
    while (counts.team < g.mix.upper && guard < 8) {
      guard += 1;
      var upperItem = I.pickCareer(core, I.GAOPEI_UPPER_POOL, function (it) {
        return { kind: 'team-gaopei-upper:' + it.kind, topic: 'gaopei-upper|' + it.object + ':' + it.kind };
      }, { record: true, placeSeed: g.place });
      if (g.bureau) {
        upperItem = Object.assign({}, upperItem);
        ['title','body','robust','aggressive','harmonious','delay'].forEach(function (k) {
          upperItem[k] = String(upperItem[k]).replace(/上级/g, '中央').replace(/常委/g, '委员')
            .replace(/下级/g, '省份');
        });
      }
      var upper = I.createGaopeiMatter(core, profile, g, upperItem, 'team', guard);
      if (!upper) continue;
      created.push(upper); counts.team += 1;
    }
    /* 下级属地：下级书记池事项，主持下级常委会；副职高配混入制衡失效池。 */
    var lowerPoolKey = g.lowerBand === 'province' ? 'provSecretary' : g.lowerBand === 'city' ? 'citySecretary' : 'secretary';
    var lowerPool = I.TEAM_MATTER_POOLS[lowerPoolKey].slice();
    if (!g.standing) lowerPool = lowerPool.concat(I.GAOPEI_VICE_LOWER_POOL.map(function (x) {
      return Object.assign({}, x, { gaopeiVice: true });
    }));
    guard = 0;
    while (counts.line < g.mix.lower && guard < 10) {
      guard += 1;
      var item = I.pickCareer(core, lowerPool, function (it) {
        return { kind: 'team-gaopei-lower:' + it.kind, topic: 'gaopei-lower|' + it.object + ':' + it.kind };
      }, { record: true, placeSeed: g.place });
      var lowerItem = item.gaopeiVice ? item : {
        kind: item.kind, object: item.object,
        title: g.place + '：' + item.title.replace(/\{(\w+)\}/g, function (_, k) {
          return { sec: g.lowerTitle, head: g.lowerHead,
            upper: g.upperBand === 'central' ? '中央' : g.upperBand === 'city' ? '市委' : '省委' }[k] || k;
        }),
        body: item.body.replace(/\{(\w+)\}/g, function (_, k) {
          var pre = g.lowerBand === 'province' ? '省委' : '';
          return { sec: g.lowerTitle, party: g.lowerTitle, head: g.lowerHead,
            upper: g.upperBand === 'central' ? '中央' : g.upperBand === 'city' ? '市委' : '省委', upperGov: g.upperHead,
            org: pre + '组织部部长', superv: (g.lowerBand === 'province' ? '省' : '') + '纪委书记',
            deputySec: '专职副书记', exec: g.lowerBand === 'province' ? '常务副省长' : '常务副职',
            office: g.lowerBand === 'province' ? '省委办公厅主任' : '办公室主任',
            govOffice: g.lowerBand === 'province' ? '省政府秘书长' : '政府办公室主任',
            united: pre + '统战部部长', prop: pre + '宣传部部长', secGen: pre + '秘书长',
            viceStanding: '常委副职', viceSocial: '分管副职', viceUrban: '分管副职',
            policeVice: '分管公安副职' }[k] || k;
        }) + '你在' + g.lowerMeeting + '主持，定不定调' +
          (g.lowerBand === 'province' ? '全省' : '下级') + '都看着。',
        robust: item.robust, aggressive: item.aggressive,
        harmonious: item.harmonious, delay: item.delay
      };
      ['robust', 'aggressive', 'harmonious', 'delay'].forEach(function (k) {
        lowerItem[k] = String(lowerItem[k]).replace(/\{upper\}/g,
          g.upperBand === 'central' ? '中央' : g.upperBand === 'city' ? '市委' : '省委').replace(/\{head\}/g, g.lowerHead)
          .replace(/\{sec\}/g, g.lowerTitle);
      });
      var lower = I.createGaopeiMatter(core, profile, g, lowerItem, 'line', guard);
      if (!lower) continue;
      created.push(lower); counts.line += 1;
    }
    /* 交叉：真实升级优先占一件（属地事项处理结果触发），
     * 其余资源倾斜/避嫌/双重考核池兜底；隔月辖区议题上上级会。 */
    guard = 0;
    var gaopeiRealCross = counts.cross < g.mix.cross ?
      I.createRealEscalationMatter(core, profile, { identityClass: 'cross' }) : null;
    if (gaopeiRealCross) {
      created.push(gaopeiRealCross); counts.cross += 1;
    }
    while (counts.cross < g.mix.cross && guard < 8) {
      guard += 1;
      if (guard === 1 && month % 2 === 0 && !I.openMatters(core).some(function (m) {
        return m.meeting && m.identityClass === 'cross' && m.seatProfileId === profile.id;
      })) {
        var crossMeeting = MC.createTeamMeetingMatter(core, profile, {
          key: 'gaopei-' + g.key + '-place-topic-' + month,
          domain: 'project', meeting: g.bureau ? 'bureau' : g.standing ? 'party' : 'gov',
          title: g.place + '重大项目与资金安排', risk: 64, identityClass: 'cross',
          proposerRole: g.role,
          body: '你汇报' + g.place + '重大项目与资金安排，自己又是投票人。' + g.peers +
            '盯着分配结果，纪委书记提醒倾斜要有明账，' + g.upperSec + '等你先拿意见。' });
        if (crossMeeting) { created.push(crossMeeting); counts.cross += 1; continue; }
      }
      var crossPool = g.standing ? I.GAOPEI_CROSS_POOL :
        I.GAOPEI_CROSS_POOL.concat(I.GAOPEI_VICE_CROSS_POOL);
      var crossItem = I.pickCareer(core, crossPool, function (it) {
        return { kind: 'team-cross:' + it.kind, topic: 'gaopei-cross|' + it.object + ':' + it.kind };
      }, { record: true, placeSeed: g.place, affinityFn: function (it) {
        return ['tilt','avoid'].indexOf(it.kind) >= 0 &&
          !I.careerCount(core, 'kind', 'team-cross:' + it.kind) ? 2 : 0; } });
      var cross = I.createGaopeiMatter(core, profile, g, crossItem, 'cross', guard);
      if (!cross) continue;
      created.push(cross); counts.cross += 1;
    }
    return created;
  };
  MC.ensureLeadershipFill = function (core, profile) {
    if (MC.gaopeiFor && MC.gaopeiFor(profile)) return MC.ensureGaopeiSupply(core, profile);
    if (MC.dualIdentityFor && MC.dualIdentityFor(profile)) return MC.ensureDualSupply(core, profile);
    if (!MC.isLeadershipProfile(profile)) return [];
    /* 任职切换后旧座位未结事项不占新座位新鲜预算。 */
    var open = I.openMatters(core).filter(function (m) {
      return !m.seatProfileId || m.seatProfileId === profile.id;
    });
    var returnOpen = open.filter(MC.isReturnMatter).length;
    var nonReturnOpen = open.length - returnOpen;
    var inboxSize = profile.inboxSize || 6;
    var returnCap = profile.returnCap == null ? Math.floor(inboxSize * 0.34) : profile.returnCap;
    var need = inboxSize - nonReturnOpen - Math.min(returnOpen, returnCap);
    if (need <= 0) return [];
    var openTeam = open.filter(function (m) {
      return ((m.source && m.source.indexOf('team-') === 0) ||
        (m.channel === 'state-driven' && MC.identityClassOf(core, m) === 'team')) &&
        !MC.isReturnMatter(m);
    }).length;
    return MC.ensureLeadershipSupply(core, profile, openTeam + need);
  };
  /* 生涯结算接口（终点任期结束）：政绩总账分账、项目交接记录、
   * 职级与晋升账。副国级及以上任期正式60月（见 CENTRAL_TERM_POLICY），
   * 届满默认连任或按晋升/分工调整，特例轮换非常例。
   * 完整结局系统未定，不在此发明。 */
  /* 浅层人事政治状态（纵向主线）：考察谈话/组织安抚/站队风声
   * 事项处置账。横向章节做真人提名竞争与圈子经营时读此接口，
   * 纵向不展开。 */
  MC.personnelPoliticsState = function (core) {
    var p = core.politics || { log: [], stance: 'none', lastTalkMonth: 0,
      comfortCount: 0 };
    return { stance: p.stance, lastTalkMonth: p.lastTalkMonth,
      comfortCount: p.comfortCount, log: I.clone(p.log || []),
      horizontalChapterHooks: ['nomination-contest', 'faction-management',
        'inspection-hearing'] };
  };
  MC.careerSettlement = function (core, profile) {
    profile = profile || core.seatProfile || {};
    var byAccount = { line: 0, leadership: 0, other: 0 };
    (core.achievementLedger || []).forEach(function (row) {
      var account = row.account || (String(row.projectId || '').indexOf('leadership-') === 0 ? 'leadership' : 'line');
      byAccount[account] = (byAccount[account] || 0) + row.amount;
    });
    if (core.archive && core.archive.achievementByAccount)
      Object.keys(core.archive.achievementByAccount).forEach(function (k) {
        byAccount[k] = (byAccount[k] || 0) + core.archive.achievementByAccount[k];
      });
    Object.keys(byAccount).forEach(function (k) {
      byAccount[k] = Math.round(byAccount[k] * 100) / 100;
    });
    var lvNow = profile.lv != null ? profile.lv : profile.careerLv;
    return { title: profile.title || null, role: MC.playerTeamRole(profile),
      termMonths: lvNow >= MC.CENTRAL_TERM_POLICY.minLv ?
        MC.CENTRAL_TERM_MONTHS : (profile.termMonths || null),
      termEndDefault: lvNow >= MC.CENTRAL_TERM_POLICY.minLv ?
        MC.CENTRAL_TERM_POLICY.termEndDefault : null,
      rotation: lvNow >= MC.CENTRAL_TERM_POLICY.minLv ?
        MC.CENTRAL_TERM_POLICY.rotation : null,
      lv: profile.lv != null ? profile.lv : profile.careerLv, rank: profile.rank || null,
      promotion: profile.promotion ? I.clone(profile.promotion) : null,
      achievementTotal: Math.round((core.ledgers.achievement || 0) * 10) / 10,
      achievementByAccount: byAccount,
      perfHistory: I.clone(core.perfHistory || []),
      projects: (core.projects || []).map(function (p) {
        return { id: p.id, name: p.name, status: p.status,
          progress: Math.round(p.progress), responsibility: p.responsibility,
          achievementCredited: p.achievementCredited, handover: p.handover || null,
          handoverRole: p.handoverRole || null };
      }),
      meetings: core.team ? core.team.meetings.length : 0,
      riskEntries: (core.riskLedger || []).length };
  };
  MC.runLeadershipTerm = function (roleInput, strategy, seed, months) {
    var s = {}; MC.init(s); var core = s.core2; core.seed = seed || 20261218;
    var profile = MC.seatProfileFor(roleInput);
    core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
    MC.ensureTeam(core, profile); MC.ensureLeadershipProjects(core, profile);
    months = months || 60;
    var inboxTotal = 0, emptyMonths = 0, sources = {}, returns = 0, samples = [];
    var identityCounts = { line: 0, team: 0, cross: 0 };
    for (var m = 1; m <= months; m++) {
      var agenda = MC.buildAgenda(core, profile);
      inboxTotal += agenda.length;
      if (!agenda.length) emptyMonths += 1;
      agenda.forEach(function (x) {
        sources[x.inboxSourceKind || x.source] = (sources[x.inboxSourceKind || x.source] || 0) + 1;
        identityCounts[MC.identityClassOf(core, x)] += 1;
        if (MC.isReturnMatter(x)) returns += 1;
      });
      if (m <= 2) samples.push({ month: m, matters: agenda.map(function (x) {
        return { title: x.title, body: x.body, source: x.inboxSourceKind || x.source,
          identityClass: MC.identityClassOf(core, x), portfolioLine: x.portfolioLine || x.seedLine || null,
          options: MC.optionsForMatter(x).map(function (o) { return o.label; }) };
      }) });
      MC.handleInboxMonth(core, strategy, null);
      if (m < months) MC.advanceMonth(core, seed || 20261218);
      else { MC.advanceProjects(core, seed || 20261218); MC.closePerfYear(core); }
    }
    var meetings = (core.team && core.team.meetings) || [];
    var outcomes = {};
    meetings.forEach(function (x) { outcomes[x.outcome] = (outcomes[x.outcome] || 0) + 1; });
    var achievementByAccount = { line: 0, leadership: 0, other: 0 };
    (core.achievementLedger || []).forEach(function (row) {
      var account = row.account || (String(row.projectId || '').indexOf('leadership-') === 0 ? 'leadership' : 'line');
      achievementByAccount[account] = (achievementByAccount[account] || 0) + row.amount;
    });
    if (core.archive && core.archive.achievementByAccount)
      Object.keys(core.archive.achievementByAccount).forEach(function (k) {
        achievementByAccount[k] = (achievementByAccount[k] || 0) + core.archive.achievementByAccount[k];
      });
    Object.keys(achievementByAccount).forEach(function (k) {
      achievementByAccount[k] = Math.round(achievementByAccount[k] * 100) / 100;
    });
    var perfByIdentity = {};
    (core.ledgerEntries || []).forEach(function (e) {
      if (!e.perf || !e.perf.identityClass) return;
      var bucket = perfByIdentity[e.perf.identityClass] =
        perfByIdentity[e.perf.identityClass] || { weighted: 0, weight: 0, count: 0 };
      bucket.weighted += e.perf.score * e.perf.weight; bucket.weight += e.perf.weight; bucket.count += 1;
    });
    if (core.archive && core.archive.perfByIdentity)
      Object.keys(core.archive.perfByIdentity).forEach(function (k) {
        var src = core.archive.perfByIdentity[k];
        var bucket = perfByIdentity[k] = perfByIdentity[k] || { weighted: 0, weight: 0, count: 0 };
        bucket.weighted += src.weighted; bucket.weight += src.weight; bucket.count += src.count;
      });
    Object.keys(perfByIdentity).forEach(function (k) {
      var b = perfByIdentity[k];
      b.average = b.weight ? Math.round(b.weighted / b.weight * 10) / 10 : null;
      delete b.weighted;
    });
    return { role: MC.playerTeamRole(profile), title: profile.title, strategy: strategy,
      lv: profile.lv != null ? profile.lv : profile.careerLv,
      rank: profile.rank, promotion: profile.promotion ? I.clone(profile.promotion) : null,
      dualIdentity: MC.dualIdentityFor(profile), identityCounts: identityCounts,
      achievementByAccount: achievementByAccount, perfByIdentity: perfByIdentity,
      months: months, inboxTotal: inboxTotal, inboxCapacity: months * (profile.inboxSize || 6),
      emptyMonths: emptyMonths, sources: sources, returns: returns,
      ledgers: core.ledgers, perfHistory: core.perfHistory,
      meetings: meetings.length, meetingOutcomes: outcomes,
      settlement: MC.careerSettlement(core, profile),
      members: core.team ? core.team.members.map(function (x) {
        return { role: x.role, name: x.name, title: x.title, portfolio: x.portfolio,
          lv: x.lv || null, bureau: !!x.bureau,
          portfolioBlocks: I.clone(x.portfolioBlocks || []),
          transferredBlocks: I.clone(x.transferredBlocks || []),
          standingContestLoser: !!x.standingContestLoser,
          standingContest: x.standingContest ? I.clone(x.standingContest) : null,
          standing: !!x.standing, govMember: !!x.govMember, attendee: !!x.attendee,
          baseLv: x.baseLv || null, mainIdentity: x.mainIdentity || null,
          concurrentPost: x.concurrentPost || null, govGroup: !!x.govGroup,
          trait: x.trait, relation: x.relation, stance: x.stance, isPlayer: x.isPlayer };
      }) : [],
      portfolioTransfers: core.team ? I.clone(core.team.portfolioTransfers || []) : [],
      portfolioMap: core.team ? I.clone(core.team.portfolioMap || {}) : {},
      projects: core.projects.map(function (p) {
        return { id: p.id, name: p.name, status: p.status, progress: Math.round(p.progress),
          quality: Math.round(p.quality), debt: Math.round(p.debt), risk: Math.round(p.risk),
          responsibility: p.responsibility, achievementCredited: p.achievementCredited,
          leadership: !!p.leadership, line: p.line || null,
          account: p.achievementAccount || (p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'leadership' : 'line'),
          handover: p.handover };
      }),
      samples: samples, core: core };
  };

  /* ===== [MC-19] 状态驱动生成 ===== */
  /* ---- 状态驱动生成（wang 2026-12-20 定思路）----
   * 一味增加事件不是长久之计：事项从世界状态长出来，不从池子抽。
   * 组件是语义槽不是文本片段：候选先以结构化因果链存在（谁、什么事、
   * 卡在哪、为什么现在、不办后果、选项代价），一致性校验不过直接拒绝
   * 重抽；文本骨架用手写整句锚点，变量只填具体名词/数字/人名地名，
   * 禁止片段拼接成句。池子退到开局与外部冲击兜底。 */
  I.stateDriven = function stateDriven(core) {
    if (!core.stateDriven) core.stateDriven = { debts: [], npcLog: [],
      briefingAuto: [], lastSupplyMonth: 0, lastProfileId: null,
      generated: 0, rejected: 0, lastProjectMonth: {}, lastActorMonth: {},
      lastTriggerMonth: {} };
    var sd = core.stateDriven;
    sd.debts = sd.debts || []; sd.npcLog = sd.npcLog || [];
    sd.briefingAuto = sd.briefingAuto || [];
    sd.lastProjectMonth = sd.lastProjectMonth || {};
    sd.lastActorMonth = sd.lastActorMonth || {};
    sd.lastTriggerMonth = sd.lastTriggerMonth || {};
    sd.lastObjectMonth = sd.lastObjectMonth || {};
    return sd;
  }
  MC.stateDrivenState = I.stateDriven;
  I.STATE_FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看|台账|销号|\{|\}/;
  /* 一致性校验：五要素齐全、人物/资源/期限/旧账互相匹配、
   * 选项恰好四种策略且互不相同、正文短具体无框架词。
   * 不合逻辑的组合在这里被拒绝，绝不拼出读不懂的句子。 */
  MC.validateStateCandidate = function (core, profile, c) {
    var reasons = [];
    if (!c) return { ok: false, reasons: ['empty'] };
    ['actor', 'object', 'sticking', 'whyNow', 'consequence', 'resource',
     'title', 'body'].forEach(function (k) {
      if (!c[k] || String(c[k]).length < 2) reasons.push('missing-' + k);
    });
    if (c.body && c.body.length > 150) reasons.push('body-too-long');
    if (c.title && c.title.length > 42) reasons.push('title-too-long');
    if (I.STATE_FRAMEWORK.test(String(c.title || '') + String(c.body || '')))
      reasons.push('framework-or-placeholder');
    var month = Math.max(1, core.month || 1);
    if (c.deadlineMonth && c.deadlineMonth < month) reasons.push('deadline-past');
    if (!c.options || c.options.length !== 4) reasons.push('options-not-4');
    else {
      var strategies = {}, labels = {};
      c.options.forEach(function (o) {
        strategies[o.strategy] = true; labels[o.label] = true;
        if (!o.label || o.label.length < 6 || o.label.length > 46)
          reasons.push('option-length');
        if (I.STATE_FRAMEWORK.test(String(o.label || '')))
          reasons.push('option-framework');
      });
      ['robust', 'aggressive', 'harmonious', 'delay'].forEach(function (s) {
        if (!strategies[s]) reasons.push('missing-strategy-' + s);
      });
      if (Object.keys(labels).length !== 4) reasons.push('option-duplicate');
    }
    /* 人物身份与资源匹配：条线事项的资源必须出自该线工具箱或
     * 属地/班子议程，不许把财政的钱安到法院头上。 */
    if (c.identity === 'line' && profile && MC.LINE_PROFILES[profile.line] &&
        !c.resourceFromState) {
      var tb = MC.LINE_PROFILES[profile.line].toolbox;
      var known = (tb.resources || []).concat(tb.money || [], tb.quotas || [],
        tb.permits || []);
      var hit = known.some(function (r) {
        return c.resource && (c.resource.indexOf(r) >= 0 || r.indexOf(c.resource) >= 0);
      });
      if (!hit && !/资金|名额|指标|力量|权限|议程|盘子|额度|岗位|床位|补贴/.test(c.resource || ''))
        reasons.push('resource-line-mismatch');
    }
    /* 旧账引用必须真实存在：引用了原事项/项目就必须能在 core 里找到。 */
    if (c.stateRef && c.stateRef.matterId &&
        !MC.findMatter(core, c.stateRef.matterId)) reasons.push('old-account-missing');
    if (c.stateRef && c.stateRef.projectId &&
        !(core.projects || []).some(function (p) { return p.id === c.stateRef.projectId; }))
      reasons.push('project-missing');
    if (c.npc && c.npc.role && core.team &&
        !I.teamMember(core, c.npc.role)) reasons.push('npc-role-missing');
    /* 中央尺度闸：地方形态候选直接拒绝重抽，不靠清洗兜底。 */
    if (profile && profile.band === 'central' &&
        MC.centralLocalFormHits(String(c.title || '') + String(c.body || '') +
          (c.options || []).map(function (o) { return o.label; }).join('')).length)
      reasons.push('central-local-form');
    /* 属地层级闸：细两级以上单点属地候选拒绝重抽（创建层
     * jurisdictionGate 清洗兜底，候选层先拒）。 */
    if (profile && MC.jurisdictionHits &&
        MC.jurisdictionHits(profile.band, String(c.title || '') +
          String(c.body || '')).length)
      reasons.push('jurisdiction-mismatch');
    return { ok: reasons.length === 0, reasons: reasons };
  };
  I.stateSeatVerb = function stateSeatVerb(profile) {
    var seat = profile.seat || '';
    if (/chief|secretary|head|chairman|premier/.test(seat) ||
        MC.isLeadershipProfile(profile)) return '定';
    if (/deputy|vice|exec/.test(seat)) return '协调定';
    if (/inner/.test(seat)) return '拟方案定';
    return '核实后报定';
  }
  I.stateOptions = function stateOptions(robust, aggressive, harmonious, delay, extra) {
    extra = extra || {};
    return [
      { label: robust, strategy: 'robust',
        effects: { perf: 86, perfWeight: 1, trust: 0.5, team: 0.3, rep: 0.5, risk: -0.6 },
        teamEffects: extra.robustTeam || [] },
      { label: aggressive, strategy: 'aggressive',
        effects: { perf: 74, perfWeight: 1, trust: -0.3, team: -0.6, rep: -0.2, risk: 1.1 },
        teamEffects: extra.aggressiveTeam || [] },
      { label: harmonious, strategy: 'harmonious',
        effects: { perf: 80, perfWeight: 1, trust: 0.2, team: 0.6, rep: 0.3, risk: 0.1 },
        teamEffects: extra.harmoniousTeam || [] },
      { label: delay, strategy: 'delay',
        effects: { perf: 56, perfWeight: 1, trust: -0.6, team: -0.4, rep: -0.7, risk: 1.4 },
        teamEffects: extra.delayTeam || [] }
    ];
  }
  I.stateProjectsFor = function stateProjectsFor(core, profile) {
    var own = MC.projectsForProfile ? MC.projectsForProfile(core, profile) : [];
    var seen = {}, out = [];
    own.concat((core.projects || []).filter(function (p) {
      return p.status === 'active' && (p.leadership ||
        String(p.id).indexOf('leadership-') === 0) &&
        MC.isLeadershipProfile(profile);
    })).forEach(function (p) {
      if (p.status !== 'active' || seen[p.id]) return;
      seen[p.id] = true; out.push(p);
    });
    return out;
  }
  I.ensureStateDebts = function ensureStateDebts(core, profile, pp) {
    var sd = I.stateDriven(core), month = Math.max(1, core.month || 1);
    var key = pp.place + '|' + (profile.band || 'county');
    if (sd.debts.some(function (d) { return d.key === key; })) return;
    if (profile.band === 'central') return;
    var base = Math.max(1, Math.round((pp.debtStress * 0.09 + pp.fiscalStress * 0.04) *
      ({ province: 55, city: 14, county: 3.2, town: 0.5, street: 0.5 }[profile.band] || 3.2)));
    var kinds = [
      { name: pp.place + '平台到期债务', creditor: '承销银行与平台公司' },
      { name: pp.place + '项目尾款与工程欠款', creditor: '施工单位与供应商' },
      { name: pp.place + '专项债券付息', creditor: '债券持有人与财政部门' }
    ];
    kinds.forEach(function (k, i) {
      sd.debts.push({ id: 'debt-' + key + '-' + i, key: key, name: k.name,
        creditor: k.creditor, amount: Math.max(1, Math.round(base * (0.5 + I.hash(key + i) * 0.8))),
        dueMonth: month + 1 + i * 3 + Math.floor(I.hash(key + '|due|' + i) * 2),
        rolled: 0 });
    });
  }
  /* 季节日历：按层级与月份到点触发，整句锚点，变量只填地名/称谓/数字。 */
  I.STATE_CALENDAR = [
    { months: [6, 7, 8], key: 'flood', bands: ['town', 'street', 'county', 'city', 'province'],
      object: '汛期防汛值守与隐患点转移', actor: '河道与地质灾害点群众',
      opponent: '推诿值守的属地单位', resource: '防汛物资与转移安置点',
      sticking: '隐患点名单与转移路线没有逐户对上',
      whyNow: '主汛期已到，气象预报本月还有强降雨',
      consequence: '雨一到转移来不及，责任全压在值守表上',
      robust: '逐户核转移路线，值守表排到人并公示',
      aggressive: '隐患点群众先行转移，推诿单位通报',
      harmonious: '先转移老弱户，其余落实预警叫应',
      delay: '维持值守等雨情明确再转移' },
    { months: [11, 12], key: 'yearend', bands: ['town', 'street', 'county', 'city', 'province', 'central'],
      object: '年终考核指标收官与数据核实', actor: '等考核结果的下级单位',
      opponent: '想把未完成报成完成的承办部门', resource: '考核指标与核验力量',
      sticking: '报送数据与现场核验对不上',
      whyNow: '年终考核下月定档，本月是最后核实窗口',
      consequence: '数据带病定档，明年整改和追责一起到',
      robust: '逐项核实现场数据，未完成如实报并定整改节点',
      aggressive: '通报数据造假单位，考核一票否优',
      harmonious: '先核无争议指标，争议项写明时限',
      delay: '按报送数据先定档，等抽查再说' },
    { months: [3], key: 'congress', bands: ['county', 'city', 'province', 'central'],
      object: '民大会议议案与代表建议办理', actor: '提出建议的民大代表',
      opponent: '答复避重就轻的承办部门', resource: '建议办理督办权',
      sticking: '代表建议答复与实际办理两张皮',
      whyNow: '民大会议本月召开，建议办理情况要当面答复',
      consequence: '答复过不了关，满意率测评当场难看',
      robust: '逐件核办理实绩，当面答复并公示时限',
      aggressive: '通报敷衍答复部门，重新办理',
      harmonious: '先办能落地的建议，难点说明原因',
      delay: '先出答复函，办理下季再说' },
    { months: [10], key: 'budget', bands: ['county', 'city', 'province', 'central'],
      object: '下年度预算盘子与项目排序', actor: '申报预算的部门与下级',
      opponent: '多报冒报预算的单位', resource: '下年度预算盘子',
      sticking: '申报盘子远超可用财力，排序没人服气',
      whyNow: '预算编制本月定盘，错过要等明年追加',
      consequence: '盘子带病上报，全年执行处处追加',
      robust: '按绩效与成熟度公开排序，低效项目先砍',
      aggressive: '多报冒报单位预算整体压减并通报',
      harmonious: '保刚性与民生，非急需项目分期',
      delay: '盘子先按去年基数上报，排序明年再定' },
    { months: [1], key: 'safety', bands: ['town', 'street', 'county', 'city', 'province'],
      object: '岁末安全生产大检查整改', actor: '高风险场所从业人员',
      opponent: '带病生产的经营单位', resource: '安全生产执法力量',
      sticking: '检查清单关了，现场隐患还在',
      whyNow: '岁末赶工期，事故风险全年最高',
      consequence: '节前出事，检查记录反成追责证据',
      robust: '逐处复查现场，隐患不清零不销项',
      aggressive: '带病生产单位停产整治并通报',
      harmonious: '先停高风险环节，其余限期整改',
      delay: '维持检查记录，等节后再复查' },
    { months: [9], key: 'school', bands: ['town', 'street', 'county', 'city'],
      object: '开学学位与校园安全', actor: '等学位的学生家长',
      opponent: '要求插队入学的请托人', resource: '学位指标与校车运力',
      sticking: '学位缺口与入学公平撞在一起',
      whyNow: '开学在即，学位分配本月必须定案',
      consequence: '开学当天家长聚集，划片规则被质疑',
      robust: '学位扩容与划片规则同步公示，插队一律退回',
      aggressive: '通报插队请托，学位分配全程公开',
      harmonious: '先保户籍生，缺口用扩班分流',
      delay: '维持划片等新校交付' }
  ];
  /* 状态事项座位透镜（审计残余1）：同一状态触发（债务到期/
   * 指标触线/日历/语法）在不同座位换决策对象与选项尺度——
   * 范围按层级（村社现场→地市排序）、权限按座位（科员核实
   * 报送→主官定盘子）、口径按条线/班子。中央已有专属供给，
   * NPC 行动已有具体行动人，均不套透镜。 */
  I.applyStateSeatLens = function applyStateSeatLens(c, profile) {
    if (!c || profile.band === 'central' || c.trigger === 'npc-action' ||
        c.trigger === 'central-state') return c;
    var scope = { town: '村社现场', street: '社区现场', county: '全县乡镇部门',
      city: '区县与市直部门', province: '地市与省直部门' }[profile.band] || '辖区单位';
    var seat = profile.seat || '', role = MC.playerTeamRole(profile);
    var authority = role === 'secretary' || role === 'chairman' ? '定方向与责任' :
      role === 'head' || role === 'premier' ? '定盘子与排序' :
      /chief/.test(seat) ? '定排序与责任' :
      /deputy|vice|exec/.test(seat) || role ? '定分管清单' :
      /inner/.test(seat) ? '拟口径清单报审' : '核实清单后报送';
    var seatWord = /chief|secretary|head/.test(seat) || role === 'secretary' || role === 'head' ? '主官' :
      /deputy|vice|exec/.test(seat) || role ? '副职' :
      /inner/.test(seat) ? '内设' : '科员';
    var bandWord = { town: '镇', street: '街', county: '县', city: '市', province: '省' }[profile.band] || '';
    var SHORT_LINE = { hrss: '人社', mca: '民政', fin: '财政', dev: '发改',
      housing: '住建', transport: '交通', agri: '农业农村', mem: '应急',
      culture: '文旅', health: '卫健', edu: '教育', pub: '公安' };
    var lineNoun = SHORT_LINE[profile.line] ||
      (profile.lineName && profile.lineName.indexOf('通用') < 0 ?
      profile.lineName : (profile.dept || organNounFromTitle(profile.title) || '本部门'));
    function organNounFromTitle(t) {
      t = String(t || '');
      if (/书记$/.test(t)) return t.replace(/书记$/, '');
      if (/^(县长|市长|省长|镇长|区长)$/.test(t)) return t.replace(/长$/, '政府');
      if (/主任$/.test(t)) return t.replace(/主任$/, '办事处');
      return t;
    }
    var lineShort = lineNoun.replace(/事务|工作|（通用）/g, '').slice(0, 4);
    var authorityShort = { '定方向与责任': '定方向', '定盘子与排序': '定盘子',
      '定排序与责任': '定排序', '定分管清单': '定分管',
      '拟口径清单报审': '拟口径', '核实清单后报送': '核实报送' }[authority] || authority;
    /* 座位分化只留内部字段（decisionObject/seatLens 供校验与
     * 后续生成），不再拼进标题后缀、正文范围句与选项尾巴——
     * 玩家看到的是事项本身，座位差异由供给与决策对象体现。 */
    c.decisionObject = scope + authority + '：' + c.object;
    c.seatLens = { scope: scope, authority: authority, lineNoun: lineNoun,
      bandWord: bandWord, lineShort: lineShort, seatWord: seatWord,
      authorityShort: authorityShort };
    return c;
  }
  MC.applyStateSeatLens = I.applyStateSeatLens;
  I.stateCandidates = function stateCandidates(core, profile, dual, gaopei) {
    var sd = I.stateDriven(core), month = Math.max(1, core.month || 1);
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    var kind = I.teamKind(profile);
    var leadership = MC.isLeadershipProfile(profile);
    var identity = leadership || dual || gaopei ? 'team' : 'line';
    var out = [];
    I.ensureStateDebts(core, profile, pp);
    /* 1) 项目状态：进度/质量/支持/债务/势头任一维触线即出题，
     * 正文带真实数字，玩家认得出这是自己推进的项目。 */
    I.stateProjectsFor(core, profile).forEach(function (p) {
      var last = sd.lastProjectMonth[p.id] == null ? -99 : sd.lastProjectMonth[p.id];
      if (month - last < 3) return;
      var dims = [
        { k: 'debt', v: p.debt, bad: p.debt >= 26,
          sticking: '项目债务已累积到' + Math.round(p.debt) + '，后续节点要先还旧账',
          consequence: '债务继续滚，运营核验时政绩要被扣回' },
        { k: 'risk', v: p.risk, bad: p.risk >= 42,
          sticking: '项目风险账升到' + Math.round(p.risk) + '，承办单位开始推诿',
          consequence: '风险爆点出现，项目与责任一起被通报' },
        { k: 'support', v: 100 - p.support, bad: p.support <= 46,
          sticking: '受益群众支持度只剩' + Math.round(p.support) + '，现场抵触在增加',
          consequence: '群众不支持，项目建成也落不了地' },
        { k: 'quality', v: 100 - p.quality, bad: p.quality <= 48,
          sticking: '工程质量分掉到' + Math.round(p.quality) + '，验收标准对不上',
          consequence: '带病验收，运营期返工费用翻倍' },
        { k: 'momentum', v: 100 - p.momentum, bad: p.momentum <= 38,
          sticking: '推进势头只剩' + Math.round(p.momentum) + '，节点连续滑期',
          consequence: '节点再滑，资金与指标都要被收回' },
        { k: 'progress', v: p.progress, bad: p.progress >= 72,
          sticking: '收尾验收条件还没对齐，剩余工程量与验收清单对不上',
          consequence: '收尾拖过考核期，完成认定要打折' }
      ].filter(function (d) { return d.bad; })
        .sort(function (a, b) { return b.v - a.v; })[0];
      if (!dims) return;
      out.push({ trigger: 'project-state', priority: 88 + Math.min(8, dims.v / 12),
        identity: identity, object: p.name, actor: '项目承办单位与受益群众',
        opponent: '推诿责任的承办单位', resource: '项目后续资金与节点安排',
        resourceFromState: true, sticking: dims.sticking,
        whyNow: '本月节点核查到期，节点账要当面算清',
        consequence: dims.consequence,
        title: p.name + '：节点核查卡在' + ({ debt: '债务', risk: '风险', support: '群众支持',
          quality: '质量', momentum: '势头', progress: '收尾验收' }[dims.k]),
        body: p.name + '进度' + Math.round(p.progress) + '%，' + dims.sticking +
          '。承办单位等着后续资金与节点安排，本月节点核查到期。' + dims.consequence + '。',
        deadlineMonth: month + 1, deadlineText: '本月内', major: dims.v >= 55,
        consequenceChain: true, stateRef: { projectId: p.id, dimension: dims.k },
        options: I.stateOptions.apply(null, (function () {
          /* 选项按卡点维度分化并带项目名（样本毛病3：项目节点
           * 选项四条全同）；同维度两套句式按项目哈希轮换。 */
          var pn = p.name;
          var byDim = {
            debt: ['核清' + pn + '债务底数，分类置换并公示还款来源',
              '后续资金先停，' + pn + '债务压回承办单位自担',
              '先保' + pn + '到期部分，资产处置分期推进',
              pn + '债务展期续贷，等置换窗口'],
            risk: ['逐项排查' + pn + '风险点，整改清单与责任人公示',
              '暂停' + pn + '高风险环节，通报推诿单位',
              '先控' + pn + '最急风险，其余分期整改',
              pn + '维持监测，等风险评估报告'],
            support: ['入户听' + pn + '受益群众意见，诉求清单逐项答复',
              '查处' + pn + '强推强拆，责任人通报',
              '先办' + pn + '群众最急诉求，工程分期推进',
              pn + '先停一停，等群众意见收敛'],
            quality: ['第三方核' + pn + '工程质量，不达标返工并公示',
              '暂停' + pn + '验收拨付，质量责任追到人',
              '先整改' + pn + '安全质量项，其余分期验收',
              pn + '带病验收先过，运营期再修'],
            momentum: ['给' + pn + '排倒排工期表，资金与人手同步补齐',
              '通报' + pn + '滑期责任，换承办负责人',
              '先保' + pn + '核心节点，次要节点分期兑现',
              pn + '节点顺延，等承办单位自查'],
            progress: ['核' + pn + '收尾工程量，验收条件逐项对齐公示',
              '暂停' + pn + '后续拨付，收尾清单限期闭环',
              '先验收' + pn + '已完部分，剩余工程分期收尾',
              pn + '收尾顺延，等验收材料齐全']
          };
          var alt = {
            debt: ['摸清' + pn + '资产后置换，经营性债务不兜底',
              pn + '债务全额压回平台，财政只保运转',
              '先置换' + pn + '到期债，处置资产补缺口',
              pn + '先展期，置换政策明朗再定'],
            risk: ['挂牌督办' + pn + '风险整改，节点公开考核',
              pn + '风险环节停工整顿，责任人会上说明',
              '先降' + pn + '风险等级，工程分段推进',
              pn + '风险先观察，下月再评估'],
            support: ['公开' + pn + '补偿与安置标准，逐户对表',
              '追究' + pn + '群众工作失职，重新入户',
              '先安置' + pn + '最困难户，其余分期',
              pn + '暂缓推进，等群众代表谈拢'],
            quality: ['抽检' + pn + '关键部位，质量分与拨付挂钩',
              '通报' + pn + '质量造假，验收重新组织',
              '先修' + pn + '质量硬伤，观感问题分期',
              pn + '质量问题先记录，运营期集中修'],
            momentum: ['约谈' + pn + '承办负责人，滑期原因当面交账',
              '扣减' + pn + '后续指标，势头不恢复不追加',
              '先集中力量保' + pn + '一个节点，其余排队',
              pn + '维持现有节奏，等人手到位'],
            progress: ['逐项核' + pn + '验收清单，缺项限期补齐',
              pn + '收尾造假的通报，验收推倒重来',
              '先交付' + pn + '可用部分，尾项挂牌督办',
              pn + '验收材料先补，节点下月再核']
          };
          return Math.floor(I.hash(p.id + '|nodeopt') * 2) ? alt[dims.k] : byDim[dims.k];
        })()) });
    });
    /* 2) 债务到期：属地债务表是真实状态，选项改变到期与余额。 */
    var debtSeat = leadership || dual || gaopei ||
      ['fin','dev','gov','govOffice','fsr'].indexOf(profile.line) >= 0;
    (debtSeat ? sd.debts : []).filter(function (d) {
      return d.key === pp.place + '|' + (profile.band || 'county') &&
        d.dueMonth <= month + 1 && d.amount > 0;
    }).forEach(function (d) {
      var overdue = d.dueMonth < month;
      out.push({ trigger: 'debt-due', priority: overdue ? 96 : 90,
        identity: identity, object: d.name + d.amount + '亿', actor: d.creditor,
        opponent: '要求财政兜底的平台公司', resource: '财政盘子与置换额度',
        resourceFromState: true,
        sticking: '到期金额' + d.amount + '亿，财政盘子只够先保工资保运转',
        whyNow: overdue ? '已经逾期，银行与上级财政都在催' : '本月到期，置换窗口只剩最后一轮',
        consequence: '逾期不处置，融资成本与考核排名一起受损',
        title: d.name + (overdue ? '已逾期' : '本月到期') + '，' + d.amount + '亿怎么处置' +
          (d.rounds ? '（第' + (d.rounds + 1) + '轮）' : ''),
        body: d.name + d.amount + '亿' + (overdue ? '已经逾期' : '本月到期') +
          '，' + d.creditor + '在等处置方案。财政盘子只够先保工资保运转，' +
          '平台公司要求财政全额兜底。逾期不处置，融资成本与考核排名一起受损。',
        deadlineMonth: month, deadlineText: '本月内', major: true,
        consequenceChain: true, stateRef: { debtId: d.id },
        options: I.stateOptions.apply(null, (function () {
          var dn = d.name.replace(pp.place, ''), amt = d.amount + '亿';
          var variants = [
            ['摸清资产后分类置换' + dn + amt + '，经营性债务不兜底，方案公示',
             dn + '压回平台自担，财政只保工资保运转',
             '先置换' + dn + '到期部分，资产处置分期推进',
             dn + '展期续贷，等上级置换政策'],
            ['与' + d.creditor + '对表' + dn + '底数，置换额度与整改挂钩',
             '通报要求兜底的平台，' + dn + amt + '自行消化',
             '先兑付' + dn + '刚性部分，其余排期置换',
             '与' + d.creditor + '谈展期，利息先行支付'],
            ['资产处置收入优先偿还' + dn + '，处置清单公开',
             dn + '责任人交账，新增举债一律冻结',
             '保工资保运转优先，' + dn + '分期化解',
             dn + '先挂账，等审计底数出来再定']];
          return variants[(d.rounds || 0) % variants.length];
        })()) });
    });
    /* 3) 指标触线：五本账任一触线，督查与问责随之而来。 */
    var L = core.ledgers || {};
    var indicator = [
      { k: 'risk', bad: L.risk >= 48, object: '风险账压降', actor: '上级督查组',
        opponent: '报喜不报忧的承办部门', resource: '督查整改力量',
        sticking: '风险账已升到' + I.riskBand(L.risk) + '，积压事项还在增加',
        whyNow: '上级督查本月进驻，先查风险账',
        consequence: '督查通报后，考核与人事一起受影响' },
      { k: 'trust', bad: L.trust <= 40, object: '上级信任修复', actor: '上级分管领导',
        opponent: '汇报口径不一的部门', resource: '重点工作汇报与整改清单',
        sticking: '上级信任已' + I.ledgerBand(L.trust) + '，请示事项开始被退回',
        whyNow: '分管领导本月听取专题汇报',
        consequence: '信任继续掉，重大事项授权更难通过' },
      { k: 'rep', bad: L.rep <= 40, object: '群众口碑修复', actor: '反映问题的群众',
        opponent: '推诿投诉的承办单位', resource: '投诉办理与公开答复',
        sticking: '群众口碑已' + I.ledgerBand(L.rep) + '，投诉积压未清',
        whyNow: '群众满意度测评本月抽样',
        consequence: '测评垫底，年终考核排在末位' },
      { k: 'team', bad: L.team <= 42, object: '班子凝聚修复', actor: '班子成员',
        opponent: '会上表态会后打折的成员', resource: '班子议程与分工调整',
        sticking: '班子凝聚已' + I.ledgerBand(L.team) + '，决定执行常打折',
        whyNow: '下月重要议题要上会，票数没把握',
        consequence: '议题过不了会，全年安排被卡住' }
    ].filter(function (x) { return x.bad; })[0];
    if (indicator && month - (sd.lastTriggerMonth['indicator-' + indicator.k] == null ? -99 : sd.lastTriggerMonth['indicator-' + indicator.k]) >= 4) {
      out.push({ trigger: 'indicator', priority: 86, identity: identity,
        object: indicator.object, actor: indicator.actor, opponent: indicator.opponent,
        resource: indicator.resource, resourceFromState: true,
        sticking: indicator.sticking, whyNow: indicator.whyNow,
        consequence: indicator.consequence,
        title: indicator.object + '：' + indicator.whyNow,
        body: indicator.sticking + '。' + indicator.actor + '等着说法，' +
          indicator.whyNow + '。' + indicator.consequence + '。',
        deadlineMonth: month + 1, deadlineText: '本月内', major: false,
        consequenceChain: true, stateRef: { indicator: indicator.k },
        options: I.stateOptions(
          '逐项整改并公开清单，责任人当面交账',
          '通报责任单位，限期整改并约谈负责人',
          '先办最集中的问题，其余分期整改',
          '先准备汇报材料，整改下月再启动') });
    }
    /* 4) 积压老账：自己拖下的事项回来出题，带原标题引用。 */
    I.openMatters(core).filter(function (m) {
      return m.seatProfileId === profile.id && !m.channel &&
        (!m.place || m.place === pp.place) &&
        !(m.context && m.context.object &&
          /^[一-龥]{2,3}(县|市|省|镇|街道)/.test(m.context.object) &&
          m.context.object.indexOf(pp.place) !== 0) &&
        ((m.deferrals || 0) >= 2 || m.deadlineMonth < month) &&
        m.createdMonth < month;
    }).sort(function (a, b) { return (b.deferrals || 0) - (a.deferrals || 0); })
      .slice(0, 1).forEach(function (m) {
        out.push({ trigger: 'backlog', priority: 84, identity: identity,
          object: (m.context && m.context.object) || m.title,
          actor: (m.actors && m.actors[0] && m.actors[0].name) || '等答复的群众',
          opponent: (m.context && m.context.opponent) || '承办单位',
          resource: (m.context && m.context.resource) || '承办力量与资金',
          resourceFromState: true,
          sticking: '《' + m.title + '》已积压' + Math.max(1, month - m.createdMonth) +
            '个月，承办单位与群众都在等说法',
          whyNow: '积压清单本月被上级点名，再拖要通报',
          consequence: '积压变信访，原事项责任一起算',
          title: '积压老账：' + I.shortMatterTitle(m.title, 16),
          body: '「' + I.shortMatterTitle(m.title, 16) + '」已积压' + Math.max(1, month - m.createdMonth) +
            '个月，' + ((m.actors && m.actors[0] && m.actors[0].name) || '群众') +
            '还在等答复。积压清单本月被上级点名，再拖要通报，积压变信访。',
          deadlineMonth: month, deadlineText: '本月内', major: false,
          consequenceChain: true, stateRef: { matterId: m.id },
          options: I.stateOptions(
            ['核清拖延责任，责任人当面交账并限期办结',
             '给积压事项补承办力量与资金，排期公开',
             '换承办负责人接手积压事项，交接清单当面签',
             '逐项验收已办部分，剩余部分限期关闭'][(m.deferrals || 0) % 4],
            '追究承办拖延责任，限期办结并通报',
            '先办无争议部分，争议部分调解分期',
            '继续排队，等承办力量空出来') });
      });
    /* 5) 季节日历：到点触发，层级不合不生成。 */
    var monthOfYear = ((month - 1) % 12) + 1;
    var calendarLines = { flood: ['mem','water','agri','housing','transport'],
      safety: ['mem','pub','housing','transport','dev'],
      school: ['edu','mca','hrss'] };
    I.STATE_CALENDAR.filter(function (cal) {
      if (!leadership && !dual && !gaopei && calendarLines[cal.key] &&
          calendarLines[cal.key].indexOf(profile.line) < 0) return false;
      return cal.months.indexOf(monthOfYear) >= 0 &&
        cal.bands.indexOf(kind) >= 0 &&
        month - (sd.lastTriggerMonth['calendar-' + cal.key] == null ? -99 : sd.lastTriggerMonth['calendar-' + cal.key]) >= 10;
    }).forEach(function (cal) {
      /* 条线/座位分化（样本毛病3：gov 与 health 年终考核逐字
       * 撞件）：考核对象取本条线领域与评价指标，主官取座位
       * 决策对象，标题正文选项都带本线具体名词。 */
      var calLine = MC.LINE_PROFILES[profile.line];
      var calDomain = calLine && calLine.domains &&
        calLine.domains[Math.floor(I.hash(profile.line + '|' + cal.key) *
          calLine.domains.length)];
      var calRole = MC.playerTeamRole(profile);
      var calFocus = leadership
        ? (calRole === 'chairman' ? '全国规则与问责尺度'
          : calRole === 'premier' ? '全国盘子与排序切分'
          : /secretary|chairman/.test(calRole || '') ? '班子与干部考核结果运用'
          : '项目盘子与财政排序')
        : calDomain ? calDomain.object + '与' + calDomain.evaluation
        : cal.object;
      /* 标题不缀条线口径，选项只带短领域名；本线具体名词在正文。 */
      var calOptTag = !leadership && calDomain ?
        '（' + calDomain.object.split(/[与和]/)[0] + '）' : '';
      out.push({ trigger: 'calendar-' + cal.key, priority: 82,
        identity: identity,
        object: pp.place + cal.object + Math.ceil(month / 12) + '年:' + calFocus,
        actor: cal.actor,
        opponent: cal.opponent, resource: cal.resource, resourceFromState: true,
        sticking: cal.sticking + '，卡点在' + calFocus, whyNow: cal.whyNow,
        consequence: cal.consequence,
        title: pp.place + cal.object,
        body: pp.place + cal.object + '，' + cal.sticking + '。这次核的是' +
          calFocus + '，' + cal.actor + '等着安排，' + cal.whyNow + '。' +
          cal.consequence + '。',
        deadlineMonth: month, deadlineText: '本月内', major: false,
        consequenceChain: false, stateRef: { calendar: cal.key },
        options: I.stateOptions(
          cal.robust + calOptTag,
          cal.aggressive + calOptTag,
          cal.harmonious + calOptTag,
          cal.delay + calOptTag) });
    });
    /* 6) 冲突语法组合：语义槽取自条线领域/属地种子（手写组件），
     * 旧账取真实历史（上件已办事项/属地历史包袱），为什么现在取
     * 属地画像压力；组合后过一致性校验，不过拒绝重抽。 */
    var lineProfile = MC.LINE_PROFILES[profile.line];
    var lastResolved = (core.matters || []).filter(function (m) {
      return m.choice && m.seatProfileId === profile.id &&
        (!m.place || m.place === pp.place);
    }).slice(-1)[0];
    var oldAccount = lastResolved ? '上件「' +
        I.shortMatterTitle(lastResolved.title, 16) + '」还没闭环'
      : pp.baggage + '是' + pp.place + '的历史包袱';
    /* 属地压力句只在与事项相关时出现：班子磨合只对班子/主官
     * 座位说，短板只在本条线领域正撞短板关键词时说；其余换
     * 考核窗口/群众反映/督查临近等与事项本身相关的压力。 */
    var weaknessKeys = ['民生', '社保', '养老', '就业', '医疗', '教育', '学位',
      '征迁', '集体资产', '基础设施', '交通', '人才', '财政', '产业', '国企',
      '秩序', '用地', '房价', '医疗教育'];
    var weaknessHit = weaknessKeys.filter(function (k) {
      return pp.weakness.indexOf(k) >= 0;
    });
    var domainText = lineProfile && lineProfile.domains ?
      lineProfile.domains.map(function (d) {
        return d.object + d.evaluation + d.sticking;
      }).join('') : '';
    var weaknessRelated = weaknessHit.some(function (k) {
      return domainText.indexOf(k) >= 0 ||
        (k === '社保' && /养老|待遇|参保/.test(domainText)) ||
        (k === '人才' && /培训|就业|职称/.test(domainText)) ||
        (k === '民生' && /救助|养老|就业|待遇/.test(domainText));
    });
    var weaknessVariants = [
      pp.weakness + '是' + pp.place + '的短板，这件事正撞在欠账上',
      pp.place + '短板在' + pp.weakness + '，群众反映最集中',
      pp.weakness + '是' + pp.place + '的老大难，这次躲不开',
      pp.place + '在' + pp.weakness + '上欠账多，先从这件补起'];
    var genericPressure = ['考核窗口临近，指标完成情况要逐项对表',
      '群众反映这阵子集中，再拖要升级信访',
      '上级督查下月进驻，记录与现场要对得上'][month % 3];
    var pressure = pp.debtStress >= 70 ? '财政盘子紧，追加承诺要先算还款来源'
      : pp.backlogLevel >= 70 ? '积压清单被上级点名，新事项不能再往后排'
      : pp.industryHeat >= 75 ? pp.industry + '正赶工期，停工停产影响会被放大'
      : pp.cohesion <= 50 && leadership ? '班子磨合未顺，会上表态和会后执行常打折'
      : month % 3 === 0 && weaknessRelated
        ? weaknessVariants[Math.floor(I.hash(pp.place + '|' + month) * 4)]
        : genericPressure;
    if (lineProfile && lineProfile.domains && !leadership) {
      /* 组件库加厚（残留3）：12 领域全进候选（不再只取前6，候选
       * 枯竭是状态占比上不去的主因之一），每领域 6 种冲突形态
       * 变体（诉求/核查/督办/力量/口径/旧账）按生涯账选最少用者，
       * 资源槽在领域资源与条线工具箱具体名词间轮换，旧账槽在
       * 历史包袱/上件后续/积压清单/考核扣分间轮换。形态是整句
       * 锚点，不是片段拼接；五要素与一致性校验不变。 */
      var grammarForms = ['appeal', 'audit', 'supervision', 'capacity',
        'standard', 'oldaccount'];
      var toolboxNouns = ((lineProfile.toolbox || {}).quotas || [])
        .concat((lineProfile.toolbox || {}).money || [],
          (lineProfile.toolbox || {}).permits || [],
          (lineProfile.toolbox || {}).resources || []);
      var objectPenaltyCache = {};
      function objectPenalty(obj) {
        if (objectPenaltyCache[obj] != null) return objectPenaltyCache[obj];
        var used = (core.careerUsed && core.careerUsed.topic) || {};
        var prefix = profile.line + '|' + obj, total = 0;
        Object.keys(used).forEach(function (k) {
          if (k.indexOf(prefix) === 0) total += I.careerPenalty(core, 'topic', k);
        });
        objectPenaltyCache[obj] = total;
        return total;
      }
      var domains = lineProfile.domains.map(function (d) {
        return { d: d, penalty: objectPenalty(d.object) };
      }).sort(function (a, b) { return a.penalty - b.penalty; })
        .map(function (x) { return x.d; });
      domains.forEach(function (d, i) {
        var relatedOld = lastResolved && lastResolved.context &&
          lastResolved.context.object &&
          (d.object.indexOf(lastResolved.context.object.slice(0, 4)) >= 0 ||
           lastResolved.context.object.indexOf(d.object.slice(0, 4)) >= 0);
        var pressureKey0 = pp.debtStress >= 70 ? 'fiscal' : pp.backlogLevel >= 70 ? 'backlog' : pp.industryHeat >= 75 ? 'heat' : pp.cohesion <= 50 ? 'cohesion' : 'weakness';
        var form = grammarForms.map(function (f) {
          return { f: f, penalty: I.careerPenalty(core, 'topic',
            profile.line + '|' + d.object + ':' + f +
            ':state-grammar-' + f + '-' + pressureKey0) };
        }).sort(function (a, b) { return a.penalty - b.penalty; })[0].f;
        var nounIdx = toolboxNouns.length
          ? Math.floor(I.hash(profile.line + '|' + d.object + '|' + form) *
              toolboxNouns.length) : -1;
        var resource = form === 'capacity' && nounIdx >= 0
          ? toolboxNouns[nounIdx] : d.resource;
        /* 历史包袱句只在旧账形态、或包袱关键词正撞本领域时出现，
         * 不拿属地画像硬塞进无关事项。 */
        var baggageRelated = form === 'oldaccount' ||
          pp.baggage.split(/[与和、]/).some(function (part) {
            return part.length >= 3 &&
              (d.object + d.evaluation).indexOf(part.slice(0, 3)) >= 0;
          });
        var oldVariants = relatedOld ? [oldAccount]
          : [baggageRelated ? pp.baggage + '是' + pp.place + '的历史包袱'
               : '承办单位上次承诺的时限已经过了',
             '积压清单上同类事项已经挂了两件',
             '上轮考核' + d.evaluation + '被点名',
             '上轮督查点名的问题还没整改关闭'];
        var domainOld = oldVariants[Math.floor(
          I.hash(profile.line + '|' + d.object + '|' + form + '|old') *
          oldVariants.length)];
        var pressureKey = pp.debtStress >= 70 ? 'fiscal' : pp.backlogLevel >= 70 ? 'backlog' : pp.industryHeat >= 75 ? 'heat' : pp.cohesion <= 50 ? 'cohesion' : 'weakness';
        var title, body;
        /* 锚点句式扩充（残留清理）：6形态各1句锚点跨36线复演
         * （最高频标题后缀88/545）。每形态扩3套整句锚点，按
         * 条线×领域×季度轮换，五要素与校验不变，不是片段拼接。 */
        var av = Math.floor(I.hash(profile.line + '|' + d.object + '|' + form +
          '|' + Math.floor(month / 3)) * 3);
        var anchors = {
          audit: [
            [d.actor + '核对报送与现场', '核查发现' + d.object + '报送情况与现场对不上，卡在' + d.sticking + '上，' + d.opponent + '还在报完成。' + d.actor + '等着真实结果，' + domainOld + '。本月核不清，报送数就按假的定档。'],
            [d.evaluation + '台账与现场打折', d.object + '的台账报得漂亮，现场核查打了折：' + d.sticking + '没解决，' + d.opponent + '的完成数对不上。' + d.actor + '已经等了两轮，' + domainOld + '。本月不定性，造假口径就成惯例。'],
            [d.evaluation + '数据与感受两张皮', d.object + '报送数据与' + d.actor + '的感受是两张皮，卡点在' + d.sticking + '。' + d.opponent + '坚持按报送数考核，' + domainOld + '。本月要定清：' + d.evaluation + '按现场算，还是按报送数算。']],
          supervision: [
            [d.actor + '的督办单转来', '上级督办把' + d.object + '转到你这里：' + d.sticking + '，' + d.opponent + '推诿了两轮。' + d.actor + '的诉求压在督办单上，' + pressure + '。督办单本月不销账，上级就要通报。'],
            [d.actor + '的督办单压了两轮', d.object + '的督办单已经压了两轮，' + d.opponent + '每次都报正在推进。' + d.sticking + '没人拍板，' + d.actor + '等结果，' + pressure + '。本月再不销账，督查组直接点名。'],
            [d.evaluation + '巡视回头看点名', '巡视回头看点名' + d.object + '：整改报了关闭，' + d.sticking + '还在。' + d.opponent + '要求按关闭口径过关，' + d.actor + '不认，' + pressure + '。假关闭本月要当场核，核实了责任落到人。']],
          capacity: [
            [resource + '只够先办一批', d.object + '要动' + resource + '，盘子只够先办一批，' + d.actor + '和' + d.opponent + '都来争先后。卡点是' + d.sticking + '，' + domainOld + '。排序本月不定，先办的一批也开不了工。'],
            [resource + '盘子见底排序', resource + '盘子见底，' + d.object + '只能先保一批。' + d.actor + '等着排，' + d.opponent + '托人插队，卡点是' + d.sticking + '。' + domainOld + '，本月排序不定，后面全停。'],
            [d.actor + '争先办顺序', d.object + '先办谁后办谁吵翻了：' + resource + '不够分，' + d.actor + '与' + d.opponent + '各说各的理，核心是' + d.sticking + '。' + domainOld + '。排序依据本月公开，排在后面的也有个说法。']],
          standard: [
            [d.evaluation + '口径定不下来', d.object + '两套口径打架：' + d.opponent + '按旧口径办，' + d.actor + '按新口径要结果，卡在' + d.sticking + '上。' + pressure + '。口径本月不定，下面就各办各的。'],
            [d.evaluation + '新老口径各办各的', d.object + '新老口径并行了三个月：' + d.opponent + '守旧口径，' + d.actor + '按新口径找上门，卡在' + d.sticking + '。' + pressure + '，本月不统一，基层没法执行。'],
            [d.evaluation + '两种算法', d.object + '同一件事两种算法，' + d.evaluation + '差出一截。' + d.opponent + '的算法占便宜，' + d.actor + '要求按实算，卡点是' + d.sticking + '。' + pressure + '。算法本月不定，考核结果没人服气。']],
          oldaccount: [
            [d.actor + '翻旧账添新账', d.object + '的旧账还没清：' + domainOld + '，现在' + d.actor + '又找上门，' + d.opponent + '拿旧账当挡箭牌。卡点仍是' + d.sticking + '。旧账本月不清，新账就没法算。'],
            [d.actor + '认账的前任尾巴', d.object + '是前任留下的尾巴：' + domainOld + '。' + d.actor + '认账不认人，' + d.opponent + '说历史问题不该算现在头上，卡点是' + d.sticking + '。本月不定认账口径，尾巴越拖越大。'],
            [d.evaluation + '积案翻出来重算', d.object + '的积案被翻出来重算，' + domainOld + '。' + d.actor + '要求新账旧账一起清，' + d.opponent + '只认新账，卡在' + d.sticking + '上。清账范围本月定清，定多少算多少。']],
          appeal: [
            [d.actor + '等答复', d.actor + '找上门：' + d.object + '卡在' + d.sticking + '上，' + d.opponent + '不认账。' + domainOld + '。本月要给' + d.actor + '一个说法，拖下去人只会越聚越多。'],
            [d.actor + '联名反映', d.actor + '联名反映' + d.object + '：' + d.sticking + '拖了几个月，' + d.opponent + '一直说在研究。' + domainOld + '，再拖下去要升级信访。本月必须给答复，' + d.evaluation + '也压在这里。'],
            [d.actor + '排队等结果', d.object + '的窗口排队排到门外，' + d.actor + '等了半天没结果，卡在' + d.sticking + '。' + d.opponent + '说人手不够，' + domainOld + '。' + ['窗口本月不疏通，排队的人就要去上级反映。','再不开窗分流，人群就要堵到大门口。','本月不定分流办法，排队只会越排越长。','等结果的人已经排到街上，本月必须疏通。','窗口堵一天，投诉就多一批。','本月把窗口秩序理顺，给排队的人交底。'][Math.floor(I.hash(d.object + d.actor) * 6)]]]
        };
        var anchor = (anchors[form] || anchors.appeal)[av];
        title = d.object + '：' + anchor[0];
        body = anchor[1];
        out.push({ trigger: 'grammar', priority: 78 - i, identity: 'line',
          object: d.object + ':' + form, actor: d.actor, opponent: d.opponent,
          resource: resource, resourceFromState: true, sticking: d.sticking,
          whyNow: pressure, consequence: '拖下去，' + d.evaluation + '的账越积越难算，' +
            d.redline + '的红线也不能碰',
          formVariant: form + '-' + pressureKey,
          title: title, body: body,
          deadlineMonth: month + 1, deadlineText: '本月内', major: i === 0,
          consequenceChain: !!relatedOld || form === 'oldaccount',
          stateRef: relatedOld ? { matterId: lastResolved.id } : { baggage: pp.baggage },
          options: I.stateOptions.apply(null, (function () {
            var formTails = {
              appeal: ['，当面答复' + d.actor, '，' + d.opponent + '限期整改',
                '，先办' + d.actor + '最急诉求', '，答复时限写明再拖'],
              audit: ['，核查结果与' + d.evaluation + '一并公示',
                '，报送造假的通报追责', '，先核无争议数据，争议项复核',
                '，等现场核查齐全再定'],
              supervision: ['，督办销账节点公开', '，推诿的通报约谈',
                '，先销无争议督办项', '，督办延期书面说明'],
              capacity: ['，' + resource + '排序公示不留暗箱',
                '，插队争' + resource + '的取消资格',
                '，先保最急一批，其余排期', '，等' + resource + '盘子明朗'],
              standard: ['，新口径清单同步下发', '，按旧口径办的纠正通报',
                '，新老口径设过渡期', '，口径下月再统一'],
              oldaccount: ['，旧账清单逐项销账公开', '，拿旧账当挡箭牌的追责',
                '，先清无争议旧账', '，旧账下季再算'] };
            var ft = formTails[form] || formTails.appeal;
            return [d.robust + ft[0], d.aggressive + ft[1],
              d.harmonious + ft[2], d.delay + ft[3]];
          })()) });
      });
    } else if (leadership && kind !== 'central') {
      var seeds = (MC.placeMatterSeeds || {})[pp.archetype] || [];
      /* 8 种子全进候选（原只取4，同题反复）；决策形态按生涯账
       * 轮换（诉求/排序/追责/验收），标题正文选项跟着变。 */
      var leadForms = [
        { key: 'appeal', suffix: '', tail: '',
          robustTail: '', aggressiveTail: '', harmoniousTail: '', delayTail: '' },
        { key: 'order', suffix: '：排序与盘子', tail: '这轮要定的是排序与盘子，先办哪一批。',
          robustTail: '，排序依据公开', aggressiveTail: '，插队的取消资格',
          harmoniousTail: '，先办最急一批', delayTail: '，排序等盘子明朗' },
        { key: 'account', suffix: '：追责与交账', tail: '这轮要定的是责任，上轮处置结果要当面交账。',
          robustTail: '，责任清单与时限公示', aggressiveTail: '，追究失职责任',
          harmoniousTail: '，先交无争议部分', delayTail: '，交账下季再说' },
        { key: 'accept', suffix: '：验收与关闭', tail: '这轮要定的是验收标准，整改关闭要现场核。',
          robustTail: '，验收结果公开', aggressiveTail: '，假整改通报问责',
          harmoniousTail: '，先验收无争议项', delayTail: '，验收下轮再核' }];
      seeds.slice().sort(function (a, b) {
        return I.careerPenalty(core, 'topic', 'state|' + a.object) -
          I.careerPenalty(core, 'topic', 'state|' + b.object);
      }).forEach(function (s, i) {
        var leadPressure = pp.debtStress >= 70 ? 'fiscal' : pp.backlogLevel >= 70 ? 'backlog' : pp.industryHeat >= 75 ? 'heat' : pp.cohesion <= 50 ? 'cohesion' : 'weakness';
        var lf = leadForms.slice().sort(function (a, b) {
          function fk(f) {
            return (profile.line || '') + '|' + s.object +
              (f.key === 'appeal' ? '' : ':' + f.key) +
              ':state-grammar-' + leadPressure + '-' + f.key;
          }
          return I.careerPenalty(core, 'topic', fk(a)) -
            I.careerPenalty(core, 'topic', fk(b));
        })[0];
        out.push({ trigger: 'grammar', priority: 77 - i, identity: 'team',
          formVariant: leadPressure + '-' + lf.key,
          object: s.object + (lf.key === 'appeal' ? '' : ':' + lf.key),
          actor: s.actor, opponent: s.opponent,
          resource: s.resource, resourceFromState: true, sticking: s.sticking,
          whyNow: pressure, consequence: '拖下去，群众反映与上级考核一起到',
          title: pp.place + s.object + lf.suffix,
          body: s.actor + '反映：' + pp.place + s.object + '，' + s.sticking +
            '。' + oldAccount + '，' + pressure + '。' + lf.tail + '期限本月内。',
          deadlineMonth: month + 1, deadlineText: '本月内', major: i === 0,
          consequenceChain: !!lastResolved,
          stateRef: lastResolved ? { matterId: lastResolved.id } : { baggage: pp.baggage },
          options: I.stateOptions(s.robust + lf.robustTail,
            s.aggressive + lf.aggressiveTail, s.harmonious + lf.harmoniousTail,
            s.delay + lf.delayTail) });
      });
    }
    /* 7) 中央状态派生（残留2）：决策对象白名单内出题，座位分化
     * ——主席定方向/人事/底线，总理定排序/盘子，常委委员按分工
     * 定规则，副总理按四分工（发改财政金融/工信科技/农业水利/
     * 教科文卫，无常务）出全国规则与排序事项。地方形态候选在
     * validateStateCandidate 直接拒绝。 */
    if (kind === 'central') {
      var provinces = MC.variantPlacesFor(core, profile);
      var prov = provinces[month % provinces.length];
      var cRole = MC.playerTeamRole(profile);
      function C(object, actor, opponent, resource, sticking, whyNow,
          consequence, robust, aggressive, harmonious, delay) {
        return { object: object, actor: actor, opponent: opponent,
          resource: resource, sticking: sticking, whyNow: whyNow,
          consequence: consequence, robust: robust, aggressive: aggressive,
          harmonious: harmonious, delay: delay };
      }
      var ranking = C('省份考核排序与整改', prov + '省委书记',
        '要求照顾排序的省份', '全国考核指标与排序规则',
        prov + '两项指标垫底，整改清单报了两次没闭环',
        '全国排序本月公布，临江位置也被各省盯着',
        '排序带病公布，各省对规则公平的质疑一起爆发',
        '按指标实绩公布排序，垫底省份整改清单同步公开',
        '通报数据不实省份，排序一律按核验结果',
        '先公布无争议指标，争议项复核后补公布', '排序推迟公布，等各省自查');
      var auth = C('改革试点扩围与授权边界', '申请扩围的省份与部委',
        '要求先斩后奏的试点单位', '改革授权与试点指标',
        '试点成效没核验，扩围申请已经报上来',
        '试点中期评估本月到期，扩围要不要批必须定',
        '未核验先扩围，失败成本全国分摊',
        '先核验试点实绩，达标才扩围，授权边界写清',
        '叫停先斩后奏试点，收回授权',
        '先扩无争议领域，争议领域继续试点', '扩围暂缓，等评估报告齐全');
      var supervise = C('部委督查回报打折', '被督查的省份',
        '报完成不报问题的部委', '中央督查与问责力量',
        '督查回报与群众反映对不上，整改关闭造假',
        '督查组本月回头看，假关闭要当场核',
        '假整改过关，中央权威与群众信任一起受损',
        '回头看逐项核现场，假关闭重新挂牌',
        '通报假整改部委与省份，约谈负责人',
        '先整改无争议项，争议项限期说明', '按回报先关闭，等下轮督查');
      /* 座位分化（样本毛病2）：同一母题进主席/总理收件箱不得逐字
       * 相同——主席定规则/问责尺度/人事后果，总理定排序/整改
       * 盘子/资源切分，标题正文选项全套改写。 */
      var rankingChair = C('省份考核排序与整改', prov + '省委书记',
        '要求照顾排序的省份', '全国考核规则与问责尺度',
        prov + '两项指标垫底，整改清单报了两次没闭环，考核规则本身被质疑不公',
        '全国排序本月公布，主席要定的是规则公不公平、垫底省份问责到哪一层',
        '规则带病公布，各省对中央考核权威的质疑一起爆发',
        '先审考核规则与指标口径，排序按核验实绩公布，垫底省份书记会上说明',
        '通报数据不实省份，省委书记问责尺度全国统一',
        '先公布无争议指标，争议规则复核后补公布',
        '排序暂缓公布，先把考核规则争议审清');
      var rankingPremier = C('省份考核排序与整改', prov + '省委书记',
        '要求照顾排序的省份', '整改资源盘子与排序切分',
        prov + '两项指标垫底，整改要钱要项目，盘子只够先保一批省份',
        '全国排序本月公布，总理要定的是整改资源先给谁、排序怎么切分',
        '盘子切分不公，垫底省份整改没钱、靠前省份不服',
        '排序按实绩公布，整改资金挂钩整改清单分批拨付',
        '垫底省份项目盘子先压减，整改达标再恢复',
        '先公布排序，整改盘子按困难程度切分公示',
        '排序推迟公布，等整改盘子测算齐全');
      var authChair = C('改革试点扩围与授权边界', '申请扩围的省份与部委',
        '要求先斩后奏的试点单位', '改革授权决定与突破规则边界',
        '试点成效没核验，扩围申请已经报上来，突破的是哪条规则没说清',
        '试点中期评估本月到期，主席要定授权边界与政治责任',
        '未核验先扩围，失败成本全国分摊，授权权威受损',
        '先核验试点实绩，授权事项与期限写进决定，达标才扩围',
        '叫停先斩后奏试点，收回授权并问责',
        '先扩无争议领域，争议领域继续试点观察',
        '扩围暂缓，等评估报告与授权清单齐全');
      var authPremier = C('改革试点扩围与授权边界', '申请扩围的省份与部委',
        '要求先斩后奏的试点单位', '试点扩围的资金与指标盘子',
        '试点成效没核验，扩围申请已经报上来，配套资金与指标没着落',
        '试点中期评估本月到期，总理要定扩围盘子先给哪个领域',
        '盘子没算清先扩围，省份抢指标、资金年底追加',
        '先核验实绩，扩围资金与指标按成熟度排序切分',
        '叫停先斩后奏试点，配套资金一并收回',
        '先扩无争议领域，争议领域盘子暂留',
        '扩围暂缓，等评估与盘子测算齐全');
      var superviseChair = C('部委督查回报打折', '被督查的省份',
        '报完成不报问题的部委', '中央督查权威与问责尺度',
        '督查回报与群众反映对不上，整改关闭造假，部委与省份互相遮掩',
        '督查组本月回头看，主席要定假整改问责到哪一层',
        '假整改过关，中央权威与群众信任一起受损',
        '回头看逐项核现场，假关闭重新挂牌，问责尺度全国统一',
        '通报假整改部委与省份，主要负责人约谈问责',
        '先整改无争议项，争议项限期说明再定责',
        '按回报先关闭，等下轮督查再核');
      var supervisePremier = C('部委督查回报打折', '被督查的省份',
        '报完成不报问题的部委', '整改资金与督查排期',
        '督查回报与群众反映对不上，整改关闭造假，整改资金却已拨付',
        '督查组本月回头看，总理要定整改资金追不追、排期怎么排',
        '假整改过关，整改钱打水漂、省份继续报假账',
        '回头看逐项核现场，假关闭追回资金并重新排期',
        '通报假整改部委与省份，整改资金整体压减',
        '先整改无争议项，争议项资金暂缓拨付',
        '按回报先关闭，资金下轮督查再核');
      var centralSets = {
        chairman: [rankingChair, authChair,
          C('省部级人事布局复核', '中央组织部部长', '托人打招呼的候选人',
            '省部级岗位与梯队名单', '两个省委书记人选考察结论互相打架，一人亲属经商未核清',
            '布局方案下月上常委会，名单本月要定稿',
            '带病提拔，巡视与舆情一起追责',
            '亲属经商核清再定人选，梯队结构一并审定',
            '主席直接定盘，考察争议不影响任命',
            '先定无争议人选，争议人选派主持工作', '整批布局暂缓，等核查结论'),
          superviseChair],
        premier: [rankingPremier,
          C('中央预算盘子与转移支付公式', '财政困难省份省委书记',
            '多报冒报的部委', '中央预算盘子与转移支付公式',
            '申报盘子超可用财力两成，公式一动全国省份重算',
            '预算编制本月定盘，错过要等明年追加',
            '盘子带病上报，全年执行处处追加',
            '公式公开测算，困难省份保基本运转，低效项目先砍',
            '多报冒报部委预算整体压减并通报',
            '保刚性与民生，非急需项目分期', '沿用去年基数，公式明年再改'),
          supervisePremier, authPremier],
        npcChair: [
          C('立法计划与改革授权衔接', '申请突破规则的省份', '要求先改法再试点的部委',
            '全国立法计划与授权决定', '试点要突破的正是待修的法，顺序不定省份不敢干',
            '立法计划本月审定，授权决定要同步出',
            '顺序乱了，试点合法性被全国质疑',
            '授权决定写明事项期限，同步启动修法',
            '改革先行，法律随后追认',
            '试点缩小到法无禁止领域', '试点等修法完成再启动'),
          ranking, supervise],
        superv: [supervise,
          C('巡视问责尺度全国统一', '被问责的部长与省委书记', '要求从轻处理的托请人',
            '巡视问责名单与尺度', '同类问题两个省处理尺度差一档，省份互相攀比',
            '问责名单本月公布，尺度不定公布就被质疑',
            '尺度不一，巡视权威与干部信任一起受损',
            '按责任链统一尺度，名单与依据一并公布',
            '扩大问责面，班子成员一并处理',
            '先处理直接责任，领导责任复核后定', '等整改报告出来再定尺度'),
          ranking],
        office: [supervise,
          C('中央文件口径冲突清理', '执行两套口径的省份', '各发各文件的部委',
            '中央文件清理与口径裁定', '三个部委文件对同一事项口径冲突，省份执行两套标准',
            '冲突清单本月要裁定，下月督查按新口径查',
            '口径不一，下面执行各说各话',
            '冲突规则逐项裁定，全国统一口径并公开清单',
            '下位文件一律废止，只认中央口径',
            '先统一刚性规则，弹性部分留省份细化', '口径维持现状，等修法再统一'),
          ranking],
        vp1: [
          C('债务置换额度全国切分', '兑付吃紧的省份', '要求全额满足的省份',
            '债务置换额度与整改挂钩规则', '各省置换需求报了两倍，额度给了不等于风险没了',
            '置换窗口本月关闭，切分公式必须定',
            '额度切分不公，省份整改动力一起没了',
            '额度挂钩整改与压项目，公式切分公开',
            '额度全额满足，先过兑付关',
            '先给一半，整改达标再给一半', '等审计底数出来再切分'),
          C('转移支付公式与保运转底线', '财政困难省份', '要求照顾的经济大省',
            '转移支付公式', '公式微调牵动全国省份，困难省工资发放告急',
            '公式本月定稿，省份预算编制等着数',
            '公式带病下发，困难省运转先出问题',
            '公式微调设过渡期，困难省保基本运转',
            '公式推倒重来，按困难程度重分',
            '增量按新公式，存量不动', '公式今年不动，明年再改'),
          ranking],
        vp2: [
          C('产业链全国布局与省份争抢', '争同一产业链的两个省委书记',
            '要求指定落地的企业', '产业链布局与能耗指标',
            '两个省份争同一个产业链项目，重复建设风险已经出现',
            '布局本月不定，企业与省份都要抢先开工',
            '重复布局，产能过剩全国买单',
            '按产业基础与配套定布局，落选省份给替代项目',
            '直接指定布局，不解释',
            '产业链拆分两省协作', '等企业自己选址'),
          C('能源保供全国调度规则', '迎峰度夏缺电的工业省份', '要求保工业用电的省份',
            '跨省电力调度与保供指标', '用电缺口与粮食收购撞期，调度顺序各省不服',
            '迎峰度夏本月进入高峰，调度规则必须定',
            '调度不公，停电与舆情一起爆发',
            '保民生与重点企业，调度顺序公开',
            '工业全面让电，先保居民',
            '错峰生产，跨省互济补缺口', '等天气转凉缺口自消'),
          auth],
        vp3: [
          C('粮食收购与补贴全国排序', '种粮大省省委书记', '要求提价的产粮省份',
            '粮食收购价与补贴盘子', '收购价与补贴盘子只够保一项，种粮收益保不住',
            '秋粮收购在即，价补政策本月必须定',
            '种粮收益下滑，明年种植面积先掉',
            '补贴向种粮大户倾斜，收购价小步调整',
            '收购价大幅上提，补贴全保',
            '价补各动一半', '等秋粮形势明朗再定'),
          C('流域生态补偿标准', '上游省份', '不愿出资的下游省份',
            '横向生态补偿标准', '上游保护成本与下游受益测算对不上，补偿标准吵了两轮',
            '补偿标准本月定稿，流域治理资金等着拨',
            '标准不定，上游保护动力先没了',
            '按水质与受益测算补偿，标准公开',
            '中央财政全额兜底',
            '先在一个流域推开，核验后再扩', '等立法明确再定'),
          ranking],
        vp4: [
          C('医保养老全国统筹调剂比例', '基金穿底的省份', '结余不愿调剂的省份',
            '全国统筹调剂比例', '结余省份与亏空省份吵翻，调剂比例两边都不服',
            '统筹方案本月定稿，省份基金预算等着数',
            '比例带病下发，亏空省待遇发放先出问题',
            '调剂比例分步到位，结余省过渡补偿',
            '结余全部上收全国统筹',
            '先调剂增量，存量逐步统筹', '统筹推迟，等基金形势好转'),
          C('学位床位全国布局规则', '学位床位紧缺的省份', '争新校区新医院的省份',
            '学位床位指标与布局规则', '大城市挤爆、困难地区闲置，布局规则不定省份各抢各的',
            '布局规则本月审定，指标切分等着规则',
            '规则不定，资源继续向大城市堆',
            '按人口与缺口定布局规则，指标切分公开',
            '指标全压大城市，先保规模',
            '先保困难地区底线，增量再排序', '等人口数据核准再定'),
          ranking]
      };
      var centralStates = centralSets[cRole] ||
        (['org', 'prop', 'united', 'polaff', 'npcVice', 'linjiang',
          'govSecGen', 'police', 'supervVice', 'court', 'proc']
          .indexOf(cRole) >= 0 ? [supervise, ranking, auth]
          : [ranking, auth, supervise]);
      centralStates.forEach(function (s, i) {
        var seatLens = cRole === 'chairman' ? '定规则与问责尺度'
          : cRole === 'premier' ? '定排序与资源盘子' : '';
        out.push({ trigger: 'central-state', priority: 84 - i * 3,
          identity: 'team',
          object: s.object + (seatLens ? ':' + seatLens : ''), actor: s.actor,
          opponent: s.opponent, resource: s.resource, resourceFromState: true,
          sticking: s.sticking, whyNow: s.whyNow, consequence: s.consequence,
          title: s.object === '省份考核排序与整改'
            ? prov + (cRole === 'chairman' ? '考核规则与问责尺度'
              : cRole === 'premier' ? '考核排序与整改盘子' : '考核排序与整改')
            : s.object + (seatLens && (s === authChair || s === authPremier ||
                s === superviseChair || s === supervisePremier)
              ? '：' + seatLens : ''),
          body: s.sticking + '。' + s.actor + '等着定调，' +
            s.whyNow + '。' + s.consequence + '。',
          deadlineMonth: month, deadlineText: '本月内', major: i === 0,
          consequenceChain: true, stateRef: { province: prov },
          options: I.stateOptions(s.robust, s.aggressive, s.harmonious, s.delay) });
      });
    }
    /* 8) NPC 主动行动：成员/干部按诉求与关系账主动搞事，
     * 不是等玩家点名。行动改变关系与项目状态。 */
    var npc = I.stateNpcCandidate(core, profile, pp, identity);
    if (npc) out.push(npc);
    out.forEach(function (c) { I.applyStateSeatLens(c, profile); });
    return out;
  }
  I.stateNpcCandidate = function stateNpcCandidate(core, profile, pp, identity) {
    var sd = I.stateDriven(core), month = Math.max(1, core.month || 1);
    var kind = I.teamKind(profile);
    var actors = [];
    if (core.team && MC.isLeadershipProfile(profile)) {
      core.team.members.filter(function (m) { return !m.isPlayer; })
        .forEach(function (m) {
          actors.push({ type: 'member', role: m.role, label: I.memberLabel(m),
            trait: m.trait, relation: m.relation, portfolio: m.portfolio,
            pressure: Math.abs(m.relation) + (m.relation < 0 ? 18 : 0) +
              (m.trait === '争资金' || m.trait === '抢政绩' ? 10 : 0) });
        });
    }
    if (kind === 'town' || kind === 'street') {
      var roster = MC.grassrootsCadresFor(core, profile);
      if (roster) roster.cadres.forEach(function (c) {
        actors.push({ type: 'cadre', cadreId: c.id, rosterKey: roster.key,
          label: c.title + c.name, trait: MC.cadreNatureOf(c),
          displayTrait: c.trait, relation: c.relation,
          appeal: c.appeal, cooperation: c.cooperation,
          pressure: Math.abs(c.relation) + (100 - c.cooperation) / 3 +
            (c.relation < 0 ? 14 : 0) });
      });
    }
    /* 同人反复出场是县委书记重复率主因（4人各12件 grab）：
     * 出场次数进罚分，轮换到其他成员/干部。同形态历史出场
     * 也进罚分：避责任/揽活类成员多、压力恒高时形态被两类
     * 占满，串联/放风等低压形态永远排不上。 */
    var actionOf = function (a) {
      if (a.relation <= -8) return 'complain';
      if (a.trait === '抢政绩') return 'credit';
      if (a.trait === '争资金') return 'grab';
      if (a.cooperation != null && a.cooperation <= 52) return 'shirk';
      if (a.trait === '护下属') return 'shield';
      if (a.trait === '避责任') return 'dodge';
      if (a.trait === '守程序') return 'procedure';
      if (a.relation >= 14) return 'claim';
      return 'alliance';
    };
    actors.forEach(function (a) {
      a.pastCount = (sd.npcLog || []).filter(function (r) {
        return r.label === a.label; }).length;
      var act = actionOf(a);
      var sameForm = (sd.npcLog || []).filter(function (r) {
        return r.action === act ||
          (act === 'complain' && r.action === 'leak');
      }).length;
      a.pressure -= a.pastCount * 6 + Math.min(24, sameForm * 3);
    });
    actors = actors.filter(function (a) {
      return month - (sd.lastActorMonth[a.label] == null ? -99 : sd.lastActorMonth[a.label]) >= 5;
    }).sort(function (a, b) { return b.pressure - a.pressure; });
    var a = actors[0];
    if (!a) return null;
    var action, title, body, robust, aggressive, harmonious, delay;
    var portfolio = String(a.portfolio || a.appeal || '分管工作')
      .replace(/（[^）]*）/g, '').split('：').pop().split('，')[0];
    /* 分工串按完整分段截取（样本毛病3：「人力资的难活」半截词）：
     * 只保留能完整放进长度的分段，绝不切半个词。 */
    if (portfolio.length > 18) {
      var segs = portfolio.split('、'), kept = [];
      for (var si = 0; si < segs.length; si++) {
        if (kept.join('、').length + (kept.length ? 1 : 0) + segs[si].length > 18) break;
        kept.push(segs[si]);
      }
      portfolio = kept.length ? kept.join('、') : segs[0];
    }
    var npcCycle = a.pastCount || 0;
    var portfolioSegs = portfolio.split('、');
    var subPortfolio = portfolioSegs[npcCycle % portfolioSegs.length];
    var centralNpc = profile.band === 'central';
    /* 同人再出场换决策对象：聚焦分工子项轮换（宣传→舆情→意识
     * 形态），标题正文选项跟着变，不再同题原样复演。 */
    var focusPortfolio = npcCycle ? subPortfolio : portfolio;
    /* NPC 行动形态扩充（残留清理）：原五种（告状/抢盘子/撂挑子/
     * 揽活/串联）扩到九种，新增按性格与关系分化、决策对象各异：
     * 抢功汇报定政绩认定、护短保下属定责任认定、推责甩锅定责任
     * 清单、卡程序定程序口径、放风试探定口径真假。 */
    if (a.relation <= -8 && npcCycle % 2 === 1) {
      action = 'leak';
      title = a.label + '放风试探，' + focusPortfolio + '要变天';
      body = a.label + '在走廊和饭局上放风：' + focusPortfolio +
        '的安排要调整，自己可能被边缘化。风声传到下级单位，人心已经浮动，' +
        '真假不定，下面就先按风声站队。';
      robust = '当面核实风声，安排不变公开说明';
      aggressive = '通报放风扰乱，查清传话人';
      harmonious = '逐个谈话稳人心，口径统一';
      delay = '先不回应，等风声自己散';
    } else if (a.relation <= -8) {
      action = 'complain';
      title = a.label + '把意见捅到了上级';
      body = a.label + '对' + focusPortfolio + '的安排一直有意见，这次直接向上级反映：' +
        '决定不征求意见、责任却要他担。组织部门已经来电话核实，' +
        '不回应，班子不团结的帽子先扣下来。';
      robust = '当面谈清分工与责任，意见写进纪要再定';
      aggressive = '查清反映内容，属实整改、失实通报';
      harmonious = '先缓和关系，分工清单重新排';
      delay = '先不回应，等组织部门结论';
    } else if (a.trait === '抢政绩') {
      action = 'credit';
      title = a.label + '抢先汇报，' + focusPortfolio + '功劳算谁的';
      body = a.label + '没等班子核定就把' + focusPortfolio +
        '的成效报到上级，材料里功劳全记在自己名下，配合单位和下级被抹掉。' +
        '认定口径不定，以后谁干活谁吃亏。';
      robust = '成效按份额核定，配合单位同表彰';
      aggressive = '撤回越级汇报，认定回班子程序';
      harmonious = '先肯定成绩，份额清单补齐再上报';
      delay = '材料先压着，等核定会再议';
    } else if (a.trait === '争资金') {
      action = 'grab';
      title = a.label + '主动抢盘子抢项目';
      body = centralNpc
        ? a.label + '没等上会就把' + focusPortfolio + '的方案发到各省征求意见，' +
          '还放话盘子再不切分就来不及。其他成员盯着：他抢先了，' +
          '大家的议题都要往后排。'
        : a.label + '没等开会就把' + focusPortfolio + '的项目方案报到上级，' +
          '还放话盘子再不切分就来不及。其他成员盯着：他抢先了，' +
          '大家的项目都要往后排。';
      robust = '盘子按成熟度公开排序，谁抢先谁排队说明';
      aggressive = '撤回越级报送，项目回到班子程序';
      harmonious = '先给他最急的一个项目，其余排队公示';
      delay = '方案先压着，等盘子切分会再议';
    } else if (a.cooperation != null && a.cooperation <= 52) {
      action = 'shirk';
      title = a.label + '撂挑子，配合事项停摆';
      body = a.label + '把配合事项停了：诉求是' + a.appeal + '，' +
        '不解决就不配合。群众已经找上门，停摆的责任最后算在镇街头上。';
      robust = '当面谈诉求，能办的定节点，不能办的说明白';
      aggressive = '通报停摆责任，配合事项限期恢复';
      harmonious = '先解决最急诉求，配合事项同步恢复';
      delay = '先派人代办，等他想通再谈';
    } else if (a.trait === '护下属') {
      action = 'shield';
      title = a.label + '护短保下属，问责卡在责任认定';
      body = focusPortfolio + '出了问题要问责，' + a.label +
        '把经办下属全护下来，说责任都在自己、与下属无关。下属感恩，' +
        '其他成员看在眼里：以后问责都先找靠山。';
      robust = '责任逐项认定，护短不免责';
      aggressive = '通报护短，下属责任照查';
      harmonious = '谈清责任边界，认定不变';
      delay = '问责先缓一缓，等情绪过去再定';
    } else if (a.trait === '避责任') {
      action = 'dodge';
      title = a.label + '推责甩锅，' + focusPortfolio + '没人认领';
      body = focusPortfolio + '的难活派下去，' + a.label +
        '把责任清单推给配合单位，说自己只是协调。配合单位不认，' +
        '事项悬在半空，群众等的是结果不是分工表。';
      robust = '责任当面认领，节点写清';
      aggressive = '通报推诿，责任压到分管';
      harmonious = '重划牵头配合，分段认领';
      delay = '先协调一轮，等各方表态再定';
    } else if (a.trait === '守程序') {
      action = 'procedure';
      title = a.label + '卡程序，' + focusPortfolio + '急事办不了';
      body = focusPortfolio + '的急事要先办后补手续，' + a.label +
        '坚持程序一步不能少，材料退回三轮。程序没错，群众等不起，' +
        '其他成员嫌他拿程序当挡箭牌。';
      robust = '急事特办与补手续时限同定';
      aggressive = '通报卡急事，限期办结';
      harmonious = '先办无争议部分，手续同步补';
      delay = '按程序慢慢办，等材料齐全';
    } else if (a.relation >= 14) {
      action = 'claim';
      title = a.label + '主动揽活邀功';
      body = a.label + '主动揽下' + focusPortfolio + '的难活，还提出要人要钱要授权。' +
        '活干成了是他的政绩，干砸了责任算谁的，其他成员都在看你怎么批。';
      robust = '授权与责任一起写清，节点公开考核';
      aggressive = '活可以揽，钱和人按程序报批，不开例外';
      harmonious = '先给一半资源，见效再追加';
      delay = '先观察一个月，再定授权';
    } else {
      action = 'alliance';
      title = a.label + '私下串联谈条件';
      body = a.label + '私下找了两位成员谈' + focusPortfolio + '的安排，' +
        '条件是下次议题互相支持。会上票数因此变了味，不处理，' +
        '以后每个议题都要先私下成交。';
      robust = '把条件摆到会上公开谈，纪要留痕再表决';
      aggressive = '通报私下串联，议题按程序重新排';
      harmonious = '逐个谈话听诉求，会上再统一口径';
      delay = '先装不知道，等议题上会再看票数';
    }
    var npcForms = [
      { key: 'auth', suffix: '授权与责任', tail: '这轮要定的是授权边界与责任归属。',
        robustTail: '，授权清单与责任人一并公示', aggressiveTail: '，越界的通报追责',
        harmoniousTail: '，先授权最急部分', delayTail: '，授权下月再议' },
      { key: 'order', suffix: '排序与盘子', tail: '这轮要定的是排序与资源盘子，先给谁、谁排队。',
        robustTail: '，排序依据公开', aggressiveTail: '，插队的取消资格',
        harmoniousTail: '，先保最急部分其余排期', delayTail: '，排序等盘子明朗' },
      { key: 'account', suffix: '验收与交账', tail: '这轮要定的是验收标准，上轮承诺要当面交账。',
        robustTail: '，验收结果公开考核', aggressiveTail: '，交不了账的问责',
        harmoniousTail: '，先验收无争议部分', delayTail: '，验收下季再说' },
      { key: 'people', suffix: '人手与编制', tail: '这轮卡在人手与编制，补不补人要拍板。',
        robustTail: '，人手按工作量核定公开', aggressiveTail: '，人全压这一件',
        harmoniousTail: '，先借调后定编', delayTail: '，人手等下季统筹' }];
    var npcForm = npcForms[npcCycle % npcForms.length];
    if (npcCycle) {
      title += '：' + focusPortfolio + npcForm.suffix;
      body += npcForm.tail;
      robust += '，' + focusPortfolio + npcForm.robustTail;
      aggressive += '，' + focusPortfolio + npcForm.aggressiveTail;
      harmonious += '，' + focusPortfolio + npcForm.harmoniousTail;
      delay += '，' + focusPortfolio + npcForm.delayTail;
    } else {
      robust += '，' + focusPortfolio + '节点公开考核';
      aggressive += '，' + focusPortfolio + '不按程序的通报';
      harmonious += '，' + focusPortfolio + '先保最急部分';
      delay += '，' + focusPortfolio + '下月再议';
    }
    return { trigger: 'npc-' + action, priority: 89, identity: identity,
      object: a.label + focusPortfolio + action + (npcCycle ? ':' + npcForm.key : ''),
      actor: a.label, opponent: a.label,
      resource: '班子议程与分工安排', resourceFromState: true,
      sticking: a.label + '的诉求与关系账已经压不住',
      whyNow: '他已经主动行动，再不处理局面自己会变',
      consequence: '班子关系与项目进度一起被拖下水',
      title: title, body: body, deadlineMonth: month, deadlineText: '本月内',
      major: false, consequenceChain: true,
      npc: { type: a.type, role: a.role || null, cadreId: a.cadreId || null,
        rosterKey: a.rosterKey || null, label: a.label, action: action },
      stateRef: { npcLabel: a.label },
      /* 关系账只在 afterChannelResolve 记一次，不再带 teamEffects
       * 双记（审计4）。 */
      options: I.stateOptions(robust, aggressive, harmonious, delay, {}) };
  }
  MC.stateNpcCandidate = I.stateNpcCandidate;
  I.stateQuotaPlan = function stateQuotaPlan(profile, dual, gaopei) {
    var inbox = profile.inboxSize || 6;
    if ((gaopei && gaopei.transferredBlocks && gaopei.transferredBlocks.length) ||
        (dual && dual.transferredBlocks && dual.transferredBlocks.length))
      return []; /* 接收移交口：供给槽留给移交线种子真实承载 */
    if (gaopei) return ['team'];
    if (dual) return ['line', 'team'];
    if (MC.isLeadershipProfile(profile)) {
      var role = MC.playerTeamRole(profile);
      if (inbox >= 8)
        return ['secretary', 'chairman', 'premier'].indexOf(role) >= 0
          ? ['team', 'team', 'team'] : ['team', 'team'];
      if (inbox >= 6) return ['team'];
      return ['team'];
    }
    /* 组件加厚后候选不再枯竭，条线配额由3降2：状态占比目标约四成，
     * 不靠配额硬拉生成占比（wang 对生成感的保留）。 */
    if (inbox >= 6) return ['line', 'line'];
    return ['line', 'line'];
  }
  MC.stateCandidates = I.stateCandidates;
  MC.ensureStateDrivenSupply = function (core, profile, dual, gaopei) {
    var sd = I.stateDriven(core), month = Math.max(1, core.month || 1);
    if (sd.lastSupplyMonth === month && sd.lastProfileId === profile.id) return [];
    sd.lastSupplyMonth = month; sd.lastProfileId = profile.id;
    if (MC.isLeadershipProfile(profile) || dual || gaopei) MC.ensureTeam(core, profile);
    var plan = I.stateQuotaPlan(profile, dual, gaopei);
    var candidates = I.stateCandidates(core, profile, dual, gaopei);
    /* 按优先级-生涯罚分排序；NPC 与后果链各保底一件（有候选时），
     * 校验不过的候选直接拒绝并记账，换下一件重抽。 */
    candidates.forEach(function (c) {
      c._score = c.priority -
        I.careerPenalty(core, 'kind', 'state:' + c.trigger) * 1.2 -
        I.careerPenalty(core, 'topic', (profile.line || '') + '|' + c.object + ':state-' + c.trigger);
    });
    candidates.sort(function (a, b) { return b._score - a._score; });
    var picked = [], usedObjects = {};
    function tryPick(c, identity) {
      if (!c || picked.indexOf(c) >= 0) return false;
      if (usedObjects[c.object]) return false;
      var cool = c.trigger === 'grammar' ? 12 : c.trigger === 'debt-due' ? 9 : 4;
      if (month - (sd.lastObjectMonth[c.object] || -99) < cool) return false;
      /* 选项组冷却：同领域同形态重抽时四句原文全同，12 个月内不重出。 */
      if (c.options && c.options.length && core.repetition &&
          core.repetition.optionGroup) {
        var ogKey = c.options.map(function (o) {
          return I.shortOptionLabel(o.label);
        }).join('|');
        var ogLast = core.repetition.optionGroup[ogKey];
        if (ogLast != null && month - ogLast < MC.COOLDOWN.optionGroup)
          return false;
      }
      var check = MC.validateStateCandidate(core, profile, c);
      if (!check.ok) { sd.rejected += 1; return false; }
      c._identity = identity;
      picked.push(c); usedObjects[c.object] = true;
      return true;
    }
    plan.forEach(function (identity, idx) {
      var pool = candidates.filter(function (c) {
        return picked.indexOf(c) < 0 && !usedObjects[c.object];
      });
      var wantNpc = idx === plan.length - 1 &&
        !picked.some(function (c) { return c.npc; });
      var wantChain = idx === 0 &&
        !picked.some(function (c) { return c.consequenceChain; });
      var ordered = pool.slice().sort(function (a, b) {
        var av = a._score + (wantNpc && a.npc ? 30 : 0) +
          (wantChain && a.consequenceChain ? 18 : 0) +
          (a.identity === identity ? 6 : 0);
        var bv = b._score + (wantNpc && b.npc ? 30 : 0) +
          (wantChain && b.consequenceChain ? 18 : 0) +
          (b.identity === identity ? 6 : 0);
        return bv - av;
      });
      for (var i = 0; i < ordered.length; i++)
        if (tryPick(ordered[i], identity)) break;
    });
    var created = [];
    picked.forEach(function (c, i) {
      var seedId = 'state-' + c.trigger + '-' + month + '-' + i + '-' +
        Math.floor(I.hash(profile.id + '|' + c.object + '|' + month) * 100000);
      if (core.matters.some(function (m) { return m.seedId === seedId; })) return;
      var matter = MC.createMatter(core, {
        seedId: seedId, title: c.title, body: c.body,
        source: 'state-' + c.trigger, channel: 'state-driven',
        identityClass: c._identity, dualRole: dual ? dual.role :
          gaopei ? gaopei.role : MC.playerTeamRole(profile),
        kind: 'matter', weight: c.major ? 2.6 : 2,
        urgency: I.clamp(Math.round(c.priority) + 2, 78, 92),
        impact: c.major ? 78 : 68, seatProfileId: profile.id,
        seat: { line: profile.line, band: profile.band,
          kind: profile.seat || 'chief', scope: profile.scope },
        seedLine: profile.line, portfolioLine: profile.line,
        inboxSourceKind: 'state-' + c.trigger,
        attentionCost: c.major ? 2 : 1,
        resources: { attention: c.major ? 2 : 1 },
        deadlineMonth: c.deadlineMonth || month + 1,
        actors: [{ role: c.npc ? 'npc' : 'state-actor', name: c.actor },
          { role: 'counterparty', name: c.opponent }],
        context: { object: c.object, opponent: c.opponent, resource: c.resource,
          sticking: c.sticking, deadlineText: c.deadlineText || '本月内',
          decisionObject: I.cleanObjectText(c.object) + '怎么定',
          form: 'state-' + c.trigger + (c.formVariant ? '-' + c.formVariant : '') },
        team: MC.isLeadershipProfile(profile) || dual || gaopei ?
          { kind: 'state-' + c.trigger, memberRole: c.npc && c.npc.role || null } : null,
        place: MC.placeProfileFor(profile, null, core && core.seed).place,
        stateDriven: { trigger: c.trigger, whyNow: c.whyNow,
          consequence: c.consequence, consequenceChain: !!c.consequenceChain,
          stateRef: c.stateRef || null, npc: c.npc || null },
        options: c.options
      });
      I.applyPlaceEffects(matter, MC.placeProfileFor(profile, null, core && core.seed));
      I.recordRepetition(core, matter);
      core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
        seedLine: profile.line, supplyClass: 'state-driven',
        stateTrigger: c.trigger, fresh: true });
      sd.generated += 1;
      sd.lastObjectMonth[c.object] = month;
      sd.lastTriggerMonth[c.trigger] = month;
      if (c.stateRef && c.stateRef.projectId)
        sd.lastProjectMonth[c.stateRef.projectId] = month;
      if (c.npc) {
        sd.lastActorMonth[c.npc.label] = month;
        sd.npcLog.push({ month: month, label: c.npc.label,
          action: c.npc.action, matterId: matter.id });
        if (sd.npcLog.length > 240) sd.npcLog.splice(0, 60);
      }
      created.push(matter);
    });
    /* 密度分层：日常事务自动结算进简报，不进收件箱抢注意力。
     * 简报日常段只写本座位运行状态，整句锚点，不带他线项目名。 */
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    var projects = I.stateProjectsFor(core, profile);
    var routine = [];
    if (projects[0]) routine.push(projects[0].name + '日常推进正常，节点未滑期');
    routine.push(pp.place + '日常运行监测正常，异常事项已升级议程');
    if (core.ledgers.risk < 48) routine.push('风险账在可控区间，积压事项按清单推进');
    else routine.push('风险账偏高，积压事项已逐件挂牌督办');
    sd.briefingAuto = routine.map(function (text) {
      return { month: month, profileId: profile.id, text: text };
    });
    return created;
  };
  MC.isConsequenceChainMatter = function (m) {
    if (!m) return false;
    if (m.stateDriven && m.stateDriven.consequenceChain) return true;
    if (MC.isReturnMatter(m)) return true;
    if (m.channel === 'handover' || m.channel === 'grassroots-cadre') return true;
    if (m.escalation && m.escalation.real) return true;
    if (m.kind === 'project-node' || m.projectId) return true;
    return /followup|return|escalation/.test(String(m.source || ''));
  };
  /* 首月适应事项整删（2026-12-21 wang 真机：3 件适应选项 A-F
   * 一字不差）。旧版 8 件适应共用同一选项四件套，上一轮砍到 2 件
   * 并分化选项，但旧档里已生成的适应事项与议程缓存持久化，
   * 新包加载旧档仍原样展示——根因在此，不在新供给。
   * 现：不再生成适应事项，首月直接出真实条线事项；旧档残留的
   * 未结适应事项一律归档清理，不再进收件箱。 */
  MC.ensureAdaptationSupply = function (core) {
    var purged = [];
    I.openMatters(core).forEach(function (m) {
      if (m.channel === 'adaptation' || /^adaptation-/.test(m.seedId || '')) {
        MC.transition(core, m, 'closed', '适应事项已取消，旧档残留归档');
        purged.push(m.id);
      }
    });
    return purged;
  };
  MC.AGENDA_VERSION = 15; /* 座位门+简报按座位改名（旧座位股级件/旧机关简报不留新座位箱，旧议程缓存重建清退） */
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
