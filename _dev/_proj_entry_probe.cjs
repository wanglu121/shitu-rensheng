'use strict';
/* 探针：自动玩手为何不立项——追踪 startProject 选项的出现与选择 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish, GEN = ST.svc.gen;

var seen = 0, picked = 0, blocked = 0;
var origResolve = GEN.resolve;
GEN.resolve = function (s, uid, idx) {
  var rec = origResolve(s, uid, idx);
  return rec;
};

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 60; i++) {
  // 本月事件里找 startProject 选项
  var inst = GEN.instances(s);
  inst.forEach(function (ev) {
    if (ev.done || ev.incident) return;
    var sp = (ev.opts || []).filter(function (o) { return o.startProject && o.startProject.approved; });
    if (sp.length) {
      seen++;
      var best = ev.opts.slice().sort(function (a, b) {
        return ({ poor: 0, pass: 1, good: 2, great: 3 })[b.tier] - ({ poor: 0, pass: 1, good: 2, great: 3 })[a.tier];
      })[0];
      if (best.startProject && best.startProject.approved) picked++;
      else console.log('m' + (i + 1) + ' 入口卡「' + ev.title + '」最优档=' + best.tier +
        ' 立项档=' + sp.map(function (o) { return o.tier; }).join('/') +
        ' meeting=' + !!ST.svc.meeting.route(s, s.monthEvents.items.filter(function (it) { return it.uid === ev.uid; })[0], ev));
    }
  });
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
  if (s.over) break;
}
console.log('60 月：入口卡出现 ' + seen + ' 次，最优档即立项档 ' + picked + ' 次');
console.log('项目状态：', JSON.stringify((s.projects || []).map(function (p) { return { type: p.type, state: p.state }; })) || '无 projects 字段');
var PJ = ST.svc.project;
console.log('project 服务键：', Object.keys(PJ || {}));
