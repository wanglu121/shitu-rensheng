#!/usr/bin/env node
'use strict';
/* probe_rep_raw.js —— 按生涯阶段测量口碑的月度原始增量（递减与回归之前）
 * 用真实入口 G.resolve + 自主申请，与 career-balance optimized 同口径。
 * 输出按年段的月度 raw rep 总和分位数，供再平衡解析定参。 */
const loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) throw new Error(loaded.bad.join('\n'));
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, offers: OF, promote: PR, punish: PUN, apply: AP, rest: R, family: F } = ST.svc;
const TIER = { poor: 0, pass: 1, good: 2, great: 3 };
const seeds = (process.argv[2] || '631201,631218,631235,631269,631303,631320').split(',').map(Number);
const months = Number(process.argv[3] || 636);

const realDelta = AP.delta;
const byBand = {};   // band → [monthly raw sums]
let cur = null;

AP.delta = function (s, d, o) {
  if (d && typeof d.rep === 'number' && cur) cur.push(d.rep);
  return realDelta.apply(this, arguments);
};

for (const seed of seeds) {
  const s = E.newRun(seed, { education: 'bachelor' }); ST.svc.entry.accept(s);
  let monthIdx = 0;
  for (let g = 0; !s.over && g < months; g++) {
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.pendingOffer) {
      const list = s.pendingOffer.list;
      const idx = list.reduce((b, c, i) => OF.pvOf(c).pv > OF.pvOf(list[b]).pv ? i : b, 0);
      OF.apply(s, idx);
    }
    const f = F.init(s);
    if (F.canMeet(s)) F.startCourt(s, F.offers(s, 4).sort((a, b) => a.risk - b.risk)[0]);
    if ((f.married || f.courting) && F.actLeft(f, s)) F.act(s, f.married ? (s.money >= 1000 ? 'feast' : 'cold') : s.money >= 800 ? 'date' : 'walk');
    if (F.canMarry(s)) F.marry(s);
    R.apply(s, 'sportFree');
    if (s.attrs.health < 65) R.apply(s, s.money >= 15000 ? 'sanatorium' : 'rest');
    if (s.date.m === 6 && s.promoAskY !== s.date.y && PR.canApply(s).ok) {
      s.promoAskY = s.date.y;
      const pr = PR.tryPromote(s);
      if (pr.ok) E.beginPromotion(s, pr); else if (pr.called) PR.bumpStay(s, false);
    }
    for (let k = 0; k < 12 && !s.over; k++) {
      const list = G.instances(s).filter(e => !e.done && (e.noSlot || G.slotsLeft(s) > 0));
      list.sort((a, b) => Number(!!b.required) - Number(!!a.required) ||
        Number(b.opts.some(o => o.startProject && o.startProject.approved)) -
        Number(a.opts.some(o => o.startProject && o.startProject.approved)));
      if (!list.length) break;
      const ev = list[0];
      const idx = ev.opts.reduce((b, o, i) => TIER[o.tier] > TIER[ev.opts[b].tier] ? i : b, 0);
      if (!G.resolve(s, ev.uid, idx)) break;
    }
    cur = [];
    E.nextMonth(s);
    const year = Math.floor(monthIdx / 12);
    const band = year < 8 ? 'Y1-7' : year < 16 ? 'Y8-15' : year < 28 ? 'Y16-27' : year < 40 ? 'Y28-39' : 'Y40+';
    (byBand[band] = byBand[band] || []).push(+cur.reduce((a, b) => a + b, 0).toFixed(3));
    cur = null; monthIdx++;
  }
}
AP.delta = realDelta;
console.log('月度 raw rep 总和（按生涯年段，真实入口+全优+每年自请）:');
for (const b of Object.keys(byBand)) {
  const a = byBand[b].sort((x, y) => x - y);
  const q = p => a[Math.floor(p * (a.length - 1))];
  console.log(`  ${b}: n=${a.length} p10=${q(0.10).toFixed(3)} p50=${q(0.50).toFixed(3)} p90=${q(0.90).toFixed(3)} mean=${(a.reduce((x, y) => x + y, 0) / a.length).toFixed(3)}`);
}
