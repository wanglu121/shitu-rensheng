'use strict';
/* 选项重复率按条线(line)×簇(cluster)扫描 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var arr = Array.isArray(ST.content.templates) ? ST.content.templates : Object.values(ST.content.templates);
var byGrp = {};
function collect(grp, opts){ if(!opts) return; (byGrp[grp]=byGrp[grp]||{}); opts.forEach(function(o){ if(o&&o.text) byGrp[grp][o.text]=(byGrp[grp][o.text]||0)+1; }); }
arr.forEach(function(t){
  var grp = (t.line||'?') + '/' + (t.cluster||'?');
  collect(grp, t.opts);
  if (t.variants) Object.values(t.variants).forEach(function(v){
    collect(grp, v && v.opts);
    if (v && v.bandViews) Object.values(v.bandViews).forEach(function(bv){ collect(grp, bv && bv.opts); });
  });
});
Object.keys(byGrp).sort().forEach(function(g){
  var m = byGrp[g];
  var texts = Object.keys(m);
  var total = texts.reduce(function(a,k){return a+m[k];},0);
  var dup = texts.filter(function(k){return m[k]>1;}).length;
  var top = texts.slice().sort(function(a,b){return m[b]-m[a];})[0];
  console.log(g+': 句 '+texts.length+' / 次 '+total+' / 重复句 '+dup+' / 最高「'+String(top).slice(0,18)+'」×'+m[top]);
});
