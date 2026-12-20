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
  var ctx = { console: console, setTimeout: function () { return 0; }, clearTimeout: function () {},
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
  var s = E.newRun(20260712);
  if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
  if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);

  console.log('开局：', s.name, s.post.title, 'lv' + s.lv, 'age' + s.age);
  for (var i = 0; i < 120; i++) {
    var cards = (s.monthEvents && s.monthEvents.items) || [];
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c];
      if (!card || card.done || !card.uid) continue;
      var ins = MC.byUid(s, card.uid);
      if (!ins || !ins.opts || !ins.opts.length) continue;
      MC.resolveInstance(s, card.uid, (i + c) % ins.opts.length);
    }
    if (i % 12 === 11) {
      var q = PR.qualification(s);
      var w = PR.windowChance(s);
      var fails = (q.items || []).filter(function (x) { return !x.ok; })
        .map(function (x) { return x.label + ':' + (typeof x.cur === 'number' ? (x.cur.toFixed ? x.cur.toFixed(1) : x.cur) : x.cur) + '/' + x.need; });
      console.log('第' + (i / 12 + 1) + '年末 lv' + s.lv + ' 年龄' + s.age + ' 窗口p=' + w.p.toFixed(3) +
        ' (tenure×' + w.factors.tenure + ' pol×' + w.factors.pol + ') 尝试' + (s._pwAttempts || 0) +
        ' 不合格项[' + fails.join(' | ') + ']');
    }
    if (s.over) { console.log('结局于第' + i + '月'); break; }
    /* 待择岗时按玩家流程接受第一个候选，再推月份 */
    if (s.pendingOffer) {
      var r = E.resolvePending(s, 0);
      if (!r) { console.log('第' + i + '月择岗失败 type=' + s.pendingOffer.type); break; }
    }
    var before = s.date.y * 100 + s.date.m;
    E.nextMonth(s);
    if (s.date.y * 100 + s.date.m === before) { console.log('第' + i + '月待择岗阻塞'); break; }
  }
}
run();
