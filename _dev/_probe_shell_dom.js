'use strict';
/* ============================================================================
 * _dev/_probe_shell_dom.js —— M2 新壳真实 DOM 渲染探针（CDP/Edge）
 * ----------------------------------------------------------------------------
 * 验证 ?ui=v2 下：五页签导航渲染、施政页三栏、事件卡（6卡）出现、
 * 名额/身份/基本面投影可见、无 undefined/NaN、无横向溢出。
 * 复用 uicheck 的 CDP 极简客户端模式。跑：node _dev/_probe_shell_dom.js
 * ========================================================================== */
var http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
var ROOT = path.join(__dirname, '..'), PORT = 8159, CDP_PORT = 9200 + Math.floor(Math.random() * 300);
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
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function getJson(url) {
  return new Promise(function (res, rej) {
    http.get(url, function (r) { var d = ''; r.on('data', function (c) { d += c; }); r.on('end', function () { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej);
  });
}
function cdp(wsUrl) {
  var ws = new WebSocket(wsUrl), id = 0, pending = {}, listeners = [];
  var opened = new Promise(function (res, rej) { ws.onopen = res; ws.onerror = function (e) { rej(new Error('ws')); }; });
  ws.onmessage = function (ev) {
    var m = JSON.parse(ev.data);
    if (m.id && pending[m.id]) { var r = pending[m.id]; delete pending[m.id]; m.error ? r.rej(new Error(m.error.message)) : r.res(m.result); }
    else if (m.method) listeners.forEach(function (fn) { fn(m); });
  };
  return {
    onEvent: function (fn) { listeners.push(fn); },
    send: function (method, params) {
      return opened.then(function () {
        return new Promise(function (res, rej) {
          var i = ++id; pending[i] = { res: res, rej: rej };
          ws.send(JSON.stringify({ id: i, method: method, params: params || {} }));
        });
      });
    },
    close: function () { try { ws.close(); } catch (e) {} }
  };
}
var PROBE = `(function(){
  var tabs = document.querySelectorAll('.sh-tab');
  var page = document.querySelector('.sh-page');
  var cols = document.querySelectorAll('.sh-gov-grid .sh-col');
  var cards = document.querySelectorAll('.sh-col .sh-card');
  var evCards = document.querySelectorAll('.evc');
  var dots = document.querySelectorAll('.sh-dot');
  var next = document.querySelector('.sh-next');
  var txt = (document.body.innerText||'').slice(0, 600);
  return {
    tabCount: tabs.length,
    tabNames: Array.prototype.map.call(tabs, function(t){return t.textContent;}).join('/'),
    pageKey: page ? page.getAttribute('data-page') : null,
    colCount: cols.length,
    cardCount: cards.length,
    evCount: evCards.length,
    dotCount: dots.length,
    hasNext: !!next,
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    txt: txt
  };
})()`;

srv.listen(PORT, '127.0.0.1', function () {
  var tmp = fs.mkdtempSync(os.tmpdir() + '/shdom-');
  var edge = cp.spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-proxy-server',
    '--force-prefers-reduced-motion', '--remote-debugging-port=' + CDP_PORT,
    '--user-data-dir=' + tmp, 'about:blank'], { stdio: 'ignore' });
  function finish(bad) {
    try { edge.kill(); } catch (e) {}
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
    srv.close();
    console.log(bad.length ? 'SHELL DOM FAIL: ' + bad.join(' | ') : 'SHELL DOM PASS');
    process.exit(bad.length ? 1 : 0);
  }
  (async function () {
    var list = null, tries = 0;
    while (tries++ < 40 && !(list && list.some(function (t) { return t.type === 'page'; }))) {
      await sleep(250);
      try { list = await getJson('http://127.0.0.1:' + CDP_PORT + '/json/list'); } catch (e) {}
    }
    var tgt = list && list.filter(function (t) { return t.type === 'page'; })[0];
    if (!tgt) { finish(['找不到页面 target']); return; }
    var c = cdp(tgt.webSocketDebuggerUrl);
    await c.send('Page.enable');
    var loaded = null;
    c.onEvent(function (m) { if (m.method === 'Page.loadEventFired' && loaded) loaded(); });
    var pLoad = new Promise(function (r) { loaded = r; });
    await c.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html?new=1&seed=20261114&entryok=1&ui=v2' });
    await Promise.race([pLoad, sleep(9000)]); await sleep(1200);
    await c.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    var r = await c.send('Runtime.evaluate', { expression: PROBE, returnByValue: true });
    var m = r.result && r.result.value || {};
    var bad = [];
    function chk(c, msg) { if (!c) bad.push(msg); }
    chk(m.tabCount === 5, '五页签数=' + m.tabCount);
    chk(m.tabNames === '施政/同僚/事项/履历/资产', '页签名=' + m.tabNames);
    chk(m.pageKey === 'govern', '当前页=' + m.pageKey);
    chk(m.colCount === 3, '施政三栏数=' + m.colCount);
    chk(m.cardCount >= 3, '左/右栏卡片数=' + m.cardCount);
    chk(m.evCount >= 1, '事件卡数=' + m.evCount);
    chk(m.dotCount === 4, '办理名额点数=' + m.dotCount);
    chk(m.hasNext === true, '进月按钮存在');
    chk(m.overflowX <= 2, '横向溢出=' + m.overflowX);
    chk(!/undefined|NaN/.test(m.txt), '无 undefined/NaN 文案');

    /* 交互冒烟：① 切页签（点"同僚"→占位页出现）② 切回施政 ③ 进月按钮（未办满应提示不崩） */
    var iact = `(function(){
      /* 每次点击前重新查询：render() 会重建整棵 DOM，旧节点引用失效。 */
      document.querySelectorAll('.sh-tab')[1].click();   // 同僚
      var pageAfter = document.querySelector('.sh-page').getAttribute('data-page');
      document.querySelectorAll('.sh-tab')[0].click();   // 施政（重新查询）
      var pageBack = document.querySelector('.sh-page').getAttribute('data-page');
      var nb = document.querySelector('.sh-next');
      if (nb) nb.click();                     // 未办满：应提示、不进月、不崩
      var after = document.body.innerText;
      return { pageAfter: pageAfter, pageBack: pageBack,
               nextAlive: !!document.querySelector('.sh-next'),
               crashed: /渲染出错|undefined|NaN/.test(after) };
    })()`;
    var ir = await c.send('Runtime.evaluate', { expression: iact, returnByValue: true });
    var ia = ir.result && ir.result.value || {};
    chk(ia.pageAfter === 'people', '切页签到同僚：' + ia.pageAfter);
    chk(ia.pageBack === 'govern', '切回施政：' + ia.pageBack);
    chk(ia.nextAlive === true && ia.crashed === false, '进月按钮未办满时安全提示、不崩');

    /* 同僚页渲染（M2-4）：点同僚页签，验关系网列表/三栏/家庭卡。 */
    var pprobe = `(function(){
      document.querySelectorAll('.sh-tab')[1].click();
      var page = document.querySelector('.sh-page');
      var cols = document.querySelectorAll('.sh-gov-grid .sh-col');
      var rows = document.querySelectorAll('.sh-ppl');
      var cards = document.querySelectorAll('.sh-page .sh-card');
      var txt = (page ? page.innerText : '').slice(0, 400);
      return { key: page ? page.getAttribute('data-page') : null,
               cols: cols.length, rows: rows.length, cards: cards.length,
               hasFamily: /家庭/.test(txt), hasNet: /人脉/.test(txt),
               crashed: /渲染出错|undefined|NaN/.test(txt) };
    })()`;
    var pr = await c.send('Runtime.evaluate', { expression: pprobe, returnByValue: true });
    var pm = pr.result && pr.result.value || {};
    chk(pm.key === 'people', '同僚页 data-page=' + pm.key);
    chk(pm.cols === 3, '同僚页三栏数=' + pm.cols);
    chk(pm.rows >= 3, '关系网列表行数=' + pm.rows);
    chk(pm.cards >= 3, '同僚页卡片数=' + pm.cards);
    chk(pm.hasFamily === true && pm.hasNet === true, '家庭/人脉区块可见');
    chk(pm.crashed === false, '同僚页无渲染错误');
    console.log('同僚页读数：', JSON.stringify(pm));

    /* 事项页渲染（M2-5）：开局盘面无活跃事项，先注入两条再切页签验证。
     * 注入走公共 API（matter.begin），不直接拼 matterState，避免探针构造的假态。 */
    var mtprobe = `(function(){
      var S = ST.view.shell.state();
      var M = ST.svc.matter;
      M.begin(S, 'land-cycle');
      M.begin(S, 'budget-cycle');
      S.matterState['land-cycle'].stage = '调指标';       // 走到中段，验阶段红绿灯
      S.matterState['land-cycle'].watchers.forEach(function(w){ w.strength = 0.7; });  // 验高压
      S.matterState['budget-cycle'].background = true;    // 验退居背景样式
      document.querySelectorAll('.sh-tab')[2].click();     // 事项
      var page = document.querySelector('.sh-page');
      var txt = page ? page.innerText : '';
      return { key: page ? page.getAttribute('data-page') : null,
               cols: document.querySelectorAll('.sh-gov-grid .sh-col').length,
               cards: document.querySelectorAll('.sh-mt').length,
               lights: document.querySelectorAll('.sh-mt-light').length,
               nowLights: document.querySelectorAll('.sh-mt-light.now').length,
               doneLights: document.querySelectorAll('.sh-mt-light.done').length,
               watchers: document.querySelectorAll('.sh-mt-w').length,
               hotWatchers: document.querySelectorAll('.sh-mt-w-name.hot').length,
               bgCards: document.querySelectorAll('.sh-mt.bg').length,
               hasStage: /调指标/.test(txt), hasSource: /机制互动/.test(txt),
               hasTitle: /一宗地的出让/.test(txt),
               crashed: /渲染出错|undefined|NaN/.test(txt) };
    })()`;
    var mr = await c.send('Runtime.evaluate', { expression: mtprobe, returnByValue: true });
    var mm2 = mr.result && mr.result.value || {};
    chk(mm2.key === 'matter', '事项页 data-page=' + mm2.key);
    chk(mm2.cols === 3, '事项页三栏数=' + mm2.cols);
    chk(mm2.cards === 2, '事项卡数=' + mm2.cards);
    chk(mm2.hasTitle === true, '事项标题可见（取自定义）');
    chk(mm2.hasStage === true, '当前阶段文案可见：调指标');
    chk(mm2.hasSource === true, '来路标签可见：机制互动');
    chk(mm2.nowLights === 2, '每条各 1 个"进行中"红点=' + mm2.nowLights);
    chk(mm2.lights === 11, '阶段灯总数=11（土地 7 + 预算 4，取自各自定义非硬编码）');
    /* 已完成点合计：land 处于"调指标"(第3/7)，done=2；budget 处于首阶段，done=0 → 合计 2。
     * 断言取精确值而非 >=，避免阈值放宽后掩盖阶段线算错。 */
    chk(mm2.doneLights === 2, '已完成阶段点累计=' + mm2.doneLights + '（land 2 + budget 0）');
    chk(mm2.watchers >= 4, '关注方条目数=' + mm2.watchers);
    chk(mm2.hotWatchers >= 3, '高压关注方（红色）=' + mm2.hotWatchers);
    chk(mm2.bgCards === 1, '退居背景卡样式生效=' + mm2.bgCards);
    chk(mm2.crashed === false, '事项页无渲染错误');
    console.log('事项页读数：', JSON.stringify(mm2));

    /* 历史归档渲染（M2-5）：把一条推到末阶段再收束，验归档区出现且不污染活跃卡计数。 */
    var arprobe = `(function(){
      var S = ST.view.shell.state(), M = ST.svc.matter;
      var st = M.matters['budget-cycle'].stages;
      S.matterState['budget-cycle'].stage = st[st.length - 1];
      M.advance(S, 'budget-cycle', 'poor');       // 收束 → 写归档
      document.querySelectorAll('.sh-tab')[0].click();   // 切走再切回，强制 re-render
      document.querySelectorAll('.sh-tab')[2].click();   // 事项
      var page = document.querySelector('.sh-page');
      var txt = page ? page.innerText : '';
      var arEl = document.querySelector('.sh-ar');
      var arTxt = arEl ? arEl.innerText : '';
      return { rows: document.querySelectorAll('.sh-ar').length,
               titles: document.querySelectorAll('.sh-ar-title').length,
               tiers: document.querySelectorAll('.sh-ar-tier').length,
               activeCards: document.querySelectorAll('.sh-mt').length,
               hasArchiveHead: /历史事项归档/.test(txt),
               hasMonth: /年/.test(arTxt) && /月/.test(arTxt),
               hasStageWord: /止于/.test(arTxt),
               crashed: /渲染出错|undefined|NaN/.test(txt) };
    })()`;
    var ar = await c.send('Runtime.evaluate', { expression: arprobe, returnByValue: true });
    var am = ar.result && ar.result.value || {};
    chk(am.rows === 1, '归档条目数=' + am.rows);
    chk(am.titles === 1, '归档标题渲染=' + am.titles);
    chk(am.tiers === 1, '归档档位标签渲染=' + am.tiers);
    chk(am.hasArchiveHead === true, '归档区标题可见');
    chk(am.hasMonth === true, '归档含收束年月');
    chk(am.hasStageWord === true, '归档标注止于哪一阶段');
    chk(am.activeCards === 1, '活跃卡只剩 1（收束的那条已移出看板，未被归档污染）=' + am.activeCards);
    chk(am.crashed === false, '归档渲染无错误');
    console.log('归档读数：', JSON.stringify(am));

    /* 履历页渲染（M2-6）：注入任职区间/考核/处分/任免文书，验四区渲染与分区口径。 */
    var cvprobe = `(function(){
      var S = ST.view.shell.state(), R = ST.svc.record;
      /* 造历史任职点：与现职不同岗，走出多段 */
      S.postHis = [
        { y: 1, m: 1, lv: 0, band: 'county', kind: 'staff', title: '科员', dept: '县委组织部' },
        { y: 1, m: 3, lv: 0, band: 'county', kind: 'staff', title: '副主任科员', dept: '县政府办公室' }
      ];
      /* 年度考核定级（真实写入 record.annual） */
      R.annual(S, { year: 1, kind: 'appraisal', score: 95, tier: 'excellent' });
      R.annual(S, { year: 2, kind: 'appraisal', score: 72, tier: 'good' });
      /* 人事节点 */
      R.annual(S, { year: 2, kind: 'personnel', called: true, ok: true, tier: 'good' });
      /* 奖惩记录 + 配套文书（处分文书应被文书流排除） */
      S.punish = [{ key: 'major', name: '记大过', i: 3, y: 2, m: 5, periodYears: 3,
        endY: 5, released: false, demoted: true, fromReview: true, note: '审查期间记大过' }];
      S.docs = [
        { y: 2, m: 5, kind: '处分', title: '记大过', summary: '审查期间记大过' },
        { y: 1, m: 3, kind: '任免', title: '关于李四同志任职的通知', no: '组发〔1〕3号',
          org: '县委组织部', body: '任命李四为副主任科员' }
      ];
      document.querySelectorAll('.sh-tab')[0].click();
      document.querySelectorAll('.sh-tab')[3].click();   // 履历（archive）
      var page = document.querySelector('.sh-page');
      var txt = page ? page.innerText : '';
      return { key: page ? page.getAttribute('data-page') : null,
               cols: document.querySelectorAll('.sh-gov-grid .sh-col').length,
               posts: document.querySelectorAll('.sh-cv-post').length,
               curPosts: document.querySelectorAll('.sh-cv-post.cur').length,
               rates: document.querySelectorAll('.sh-cv-rate').length,
               bands: document.querySelectorAll('.sh-cv-band').length,
               docs: document.querySelectorAll('.sh-cv-doc').length,
               puns: document.querySelectorAll('.sh-cv-pun').length,
               punOn: document.querySelectorAll('.sh-cv-pun.on').length,
               pers: document.querySelectorAll('.sh-cv-per').length,
               hasExcellent: /优秀/.test(txt),
               hasWarn: /处分期内/.test(txt),
               hasTitle: /李四/.test(txt),
               crashed: /渲染出错|undefined|NaN/.test(txt) };
    })()`;
    var cv = await c.send('Runtime.evaluate', { expression: cvprobe, returnByValue: true });
    var cm = cv.result && cv.result.value || {};
    chk(cm.key === 'archive', '履历页 data-page=' + cm.key);
    chk(cm.cols === 3, '履历页三栏数=' + cm.cols);
    chk(cm.posts >= 2, '任职区间段数=' + cm.posts);
    chk(cm.curPosts === 1, '现职段标记唯一=' + cm.curPosts);
    chk(cm.rates === 2, '考核评级年数=' + cm.rates);
    chk(cm.hasExcellent === true, '考核档位中文名可见：优秀');
    chk(cm.docs === 1, '文书流件数=' + cm.docs + '（处分文书已排除）');
    chk(cm.hasTitle === true, '任免文书标题可见');
    chk(cm.puns === 1, '奖惩记录条数=' + cm.puns);
    chk(cm.punOn === 1, '处分期内标记生效');
    chk(cm.hasWarn === true, '处分期内提示可见');
    chk(cm.pers === 1, '人事节点条数=' + cm.pers);
    chk(cm.crashed === false, '履历页无渲染错误');
    console.log('履历页读数：', JSON.stringify(cm));

    /* 资产页渲染（M2-7）：注入房产/车辆/贷款/持仓/流水/违规所得，验五区渲染。 */
    var asprobe = `(function(){
      var S = ST.view.shell.state(), A = ST.svc.asset;
      var hDef = (ST.cfg.asset.house || [])[0], cDef = (ST.cfg.asset.car || [])[0];
      S.asset = S.asset || {};
      S.asset.house = hDef.key;
      S.asset.car = cDef.key;
      S.money = 120000;
      S.asset.illegal = 50000;
      S.asset.loans = [{ name: '商品房贷款', principal: 300000, owed: 240000,
        rate: 0.042, pay: 3200, months: 120, overdue: 0 }];
      S.asset.stocks = { JW: { qty: 100, cost: 8000, dirty: 0 } };
      S.assetLog = [
        { y: 2, m: 5, kind: 'loan', amount: 300000, note: '商品房：首付 30 万' },
        { y: 3, m: 2, kind: 'illegal', amount: 50000, note: '' }
      ];
      document.querySelectorAll('.sh-tab')[0].click();
      document.querySelectorAll('.sh-tab')[4].click();   // 资产（asset）
      var page = document.querySelector('.sh-page');
      var txt = page ? page.innerText : '';
      return { key: page ? page.getAttribute('data-page') : null,
               cols: document.querySelectorAll('.sh-gov-grid .sh-col').length,
               props: document.querySelectorAll('.sh-as-prop').length,
               subs: document.querySelectorAll('.sh-as-sub').length,
               stocks: document.querySelectorAll('.sh-as-stock').length,
               logs: document.querySelectorAll('.sh-as-log').length,
               cards: document.querySelectorAll('.sh-page .sh-card').length,
               hasNet: /资产净值/.test(txt),
               hasHouse: /老城区小两居/.test(txt),
               hasIncome: /月收入/.test(txt),
               hasNetMonth: /常规月结余/.test(txt),
               hasLoan: /贷款/.test(txt),
               hasDirty: /来路不明/.test(txt),
               hasLog: /购置贷款/.test(txt),
               crashed: /渲染出错|undefined|NaN/.test(txt) };
    })()`;
    var as = await c.send('Runtime.evaluate', { expression: asprobe, returnByValue: true });
    var am2 = as.result && as.result.value || {};
    chk(am2.key === 'asset', '资产页 data-page=' + am2.key);
    chk(am2.cols === 3, '资产页三栏数=' + am2.cols);
    chk(am2.cards >= 5, '资产页卡片数=' + am2.cards);
    chk(am2.hasNet === true, '资产净值区可见');
    chk(am2.hasHouse === true, '房产名可见（取自配置）');
    chk(am2.hasIncome === true, '月收入行可见');
    chk(am2.hasNetMonth === true, '月度结余区可见');
    chk(am2.subs >= 3, '收支分项行数=' + am2.subs);
    chk(am2.hasLoan === true, '贷款行可见');
    chk(am2.stocks === 1, '股票持仓行数=' + am2.stocks);
    chk(am2.hasDirty === true, '违规现金警示可见（如实呈现）');
    chk(am2.logs === 2, '资产往来流水行数=' + am2.logs);
    chk(am2.hasLog === true, '流水中文标签可见');
    chk(am2.crashed === false, '资产页无渲染错误');
    console.log('资产页读数：', JSON.stringify(am2));

    /* 五页签循环完整性（M2 收官）：逐页打开，验无占位页、无渲染错误、内容非空。
     * 占位页是"该页尚未落地"的信号——五页都落地后不应再出现。 */
    var loopprobe = `(function(){
      var names = ['施政','同僚','事项','履历','资产'];
      var out = [];
      for (var i = 0; i < 5; i++) {
        document.querySelectorAll('.sh-tab')[i].click();   // 每次重新查询：render 重建 DOM
        var page = document.querySelector('.sh-page');
        var txt = page ? page.innerText : '';
        out.push({
          key: page ? page.getAttribute('data-page') : null,
          cards: document.querySelectorAll('.sh-page .sh-card').length,
          hasPlaceholder: !!document.querySelector('.sh-placeholder'),
          len: txt.replace(/\\s/g, '').length,
          crashed: /渲染出错|undefined|NaN/.test(txt)
        });
      }
      return { names: names, pages: out };
    })()`;
    var lp = await c.send('Runtime.evaluate', { expression: loopprobe, returnByValue: true });
    var lm = lp.result && lp.result.value || {};
    var expKeys = ['govern', 'people', 'matter', 'archive', 'asset'];
    (lm.pages || []).forEach(function (p, i) {
      chk(p.key === expKeys[i], '页签[' + i + '] ' + lm.names[i] + ' → data-page=' + p.key);
      chk(p.hasPlaceholder === false, '页签[' + i + '] ' + lm.names[i] + ' 无占位页（已落地）');
      chk(p.cards >= 1, '页签[' + i + '] ' + lm.names[i] + ' 卡片数=' + p.cards);
      chk(p.len > 20, '页签[' + i + '] ' + lm.names[i] + ' 内容非空（' + p.len + ' 字符）');
      chk(p.crashed === false, '页签[' + i + '] ' + lm.names[i] + ' 无渲染错误');
    });
    chk((lm.pages || []).length === 5, '五页签全部可打开');
    console.log('五页签循环读数：', JSON.stringify(lm.pages));

    console.log('DOM 读数：', JSON.stringify(m));
    console.log('交互读数：', JSON.stringify(ia));
    c.close(); finish(bad);
  })().catch(function (e) { console.log('运行异常：' + e.message); finish(['运行异常 ' + e.message]); });
});
