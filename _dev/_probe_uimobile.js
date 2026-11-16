/* _probe_uimobile.js —— 双端移动视口 UI 冒烟（2026-11-17 发布前总检）
 * 对 Android 常见分辨率（412×915 Pixel / 360×800 窄屏）与桌面宽度（1280×800）各开一局：
 *   1) 页面无 JS 异常（Runtime.exceptionThrown=0）
 *   2) 顶栏 .app-topbar 存在且可见
 *   3) 当月事件卡渲染 ≥6 张、标题非空
 *   4) 无横向溢出（scrollWidth ≤ clientWidth + 2）
 *   5) 资产面板/事件详情能点开（抽查一个弹窗）
 */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8241, DEBUG_PORT = 9341;
var EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
var MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg' };
var srv = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('404'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function launchEdge(w, h) {
  return cp.spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-proxy-server',
    '--force-device-scale-factor=1', '--window-size=' + w + ',' + h,
    '--remote-debugging-port=' + DEBUG_PORT,
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_ui')], { stdio: 'ignore' });
}
function getJSON(url) {
  return new Promise(function (res, rej) {
    http.get(url, function (r) { var d = ''; r.on('data', function (c) { d += c; }); r.on('end', function () { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej);
  });
}
async function connectCDP() {
  var targets = await getJSON('http://127.0.0.1:' + DEBUG_PORT + '/json');
  var page = targets.find(function (t) { return t.type === 'page'; });
  if (!page) throw new Error('no page target');
  var ws = new WebSocket(page.webSocketDebuggerUrl, { perMessageDeflate: false });
  await new Promise(function (r) { ws.on('open', r); });
  var id = 0, pending = {}, exceptions = [];
  ws.on('message', function (m) {
    var o = JSON.parse(m);
    if (o.method === 'Runtime.exceptionThrown') {
      var d = o.params && o.params.exceptionDetails || {};
      exceptions.push(d.text + ' ' + (d.exception && d.exception.description ? d.exception.description.split('\n')[0] : ''));
    }
    if (o.id && pending[o.id]) { pending[o.id](o); delete pending[o.id]; }
  });
  function send(method, params) { return new Promise(function (r) { var i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method: method, params: params || {} })); }); }
  async function ev(expr) {
    var r = await send('Runtime.evaluate', {
      expression: '(function(){try{return JSON.stringify(eval(' + JSON.stringify(expr) + '))}catch(e){return "ERR:"+e.message;}})()',
      returnByValue: true
    });
    var res = r && r.result && r.result.result;
    if (!res) return 'ERR:nores';
    return typeof res.value === 'string' ? res.value : JSON.stringify(res.value);
  }
  return { send: send, ev: ev, exceptions: exceptions, close: function () { ws.close(); } };
}
function J(v) { try { return JSON.parse(v); } catch (e) { return { raw: v }; } }
var LAST = "document.querySelectorAll('.cfg-sheet')[document.querySelectorAll('.cfg-sheet').length-1]";
var pass = 0, fail = 0;
function check(name, cond, detail) {
  console.log((cond ? '  ✅ ' : '  ❌ ') + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''));
  if (cond) pass++; else fail++;
}

async function smokeViewport(name, w, h) {
  console.log('\n==== ' + name + ' (' + w + '×' + h + ') ====');
  var edge = launchEdge(w, h);
  await sleep(2600);
  var tab;
  try { tab = await connectCDP(); }
  catch (e) { console.log('CDP connect fail', e.message); edge.kill(); process.exit(1); }
  await tab.send('Runtime.enable');
  await tab.send('Page.enable');
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html?cash=300' });
  await sleep(3000);
  await tab.ev("localStorage.clear();1");
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html?cash=300' });
  await sleep(3000);
  /* 清开局弹窗直到无浮层 */
  for (var ci = 0; ci < 6; ci++) {
    var cr = await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return'none';var b=last.querySelector('button.btn.primary')||last.querySelector('.offer-row')||last.querySelector('.opt-btn');if(b){b.click();return'clicked'}var x=last.querySelector('.st-x');if(x){x.click();return'closedX'}return'none'})()");
    await sleep(450);
    if (cr.indexOf('none') >= 0) break;
  }
  var core = J(await tab.ev("(function(){var tb=document.querySelector('.app-topbar');var cards=document.querySelectorAll('.evc');var app=document.getElementById('app');var r=app?app.getBoundingClientRect():{width:0};return{topbar:!!tb,topbarVisible:tb?tb.getBoundingClientRect().height>0:false,cards:cards.length,cardTitles:[].slice.call(cards,0,3).map(function(c){var t=c.querySelector('.evc-title');return t?t.textContent.slice(0,18):''}),scrollW:document.documentElement.scrollWidth,clientW:document.documentElement.clientWidth,bodyScrollW:document.body.scrollWidth,appW:Math.round(r.width),sheets:document.querySelectorAll('.cfg-sheet').length}})()"));
  console.log('core:', core);
  check('页面无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 2));
  check('顶栏存在且可见', core.topbar && core.topbarVisible);
  check('当月事件卡已渲染 ≥6', core.cards >= 6, core.cards);
  check('无横向溢出（scrollWidth≤clientWidth+2）', core.scrollW <= core.clientW + 2 && core.bodyScrollW <= core.clientW + 2, { scrollW: core.scrollW, clientW: core.clientW, body: core.bodyScrollW });
  /* 抽查：点开第一张未办事件卡 → 全屏详情不炸 */
  await tab.ev("(function(){var cs=document.querySelectorAll('.evc:not(.evc-done):not(.evc-locked)');var c=cs[0];if(!c)return 0;c.click();return 1})()");
  await sleep(600);
  var det = J(await tab.ev("(function(){var sh=" + LAST + ";return{opened:!!sh,title:sh&&sh.querySelector('.st-title')?sh.querySelector('.st-title').textContent.slice(0,20):'',sheets:document.querySelectorAll('.cfg-sheet').length}})()"));
  check('事件详情弹窗可打开', det.opened && det.sheets >= 1, det);
  check('交互后仍无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 2));
  tab.close(); edge.kill();
  /* 关掉残留 Edge 进程占用 */
  await sleep(400);
}

async function main() {
  await new Promise(function (r) { srv.listen(PORT, '127.0.0.1', r); });
  try {
    await smokeViewport('Android Pixel（412×915）', 412, 915);
    await smokeViewport('Android 窄屏（360×800）', 360, 800);
    await smokeViewport('桌面 WebView（1280×800）', 1280, 800);
  } finally { srv.close(); }
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); process.exit(1); });
