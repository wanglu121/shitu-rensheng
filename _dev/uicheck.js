/* 双端 UI 冒烟：同一份页面资源在 桌面(1280×800) 与 移动(390×844) 视口下的布局断言。
 * 目的：验证 Android 侧 UI 调整（FAB 底部留白 132px、单列、tabbar）不泄漏到
 * Windows 桌面布局（桌面 grid 三栏、FAB/tabbar 隐藏），也确认移动端 FAB 不压内容。
 * 方法：CDP 连页面 target（Page.navigate + Emulation.setDeviceMetricsOverride），
 * DOM/computed-style 断言，不依赖截图。用法：node _dev/uicheck.js [port] */
var http = require('http'), fs = require('fs'), path = require('path'), os = require('os'),
  cp = require('child_process');
var ROOT = path.join(__dirname, '..');
var PORT = parseInt(process.argv[2] || '8157', 10);
var CDP_PORT = 9231;
var EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
var MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
var srv = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

/* ---- 极简 CDP 客户端（Node 22 全局 WebSocket） ---- */
function cdp(wsUrl) {
  var ws = new WebSocket(wsUrl), id = 0, pending = {}, listeners = [];
  var opened = new Promise(function (res, rej) { ws.onopen = res; ws.onerror = function () { rej(new Error('ws 连接失败')); }; });
  ws.onmessage = function (ev) {
    var m = JSON.parse(ev.data);
    if (m.id && pending[m.id]) { var r = pending[m.id]; delete pending[m.id]; r(m); }
    else if (m.method) listeners.forEach(function (fn) { fn(m); });
  };
  return {
    onEvent: function (fn) { listeners.push(fn); },
    send: function (method, params) {
      return opened.then(function () {
        return new Promise(function (res, rej) {
          var i = ++id; pending[i] = function (m) { m.error ? rej(new Error(m.error.message)) : res(m.result); };
          ws.send(JSON.stringify({ id: i, method: method, params: params || {} }));
        });
      });
    },
    close: function () { try { ws.close(); } catch (e) {} }
  };
}
function getJson(url) {
  return new Promise(function (res, rej) {
    http.get(url, function (r) {
      var d = ''; r.on('data', function (c) { d += c; });
      r.on('end', function () { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

/* 页面上下文断言表达式：量布局关键值 */
var PROBE = '(function(){' +
  'var app=document.getElementById("app");if(!app)return{err:"no #app"};' +
  /* html/body overflow:hidden，纵向滚动由 #app 内部承载——必须滚 #app 而非 window */
  'var sc=(function(el){while(el&&el!==document.body&&el!==document.documentElement){' +
  '  var s=getComputedStyle(el);if(/(auto|scroll|overlay)/.test(s.overflowY))return el;el=el.parentElement;}' +
  '  return document.scrollingElement||document.documentElement;})(app);' +
  'sc.scrollTop=sc.scrollHeight;' +
  'var cs=getComputedStyle(app);' +
  'var fab=document.querySelector(".fab-main"),tb=document.querySelector(".tabbar");' +
  'var disp=function(el){return el?getComputedStyle(el).display:"absent";};' +
  'var fabR=fab&&fab.getBoundingClientRect();' +
  'var lastBottom=-1,lastTxt="";' +
  '[].forEach.call(app.querySelectorAll("*"),function(el){' +
  ' if(el.closest(".fab-main")||el.closest(".tabbar"))return;' +
  ' var s=getComputedStyle(el);if(s.display==="none"||s.position==="fixed")return;' +
  ' var r=el.getBoundingClientRect();if(r.bottom>lastBottom){lastBottom=r.bottom;lastTxt=(el.textContent||"").replace(/\\s+/g,"").slice(0,20);}});' +
  'return{scroller:(sc===app?"app":"other"),appDisplay:cs.display,cols:(cs.gridTemplateColumns||"").split(" ").length,' +
  ' padBottom:parseFloat(cs.paddingBottom),fab:disp(fab),tabbar:disp(tb),' +
  ' overflowX:document.documentElement.scrollWidth-window.innerWidth,' +
  ' lastBottom:Math.round(lastBottom),fabTop:fabR?Math.round(fabR.top):null,' +
  ' blocks:[].map.call(app.querySelectorAll("[data-blk]"),function(el){return el.getAttribute("data-blk");}),' +
  ' txt:(app.innerText||"").replace(/\\s+/g,"").slice(0,80)};})()';

function assert(view, m, tab) {
  var bad = [];
  var mob = view.mobile;
  if (m.err) return ['断言探针失败: ' + m.err];
  if (tab === 'home') {
    /* 家庭助力不单开面板（用户 2026-11-14）：个人页四块固定，fambonus 必须缺席 */
    if (m.blocks && m.blocks.indexOf('fambonus') >= 0) bad.push('个人页仍存在 fambonus 面板');
    ['hero', 'promo', 'archive', 'status'].forEach(function (b) {
      if (!m.blocks || m.blocks.indexOf(b) < 0) bad.push('个人页缺少 ' + b + ' 块');
    });
  }
  if (mob) {
    if (m.appDisplay !== 'flex' && m.appDisplay !== 'block') bad.push('移动 #app display=' + m.appDisplay);
    if (!(m.padBottom >= 130)) bad.push('移动底部留白 ' + m.padBottom + ' < 130（FAB 让位）');
    if (m.fab !== 'flex') bad.push('移动 FAB 应可见，实为 ' + m.fab);
    if (m.tabbar !== 'flex') bad.push('移动页签栏应可见，实为 ' + m.tabbar);
    if (m.fabTop != null && m.lastBottom > m.fabTop + 4)
      bad.push('FAB 压内容：内容底 ' + m.lastBottom + ' > 钮顶 ' + m.fabTop + '（「' + m.lastTxt + '」）');
  } else {
    if (m.appDisplay !== 'grid' || m.cols !== 3) bad.push('桌面 #app 应 grid 三栏，实为 ' + m.appDisplay + '/' + m.cols + '栏');
    if (m.fab !== 'none') bad.push('桌面 FAB 应隐藏，实为 ' + m.fab);
    if (m.tabbar !== 'none') bad.push('桌面页签栏应隐藏，实为 ' + m.tabbar);
    if (Math.abs(m.padBottom - 104) > 1) bad.push('桌面底部留白 ' + m.padBottom + ' ≠ 104');
  }
  if (m.overflowX > 2) bad.push('横向溢出 ' + m.overflowX + 'px');
  if (!m.txt || /undefined|NaN/.test(m.txt)) bad.push('页面文案异常: ' + JSON.stringify(m.txt));
  return bad;
}

var CASES = [
  { view: { name: '桌面', width: 1280, height: 800, mobile: false }, qs: '&tab=home' },
  { view: { name: '桌面', width: 1280, height: 800, mobile: false }, qs: '&tab=estate' },
  { view: { name: '桌面', width: 1280, height: 800, mobile: false }, qs: '&tab=events' },
  { view: { name: '桌面', width: 1280, height: 800, mobile: false }, qs: '&tab=local' },
  { view: { name: '移动', width: 390, height: 844, mobile: true }, qs: '&tab=home' },
  { view: { name: '移动', width: 390, height: 844, mobile: true }, qs: '&tab=estate' },
  { view: { name: '移动', width: 390, height: 844, mobile: true }, qs: '&tab=events' },
  { view: { name: '移动', width: 390, height: 844, mobile: true }, qs: '&tab=local' }
];

srv.listen(PORT, '127.0.0.1', function () {
  var tmp = fs.mkdtempSync(os.tmpdir() + '/uicheck-');
  var edge = cp.spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-proxy-server',
    '--force-prefers-reduced-motion', '--remote-debugging-port=' + CDP_PORT,
    '--user-data-dir=' + tmp, 'about:blank'], { stdio: 'ignore' });
  var base = 'http://127.0.0.1:' + PORT + '/index.html?new=1&seed=20261114&entryok=1';
  function finish(fails) {
    try { edge.kill(); } catch (e) {}
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
    srv.close();
    console.log('\n双端 UI 冒烟：' + (CASES.length - fails) + '/' + CASES.length + ' 通过');
    process.exit(fails ? 1 : 0);
  }
  (async function () {
    var list = null, tries = 0;
    while (tries++ < 40 && !(list && list.some(function (t) { return t.type === 'page'; }))) {
      await sleep(250);
      try { list = await getJson('http://127.0.0.1:' + CDP_PORT + '/json/list'); } catch (e) {}
    }
    var tgt = list.filter(function (t) { return t.type === 'page'; })[0];
    if (!tgt) { console.log('  FAIL 找不到页面 target'); return finish(CASES.length); }
    var c = cdp(tgt.webSocketDebuggerUrl);
    await c.send('Page.enable');
    var loaded = null;
    c.onEvent(function (m) { if (m.method === 'Page.loadEventFired') loaded && loaded(); });
    var fails = 0;
    for (var i = 0; i < CASES.length; i++) {
      var cs = CASES[i], name = cs.view.name + '(' + cs.view.width + '×' + cs.view.height + ') ' + cs.qs;
      loaded = null; var pLoad = new Promise(function (r) { loaded = r; });
      await c.send('Page.navigate', { url: base + cs.qs });
      await Promise.race([pLoad, sleep(9000)]); await sleep(900);
      await c.send('Emulation.setDeviceMetricsOverride', {
        width: cs.view.width, height: cs.view.height, deviceScaleFactor: 1, mobile: cs.view.mobile
      });
      await sleep(350);
      var r = await c.send('Runtime.evaluate', { expression: PROBE, returnByValue: true });
      var m = r.result && r.result.value;
      var bad = assert(cs.view, m || {}, (cs.qs.match(/tab=([a-z]+)/) || [])[1]);
      if (bad.length) { fails++; console.log('  FAIL ' + name + '\n    ' + bad.join('\n    ')); }
      else console.log('  PASS ' + name);
    }
    c.close();
    finish(fails);
  })().catch(function (e) { console.log('  FAIL 运行异常: ' + e.message); finish(CASES.length); });
});
