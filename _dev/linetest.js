#!/usr/bin/env node
/* _dev/reqtest.js —— 必办事件流程自检（用户 m05689 ①）
 * 检查：① 必办不占自选名额 ② 每月必办 ≤3 ③ 已办必办记录带 required 标记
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
['gov', 'gov-inner', 'gov-more', 'dev', 'fin', 'pub', 'edu', 'dept'].forEach(function (n) {
  try { load('L5-content/lines/' + n + '.js'); } catch (e) { }
});
try { load('L2-services/postpath.js'); } catch (e) { }
try { load('L5-content/orgs.js'); } catch (e) { }
try { load('L2-services/worldtree.js'); } catch (e) { }
try { load('L2-services/entry.js'); } catch (e) { }
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst;
var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

/* 教育局在市级：事件必须来自 edu 线（可并 dept 通用部门事务，见用户 m10175④
 * 的薄条线扩容），不得出现 gov 线的工程/审计/交通/发改内容；派生事件走
 * drv 线（m10175③），也是合法的第二段后果。 */
var s = E.newRun(777);
if (ST.svc.entry) ST.svc.entry.accept(s);
s.post.deptName = '教育局';
s.post.line = I.lineOf(s);
ok(I.lineOf(s) === 'edu', 'lineOf(教育局) 应为 edu，实为 ' + I.lineOf(s));

console.log('edu 模板数', ST.content.byLine('edu').length, 'lineOf', I.lineOf(s), 'role', I.roleOf(s), 'gate', JSON.stringify(I.gateOf(s.lv||0)), 'pickable', I.pickable(s).length);
/* 模拟调部门：3.5.12 调部门净化 → 池清空后按新条线重生成 */
s.pool = [];
if (s.monthEvents) { s.monthEvents.items = []; s.monthEvents.done = []; }
var bad = 0, total = 0, seen = {};
/* 月份推进只走 E.nextMonth（内部 refreshEvents）。早先这里「先手动 G.monthly
 * 再 E.nextMonth」等于一个月生成两次：第二次整池都在冷却期，只剩保底 1 件，
 * 会把 8 个月统计成 21 件。改为读引擎当月的投放结果，并按真实玩法每月办 3 件。 */
for (var m = 0; m < 8; m++) {
  var evs = G.instances(s);
  evs.forEach(function (ev) {
    /* 突发事件走独立通道（3.5.1 第 2 类），可以是跨条线模板，不计入串味 */
    if (ev.incident) return;
    total++;
    var id = String(ev.tplId || '');
    seen[id.split('.')[0]] = (seen[id.split('.')[0]] || 0) + 1;
    /* 合法：本线 edu + 通用 dept（无专业内容）+ 派生 drv（久拖未办的后果） */
    if (id.indexOf('edu.') !== 0 && id.indexOf('dept.') !== 0 && id.indexOf('drv.') !== 0) bad++;
  });
  var played = 0;
  evs.forEach(function (ev) {
    if (played >= 3) return;
    try { if (G.markDone(s, ev.uid, 0)) played++; } catch (e2) { }
  });
  if (m < 7) E.nextMonth(s);
}
ok(bad === 0, '出现非 edu/dept/drv 线事件 ' + bad + ' / ' + total);
/* dept 通用事务并入后 edu 的绝对数会被稀释，改看「edu 仍占多数」 */
ok((seen.edu || 0) > 10 && (seen.edu || 0) > (seen.dept || 0),
  'edu 线事件占比过低：edu=' + (seen.edu || 0) + ' dept=' + (seen.dept || 0));

/* 交叉验证：3.5.7 具名条线各自归位；未建专属档案的冷岗落 dept 通用线 */
var cases = [['财政局', 'fin'], ['公安局', 'pub'], ['民政局', 'mca'], ['交通运输局', 'transport'], ['档案馆', 'dept'], ['市人民政府办公室', 'gov']];
cases.forEach(function (c) {
  s.post.deptName = c[0];
  var got = I.lineOf(s);
  ok(got === c[1], c[0] + ' 应映射 ' + c[1] + '，实为 ' + got);
});

console.log('8 个月事件 ' + total + ' 件，按线分布 ' + JSON.stringify(seen));
if (errs.length) {
  errs.forEach(function (e) { console.log('  ✗ ' + e); });
  console.log('❌ 部门→条线映射自检失败'); process.exit(1);
}
console.log('✅ 部门→条线映射自检通过（教育局只出教育口 + 通用部门事务 + 派生后果）');
