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
srv = http.server.ThreadingHTTPServer(('127.0.0.1',0), Handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]
p = sync_playwright().start()
b = p.chromium.launch(executable_path='/usr/local/bin/chromium')
pg = b.new_page(viewport={'width':412,'height':915})
pg.goto(f'http://127.0.0.1:{port}/index.html', wait_until='domcontentloaded', timeout=60000)
pg.wait_for_timeout(2500)
pg.evaluate("document.body.setAttribute('data-tab','estate');")
pg.wait_for_timeout(1200)
pg.evaluate("var c=[...document.querySelectorAll('.asset-box')].find(function(x){return x.textContent.indexOf('股票')>=0}); if(c) c.click();")
pg.wait_for_timeout(1200)
out = pg.evaluate("""(function(){
  var ps = document.querySelectorAll('md-dialog.cfg-panel');
  var t = ps[ps.length-1];
  var sh = t.querySelector('.cfg-sheet[data-level]');
  var cs = getComputedStyle(sh);
  return {
    classes: sh.className,
    inlineStyle: sh.getAttribute('style'),
    maxH: cs.maxHeight, height: cs.height, display: cs.display,
    flexDir: cs.flexDirection, overflow: cs.overflow,
    sheetRectH: Math.round(sh.getBoundingClientRect().height),
    parentTag: sh.parentElement ? sh.parentElement.tagName : null,
    parentClass: sh.parentElement ? sh.parentElement.className : null,
    matchedRules: (function(){
      // 用 CSSOM 找出所有命中 .cfg-sheet 且带 max-height 的规则
      var hits = [];
      for (var i=0;i<document.styleSheets.length;i++){
        var ss = document.styleSheets[i]; var rules;
        try { rules = ss.cssRules; } catch(e){ continue; }
        (function walk(rs){
          for (var j=0;j<rs.length;j++){
            var r = rs[j];
            if (r.cssRules) { walk(r.cssRules); continue; }
            if (r.selectorText && r.style && r.style.maxHeight && sh.matches(r.selectorText)) {
              hits.push({sel: r.selectorText, maxH: r.style.maxHeight, media: ss.media ? ss.media.mediaText : (r.parentRule && r.parentRule.conditionText) || ''});
            }
          }
        })(rules);
      }
      return hits;
    })()
  };
})()""")
print(json.dumps(out, ensure_ascii=False, indent=1))
b.close(); p.stop()
