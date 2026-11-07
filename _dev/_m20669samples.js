/* 打印三个典型岗位的身份三段，供人眼核对（m20669） */
'use strict';
var path = require('path'); var fs = require('fs');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f); } catch (e) { } });
['instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote']
  .forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');
var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine;
var s = E.newRun(20261106);
var rng = ST.svc.rng.stream(s, 'sample');

[['county', 2, null, null, 'mca'],
 ['county', 3, null, null, 'mca'],
 ['province', 6, null, null, 'dev'],
 ['city', 5, null, null, 'gov'],
 ['town', 3, null, null, 'gov'],
 ['national', 9, null, null, 'fin'],
 ['national', 10, null, null, 'dev'],
 ['national', 11, null, null, 'dev']].forEach(function (c, i) {
  var tt = c[3] || PP.titleAt(c[0], c[1]);
  var kk = c[2] || PP.kindAt(c[0], c[1], tt);
  var p = PP.candidate(s, rng, { band: c[0], lv: c[1], kind: kk, title: tt, line: c[4] });
  p.kind = kk; p.title = tt; p.line = c[4]; p.band = c[0];
  p.clusters = PP.lineClusters(c[4]);
  var probe = { post: p, lv: c[1], seed: s.seed + ':smp' + i, worldAxis: s.worldAxis, entry: { line: c[4] } };
  var id = PP.identities(probe);
  var duty = PP.dutyText(probe);
  var fl = PP.placeFlavor(probe);
  console.log('—— ' + c[0] + ' lv' + c[1] + ' ' + tt + '（' + kk + '） ——');
  console.log('  身份：' + [id.committee, id.board, id.admin].filter(Boolean).join('，'));
  console.log('  简称：' + PP.shortTitle(probe));
  console.log('  分管：' + (duty || '(无)'));
  console.log('  地方：' + (fl || '(中央不写风土)'));
  console.log('');
});