#!/usr/bin/env python3
# 触控流畅度测量：本地静态服务 + headless Chromium + CDP（真实时钟）
import http.server, socketserver, threading, json, subprocess, time, urllib.request, sys, os, signal
import websocket

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8199
DBG = 9333
HARNESS = '<script src="/_dev/_tap_harness.js"></script>'
MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8', '.json': 'application/json',
        '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff'}

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/':
            p = '/index.html'
        f = os.path.join(ROOT, p.lstrip('/'))
        if not os.path.abspath(f).startswith(ROOT) or not os.path.isfile(f):
            self.send_response(404); self.end_headers(); self.wfile.write(b'404'); return
        if p == '/index.html':
            html = open(f, encoding='utf-8').read().replace('</body>', HARNESS + '</body>')
            body = html.encode('utf-8')
        else:
            body = open(f, 'rb').read()
        self.send_response(200)
        self.send_header('Content-Type', MIME.get(os.path.splitext(p)[1], 'application/octet-stream'))
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *a):
        pass

def main():
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    proc = subprocess.Popen(
        ['/usr/local/bin/chromium', '--headless=new', '--no-sandbox', '--disable-gpu',
         '--window-size=390,844', '--remote-debugging-port=%d' % DBG,
         '--remote-allow-origins=*',
         'http://127.0.0.1:%d/index.html' % PORT],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    pages = []
    try:
        for _ in range(60):
            try:
                data = json.load(urllib.request.urlopen('http://127.0.0.1:%d/json' % DBG, timeout=1))
                pages = [t for t in data if t.get('type') == 'page']
                if pages:
                    break
            except Exception:
                pass
            time.sleep(0.25)
        if not pages:
            print('NO DEVTOOLS TARGET'); return 1
        ws = websocket.create_connection(pages[0]['webSocketDebuggerUrl'], timeout=150)
        mid = [0]
        def ev(expr, await_promise=False):
            mid[0] += 1
            ws.send(json.dumps({'id': mid[0], 'method': 'Runtime.evaluate',
                                'params': {'expression': expr, 'returnByValue': True,
                                           'awaitPromise': await_promise}}))
            while True:
                msg = json.loads(ws.recv())
                if msg.get('id') == mid[0]:
                    return msg
        for _ in range(120):
            r = ev('document.readyState')
            if r['result']['result'].get('value') == 'complete':
                break
            time.sleep(0.2)
        harness = open(os.path.join(ROOT, '_dev', '_tap_harness.js'), encoding='utf-8').read()
        r = ev(harness)
        if 'exceptionDetails' in r.get('result', {}):
            print('HARNESS LOAD ERR', json.dumps(r['result']['exceptionDetails'])[:500]); return 1
        r = ev('window.__tapRun()', await_promise=True)
        res = r.get('result', {}).get('result', {}).get('value')
        if 'exceptionDetails' in r.get('result', {}):
            print('RUN ERR', json.dumps(r['result']['exceptionDetails'])[:500]); return 1
        print(res if res else 'NO RESULT')
        return 0
    finally:
        try:
            proc.kill()
        except Exception:
            pass
        srv.shutdown()

if __name__ == '__main__':
    sys.exit(main())
