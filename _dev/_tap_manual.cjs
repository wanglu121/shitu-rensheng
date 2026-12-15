/* 手工路径核对（CDP）：Esc 关闭 / 点遮罩关闭 / 双层栈替换 / 档案页签切换 */
var cp = require('child_process');
var r = cp.spawnSync('/usr/bin/python3', ['-c', `
import json, subprocess, time, urllib.request, websocket, http.server, socketserver, threading, os
ROOT = os.path.abspath('.')
PORT = 8199
MIME = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png'}
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/': p = '/index.html'
        f = os.path.join(ROOT, p.lstrip('/'))
        if not os.path.isfile(f): self.send_response(404); self.end_headers(); return
        body = open(f, encoding='utf-8').read().encode() if p == '/index.html' else open(f,'rb').read()
        self.send_response(200); self.send_header('Content-Type', MIME.get(os.path.splitext(p)[1],'application/octet-stream'))
        self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def log_message(self,*a): pass
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
proc = subprocess.Popen(['/usr/local/bin/chromium','--headless=new','--no-sandbox','--disable-gpu','--window-size=390,844','--remote-debugging-port=9333','--remote-allow-origins=*','http://127.0.0.1:%d/index.html'%PORT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
pages=[]
for _ in range(60):
    try:
        data = json.load(urllib.request.urlopen('http://127.0.0.1:9333/json', timeout=1))
        pages=[t for t in data if t.get('type')=='page']
        if pages: break
    except Exception: pass
    time.sleep(0.25)
ws = websocket.create_connection(pages[0]['webSocketDebuggerUrl'], timeout=90)
mid=[0]
def ev(expr, ap=False):
    mid[0]+=1
    ws.send(json.dumps({'id':mid[0],'method':'Runtime.evaluate','params':{'expression':expr,'returnByValue':True,'awaitPromise':ap}}))
    while True:
        m=json.loads(ws.recv())
        if m.get('id')==mid[0]: return m
for _ in range(120):
    rr = ev('document.readyState')
    if rr['result']['result'].get('value')=='complete': break
    time.sleep(0.2)
time.sleep(1.0)
OUT = []
def step(name, expr, ap=False):
    rr = ev(expr, ap)
    v = rr.get('result',{}).get('result',{}).get('value')
    if rr.get('result',{}).get('exceptionDetails'): v = 'EXC ' + json.dumps(rr['result']['exceptionDetails'].get('exception',{}).get('description',''))[:200]
    OUT.append(name + ': ' + str(v))

# ① 立名弹层 Esc 关闭
step('①开局弹层存在', "!!document.querySelector('md-dialog.cfg-panel[open]')")
step('①Esc后关闭', """(async () => {
  document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
  await new Promise(r => setTimeout(r, 400));
  return document.querySelectorAll('.cfg-panel').length === 0 ? 'OK已关' : 'FAIL仍有 ' + document.querySelectorAll('.cfg-panel').length;
})()""", True)

# ② 走完开局（同步点掉所有弹层）
step('②开局推进', """(async () => {
  for (let i = 0; i < 10; i++) {
    const panels = document.querySelectorAll('.cfg-panel');
    let clicked = false;
    for (const p of panels) {
      const vis = p.tagName === 'MD-DIALOG' ? p.hasAttribute('open') : (p.offsetWidth || p.offsetHeight);
      if (!vis) continue;
      const btns = p.querySelectorAll('md-filled-button, .btn.primary, md-filled-tonal-button, button');
      for (const b of btns) {
        const t = b.textContent || '';
        if (t.indexOf('重新') >= 0 || t.indexOf('放弃') >= 0 || t.indexOf('取消') >= 0 || b.disabled) continue;
        b.click(); clicked = true; break;
      }
      if (clicked) break;
    }
    if (!clicked) break;
    await new Promise(r => setTimeout(r, 200));
  }
  return document.querySelectorAll('.cfg-panel').length === 0 ? 'OK主屏' : 'FAIL';
})()""", True)

# ③ 打开设置（底弦页签里的设置入口）→ 点遮罩关闭
step('③设置弹层打开', """(async () => {
  const tabs = document.querySelectorAll('.tabbar md-navigation-tab, .tabbar [data-tab]');
  for (const t of tabs) { if ((t.getAttribute('data-tab')||'') === 'set') { t.click(); break; } }
  await new Promise(r => setTimeout(r, 300));
  const setBtn = document.querySelector('.settings-btn');
  if (setBtn) setBtn.click();
  await new Promise(r => setTimeout(r, 400));
  return document.querySelector('md-dialog.cfg-panel[open]') ? 'OK打开' : 'FAIL未打开(入口未找到也算FAIL)';
})()""", True)
step('③点遮罩关闭', """(async () => {
  const d = document.querySelector('md-dialog.cfg-panel[open]');
  if (!d) return 'SKIP无弹层';
  const dlg = d.shadowRoot.querySelector('dialog');
  let cancelFired = false;
  d.addEventListener('cancel', () => { cancelFired = true; }, { once: true });
  dlg.click();
  await new Promise(r => setTimeout(r, 400));
  const still = document.querySelector('.cfg-panel');
  return 'cancelFired=' + cancelFired + ' stillOpen=' + (still ? (still.tagName === 'MD-DIALOG' ? still.hasAttribute('open') : 'div') : 'none') + ' panels=' + document.querySelectorAll('.cfg-panel').length;
})()""", True)

# ④ 档案页签切换 + Esc 兼容（全局 sheetEscHandler 仍在）
# 移动端页签栏只有 home/events/estate/local，档案入口在桌面右栏菜单（窄屏不渲染），
# 走内置验收钩子 ?open=archive 直接开档案弹窗（app.js 启动段 ?open= 分支）。
# 注意：导航会销毁执行上下文，awaitPromise 的结果拿不到，必须拆成两步查询。
step('④档案导航', "location.href = 'index.html?open=archive'")
time.sleep(2.5)
step('④档案页签', """(async () => {
  for (let i = 0; i < 20; i++) {
    if (document.querySelector('md-dialog.cfg-panel[open] .st-tabs')) break;
    await new Promise(r => setTimeout(r, 200));
  }
  const dlg = document.querySelector('md-dialog.cfg-panel[open] .st-tabs')?.closest('md-dialog.cfg-panel');
  if (!dlg) return 'FAIL未打开';
  const tabBtns = dlg.querySelectorAll('.st-tabs .st-tab, .st-tabs md-primary-tab');
  if (tabBtns.length > 1) { tabBtns[tabBtns.length-1].click(); await new Promise(r => setTimeout(r, 200)); }
  const on = dlg.querySelector('.st-pane.on');
  return 'OK页签数=' + tabBtns.length + ' 当前=' + (on ? on.getAttribute('data-pane') : '?');
})()""", True)
step('④Esc关闭(兼容路径)', """(async () => {
  /* ?open=archive 时立名弹层与档案弹层同开，Esc 按层级栈一次关一层 */
  document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
  await new Promise(r => setTimeout(r, 400));
  const after1 = document.querySelectorAll('.cfg-panel').length;
  document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
  await new Promise(r => setTimeout(r, 400));
  const after2 = document.querySelectorAll('.cfg-panel').length;
  return (after1 <= 1 && after2 === 0) ? 'OK已关(两层)' : 'FAIL after1=' + after1 + ' after2=' + after2;
})()""", True)

print(' | '.join(OUT))
proc.kill(); srv.shutdown()
`], { timeout: 180000, encoding: 'utf8' });
process.stdout.write(r.stdout || '');
if (r.stderr) process.stderr.write(r.stderr.slice(0, 1500));
