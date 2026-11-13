#!/usr/bin/env node
/* _dev/traptest.js —— 围猎（突发事件）通道自检（用户 m14452）
 * 断言：
 *   ① 突发池只收 trap|crisis 两线，且按职级分档（科员收不到干股、厅级收不到烟酒）
 *   ② 突发事件不占本月名额（noSlot），办完 slotsLeft 不变
 *   ③ 涉腐选项（mods.corrupt）真的落钱：资产非法所得增加、审查风险上涨
 *   ④ 越权选项（mods.overreach）真的涨审查风险
 *   ⑤ 廉洁选项（great/good）既不落钱也不涨风险
 *   ⑥ 同一张围猎卡不会在短期内重复（s.trapUsed 分档抽取）
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines'))
  .filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f.replace(/\.js$/, '')); } catch (e) { } });
load('L5-content/orgs.js');
['worldtree', 'postpath', 'entry', 'family', 'asset'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, A = ST.svc.asset;
var pass = 0, fails = [];
function ok(c, m) { if (c) pass++; else fails.push(m); }

/* ---------- ① 池：只 trap|crisis、按职级分档 ----------
 * m02086 起突发通道两分：trap=围猎（考底线），crisis=危机处置（考应变）。 */
var all = (ST.content.templates || []).filter(function (t) { return t.source === 'incident'; });
ok(all.length > 0, '没有 source=incident 的模板');
ok(all.every(function (t) { return t.line === 'trap' || t.line === 'crisis'; }), 'incident 模板混入了非突发线：' +
  all.filter(function (t) { return t.line !== 'trap' && t.line !== 'crisis'; }).map(function (t) { return t.id; }).join(','));
[0, 3, 6].forEach(function (lv) {
  var s = E.newRun(2026); s.lv = lv;
  var p = ST.svc.inst.incidentPool(s);
  ok(p.length > 0, 'lv' + lv + ' 突发池为空');
  ok(p.every(function (t) {
    return (typeof t.lvMin !== 'number' || t.lvMin <= lv) && (typeof t.lvMax !== 'number' || t.lvMax >= lv);
  }), 'lv' + lv + ' 突发池有超档模板');
});

/* ---------- ②③④⑤ 结算：四种选项各自的代价 ---------- */
function playOnce(seed, lv, optIdx) {
  var s = E.newRun(seed);
  if (ST.svc.entry) ST.svc.entry.accept(s);
  s.lv = lv;
  A.init(s);
  s.date.m = (G.incidentMonths(s)[0] || 1);
  G.monthly(s);
  var it = (s.monthEvents.items || []).filter(function (x) { return x.incident; })[0];
  if (!it) return null;
  var before = { slots: G.slotsLeft(s), money: s.money || 0, illegal: A.init(s).illegal, risk: s.reviewRisk || 0 };
  G.markDone(s, it.uid, optIdx);
  return {
    s: s, before: before,
    after: { slots: G.slotsLeft(s), money: s.money || 0, illegal: A.init(s).illegal, risk: s.reviewRisk || 0 },
    tpl: (ST.content.templates || []).filter(function (t) { return t.id === it.tplId; })[0]
  };
}

/* 找一个含涉腐档的模板，用它来验③ */
var corruptTpl = all.filter(function (t) {
  return (t.opts || []).some(function (o) { return o.mods && o.mods.corrupt; });
})[0];
ok(!!corruptTpl, '一张带涉腐选项的围猎模板都没有');
var overTpl = all.filter(function (t) {
  return (t.opts || []).some(function (o) { return o.mods && o.mods.overreach; });
})[0];
ok(!!overTpl, '一张带越权选项的围猎模板都没有');

/* 用「把别的卡全标成用过」的办法，让 G.monthly 抽到指定的那张围猎模板，
 * 这样实例是引擎自己造的（手插 items 不注册实例，结算会被吞）。 */
