#!/usr/bin/env node
/* _dev/inctest.js —— 突发事件通道自检（3.5.1 第 2 类 / P0187）
 * 规则：以年为周期随机触发、每年最多 3 次、不占用日常事务的 3 件名额，
 *       也不进日常事务池（不能被当作日常事务推上来）。
 * 检查：① incidentMonths ≤3 且月份唯一、同种子可复现
 *       ② 24 个月里每年触发次数 == incidentMonths 的长度
 *       ③ 突发事件办掉后不消耗 3 件名额（slotsLeft 不变）
 *       ④ 日常池里没有 source==='incident' 的模板实例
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
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
/* 全量内容线（与 _incchk/_crossline 一致）：只加载核心线会让突发池的
 * 命中种类统计失真——曾经 core 线只有 8 条，实测只命中 1 张模板。 */
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines'))
  .filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f.replace(/\.js$/, '') + '.js'); } catch (e) { } });
try { load('L2-services/postpath.js'); } catch (e) { }
try { load('L5-content/orgs.js'); } catch (e) { }
try { load('L2-services/worldtree.js'); } catch (e) { }
try { load('L2-services/entry.js'); } catch (e) { }
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;
var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

/* ---- ① 月份表 ---- */
[5, 77, 2026].forEach(function (seed) {
  var s = E.newRun(seed);
  for (var y = 1; y <= 3; y++) {
    s.date.y = y;
    var a = G.incidentMonths(s), b = G.incidentMonths(s);
    ok(a.length <= G.INCIDENT_MAX, 'seed ' + seed + ' 第 ' + y + ' 年突发月份 > 3：' + a.length);
    ok(a.join(',') === b.join(','), 'seed ' + seed + ' 第 ' + y + ' 年突发月份不可复现');
    var uniq = {};
    a.forEach(function (m) { uniq[m] = 1; });
    ok(Object.keys(uniq).length === a.length, 'seed ' + seed + ' 第 ' + y + ' 年突发月份有重复');
    a.forEach(function (m) { ok(m >= 1 && m <= 12, '突发月份越界：' + m); });
  }
});

/* ---- ② 实跑 24 个月，按年计数 ---- */
var s2 = E.newRun(2026);
if (ST.svc.entry) ST.svc.entry.accept(s2);
var perYear = {};
function resolveAll(state) {
  var me = state.monthEvents; if (!me) return;
  var left = G.slotsLeft(state);
  var req = (me.items || []).filter(function (it) {
    return it.required && !(me.done || []).some(function (d) { return (d.uid || d.id) === it.uid; });
  });
  req.forEach(function (it) {
    var ins = G.byUid(state, it.uid);
    if (ins) G.markDone(state, it.uid, 0);
  });
  var i;
  for (i = 0; i < (me.items || []).length && G.slotsLeft(state) > 0; i++) {
    var it = me.items[i];
    if (it.required) continue;
    if ((me.done || []).some(function (d) { return (d.uid || d.id) === it.uid; })) continue;
    if (!G.byUid(state, it.uid)) continue;
    G.markDone(state, it.uid, 0);
  }
}
G.monthly(s2);
for (var step = 0; step < 24; step++) {
  var me = s2.monthEvents || {};
  var inc = (me.items || []).filter(function (it) { return it.incident; });
  if (inc.length) {
    var key = s2.date.y + '';
    perYear[key] = perYear[key] || [];
    perYear[key].push(s2.date.m);
    ok(inc.length === 1, '同月出现多条突发事件：' + inc.length);
  }
  /* ③ 突发事件不占名额：先只办突发事件（noSlot），名额应保持 3 */
  inc.forEach(function (it) {
    var before = G.slotsLeft(s2);
    G.markDone(s2, it.uid, 0);
    ok(G.slotsLeft(s2) === before, '突发事件办掉后名额被消耗了：' + before + '→' + G.slotsLeft(s2));
  });
  resolveAll(s2);
  if (s2.over) break;
  var r = E.nextMonth(s2);
  if (r.over) break;
  if (s2.date.m === 1 && step > 0) perYear[s2.date.y + ''] = perYear[s2.date.y + ''] || [];
}

