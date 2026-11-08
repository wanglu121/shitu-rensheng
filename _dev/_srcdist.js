var path=require('path'),fs=require('fs');
['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L1-model/state','L2-services/rng','L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L5-content/matters','L5-content/orgs','L5-content/lines/index','L3-runtime/engine'].forEach(function(f){require(path.join(__dirname,'..',f+'.js'));});
fs.readdirSync(path.join(__dirname,'..','L5-content','lines')).forEach(function(f){if(/\.js$/.test(f)&&f!=='index.js'){try{require(path.join('..','L5-content','lines',f));}catch(e){}}});
var ST=global.ST,all=ST.content.templates||[];
var c={},sz={};
all.forEach(function(t){c[t.source||'bureau']=(c[t.source||'bureau']||0)+1;var k=t.source||'bureau';sz[k]=sz[k]||{min:9,max:0,sum:0,n:0};var z=t.size||1;sz[k].sum+=z;sz[k].n++;if(z<sz[k].min)sz[k].min=z;if(z>sz[k].max)sz[k].max=z;});
console.log('来源分布（模板数）：');
Object.keys(c).forEach(function(k){console.log('  ',k.padEnd(10),c[k],'| size 均值',(sz[k].sum/sz[k].n).toFixed(2),'范围',sz[k].min+'-'+sz[k].max);});
