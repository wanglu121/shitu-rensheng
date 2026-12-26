/* ============================================================================
 * _dev/_probe_fullgame.js —— M3 移动端：390x844 竖屏布局与整局玩通（CDP/Edge）
 * ----------------------------------------------------------------------------
 * 真源 REDESIGN 6.4 + M3 判据：断点布局 + 底部导航 + 触控规范；
 * 用户口径：不打包，以 CDP 390x844 视口仿真 + 整局探针替代安卓真机，真机项挂账。
 *
 * 与既有 DOM 探针的根本差别：**不调引擎接口作弊**。
 * 全部动作只通过真实 DOM 点击驱动——
 *   ① 点事件卡（.evc）打开详情层 → ② 点选项（.opt-btn）完成办理 → ③ 点 .sh-next 进月。
 * 审查/突发弹窗同样靠点 .opt-btn 处置（复用同一弹窗工厂）。
 * 引擎只被用于「读状态做断言」，不参与推动游戏。
 *
 * 验证目标：
 *   A. 多月连续推进：月份递增、每步无渲染错误、无 undefined/NaN；
 *   B. 办理真的落地：已办计数递增、档位记录写入 cvLog、履历页能看到；
 *   C. 新壳状态与引擎一致：五页签在推进后仍正常，投影读数与 state 对得上；
 *   D. 存档落盘：进月后 save 已写，读回的状态与内存一致。
 * ========================================================================== */
'use strict';
var http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');

var ROOT = path.join(__dirname, '..');
var PORT = 8000 + Math.floor(Math.random() * 900);   /* 随机端口，避残留进程占用 */
var CDP_PORT = 9500 + Math.floor(Math.random() * 400);
var EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

var MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };

