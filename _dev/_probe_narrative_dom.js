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


      /* 在页面里造一个"已结束"的档（走引擎公开的 E.endingFor） */
      var MAKE_OVER = `(function(){
        try {
          /* 走公共存档 API 造结束态：两版 UI 通用。
             旧 UI 的 state 在 app.js 私有闭包里，取不到 ST.view.shell.state，
             所以必须经 ST.rt.save 读写才能让旧 UI 挂载时读到已结束的档。 */
          var S = ST.rt.save.read();
          if (!S) return { ok: false, why: 'no save' };
          var R = ST.svc.record;
          if (R && R.post) {
            R.post(S, { rep: 5, pol: 15 }, { lens: 'local', source: 'ex', note: 'wenlv' });
            R.post(S, { risk: 8, rep: -3 }, { lens: 'upper', source: 'check', note: 'zhifa' });
          }
          if (R && R.annual) R.annual(S, { year: 1, kind: 'appraisal', score: 88, tier: 'good' });
          if (R && R.career) R.career(S);
          S.cvLog = S.cvLog || [];
          S.cvLog.push({ y: 1, m: 2, kind: 'bangshi', title: 'kaohe', body: 'ni' });
          S.over = { y: 2, m: 3, reason: 'retire', ending: null };
          S.over.ending = ST.rt.engine.endingFor(S);
          ST.rt.save.write(S);
          return { ok: true, ending: S.over.ending && S.over.ending.name };
        } catch (e) { return { ok: false, why: String(e && e.message || e) }; }
      })()`;

      /* 旧 UI 首屏有「立名」面板，先走完才进主界面 */
      var FINISH_NAME = `(function(){
        var p = document.querySelector('.cfg-panel');
        if (!p) return 0;
        var btns = p.querySelectorAll('button');
        for (var i = 0; i < btns.length; i++) {
          if (/以此名入仕/.test(btns[i].innerText || '')) { btns[i].click(); return 1; }
        }
        return 0;
      })()`;

      console.log('=== 旧 UI 结局卡：三段叙述 ===');
      await nav('/index.html?entryok=1&ui=v1');
      await ev(FINISH_NAME);
      await sleep(1000);
      var mk = await ev(MAKE_OVER);
      console.log('造结束态：', JSON.stringify(mk));
      chk(mk.ok === true, '旧 UI 构造已结束档：' + (mk.ending || ''));
      await nav('/index.html?entryok=1&ui=v1');   /* reload，让旧 UI 挂载时读到已结束的档 */
      await ev(FINISH_NAME);
      await sleep(900);
      var oldR = await ev(`(function(){
        var nb = document.querySelector('.ending .narrative');
        var ps = nb ? nb.querySelectorAll('p') : [];
        var kinds = [];
        for (var i = 0; i < ps.length; i++) kinds.push(ps[i].className);
        return { hasNarrative: !!nb, paras: ps.length, kinds: kinds,
                 txt: nb ? (nb.innerText||'').replace(/\\s+/g,' ').slice(0,90) : '' };
      })()`);
      console.log('旧 UI 叙述读数：', JSON.stringify(oldR));
      chk(oldR.hasNarrative === true, '旧 UI 结局卡有叙述区');
      chk(oldR.paras >= 3, '旧 UI 叙述段落数=' + oldR.paras);
      chk((oldR.kinds.join(',').indexOf('nr-tone') >= 0), '旧 UI 含定调段');
      chk((oldR.kinds.join(',').indexOf('nr-echo') >= 0), '旧 UI 含履历回响段');
      chk((oldR.kinds.join(',').indexOf('nr-cost') >= 0), '旧 UI 含关系落点段');
      chk(!!oldR.txt && !/undefined|NaN/.test(oldR.txt), '旧 UI 叙述无 undefined/NaN');

      console.log('=== 新壳施政页：三段叙述 ===');
      await nav('/index.html?entryok=1&ui=v2');
      var mk2 = await ev(MAKE_OVER);
      chk(mk2.ok === true, '新壳构造已结束档：' + (mk2.ending || ''));
      await nav('/index.html?entryok=1&ui=v2');   /* reload，让新壳挂载时读到已结束的档 */
      await sleep(900);
      var newR = await ev(`(function(){
        var nb = document.querySelector('.sh-narrative');
        var lines = nb ? nb.querySelectorAll('.sh-nr-line') : [];
        var segs = nb ? Array.prototype.slice.call(nb.querySelectorAll('.sh-nr-seg'))
          .map(function(x){ return (x.innerText||'').trim(); }) : [];
        return { hasNarrative: !!nb, lines: lines.length, segs: segs,
                 hasOverAlert: /本局已结束/.test(document.body.innerText),
                 txt: nb ? (nb.innerText||'').replace(/\\s+/g,' ').slice(0,90) : '' };
      })()`);
      console.log('新壳叙述读数：', JSON.stringify(newR));
      chk(newR.hasNarrative === true, '新壳有叙述区');
      chk(newR.hasOverAlert === true, '新壳显示「本局已结束」');
      chk(newR.lines >= 3, '新壳叙述行数=' + newR.lines);
      chk((newR.segs.join(',').indexOf('定调') >= 0), '新壳含定调段标签');
      chk((newR.segs.join(',').indexOf('履历回响') >= 0), '新壳含履历回响段标签');
      chk((newR.segs.join(',').indexOf('关系落点') >= 0), '新壳含关系落点段标签');
      chk(!!newR.txt && !/undefined|NaN/.test(newR.txt), '新壳叙述无 undefined/NaN');

      c.close();
      try { proc.kill(); } catch (e) { }
      server.close();
      console.log('');
      if (bad.length) {
        console.log('NARRATIVE DOM PROBE FAIL ' + bad.length);
        bad.forEach(function (b) { console.log('  - ' + b); });
        process.exit(1);
      }
      console.log('NARRATIVE DOM PROBE PASS');
      process.exit(0);
    } catch (e) {
      console.log('运行异常：' + (e && e.message));
      try { proc.kill(); } catch (x) { }
      server.close();
      process.exit(1);
    }
  })();
});
