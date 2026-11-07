'use strict';
/* 单张模板渲染：node _dev/_one.js <模板id> [每条线次数] */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng','perf','punish','salary','promote','asset'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js'); load('L5-content/matters.js');
['template','instantiate','pool','generate','project','apply','panel','rest','family','offers','entry','postpath'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) {} });
load('L5-content/lines/index.js');
load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content', 'lines')).sort()
  .filter(function (n) { return /\.js$/.test(n) && n !== 'index.js'; })
  .forEach(function (n) { try { load('L5-content/lines/' + n); } catch (e) {} });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, I = ST.svc.inst;
var id = process.argv[2], N = parseInt(process.argv[3] || '2', 10);
var t = null;
ST.content.all().forEach(function (x) { if (x.id === id) t = x; });
if (!t) { console.log('未找到：' + id); process.exit(1); }
var s = E.newRun(2026);
['town','county','city','province','national'].forEach(function (b) {
  for (var n = 0; n < N; n++) {
    var st = Object.create(s);
    st.post = Object.create(s.post);
    st.post.band = b;
    var inst = I.build(t, st, 'one' + b + n);
    console.log('[' + b + '] ' + inst.title);
    console.log('    ' + inst.body);
    (inst.opts || []).forEach(function (o, i) { console.log('    ' + 'ABCD'[i] + ' ' + o.text); });
  }
});