function playTpl(tpl, optIdx, lv) {
  var s = E.newRun(2026);
  if (ST.svc.entry) ST.svc.entry.accept(s);
  s.lv = lv || 0;
  A.init(s);
  s.trapUsed = {};
  ST.svc.inst.incidentPool(s).forEach(function (t) { if (t.id !== tpl.id) s.trapUsed[t.id] = 99; });
  /* m03474 把年频次收到 ≈0.87 次/年，随机年份有 1/3 概率整年没有突发月份。
   * 本用例要验的是「指定卡被抽到后的数值效果」，不是频次，所以把这一年的
   * 突发月份钉到当前月，跑完立刻恢复原函数（不改生产逻辑）。 */
  var realMonths = G.incidentMonths;
  s.date.m = 6;
  G.incidentMonths = function () { return [6]; };
  try { G.monthly(s); } finally { G.incidentMonths = realMonths; }
  var it = (s.monthEvents.items || []).filter(function (x) { return x.incident; })[0];
  if (!it) { ok(false, '没能造出突发实例（想要 ' + tpl.id + '）'); return null; }
  ok(it.tplId === tpl.id, '没能抽到指定模板（拿到 ' + it.tplId + '，想要 ' + tpl.id + '）');
  /* 2026-11-14 起实例选项按 'optorder:'+uid 做确定性洗牌（instantiate.build），
   * 模板 opts 下标 ≠ 实例 opts 下标。按「档位 + mods 签名」在实例里找回同一档。 */
  var want = tpl.opts[optIdx];
  var ins = G.byUid(s, it.uid);
  var sig = function (m) {
    m = m || {};
    return (m.corrupt ? 'C' : '-') + (m.overreach ? 'O' : '-') +
           (m.ledger ? 'L' : '-') + (typeof m.heal === 'number' ? 'H' : '-');
  };
  var ii = -1, k;
  if (ins && want) {
    for (k = 0; k < ins.opts.length; k++) {
      if (ins.opts[k].tier === want.tier && sig(ins.opts[k].mods) === sig(want.mods)) { ii = k; break; }
    }
  }
  if (ii < 0) ii = optIdx;   /* 兜底：找不到按原下标（断言会红，不至于错档静默通过） */
  var before = { slots: G.slotsLeft(s), money: s.money || 0, illegal: A.init(s).illegal, risk: s.reviewRisk || 0 };
  var rec = G.markDone(s, it.uid, ii);
  /* markDone 只记账，真正落到人身上是 apply.delta（与浏览器同一个入口） */
  if (rec && ST.svc.apply) ST.svc.apply.delta(s, rec.d, { tier: rec.tier });
  return {
    s: s,
    before: before,
    after: { slots: G.slotsLeft(s), money: s.money || 0, illegal: A.init(s).illegal, risk: s.reviewRisk || 0 }
  };
}

var ci = corruptTpl.opts.findIndex(function (o) { return o.mods && o.mods.corrupt; });
/* playTpl 造不出实例时返回 null：给个空壳让断言红，而不是 TypeError 崩栈 */
function guard(r) {
  return r || {
    s: null,
    before: { slots: 0, money: 0, illegal: 0, risk: 0 },
    after: { slots: 0, money: 0, illegal: 0, risk: 0 }
  };
}
var r3 = guard(playTpl(corruptTpl, ci, 1));
ok(r3.after.illegal > r3.before.illegal, '涉腐选项没有让非法所得增加（' + r3.before.illegal + '→' + r3.after.illegal + '）');
ok(r3.after.risk > r3.before.risk, '涉腐选项没有涨审查风险（' + r3.before.risk + '→' + r3.after.risk + '）');

var oi = overTpl.opts.findIndex(function (o) { return o.mods && o.mods.overreach; });
var r4 = guard(playTpl(overTpl, oi, 1));
ok(r4.after.risk > r4.before.risk, '越权选项没有涨审查风险（' + r4.before.risk + '→' + r4.after.risk + '）');

var r5 = guard(playTpl(corruptTpl, 0, 1));   /* A 档＝最清白的处置 */
ok(r5.after.illegal === r5.before.illegal, '廉洁选项却落了非法所得');
ok(r5.after.risk <= r5.before.risk + 1, '廉洁选项却大涨审查风险（' + r5.before.risk + '→' + r5.after.risk + '）');

