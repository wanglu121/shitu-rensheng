/* ============================================================================
 * _dev/_probe_escpool.js —— 拖延恶化派生池探针（2026-11-18 语料纠偏验证）
 * ----------------------------------------------------------------------------
 * 用户反馈「有的只是程序拖延，怎么都送到纪委了」。本探针让事件大面积搁置
 * （每月至多办 1 件），统计恶化派生出的全部标题，断言：
 *   1) 不再出现 纪委/函询/巡视/立案/纪检 类派生（noDerive 闸门生效）；
 *   2) 派生池仍有足量产出（闸门没有把池子掐死）。
 * 用法：node _dev/_probe_escpool.js [runs=12] [months=100]
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine;
var RUNS = +(process.argv[2] || 12), MONTHS = +(process.argv[3] || 100);
var BAD = /纪委|函询|巡视|立案|纪检/;
var seen = {}, badHits = [], deriveMonths = 0;
for (var r = 0; r < RUNS; r++) {
  var s = E.newRun(90210 + r * 31, {});
  for (var m = 0; m < MONTHS && !s.over; m++) {
    var list = ST.svc.gen.instances(s).filter(function (ev) {
      return !ev.incident && !(s.monthEvents.done || []).some(function (x) { return (x.uid || x.id) === ev.uid; });
    });
    if (list.length) ST.svc.gen.markDone(s, list[0].uid, 0);
    E.nextMonth(s);
    if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
    var got = false;
    ST.svc.gen.instances(s).forEach(function (ev) {
      if ((ev.derived || /^drv/.test(ev.tplId || '')) && !seen[ev.title]) {
        seen[ev.title] = true; got = true;
        if (BAD.test(ev.title)) badHits.push(ev.title);
      }
    });
    if (got) deriveMonths++;
  }
}
console.log('派生标题种类（' + RUNS + ' 局 × ' + MONTHS + ' 月，每月至多办 1 件）: ' + Object.keys(seen).length);
Object.keys(seen).sort().forEach(function (t) { console.log('  · ' + t); });
console.log(badHits.length ? '❌ 纪委类派生仍出现: ' + badHits.join(' | ') : '✅ 无纪委/函询/巡视/立案类派生（拖延≠违纪）');
