#!/usr/bin/env node
/* _dev/balancecheck.js —— 长局数值体检：健康曲线 / 政绩累计与实际折权 / f₂ 是否饱和
 * 用法: node _dev/balancecheck.js [seed] [月数] [策略]
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L2-services/rest.js');
load('L2-services/apply.js');
load('L2-services/pool.js');
load('L5-content/names.js');
load('L5-content/orgs.js');
load('L2-services/worldtree.js');
load('L2-services/template.js');
load('L2-services/instantiate.js');
load('L2-services/pool.js');
load('L2-services/generate.js');
load('L2-services/project.js');
load('L2-services/panel.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine;
var seed = parseInt(process.argv[2] || '77', 10) >>> 0;
var months = parseInt(process.argv[3] || '480', 10);
var mode = process.argv[4] || 'good';

var s = E.newRun(seed);
if (s.entry) ST.svc.entry.accept(s);

var rows = [];
for (var m = 1; m <= months && !s.over; m++) {
  ST.viewAuto = null;
  /* 每月办满三件（复刻浏览器 ?auto=good 的最优倾向） */
  autoPlay(s, mode);
  E.nextMonth(s);
  if (s.pendingOffer && E.resolvePending) E.resolvePending(s, mode === 'lazy' ? 'worst' : (mode === 'mix' ? 'rand' : 'best'));
  if (m % 12 === 0 || s.over) {
    var n = ST.svc.promote.norms(s);
    rows.push({
      y: s.date.y, lv: s.lv, age: s.age,
      health: Math.round(s.attrs.health), pol: Math.round(ST.model.polTotal(s)),
      polD: n.detail.polPts, bz: n.detail.bz, f2: +n.f2.toFixed(2),
      perf: Math.round(s.perf.score || 0), pv: s.lastPromoPv || ''
    });
  }
}
console.log('=== 长局体检 seed=' + seed + ' ' + mode + ' ===');
console.log(' 年  职级 年龄 健康 政绩(累计) 政绩(折权) Bz  f2  绩效');
rows.forEach(function (r) {
  console.log(' ' + String(r.y).padStart(3) + '  lv' + r.lv + '  ' + String(r.age).padStart(3) +
    '  ' + String(r.health).padStart(3) + '   ' + String(r.pol).padStart(6) + '   ' +
    String(r.polD).padStart(7) + '  ' + String(r.bz).padStart(3) + '  ' + String(r.f2).padStart(4) +
    '  ' + String(r.perf).padStart(3));
});
if (s.over) console.log('结局：' + (s.over.reason || s.over.kind || '') + ' @ ' + s.date.y + '年');

/* 政绩台账拆解：按年统计入账笔数与总额，看链结算频率 */
var byY = {};
(s.polLedger || []).forEach(function (e) {
  var k = e.y;
  byY[k] = byY[k] || { n: 0, sum: 0, exempt: 0, notes: {} };
  byY[k].n++;
  byY[k].sum += e.amount;
  if (e.decayExempt) byY[k].exempt += e.amount;
  var nm = String(e.note || '').split('·')[0];
  byY[k].notes[nm] = (byY[k].notes[nm] || 0) + e.amount;
});
console.log('=== 政绩台账按年 ===');
Object.keys(byY).sort(function (a, b) { return a - b; }).forEach(function (k) {
  var r = byY[k];
  var top = Object.keys(r.notes).sort(function (a, b) { return r.notes[b] - r.notes[a]; }).slice(0, 3)
    .map(function (n) { return n + ':' + Math.round(r.notes[n]); }).join(' ');
  console.log(' y' + String(k).padStart(2) + ' 笔数 ' + String(r.n).padStart(3) +
    ' 合计 ' + String(Math.round(r.sum)).padStart(5) + ' 免折 ' + String(Math.round(r.exempt)).padStart(4) + '  ' + top);
});
console.log('台账总笔数 ' + (s.polLedger || []).length);

function autoPlay(s, mode) {
  var gen = ST.svc.gen, ap = ST.svc.apply;
  var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
  var rng = ST.svc.rng.stream(s, 'auto');
  var list = gen.instances(s);
  var n = 0;
  list.forEach(function (ev) {
    if (n >= gen.slotsLeft(s) || ev.done) return;
    var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'good' ? opts[0]
      : mode === 'lazy' ? opts[opts.length - 1]
      : opts[Math.floor(rng.next() * opts.length)];
    var rec = gen.markDone(s, ev.uid, ev.opts.indexOf(pick));
    if (!rec) return;
    ap.delta(s, rec.d, null);
    n++;
  });
  return n;
}

