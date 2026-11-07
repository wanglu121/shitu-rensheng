#!/usr/bin/env node
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){ load('L0-config/'+n+'.js'); });
load('L1-model/state.js');
load('L2-services/rng.js'); load('L2-services/perf.js'); load('L2-services/punish.js'); load('L2-services/salary.js'); load('L2-services/promote.js'); load('L5-content/names.js');
['L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/linkage.js','L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(function(f){ load(f); });
var ST=global.ST, E=ST.rt.engine;
var seed=20261031>>>0, runs=30;
var errors=[];
function playOne(sd){
  var s=E.newRun(sd); var guard=0;
  while(!s.over && guard++<1200) E.nextMonth(s);
  if(!s.over) errors.push('seed='+sd+' 跑满 1200 月未结束');
  ST.model.ATTRS.forEach(function(a){ var v=s.attrs[a.key]; if(typeof v!=='number'||!isFinite(v)) errors.push(sd+' '+a.key+' 非数字'); else if(v<a.min) errors.push(sd+' '+a.key+'='+v+' 低于下限'); else if(v>a.max) errors.push(sd+' '+a.key+'='+v+' 超上限'); });
  return s;
}
var t0=Date.now(), names={}, endings={}, ages=[];
for(var i=0;i<runs;i++){
  var sd=(seed+i*7919)>>>0;
  var s=playOne(sd);
  ages.push(s.age); names[s.name]=1;
  var k=(s.over&&s.over.ending&&s.over.ending.name)||'未结束';
  endings[k]=(endings[k]||0)+1;
}
var sum=(ST.cfg&&ST.cfg.summary)?ST.cfg.summary():{pass:0,total:0};
console.log('冒烟测试 · '+runs+' 局 · '+((Date.now()-t0)/1000).toFixed(1)+'s');
console.log('  配置自检   '+sum.pass+' / '+sum.total+(sum.allOK?' 全绿':' 有失败项'));
console.log('  退休年龄   '+ages.join(', '));
console.log('  不同姓名   '+Object.keys(names).length+' 个');
console.log('  结局分布   '+JSON.stringify(endings));
if(errors.length){ console.log('  ❌ '+errors.length+' 个问题：'); errors.slice(0,12).forEach(function(e){console.log('     '+e);}); process.exit(1); }
console.log('  ✅ 无异常');
