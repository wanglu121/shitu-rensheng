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
load('L5-content/orgs.js');
load('L5-content/matters.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst;
console.log('模板总数', (ST.content.templates || []).length);
var incAll = (ST.content.templates || []).filter(function (t) { return t.source === 'incident'; });
console.log('突发模板数', incAll.length, incAll.map(function (t) { return t.id; }).slice(0, 20).join(','));
var seen = {}, miss = 0;
for (var sd = 0; sd < 40; sd++) {
  var S = E.newRun(sd);
  for (var y = 1; y <= 2; y++) {
    S.date.y = y;
    var ms = G.incidentMonths(S);
    ms.forEach(function (m) {
      S.date.m = m;
      var inc = G.dueIncident(S);
      if (!inc) { miss++; return; }
      seen[inc.id] = (seen[inc.id] || 0) + 1;
    });
  }
}
console.log('未触发', miss, '命中种类', Object.keys(seen).length, Object.keys(seen).slice(0, 10).join(','));

var arr = Object.keys(seen).map(function (k) { return { k: k, n: seen[k] }; });
arr.sort(function (a, b) { return b.n - a.n; });
console.log('top10', arr.slice(0, 10).map(function (o) { return o.k + '(' + o.n + ')'; }).join(' '));
