'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
var ST = global.ST;
[0,1,2,3,7,42,2026,12345].forEach(function (sd) {
  var vals = [];
  for (var y = 1; y <= 2; y++) for (var m = 1; m <= 12; m++) {
    var h = ST.svc.rng.hash('incident|' + sd + '|' + y + '|pick:' + m);
    var r = ST.svc.rng.at(h, 'incident-flow');
    vals.push(r.next());
  }
  console.log('seed', sd, 'first-vals', vals.map(function (v) { return v.toFixed(3); }).join(' '));
});
