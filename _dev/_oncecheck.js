var fs=require('fs'),path=require('path');
var ROOT=path.resolve('..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(n=>load('L0-config/'+n+'.js'));
load('L1-model/state.js');load('L2-services/rng.js');load('L2-services/template.js');
load('L5-content/names.js');load('L5-content/matters.js');load('L5-content/orgs.js');load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(f=>/\.js$/.test(f)&&f!=='index.js').sort().forEach(f=>{try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(n=>load('L2-services/'+n+'.js'));
load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine,C=ST.content;
function noSlot(t){ if(!t) return false; var x=String(t.title||'')+String(t.body||'')+JSON.stringify(t.opts||''); return !/\{[a-zA-Z]+\}/.test(x); }
var all=(C.templates||[]);
var NS={}; all.forEach(function(t){ if(noSlot(t)) NS[t.id]=1; });
console.log('无占位符模板总数：'+Object.keys(NS).length);
var games=20, worst=0, viol=0, checked=0;
for (var g=0; g<games; g++){
  var s=E.newRun(900000+g);
  var cnt={};
  for (var m=0;m<120 && !s.over;m++){
    E.nextMonth(s);
    var evs = s.monthEvents; if (evs && !Array.isArray(evs) && evs.items) evs = evs.items; (Array.isArray(evs)?evs:[]).forEach(function(ev){
      if(!ev||!ev.tplId) return;
      if(!NS[ev.tplId]) return;
      cnt[ev.tplId]=(cnt[ev.tplId]||0)+1;
      checked++;
    });
  }
  Object.keys(cnt).forEach(function(k){ if(cnt[k]>1){viol++; if(cnt[k]>worst) worst=cnt[k]; console.log('  局'+g+' 重复 '+k+' ×'+cnt[k]);} });
}
console.log('检查实例 '+checked+' 次 · 无槽位模板重复出现 '+viol+' 例 · 单模板最多 '+worst+' 次');
