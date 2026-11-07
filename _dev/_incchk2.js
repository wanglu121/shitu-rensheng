'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng','perf','punish','salary','promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js'); load('L5-content/matters.js');
['template','instantiate','pool','generate','project','apply','panel'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath','worldtree','entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst;
var incAll = (ST.content.templates || []).filter(function (t) { return t.source === 'incident'; });
var byRole = {};
incAll.forEach(function (t) { (t.roles||[]).forEach(function (r) { byRole[r] = (byRole[r]||0)+1; }); });
console.log('突发模板 64 张角色分布', JSON.stringify(byRole));
var S = E.newRun(0);
console.log('lv', S.lv, 'role', I.roleOf(S), 'gate', JSON.stringify(I.gateOf(S.lv)), 'line', I.lineOf(S));
var cand = I.pickable(S, incAll);
console.log('cand', cand.length, cand.map(function(t){return t.id;}).join(','));
var mine = cand.filter(function (t) { return (t.line || 'gov') === I.lineOf(S); });
console.log('mine', mine.length);
