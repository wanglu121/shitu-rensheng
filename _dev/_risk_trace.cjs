'use strict';
/* 探针：普通干事风险轨迹——糊弄/按惯例/较真三风格 24 个月，记录审查触发 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

function pickTier(ev, tier) {
  var opts = ev.opts.slice().sort(function (a, b) { return a.tier - b.tier; });
  return ev.opts.indexOf(opts[tier === 0 ? 0 : tier === 3 ? opts.length - 1 : Math.floor(opts.length / 2)]);
}
function run(mode) {
  var s = E.newRun(20261214, {});
  ST.svc.entry.accept(s);
  var trace = [], reviews = 0;
  for (var i = 0; i < 24; i++) {
    if (mode === 'lazy' || mode === 'good') EV.autoPlay(s, mode);
    else {
      var list = ST.svc.gen.instances(s);
      list.forEach(function (ev) {
        if (ev.incident || ev.done || ST.svc.gen.slotsLeft(s) <= 0) return;
        ST.svc.gen.resolve(s, ev.uid, pickTier(ev, 1));
      });
    }
    if (s.pendingReview) { reviews++; PUN.resolveReview(s, 'full'); }
    E.nextMonth(s);
    trace.push(Math.round((s.attrs.risk || 0) * 10) / 10);
  }
  return { trace: trace, reviews: reviews };
}
[['lazy', '糊弄'], ['norm', '按惯例'], ['good', '较真']].forEach(function (p) {
  var r = run(p[0]), t = r.trace;
  console.log(p[1], 'm3:' + t[2], 'm6:' + t[5], 'm12:' + t[11], 'm18:' + t[17], 'm24:' + t[23], '审查' + r.reviews + '次');
});
