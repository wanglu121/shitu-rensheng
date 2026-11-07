var fs=require('fs'),path=require('path');
var ROOT=process.cwd();
function walk(dir, acc){
  fs.readdirSync(dir,{withFileTypes:true}).forEach(function(d){
    var full=path.join(dir,d.name);
    if(d.isDirectory()){ if(!/_shot$|_dev$|\.git$|node_modules/.test(d.name)) walk(full,acc); }
    else if(/\.(js|html|css|md|txt)$/.test(d.name) && !/\.orig\.txt$/.test(d.name)) acc.push(full);
  });
  return acc;
}
var files=walk(ROOT,[]);
console.log('待处理文件: '+files.length);
/* 替换顺序：先长后短，避免子串重叠。委员会中央主席/副主席互不含子串，委员会常委会/常委互不含子串。 */
var pairs=[
 ['政议局常委','政议局常委'],
 ['委员会中央主席','委员会中央主席'],
 ['政议局委员','政议局委员'],
 ['委员会常委会','委员会常委会'],
 ['常委','常委'],
 ['民大常委会','民大常委会']
];
var changed=[], totalHits=0;
files.forEach(function(f){
  var s=fs.readFileSync(f,'utf8');
  var orig=s;
  pairs.forEach(function(p){ s=s.split(p[0]).join(p[1]); });
  if(s!==orig){ fs.writeFileSync(f,s,'utf8'); var n=(s.length-orig.length); changed.push(path.relative(ROOT,f)+' ('+n+'字符)'); totalHits++; }
});
console.log('已修改 '+changed.length+' 个文件');
changed.forEach(function(c){ console.log('  '+c); });