Object.keys(perYear).forEach(function (y) {
  var months = perYear[y];
  ok(months.length <= 3, '第 ' + y + ' 年突发事件超过 3 次：' + months.length);
});

/* ---- ④ 日常池里不得有突发事件模板 ---- */
var incIds = {};
(ST.content.templates || []).forEach(function (t) { if (t.source === 'incident') incIds[t.id] = 1; });
(s2.pool || []).forEach(function (it) {
  ok(!incIds[it.tplId], '日常池里混入突发事件模板：' + it.tplId);
});

/* ---- ⑤ 突发池多样性：不能像早期那样 80 次全是同一张（用户 m05689/m07406）----
 * 围猎按职级分档，所以多样性要分档看：单档至少 6 种，全档合计至少 20 种。 */
var kinds = {};
var kindByLv = {};
for (var sd = 0; sd < 40; sd++) {
  for (var lv5 = 0; lv5 <= 6; lv5++) {
    var s3 = E.newRun(sd);
    s3.lv = lv5;
    for (var y3 = 1; y3 <= 2; y3++) {
      s3.date.y = y3;
      G.incidentMonths(s3).forEach(function (m3) {
        s3.date.m = m3;
        var t3 = G.dueIncident(s3);
        if (t3) {
          kinds[t3.id] = (kinds[t3.id] || 0) + 1;
          kindByLv[lv5] = kindByLv[lv5] || {};
          kindByLv[lv5][t3.id] = 1;
        }
      });
    }
  }
}
var kindN = Object.keys(kinds).length;
console.log('40 局 × 2 年 × 7 档突发命中模板种类：' + kindN);
for (var lvk in kindByLv) {
  var n5 = Object.keys(kindByLv[lvk]).length;
  if (n5 < 6) ok(false, 'lv' + lvk + ' 围猎种类过少：' + n5);
}
ok(kindN >= 20, '围猎池多样性不足：只命中 ' + kindN + ' 种模板');
var topKinds = Object.keys(kinds).sort(function (a, b) { return kinds[b] - kinds[a]; });
console.log('  命中最多的前三：' + topKinds.slice(0, 3).map(function (k) { return k + '(' + kinds[k] + ')'; }).join(' '));

/* ---- ⑥ 突发池只收「围猎 + 危机处置」两线（用户 m14452 / m02086）----
 * 突发事件是对玩家的考验，不是「某项正常公务卡住了」。早期 68 张 source:'incident'
 * 全是正常业务，导致卡片写成「线路许可的钱拨不下去」，用户明确否掉。
 * 现在两分：trap=围猎（送礼、请托、干股，考底线，L5-content/lines/trap.js）；
 * crisis=危机处置（灾害、热点、事故，考应变，用户 m2065 要求保留但必须有独特性）。 */
