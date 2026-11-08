/* 本地静态服务 + headless Edge 截图（验收用，不进产物）
 * 用法：node _dev/_shot.js [端口] [宽] [高] [查询串] [输出名]
 * 例：node _dev/_shot.js 8123 390 844 "" mobile */
var http = require('http'), fs = require('fs'), path = require('path');
var cp = require('child_process');
var ROOT = path.join(__dirname, '..');
var PORT = parseInt(process.argv[2] || '8123', 10);
var W = parseInt(process.argv[3] || '390', 10);
var H = parseInt(process.argv[4] || '844', 10);
var Q = process.argv[5] || '';
var NAME = process.argv[6] || 'shot';
var EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

var MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
var srv = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404); res.end('404'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
srv.listen(PORT, '127.0.0.1', function () {
  var out = path.join(__dirname, '_shot_' + NAME + '.png');
  var url = 'http://127.0.0.1:' + PORT + '/index.html' + Q;
  var args = ['--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1',
    /* 入场动画在 headless 里会被冻结在第一帧（opacity:0），截出来像空白。
     * 强制走 prefers-reduced-motion 分支，动画关闭后再截。 */
    '--force-prefers-reduced-motion',
    '--window-size=' + W + ',' + H,
    '--virtual-time-budget=6000',
    '--screenshot=' + out, url];
  cp.execFile(EDGE, args, { timeout: 60000 }, function (err) {
    srv.close();
    if (err) { console.error('EDGE FAIL', err.message); process.exit(1); }
    console.log(out);
  });
});
