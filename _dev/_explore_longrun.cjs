/* ============================================================================
 * _dev/_explore_longrun.cjs —— 灵光自主探索测试：多年长跑探查（2026-12-21）
 * ----------------------------------------------------------------------------
 * 背景：android-only-core 新推送 150+ 提交（纵向收官审计修复 9 批、方案A旧引擎
 * 退役全删、人员条线修订）。标准口径（matter-core 245 + 红线 + 灵光三套）之外，
 * 本探针做自主探索：多种子 10 年长跑，盯异常值、卡面质量、红线词、晋升轨迹、
 * 同种子长程复现。
 * 只读不改核心代码；发现异常只报告。
 * 用法：node _dev/_explore_longrun.cjs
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
    console: console, setTimeout: function () { return 0; }, clearTimeout: function () {},
    setInterval: function () { return 0; }, clearInterval: function () {},
    document: mkDoc(), localStorage: mkLS(), navigator: { userAgent: 'probe' }
  };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (var i = 0; i < srcs.length; i++) {
    var f = path.join(ROOT, srcs[i]);
    if (!fs.existsSync(f)) throw new Error('脚本不存在：' + srcs[i]);
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: srcs[i] });
  }
  var chunks = (ctx.ST && ctx.ST.lazyCorpus) || [];
  for (var j = 0; j < chunks.length; j++) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, chunks[j]), 'utf8'), ctx, { filename: chunks[j] });
  }
  if (ctx.ST) ctx.ST._lazyCorpusDone = true;
  return ctx;
}

/* 深度收集数值异常（NaN / 非有限数），只看一层关键字段与账本 */
function scanAnomaly(s, label, out) {
  function chkNum(v, name) {
    if (typeof v === 'number' && !isFinite(v)) out.push(label + ' ' + name + '=' + v);
  }
  chkNum(s.lv, 'lv');
  var attrs = s.attrs || {};
  Object.keys(attrs).forEach(function (k) { chkNum(attrs[k], 'attrs.' + k); });
  var perf = s.perf || (s.core2 && s.core2.perf) || null;
  if (perf && typeof perf === 'object') Object.keys(perf).forEach(function (k) { chkNum(perf[k], 'perf.' + k); });
  var led = (s.core2 && s.core2.ledger) || s.ledger || null;
  if (Array.isArray(led)) {
    led.slice(-40).forEach(function (e, i) {
      if (e && typeof e === 'object') {
        chkNum(e.amount, 'ledger[' + i + '].amount');
        chkNum(e.stake, 'ledger[' + i + '].stake');
      }
    });
  }
}

function cardQuality(s, APP, out) {
  var cards = APP.svc.gen.instances(s) || [];
  var noBody = 0, ph = 0, badOpt = 0, redline = 0;
  cards.forEach(function (c) {
    if (!c || !c.uid) return;
    var body = String(c.body || '');
    if (!body.trim()) noBody++;
    if (/\{[a-zA-Z_][a-zA-Z0-9_]*\}/.test(body)) ph++;
    if (c.opts && c.opts.length !== (c.briefing ? 1 : 8)) badOpt++;
    if (!c.briefing && (!c.inbox || !c.dispositionOpts || c.dispositionOpts.length !== 4)) badOpt++;
    if (/党|中共/.test(body + JSON.stringify(c.opts || []))) redline++;
  });
  return { total: cards.length, noBody: noBody, ph: ph, badOpt: badOpt, redline: redline };
}

function run() {
  var ctx = loadGame();
  var APP = ctx.ST;
  var findings = [];
  var obs = [];
  var SEEDS = [20260712, 424242, 99887766, 13579, 20261221];
  var YEARS = 10, MONTHS = YEARS * 12;

  SEEDS.forEach(function (seed) {
    var s = APP.rt.engine.newRun(seed);
    if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
    if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
    var lvTrace = [s.lv], agg = { noBody: 0, ph: 0, badOpt: 0, redline: 0, cards: 0, emptyMonths: 0, stuck: 0 };
    for (var i = 0; i < MONTHS; i++) {
      try {
        var q = cardQuality(s, APP, findings);
        agg.cards += q.total; agg.noBody += q.noBody; agg.ph += q.ph; agg.badOpt += q.badOpt; agg.redline += q.redline;
        if (!s.monthEvents || !s.monthEvents.items || !s.monthEvents.items.length) agg.emptyMonths++;
        scanAnomaly(s, 'seed' + seed + ' M' + i, findings);
        if (s.over) { obs.push('seed' + seed + ' 第' + Math.floor(i / 12) + '年' + (i % 12 + 1) + '月结局：' + (s.overText || s.overReason || 'over')); break; }
        var before = s.date.y * 100 + s.date.m;
        APP.rt.engine.nextMonth(s);
        if (s.date.y * 100 + s.date.m === before) { agg.stuck++; break; }
        if (s.lv !== lvTrace[lvTrace.length - 1]) lvTrace.push(s.lv);
      } catch (e) {
        findings.push('seed' + seed + ' 第' + i + '月异常：' + e.message);
        break;
      }
    }
    obs.push('seed' + seed + '：跑' + lvTrace.length + '个职级节点 lv' + lvTrace.join('→') +
      '，卡面' + agg.cards + '张（空正文' + agg.noBody + ' 占位符' + agg.ph + ' 选项异常' + agg.badOpt + ' 红线' + agg.redline + '）' +
      '，空月' + agg.emptyMonths + '，阻塞' + agg.stuck);
  });

  /* 同种子长程复现：两个独立实例跑 60 个月，比较关键状态 */
  function run60(seed) {
    var s = APP.rt.engine.newRun(seed);
    if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
    if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
    for (var i = 0; i < 60; i++) { if (s.over) break; APP.rt.engine.nextMonth(s); }
    return JSON.stringify({ lv: s.lv, date: s.date, name: s.name, post: s.post && s.post.title, over: s.over || null });
  }
  var r1 = run60(777001), r2 = run60(777001);
  if (r1 !== r2) findings.push('同种子 60 个月复现不一致：\nA=' + r1 + '\nB=' + r2);
  else obs.push('同种子 60 个月复现一致：' + r1);

  console.log('=== 探索观察 ===');
  obs.forEach(function (o) { console.log('  ' + o); });
  console.log('=== 异常发现 ===');
  if (!findings.length) console.log('  无');
  findings.slice(0, 40).forEach(function (f) { console.log('  ' + f); });
  console.log('共 ' + findings.length + ' 条异常');
}

run();
