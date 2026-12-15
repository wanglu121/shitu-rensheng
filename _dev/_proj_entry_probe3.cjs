'use strict';
/* 探针3：不同开局岗位下的入口卡出现与立项情况 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish, GEN = ST.svc.gen, P = ST.svc.pool;
var PJ = ST.svc.project;

function run(label, opts) {
  var s = E.newRun(20261214, opts || {});
  ST.svc.entry.accept(s);
  var seen = 0, started = 0;
  for (var i = 0; i < 60; i++) {
    var inst = GEN.instances(s);
    inst.forEach(function (ev) {
      if (ev.done || ev.incident) return;
      if ((ev.opts || []).some(function (o) { return o.startProject && o.startProject.approved; })) seen++;
    });
    EV.autoPlay(s, 'good');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    E.nextMonth(s);
    if (s.over) break;
  }
  var projs = s.projects || [];
  console.log(label + '：条线=' + ST.svc.inst.lineOf(s) + ' lv=' + s.lv +
    ' 入口卡出现=' + seen + ' 项目数=' + projs.length +
    (projs.length ? ' 状态=' + projs.map(function (p) { return p.state || p.stage || '?'; }).join(',') : ''));
}

run('默认开局');
run('发改局', {});
