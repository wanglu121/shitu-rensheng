/* ============================================================================
 * _dev/perf.js —— 单局完整跑：逐月打点，找出最慢的月
 *============================================================================ */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js'); load('L2-services/perf.js'); load('L2-services/punish.js'); load('L2-services/salary.js');
load('L2-services/promote.js'); load('L5-content/names.js');
load('L2-services/template.js'); load('L2-services/instantiate.js'); load('L2-services/pool.js');
load('L2-services/generate.js'); load('L2-services/project.js'); load('L2-services/apply.js');
load('L2-services/panel.js'); load('L2-services/linkage.js'); load('L5-content/lines/index.js');
load('L5-content/lines/gov.js'); load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine;
var seed = parseInt(process.argv[2]||'20261031',10)>>>0;
var s = E.newRun(seed);
var T0 = Date.now();
var max = [], topN = 1000, bad = 0;
var cur;
while (!s.over) {
  var t0 = Date.now();
  E.nextMonth(s);
  cur = Date.now() - t0;
  if (cur > 5) { max.push(cur + '@m' + (s.date.y*12+s.date.m) + '/' + s.lv + '/' + (s.post && s.post.deptName)); }
}
var total = Date.now()-T0;
console.log('full run ' + total + 'ms; slow months (' + max.length + ') top10:');
max.sort(function(a,b){return a-b;});
max.slice(0,10).forEach(function(x){ console.log('  ' + x); });
console.log('months=' + (s.date.y*12+s.date.m), 'avg=(hours)', total/(1000*60*60), 's');
