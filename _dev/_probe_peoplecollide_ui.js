/* ============================================================================
 * _dev/_probe_peoplecollide_ui.js —— 人脉同位/部门条 UI 验收（2026-11-18）
 * 注入截图同款：许亮和 镇委员会书记（off=0 旧档领导 + 党委机关岗位），验证：
 *   1) 「人脉」弹窗领导行无「青坪镇委员会书记」同名（已回避为上级）
 *   2) 治理页「项目·部门·地方」卡无「部门 ·」条（党委机关无部门口径）
 *   3) 无横向溢出 / 无 JS 异常
 * 跑：node _dev/_probe_peoplecollide_ui.js
 * ========================================================================== */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8249, DEBUG_PORT = 9349;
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
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_pc')], { stdio: 'ignore' });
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
  /* 注入镇委员会书记 + 一个 off=0 的同名党委书记领导 */
  var inj = await tab.ev("(function(){" +
    "var S=ST.view.app.state();if(!S)return'no-state';" +
    "S.name='许亮和';S.age=34;S.lv=3;S._named=true;" +
    "if(S.entry)S.entry.accepted=true;S.pendingOffer=null;S.over=false;" +
    "S.post={band:'town',prov:'河北省',city:'安平市',county:'河东县',town:'青坪镇'," +
    "deptName:'青坪镇委员会',title:'书记',kind:'chief',lv:3,sys:'party'," +
    "org:{top:'青坪镇委员会',mid:'',sec:'',sub:''},depth:1,core:0.7,circle:0.5};" +
    "S.people=[{name:'何群',rel:'leader',label:'领导',role:'chief-party',off:0,band:'town',alive:true,post:'青坪镇委员会书记'}," +
    "{name:'葛海康',rel:'tongmen',label:'同门',role:'bureau',off:1,band:'city',alive:true,post:'安平市人民政府副市长'}];" +
    "ST.rt.save.write(S);return'ok'})()");
  console.log('inject:', inj);
  await tab.send('Page.reload', { ignoreCache: true });
  await sleep(2700);

  /* 1) 人脉弹窗：自身状态卡「人脉」数值按钮（statusBtn） */
  var opened = await tab.ev("(function(){" +
    "var all=[].slice.call(document.querySelectorAll('button, [role=button], .status-btn, .stat-btn'));" +
    "var hit=all.filter(function(e){return /人脉/.test(e.textContent||'')});" +
    "if(!hit.length)return'no-entry';hit[0].click();return'ok'})()");
  console.log('open people:', opened);
  await sleep(600);
  var ppl = J(await tab.ev("(function(){" +
    "var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return{opened:false};" +
    "var title=last.querySelector('.st-title')?last.querySelector('.st-title').textContent:'';" +
    "var rows=[].slice.call(last.querySelectorAll('.st-pane.on tr, .st-pane.on .ft-seg')).map(function(r){return r.textContent});" +
    "var txt=last.querySelector('.st-pane.on')?last.querySelector('.st-pane.on').textContent:'';" +
    "return{opened:true,title:title,txt:txt,rows:rows}})()"));
  console.log('peopleSheet:', { title: ppl.title, hasOld: /何群[\s\S]{0,40}青坪镇委员会书记/.test(ppl.txt || ''), hasNew: /何群[\s\S]{0,40}河东县委书记/.test(ppl.txt || '') });
  check('人脉弹窗可打开', ppl.opened && /人脉/.test(ppl.title || ''), ppl.title);
  check('无「何群 · 青坪镇委员会书记」同名领导', !(ppl.txt && /何群[\s\S]{0,40}青坪镇委员会书记/.test(ppl.txt)));
  check('何群领导已回避为上级（河东县委书记）', !!(ppl.txt && /何群[\s\S]{0,40}河东县委书记/.test(ppl.txt)));

  /* 关浮层，切到治理页看部门条 */
  await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var l=sh[sh.length-1];if(l){var x=l.querySelector('.st-x');if(x)x.click()}return 1})()");
  await sleep(400);
  await tab.ev("(function(){var all=[].slice.call(document.querySelectorAll('.st-tab, .tabbar button, [data-tab]'));var hit=all.filter(function(e){return /治理/.test(e.textContent||'')});if(hit.length){hit[0].click();return'ok'}return'no'})()");
  await sleep(700);
  var gov = J(await tab.ev("(function(){" +
    "var app=document.getElementById('app');var txt=app?app.textContent:'';" +
    "var hasDeptRow=/部门\\s*·\\s*青坪镇委员会/.test(txt);" +
    "return{hasDeptRow:hasDeptRow,scrollW:document.body.scrollWidth,clientW:document.body.clientWidth}})()"));
  console.log('govPage:', gov);
  check('治理页无「部门 · 青坪镇委员会」条', !gov.hasDeptRow);
  check('无横向溢出', gov.scrollW <= gov.clientW + 2, { s: gov.scrollW, c: gov.clientW });
  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 3));

  tab.close(); edge.kill();
  await sleep(400);
  srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); try { srv.close(); } catch (_) {} process.exit(1); });
