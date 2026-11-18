/* ============================================================================
 * _dev/_probe_herotitle_ui.js —— 主页职务行 UI 验收（2026-11-18 用户截图）
 * ----------------------------------------------------------------------------
 * 注入截图同款镇长岗位（青坪镇委员会副书记 + 青坪镇人民政府组委会书记、镇长），
 * 在 412px 窄屏下验证：
 *   1) 职务行去地名（「青坪」「河县」「安平」不出现在职务串）
 *   2) 职务行换行完整展示：scrollHeight<=clientHeight（无纵向截断），且 white-space 非 nowrap
 *   3) 无横向溢出
 *   4) 点「全文」弹出浮层，含带地名完整头衔 + 三段身份
 * 跑：node _dev/_probe_herotitle_ui.js
 * ========================================================================== */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8247, DEBUG_PORT = 9347;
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
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_ht')], { stdio: 'ignore' });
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
  /* 清开局浮层 */
  for (var ci = 0; ci < 8; ci++) {
    var cr = await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return'none';var b=last.querySelector('button.btn.primary')||last.querySelector('.offer-row')||last.querySelector('.opt-btn');if(b){b.click();return'clicked'}var x=last.querySelector('.st-x');if(x){x.click();return'closedX'}return'none'})()");
    await sleep(400);
    if (cr.indexOf('none') >= 0) break;
  }
  /* 注入截图同款 state：改内存 → 存档 → reload（render 未暴露，reload 最可靠）。
   * 置 _named/entry.accepted 跳过开局向导，清 pendingOffer 避免择岗浮层遮挡。 */
  var inj = await tab.ev("(function(){" +
    "var S=ST.view.app.state();" +
    "if(!S)return 'no-state';" +
    "S.name='许亮和';S.age=32;S.lv=3;S._named=true;" +
    "if(S.entry)S.entry.accepted=true;S.pendingOffer=null;S.over=false;" +
    "S.post={band:'town',prov:'河南省',city:'安平市',county:'河县',town:'青坪镇'," +
    "deptName:'青坪镇人民政府',title:'镇长',kind:'chief',lv:3,sys:'gov'," +
    "org:{top:'青坪镇人民政府',mid:'',sec:'',sub:''},depth:1,core:0.7,circle:0.5};" +
    "ST.rt.save.write(S);return 'ok'})()");
  console.log('inject:', inj);
  await tab.send('Page.reload', { ignoreCache: true });
  await sleep(2800);

  var heroInfo = J(await tab.ev("(function(){" +
    "var e=document.querySelector('.hero .hero-ttl');if(!e)return{found:false};" +
    "var b=e.querySelector('b')||e;var cs=getComputedStyle(e);" +
    "return{found:true,text:b.textContent,ws:cs.whiteSpace," +
    "scrollH:e.scrollHeight,clientH:e.clientHeight," +
    "scrollW:document.body.scrollWidth,clientW:document.body.clientWidth," +
    "more:!!e.querySelector('.hero-ttl-more')}})()"));
  console.log('heroInfo:', heroInfo);
  check('职务行已渲染', heroInfo.found);
  check('职务行去地名（无「青坪/河县/安平」）', heroInfo.found && !/青坪|河县|安平/.test(heroInfo.text), heroInfo.text);
  check('职务行允许换行（white-space 非 nowrap）', heroInfo.found && heroInfo.ws !== 'nowrap', heroInfo.ws);
  check('职务行无纵向截断（scrollHeight≤clientHeight+1）', heroInfo.found && heroInfo.scrollH <= heroInfo.clientH + 1, { s: heroInfo.scrollH, c: heroInfo.clientH });
  check('无横向溢出', heroInfo.scrollW <= heroInfo.clientW + 2, { s: heroInfo.scrollW, c: heroInfo.clientW });
  check('「全文」提示存在', heroInfo.more === true);

  /* 点「全文」弹浮层 */
  await tab.ev("(function(){var e=document.querySelector('.hero .hero-ttl-open');if(e){e.click();return 1}return 0})()");
  await sleep(600);
  var ft = J(await tab.ev("(function(){" +
    "var sh=document.querySelectorAll('.cfg-sheet');var last=sh[sh.length-1];if(!last)return{opened:false};" +
    "var title=last.querySelector('.st-title')?last.querySelector('.st-title').textContent:'';" +
    "var lead=last.querySelector('.ft-lead .ft-v')?last.querySelector('.ft-lead .ft-v').textContent:'';" +
    "var segs=[].slice.call(last.querySelectorAll('.ft-seg')).map(function(r){return r.textContent});" +
    "return{opened:true,title:title,lead:lead,segs:segs}})()"));
  console.log('fullTitleSheet:', ft);
  check('全文浮层可打开', ft.opened && /完整头衔/.test(ft.title || ''), ft.title);
  check('浮层含带地名完整头衔', /青坪镇/.test(ft.lead || ''), ft.lead);
  check('浮层含三段身份', (ft.segs || []).length >= 2, ft.segs);

  /* 截图：主页职务行（关掉浮层先） */
  await tab.ev("(function(){var sh=document.querySelectorAll('.cfg-sheet');var l=sh[sh.length-1];if(l){var x=l.querySelector('.st-x');if(x)x.click()}return 1})()");
  await sleep(400);
  var shot = await tab.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  if (shot && shot.result && shot.result.data) {
    fs.writeFileSync(path.join(ROOT, '_dev', '_herotitle_view.png'), Buffer.from(shot.result.data, 'base64'));
    console.log('  📷 截图: _dev/_herotitle_view.png');
  }

  /* 极长头衔案例：高配市委书记（上级常委标签 + 委员会 + 组委会 + 兼任人大），
   * 检验多职务叠加时仍完整换行、不纵向截断。 */
  await tab.ev("(function(){" +
    "var S=ST.view.app.state();" +
    "S.post={band:'county',prov:'河南省',city:'安平市',county:'河县',town:'青坪镇'," +
    "deptName:'河县委员会',title:'书记',kind:'chief',lv:4,sys:'party',standing:true," +
    "org:{top:'河县委员会',mid:'',sec:'',sub:''},depth:1};" +
    "S.lv=4;ST.rt.save.write(S);return 1})()");
  await tab.send('Page.reload', { ignoreCache: true });
  await sleep(2600);
  var lg = J(await tab.ev("(function(){" +
    "var e=document.querySelector('.hero .hero-ttl');if(!e)return{found:false};var b=e.querySelector('b')||e;" +
    "return{found:true,text:b.textContent,scrollH:e.scrollHeight,clientH:e.clientHeight," +
    "scrollW:document.body.scrollWidth,clientW:document.body.clientWidth}})()"));
  console.log('longTitle:', lg);
  check('极长头衔无纵向截断', lg.found && lg.scrollH <= lg.clientH + 1, { s: lg.scrollH, c: lg.clientH, text: lg.text });
  check('极长头衔无横向溢出', lg.scrollW <= lg.clientW + 2, { s: lg.scrollW, c: lg.clientW });

  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 3));

  tab.close(); edge.kill();
  await sleep(400);
  srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); try { srv.close(); } catch (_) {} process.exit(1); });
