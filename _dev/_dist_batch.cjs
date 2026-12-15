'use strict';
/* 批量分布扫描：N 种子 × 最多 360 月，出政绩分布 / 晋升节奏 / 烂尾率
 * 用法：node _dist_batch.cjs <起始seed> <局数> [策略=good|mix] */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

var SEED0 = Number(process.argv[2] || 20270101);
var N = Number(process.argv[3] || 100);
var MODE = process.argv[4] || 'good';

var lvDist = {}, overDist = {}, lvFirst = {};   // lvFirst[lv] = 月数数组
var polBuckets = { '0-10': 0, '10-30': 0, '30-60': 0, '60-100': 0, '100+': 0 };
var totDone = 0, totTerm = 0, totActive = 0, totRuns = 0, totMonths = 0;
var chiefMonthsTot = 0, lvPath = {};            // lvPath: 终局lv → 平均到达月
var perRun = [];

for (var k = 0; k < N; k++) {
  var seed = SEED0 + k;
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  var seenLv = {}; seenLv[s.lv] = 0;
  var chiefMonths = 0, months = 0;
  for (var i = 0; i < 360; i++) {
    EV.autoPlay(s, MODE);
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.post && (s.post.kind === 'chief' || s.post.kind === 'chair')) chiefMonths++;
    E.nextMonth(s);
    months = i + 1;
    if (!(s.lv in seenLv)) seenLv[s.lv] = months;
    if (s.over) break;
  }
  totRuns++; totMonths += months;
  lvDist[s.lv] = (lvDist[s.lv] || 0) + 1;
  if (s.over) overDist[s.over.reason] = (overDist[s.over.reason] || 0) + 1;
  var projs = s.projects || [];
  var done = projs.filter(function (p) { return p.done; }).length;
  var term = projs.filter(function (p) { return p.terminated; }).length;
  var active = projs.length - done - term;
  totDone += done; totTerm += term; totActive += active;
  chiefMonthsTot += chiefMonths;
  var pol = ST.model.polTotal(s);
  if (pol < 10) polBuckets['0-10']++;
  else if (pol < 30) polBuckets['10-30']++;
  else if (pol < 60) polBuckets['30-60']++;
  else if (pol < 100) polBuckets['60-100']++;
  else polBuckets['100+']++;
  Object.keys(seenLv).forEach(function (lv) {
    (lvFirst[lv] = lvFirst[lv] || []).push(seenLv[lv]);
  });
  perRun.push({ seed: seed, months: months, lv: s.lv, pol: pol, done: done, term: term });
}

function avg(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
function med(a) { var b = a.slice().sort(function (x, y) { return x - y; }); return b[b.length >> 1]; }

console.log('=== 局数=' + totRuns + ' 平均存活=' + (totMonths / totRuns).toFixed(1) + ' 月 ===');
console.log('终局职级分布: ' + JSON.stringify(lvDist));
console.log('结局原因: ' + JSON.stringify(overDist));
console.log('政绩分布(未折权总额): ' + JSON.stringify(polBuckets));
console.log('项目: 完成=' + totDone + ' 烂尾=' + totTerm + ' 存量在办=' + totActive +
  ' 烂尾率=' + (totDone + totTerm ? (totTerm * 100 / (totDone + totTerm)).toFixed(1) + '%' : 'n/a'));
console.log('正职月份占比: ' + (chiefMonthsTot * 100 / totMonths).toFixed(1) + '%');
Object.keys(lvFirst).sort(function (a, b) { return a - b; }).forEach(function (lv) {
  console.log('首次到达 lv' + lv + ': 均值=' + avg(lvFirst[lv]).toFixed(0) + ' 月, 中位=' + med(lvFirst[lv]) + ' 月, n=' + lvFirst[lv].length);
});
