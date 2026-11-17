/* ============================================================================
 * _dev/_probe_subtrack.js —— 真实引擎链路的僚属(sub)轨迹+归因探针（2026-11-18）
 * ----------------------------------------------------------------------------
 * 用户反馈「僚属的值还是大概率降低」。真实引擎 newRun→_play→nextMonth，
 * 逐月记录 s.attrs.sub 与每件办理的 d.sub 正负构成，定位单边下滑来源。
 * 用法：node _dev/_probe_subtrack.js [runs=20] [months=120] [mode=mix]
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine;
var play = require('./_play.js')(ST);
var RUNS = +(process.argv[2] || 20), MONTHS = +(process.argv[3] || 120), MODE = process.argv[4] || 'mix';
var down = 0, up = 0, flat = 0, tot = 0;
var starts = [], ends = [], mins = [];
var evPos = 0, evNeg = 0, evZero = 0, evSum = 0, evPosSum = 0, evNegSum = 0;
var negSamples = {};
var _play = play;
/* 包一层统计 d.sub */
function playCount(s, mode) {
  var list = ST.svc.gen.instances(s);
  var done = 0;
  list.forEach(function (ev) {
    if (done >= 3) return;
    var doneRec = (s.monthEvents.done || []).some(function (r) { return (r.uid || r.id) === ev.uid; });
    if (doneRec) return;
    var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
    var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick;
    if (mode === 'good') pick = opts[0];
    else if (mode === 'lazy') pick = opts[opts.length - 1];
    else {
      var ok = opts.filter(function (o) { return o.tier !== 'poor'; });
      var pool = ok.length ? ok : opts;
      pick = pool[Math.floor(ST.svc.rng.stream(s, 'pick').next() * pool.length)];
    }
    var idx = ev.opts.indexOf(pick);
    var rec = ST.svc.gen.markDone(s, ev.uid, idx);
    if (!rec) return;
    var dv = (rec.d && typeof rec.d.sub === 'number') ? rec.d.sub : 0;
    evSum += dv;
    if (dv > 1e-9) { evPos++; evPosSum += dv; }
    else if (dv < -1e-9) { evNeg++; evNegSum += dv; var k = ev.tplId || ev.id || '?'; negSamples[k] = (negSamples[k] || 0) + 1; }
    else evZero++;
    ST.svc.apply.delta(s, rec.d, { tier: rec.tier });
    done++;
  });
  return done;
}
for (var r = 0; r < RUNS; r++) {
  var s = E.newRun(77000 + r * 137, {});
  starts.push(s.attrs.sub);
  var prev = s.attrs.sub, min = prev;
  for (var m = 0; m < MONTHS && !s.over; m++) {
    playCount(s, MODE);
    E.nextMonth(s);
    if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
    var cur = s.attrs.sub;
    if (cur < prev - 1e-9) down++; else if (cur > prev + 1e-9) up++; else flat++;
    tot++; prev = cur; if (cur < min) min = cur;
  }
  ends.push(prev); mins.push(min);
}
var avg = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; };
console.log('--- 策略 ' + MODE + '（' + RUNS + ' 局 × ' + MONTHS + ' 月，真实引擎）---');
console.log('  月度方向: 降=' + (100 * down / tot).toFixed(1) + '% 升=' + (100 * up / tot).toFixed(1) + '% 平=' + (100 * flat / tot).toFixed(1) + '%');
console.log('  起点=' + avg(starts).toFixed(1) + ' 终点=' + avg(ends).toFixed(1) + ' 过程最低=' + avg(mins).toFixed(1));
console.log('  办理件 sub: 正=' + evPos + '(Σ+' + evPosSum.toFixed(1) + ') 负=' + evNeg + '(Σ' + evNegSum.toFixed(1) + ') 零=' + evZero + ' 净=' + evSum.toFixed(1) + ' 件均=' + (evSum / (evPos + evNeg + evZero)).toFixed(3));
var top = Object.keys(negSamples).sort(function (a, b) { return negSamples[b] - negSamples[a]; }).slice(0, 12);
console.log('  负 sub 高频模板: ' + top.map(function (k) { return k + '×' + negSamples[k]; }).join(', '));
