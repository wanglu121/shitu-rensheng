'use strict';
/* ============================================================================
 * _dev/_probe_sheet_scroll.cjs —— 弹窗滚动探针（2026-12-15 真机 bug）
 * ----------------------------------------------------------------------------
 * 用户反馈：v0.79 真机，股票弹窗底部看不到、滑不上来。
 * 复现：真实浏览器（Playwright + 系统 Chromium）打开 index.html，
 *   走「家庭与资产 → 股票」入口，量弹窗各层几何与滚动能力。
 * 输出：每层 rect / scrollHeight / clientHeight / 可滚判断。
 * 跑：node _dev/_probe_sheet_scroll.cjs
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var http = require('http'), fs = require('fs'), cp = require('child_process');

/* 静态服务：file:// 下 ESM/自定义元素加载受限，起本地静态服务 */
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
    "pg.on('console', lambda m: print('[console]', m.type, m.text))\n",
    "pg.on('pageerror', lambda e: print('[pageerror]', e))\n",
    "pg.goto('http://127.0.0.1:" + port + "/index.html', wait_until='domcontentloaded', timeout=60000)\n",
    "pg.wait_for_timeout(2500)\n",
    "pg.evaluate(\"document.body.setAttribute('data-tab','estate');\")\n",
    "pg.wait_for_timeout(1200)\n",
    "pg.evaluate(\"var c=[...document.querySelectorAll('.asset-box')].find(function(x){return x.textContent.indexOf('股票')>=0}); if(c) c.click();\")\n",
    "pg.wait_for_timeout(1200)\n",
    "js = \"(function(){function m(el){if(!el) return null;var r=el.getBoundingClientRect();var cs=getComputedStyle(el);return {tag:el.tagName+'.'+(el.className&&el.className.baseVal!==undefined?el.className.baseVal:el.className),top:Math.round(r.top),bottom:Math.round(r.bottom),h:Math.round(r.height),scrollH:el.scrollHeight,clientH:el.clientHeight,overflowY:cs.overflowY,display:cs.display};}var d=document.querySelector('md-dialog.cfg-panel');var dlg=d&&d.shadowRoot?d.shadowRoot.querySelector('dialog'):null;var cont=dlg?dlg.querySelector('.container'):null;var scr=dlg?dlg.querySelector('.scroller'):null;var con=dlg?dlg.querySelector('.content'):null;return {vh:innerHeight,dpr:devicePixelRatio,host:m(d),dialog:m(dlg),container:m(cont),scroller:m(scr),content:m(con),sheet:m(document.querySelector('.cfg-sheet[data-level]')),panes:m(document.querySelector('.st-panes')),pane:m(document.querySelector('.st-pane.on')),paneScrollable:(function(){var p=document.querySelector('.st-pane.on');if(!p)return null;return p.scrollHeight>p.clientHeight;})(),dialogScrollable:(dlg?dlg.scrollHeight>dlg.clientHeight:null),scrollerClass:dlg?dlg.className:null};})()\"\n",
    "r = pg.evaluate(js)\n",
    "import json\n",
    "print(json.dumps(r, ensure_ascii=False, indent=1))\n",
    "pg.screenshot(path='" + path.join(ROOT, '_dev/_sheet_scroll_before.png') + "')\n",
    "b.close(); p.stop()\n"
  ].join('');
  fs.writeFileSync('/tmp/_sheet_scroll_probe.py', py);
  /* spawnSync 会阻塞事件循环，HTTP 服务无法响应——必须用异步 spawn */
  var r = cp.spawn('/app/mcp_servers/asap_code_server/.venv/bin/python', ['/tmp/_sheet_scroll_probe.py'], { stdio: 'inherit' });
  r.on('exit', function (code) {
    server.close();
    process.exit(code || 0);
  });
});
