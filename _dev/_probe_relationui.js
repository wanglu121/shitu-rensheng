/* _probe_relationui.js —— 僚属/人脉/家庭三处 UI 端到端（2026-11-18）
 * 真机 DOM（Edge headless + CDP）：
 *   ① 僚属弹窗：党委办公室岗位不出现「副局长/主任」，副职称副主任；
 *   ② 人脉弹窗：直属领导按真实上下级；说明文案含新口径；
 *   ③ 家庭卡「成员 · 好感」按钮：点击弹「家庭成员」，列出成员与年龄。
 */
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
var pass = 0, fail = 0;
function check(name, cond, detail) {
  console.log((cond ? '  PASS ' : '  FAIL ') + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''));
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
    if (o.method === 'Runtime.exceptionThrown') exceptions.push((o.params && o.params.exceptionDetails || {}).text);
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
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof_rel')], { stdio: 'ignore' });
  await sleep(2600);
  var tab = await connectCDP();
  await tab.send('Runtime.enable'); await tab.send('Page.enable');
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
  /* 把内存中的当前 state 改成「县委办主任」岗位（peersModal 读的就是这个 S，
   * 不写存档、不 reload——reload 会被开局向导重置）。 */
  var setPost = await tab.ev("(function(){var S=ST.view.app.state();S.post={kind:'chief',title:'主任',base:'主任',deptName:'柳塘县委办公室',band:'county',sys:'party',core:.6,clusters:['office_affairs'],county:'柳塘县',city:'青川市',prov:'河东省'};S.lv=3;return 1})()");
  /* ① 僚属 */
  await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim().indexOf('僚属')===0});if(bs[0]){bs[0].click();return 1}return 0})()");
  await sleep(700);
  var peers = J(await tab.ev("(function(){var sh=" + LAST + ";if(!sh)return{err:'noSheet'};var t=sh.textContent;return{title:sh.querySelector('.st-title')?sh.querySelector('.st-title').textContent:'',rows:sh.querySelectorAll('.ppl').length,hasDeputy:/副局长/.test(t),hasViceDir:/副主任/.test(t)}})()"));
  console.log('僚属弹窗:', peers);
  check('僚属弹窗打开', peers.title === '僚属 · 同僚与直管', peers.title);
  check('僚属无「副局长」', !peers.hasDeputy, peers);
  check('僚属有「副主任」或内设负责人', peers.rows > 0 && (peers.hasViceDir || /负责人/.test(JSON.stringify(peers))), peers);
  await tab.ev("(function(){var x=document.querySelectorAll('.cfg-panel .st-x');for(var i=x.length-1;i>=0;i--)x[i].click();return x.length})()");
  await sleep(500);
  /* ② 人脉 */
  await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim().indexOf('人脉')===0});if(bs[0]){bs[0].click();return 1}return 0})()");
  await sleep(700);
  var nets = J(await tab.ev("(function(){var sh=" + LAST + ";if(!sh)return{err:'noSheet'};var t=sh.textContent;return{title:sh.querySelector('.st-title')?sh.querySelector('.st-title').textContent:'',hasNote:/真实上下级/.test(t)||/亲朋中担任高级干部/.test(t),hasLeader:/县委书记/.test(t)}})()"));
  console.log('人脉弹窗:', nets);
  check('人脉弹窗打开', nets.title === '人脉 · 关联人物', nets.title);
  check('人脉说明含新口径', nets.hasNote, nets);
  check('县委办主任直属=县委书记', nets.hasLeader, nets);
  await tab.ev("(function(){var x=document.querySelectorAll('.cfg-panel .st-x');for(var i=x.length-1;i>=0;i--)x[i].click();return x.length})()");
  await sleep(500);
  /* ③ 家庭卡成员按钮 */
  /* 家庭成员也直接改内存 state（不写存档）；随后需要重渲染让家庭卡出现成员按钮，
   * 通过切页签触发（点「家业」再回「个人」）。 */
  var kids = await tab.ev("(function(){var S=ST.view.app.state();var f=ST.svc.family.init(S);f.married=true;f.spouse={name:'测试配偶',age:28,net:0,rep:0,health:80,risk:1,trait:{loveDrift:0},bg:{name:'测试'}};f.love=88;f.kidAt=[{y:S.date.y-2,m:3,name:'小甲'},{y:S.date.y,m:6,name:'小乙'}];f.kids=2;return 1})()");
  check('注入家庭成员数据', kids === '1', kids);
  /* 切页签触发 render：点「家业」再点「个人」 */
  await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('[data-tab],.tab-btn,nav button')).filter(function(b){return /家业/.test(b.textContent)});if(bs[0])bs[0].click();return bs.length})()");
  await sleep(500);
  await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('[data-tab],.tab-btn,nav button')).filter(function(b){return /个人/.test(b.textContent)});if(bs[0])bs[0].click();return bs.length})()");
  await sleep(600);
  var btn = await tab.ev("(function(){var bs=[].slice.call(document.querySelectorAll('.card-hd .card-aside-btn')).filter(function(b){return /成员/.test(b.textContent)});if(bs[0]){bs[0].click();return 1}return 0})()");
  await sleep(700);
  var fam = J(await tab.ev("(function(){var sh=" + LAST + ";if(!sh)return{err:'noSheet'};var t=sh.textContent;return{title:sh.querySelector('.st-title')?sh.querySelector('.st-title').textContent:'',rows:sh.querySelectorAll('.ppl').length,hasAges:/岁/.test(t),hasSpouse:/测试配偶/.test(t),hasKids:/小甲/.test(t)&&/小乙/.test(t)}})()"));
  console.log('家庭成员弹窗:', fam);
  check('成员按钮打开「家庭成员」弹窗', fam.title === '家庭成员', fam.title);
  check('列出配偶与两个孩子', fam.rows >= 3 && fam.hasSpouse && fam.hasKids, fam);
  check('显示年龄', fam.hasAges, fam);
  check('全程无 JS 异常', tab.exceptions.length === 0, tab.exceptions.slice(0, 2));
  tab.close(); edge.kill(); srv.close();
  console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
  process.exit(fail ? 1 : 0);
}
main().catch(function (e) { console.log('FATAL', e); process.exit(1); });
