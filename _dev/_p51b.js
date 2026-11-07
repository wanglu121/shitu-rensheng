var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js'); load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,AP=ST.svc.appoint,E=ST.rt.engine,s=E.newRun(20270210);
function show(label,c){
  var pk=AP.appointPack(s,c,'promote');
  console.log('=== '+label+'  ['+pk.files.map(function(f){return f.type;}).join('+')+']');
  pk.files.forEach(function(f){ if(f.type!=='GB'){ console.log('  '+f.org+' | '+f.docNo+' | '+f.docTitle); console.log('    '+f.body.replace(/\n/g,' ')); } });
}
show('监察长（县）',{kind:'chief',title:'监察长',lv:5,band:'county',sys:'supervisory',deptName:'监察院',display:'监察长'});
show('副监察长（县）',{kind:'deputy',title:'副监察长',lv:4,band:'county',sys:'supervisory',deptName:'监察院',display:'副监察长'});
show('常议会主任（市）',{kind:'chief',title:'常议会主任',lv:6,band:'city',sys:'peoplecongress',deptName:'常议会',display:'常议会主任'});
show('常议会副主任（县）',{kind:'deputy',title:'常议会副主任',lv:4,band:'county',sys:'peoplecongress',deptName:'常议会',display:'常议会副主任'});
show('省长（选举）',{kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长'});
show('省长（代理）',{kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长',acting:true});
