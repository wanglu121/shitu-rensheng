/* ============================================================================
 * _dev/_probe_congress_ui.js —— 党委主官兼任人大主任 UI 验收（2026-11-19）
 * 注入省委书记，验证：
 *  1) 主页职务行含「省民大常委会主任（兼任）」
 *  2) 点「全文」浮层含带地名全称「河北省民大常委会主任」
 *  3) 无 JS 异常
 * 跑：node _dev/_probe_congress_ui.js
 * ========================================================================== */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8257, DEBUG_PORT = 9357;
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
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_cg')], { stdio: 'ignore' });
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
var pass = 0, fail = 0;
function check(name, cond, detail) {
  console.log((cond ? '  ✅ ' : '  ❌ ') + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''));
  if (cond) pass++; else fail++;
}

async function main() {
  await new Promise(function (r) { srv.listen(PORT, '127.0.0.1', r); });
  var edge = launchEdge(412, 915);
  await sleep(2600);
  var tab;
  try { tab = await connectCDP(); }
  catch (e) { console.log('CDP connect fail', e.message); srv.close(); edge.kill(); process.exit(1); }
  await tab.send('Runtime.enable');
  await tab.send('Page.enable');
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
  await sleep(2800);
  await tab.ev('localStorage.clear();1');
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
  await sleep(2800);
  for (var ci = 0; ci < 8; ci++) {
    var cr = await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return'none';var b=last.querySelector('button.btn.primary')||last.querySelector('.offer-row')||last.querySelector('.opt-btn');if(b){b.click();return'clicked'}var x=last.querySelector('.st-x');if(x){x.click();return'closedX'}return'none'})()");
    await sleep(400);
    if (cr.indexOf('none') >= 0) break;
  }
  /* 注入省委书记 */
  await tab.ev("(function(){" +
    "var S=ST.view.app.state();if(!S)return'no-state';" +
    "S.name='许亮和';S.age=48;S.lv=8;S._named=true;" +
    "if(S.entry)S.entry.accepted=true;S.pendingOffer=null;S.over=false;" +
    "S.post={band:'province',prov:'河北省',city:'安平市',county:'河东县',town:'青坪镇'," +
    "deptName:'河北省委员会',title:'书记',kind:'chief',lv:8,sys:'party'," +
    "org:{top:'河北省委员会',mid:'',sec:'',sub:''},depth:1,core:0.7,circle:0.5};" +
    "ST.rt.save.write(S);return'ok'})()");
  await tab.send('Page.reload', { ignoreCache: true });
  await sleep(2700);

  var hero = J(await tab.ev("(function(){var e=document.querySelector('.hero .hero-ttl b');return{txt:e?e.textContent:''}})()"));
  console.log('主页职务行:', hero.txt);
  check('主页职务行含「民大常委会主任」', /民大常委会主任/.test(hero.txt || ''), hero.txt);
  check('平级并列不写「兼任」字样', !/兼任/.test(hero.txt || ''), hero.txt);
  check('主页职务行去地名（省/省委）', /省委书记/.test(hero.txt || ''), hero.txt);

  /* 点全文浮层 */
  await tab.ev("(function(){var e=document.querySelector('.hero .hero-ttl-open');if(e)e.click();return 1})()");
  await sleep(600);
  var ft = J(await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var l=sh[sh.length-1];if(!l)return{opened:false};return{opened:true,txt:l.querySelector('.st-pane.on')?l.querySelector('.st-pane.on').textContent:''}})()"));
  check('全文浮层可打开', ft.opened);
  check('浮层含带地名全称「河北省民大常委会主任」', /河北省民大常委会主任/.test(ft.txt || ''));
  check('浮层「人大职务」段存在且不写兼任', /人大职务/.test(ft.txt || '') && !/河北省民大常委会主任（兼任）/.test(ft.txt || ''));
  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 3));

  tab.close(); edge.kill();
  await sleep(400);
  srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); try { srv.close(); } catch (_) {} process.exit(1); });
