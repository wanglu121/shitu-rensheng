'use strict';
/* 排队层到达率验证（残留清理子任务B，2026-12-20）：
 * 部委/省厅非一把手 queue 层（promote.competitionTier: lv<=6, band central/
 * province/city, kind staff/clerk/inner/deputy/exec）此前未单独跑到达率。
 * 口径：entry.accept 无 band/dept 指定参数，故用真实入职筛种子——
 * education=doctor（lv2 起步，bandsFor: city20/province40/central40），
 * newRun+entry.accept 后 post.band 命中目标才收样，不改 post、不注入职级。
 * robust 策略（与 career-promotion-calibration 同一自动经营），跑到 lv7
 * 或 384 月（32 年）截断，记录每级到达年月、座位 band/kind、每次考察的
 * tier/p/结果与资格拦截原因。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, offers: OF, promote: PR, rest: R, family: F, punish: PUN } = ST.svc;
const args = Object.fromEntries(process.argv.slice(2).map(x => x.replace(/^--/, '').split('=')));
const band = args.band || 'central';
const count = Number(args.count || 8);
const start = Number(args.start || 20270101);
const step = Number(args.step || 104729);
const maxMonths = Number(args.maxMonths || 384);
const strategy = 'robust';

function median(xs) {
  if (!xs.length) return null;
  const a = xs.slice().sort((x, y) => x - y);
  return a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
}
const r1 = x => x == null ? null : +x.toFixed(1);
const r3 = x => x == null ? null : +x.toFixed(3);

function seatOf(s) {
  return { band: s.post.band, kind: s.post.kind, title: s.post.title,
    dept: s.post.deptName, tier: PR.competitionTier(s) };
}

function run(seed, s) {
  const row = { seed, entryBand: s.post.band, entryDept: s.post.deptName,
    entryTitle: s.post.title, entryKind: s.post.kind, startLv: s.lv, startAge: s.age,
    maxLv: s.lv, rankYear: { [s.lv]: 0 }, rankAge: { [s.lv]: s.age },
    rankSeat: { [s.lv]: seatOf(s) }, attempts: [], blockers: {}, moves: [],
    months: 0, ending: null, finalLv: null, stopReason: null };
  const realTry = PR.tryPromote;
  PR.tryPromote = function (state, opt) {
    const before = { lv: state.lv, year: +(state.stats.months / 12).toFixed(1),
      tier: PR.competitionTier(state), band: state.post.band, kind: state.post.kind,
      title: state.post.title, perf: state.perf && state.perf.score };
    const r = realTry(state, opt);
    row.attempts.push(Object.assign(before, { org: !!(opt && opt.org),
      called: !!r.called, ok: !!r.ok, qualFail: !!r.qualFail, reason: r.reason || '',
      p: r.info && r.info.p }));
    if (!r.called && r.reason) {
      const key = 'lv' + state.lv + ':' + r.reason.replace(/[0-9.]+/g, '#');
      row.blockers[key] = (row.blockers[key] || 0) + 1;
    }
    return r;
  };
  function noteRank(old) {
    if (s.lv > old) for (let lv = old + 1; lv <= s.lv; lv++) {
      if (row.rankYear[lv] == null) {
        row.rankYear[lv] = +(s.stats.months / 12).toFixed(1);
        row.rankAge[lv] = s.age; row.rankSeat[lv] = seatOf(s);
      }
    }
    row.maxLv = Math.max(row.maxLv, s.lv);
  }
  function pending() {
    if (s.pendingReview && !s.over) assert(PUN.resolveReview(s, 'full'));
    let guard = 0;
    while (s.pendingOffer && !s.over && guard++ < 4) {
      const pend = s.pendingOffer, old = s.lv;
      const index = pend.list.reduce((best, c, i, list) =>
        (OF.pvOf(c).pv > OF.pvOf(list[best]).pv ? i : best), 0);
      assert(OF.apply(s, index), '选岗落地失败 ' + seed);
      row.moves.push({ month: s.stats.months, lv: s.lv, band: s.post.band,
        kind: s.post.kind, title: s.post.title, type: pend.type });
      noteRank(old);
      if (s.pendingReview && !s.over) assert(PUN.resolveReview(s, 'full'));
    }
  }
  try {
    for (let guard = 0; !s.over && guard < 720; guard++) {
      if (row.maxLv >= 7) { row.stopReason = 'reached-lv7'; break; }
      if (s.stats.months >= maxMonths) { row.stopReason = 'month-cap'; break; }
      pending(); if (s.over) break;
      const f = F.init(s);
      if (F.canMeet(s)) F.startCourt(s, F.offers(s, 4).sort((a, b) => a.risk - b.risk)[0]);
      if ((f.married || f.courting) && F.actLeft(f, s))
        F.act(s, f.married ? (s.money >= 1000 ? 'feast' : 'cold') : (s.money >= 800 ? 'date' : 'walk'));
      if (F.canMarry(s)) F.marry(s);
      R.apply(s, 'sportFree');
      if (s.attrs.health < 65) R.apply(s, s.money >= 15000 ? 'sanatorium' : 'rest');
      if (s.date.m === 6 && s.promoAskY !== s.date.y) {
        const ca = PR.canApply(s);
        if (ca.ok) {
          s.promoAskY = s.date.y;
          const old = s.lv;
          const pr = PR.tryPromote(s);
          if (pr.ok) { E.beginPromotion(s, pr); noteRank(old); }
          else if (pr.called) PR.bumpStay(s, false);
          pending();
        }
      }
      let resolved = 0;
      while (!s.over) {
        const list = G.instances(s).filter(e => !e.done);
        if (!list.length) break;
        const ev = list[0];
        let index = -1;
        if (ev.briefing) index = 0;
        else if (ev.personalAvailable) {
          const want = ev.opts.findIndex(o => o.personal && o.core2Option &&
            o.core2Option.strategy === strategy);
          const auth = ev.opts.findIndex(o => o.personal &&
            o.core2Authorization === 'adopted');
          index = want >= 0 ? want : auth;
        }
        if (index < 0) index = ev.opts.findIndex(o => o.core2Disposition === 'delegate-deputy');
        if (index < 0) index = ev.opts.findIndex(o => o.available !== false);
        assert(index >= 0, '无可用选项 ' + ev.title);
        assert(G.resolve(s, ev.uid, index), '办理失败 ' + seed + '/' + ev.title);
        assert(++resolved <= 16, '单月办理过多');
      }
      E.nextMonth(s); pending(); noteRank(s.lv);
    }
    if (!row.stopReason) row.stopReason = s.over ? 'over:' + (s.over.reason || '') : 'guard';
    row.months = s.stats.months; row.finalLv = s.lv; row.finalAge = s.age;
    row.ending = s.over && s.over.reason;
    row.finalSeat = seatOf(s);
    row.pol = +PR.norms(s).detail.polPts.toFixed(1);
    row.projects = s.core2.projects.map(p => ({ id: p.id, name: p.name,
      status: p.status, participation: !!p.participation,
      generation: p.participationGeneration || null,
      credited: +(p.achievementCredited || 0).toFixed(1),
      postValueSignal: p.postValueSignal || null }));
    row.perfMedian = median((s.perfLog || []).map(x => x.score));
    return row;
  } finally { PR.tryPromote = realTry; }
}

/* 真实入职筛种子：记录扫描到的 band 分布（入职平台覆盖证据） */
const rows = [], scanned = {};
let seed = start, scans = 0;
while (rows.length < count && scans < count * 40) {
  const s = E.newRun(seed, { education: 'doctor' });
  ST.svc.entry.accept(s);
  scanned[s.post.band] = (scanned[s.post.band] || 0) + 1;
  scans++;
  if (s.post.band === band) {
    const row = run(seed, s); rows.push(row);
    console.log(JSON.stringify({ seed, band, dept: row.entryDept, maxLv: row.maxLv,
      rankYear: row.rankYear, stop: row.stopReason, months: row.months }));
  }
  seed += step;
}
assert.strictEqual(rows.length, count, '筛种子未凑满 ' + band);

