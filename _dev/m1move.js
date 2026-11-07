/* 落点分布 + 综合分直方图 */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r){ require(path.join(ROOT, r)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending']
  .forEach(function(n){ load('L0-config/'+n+'.js'); });
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js'); load('L5-content/names.js'); load('L2-services/template.js'); load('L2-services/instantiate.js'); load('L2-services/pool.js'); load('L2-services/generate.js'); load('L2-services/project.js'); load('L2-services/apply.js'); load('L2-services/panel.js'); load('L5-content/lines/index.js'); load('L5-content/lines/gov.js',
 'L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');
var ST = global.ST;
var play = require('./_play.js')(ST);
function run(N, mode) {
  var cnt = { promote:0, reuse:0, rotate:0, stay:0, marginal:0 };
  var hist = {}, attrHist = {};
  for (var n=0;n<N;n++){
    var s = ST.rt.engine.newRun(77000+n*137, {});
    var guard = 0;
    while (!s.over && guard++ < 800) {
      play(s, mode);
      var y0 = s.date.y;
      ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
      if (s.date.y > y0 && s.lastOutcome && s.lastOutcome.y === y0) {
        var o = s.lastOutcome.outcome;
        cnt[o] = (cnt[o]||0)+1;
        if (o !== 'promote' && s.lastOutcome.score != null) {
          var b = Math.floor(s.lastOutcome.score*10)/10;
          hist[b] = (hist[b]||0)+1;
        }
      }
    }
  }
  return { cnt: cnt, hist: hist };
}
['good','mix','lazy'].forEach(function(m){
  var r = run(120, m);
  var tot = 0; Object.keys(r.cnt).forEach(function(k){ tot += r.cnt[k]; });
  var pct = {}; Object.keys(r.cnt).forEach(function(k){ pct[k] = (r.cnt[k]/tot*100).toFixed(1)+'%'; });
  var hs = Object.keys(r.hist).sort(function(a,b){return a-b;})
    .map(function(k){ return k+':'+r.hist[k]; }).join(' ');
  console.log(m, '共'+tot, JSON.stringify(pct));
  console.log('   平级综合分分布', hs);
});
