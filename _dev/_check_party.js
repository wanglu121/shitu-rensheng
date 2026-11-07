var fs=require('fs');
/* 检查 县委书记/县委副书记/县委常委 这类写法是否该改为 委员会书记/副书记/常委 */
var files=fs.readdirSync('L5-content/lines').filter(function(f){return /\.js$/.test(f);});
var hits=0;
files.forEach(function(f){
  var s=fs.readFileSync('L5-content/lines/'+f,'utf8');
  ['县委书记','县委副书记','县委常委','市委书记','市委副书记','市委常委','省委书记','省委'].forEach(function(kw){
    if(s.indexOf(kw)>=0){
      var L=s.split(/\r?\n/);
      L.forEach(function(l,i){ if(l.indexOf(kw)>=0){ console.log(f+':'+(i+1)+' '+l.trim().slice(0,100)); hits++; } });
    }
  });
});
console.log('命中: '+hits);