/* ② 突发事件不占名额：结算前后 slotsLeft 不变 */
ok(r5.after.slots === r5.before.slots, '突发办完后名额被消耗：' + r5.before.slots + '→' + r5.after.slots);

/* ---------- ⑥ 不重复：15 年内每张卡用量差 ≤1 ---------- */
var s6 = E.newRun(2026); s6.lv = 2;
var use = {};
for (var y = 1; y <= 15; y++) {
  s6.date.y = y;
  G.incidentMonths(s6).forEach(function (m) {
    s6.date.m = m;
    var t = G.dueIncident(s6);
    if (t) use[t.id] = (use[t.id] || 0) + 1;
  });
}
var cs = Object.keys(use).map(function (k) { return use[k]; });
if (cs.length) {
  var hi = Math.max.apply(null, cs), lo = Math.min.apply(null, cs);
  ok(hi - lo <= 1, '围猎卡用量不均：' + lo + '~' + hi);
}

/* ---------- ⑦ 挂账中间态（m15065）：当场低险、翻旧账、六年平息 ---------- */
var ledgerTpl = all.filter(function (t) {
  return (t.opts || []).some(function (o) { return o.mods && o.mods.ledger; });
});
ok(ledgerTpl.length >= 4, '带挂账(mods.ledger)的围猎卡不足 4 张：' + ledgerTpl.length);

var lt = ledgerTpl.filter(function (t) {
  return t.opts.some(function (o) { return o.mods.corrupt && o.mods.ledger; });
})[0];
ok(!!lt, '没有带挂账的涉腐围猎卡');
var li = lt.opts.findIndex(function (o) { return o.mods && o.mods.ledger && o.mods.corrupt; });
var r7 = guard(playTpl(lt, li, 1));
ok(r7.after.illegal > r7.before.illegal, '挂账涉腐选项没有落钱');
var riskUp = r7.after.risk - r7.before.risk;
ok(riskUp > 0 && riskUp <= 4, '挂账选项当场风险应低（实际 +' + riskUp + '）');
var s7 = r7.s;
ok(s7.trapLedger && s7.trapLedger.length === 1, '挂账没有记入 s.trapLedger');

var logArr = [];
var _stream = ST.svc.rng.stream;
ST.svc.rng.stream = function () { return { next: function () { return 0; } }; };
var rr0 = s7.reviewRisk, il0 = A.init(s7).illegal;
E.trapScan(s7, logArr);
ST.svc.rng.stream = _stream;
ok(logArr.length === 1 && /围猎旧账被翻出/.test(logArr[0]), 'stub 必命中却没有翻旧账日志');
ok(s7.reviewRisk > rr0, '翻旧账没有涨审查风险（' + rr0 + '→' + s7.reviewRisk + '）');
ok(A.init(s7).illegal < il0, '翻旧账没有追缴违规所得');
ok(s7.trapLedger.length === 0, '翻出后没有销账');

ST.svc.rng.stream = function () { return { next: function () { return 0.99; } }; };
var n7 = 0;
s7.trapLedger.push({ kind: 'hidden', coef: 1, note: 't', y: 1, wan: 0, age: 0 });
while (s7.trapLedger.length && n7 < 12) { E.trapScan(s7, []); n7++; }
ST.svc.rng.stream = _stream;
ok(n7 === 6, '挂账平息不是 6 年：' + n7);

console.log('围猎模板 ' + all.length + ' 张（含涉腐选项 ' + all.filter(function (t) {
  return t.opts.some(function (o) { return o.mods && o.mods.corrupt; });
}).length + ' 张）');
console.log('示例结算：' + corruptTpl.id + ' 选第 ' + (ci + 1) + ' 档 → 非法所得 +' +
  Math.round((r3.after.illegal - r3.before.illegal) / 10000) + ' 万元，审查风险 +' +
  (r3.after.risk - r3.before.risk));
if (fails.length) {
  console.log('❌ ' + fails.length + ' 项不合格');
  fails.forEach(function (f) { console.log('   - ' + f); });
  process.exit(1);
}
console.log('✅ 围猎通道全部通过（' + pass + ' 项）');
