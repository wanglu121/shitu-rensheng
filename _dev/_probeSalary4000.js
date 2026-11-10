#!/usr/bin/env node
/* _dev/_probeSalary4000.js v3 — 只查一个事实：SAL.init 里的 C.unitBase 是谁 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, SAL = ST.svc.salary;
var C = ST.cfg.salary;
console.log('cfg.unitBase ==', JSON.stringify(C.unitBase),
  'keys', Object.keys(C.unitBase).join(','));

function run(seed, band) {
  var s = E.newRun(seed);
  s.post.band = band;
  console.log('inside run: post.band=' + s.post.band,
    '| ST.cfg.salary===module cfg?', ST.cfg.salary === C,
    '| before init base=' + s.pay.base);
  SAL.init(s, ST.svc.rng.stream(s, 'world'));
  console.log('  after init: unitBase[province]=' + C.unitBase.province,
    '| s.pay.base=' + s.pay.base, '| monthly=' + SAL.monthly(s));
  return s;
}

run(20260101, 'province');
run(20260101, 'national');
