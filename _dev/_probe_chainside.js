/* ============================================================================
 * _dev/_probe_chainside.js —— 项目链「选择驱动分支」实测探针（2026-11-18）
 * ----------------------------------------------------------------------------
 * 用户反馈「选了重核数据，下次还是出重核数据；不同选项进入不同分支更是没有」。
 * 本探针用真实引擎起一条特大项目链，分别按：
 *   A 全程稳妥（每阶段选 great 档 → next 走 good 线）
 *   B 全程冒进（每阶段选 poor 档 → next 走 bad 线）
 *   C 中段变道（init 稳妥 → build 冒进 → done 稳妥）
 * 推完整条链，逐阶段打印 标题/分支标/上一阶段 next，验证：
 *   1) 不同选项确实进入不同分支（A 与 B 的 2/3/4 阶段标题不同）；
 *   2) 分支随每一阶段的选择实时变道（C 的第 3 阶段应翻成 bad 线）。
 * 用法：node _dev/_probe_chainside.js [seed]
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine;

function runPath(seed, mode, label, clu) {
  var s = E.newRun(seed, {});
  var p = ST.svc.project.start(s, {
    name: '临江数字经济产业园', size: 2.0, line: 'gov',
    cluster: clu || 'commerce_soe', place: '临江县'
  });
  var seq = [];
  for (var m = 0; m < 90 && !s.over; m++) {
    var ch = null;
    ST.svc.gen.instances(s).forEach(function (ev) {
      if (ev.chain && !(s.monthEvents.done || []).some(function (r) { return (r.uid || r.id) === ev.uid; })) ch = ev;
    });
    if (ch) {
      var idx = 0, i;
      if (mode === 'good') {           /* 每阶段选 great 档 */
        for (i = 0; i < ch.opts.length; i++) if (ch.opts[i].tier === 'great') { idx = i; break; }
      } else if (mode === 'bad') {     /* 每阶段选 poor 档 */
        for (i = 0; i < ch.opts.length; i++) if (ch.opts[i].tier === 'poor') { idx = i; break; }
      } else {                         /* C：init=great, build=poor, done=great, yield=poor */
        var want = (ch.stageNo === 2) ? 'poor' : (ch.stageNo === 4) ? 'poor' : 'great';
        for (i = 0; i < ch.opts.length; i++) if (ch.opts[i].tier === want) { idx = i; break; }
      }
      var prev = p.settled && p.settled.length ? p.settled[p.settled.length - 1] : null;
      seq.push({
        stage: ch.stageNo, total: ch.stageTotal,
        title: ch.title, side: ch.sideTag || '-',
        prevNext: prev ? (prev.next || '-') : '-',
        pct: ch.projPct
      });
      ST.svc.gen.markDone(s, ch.uid, idx);
    }
    E.nextMonth(s);
    if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
    if (p.done) break;
  }
  console.log('\n=== ' + label + '（seed=' + seed + '，cluster=' + (clu || 'commerce_soe') + '）===');
  seq.forEach(function (x) {
    console.log('  第' + x.stage + '/' + x.total + '阶段 [' + x.side + ']（上阶段next=' + x.prevNext + '，全程' + x.pct + '%）');
    console.log('    ' + x.title);
  });
  if (!seq.length) console.log('  （整局未出现链节点！）');
  return seq;
}

var seed = +(process.argv[2] || 20260401);
var CLU = process.argv[3] || 'commerce_soe';
var A = runPath(seed, 'good', 'A 全程稳妥线', CLU);
var B = runPath(seed, 'bad', 'B 全程冒进线', CLU);
var C = runPath(seed, 'mix', 'C 中段变道（稳妥→冒进→稳妥→冒进）', CLU);

/* 断言：A、B 在 2/3/4 阶段标题应不同；C 第 3 阶段应与 A 第 3 阶段不同、与 B 第 3 阶段一致侧 */
var diff = 0, same = 0;
for (var i = 1; i < Math.min(A.length, B.length); i++) {
  if (A[i].title !== B[i].title) diff++; else same++;
}
console.log('\n=== 校验 ===');
console.log('  A/B 标题不同阶段数=' + diff + '，相同阶段数=' + same + (diff >= 2 ? '  ✅ 分支生效' : '  ❌ 分支未生效'));
var c3 = C[2] ? C[2].side : '?';
console.log('  C 第3阶段分支标=' + c3 + (c3 === '冒进线' ? '  ✅ 中段变道生效' : '  ❌ 中段未变道'));
