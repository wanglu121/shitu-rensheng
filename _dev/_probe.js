var http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process');
var ROOT=path.join(__dirname,'..');
var PORT=8132,W=390,H=844;
var MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
var srv=http.createServer(function(req,res){
  var p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  var f=path.join(ROOT,p);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end('404');return;}
  res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
});
srv.listen(PORT,'127.0.0.1',function(){
  var url='http://127.0.0.1:'+PORT+'/index.html?new=1&seed=2026&noname=1&entryok=1&months=8&probe=1';
  var args=['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--window-size='+W+','+H,'--virtual-time-budget=8000','--dump-dom',url];
  cp.execFile('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args,{timeout:60000},function(err,stdout){
    srv.close();
    var m=/id="probe-out"[^>]*>([\s\S]*?)<\/div>/.exec(stdout||'');
    console.log(m?m[1].trim():('no probe; err='+(err&&err.message)));
  });
});