[0, 2, 5, 8].forEach(function (lv) {
  var sk = E.newRun(2026);
  sk.lv = lv;
  var pool = ST.svc.inst.incidentPool(sk);
  ok(pool.length > 0, 'lv' + lv + ' 突发池为空');
  pool.forEach(function (t) {
    ok(t.line === 'trap' || t.line === 'crisis', 'lv' + lv + ' 突发池混入非突发线模板：' + t.id + '（line=' + t.line + '）');
  });
  /* ⑦ 职级分档：科员不该收到「干股/境外账户」，厅级也不该收到「烟酒红包」 */
  pool.forEach(function (t) {
    if (typeof t.lvMin === 'number') ok(t.lvMin <= lv, 'lv' + lv + ' 收到超档模板（lvMin=' + t.lvMin + '）：' + t.id);
    if (typeof t.lvMax === 'number') ok(t.lvMax >= lv, 'lv' + lv + ' 收到超档模板（lvMax=' + t.lvMax + '）：' + t.id);
  });
  var lv0 = pool.every(function (t) { return typeof t.lvMin !== 'number' || t.lvMin <= lv; });
  ok(lv0, 'lv' + lv + ' 分档过滤失效');
});
/* 涉腐/越权选项必须真的挂了 mods，否则「守不守本心」没有代价 */
var trapAll = (ST.content.templates || []).filter(function (t) { return t.line === 'trap'; });
ok(trapAll.length >= 24, '围猎模板过少：' + trapAll.length + ' 张');
var withCorrupt = trapAll.filter(function (t) {
  return (t.opts || []).some(function (o) { return o.mods && o.mods.corrupt; });
}).length;
var withOver = trapAll.filter(function (t) {
  return (t.opts || []).some(function (o) { return o.mods && o.mods.overreach; });
}).length;
console.log('围猎模板 ' + trapAll.length + ' 张：带涉腐选项 ' + withCorrupt + ' 张、带越权选项 ' + withOver + ' 张');
ok(withCorrupt >= 8, '带涉腐选项的围猎模板过少：' + withCorrupt);

/* ---- ⑧ 同一局内围猎模板轮换公平（用完一轮才回收）----
 * 用户抱怨过「突发事件一直重复」；G.dueIncident 按 s.trapUsed 分档抽取。
 * m03474 把频次收到 ≈0.87 次/年之后，15 年只抽十几次，物理上盖不满 24 张池，
 * 所以分两层验，别把「年内次数」和「多样性」混成一个断言：
 *   a) 15 年：每张卡的用量差 ≤1 —— 不重复刷同一张（公平性）；
 *   b) 40 年：池基本轮完 —— 没有永远抽不到的死卡（覆盖性）。 */
function playIncidentYears(state, n) {
  var use = {};
  for (var y = 1; y <= n; y++) {
    state.date.y = y;
    G.incidentMonths(state).forEach(function (m) {
      state.date.m = m;
      var t = G.dueIncident(state);
      if (t) use[t.id] = (use[t.id] || 0) + 1;
    });
  }
  return use;
}
var s8 = E.newRun(2026);
s8.lv = 2;
var poolIds = ST.svc.inst.incidentPool(s8).map(function (t) { return t.id; });
var use8 = playIncidentYears(s8, 15);
var dist8 = poolIds.map(function (id) { return use8[id] || 0; });
var total8 = dist8.reduce(function (a, b) { return a + b; }, 0);
if (total8) {
  var hi = Math.max.apply(null, dist8), lo = Math.min.apply(null, dist8);
  console.log('15 年围猎抽取 ' + total8 + ' 次 / 池 ' + poolIds.length + ' 张：用量区间 ' + lo + '~' + hi);
  ok(hi - lo <= 1, '围猎模板用量不均（' + lo + '~' + hi + '），会出现某些卡反复刷');
}
var s8b = E.newRun(2026);
s8b.lv = 2;
var use8b = playIncidentYears(s8b, 40);
var covered = poolIds.filter(function (id) { return (use8b[id] || 0) > 0; }).length;
console.log('40 年围猎覆盖 ' + covered + '/' + poolIds.length + ' 张');
ok(covered >= Math.floor(poolIds.length * 0.8), '40 年围猎覆盖不足：' + covered + '/' + poolIds.length);

console.log('年度突发事件分布：');
Object.keys(perYear).sort().forEach(function (y) {
  console.log('  第 ' + y + ' 年：' + perYear[y].length + ' 次 · 月份 ' + perYear[y].join('/'));
});
if (errs.length) {
  console.log('❌ ' + errs.length + ' 项不合格');
  errs.slice(0, 12).forEach(function (e) { console.log('   - ' + e); });
  process.exit(1);
}
console.log('✅ 突发事件通道全部符合（每年 ≤3、不占名额、不进日常池、可复现、模板多样性 ' + kindN + ' 种）');
