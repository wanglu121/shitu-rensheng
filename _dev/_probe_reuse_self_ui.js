/* ============================================================================
 * _dev/_probe_reuse_self_ui.js —— 平级重用同岗候选 UI 验收（2026-11-18 截图）
 * 注入镇委书记 state + ?offer=reuse 触发择岗浮层，验证候选中无同辖区镇长/书记。
 * 跑：node _dev/_probe_reuse_self_ui.js
 * ========================================================================== */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8251, DEBUG_PORT = 9351;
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
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_rs')], { stdio: 'ignore' });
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
  /* 注入镇委书记 state（seed 7919 已知会出同辖区镇长候选） */
  var inj = await tab.ev("(function(){" +
    "var S=ST.view.app.state();if(!S)return'no-state';" +
    "S.name='许亮和';S.age=34;S.lv=3;S._named=true;S.seed=7919;" +
    "if(S.entry)S.entry.accepted=true;S.pendingOffer=null;S.over=false;" +
    "S.post={band:'town',prov:'河北省',city:'安平市',county:'河东县',town:'青坪镇'," +
    "deptName:'青坪镇委员会',title:'书记',kind:'chief',lv:3,sys:'party'," +
    "org:{top:'青坪镇委员会',mid:'',sec:'',sub:''},depth:1,core:0.7,circle:0.5};" +
    "S.postYears=2;ST.rt.save.write(S);return'ok'})()");
  console.log('inject:', inj);
  /* 触发平级重用择岗（走 QA 钩子 ?offer=reuse） */
  await tab.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html?offer=reuse' });
  await sleep(3000);
  var sheetInfo = J(await tab.ev("(function(){" +
    "var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return{opened:false};" +
    "var title=last.querySelector('.st-title')?last.querySelector('.st-title').textContent:'';" +
    "var rows=[].slice.call(last.querySelectorAll('.offer-row')).map(function(r){return r.textContent});" +
    "return{opened:true,title:title,rows:rows}})()"));
  console.log('offerSheet:', { title: sheetInfo.title, rows: (sheetInfo.rows || []).length });
  (sheetInfo.rows || []).forEach(function (r, i) { console.log('  ' + (i + 1) + '. ' + r.replace(/\s+/g, ' ').slice(0, 80)); });
  check('平级重用择岗浮层已打开', sheetInfo.opened && /重用/.test(sheetInfo.title || ''), sheetInfo.title);
  check('候选有若干项', (sheetInfo.rows || []).length >= 1, (sheetInfo.rows || []).length);
  var selfHit = (sheetInfo.rows || []).some(function (r) {
    return /青坪镇人民政府/.test(r) && /镇长/.test(r) && /青坪镇/.test(r);
  });
  var selfParty = (sheetInfo.rows || []).some(function (r) {
    return /青坪镇委员会/.test(r) && /书记/.test(r);
  });
  check('无「青坪镇…镇长」同岗候选', !selfHit);
  check('无「青坪镇委员会…书记」同岗候选', !selfParty);
  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 3));

  tab.close(); edge.kill();
  await sleep(400);
  srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); try { srv.close(); } catch (_) {} process.exit(1); });
