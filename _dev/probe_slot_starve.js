#!/usr/bin/env node
'use strict';
/* probe_slot_starve.js —— seed 631286/631252（本科）为何每月只办两件、绩效落到 47、两度培训后劝退。
 * 与 career-balance optimized 同入口（G.resolve），逐月打印：可办件数、空闲名额、
 * 实际办了几件、resolve 返回 null 的原因线索、年终绩效。只读。 */
const loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) throw new Error(loaded.bad.join('\n'));
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, offers: OF, promote: PR, punish: PUN } = ST.svc;
const TIER = { poor: 0, pass: 1, good: 2, great: 3 };
const seed = Number(process.argv[2] || 631286), months = Number(process.argv[3] || 30);
const s = E.newRun(seed, { education: 'bachelor' }); ST.svc.entry.accept(s);
console.log('seed', seed, 'post', s.post.title, s.post.deptName, 'band', s.post.band);
for (let g = 0; !s.over && g < months; g++) {
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  if (s.pendingOffer) OF.apply(s, 0);
  const all = G.instances(s);
  const before = { total: all.length, open: all.filter(e => !e.done).length, slots: G.slotsLeft(s),
    required: all.filter(e => e.required && !e.done).length, noSlot: all.filter(e => e.noSlot && !e.done).length,
    incident: all.filter(e => e.incident && !e.done).length };
  let done = 0, nulls = [];
  for (let k = 0; k < 12 && !s.over; k++) {
    const list = G.instances(s).filter(e => !e.done && (e.noSlot || G.slotsLeft(s) > 0));
    list.sort((a, b) => Number(!!b.required) - Number(!!a.required));
    if (!list.length) break;
    const ev = list[0];
    const idx = ev.opts.reduce((b, o, i) => TIER[o.tier] > TIER[ev.opts[b].tier] ? i : b, 0);
    const rec = G.resolve(s, ev.uid, idx);
    if (!rec) {
      const item = (s.monthEvents.items || []).find(it => it.uid === ev.uid) || {};
      nulls.push(`${ev.title.slice(0, 18)}[req=${!!ev.required} noSlot=${!!item.noSlot} chain=${!!item.chain} follow=${!!item.follow} meeting=${!!(ev.meeting)}]`);
      break;
    }
    done++;
  }
  const tierScores = (s.perfYear && s.perfYear.tiers) || null;
  console.log(`${s.date.y}-${String(s.date.m).padStart(2)} 待办=${before.open}/${before.total} 名额=${before.slots} 必办=${before.required} 免名额=${before.noSlot} 突发=${before.incident} | 办=${done} 剩名额=${G.slotsLeft(s)}` +
    (nulls.length ? ' | resolve失败: ' + nulls.join('; ') : '') + (s.perfPlan ? ` | 培训期${s.perfPlan.stage}` : ''));
  const y0 = s.date.y;
  E.nextMonth(s);
  if (s.date.y !== y0) console.log(`  >> 年终 绩效=${s.perf && s.perf.score} 档=${s.perf && s.perf.band}`);
}
console.log('end', s.over ? s.over.reason : 'running', 'lv', s.lv);
