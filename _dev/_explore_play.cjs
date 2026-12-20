/* ============================================================================
 * _dev/_explore_play.cjs —— 灵光自主探索测试第二轮：模拟玩家决策长跑（2026-12-21）
 * ----------------------------------------------------------------------------
 * 第一轮（_explore_longrun）只推月份不决策，职级原地踏步属预期。
 * 本轮模拟真实玩家：每月把卡面逐张 resolveInstance（选项按月轮换制造策略差异），
 * 再推月份，观察晋升轨迹、异常值、结局与红线词。只读不改核心代码。
 * 用法：node _dev/_explore_play.cjs
 * ========================================================================== */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var ROOT = path.resolve(__dirname, '..');

function mkEl(t) {
  return {
    tagName: String(t || 'div').toUpperCase(), style: {}, dataset: {},
    children: [], className: '', textContent: '', innerHTML: '', value: '',
    appendChild: function (c) { this.children.push(c); return c; },
    insertBefore: function (c) { this.children.push(c); return c; },
    removeChild: function (c) { return c; },
    setAttribute: function (k, v) { this[k] = v; },
    getAttribute: function (k) { return this[k]; },
    addEventListener: function () {}, removeEventListener: function () {},
    querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    focus: function () {}, blur: function () {}, click: function () {}, scrollIntoView: function () {},
    classList: { add: function () {}, remove: function () {}, contains: function () { return false; }, toggle: function () {} }
  };
}
function mkLS() {
  var m = Object.create(null);
  return {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
    setItem: function (k, v) { m[k] = String(v); },
    removeItem: function (k) { delete m[k]; },
    key: function (i) { var ks = Object.keys(m); return i < ks.length ? ks[i] : null; },
    get length() { return Object.keys(m).length; },
    clear: function () { Object.keys(m).forEach(function (k) { delete m[k]; }); }
  };
}
function mkDoc() {
  return {
    readyState: 'loading',
    addEventListener: function () {}, removeEventListener: function () {},
    createElement: mkEl, createTextNode: function (t) { return { textContent: t }; },
    createEvent: function () { return { initEvent: function () {} }; },
    getElementById: function () { return mkEl('div'); },
    querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    body: mkEl('body'), documentElement: mkEl('html')
  };
}
function loadGame() {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var srcs = [], re = /<script[^>]*\ssrc\s*=\s*"([^"]+)"/g, m;
  while ((m = re.exec(html))) srcs.push(m[1]);
  var ctx = {
    console: (function(){var e=[];var c=Object.create(console);c.error=function(){e.push('console.error: '+Array.prototype.join.call(arguments,' '));};c.warn=function(){e.push('console.warn: '+Array.prototype.join.call(arguments,' '));};c.__errs=e;return c;})(), onerror:function(m){}, addEventListener:function(){}, setTimeout: function () { return 0; }, clearTimeout: function () {},
    setInterval: function () { return 0; }, clearInterval: function () {},
    document: mkDoc(), localStorage: mkLS(), navigator: { userAgent: 'probe' }
  };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (var i = 0; i < srcs.length; i++) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, srcs[i]), 'utf8'), ctx, { filename: srcs[i] });
  }
  var chunks = (ctx.ST && ctx.ST.lazyCorpus) || [];
  for (var j = 0; j < chunks.length; j++) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, chunks[j]), 'utf8'), ctx, { filename: chunks[j] });
  }
  if (ctx.ST) ctx.ST._lazyCorpusDone = true;
  return ctx;
}

function scanAnomaly(s, label, out) {
  function chk(v, name) { if (typeof v === 'number' && !isFinite(v)) out.push(label + ' ' + name + '=' + v); }
  chk(s.lv, 'lv');
  var attrs = s.attrs || {};
  Object.keys(attrs).forEach(function (k) { chk(attrs[k], 'attrs.' + k); });
  var led = (s.core2 && s.core2.ledger) || [];
  if (Array.isArray(led)) led.slice(-30).forEach(function (e, i) {
    if (e && typeof e === 'object') { chk(e.amount, 'ledger[' + i + '].amount'); chk(e.stake, 'ledger[' + i + '].stake'); }
  });
}

