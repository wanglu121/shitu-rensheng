#!/usr/bin/env node
'use strict';
/* probe_harness_gap.js —— 对比两种结算方式的单局结果，量化旧探针漏掉了什么。
 *   old  : 我早先 probe_startgame.js 的方式 —— G.markDone + AP.delta，不调 G.resolve，
 *          不自主申请晋升，择岗走 resolvePending('best')。
 *   real : 与 _dev/career-balance.js optimized 相同的入口 —— G.resolve 结算（含立项、
 *          阶段推进、领导端签进），每年 6 月自主申请，择岗按 pv 最高。
 * 两者都选隐藏档位最高的选项，种子相同，只差"入口"。 */
const loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) throw new Error(loaded.bad.join('\n'));
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, offers: OF, promote: PR, punish: PUN, apply: AP } = ST.svc;
const TIER = { poor: 0, pass: 1, good: 2, great: 3 };
const seeds = (process.argv[2] || '631201,631218,631235').split(',').map(Number);

function play(seed, mode) {
  const s = E.newRun(seed, {}); ST.svc.entry.accept(s);
  const out = { seed, mode, maxLv: s.lv, projects: 0, selfApply: 0, selfOk: 0, orgOk: 0, events: 0 };
  const realTry = PR.tryPromote;
  PR.tryPromote = function (st, opt) {
    const r = realTry(st, opt);
    if (r.called && r.ok) { if (opt && opt.org) out.orgOk++; else out.selfOk++; }
    return r;
  };
  function settle() {
    if (s.pendingReview && !s.over) PUN.resolveReview(s, 'full');
    if (s.pendingOffer && !s.over) {
      if (mode === 'old') E.resolvePending(s, 'best');
      else {
        const list = s.pendingOffer.list;
        const idx = list.reduce((b, c, i) => OF.pvOf(c).pv > OF.pvOf(list[b]).pv ? i : b, 0);
        OF.apply(s, idx);
      }
    }
    out.maxLv = Math.max(out.maxLv, s.lv);
  }
  try {
    for (let g = 0; !s.over && g < 700; g++) {
      settle(); if (s.over) break;
      if (mode === 'real' && s.date.m === 6 && s.promoAskY !== s.date.y && PR.canApply(s).ok) {
        s.promoAskY = s.date.y; out.selfApply++;
        const pr = PR.tryPromote(s);
        if (pr.ok) E.beginPromotion(s, pr); else if (pr.called) PR.bumpStay(s, false);
        settle();
      }
      if (mode === 'old') {
        const items = (s.monthEvents && s.monthEvents.items) || [];
        let n = 0; const slots = G.slotsLeft(s);
        items.forEach(ev => {
          if (ev.done || (!ev.incident && n >= slots)) return;
          const ins = G.byUid(s, ev.uid); if (!ins || !ins.opts.length) return;
          const idx = ins.opts.reduce((b, o, i) => TIER[o.tier] > TIER[ins.opts[b].tier] ? i : b, 0);
          const rec = G.markDone(s, ev.uid, idx); if (!rec) return;
          AP.delta(s, rec.d, null, rec.tier); if (!ev.incident) n++; out.events++;
          if (rec.startProject) out.projects++;
        });
      } else {
        for (let k = 0; k < 12 && !s.over; k++) {
          const list = G.instances(s).filter(e => !e.done && (e.noSlot || G.slotsLeft(s) > 0));
          list.sort((a, b) => Number(!!b.required) - Number(!!a.required) ||
            Number(b.opts.some(o => o.startProject && o.startProject.approved)) -
            Number(a.opts.some(o => o.startProject && o.startProject.approved)));
          if (!list.length) break;
          const ev = list[0];
          const idx = ev.opts.reduce((b, o, i) => TIER[o.tier] > TIER[ev.opts[b].tier] ? i : b, 0);
          const rec = G.resolve(s, ev.uid, idx); if (!rec) break;
          out.events++; if (rec.startProject) out.projects++;
        }
      }
      E.nextMonth(s); settle();
    }
  } finally { PR.tryPromote = realTry; }
  out.months = s.stats.months; out.end = s.over ? s.over.reason : 'running';
  out.ending = s.over && s.over.ending ? s.over.ending.key : '-';
  out.pol = +ST.model.polTotal(s).toFixed(1);
  out.projAll = (s.projects || []).length;
  return out;
}
const rows = [];
seeds.forEach(seed => ['old', 'real'].forEach(mode => {
  const r = play(seed, mode); rows.push(r);
  console.log(JSON.stringify(r));
}));
