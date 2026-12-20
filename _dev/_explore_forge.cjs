/* ============================================================================
 * _dev/_explore_forge.cjs —— 灵光探索第六轮：未触达机制定向验证（2026-12-21）
 * ----------------------------------------------------------------------------
 * 用户要求：把挂机模拟够不到的机制也看看，万一有没碰到的。
 * 方法：伪造前置状态（lv/年龄/属性/岗位/健康/处分），单点驱动对应链路：
 *   ① 省部级退休 → 功成身退 / 青史留名 结局档
 *   ② lv13 主席任期（chairTermDue/ackChairTerm）
 *   ③ 健康归零 → 鞠躬尽瘁；带待处理处分 → 履薄而终
 *   ④ 开除移送司法 → 身陷囹圄
 *   ⑤ 绩效不合格 → 培训期 → 考核不合格转岗
 *   ⑥ 闲职健康回升 → 重用择岗（makePending 'reuse'）
 * 只读不改核心代码；伪造仅存在于探针内存状态。
 * 用法：node _dev/_explore_forge.cjs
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

var APP, MC, OF, PUN, E;
function baseRun(seed) {
  var s = E.newRun(seed);
  if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
  if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
  return s;
}
function play(s, months) {
  for (var i = 0; i < months; i++) {
    var cards = (s.monthEvents && s.monthEvents.items) || [];
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c];
      if (!card || card.done || !card.uid) continue;
      var ins = MC.byUid(s, card.uid);
      if (ins && ins.opts && ins.opts.length) MC.resolveInstance(s, card.uid, 0);
    }
    if (s.pendingReview) PUN.resolveReview(s, 'full', {});
    if (s.over) return;
    if (s.pendingOffer) { if (!E.resolvePending(s, 0)) return; }
    E.nextMonth(s);
  }
}
function endingName(s) {
  if (!s.over) return null;
  var ef = E.endingFor(s, { reason: s.over.reason || 'retire' });
  return (ef && (ef.name || ef.key)) || 'over';
}

function run() {
  APP = loadGame().ST;
  MC = APP.svc.matterCore; OF = APP.svc.offers; PUN = APP.svc.punish; E = APP.rt.engine;
  var out = [], errs = [];

  /* ① 省部级（lv10）高口碑清白退休 → 期望 功成身退 或 青史留名 */
  try {
    var s = baseRun(9001);
    s.lv = 10; s.age = 55;
    s.attrs = Object.assign(s.attrs || {}, { net: 85, rep: 90, health: 85, risk: 0 });
    s.post = { title: '省长', deptName: '省政府', band: 'province', lv: 10, kind: 'chief', sys: 'gov', line: 'gov' };
    play(s, 120);
    out.push('① lv10省长退休：' + (s.over ? '结局[' + endingName(s) + '] 终局lv' + s.over.lv : '未结局（' + s.date.y + '年 lv' + s.lv + '）'));
  } catch (e) { errs.push('① 异常：' + (e.stack || e.message).split('\n')[0]); }

  /* ② lv13 主席任期：served>=60 月 → chairTermDue → ackChairTerm */
  try {
    var s2 = baseRun(9002);
    s2.lv = 13; s2.age = 50;
    s2.attrs = Object.assign(s2.attrs || {}, { net: 90, rep: 90, health: 90 });
    s2.post = { title: '主席', deptName: '全国委员会', band: 'central', lv: 13, kind: 'chief', sys: 'party', line: 'party' };
    s2.stats = s2.stats || {}; s2.stats.months = (s2.stats.months || 0) + 72;
    s2.lastMoveMonth = (s2.stats.months || 0) - 72;
    var due = E.chairTermDue(s2);
    var acked = false;
    if (due) acked = E.ackChairTerm(s2);
    out.push('② lv13主席任期：chairTermDue=' + (due ? '触发(任期第' + due.termNo + '届)' : 'null') + '，确认=' + (acked ? 'OK' : '失败'));
  } catch (e) { errs.push('② 异常：' + (e.stack || e.message).split('\n')[0]); }

  /* ③a 健康归零且清白 → 鞠躬尽瘁 */
  try {
    var s3 = baseRun(9003);
    s3.attrs = Object.assign(s3.attrs || {}, { health: 2 });
    play(s3, 24);
    out.push('③a 健康归零清白：' + (s3.over ? '结局[' + endingName(s3) + ']（' + s3.over.reason + '）' : '未出局 health=' + (s3.attrs.health || 0).toFixed(1)));
  } catch (e) { errs.push('③a 异常：' + (e.stack || e.message).split('\n')[0]); }

  /* ③b 健康归零 + 待处理处分 → 履薄而终 */
  try {
    var s4 = baseRun(9004);
    s4.attrs = Object.assign(s4.attrs || {}, { health: 2 });
    PUN.add(s4, 'demerit', { note: '探针伪造' });
    play(s4, 24);
    out.push('③b 健康归零+记过未解：' + (s4.over ? '结局[' + endingName(s4) + ']' : '未出局'));
  } catch (e) { errs.push('③b 异常：' + (e.stack || e.message).split('\n')[0]); }

  /* ④ 开除+移送司法 → 身陷囹圄 */
  try {
    var s5 = baseRun(9005);
    PUN.add(s5, 'expel', { transfer: true, note: '探针伪造' });
    play(s5, 6);
    out.push('④ 开除移送司法：' + (s5.over ? '结局[' + endingName(s5) + ']' : '未出局'));
  } catch (e) { errs.push('④ 异常：' + (e.stack || e.message).split('\n')[0]); }

  /* ⑤ 绩效不合格 → 培训期 → 考核不合格转岗 */
  try {
    var s6 = baseRun(9006);
    var types6 = {};
    var _mk6 = OF.makePending;
    OF.makePending = function (st, t) { types6[t] = (types6[t] || 0) + 1; return _mk6.apply(this, arguments); };
    s6.perf = { band: 'fail' };
    s6.perfPlan = { stage: 1, y: s6.date.y, sinceMonth: s6.stats.months };
    play(s6, 60);
    OF.makePending = _mk6;
    out.push('⑤ 绩效不合格培训线：perfPlan=' + JSON.stringify(s6.perfPlan || null) + '，择岗类型' + JSON.stringify(types6));
  } catch (e) { errs.push('⑤ 异常：' + (e.stack || e.message).split('\n')[0]); }

  /* ⑥ 闲职 + 健康回升 → 重用择岗（makePending 'reuse'） */
  try {
    var s7 = baseRun(9007);
    s7.attrs = Object.assign(s7.attrs || {}, { health: 90, net: 80, rep: 80 });
    s7.post = { title: '调研员', deptName: '市政府办公室', band: 'city', lv: 4, kind: 'staff', sys: 'gov', idle: true, line: 'gov' };
    var types7 = {};
    var _mk7 = OF.makePending;
    OF.makePending = function (st, t) { types7[t] = (types7[t] || 0) + 1; return _mk7.apply(this, arguments); };
    play(s7, 36);
    OF.makePending = _mk7;
    out.push('⑥ 闲职健康回升：择岗类型' + JSON.stringify(types7) + (s7.pendingOffer ? '（待择岗type=' + s7.pendingOffer.type + '）' : ''));
  } catch (e) { errs.push('⑥ 异常：' + (e.stack || e.message).split('\n')[0]); }

  console.log('=== 定向验证结果 ===');
  out.forEach(function (x) { console.log('  ' + x); });
  console.log('=== 异常 ===');
  if (!errs.length) console.log('  无');
  errs.forEach(function (x) { console.log('  ' + x); });
}
run();
