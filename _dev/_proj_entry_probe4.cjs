'use strict';
/* 探针4：120 月长线——升职后入口卡是否出现、autoPlay 是否立项 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish, GEN = ST.svc.gen, P = ST.svc.pool;
var PJ = ST.svc.project;

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
var seen = 0, picked = 0, resolvedSp = 0;
var origResolve = GEN.resolve;
GEN.resolve = function (st, uid, idx) {
  var ev = GEN.instances(st).filter(function (x) { return x.uid === uid; })[0];
  var o = ev && ev.opts && ev.opts[idx];
  var rec = origResolve(st, uid, idx);
  if (rec && o && o.startProject && o.startProject.approved) resolvedSp++;
  return rec;
};
for (var i = 0; i < 120; i++) {
  var inst = GEN.instances(s);
  inst.forEach(function (ev) {
    if (ev.done || ev.incident) return;
    var sp = (ev.opts || []).filter(function (o) { return o.startProject && o.startProject.approved; });
    if (sp.length) {
      seen++;
      var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
      var best = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; })[0];
      if (best.startProject && best.startProject.approved) picked++;
    }
  });
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
  if (s.over) { console.log('m' + (i + 1) + ' 结局'); break; }
}
console.log('120 月：条线=' + ST.svc.inst.lineOf(s) + ' lv=' + s.lv + ' 职级=' + (s.post && s.post.title));
console.log('入口卡出现=' + seen + '（最优档即可立项=' + picked + '）  实际点立项=' + resolvedSp);
console.log('项目数=' + (s.projects || []).length);
(s.projects || []).slice(0, 5).forEach(function (p) {
  console.log('  项目：' + (p.type || p.name || p.id) + ' state=' + (p.state || '?'));
});
