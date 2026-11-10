#!/usr/bin/env node
/* _dev/_findinc.js —— 找一个「第 1 年 1 月就有围猎」的种子，供截图验收用。
 * 用法：node _dev/_findinc.js [lv] [年] [月]
 */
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
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines'))
  .filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f.replace(/\.js$/, '')); } catch (e) { } });
load('L5-content/orgs.js');
['worldtree', 'postpath', 'entry'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;
var lv = parseInt(process.argv[2] || '0', 10);
var y = parseInt(process.argv[3] || '1', 10);
var m = parseInt(process.argv[4] || '1', 10);
var found = 0;
for (var seed = 2026; seed < 3000 && found < 5; seed++) {
  var s = E.newRun(seed);
  s.lv = lv;
  s.date.y = y; s.date.m = m;
  var ms = G.incidentMonths(s);
  if (ms.indexOf(m) >= 0) {
    var t = G.dueIncident(s);
    console.log('seed=' + seed + '  lv' + lv + '  第' + y + '年' + m + '月  命中 ' + (t ? t.id + '「' + t.title + '」' : '（空）'));
    found++;
  }
}
if (!found) console.log('没找到，换个 lv/年/月 再试');
