'use strict';
/* 择岗接链后的 120 月职业轨迹探针：职级、任免、项目、政绩 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

function run(seed, mode) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  var offers = 0, projects = 0, lvMax = 0, lvTrace = [];
  var t0 = Date.now();
  for (var i = 0; i < 120; i++) {
    EV.autoPlay(s, mode);
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.pendingOffer) offers++;
    var pj = ST.svc.project ? ST.svc.project.stateFor(s) : null;
    var active = pj && pj.active ? pj.active.length : 0;
    projects += active;
    if (s.lv > lvMax) lvMax = s.lv;
    if (i % 12 === 11) lvTrace.push(s.lv);
    E.nextMonth(s);
    if (s.over) break;
  }
  var done = ST.svc.project ? ST.svc.project.stateFor(s) : null;
  console.log('seed=' + seed + ' mode=' + mode + ': ' + (Date.now() - t0) + 'ms  lv=' + s.lv +
    ' lvMax=' + lvMax + ' over=' + (s.over ? s.over.reason : 'no') +
    ' 待择岗月数=' + offers + ' 项目活跃累计=' + projects +
    ' 政绩=' + (s.perf ? s.perf.score : '-') + ' lvTrace(年末)=' + lvTrace.join(','));
  return { s: s, lvMax: lvMax, projects: projects };
}

[20261214, 20270101, 19990601].forEach(function (seed) { run(seed, 'good'); });
run(20261214, 'lazy');
run(20261214, 'mix');
