/* ============================================================================
 * _dev/_explore_promo_diag.cjs —— 灵光探索第三轮：晋升链路诊断（2026-12-21）
 * ----------------------------------------------------------------------------
 * 现象：两轮长跑（不决策 / 每月决策）10 年职级均停在 lv0。
 * 本轮采样晋升资格各项（年限/政绩/窗口概率/人事窗尝试数），定位卡点。
 * 只读不改核心代码。用法：node _dev/_explore_promo_diag.cjs
 * ========================================================================== */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var ROOT = path.resolve(__dirname, '..');
function mkEl(t) {
  return { tagName: String(t || 'div').toUpperCase(), style: {}, dataset: {}, children: [], className: '', textContent: '', innerHTML: '', value: '',
    appendChild: function (c) { this.children.push(c); return c; }, insertBefore: function (c) { this.children.push(c); return c; },
    removeChild: function (c) { return c; }, setAttribute: function (k, v) { this[k] = v; }, getAttribute: function (k) { return this[k]; },
    addEventListener: function () {}, removeEventListener: function () {}, querySelector: function () { return null; },
    querySelectorAll: function () { return []; }, focus: function () {}, blur: function () {}, click: function () {}, scrollIntoView: function () {},
    classList: { add: function () {}, remove: function () {}, contains: function () { return false; }, toggle: function () {} } };
}
function mkLS() { var m = Object.create(null); return {
  getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
  setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; },
  key: function (i) { var ks = Object.keys(m); return i < ks.length ? ks[i] : null; },
  get length() { return Object.keys(m).length; },
  clear: function () { Object.keys(m).forEach(function (k) { delete m[k]; }); } }; }
function mkDoc() { return { readyState: 'loading', addEventListener: function () {}, removeEventListener: function () {},
  createElement: mkEl, createTextNode: function (t) { return { textContent: t }; },
  createEvent: function () { return { initEvent: function () {} }; },
  getElementById: function () { return mkEl('div'); }, querySelector: function () { return null; },
  querySelectorAll: function () { return []; }, body: mkEl('body'), documentElement: mkEl('html') }; }
function loadGame() {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var srcs = [], re = /<script[^>]*\ssrc\s*=\s*"([^"]+)"/g, m;
  while ((m = re.exec(html))) srcs.push(m[1]);
  var ctx = { console: (function(){var e=[];var c=Object.create(console);c.error=function(){e.push('console.error: '+Array.prototype.join.call(arguments,' '));};c.warn=function(){e.push('console.warn: '+Array.prototype.join.call(arguments,' '));};c.__errs=e;return c;})(), onerror:function(m){}, addEventListener:function(){}, setTimeout: function () { return 0; }, clearTimeout: function () {},
    setInterval: function () { return 0; }, clearInterval: function () {},
    document: mkDoc(), localStorage: mkLS(), navigator: { userAgent: 'probe' } };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (var i = 0; i < srcs.length; i++)
    vm.runInContext(fs.readFileSync(path.join(ROOT, srcs[i]), 'utf8'), ctx, { filename: srcs[i] });
  var chunks = (ctx.ST && ctx.ST.lazyCorpus) || [];
  for (var j = 0; j < chunks.length; j++)
    vm.runInContext(fs.readFileSync(path.join(ROOT, chunks[j]), 'utf8'), ctx, { filename: chunks[j] });
  if (ctx.ST) ctx.ST._lazyCorpusDone = true;
  return ctx;
}

function run() {
  var APP = loadGame().ST;
  var MC = APP.svc.matterCore, PR = APP.svc.promote, E = APP.rt.engine;
  var s = E.newRun(20260712, { education: 'bachelor' });
  if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
  if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);

  console.log('开局：', s.name, s.post.title, 'lv' + s.lv, 'age' + s.age);
  for (var i = 0; i < 120; i++) {
    var G = APP.svc.gen, guard2 = 0;
    while (!s.over && guard2++ < 16) {
      var list = G.instances(s).filter(function (e) { return !e.done; });
      if (!list.length) break;
      var ev = list[0], pk = -1;
      if (ev.briefing) pk = 0;
      else if (ev.personalAvailable) {
        pk = ev.opts.findIndex(function (o) { return o.personal && o.core2Option && o.core2Option.strategy === 'robust'; });
        if (pk < 0) pk = ev.opts.findIndex(function (o) { return o.personal && o.core2Authorization === 'adopted'; });
      }
      if (pk < 0) pk = ev.opts.findIndex(function (o) { return o.core2Disposition === 'delegate-deputy'; });
      if (pk < 0) pk = ev.opts.findIndex(function (o) { return o.available !== false; });
      if (pk < 0 || !G.resolve(s, ev.uid, pk)) break;
    }
    if (i % 12 === 11) {
      var q = PR.qualification(s);
      var w = PR.windowChance(s);
      var fails = (q.items || []).filter(function (x) { return !x.ok; })
        .map(function (x) { return x.label + ':' + (typeof x.cur === 'number' ? (x.cur.toFixed ? x.cur.toFixed(1) : x.cur) : x.cur) + '/' + x.need; });
      console.log('第' + Math.floor(i / 12 + 1) + '年末 lv' + s.lv + ' 年龄' + s.age + ' 窗口p=' + w.p.toFixed(3) +
        ' (tenure×' + w.factors.tenure + ' pol×' + w.factors.pol + ') 尝试' + (s._pwAttempts || 0) +
        ' 不合格项[' + fails.join(' | ') + ']');
    }
    if (s.over) { console.log('结局于第' + i + '月'); break; }
    /* 待择岗时按玩家流程接受第一个候选，再推月份 */
    if (s.pendingOffer) {
      var _l=s.pendingOffer.list||[]; var _pi=_l.reduce(function(b,c2,ix){return APP.svc.offers.pvOf(c2).pv>APP.svc.offers.pvOf(_l[b]).pv?ix:b;},0);
      var r = APP.svc.offers.apply(s, _pi);
      if (!r) { console.log('第' + i + '月择岗失败 type=' + s.pendingOffer.type); break; }
    }
    var before = s.date.y * 100 + s.date.m;
    E.nextMonth(s);
    if (s.date.y * 100 + s.date.m === before) { console.log('第' + i + '月待择岗阻塞'); break; }
  }
}
run();
