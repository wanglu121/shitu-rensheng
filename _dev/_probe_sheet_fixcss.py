"""验证 CSS 补丁：md-dialog.cfg-panel .cfg-sheet[data-level] 收口。移动端 412x915 + 桌面 1280x900 各测一次。"""
import json, http.server, os, threading
from playwright.sync_api import sync_playwright
ROOT = '/root/workspace/dd1524b6-6a4f-415f-a275-b58561fdfd28/repo'
def _handler(root, req, res):
    p = req.path.split('?')[0]
    if p == '/': p = '/index.html'
    f = os.path.join(root, p.lstrip('/'))
    if not os.path.exists(f) or os.path.isdir(f):
        res.send_error(404); return
    ext = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}.get(os.path.splitext(f)[1],'application/octet-stream')
    res.send_response(200); res.send_header('Content-Type', ext+'; charset=utf-8'); res.end_headers()
    with open(f,'rb') as fh: res.wfile.write(fh.read())
class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self): _handler(ROOT, self, self)
    def log_message(self, *a): pass

MEASURE = """(function(){
  var ps = document.querySelectorAll('md-dialog.cfg-panel');
  var t = ps[ps.length-1];
  var sh = t.querySelector('.cfg-sheet[data-level]');
  var pane = t.querySelector('.st-pane.on');
  var before = pane.scrollTop;
  pane.scrollTop = 99999;
  var scrolled = pane.scrollTop;
  pane.scrollTop = before;
  var sr = t.getBoundingClientRect(), ss = sh.getBoundingClientRect();
  return {
    sheetH: Math.round(ss.height), dialogH: Math.round(sr.height),
    sheetBottom: Math.round(ss.bottom), dialogBottom: Math.round(sr.bottom),
    sheetTop: Math.round(ss.top),
    paneH: Math.round(pane.getBoundingClientRect().height),
    paneScrollH: pane.scrollHeight,
    paneCanScroll: scrolled > 0, scrolledTo: Math.round(scrolled),
    sheetFitsDialog: ss.bottom <= sr.bottom + 0.5 && ss.top >= sr.top - 0.5
  };
})()"""

def run(width, height, label):
    srv = http.server.ThreadingHTTPServer(('127.0.0.1',0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_address[1]
    p = sync_playwright().start()
    b = p.chromium.launch(executable_path='/usr/local/bin/chromium')
    pg = b.new_page(viewport={'width':width,'height':height})
    pg.goto(f'http://127.0.0.1:{port}/index.html', wait_until='domcontentloaded', timeout=60000)
    pg.wait_for_timeout(2500)
    pg.evaluate("document.body.setAttribute('data-tab','estate');")
    pg.wait_for_timeout(1200)
    pg.evaluate("var c=[...document.querySelectorAll('.asset-box')].find(function(x){return x.textContent.indexOf('股票')>=0}); if(c) c.click();")
    pg.wait_for_timeout(1200)
    out = {'label': label, 'baseline': pg.evaluate(MEASURE)}
    # 注入补丁 CSS（模拟写进 app.css 末尾）
    pg.evaluate("""(function(){
      var st = document.createElement('style');
      st.id = '_fixprobe';
      st.textContent = 'md-dialog.cfg-panel .cfg-sheet[data-level]{max-height:85dvh;} @media (min-width:900px){md-dialog.cfg-panel .cfg-sheet[data-level]{max-height:632px;}}';
      document.head.appendChild(st);
    })()""")
    pg.wait_for_timeout(300)
    out['patched'] = pg.evaluate(MEASURE)
    pg.evaluate("document.getElementById('_fixprobe').remove()")
    print(json.dumps(out, ensure_ascii=False))
    b.close(); p.stop()
    srv.shutdown()

run(412, 915, 'mobile-412x915')
run(1280, 900, 'desktop-1280x900')
