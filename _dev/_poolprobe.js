var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js'); load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine,G=ST.svc.gen,PL=ST.svc.pool,I=ST.svc.inst;
var s=E.newRun(20261225);
var breakdown=null;

for(var mi=0;mi<12;mi++){
  var before=s.pool.length;
  var cnt={wasLast:0,fpInCool:0,inMonth:0,cool:0,esc:0,pushable:0,notInPool:0};
  (s.pool||[]).forEach(function(it){
    if(it.inMonth) cnt.inMonth++;
    if(it.cool>0) cnt.cool++;
    if(it.esc>0) cnt.esc++;
    if(PL.wasLast(s,it.tplId)) cnt.wasLast++;
    if(it.fp && PL.fpInCool(s,it.fp,G.FP_COOL)) cnt.fpInCool++;
    if(!it.inMonth && it.cool<=0 && it.esc<=0 && PL.pushable(s,ST.content.templates).some) cnt.pushable++;
  });
  // 真正的可推数
  var pseudo = (s.pool||[]).filter(function(it){
    if(it.inMonth || it.cool>0 || it.esc>0) return false;
    if(PL.wasLast(s,it.tplId)) return false;
    if(it.fp && PL.fpInCool(s,it.fp,G.FP_COOL)) return false;
    var t = ST.content.templates.find(function(x){return x.id===it.tplId;});
    return t && (PL.pushable(s,[t])||[]).length>0;
  }).length;

  E.nextMonth(s);
  var evs=s.monthEvents.items||[];
  var nPool=evs.filter(function(x){return x&&x.uid&&x.uid[0]==='t';}).length;
  var nFly=evs.filter(function(x){return x&&x.uid&&x.uid[0]!=='t'&&!x.incident;}).length;
  console.log('月'+(mi+1)+': 池前'+before+' 可推'+pseudo+' → 池出'+nPool+' 现生成'+nFly+' 总'+evs.length);
}
