var fs=require('fs'),path=require('path');
var ROOT=path.resolve('..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(n=>load('L0-config/'+n+'.js'));
load('L1-model/state.js');load('L2-services/rng.js');load('L2-services/template.js');
load('L5-content/names.js');load('L5-content/matters.js');load('L5-content/orgs.js');load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(f=>/\.js$/.test(f)&&f!=='index.js').sort().forEach(f=>{try{load('L5-content/lines/'+f);}catch(e){}});
var C=global.ST.content, T=C.templates||[];
var byLine={},slotless=0,total=0;
function slotlessOf(t){
  var s=JSON.stringify((t.title||'')+(t.body||'')+(t.opts?JSON.stringify(t.opts):''));
  return !/\{[a-zA-Z]+\}/.test(s);
}
T.forEach(function(t){
  total++;
  var key=t.line||'?';
  byLine[key]=byLine[key]||{n:0,sl:0};
  byLine[key].n++;
  if(slotlessOf(t)){byLine[key].sl++;slotless++;}
});
console.log('模板总数',total,'无槽位',slotless);
Object.keys(byLine).sort(function(a,b){return byLine[b].n-byLine[a].n;}).forEach(function(k){
  var v=byLine[k];
  console.log('  '+k.padEnd(10)+' 共'+String(v.n).padStart(3)+'  无槽位'+String(v.sl).padStart(3));
});