var server = http.createServer(function (req, res) {
  var p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  var f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404); res.end('nf'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

var bad = [];
function chk(c, msg) { if (!c) { bad.push(msg); console.log('  FAIL ' + msg); } else console.log('  OK   ' + msg); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

/* ---- 极简 CDP 客户端 ---- */
function connect(port) {
  return new Promise(function (resolve, reject) {
    var tries = 0;
    (function attempt() {
      http.get({ host: '127.0.0.1', port: port, path: '/json/list' }, function (res) {
        var body = '';
        res.on('data', function (d) { body += d; });
        res.on('end', function () {
          try {
            var list = JSON.parse(body), page = list.filter(function (t) { return t.type === 'page'; })[0];
            if (!page) { if (++tries < 40) return setTimeout(attempt, 250); return reject(new Error('no page target')); }
            resolve(page.webSocketDebuggerUrl);
          } catch (e) { reject(e); }
        });
      }).on('error', function () {
        if (++tries < 40) return setTimeout(attempt, 250);
        reject(new Error('cdp connect fail'));
      });
    })();
  });
}

function makeClient(wsUrl) {
  var WebSocket = require('ws');
  var ws = new WebSocket(wsUrl, { perMessageDeflate: false, maxPayload: 200 * 1024 * 1024 });
  var id = 0, waiting = {}, handlers = [];
  ws.on('message', function (raw) {
    var m = JSON.parse(raw.toString());
    if (m.id && waiting[m.id]) { waiting[m.id](m); delete waiting[m.id]; }
    else if (m.method) handlers.forEach(function (h) { h(m); });
  });
  var ready = new Promise(function (res, rej) { ws.on('open', res); ws.on('error', rej); });
  function send(method, params) {
    return new Promise(function (res) {
      var mid = ++id;
      waiting[mid] = res;
      ws.send(JSON.stringify({ id: mid, method: method, params: params || {} }));
    });
  }
  return {
    ready: ready, send: send, close: function () { try { ws.close(); } catch (e) { } },
    onEvent: function (fn) { handlers.push(fn); }
  };
}

/* ======================================================================= */

server.listen(PORT, function () {
  var proc = cp.spawn(EDGE, [
    '--headless=new', '--disable-gpu', '--remote-debugging-port=' + CDP_PORT,
    '--user-data-dir=' + path.join(ROOT, '_dev', '_cprof', 'fullgame-' + PORT),
    '--no-first-run', '--no-default-browser-check',
    'about:blank'
  ], { stdio: 'ignore', detached: false });

  (async function () {
    var c, loaded = null;
    try {
      var wsUrl = await connect(CDP_PORT);
      c = makeClient(wsUrl);
      await c.ready;
      await c.send('Page.enable');
      await c.send('Runtime.enable');
      c.onEvent(function (m) { if (m.method === 'Page.loadEventFired' && loaded) loaded(); });

      /* 导航并等待加载完成：每次导航都新建 load promise，
       * 否则第二次导航后 pLoad 早已 resolve，会白等 sleep 兜底的 12 秒。
       * 注：URL 参数（?new=1&seed=）只在 _dev/_loadbrowser.js 里生效，浏览器里不解析——
       * 所以多种子必须靠"清档 + 指定种子 newRun + 重新 mount"来真正换局。 */
      async function nav(seed) {
        var p = new Promise(function (r) { loaded = r; });
        await c.send('Page.navigate', {
          url: 'http://127.0.0.1:' + PORT + '/index.html?entryok=1&ui=v2'
        });
        await Promise.race([p, sleep(12000)]);
        await sleep(1200);
        await c.send('Emulation.setDeviceMetricsOverride',
          { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
        await sleep(350);
        /* 真换局：清档 → 按种子新建 → 写盘 → 重新 mount 新壳（壳在 mount 时读存档） */
        var r0 = await ev(`(function(){
          try {
            ST.rt.save.clear();
            var s = ST.rt.engine.newRun(${seed});
            ST.rt.save.write(s);
            var el = document.getElementById('app');
            while (el.firstChild) el.removeChild(el.firstChild);
            ST.view.shell.mount(el);
            return { ok: true, seed: s.seed, y: s.date.y, m: s.date.m };
          } catch (e) { return { ok: false, err: String(e && e.message || e) }; }
        })()`);
        if (!r0.ok) console.log('换局失败：', JSON.stringify(r0));
        await sleep(500);
        return r0;
      }

      await nav(20261219);

      /* ---- M. 移动端布局规范（真源 REDESIGN 6.4）---- */
      var MOBILE = `(function(){
        function rect(sel){ var e=document.querySelector(sel); if(!e) return null;
          var r=e.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),
            w:Math.round(r.width),h:Math.round(r.height),bottom:Math.round(r.bottom)}; }
        var tabs = document.querySelectorAll('.sh-tab');
        var th = [];
        for (var i=0;i<tabs.length;i++) th.push(Math.round(tabs[i].getBoundingClientRect().height));
        var nav = document.querySelector('.sh-tabs');
        var nr = nav ? nav.getBoundingClientRect() : null;
        var fold = document.querySelector('.sh-fold');
        var fb = fold ? fold.querySelector('.sh-card-body') : null;
        return {
          vw: window.innerWidth, vh: window.innerHeight,
          navPos: nav ? getComputedStyle(nav).position : null,
          navBottom: nr ? Math.round(nr.bottom) : null,
          tabCount: tabs.length, tabHeights: th,
          dots: document.querySelectorAll('.sh-page .sh-dot').length,
          slots: rect('.sh-page .sh-slots'),
          foldClosed: fb ? (getComputedStyle(fb).display === 'none') : null,
          toggle: rect('.sh-cv-toggle'),
          next: rect('.sh-next'),
          set: rect('.sh-set'),
          bodyShellOn: document.body.classList.contains('sh-shell-on'),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
          crashed: /渲染出错|undefined|NaN/.test(document.body.innerText)
        };
      })()`;
      var mo = await ev(MOBILE);
      console.log('移动布局读数：', JSON.stringify(mo));
      chk(mo.vw === 390, '视口宽度=390：' + mo.vw);
      chk(mo.navPos === 'fixed', '导航固定定位（底部）：' + mo.navPos);
      chk(mo.navBottom === mo.vh, '导航贴底：bottom=' + mo.navBottom + ' / vh=' + mo.vh);
      chk(mo.tabCount === 5, '底部五页签：' + mo.tabCount);
      chk(mo.tabHeights.every(function(h){ return h >= 44; }),
          '所有页签触控高度≥44px：' + mo.tabHeights.join(','));
      chk(mo.set && mo.set.h >= 44, '设置入口触控≥44px：' + (mo.set && mo.set.h));
      chk(mo.next && mo.next.h >= 44, '进月按钮触控≥44px：' + (mo.next && mo.next.h));
      chk(mo.dots === 4, '顶部名额指示点数=4：' + mo.dots);
      chk(mo.slots && mo.next && mo.slots.y < mo.next.y, '名额指示位于待办流顶部');
      chk(mo.foldClosed === true, '档案速览移动端默认收起');
      chk(mo.toggle && mo.toggle.h >= 44, '档案折叠条触控≥44px：' + (mo.toggle && mo.toggle.h));
      chk(mo.bodyShellOn === true, '新壳 body 标记生效（详情层样式限定）');
      chk(mo.overflowX <= 2, '无横向溢出：' + mo.overflowX);
      chk(mo.crashed === false, '移动布局无渲染错误');

      /* 档案速览点击展开/收起 */
      var foldAct = await ev(`(function(){
        var t = document.querySelector('.sh-cv-toggle');
        var fb = document.querySelector('.sh-fold .sh-card-body');
        if (!t || !fb) return { ok: false };
        t.click();
        var opened = getComputedStyle(fb).display !== 'none';
        t.click();
        var closed = getComputedStyle(fb).display === 'none';
        return { ok: true, opened: opened, closed: closed };
      })()`);
      chk(foldAct.ok && foldAct.opened && foldAct.closed,
          '档案速览可展开/收起：' + JSON.stringify(foldAct));

      /* 详情层：底部上滑全屏 + 整宽大按钮（仅新壳） */
      var sheetAct = await ev(`(function(){
        var card = document.querySelector('.sh-page .evc:not(.evc-done):not(.evc-locked)');
        if (!card) return { ok: false, why: 'no card' };
        card.click();
        var sh = document.querySelector('.cfg-sheet[data-level]');
        var opt = document.querySelector('.cfg-panel .opt-btn');
        var x = document.querySelector('.cfg-panel .st-x');
        if (!sh || !opt || !x) return { ok: false, why: 'no sheet' };
        var sr = sh.getBoundingClientRect(), or = opt.getBoundingClientRect(), xr = x.getBoundingClientRect();
        return { ok: true,
          sheetH: Math.round(sr.height), vh: window.innerHeight, sheetW: Math.round(sr.width),
          optW: Math.round(or.width), optH: Math.round(or.height), vw: window.innerWidth,
          xH: Math.round(xr.height) };
      })()`);
      console.log('详情层读数：', JSON.stringify(sheetAct));
      chk(sheetAct.ok === true, '详情层可打开');
      chk(sheetAct.sheetH >= sheetAct.vh - 2, '详情层全屏高度：' + sheetAct.sheetH + '/' + sheetAct.vh);
      chk(sheetAct.sheetW === sheetAct.vw, '详情层整宽：' + sheetAct.sheetW + '/' + sheetAct.vw);
      chk(sheetAct.optW >= sheetAct.vw - 80 && sheetAct.optH >= 44,
          '选项整宽大按钮：' + sheetAct.optW + 'x' + sheetAct.optH);
      chk(sheetAct.xH >= 44, '关闭按钮触控≥44px：' + sheetAct.xH);

      async function ev(expr) {
        /* awaitPromise：驱动脚本是 async（要 await CSS 淡出结束），必须等它 resolve。
         * CDP 原始响应结构：{ id, result: { result: { value } } }——值在第二层 result 里。 */
        var r = await c.send('Runtime.evaluate',
          { expression: expr, returnByValue: true, awaitPromise: true });
        var inner = (r && r.result && r.result.result) ? r.result.result : null;
        if (inner && inner.exceptionDetails) {
          var ed = inner.exceptionDetails;
          return { __err: (ed.exception && (ed.exception.description || ed.exception.value)) || ed.text || 'eval error' };
        }
        if (!inner || inner.value === undefined) {
          return { __err: 'no value: ' + JSON.stringify(r).slice(0, 300) };
        }
        return inner.value;
      }

      /* ---- 驱动脚本：纯 DOM 点击，逐月推进 ----
       * 异步原因：closeSheet 的淡出靠 CSS transitionend 移除节点，
       * 同步死循环会阻塞过渡，导致遮罩永远不消失。必须 await 让出主线程。 */
      var DRIVE = `(async function(){
        var MONTHS = ${'__MONTHS__'};
        var STRATEGY = '${'__STRAT__'}';
        var log = [];
        var sawReview = false, sawIncident = false, sawOffer = false;
        function q(sel) { return document.querySelector(sel); }
        function qa(sel) { return document.querySelectorAll(sel); }
        function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
        /* 弹窗是否"可操作"：.cfg-panel 在且不在淡出中。
         * closeSheet 走 CSS 淡出，transitionend 才移除节点，淡出期间遮罩仍拦截点击
         * （§6.4 防双击穿透，是设计不是 bug）。 */
        function sheetOpen() {
          var p = q('.cfg-panel');
          return !!(p && !p.classList.contains('ev-closing'));
        }
        function closing() { return !!q('.cfg-panel.ev-closing'); }
        /* 等淡出彻底结束（遮罩移除），最多约 1.2 秒 */
        async function waitClose() {
          for (var i = 0; i < 40; i++) {
            if (!closing()) return true;
            await wait(30);
          }
          return false;
        }
        async function closeSheet() {
          var x = q('.cfg-panel .st-x');
          if (x) x.click();
          await waitClose();
        }
        /* 处置当前弹窗（审查/突发）：点第一个选项。
         * 顺带识别弹窗类型——整局验证要看是否真经过这些分支。 */
        async function handleSheet() {
          if (!sheetOpen()) return false;
          /* 审查弹窗有 .inc-hd「组织审查」；突发事件标题含「突发」或正文含突发特征。
           * 事件详情弹窗则带 .ev-detail-body（那是普通办事，不算分支）。 */
          var incHd = q('.cfg-panel .inc-hd');
          var title = (q('.cfg-panel .st-title') || {}).innerText || '';
          var bodyTxt = (q('.cfg-panel .ev-detail-body') || {}).innerText || '';
          if (incHd && /审查/.test(incHd.innerText || '')) sawReview = true;
          else if (/突发/.test(title) || /突发/.test(bodyTxt.slice(0, 40))) sawIncident = true;
          var btns = qa('.cfg-panel:not(.ev-closing) .opt-btn');
          if (!btns.length) { await closeSheet(); return false; }
          btns[0].click();
          await waitClose();
          return true;
        }
        /* 择岗：进月被 pendingOffer 拦下时会出现「待择岗」入口 */
        function noteOffer() {
          if (ST.view.shell.state().pendingOffer) sawOffer = true;
        }
        /* 突发事件：主屏横幅「立即处理 ›」→ 突发弹窗 → 点选项处置。
         * 突发是硬阻断（未处置则当月其余事务置灰、无法进月），
         * 处置后即时结算、不占日常名额。 */
        async function handleIncident() {
          var S0 = ST.view.shell.state();
          var incPending = ST.view.events && ST.view.events.incidentPending && ST.view.events.incidentPending(S0);
          if (!incPending) return false;
          var btn = q('.sh-page .inc-bar .btn.warn.sm') || q('.inc-bar .btn.warn.sm');
          if (!btn) return false;
          btn.click();
          await wait(60);
          if (!sheetOpen()) return false;
          sawIncident = true;
          var btns = qa('.cfg-panel:not(.ev-closing) .opt-btn');
          if (!btns.length) { await closeSheet(); return false; }
          btns[0].click();
          await waitClose();
          var t = q('.sh-tab');
          if (t) { t.click(); await wait(60); }
          return true;
        }
        /* 择岗：进月被 pendingOffer 拦下时，主屏出现「待择岗」条与「选择岗位 ›」按钮。
         * 该按钮走旧 UI 的 ST.view.openOffer 弹窗（.opt-btn 选岗），
         * 选完 pendingOffer 清空。择岗后新壳不自动刷新，需点页签/进月触发 re-render。 */
        async function handleOffer() {
          var S0 = ST.view.shell.state();
          if (!S0.pendingOffer) return false;
          sawOffer = true;
          var btn = q('.sh-page .offer-block .btn.warn.sm') || q('.offer-block .btn.warn.sm');
          if (!btn) return false;
          btn.click();
          await wait(60);
          if (!sheetOpen()) return false;
          var btns = qa('.cfg-panel:not(.ev-closing) .opt-btn');
          if (!btns.length) { await closeSheet(); return false; }
          btns[0].click();
          await waitClose();
          /* 择岗后新壳不自动刷新——点一次进月按钮（或任一页签）触发 re-render */
          var t = q('.sh-tab');
          if (t) { t.click(); await wait(60); }
          return true;
        }
        /* 办一件事：点第一张未办的卡 → 弹层 → 点某个选项。
         * STRATEGY='worst' 选最后一个选项（多半是最差档，累积风险→易触发审查）；
         * 默认选第一个。
         * 策略只影响"选哪一项"，仍全部由 DOM 点击驱动，不调引擎接口。 */
        async function doOne() {
          var cards = qa('.sh-page .evc:not(.evc-done):not(.evc-locked)');
          if (!cards.length) return false;
          cards[0].click();
          await wait(20);                       /* 等弹层渲染 */
          if (!sheetOpen()) { await waitClose(); return false; }
          var btns = qa('.cfg-panel:not(.ev-closing) .opt-btn');
          if (!btns.length) { await closeSheet(); return false; }
          var idx = 0;
          if (STRATEGY === 'worst') idx = btns.length - 1;
          btns[idx].click();
          await waitClose();
          return true;
        }
        for (var mth = 0; mth < MONTHS; mth++) {
          var before = ST.view.shell.state();
          var y0 = before.date.y, m0 = before.date.m;
          var guard = 0;
          /* 本月：反复办到名额办满/无卡可办。
           * 注意进月有硬规则——名额(4)办满且必办事项清空才能进月，
           * 所以必须办到「办不动」为止，不能只办一件就点进月。 */
          while (guard++ < 24) {
            if (await handleSheet()) continue;    /* 审查/突发弹窗 */
            if (await handleIncident()) continue; /* 突发横幅 → 处置 */
            if (await handleOffer()) continue;    /* 待择岗 → 选岗 */
            if (await doOne()) continue;          /* 办一件事 */
            break;
          }
          await closeSheet();
          noteOffer();
          var next = q('.sh-next');
          var clicked = false;
          if (next) { next.click(); clicked = true; await wait(80); }
          var after = ST.view.shell.state();
          var txt = document.body.innerText;
          var adv = (after.date.y * 12 + after.date.m) > (y0 * 12 + m0);
          var row = {
            y0: y0, m0: m0,
            y1: after.date.y, m1: after.date.m,
            advanced: adv,
            done: ((after.monthEvents && after.monthEvents.done) || []).length,
            cvLog: (after.cvLog || []).length,
            hasNext: !!q('.sh-next'),
            crashed: /渲染出错|undefined|NaN/.test(txt)
          };
          log.push(row);
          if (!clicked || !adv) {
            /* 没推进：可能是名额没办满（规则拦截），也可能是局已结束。
             * 记下原因，交由断言区分——不静默重试掩盖问题。 */
            row.stuck = true;
            row.slotsLeft = (ST.view.events && ST.view.events.slotsLeft) ? ST.view.events.slotsLeft(after) : -1;
            row.reqLeft = (ST.view.events && ST.view.events.requiredLeft) ? ST.view.events.requiredLeft(after) : -1;
            /* 阻断态快照：到底是哪个规则在拦 */
            row.block = {
              offer: !!after.pendingOffer,
              review: !!after.pendingReview,
              incident: !!(ST.view.events && ST.view.events.incidentPending && ST.view.events.incidentPending(after)),
              over: !!after.over,
              pendingCards: qa('.sh-page .evc:not(.evc-done)').length,
              hasOfferBtn: !!q('.offer-block .btn.warn.sm'),
              hasIncBar: !!q('.inc-bar')
            };
            break;
          }
        }
        var S = ST.view.shell.state();
        return { log: log, finalY: S.date.y, finalM: S.date.m,
                 over: !!S.over,
                 totalDone: ((S.monthEvents && S.monthEvents.done) || []).length,
                 totalCv: (S.cvLog || []).length,
                 /* 玩法分支覆盖统计：整局验证不只看"能推进"，
                  * 还要看是否真的经过审查/突发/择岗这些分支。 */
                 sawReview: sawReview, sawIncident: sawIncident, sawOffer: sawOffer,
                 punishN: (S.punish || []).length,
                 docN: (S.docs || []).length,
                 block: (log.length ? log[log.length - 1].block : null),
                 attrs: S.attrs ? { rep: S.attrs.rep, net: S.attrs.net, sub: S.attrs.sub,
                                    risk: S.attrs.risk, pol: S.attrs.pol } : null };
      })()`;

      /* ---- B. 连续多个月 ---- */
      /* 重开一局跑长档，避免冒烟残留状态干扰 */
      await nav(20261219);

      var long = await ev(DRIVE.replace('__MONTHS__', '8').replace('__STRAT__', 'first'));
      console.log('长跑（8 个月）读数：', JSON.stringify(long && long.log));
      console.log('长跑分支覆盖：', JSON.stringify({
        review: long && long.sawReview, incident: long && long.sawIncident,
        offer: long && long.sawOffer, punish: long && long.punishN,
        docs: long && long.docN, attrs: long && long.attrs
      }));
      if (long.__err) {
        chk(false, '长跑脚本异常：' + long.__err);
      } else {
        var L = long.log || [];
        chk(L.length >= 7, '连续推进月数=' + L.length + '（目标 ≥7）');
        /* 每一步都必须真的进月；若某步没进，必须是规则正常拦截（有名额/必办未清），
         * 而不是异常卡死——两者不可混同。 */
        var advancedAll = L.filter(function (x) { return x.advanced === true; });
        chk(advancedAll.length >= 7, '真正进月的月数=' + advancedAll.length + '（≥7）');
        var stuckBad = L.filter(function (x) {
          return x.stuck && !(x.slotsLeft > 0 || x.reqLeft > 0);
        });
        chk(stuckBad.length === 0, '无异常卡死（若卡住必是名额/必办未清的规则拦截）');
        chk(L.every(function (x) { return x.crashed === false; }),
            '推进全程无渲染错误 / undefined / NaN');
        var d1 = L[0], dN = L[L.length - 1];
        chk(dN.y1 * 12 + dN.m1 > d1.y0 * 12 + d1.m0, '跨月推进成立');
        chk(long.totalCv >= 25, '办理落地：cvLog 累计 ' + long.totalCv + ' 条（每月 4 件办结）');
        chk(L.every(function (x) { return typeof x.cvLog === 'number'; }), 'cvLog 读数合法');
        console.log('最终局内状态：' + long.finalY + '年' + long.finalM + '月，' +
          '本月已办 ' + long.totalDone + '，履历 ' + long.totalCv + ' 条，' +
          '处分 ' + long.punishN + '，文书 ' + long.docN + '，结束=' + long.over);
      }

      /* ---- C. 推进后五页签仍正常（状态一致） ---- */
      var post = await ev(`(function(){
        var out = [];
        var keys = ['govern','people','matter','archive','asset'];
        for (var i = 0; i < 5; i++) {
          document.querySelectorAll('.sh-tab')[i].click();
          var page = document.querySelector('.sh-page');
          var txt = page ? page.innerText : '';
          out.push({ key: page ? page.getAttribute('data-page') : null,
                     placeholder: !!document.querySelector('.sh-placeholder'),
                     len: txt.replace(/\\s/g,'').length,
                     crashed: /渲染出错|undefined|NaN/.test(txt) });
        }
        return { pages: out, keys: keys };
      })()`);
      console.log('推进后五页签：', JSON.stringify(post.pages));
      (post.pages || []).forEach(function (p, i) {
        chk(p.key === ['govern', 'people', 'matter', 'archive', 'asset'][i],
            '推进后页签[' + i + '] 键正确：' + p.key);
        chk(p.placeholder === false, '推进后页签[' + i + '] 无占位页');
        chk(p.len > 20, '推进后页签[' + i + '] 内容非空（' + p.len + '）');
        chk(p.crashed === false, '推进后页签[' + i + '] 无渲染错误');
      });

      /* ---- D. 存档落盘：读回的状态与内存一致 ---- */
      var saveChk = await ev(`(function(){
        var S = ST.view.shell.state();
        var back = ST.rt.save.read();
        if (!back) return { ok: false, why: 'read returned null' };
        return { ok: true,
          memY: S.date.y, memM: S.date.m,
          backY: back.date ? back.date.y : null, backM: back.date ? back.date.m : null,
          memCv: (S.cvLog||[]).length, backCv: (back.cvLog||[]).length,
          memMoney: S.money, backMoney: back.money };
      })()`);
      console.log('存档核对：', JSON.stringify(saveChk));
      chk(saveChk.ok === true, '存档可读回');
      chk(saveChk.memY === saveChk.backY && saveChk.memM === saveChk.backM,
          '存档年月与内存一致：' + saveChk.backY + '年' + saveChk.backM + '月');
      chk(saveChk.memCv === saveChk.backCv, '存档履历条数与内存一致：' + saveChk.backCv);

      /* ---- 收尾 ---- */
      c.close();
      try { proc.kill(); } catch (e) { }
      server.close();
      console.log('');
      if (bad.length) {
        console.log('MOBILE PROBE FAIL ' + bad.length);
        bad.forEach(function (b) { console.log('  - ' + b); });
        process.exit(1);
      }
      console.log('MOBILE PROBE PASS');
      process.exit(0);
    } catch (e) {
      console.log('运行异常：' + (e && e.message));
      try { proc.kill(); } catch (x) { }
      server.close();
      process.exit(1);
    }
  })();
});
