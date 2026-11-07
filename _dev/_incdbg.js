'use strict';
var path=require('path'); var ROOT=path.resolve(__dirname,'..'); global.window=global;
function load(rel){require(path.join(ROOT,rel));}
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
 .forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js');
['rng','perf','punish','salary','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L5-content/names.js');load('L5-content/orgs.js');load('L5-content/matters.js');
['template','instantiate','pool','generate','project','apply','panel'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv']
 .forEach(function(n){load('L5-content/lines/'+n+'.js');});
['postpath','worldtree','entry'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine,G=ST.svc.gen,I=ST.svc.inst;
[0,1,2,3,4].forEach(function(sd){
  var S=E.newRun(sd);
  console.log('seed',sd,'post=',JSON.stringify(S.post),'lineOf=',I.lineOf(S),'mine=',I.incidentMine(S).length,'pool=',I.incidentPool(S).length);
});
