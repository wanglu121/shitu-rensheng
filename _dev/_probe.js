var fs=require('fs'),vm=require('vm');
var ctx={console:console,window:{},document:{addEventListener:function(){}}};
ctx.self=ctx; ctx.globalThis=ctx;
vm.createContext(ctx);
['L0-config/ranks.js','L0-config/deptprofiles.js','L0-config/panel.js','L0-config/scale.js'].forEach(function(f){
  vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
});
var ST=ctx.ST;
var DP=ST.cfg.deptprofiles, PA=ST.cfg.panel;
var names=['县人民政府','县人民政府办公室','县民政局','县民政','县政府办','市民政局','省民政厅','县审计局','县统计局','镇人民政府','县教育局','市发展和改革委员会'];
names.forEach(function(n){
  console.log(n, '-> byDept=',DP.byDept(n), ' lineKeyOfDept=',PA.lineKeyOfDept(n));
});
