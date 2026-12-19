/* ============================================================================
 * _dev/_probe_fallback.js —— M2 收尾：旧 UI 回退开关验收（CDP/Edge）
 * ----------------------------------------------------------------------------
 * 真源 REDESIGN M2 判据：「旧 UI 保留回退开关」。
 *
 * 验收四条路径（全部在真实浏览器里走完整加载流程，不调内部函数伪造状态）：
 *   ① 默认（无参数、无 localStorage）→ 旧 UI；
 *   ② ?ui=v2 → 新壳（URL 参数优先于 localStorage）；
 *   ③ ?ui=v1 → 强制旧 UI（即使 localStorage 里是 v2）；
 *   ④ 设置菜单切换项：开 → 新壳（且 localStorage 持久化），关 → 旧 UI。
 *
 * 新旧壳的判别：旧 UI 挂载后根节点带旧壳的 class/结构，新壳根节点带 .sh-shell
 * 且有 .sh-tabs（五页签导航）。
 * ========================================================================== */
'use strict';
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');

var ROOT = path.join(__dirname, '..');
var PORT = 8000 + Math.floor(Math.random() * 900);
var CDP_PORT = 9500 + Math.floor(Math.random() * 400);
var EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
var MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };

var server = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404); res.end('nf'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

var bad = [];
function chk(c, msg) { if (!c) { bad.push(msg); console.log('  FAIL ' + msg); } else console.log('  OK   ' + msg); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function connect(port) {
  return new Promise(function (resolve, reject) {
    var tries = 0;
    (function attempt() {
      http.get({ host: '127.0.0.1', port: port, path: '/json/list' }, function (res) {
        var body = '';
        res.on('data', function (d) { body += d; });
        res.on('end', function () {
          try {
            var list = JSON.parse(body), page = list.filter(function (t) { return t.type === 'page'; })[0];
            if (!page) { if (++tries < 40) return setTimeout(attempt, 250); return reject(new Error('no page target')); }
            resolve(page.webSocketDebuggerUrl);
          } catch (e) { reject(e); }
        });
      }).on('error', function () {
        if (++tries < 40) return setTimeout(attempt, 250);
        reject(new Error('cdp connect fail'));
      });
    })();
  });
}

function makeClient(wsUrl) {
  var WebSocket = require('ws');
  var ws = new WebSocket(wsUrl, { perMessageDeflate: false, maxPayload: 200 * 1024 * 1024 });
  var id = 0, waiting = {}, handlers = [];
  ws.on('message', function (raw) {
    var m = JSON.parse(raw.toString());
    if (m.id && waiting[m.id]) { waiting[m.id](m); delete waiting[m.id]; }
    else if (m.method) handlers.forEach(function (h) { h(m); });
  });
  var ready = new Promise(function (res, rej) { ws.on('open', res); ws.on('error', rej); });
  function send(method, params) {
    return new Promise(function (res) {
      var mid = ++id;
      waiting[mid] = res;
      ws.send(JSON.stringify({ id: mid, method: method, params: params || {} }));
    });
  }
  return { ready: ready, send: send, close: function () { try { ws.close(); } catch (e) { } },
    onEvent: function (fn) { handlers.push(fn); } };
}

server.listen(PORT, function () {
  var proc = cp.spawn(EDGE, [
    '--headless=new', '--disable-gpu', '--remote-debugging-port=' + CDP_PORT,
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof', 'fallback-' + PORT),
    '--no-first-run', '--no-default-browser-check', 'about:blank'
  ], { stdio: 'ignore', detached: false });

  (async function () {
    var c, loaded = null;
    try {
      var wsUrl = await connect(CDP_PORT);
      c = makeClient(wsUrl);
      await c.ready;
      await c.send('Page.enable');
      await c.send('Runtime.enable');
      c.onEvent(function (m) { if (m.method === 'Page.loadEventFired' && loaded) loaded(); });

      async function nav(url) {
        var p = new Promise(function (r) { loaded = r; });
        await c.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + url });
        await Promise.race([p, sleep(12000)]);
        await sleep(1200);
        await c.send('Emulation.setDeviceMetricsOverride',
          { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
        await sleep(400);
      }
      async function ev(expr) {
        var r = await c.send('Runtime.evaluate', { expression: expr, returnByValue: true });
        var inner = (r && r.result && r.result.result) ? r.result.result : null;
        if (inner && inner.exceptionDetails) {
          var ed = inner.exceptionDetails;
          return { __err: (ed.exception && (ed.exception.description || ed.exception.value)) || ed.text || 'eval error' };
        }
        if (!inner || inner.value === undefined) {
          return { __err: 'no value: ' + JSON.stringify(r).slice(0, 200) };
        }
        return inner.value;
      }

      /* 判别当前挂的是新壳还是旧 UI */
      var WHO = `(function(){
        var app = document.getElementById('app');
        var isShell = !!(app && app.classList.contains('sh-shell'));
        return { isShell: isShell,
                 tabs: document.querySelectorAll('.sh-tab').length,
                 oldNav: document.querySelectorAll('.nv-item, .nav-item, .aside-nav').length,
                 hasShellApi: !!(window.ST && ST.view && ST.view.shell),
                 enabled: (window.ST && ST.view && ST.view.shell && ST.view.shell.enabled)
                   ? ST.view.shell.enabled() : null,
                 ls: (function(){ try { return localStorage.getItem('shitu_ui_mode'); } catch(e){ return null; } })(),
                 appChildren: app ? app.children.length : 0,
                 crashed: /渲染出错|启动失败/.test(document.body.innerText) };
      })()`;

      /* 完成开局：旧 UI 首次进入会弹「立名」面板（选姓氏+名字），
       * 它盖在设置面板之上，不完成就走不到设置。点「以此名入仕」(.btn.primary) 即可。 */
      async function finishNaming() {
        var r = await ev(`(function(){
          var panel = document.querySelector('.cfg-panel');
          if (!panel) return { ok: true, why: 'no panel' };
          var txt = panel.innerText || '';
          if (!/以此名入仕/.test(txt)) return { ok: true, why: 'not naming panel' };
          var go = null;
          var btns = panel.querySelectorAll('button');
          for (var i = 0; i < btns.length; i++) {
            if (/以此名入仕/.test(btns[i].innerText || '')) { go = btns[i]; break; }
          }
          if (!go) return { ok: false, why: 'no go btn' };
          go.click();
          return { ok: true };
        })()`);
        if (r && r.ok) { await sleep(900); }
        return r;
      }

      console.log('=== ① 默认（无参数、无 localStorage）应走旧 UI ===');
      await nav('/index.html?entryok=1');
      await ev(`(function(){ try { localStorage.removeItem('shitu_ui_mode'); } catch(e){} return 1; })()`);
      await nav('/index.html?entryok=1');
      var d1 = await ev(WHO);
      console.log('默认读数：', JSON.stringify(d1));
      chk(d1.isShell === false, '默认挂旧 UI（isShell=false）');
      chk(d1.tabs === 0, '默认无五页签导航');
      chk(d1.enabled === false, 'shell.enabled() 默认 false');
      chk(d1.crashed === false, '默认无启动/渲染错误');

      console.log('=== ② ?ui=v2 应强制新壳 ===');
      await nav('/index.html?entryok=1&ui=v2');
      var d2 = await ev(WHO);
      console.log('?ui=v2 读数：', JSON.stringify(d2));
      chk(d2.isShell === true, '?ui=v2 挂新壳');
      chk(d2.tabs === 5, '五页签导航可见：' + d2.tabs);
      chk(d2.enabled === true, 'shell.enabled() 为 true');
      chk(d2.crashed === false, '新壳无渲染错误');

      console.log('=== ③ ?ui=v1 应强制回旧 UI（即使 localStorage 是 v2）===');
      await ev(`(function(){ try { localStorage.setItem('shitu_ui_mode','v2'); } catch(e){} return 1; })()`);
      await nav('/index.html?entryok=1&ui=v1');
      var d3 = await ev(WHO);
      console.log('?ui=v1 读数：', JSON.stringify(d3));
      chk(d3.isShell === false, '?ui=v1 强制回旧 UI（URL 参数优先）');
      chk(d3.tabs === 0, '无五页签导航');
      chk(d3.enabled === false, 'shell.enabled() 为 false（URL 覆盖 localStorage）');
      chk(d3.ls === 'v2', 'localStorage 仍是 v2（未被 URL 参数改写）');

      console.log('=== ④ 设置菜单切换项：开 → 新壳并持久化；关 → 回旧 UI ===');
      /* 先清掉 URL 参数影响，关掉 localStorage，走纯设置菜单路径 */
      await nav('/index.html?entryok=1');
      await ev(`(function(){ try { localStorage.removeItem('shitu_ui_mode'); } catch(e){} return 1; })()`);
      await nav('/index.html?entryok=1');
      /* 先走完开局：旧 UI 首屏弹「立名」面板，它盖住设置面板，不完成点不到设置。 */
      var nm = await finishNaming();
      console.log('开局立名：', JSON.stringify(nm));
      /* 打开旧 UI 的设置菜单，找到「启用新工作台（实验）」那一行并点击 */
      var openSet = await ev(`(function(){
        /* 旧 UI 设置入口：顶栏固定栏的设置按钮（.settings-btn，aria-label="设置"） */
        var btn = document.querySelector('.settings-btn');
        if (!btn) return { ok: false, why: 'no .settings-btn' };
        btn.click();
        return { ok: true };
      })()`);
      console.log('打开设置：', JSON.stringify(openSet));
      await sleep(700);
      var rowInfo = await ev(`(function(){
        var rows = document.querySelectorAll('.st-pane .set-row');
        var hit = null;
        for (var i = 0; i < rows.length; i++) {
          if (/新工作台|经典界面/.test(rows[i].innerText || '')) { hit = rows[i]; break; }
        }
        /* 诊断：面板里到底有什么 */
        var panel = document.querySelector('.cfg-panel');
        var pane = document.querySelector('.cfg-panel .st-pane');
        var allBtns = panel ? Array.prototype.slice.call(panel.querySelectorAll('button'))
          .map(function(x){ return (x.className||'') + '|' + (x.innerText||'').replace(/\\s+/g,' ').slice(0,20); }) : [];
        return { found: !!hit, text: hit ? (hit.innerText || '').replace(/\\s+/g,' ').slice(0,44) : null,
                 panelOpen: !!panel,
                 paneHead: pane ? (pane.innerText || '').replace(/\\s+/g,' ').slice(0,40) : null,
                 btnKinds: allBtns.slice(0, 6),
                 allSetRows: document.querySelectorAll('.set-row').length };
      })()`);
      console.log('设置行读数：', JSON.stringify(rowInfo));
      chk(rowInfo.found === true, '设置菜单里有「启用新工作台（实验）」切换项：' + rowInfo.text);
      chk(rowInfo.text && /经典界面/.test(rowInfo.text),
          '默认状态菜单项显示「启用新工作台（实验）」（当前为经典界面）');

      if (rowInfo.found) {
        /* 点击切换项 → 实现里 location.reload → 应变新壳 */
        await ev(`(function(){
          var rows = document.querySelectorAll('.st-pane .set-row');
          for (var i = 0; i < rows.length; i++) {
            if (/新工作台|经典界面/.test(rows[i].innerText || '')) { rows[i].click(); return 1; }
          }
          return 0;
        })()`);
        await sleep(3000);
        await nav('/index.html?entryok=1');
        var d4 = await ev(WHO);
        console.log('设置开启后读数：', JSON.stringify(d4));
        chk(d4.isShell === true, '设置菜单开启 → 挂新壳');
        chk(d4.ls === 'v2', '开关状态已持久化到 localStorage：' + d4.ls);

        /* 再切回来：走**真实用户路径**——玩家此刻在新壳里，
         * 点新壳自己的设置按钮（.sh-set）→ 打开同一个设置面板 →
         * 菜单项应显示「切回经典界面」→ 点击 → 回到旧 UI。 */
        var openSet2 = await ev(`(function(){
          var btn = document.querySelector('.sh-set');
          if (!btn) return { ok: false, why: 'no .sh-set in shell' };
          btn.click();
          return { ok: true };
        })()`);
        console.log('新壳设置入口：', JSON.stringify(openSet2));
        chk(openSet2.ok === true, '新壳内有设置入口（.sh-set）');
        await sleep(700);
        var closed = await ev(`(function(){
          var rows = document.querySelectorAll('.st-pane .set-row');
          var hit = null;
          for (var i = 0; i < rows.length; i++) {
            if (/新工作台|经典界面/.test(rows[i].innerText || '')) { hit = rows[i]; break; }
          }
          if (!hit) return { found: false };
          var t = (hit.innerText||'').replace(/\\s+/g,' ');
          hit.click();
          return { found: true, text: t.slice(0,30) };
        })()`);
        console.log('设置关闭动作：', JSON.stringify(closed));
        chk(closed.found === true && /经典界面/.test(closed.text || ''),
            '新壳内菜单项文案为「切回经典界面」：' + closed.text);
        await sleep(3000);
        await nav('/index.html?entryok=1');
        var d5 = await ev(WHO);
        console.log('设置关闭后读数：', JSON.stringify(d5));
        chk(d5.isShell === false, '设置菜单关闭 → 回到旧 UI');
        chk(d5.ls !== 'v2', 'localStorage 已清除/置回：' + d5.ls);
      }

      c.close();
      try { proc.kill(); } catch (e) { }
      server.close();
      console.log('');
      if (bad.length) {
        console.log('FALLBACK PROBE FAIL ' + bad.length);
        bad.forEach(function (b) { console.log('  - ' + b); });
        process.exit(1);
      }
      console.log('FALLBACK PROBE PASS');
      process.exit(0);
    } catch (e) {
      console.log('运行异常：' + (e && e.message));
      try { proc.kill(); } catch (x) { }
      server.close();
      process.exit(1);
    }
  })();
});
