#!/usr/bin/env node
/* _dev/_incfreq.js —— 临时探针：突发事件年频次分布（用户 m03474「一年不超过3次」）
 * 只统计，不断言，用来给发行频率定标。 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines'))
  .filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f.replace(/\.js$/, '') + '.js'); } catch (e) { } });
try { load('L2-services/postpath.js'); } catch (e) { }
try { load('L5-content/orgs.js'); } catch (e) { }
try { load('L2-services/worldtree.js'); } catch (e) { }
try { load('L2-services/entry.js'); } catch (e) { }
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;

var dist = { 0: 0, 1: 0, 2: 0, 3: 0 };
var years = 0, totalInc = 0, gaps = [], bad = [];
var seeds = [5, 77, 2026, 77001, 20284788, 20292707, 555, 9091];

seeds.forEach(function (seed) {
  var s = E.newRun(seed);
  if (ST.svc.entry) ST.svc.entry.accept(s);
  var lastM = null, lastY = null;
  for (var i = 0; i < 15 * 12; i++) {
    var y = s.date.y;
    var mm = G.incidentMonths(s);
    if (mm.indexOf(s.date.m) >= 0) {
      totalInc++;
      if (lastY === y && lastM !== null) gaps.push((s.date.m - lastM + 12) % 12);
      lastM = s.date.m; lastY = y;
      var k = 'i' + (s.seq = (s.seq || 0) + 1);
      if (mm.length > 3) bad.push(seed + '/' + y + ' → ' + mm.length);
    }
    G.monthly(s, s.date.month || undefined);
    /* 每月推进（不办事件，只看通道会不会重复触发） */
    E.nextMonth(s);
    if (s.over) break;
  }
  for (var yy = 1; yy <= 15; yy++) {
    var tmp = E.newRun(seed);
    tmp.date.y = yy;
    var n = G.incidentMonths(tmp).length;
    dist[n] = (dist[n] || 0) + 1;
    years++;
  }
});

console.log('每年突发次数分布（' + seeds.length + ' 种子 × 15 年 = ' + years + ' 年）：');
Object.keys(dist).forEach(function (k) {
  var pct = (dist[k] / years * 100).toFixed(1);
  console.log('  ' + k + ' 次/年：' + dist[k] + ' 年（' + pct + '%）');
});
var avg = (1 * dist[1] + 2 * dist[2] + 3 * dist[3]) / years;
console.log('  期望值：' + avg.toFixed(2) + ' 次/年');
console.log('实跑 15 年注入次数合计：' + totalInc + '（理论上限 ' + (15 * seeds.length * G.INCIDENT_MAX) + '）');
if (gaps.length) {
  gaps.sort(function (a, b) { return a - b; });
  console.log('同年两次突发的最小月间隔：' + gaps.slice(0, 6).join(',') + '（0＝连续两个月）');
}
if (bad.length) console.log('⚠ 超 3 次：' + bad.join(' '));
