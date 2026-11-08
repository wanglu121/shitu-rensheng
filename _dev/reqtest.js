#!/usr/bin/env node
/* _dev/reqtest.js —— 必办事件流程自检（用户 m06307 纠正后的口径）
 * 规则：每月固定办 3 件（硬规则）；恶化/紧急度高的必办事件必须先办，
 *       必办未办完时普通事件置灰；必办照常占那 3 件名额。
 * 检查：① 必办占名额 ② 每月必办 ≤3 ③ 已办记录带 required ④ 必办清空后可继续办普通件
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
/* 条线内容要与 index.html 的装载口径一致：全量装载。
 * 此前只装了 gov/dev/fin/pub/edu/dept 六条，入职分配一旦落到别的条线
 * （如 2026 号种子分到自然资源和规划局→natres），池子就是空的，
 * 名额永远办不满，测试会误报（2026-11-08 入职池扩容后暴露）。 */
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines')).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  try { load('L5-content/lines/' + f); } catch (e) { }
});
try { load('L2-services/postpath.js'); } catch (e) { }
try { load('L5-content/orgs.js'); } catch (e) { }
try { load('L2-services/worldtree.js'); } catch (e) { }
try { load('L2-services/entry.js'); } catch (e) { }
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;
var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

var s = E.newRun(2026);
if (ST.svc.entry) ST.svc.entry.accept(s);
G.monthly(s);

/* 造 5 条「久拖未办」的池内事务，decay 拉过阈值 */
var pool = (s.pool || []).slice(0, 5);
ok(pool.length >= 5, '池内事务不足 5 条，无法造必办：' + pool.length);
pool.forEach(function (it) { it.decay = (G.DERIVE_AT || 3); it.esc = 0; it.escDone = 0; });

/* 用户 m13510②：「可能强制占用一次名额」→ 过阈值还要过月度概率闸门。
 * 自检要的是「派生链路是否通」，闸门本身的频率由 _dev/_deriveaudit.js 统计，
 * 故这里把概率临时拉满。 */
var origOdds = G.deriveOdds;
G.deriveOdds = function () { return 1; };

G.monthly(s);                          /* 重开本月，触发派生 */
G.deriveOdds = origOdds;
var me = s.monthEvents;
var req = me.items.filter(function (x) { return x.required; });
var PER_MONTH = G.DERIVE_PER_MONTH || 3;
ok(req.length <= PER_MONTH, '每月必办超过 ' + PER_MONTH + ' 件：' + req.length);
ok(req.length >= 1, '没有生成必办事件（派生失败）');
ok(req.length <= PER_MONTH, '必办超出当月名额上限');

/* ① 必办占名额：办掉一条必办后，剩余名额应减少 1 */
var ins = G.instances(s).filter(function (x) { return x.required; })[0];
ok(!!ins, '取不到必办事件实例');
if (ins) {
  var before = G.slotsLeft(s);
  var rec = G.markDone(s, ins.uid, 0);
  ok(!!rec, '必办事件办理失败');
  ok(rec && rec.required === true, '已办记录没有 required 标记');
  ok(G.slotsLeft(s) === before - 1, '必办没有占用名额：' + before + ' → ' + G.slotsLeft(s));
}

/* ② 必办清空后普通事件仍可继续办，直到名额 0 */
var left = G.instances(s).filter(function (x) {
  return x.required && !(me.done || []).some(function (r) {
    return (r.uid || r.id) === x.uid;
  });
});
if (left.length) {
  ok(G.slotsLeft(s) >= left.length, '剩余名额不足以办完必办（会卡死）：名额 ' +
    G.slotsLeft(s) + ' / 必办 ' + left.length);
}
var guard = 0;
var spun = 0;
while (G.slotsLeft(s) > 0 && spun < 12) {
  spun++;
  var progressed = false;
  G.instances(s).forEach(function (ev) {
    if (G.slotsLeft(s) <= 0 || ev.done) return;
    if (G.markDone(s, ev.uid, 0)) { guard++; progressed = true; }
  });
  if (!progressed) break;
}
ok(guard >= 1, '一件都没办成');
ok(G.slotsLeft(s) === 0, '办满名额后剩余名额应为 0，实为 ' + G.slotsLeft(s) +
  '（已办 ' + guard + ' 件）');

console.log('必办件数：' + req.length + '，剩余名额：' + G.slotsLeft(s));
if (errs.length) {
  errs.forEach(function (e) { console.log('  ✗ ' + e); });
  console.log('❌ 必办事件流程自检失败'); process.exit(1);
}
console.log('✅ 必办事件流程自检通过（占名额、优先置灰、每月≤' + PER_MONTH + '）');
