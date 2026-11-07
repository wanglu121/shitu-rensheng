'use strict';
var path=require('path'), ROOT=path.resolve(__dirname,'..'); global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js');
['rng','perf','punish','salary','promote','asset','template','instantiate','pool','generate','project','apply','panel','rest','family','offers','entry','postpath'].forEach(function(n){try{load('L2-services/'+n+'.js');}catch(e){}});
load('L5-content/lines/index.js');
var fs=require('fs'), dir=path.join(ROOT,'L5-content/lines');
fs.readdirSync(dir).forEach(function(f){ if(/\.js$/.test(f)&&f!=='index.js') try{load('L5-content/lines/'+f);}catch(e){} });
var ST=global.ST, all=ST.content.all();
var byLine={}, gate={C:[1,4,5,7],D:[1,2,4,5,6],E:[2,3,5,7],M:[3,5,6],P:[2,3,6]};
all.forEach(function(t){ (byLine[t.line||'gov']=byLine[t.line||'gov']||[]).push(t); });
var rows=Object.keys(byLine).map(function(k){
  var arr=byLine[k], c0=arr.filter(function(t){return gate.C.indexOf(t.phase)>=0;}).length;
  return {line:k,total:arr.length,lv0C:c0};
}).sort(function(a,b){return a.lv0C-b.lv0C;});
rows.forEach(function(r){ if(r.lv0C<10) console.log(pad(r.line,10), 'total', pad(r.total,4), 'lv0(C gate)', r.lv0C); });
function pad(s,n){s=''+s;while(s.length<n)s+=' ';return s;}
console.log('--- 总计', all.length, '张');
