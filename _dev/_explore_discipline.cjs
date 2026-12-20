/* ============================================================================
 * _dev/_explore_discipline.cjs —— 灵光探索第五轮：处分/审查/降级链路逼测（2026-12-21）
 * ----------------------------------------------------------------------------
 * 上一轮缺口：审查创建 18 次从未结算（探针没处理 pendingReview）、处分 0 次、
 * 降级队列 0 次、突发计数口径错（interrupt 走 createMatter 标记而非 createInterrupt）。
 * 本轮：激进选项制造违规事实 + 每月结算审查（四种态度轮换），逼出处分→冻结→
 * 降级→闲置安置链路；同时按正确口径统计突发卡。只读不改核心代码。
 * 用法：node _dev/_explore_discipline.cjs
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
function wrap(obj, fn, counter) {
  var orig = obj[fn];
  if (typeof orig !== 'function') return false;
  obj[fn] = function () { counter[fn] = (counter[fn] || 0) + 1; return orig.apply(this, arguments); };
  return true;
}

function run() {
  var APP = loadGame().ST;
  var MC = APP.svc.matterCore, OF = APP.svc.offers, PUN = APP.svc.punish, E = APP.rt.engine;
  var C = {};
  ['add', 'makeReview', 'resolveReview', 'queueDemote', 'finalizeOver'].forEach(function (f) { wrap(PUN.add === PUN[f] ? PUN : PUN, f, C); });
  wrap(E, 'queueDemote', C); wrap(E, 'finalizeOver', C); wrap(E, 'directPromote', C);
  var demoteTypes = {};
  var _mk = OF.makePending;
  OF.makePending = function (s, type) { demoteTypes[type] = (demoteTypes[type] || 0) + 1; return _mk.apply(this, arguments); };

  var ATT = ['refuse', 'shift', 'partial', 'full'];
  var SEEDS = [101, 202, 303, 404, 505, 606, 707, 808];
  var findings = [], summaries = [];
  var MAXM = 600;

  SEEDS.forEach(function (seed, si) {
    var att = ATT[si % 4];
    var s = E.newRun(seed);
    if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
    if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
    var interruptSeen = 0, resolved = 0, reviews = 0, punishSeen = [], maxLv = s.lv, lvTrace = [s.lv];
    for (var i = 0; i < MAXM; i++) {
      try {
        /* 统计本月在场突发卡（interrupt 标记） */
        var core = s.core2;
        if (core && Array.isArray(core.matters)) {
          core.matters.forEach(function (mt) { if (mt && mt.interrupt) interruptSeen++; });
        }
        var cards = (s.monthEvents && s.monthEvents.items) || [];
        for (var c = 0; c < cards.length; c++) {
          var card = cards[c];
          if (!card || card.done || !card.uid) continue;
          var ins = MC.byUid(s, card.uid);
          if (!ins || !ins.opts || !ins.opts.length) continue;
          /* 激进策略：亲自选项取 index 1（aggressive），简报照走 */
          var pick = ins.briefing ? 0 : (ins.opts.length === 8 ? 1 : ins.opts.length - 1);
          if (MC.resolveInstance(s, card.uid, pick) !== null) resolved++;
        }
        /* 审查结算：按本轮指定态度 */
        if (s.pendingReview) { PUN.resolveReview(s, att, {}); reviews++; }
        /* 处分记录采样 */
        (PUN.records ? PUN.records(s) : []).forEach(function (p) {
          var k = p && (p.key || p.name);
          if (k && punishSeen.indexOf(k) < 0) punishSeen.push(k);
        });
        if (s.over) break;
        if (s.pendingOffer) {
          if (!E.resolvePending(s, 0)) break;
        }
        var before = s.date.y * 100 + s.date.m;
        E.nextMonth(s);
        if (s.date.y * 100 + s.date.m === before) break;
        if (s.lv !== lvTrace[lvTrace.length - 1]) { lvTrace.push(s.lv); if (s.lv > maxLv) maxLv = s.lv; }
      } catch (e) { findings.push('s' + seed + '(' + att + ') 第' + i + '月异常：' + (e.stack || e.message).split('\n')[0]); break; }
    }
    var ending = '';
    try { if (s.over) { var ef = E.endingFor ? E.endingFor(s) : null; ending = (ef && (ef.title || ef.name || ef.kind)) || 'over'; } } catch (e2) { ending = 'endingFor异常'; }
    summaries.push('s' + seed + '/态度' + att + '：lv' + lvTrace.join('→') + '（峰' + maxLv + '）' + s.date.y + '年 办卡' + resolved +
      ' 审查' + reviews + ' 处分[' + (punishSeen.join(',') || '无') + '] 突发卡' + interruptSeen +
      (s.over ? ' 结局[' + ending + ']' : ' 未结局'));
  });

  console.log('=== 逐局摘要（激进选项 + 审查四态度轮换） ===');
  summaries.forEach(function (x) { console.log('  ' + x); });
  console.log('=== 链路计数 ===');
  ['add', 'makeReview', 'resolveReview', 'queueDemote', 'finalizeOver', 'directPromote'].forEach(function (f) {
    console.log('  ' + f + ': ' + (C[f] || 0));
  });
  console.log('  makePending 类型: ' + JSON.stringify(demoteTypes));
  console.log('=== 异常发现 ===');
  if (!findings.length) console.log('  无');
  findings.slice(0, 40).forEach(function (f) { console.log('  ' + f); });
  console.log('共 ' + findings.length + ' 条异常');
}
run();
