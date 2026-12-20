'use strict';
/* 中央/省直处级以上正式交流下地方验证（2026-12-20 wang 裁定：不要挂职）。
 * 部委/省厅处长重用与晋升候选中，地方班子岗应为主、地方部门局长
 * 低权重保留；科级及以下仍锁本级；乡镇科员不得出现省/中央岗。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, E = ST.rt.engine;
const { postpath: PP, offers: OF, office: O, rng: R } = ST.svc;
const FRAME = /本级主官|本线|本座位|决策门槛|候选人\d|挂职/;
const RANK = { town: 0, county: 1, city: 2, province: 3, central: 4 };
const base = E.newRun(99); ST.svc.entry.accept(base);
const clone = s => JSON.parse(JSON.stringify(s));

function state(band, lv, seed) {
  const s = clone(base);
  s.seed = seed; s.rng = {}; s.lv = lv;
  s.date = { y: 8, m: 6 }; s.age = 40; s.stats.months = 89;
  s.post = PP.candidate(s, R.at(seed, 'move-bands-fixture'), { band, lv, sys: 'gov' });
  s.perf = { year: 7, band: 'excellent', score: 100 };
  s.attrs = { pol: 2000, health: 90, rep: 95, sub: 95, net: 90, risk: 0 };
  s.perfPlan = s.pendingOffer = s.pendingReview = null;
  s.punish = []; s.reviewRisk = 0;
  return s;
}
function classify(s, c) {
  const d = O.describe(s, c);
  const local = RANK[c.band] < RANK[s.post.band];
  if (local && (d.committee || d.govHead || d.standing)) return 'localTeam';
  if (local && c.kind === 'chief' && (c.sys === 'gov' || c.sys === 'police')) return 'localBureauChief';
  if (local) return 'localOther';
  return c.band === s.post.band ? 'sourceBand' : 'otherBand';
}
function sample(band, lv, type, n) {
  const counts = {}, bands = {}, examples = {};
  let total = 0, pools = 0, frameHits = 0;
  for (let i = 0; i < n; i++) {
    const s = state(band, lv, 100000 + i * 7919 + lv * 101);
    const list = OF.build(s, type) || [];
    pools++; total += list.length;
    for (const c of list) {
      const k = classify(s, c);
      counts[k] = (counts[k] || 0) + 1;
      bands[c.band] = (bands[c.band] || 0) + 1;
      if (!examples[k]) examples[k] = PP.candText(s, c) + '（' + (c.tag || '无标签') + '）';
      if (FRAME.test(PP.candText(s, c) + ' ' + (c.tag || ''))) frameHits++;
      assert(O.assess(s, c, type).ok, '候选未通过任职资格校验 ' + PP.candText(s, c));
    }
  }
  const pct = k => +(100 * (counts[k] || 0) / Math.max(1, total)).toFixed(1);
  const row = { source: band + '/lv' + lv, type, pools, avgPool: +(total / pools).toFixed(2),
    counts, bands, teamPct: pct('localTeam'), bureauPct: pct('localBureauChief'),
    localOtherPct: pct('localOther'), examples, frameHits };
  console.log(JSON.stringify(row));
  assert.strictEqual(frameHits, 0, '框架词/挂职词命中');
  return row;
}

const rows = [];
for (const band of ['central', 'province']) {
  for (const type of ['reuse', 'promote']) {
    const r = sample(band, 6, type, 60); rows.push(r);
    assert(r.teamPct >= 20, band + ' 处长 ' + type + ' 地方班子占比过低 ' + r.teamPct);
    assert(r.bureauPct <= 5, band + ' 处长 ' + type + ' 地方局长占比过高 ' + r.bureauPct);
    assert((r.counts.localTeam || 0) >= 5 * Math.max(1, r.counts.localBureauChief || 0),
      band + ' 处长 ' + type + ' 班子岗未明显压过局长岗');
    assert((r.counts.localOther || 0) < (r.counts.localTeam || 0),
      band + ' 处长 ' + type + ' 地方非班子岗多于班子岗');
  }
  const r5 = sample(band, 5, 'reuse', 40); rows.push(r5);
  assert(r5.teamPct >= 15, band + ' 副处长重用地方班子占比过低 ' + r5.teamPct);
  assert(r5.bureauPct <= 5, band + ' 副处长重用地方局长占比过高 ' + r5.bureauPct);
  for (const type of ['reuse', 'promote']) {
    const r4 = sample(band, 4, type, 40); rows.push(r4);
    assert.deepStrictEqual(Object.keys(r4.bands), [band],
      band + ' 科长 ' + type + ' 未锁本级 ' + JSON.stringify(r4.bands));
  }
}
for (const type of ['reuse', 'promote']) {
  const r = sample('town', 0, type, 40); rows.push(r);
  assert(!r.bands.province && !r.bands.central,
    '乡镇科员 ' + type + ' 出现省/中央岗 ' + JSON.stringify(r.bands));
}
console.log('ALL OK');
