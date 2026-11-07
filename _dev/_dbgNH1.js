'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng','perf','punish','salary','promote','project','apply','panel','template','instantiate','pool','generate','worldtree','postpath','entry','offers','appoint'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more'].forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, PP = ST.svc.postpath;
var s = E.newRun(20260114); EN.accept(s);
function ids() { var a = []; (s.pool || []).forEach(function (x) { a.push(x.tplId); }); return a; }
console.log('before band', s.post.band, '| line', s.post.line, '| pool', ids().length);
console.log('  ', ids().slice(0, 10).join(', '));
var pb = PP.genPost(s, 'ministry', ST.svc.rng.at(s.seed, 'moved'));
console.log('new band', pb.band, '| dept', pb.deptName, '| line', pb.line);
s.post = pb; s.entry.band = 'ministry';
EN.accept(s);
console.log('after band', s.post.band, '| accepted', s.entry.accepted, '| pool', ids().length);
console.log('  ', ids().slice(0, 10).join(', '));
console.log('poolBand', s.entry.poolBand, '| poolLine', s.entry.poolLine, '| month', (s.monthEvents.items||[]).length);
