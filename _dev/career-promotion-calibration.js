'use strict';
/* 第8步真实完整生涯晋升校准：真实 newRun/entry/gen.instances/gen.resolve/
 * engine.nextMonth/personnelWindow/promote/offers 路径，不注入职级/属性。
 * 自动选岗：待择岗中选 pv 最高者（玩家可见岗位含金量排序），闲职同理。
 * 家庭/休整采用 career-balance 的普通经营策略，避免把健康/家庭随机当晋升卡关。
 * 策略：亲自办选项 robust/aggressive/harmonious/delay；注意力不足时分别
 * 交办副职/压下级/交办副职/暂缓。自主申请：资格达标当月即申请（一年一次，最优打法口径，2026-12-22 由固定6月改）。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, offers: OF, promote: PR, rest: R, family: F, punish: PUN } = ST.svc;
const args = Object.fromEntries(process.argv.slice(2).map(x => x.replace(/^--/, '').split('=')));
const count = Number(args.count || 12), start = Number(args.start || 20261219);
const seeds = args.seeds ? args.seeds.split(',').map(Number)
  : Array.from({ length: count }, (_, i) => start + i * 7919);
const strategies = (args.strategies || 'robust,aggressive,harmonious,delay').split(',');
const education = args.education || 'bachelor';
const DISPOSITION = { robust: 'delegate-deputy', aggressive: 'push-downward',
  harmonious: 'delegate-deputy', delay: 'defer-observe' };

function median(xs) {
  if (!xs.length) return null;
  const a = xs.slice().sort((x, y) => x - y);
  return a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
}
function q(xs, p) {
  if (!xs.length) return null;
  const a = xs.slice().sort((x, y) => x - y);
  return a[Math.min(a.length - 1, Math.floor(p * a.length))];
}
function run(seed, strategy) {
  const s = E.newRun(seed, { education });
  ST.svc.entry.accept(s);
  const row = { seed, strategy, entryBand: s.post.band, entryDept: s.post.deptName,
    maxLv: s.lv, rankAge: { [s.lv]: s.age }, rankYear: { [s.lv]: 0 },
    attempts: [], blockers: {}, months: 0, ending: null, finalLv: null,
    polByYear: [], perf: [], ledgers: null, projects: null, punishments: 0, moves: [] };
  const realTry = PR.tryPromote;
  PR.tryPromote = function (state, opt) {
    const before = { lv: state.lv, age: state.age, year: state.stats.months / 12,
      pol: PR.norms(state).detail.polPts, perf: state.perf && state.perf.score,
      net: state.attrs.net, sub: state.attrs.sub, rep: state.attrs.rep,
      risk: state.attrs.risk, reviewRisk: state.reviewRisk };
    const r = realTry(state, opt);
    row.attempts.push(Object.assign(before, { org: !!(opt && opt.org),
      called: !!r.called, ok: !!r.ok, qualFail: !!r.qualFail, reason: r.reason || '',
      p: r.info && r.info.p, S: r.info && r.info.S, f: r.info && r.info.f,
      vacancy: r.vacancy || null, rank: r.rank || null,
      rivalScore: r.rivalScore == null ? null : r.rivalScore }));
    if (!r.called && r.reason) {
      const key = 'lv' + state.lv + ':' + r.reason.replace(/[0-9.]+/g, '#');
      row.blockers[key] = (row.blockers[key] || 0) + 1;
    }
    return r;
  };
  function pending() {
    if (s.pendingReview && !s.over) assert(PUN.resolveReview(s, 'full'));
    let guard = 0;
    while (s.pendingOffer && !s.over && guard++ < 4) {
      const pend = s.pendingOffer, old = s.lv;
      const index = pend.list.reduce((best, c, i, list) =>
        (OF.pvOf(c).pv > OF.pvOf(list[best]).pv ? i : best), 0);
      assert(OF.apply(s, index), '选岗落地失败 ' + seed + '/' + strategy);
      row.moves.push({ month: s.stats.months, age: s.age, lv: s.lv, title: s.post.title, type: pend.type });
      if (s.lv > old) for (let lv = old + 1; lv <= s.lv; lv++) {
        if (row.rankAge[lv] == null) { row.rankAge[lv] = s.age; row.rankYear[lv] = +(s.stats.months / 12).toFixed(1); }
      }
      row.maxLv = Math.max(row.maxLv, s.lv);
      if (s.pendingReview && !s.over) assert(PUN.resolveReview(s, 'full'));
    }
  }
  try {
    for (let guard = 0; !s.over && guard < 720; guard++) {
      pending(); if (s.over) break;
      const f = F.init(s);
      if (F.canMeet(s)) F.startCourt(s, F.offers(s, 4).sort((a, b) => a.risk - b.risk)[0]);
      if ((f.married || f.courting) && F.actLeft(f, s))
        F.act(s, f.married ? (s.money >= 1000 ? 'feast' : 'cold') : (s.money >= 800 ? 'date' : 'walk'));
      if (F.canMarry(s)) F.marry(s);
      R.apply(s, 'sportFree');
      if (s.attrs.health < 65) R.apply(s, s.money >= 15000 ? 'sanatorium' : 'rest');
      if (s.promoAskY !== s.date.y) {
        const ca = PR.canApply(s);
        if (ca.ok) {
          s.promoAskY = s.date.y;
          const pr = PR.tryPromote(s);
          if (pr.ok) E.beginPromotion(s, pr);
          else if (pr.called) PR.bumpStay(s, false);
          pending();
        }
      }
      // 本月收件箱全部亲自办或处置（简报阅知）
      let resolved = 0;
      while (!s.over) {
        const list = G.instances(s).filter(e => !e.done);
        if (!list.length) break;
        const ev = list[0];
        let index = -1;
        if (ev.briefing) index = 0;
        else if (ev.personalAvailable) {
          const want = ev.opts.findIndex(o => o.personal && o.available !== false && o.core2Option &&
            o.core2Option.strategy === strategy);
          const auth = ev.opts.findIndex(o => o.personal && o.available !== false && o.core2Authorization ===
            (strategy === 'delay' ? 'deferred' : strategy === 'harmonious' ? 'modified' : 'adopted'));
          index = want >= 0 ? want : auth;
        }
        if (index < 0) index = ev.opts.findIndex(o => o.available !== false && o.core2Disposition === DISPOSITION[strategy]);
        if (index < 0) index = ev.opts.findIndex(o => o.available !== false);
        assert(index >= 0, '无可用选项 ' + ev.title);
        const rec = G.resolve(s, ev.uid, index);
        assert(rec, '办理失败 ' + seed + '/' + strategy + '/' + ev.title);
        assert(++resolved <= 16, '单月办理过多');
      }
      if (s.date.m === 12) {
        row.polByYear.push(+(PR.norms(s).detail.polPts).toFixed(1));
        row.perf.push(s.perf.score);
      }
      E.nextMonth(s); pending();
    }
    row.months = s.stats.months; row.ending = s.over && s.over.reason;
    row.finalLv = s.lv; row.maxLv = Math.max(row.maxLv, s.lv);
    row.finalAge = s.age;
    row.pol = +PR.norms(s).detail.polPts.toFixed(1);
    row.polLedgerTotal = +(s.polLedger || []).reduce((n, e) => n + e.amount, 0).toFixed(1);
    row.coreAchievement = s.core2.ledgers.achievement;
    row.ledgers = Object.assign({}, s.core2.ledgers);
    row.projects = s.core2.projects.map(p => ({ id: p.id, status: p.status,
      completedMonth: p.completedMonth, credited: +p.achievementCredited.toFixed(1) }));
    row.punishments = (s.punish || []).length;
    row.perfMedian = median((s.perfLog || []).map(x => x.score));
    row.moveIntervals = row.moves.map((m, i) => i ? m.month - row.moves[i-1].month : m.month);
    return row;
  } finally { PR.tryPromote = realTry; }
}
const rows = [];
for (const strategy of strategies) for (const seed of seeds) {
  const row = run(seed, strategy); rows.push(row);
  console.log(JSON.stringify({ seed, strategy, maxLv: row.maxLv, finalLv: row.finalLv,
    age: row.finalAge, pol: row.pol, perfMedian: row.perfMedian, ending: row.ending }));
}
const summary = {};
for (const strategy of strategies) {
  const rs = rows.filter(r => r.strategy === strategy), n = rs.length;
  const reach = {};
  for (let lv = 0; lv <= 12; lv++) reach[lv] = +(rs.filter(r => r.maxLv >= lv).length / n).toFixed(3);
  const rankAge = {};
  for (let lv = 0; lv <= 12; lv++) {
    const xs = rs.map(r => r.rankAge[lv]).filter(x => x != null);
    if (xs.length) rankAge[lv] = { n: xs.length, medianAge: median(xs),
      medianYear: median(rs.map(r => r.rankYear[lv]).filter(x => x != null)) };
  }
  const blockers = {};
  rs.forEach(r => Object.entries(r.blockers).forEach(([k, v]) => blockers[k] = (blockers[k] || 0) + v));
  summary[strategy] = { games: n, reach, rankAge,
    finalLvDist: Object.fromEntries(Array.from({ length: 13 }, (_, lv) =>
      [lv, rs.filter(r => r.finalLv === lv).length]).filter(([, v]) => v)),
    pol: { median: median(rs.map(r => r.pol)), p25: q(rs.map(r => r.pol), .25), p75: q(rs.map(r => r.pol), .75) },
    perfMedian: median(rs.map(r => r.perfMedian)),
    ledgersMedian: Object.fromEntries(['trust', 'team', 'rep', 'risk'].map(k =>
      [k, +median(rs.map(r => r.ledgers[k])).toFixed(1)])),
    attemptsCalled: rs.reduce((a, r) => a + r.attempts.filter(x => x.called).length, 0),
    attemptsOk: rs.reduce((a, r) => a + r.attempts.filter(x => x.ok).length, 0),
    topBlockers: Object.entries(blockers).sort((a, b) => b[1] - a[1]).slice(0, 12),
    endings: Object.fromEntries([...new Set(rs.map(r => r.ending))].map(e =>
      [e, rs.filter(r => r.ending === e).length])) };
}
console.log('SUMMARY ' + JSON.stringify(summary, null, 2));
if (args.out) require('fs').writeFileSync(args.out, JSON.stringify({ seeds, strategies, education, rows, summary }, null, 2));
