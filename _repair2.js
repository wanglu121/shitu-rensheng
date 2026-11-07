var fs=require('fs'),path=require('path');
['thin-more3','thin-more4','thin-more5'].forEach(function(name){
  var f=path.join('L5-content/lines',name+'.js');
  var src=fs.readFileSync(f,'utf8');
  var idx=src.indexOf('ST.content.addTemplates([\n');
  if(idx<0){ console.log(name+' 结构不符，跳过'); return; }
  var before=src.slice(0,idx);
  var rest=src.slice(idx+'ST.content.addTemplates([\n'.length);
  var v='MORE'+name.replace('thin-more','');
  src=before+'var '+v+' = [\n'+rest;
  fs.writeFileSync(f,src,'utf8');
  console.log(name+' 改为 var '+v+' = [');
});
