/* 横向溢出探测：?probe=1 会把溢出元素写进 title，本脚本 dump-dom 读出（验收用） */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var ROOT = path.join(__dirname, '..');
var PORT = parseInt(process.argv[2] || '8145', 10);
var W = parseInt(process.argv[3] || '390', 10);
var Q = process.argv[4] || '';
var MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
var srv = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
srv.listen(PORT, '127.0.0.1', function () {
  var url = 'http://127.0.0.1:' + PORT + '/index.html' + Q;
  var args = ['--headless=new', '--disable-gpu', '--force-prefers-reduced-motion',
    '--window-size=' + W + ',844', '--virtual-time-budget=8000', '--dump-dom', url];
  cp.execFile('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', args,
    { timeout: 60000, maxBuffer: 50 * 1024 * 1024 }, function (e, so) {
      srv.close();
      if (e) { console.error('ERR', e.message); process.exit(1); }
      var t = so.match(/<title>[^<]*<\/title>/);
      console.log(t ? t[0] : 'no title');
    });
});
