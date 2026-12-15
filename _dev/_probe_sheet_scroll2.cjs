'use strict';
/* ============================================================================
 * _dev/_probe_sheet_scroll2.cjs —— 弹窗滚动探针·深挖（2026-12-15）
 * 量 .st-pane 子元素几何、程序化滚动测试、.content 高度链。
 * 跑：node _dev/_probe_sheet_scroll2.cjs
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var http = require('http'), fs = require('fs'), cp = require('child_process');

var server = http.createServer(function (req, res) {
  var urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  var f = path.join(ROOT, urlPath);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return; }
  var ext = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': ext + '; charset=utf-8' });
  res.end(fs.readFileSync(f));
});
server.listen(0, '127.0.0.1', function () {
  var port = server.address().port;
  var py = [
    "from playwright.sync_api import sync_playwright\n",
    "p = sync_playwright().start()\n",
    "b = p.chromium.launch(executable_path='/usr/local/bin/chromium')\n",
    "pg = b.new_page(viewport={'width':412,'height':915})\n",
    "pg.on('pageerror', lambda e: print('[pageerror]', e))\n",
    "pg.goto('http://127.0.0.1:" + port + "/index.html', wait_until='domcontentloaded', timeout=60000)\n",
    "pg.wait_for_timeout(2500)\n",
    "pg.evaluate(\"document.body.setAttribute('data-tab','estate');\")\n",
    "pg.wait_for_timeout(1200)\n",
    "pg.evaluate(\"var c=[...document.querySelectorAll('.asset-box')].find(function(x){return x.textContent.indexOf('股票')>=0}); if(c) c.click();\")\n",
    "pg.wait_for_timeout(1200)\n",
    "js = \"(function(){var panels=document.querySelectorAll('md-dialog.cfg-panel');var top_=panels[panels.length-1];var sr=top_.shadowRoot;var pane=top_.querySelector('.st-pane.on');var kids=[].map.call(pane.children,function(c){var r=c.getBoundingClientRect();return {cls:c.className,tag:c.tagName,top:Math.round(r.top),h:Math.round(r.height)};});var cs=getComputedStyle(pane);var before=pane.scrollTop;pane.scrollTop=99999;var after=pane.scrollTop;pane.scrollTop=before;var sheet=document.querySelector('.cfg-sheet[data-level]');var scss=getComputedStyle(sheet);var dlg=top_;var content=sr.querySelector('.content');var ccs=getComputedStyle(content);var scroller=sr.querySelector('.scroller');var cont=sr.querySelector('.container');return {paneChildren:kids,paneScrollTest:{before:before,after:after},paneStyle:{display:cs.display,height:cs.height,maxHeight:cs.maxHeight,flex:cs.flex},sheetStyle:{height:scss.height,maxHeight:scss.maxHeight,display:scss.display},contentStyle:{height:ccs.height,display:ccs.display},contentRect:(function(){var r=content.getBoundingClientRect();return {top:Math.round(r.top),h:Math.round(r.height)};})(),scrollerH:(function(){var r=scroller.getBoundingClientRect();return Math.round(r.height);})(),containerH:(function(){var r=cont.getBoundingClientRect();return Math.round(r.height);})(),dialogH:(function(){var r=sr.querySelector('dialog').getBoundingClientRect();return Math.round(r.height);})()};})()\"\n",
    "import json\n",
    "print(json.dumps(pg.evaluate(js), ensure_ascii=False, indent=1))\n",
    "b.close(); p.stop()\n"
  ].join('');
  fs.writeFileSync('/tmp/_sheet_scroll_probe2.py', py);
  var r = cp.spawn('/app/mcp_servers/asap_code_server/.venv/bin/python', ['/tmp/_sheet_scroll_probe2.py'], { stdio: 'inherit' });
  r.on('exit', function (code) {
    server.close();
    process.exit(code || 0);
  });
});
