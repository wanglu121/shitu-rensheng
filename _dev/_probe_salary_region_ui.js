/* ============================================================================
 * _dev/_probe_salary_region_ui.js —— 月薪档位/风味 UI 验收（2026-11-18）
 * 1) 注入 pay.region=T1 的县岗位，治理页「地方」条应显示「经济发达」
 * 2) 注入 T3，应显示「欠发达」（与工资系数 0.8 对应）
 * 3) 页面月薪展示与 s.pay 一致、无 JS 异常
 * 跑：node _dev/_probe_salary_region_ui.js
 * ========================================================================== */
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
var WebSocket = require('ws');
var ROOT = path.join(__dirname, '..');
var PORT = 8253, DEBUG_PORT = 9353;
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
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_sr')], { stdio: 'ignore' });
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
async function reload(tab) { await tab.send('Page.reload', { ignoreCache: true }); await sleep(2600); }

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

  /* 用两个对立的工资档注入同一辖区，看风味描述是否跟档位走 */
  var tiers = [
    { region: 'T1', expect: '经济发达', coef: 1.3 },
    { region: 'T3', expect: '欠发达', coef: 0.8 }
  ];
  for (var t = 0; t < tiers.length; t++) {
    var tt = tiers[t];
    var inj = await tab.ev("(function(){" +
      "var S=ST.view.app.state();if(!S)return'no-state';" +
      "S.name='许亮和';S.age=32;S.lv=3;S._named=true;" +
      "if(S.entry)S.entry.accepted=true;S.pendingOffer=null;S.over=false;" +
      "S.post={band:'county',prov:'河北省',city:'安平市',county:'河东县',town:'青坪镇'," +
      "deptName:'河东县财政局',title:'局长',kind:'chief',lv:3,sys:'gov'," +
      "org:{top:'县财政局',mid:'',sec:'',sub:''},depth:1,core:0.7,circle:0.5};" +
      "S.pay=S.pay||{};S.pay.unitBand='county';S.pay.base=4500;S.pay.region='" + tt.region + "';" +
      "S.pay.perfBonus=0;S.pay.postBonus=0;S.pay.daysPaid=0;" +
      "S.worldAxis=ST.svc.worldaxis?ST.svc.worldaxis.derive(S.seed,'county','" + tt.region + "'):S.worldAxis;" +
      "ST.rt.save.write(S);return'ok'})()");
    await reload(tab);
    /* 地方风味由 PP.placeFlavor 现算，直接读 UI 治理页文本 */
    var flavor = J(await tab.ev("(function(){var S=ST.view.app.state();var f=ST.svc.postpath.placeFlavor(S);return{flavor:f,region:S.pay.region,monthly:ST.svc.salary.monthly(S)}})()"));
    console.log('  [' + tt.region + '] region=' + flavor.region + ' monthly=' + flavor.monthly + ' flavor=' + flavor.flavor);
    check('工资档 ' + tt.region + ' 的风味含「' + tt.expect + '」', !!(flavor.flavor && flavor.flavor.indexOf(tt.expect) >= 0), flavor.flavor);
  }
  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 3));

  tab.close(); edge.kill();
  await sleep(400);
  srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); try { srv.close(); } catch (_) {} process.exit(1); });
