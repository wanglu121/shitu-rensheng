#!/usr/bin/env node
/* _dev/measure_health.js —— 干净版：测好打法/偷懒打法的真实月流失与稳态健康 */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine, G = ST.svc.gen, AP = ST.svc.apply;
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
function play(s, mode) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  var drain = 0, n = 0, slots = (G.slotsLeft ? G.slotsLeft(s) : 3);
  items.forEach(function (ev) {
    if (ev.incident || ev.done || n >= slots) return;
    var ins = G.byUid(s, ev.uid); if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'lazy' ? opts[opts.length - 1] : opts[0], idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec && rec.d && typeof rec.d.health === 'number') drain += rec.d.health;
    if (rec) n++;
  });
  items.forEach(function (ev) {
    if (!ev.incident || ev.done) return;
    var ins = G.byUid(s, ev.uid); if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'lazy' ? opts[opts.length - 1] : opts[0], idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec && rec.d && typeof rec.d.health === 'number') drain += rec.d.health;
  });
  return drain;
}
function run(seed, mode) {
  var s = E.newRun(seed, {});
  var guard = 0, totalDrain = 0, months = 0;
  while (!s.over && guard++ < 24) {
    E.nextMonth(s);                 // 恢复上月损耗 + 刷新
    var d = play(s, mode);          // 本月事件损耗
    totalDrain += d; months++;
    if (s.attrs.health <= 10.5) break;  // 触底即停
  }
  return { seed: seed, mode: mode, months: months, avgDrain: (totalDrain / months).toFixed(1), endHp: s.attrs.health.toFixed(1) };
}
[20261111, 777, 4242, 991].forEach(function (sd) {
  console.log(JSON.stringify(run(sd, 'good')) + '   ' + JSON.stringify(run(sd, 'lazy')));
});
