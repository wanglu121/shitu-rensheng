/* _probe_peopleui.js —— 僚属/人脉展示端到端（2026-11-17 发布前总检）
 * 真机 DOM：点状态块「僚属」→ peersModal（僚属 · 同僚与直管）列表非空；
 * 点「人脉」→ peopleModal（人脉 · 关联人物）表格行非空且不含僚属。
 */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8243, DEBUG_PORT = 9343;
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
var pass = 0, fail = 0;
function check(name, cond, detail) {
  console.log((cond ? '  ✅ ' : '  ❌ ') + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''));
  if (cond) pass++; else fail++;
}
function getJSON(url) {
  return new Promise(function (res, rej) {
    http.get(url, function (r) { var d = ''; r.on('data', function (c) { d += c; }); r.on('end', function () { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej);
  });
}
async function connectCDP() {
  var targets = await getJSON('http://127.0.0.1:' + DEBUG_PORT + '/json');
  var page = targets.find(function (t) { return t.type === 'page'; });
  var ws = new WebSocket(page.webSocketDebuggerUrl, { perMessageDeflate: false });
  await new Promise(function (r) { ws.on('open', r); });
  var id = 0, pending = {}, exceptions = [];
  ws.on('message', function (m) {
    var o = JSON.parse(m);
    if (o.method === 'Runtime.exceptionThrown') {
      var d = o.params && o.params.exceptionDetails || {};
      exceptions.push(d.text);
    }
    if (o.id && pending[o.id]) { pending[o.id](o); delete pending[o.id]; }
  });
  function send(method, params) { return new Promise(function (r) { var i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method: method, params: params || {} })); }); }
  async function ev(expr) {
    var r = await send('Runtime.evaluate', { expression: '(function(){try{return JSON.stringify(eval(' + JSON.stringify(expr) + '))}catch(e){return "ERR:"+e.message;}})()', returnByValue: true });
    var res = r && r.result && r.result.result;
    return res ? (typeof res.value === 'string' ? res.value : JSON.stringify(res.value)) : 'ERR:nores';
  }
  return { send: send, ev: ev, exceptions: exceptions, close: function () { ws.close(); } };
}
function J(v) { try { return JSON.parse(v); } catch (e) { return { raw: v }; } }
var LAST = "document.querySelectorAll('.cfg-sheet')[document.querySelectorAll('.cfg-sheet').length-1]";

async function main() {
  await new Promise(function (r) { srv.listen(PORT, '127.0.0.1', r); });
  var edge = cp.spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-proxy-server',
    '--force-device-scale-factor=1', '--window-size=412,915',
    '--remote-debugging-port=' + DEBUG_PORT,
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_ppl')], { stdio: 'ignore' });
  await sleep(2600);
  var tab = await connectCDP();
  await tab.send('Runtime.enable');
  await tab.send('Page.enable');
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
  await sleep(3000);
  await tab.ev("localStorage.clear();1");
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
  await sleep(3000);
  for (var ci = 0; ci < 6; ci++) {
    var cr = await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return'none';var b=last.querySelector('button.btn.primary')||last.querySelector('.offer-row')||last.querySelector('.opt-btn');if(b){b.click();return'clicked'}var x=last.querySelector('.st-x');if(x){x.click();return'closedX'}return'none'})()");
    await sleep(450);
    if (cr.indexOf('none') >= 0) break;
  }
  /* 点「僚属」状态块 */
  await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim().indexOf('僚属')===0});if(bs[0]){bs[0].click();return 1}return 0})()");
  await sleep(700);
  var peers = J(await tab.ev("(function(){var sh=" + LAST + ";if(!sh)return{err:'noSheet'};var t=sh.textContent;return{title:sh.querySelector('.st-title')?sh.querySelector('.st-title').textContent:'',rows:sh.querySelectorAll('.ppl').length,hasRel:/好感/.test(t),hasNote:/同班子的同事/.test(t)}})()"));
  console.log('僚属弹窗:', peers);
  check('僚属弹窗打开且标题正确', peers.title === '僚属 · 同僚与直管', peers.title);
  check('僚属列表非空且带好感度', peers.rows > 0 && peers.hasRel, peers.rows);
  check('僚属弹窗含口径说明', peers.hasNote);
  await tab.ev("(function(){var x=document.querySelectorAll('.cfg-panel .st-x');for(var i=x.length-1;i>=0;i--)x[i].click();return x.length})()");
  await sleep(500);
  /* 点「人脉」状态块 */
  await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim().indexOf('人脉')===0});if(bs[0]){bs[0].click();return 1}return 0})()");
  await sleep(700);
  var nets = J(await tab.ev("(function(){var sh=" + LAST + ";if(!sh)return{err:'noSheet'};var t=sh.textContent;return{title:sh.querySelector('.st-title')?sh.querySelector('.st-title').textContent:'',rows:sh.querySelectorAll('[style*=grid-template-columns]').length,hasNote:/位置在你之上/.test(t)}})()"));
  console.log('人脉弹窗:', nets);
  check('人脉弹窗打开且标题正确', nets.title === '人脉 · 关联人物', nets.title);
  check('人脉表格有行（表头+成员）', nets.rows >= 2, nets.rows);
  check('人脉弹窗含口径说明（高于自己的上级）', nets.hasNote);
  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 2));
  tab.close(); edge.kill(); srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); process.exit(1); });
