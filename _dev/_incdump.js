#!/usr/bin/env node
/* _dev/_incdump.js —— 完全按浏览器流程（newRun → entry.accept → 首月事件）检查突发卡是否出现。
 * 用法：node _dev/_incdump.js [seed]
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
['worldtree', 'postpath', 'entry', 'family', 'asset'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;
var seed = parseInt(process.argv[2] || '2027', 10);
var s = E.newRun(seed);
if (ST.svc.entry) ST.svc.entry.accept(s);
console.log('seed=' + s.seed + ' date=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv);
console.log('incidentMonths=' + JSON.stringify(G.incidentMonths(s)));
console.log('trap pool=' + ST.svc.inst.incidentPool(s).length);
var me = s.monthEvents || {};
console.log('items=' + (me.items || []).length);
(me.items || []).forEach(function (it, i) {
  var ins = G.byUid ? G.byUid(s, it.uid) : null;
  console.log(' ' + i + ' ' + it.tplId + (it.incident ? ' [突发]' : '') + (ins && ins.title ? ' 《' + ins.title + '》' : ''));
});
