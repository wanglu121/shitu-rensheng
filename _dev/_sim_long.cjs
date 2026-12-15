'use strict';
/* 长周期探针：验证升到处级（lv5）后项目链是否打通 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

function run(seed) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  var firstLv5 = -1, projects = 0, started = 0, offers = 0, lvSeen = {};
  var t0 = Date.now();
  for (var i = 0; i < 360; i++) {
    EV.autoPlay(s, 'good');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.pendingOffer) offers++;
    if (s.lv >= 5 && firstLv5 < 0) firstLv5 = i;
    lvSeen[s.lv] = (lvSeen[s.lv] || 0) + 1;
    var pj = ST.svc.project ? ST.svc.project.stateFor(s) : null;
    var act = pj && pj.active ? pj.active.length : 0;
    projects += act;
    E.nextMonth(s);
    if (s.over) break;
  }
  var all = s.projects || [];
  console.log('seed=' + seed + ': ' + (Date.now() - t0) + 'ms  终局lv=' + s.lv +
    ' 首次lv5=' + firstLv5 + '月 over=' + (s.over ? s.over.reason : 'no') +
    ' 项目总数=' + all.length + ' 在建月累计=' + projects +
    ' 待择岗月数=' + offers + ' 政绩=' + (s.perf ? s.perf.score : '-'));
  console.log('  lv分布(月)=' + JSON.stringify(lvSeen));
  if (all.length) console.log('  项目样例=' + all.slice(0, 5).map(function (p) {
    return p.name + '(' + (p.done ? '完' : p.terminated ? '烂尾' : '在建') + ')';
  }).join(' / '));
}
[20261215, 20261235, 20261242].forEach(run);