function run() {
  var ctx = loadGame();
  var APP = ctx.ST;
  var MC = APP.svc && APP.svc.matterCore ? APP.svc.matterCore : (ctx.ST && ST.svc && ST.svc.matterCore);
  if (!MC) { /* 从命名空间找 matter-core 暴露面 */
    MC = APP.content && APP.content.mc || null;
  }
  if (!MC) { console.log('未找到 matter-core 服务面，可用键：' + Object.keys(APP.svc).join(',')); return; }
  var findings = [], obs = [];
  var SEEDS = [20260712, 424242, 99887766, 13579, 20261221];
  var MONTHS = 120;

  SEEDS.forEach(function (seed) {
    var s = APP.rt.engine.newRun(seed, { education: 'bachelor' });
    if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
    if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
    var lvTrace = [s.lv], redline = 0, resolved = 0, failed = 0, ended = null;
    for (var i = 0; i < MONTHS; i++) {
      try {
        var G = APP.svc.gen, guard2 = 0;
        while (!s.over && guard2++ < 16) {
          var list = G.instances(s).filter(function (e) { return !e.done; });
          if (!list.length) break;
          var ev = list[0], pick = -1;
          if (ev.briefing) pick = 0;
          else if (ev.personalAvailable) {
            pick = ev.opts.findIndex(function (o) { return o.personal && o.core2Option && o.core2Option.strategy === 'robust'; });
            if (pick < 0) pick = ev.opts.findIndex(function (o) { return o.personal && o.core2Authorization === 'adopted'; });
          }
          if (pick < 0) pick = ev.opts.findIndex(function (o) { return o.core2Disposition === 'delegate-deputy'; });
          if (pick < 0) pick = ev.opts.findIndex(function (o) { return o.available !== false; });
          if (pick < 0) break;
          var r = G.resolve(s, ev.uid, pick);
          if (!r) { failed++; break; }
          resolved++;
          if (/党|中共/.test(JSON.stringify(r).slice(0, 400))) redline++;
        }
        scanAnomaly(s, 'seed' + seed + ' M' + i, findings);
        if (s.over) { ended = Math.floor(i / 12) + '年' + (i % 12 + 1) + '月'; break; }
        /* 待择岗时接受第一个候选（与玩家流程一致） */
        if (s.pendingOffer) {
          var _l=s.pendingOffer.list||[]; var _pi=_l.reduce(function(b,c2,ix){return APP.svc.offers.pvOf(c2).pv>APP.svc.offers.pvOf(_l[b]).pv?ix:b;},0);
          if (!APP.svc.offers.apply(s, _pi)) { findings.push('seed' + seed + ' 第' + i + '月择岗失败 type=' + s.pendingOffer.type); break; }
        }
        var before = s.date.y * 100 + s.date.m;
        APP.rt.engine.nextMonth(s);
        if (s.date.y * 100 + s.date.m === before) break;
        if (s.lv !== lvTrace[lvTrace.length - 1]) lvTrace.push(s.lv);
      } catch (e) { findings.push('seed' + seed + ' 第' + i + '月异常：' + e.message); break; }
    }
    obs.push('seed' + seed + '：lv' + lvTrace.join('→') + '，办卡' + resolved + '（失败' + failed + '）红线' + redline +
      (ended ? '，' + ended + '结局' : '，未结局'));
  });

  console.log('=== 模拟玩家观察 ===');
  obs.forEach(function (o) { console.log('  ' + o); });
  console.log('=== 异常发现 ===');
  if (!findings.length) console.log('  无');
  findings.slice(0, 40).forEach(function (f) { console.log('  ' + f); });
  console.log('共 ' + findings.length + ' 条异常');
}

run();
