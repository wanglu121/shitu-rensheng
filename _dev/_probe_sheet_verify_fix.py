"""补丁后验证：真实文件（无注入）。移动端股票弹窗量几何+截图；事件层 openSheet 直调量几何+截图。"""
import json, http.server, os, threading
from playwright.sync_api import sync_playwright
ROOT = '/root/workspace/dd1524b6-6a4f-415f-a275-b58561fdfd28/repo'
TMP = '/root/workspace/33cd4681-dbd3-412c-951e-dc764320aaec/.tmp'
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
  if (!t) return {none: true};
  var sh = t.querySelector('.cfg-sheet[data-level]');
  var pane = t.querySelector('.st-pane.on');
  var before = pane.scrollTop;
  pane.scrollTop = 99999;
  var scrolled = pane.scrollTop;
  pane.scrollTop = before;
  var ss = sh.getBoundingClientRect();
  return {
    sheetH: Math.round(ss.height), sheetTop: Math.round(ss.top), sheetBottom: Math.round(ss.bottom),
    paneH: Math.round(pane.getBoundingClientRect().height), paneScrollH: pane.scrollHeight,
    paneCanScroll: scrolled > 0, scrolledTo: Math.round(scrolled),
    bottomVisible: ss.bottom <= innerHeight + 0.5,
    csMaxH: getComputedStyle(sh).maxHeight
  };
})()"""

srv = http.server.ThreadingHTTPServer(('127.0.0.1',0), Handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]
p = sync_playwright().start()
b = p.chromium.launch(executable_path='/usr/local/bin/chromium')
pg = b.new_page(viewport={'width':412,'height':915})
errs = []
pg.on('pageerror', lambda e: errs.append(str(e)))
pg.goto(f'http://127.0.0.1:{port}/index.html', wait_until='domcontentloaded', timeout=60000)
pg.wait_for_timeout(2500)
pg.evaluate("document.body.setAttribute('data-tab','estate');")
pg.wait_for_timeout(1200)
pg.evaluate("var c=[...document.querySelectorAll('.asset-box')].find(function(x){return x.textContent.indexOf('股票')>=0}); if(c) c.click();")
pg.wait_for_timeout(1200)
stock = pg.evaluate(MEASURE)
pg.screenshot(path=os.path.join(TMP, '_sheet_scroll_after_stock.png'))
# 关掉，再直调事件层 openSheet 造一个长内容浮层
pg.evaluate("""(function(){
  var t = document.querySelectorAll('md-dialog.cfg-panel');
  var top = t[t.length-1];
  var x = top.querySelector('.st-x'); if (x) x.click();
})()""")
pg.wait_for_timeout(600)
ev = pg.evaluate("""(function(){
  if (!ST.view || !ST.view.events || !ST.view.events.openSheet) return {noapi: true};
  var segs = [{key:'desc', tab:'事务描述', build:function(pane){
    for (var i=0;i<40;i++){ var d=document.createElement('p'); d.textContent='段落 '+i+'：这是一段足够长的测试文本，用来把弹窗内容撑到超过一屏高度。'; pane.appendChild(d); }
  }}];
  ST.view.events.openSheet({level:'L4', className:'ev-decision-sheet', title:'验证 · 事件层长浮层'}, segs);
  return {ok: true};
})()""")
pg.wait_for_timeout(1000)
evm = pg.evaluate(MEASURE)
pg.screenshot(path=os.path.join(TMP, '_sheet_scroll_after_event.png'))
print(json.dumps({'stock': stock, 'evTrigger': ev, 'eventSheet': evm, 'pageErrors': errs}, ensure_ascii=False, indent=1))
b.close(); p.stop()
