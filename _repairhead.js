var fs=require('fs'),path=require('path');
var dir='L5-content/lines';
['cyber','org','policy','pub-more','thin-more3','thin-more4','thin-more5'].forEach(function(name){
  var f=path.join(dir,name+'.js');
  var src=fs.readFileSync(f,'utf8');
  if(/^\(function\s*\(ST\)/.test(src)) { console.log(name+' 已是完整文件，跳过'); return; }
  var head=[
   '/* ==========================================================================',
   ' * L5-content/lines/'+name+'.js',
   ' * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；',
   ' *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。',
   ' * ========================================================================== */',
   '(function (ST) {',
   "  'use strict';",
   '',
   '  ST.content.addTemplates([',
   ''
  ].join('\n');
  fs.writeFileSync(f, head+src, 'utf8');
  console.log(name+' 已补头');
});