const summary = { band, games: rows.length, scanned, scans,
  reach: {}, rankYearMedian: {}, rankAgeMedian: {}, intervals: {},
  attemptsByTier: {}, pMedianByTierLv: {}, topBlockers: [], stuck: [] };
for (let lv = 3; lv <= 7; lv++) {
  summary.reach[lv] = +(rows.filter(r => r.maxLv >= lv).length / rows.length).toFixed(3);
  summary.rankYearMedian[lv] = r1(median(rows.map(r => r.rankYear[lv]).filter(x => x != null)));
  summary.rankAgeMedian[lv] = median(rows.map(r => r.rankAge[lv]).filter(x => x != null));
}
for (let lv = 2; lv <= 6; lv++) {
  const xs = rows.filter(r => r.rankYear[lv] != null && r.rankYear[lv + 1] != null)
    .map(r => +(r.rankYear[lv + 1] - r.rankYear[lv]).toFixed(1));
  if (xs.length) summary.intervals[lv + '->' + (lv + 1)] =
    { n: xs.length, median: r1(median(xs)), min: Math.min(...xs), max: Math.max(...xs), all: xs };
}
const blockers = {};
for (const r of rows) {
  Object.entries(r.blockers).forEach(([k, v]) => blockers[k] = (blockers[k] || 0) + v);
  for (const a of r.attempts) {
    const t = summary.attemptsByTier[a.tier] ||
      (summary.attemptsByTier[a.tier] = { total: 0, called: 0, ok: 0, qualFail: 0 });
    t.total++; if (a.called) t.called++; if (a.ok) t.ok++; if (a.qualFail) t.qualFail++;
    if (a.p != null) {
      const k = a.tier + '@lv' + a.lv;
      (summary.pMedianByTierLv[k] = summary.pMedianByTierLv[k] || []).push(a.p);
    }
  }
  if (r.maxLv < 7) summary.stuck.push({ seed: r.seed, maxLv: r.maxLv, stop: r.stopReason,
    finalSeat: r.finalSeat, topBlockers: Object.entries(r.blockers)
      .sort((a, b) => b[1] - a[1]).slice(0, 3) });
}
Object.keys(summary.pMedianByTierLv).forEach(k =>
  summary.pMedianByTierLv[k] = { n: summary.pMedianByTierLv[k].length,
    median: r3(median(summary.pMedianByTierLv[k])) });
summary.topBlockers = Object.entries(blockers).sort((a, b) => b[1] - a[1]).slice(0, 12);
summary.finalLvDist = Object.fromEntries([...new Set(rows.map(r => r.finalLv))]
  .map(lv => [lv, rows.filter(r => r.finalLv === lv).length]));
console.log('SUMMARY ' + JSON.stringify(summary, null, 2));
if (args.out) require('fs').writeFileSync(args.out,
  JSON.stringify({ band, count, start, step, rows, summary }, null, 2));
