/* 生涯节奏与年度述职：记录实际机会，阅读不结算、不使用随机流。 */
(function (ST) {
  'use strict';
  var C = {};
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function eligibility(s) {
    /* 旧资格服务会补齐家庭缺省字段；诊断只在浅副本上读取，旧档保持原样。 */
    return ST.svc.promote.canApply(Object.assign({}, s, {
      family: s.family ? Object.assign({}, s.family) : undefined
    }));
  }
  function init(s) {
    return s.careerDiag || (s.careerDiag = { since: copy(s.date), months: [], attempts: [] });
  }
  function month(s) {
    var d = init(s), r = d.months.filter(function (x) { return x.y === s.date.y && x.m === s.date.m; })[0];
    if (!r) {
      r = { y: s.date.y, m: s.date.m, observed: false, eligible: false, blockers: [], crossMonth: 0, projectOffers: 0 };
      d.months.push(r);
    }
    return r;
  }
  /* 月末记录资格；同月重复刷新或存读档不会重复计数。 */
  C.observe = function (s) {
    var r = month(s);
    if (r.observed) return;
    var ca = eligibility(s);
    r.observed = true; r.eligible = ca.qualified != null ? ca.qualified : ca.ok;
    r.blockers = ca.items.filter(function (x) { return !x.ok; }).map(function (x) { return x.label; });
    if (ca.max) r.blockers = ['已到最高职级'];
  };
  C.offers = function (s) {
    var r = month(s), items = s.monthEvents && s.monthEvents.items || [];
    var all = ST.content.templates || [];
    r.crossMonth = items.filter(function (it) { return it.follow || it.chain || it.link; }).length;
    r.projectOffers = items.filter(function (it) {
      var t = all.filter(function (t) { return t.id === it.tplId; })[0];
      return t && (t.opts || []).some(function (o) { return o.startProject && o.startProject.approved; });
    }).length;
  };
  C.attempt = function (s, opt, result) {
    init(s).attempts.push({ y: s.date.y, m: s.date.m, org: !!(opt && opt.org),
      called: !!result.called, ok: !!result.ok, reason: result.reason || '',
      /* 2026-12-15 用户拍板：资格不符导致考察未发起要透出——qualFail 标记
       * tryPromote 的资格闸拦截路径（外层掷骰命中但条件不符，白命中）。 */
      qualFail: !!result.qualFail,
      p: result.info ? result.info.p : 0, S: result.info ? result.info.S : null,
      vacancyChecked: !!result.vacancyChecked, opening: result.opening == null ? null : result.opening,
      vacancyAttempt: result.vacancyAttempt || null,
      rank: result.rank || null, total: result.info && result.info.standing ? result.info.standing.total : null });
  };
  C.diagnose = function (s, year) {
    year = year || s.date.y;
    var d = s.careerDiag, months = d ? d.months.filter(function (x) { return x.y === year; }) : [];
    var observed = months.filter(function (x) { return x.observed; });
    var attempts = d ? d.attempts.filter(function (x) { return x.y === year && x.called; }) : [];
    /* 资格不符未考察（2026-12-15 用户拍板）：只计上级考察窗命中后资格闸拦截的，
     * 计次口径维持「实际发起考察」不变，这里单列透出。 */
    var qualFails = d ? d.attempts.filter(function (x) { return x.y === year && x.org && x.qualFail; }) : [];
    var blockers = {};
    observed.forEach(function (x) { x.blockers.forEach(function (k) { blockers[k] = (blockers[k] || 0) + 1; }); });
    var ca = year === s.date.y ? eligibility(s) : null;
    return { year: year, since: d ? copy(d.since) : null,
      months: observed.length, eligibleMonths: observed.filter(function (x) { return x.eligible; }).length,
      orgAttempts: attempts.filter(function (x) { return x.org; }).length,
      qualFails: qualFails.length,
      qualLast: qualFails.length ? qualFails[qualFails.length - 1].reason : '',
      ownAttempts: attempts.filter(function (x) { return !x.org; }).length,
      vacancyChecks: d ? d.attempts.filter(function (x) { return x.y === year && x.vacancyChecked; }).length : 0,
      passed: attempts.filter(function (x) { return x.ok; }).length,
      crossMonth: months.reduce(function (n, x) { return n + x.crossMonth; }, 0),
      projectOffers: months.reduce(function (n, x) { return n + x.projectOffers; }, 0),
      blockers: blockers, last: attempts.length ? copy(attempts[attempts.length - 1]) : null,
      current: !ca ? '本年度资格按月末记录保存' : ca.max ? '已到最高职级' :
        ca.vacancy ? '已具备候选资格；' + ca.vacancy.text : ca.ok ? '目前资格已满足，等待申请或上级考察' :
        ca.items.filter(function (x) { return !x.ok; }).map(function (x) { return x.label; }).join('、') };
  };
  /* 调用时已是次年1月，先冻结旧年事实，再执行年结造成的任职和收入变动。 */
  C.beginYear = function (s, year) {
    var rows = (s.cvLog || []).filter(function (r) { return r.y === year; });
    var posts = ST.svc.office.resume(s).filter(function (r) { return r.kind === '任职' && r.y <= year; });
    posts = posts.filter(function (r) { return !r.end || r.end.y >= year; }).map(function (r) {
      r = copy(r);
      if (!r.end || r.end.y > year) r.end = { y: year, m: 12 };
      r.active = false; return r;
    });
    var important = rows.filter(function (r) { return r.projectId || r.parentUid || r.decide === 'improper'; });
    return {
      year: year, posts: posts, duties: copy(s.acc || { count: 0, byTier: {} }),
      keyItems: copy((important.length ? important : rows).slice(-6).reverse()),
      responsibilities: copy(rows.filter(function (r) { return r.decide === 'improper'; })),
      punishments: copy((s.punish || []).filter(function (p) { return p.y === year; })),
      projects: copy((s.projects || []).map(function (p) {
        return { id: p.id, name: p.name, ownerPlace: p.ownerPlace || p.place || '', dept: p.deptName || '',
          done: !!p.done, scheduled: !!p.scheduled, stage: p.stageIdx, total: p.n,
          own: p.ownerScope === ST.svc.project.scopeOf(s.post) };
      })),
      /* 年度治理在次年1月入账，单列其真实考核年度，不能混成次年事项成果。 */
      pol: (s.polLedger || []).filter(function (r) { return r.y === year && r.note !== '年度治理成效'; })
        .reduce(function (n, r) { return n + r.amount; }, 0),
      panels: copy(s.panels), cash: s.money || 0,
      diagnosis: C.diagnose(s, year)
    };
  };
  C.finishYear = function (s, draft, perf, governance, subsidy) {
    s.annualReports = s.annualReports || [];
    /* 防止年结误重入覆盖历史；回看永远使用已存快照。 */
    if (s.annualReports.some(function (r) { return r.year === draft.year; })) return;
    draft.perf = copy(perf); draft.governance = governance ? copy(governance) : null;
    draft.subsidy = subsidy || 0;
    s.annualReports.push(draft);
  };
  ST.svc.career = C;
})(typeof window !== 'undefined' ? window.ST : global.ST);
