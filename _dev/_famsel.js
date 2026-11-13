/* 家庭系统 UI 冒烟：dump-dom 断言新元素真的渲染出来（2026-11-14 三项需求）
 * 用法：node _dev/_famsel.js [port]
 *   ?tab=estate → 家庭卡里应有「走动亲属」按钮
 *   ?tab=home   → 个人页应有「家庭助力」卡片
 * 注意：开局立名屏是覆盖层，不影响底层 DOM 里卡片内容的断言。
 */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var ROOT = path.join(__dirname, '..');
var PORT = parseInt(process.argv[2] || '8147', 10);
var MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
var srv = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
function dump(url, cb) {
  var args = ['--headless=new', '--disable-gpu', '--no-proxy-server',
    '--force-prefers-reduced-motion', '--window-size=1280,844',
    '--virtual-time-budget=8000', '--dump-dom', url];
  cp.execFile('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', args,
    { timeout: 60000, maxBuffer: 50 * 1024 * 1024 }, function (e, so) { cb(e, so || ''); });
}
srv.listen(PORT, '127.0.0.1', function () {
  var base = 'http://127.0.0.1:' + PORT + '/index.html?new=1&seed=20261114&entryok=1';
  var cases = [
    { name: '家业页：走动亲属按钮', url: base + '&tab=estate', want: ['走动亲属', '本月一次'] },
    { name: '个人页：家庭助力卡片', url: base + '&tab=home', want: ['家庭助力', '晋升考量'] }
  ];
  var i = 0, fails = 0;
  function next() {
    if (i >= cases.length) { srv.close(); console.log('\nUI 冒烟：' + (cases.length - fails) + '/' + cases.length + ' 通过'); process.exit(fails ? 1 : 0); }
    var c = cases[i++];
    dump(c.url, function (e, dom) {
      if (e) { console.log('  FAIL ' + c.name + ' —— ' + e.message); fails++; return next(); }
      var miss = c.want.filter(function (w) { return dom.indexOf(w) < 0; });
      if (miss.length) { console.log('  FAIL ' + c.name + ' —— 缺: ' + miss.join(' / ')); fails++; }
      else console.log('  PASS ' + c.name);
      next();
    });
  }
  next();
});
