'use strict';
var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){load('L0-config/'+n+'.js');});
['L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(load);
var ST=global.ST;
var s=ST.rt.engine.newRun(1234,{});
var n=0,t=0;
for(var i=0;i<200;i++){ t++; if(ST.svc.project.canStart(s)) n++; }
console.log('canStart true',n,'/',t);
console.log('start ret', typeof ST.svc.project.start);
var p=ST.svc.project.start(s,{name:'测试项目',size:1.5,line:'gov',cluster:'tech',place:'随云县'});
console.log('project', p && p.id, (s.projects||[]).length);
