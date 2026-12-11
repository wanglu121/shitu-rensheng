#!/usr/bin/env node
/* _dev/_probe_canon.cjs —— 第三步「设定档」独立探针（玩家视角）。
 * 硬断言：
 *   1. 旧档兼容：无 canon 字段的存档可正常推进与展示，结构合法；
 *   2. 登记接口：四类池按需生成、词表内取值、重复调用幂等（重建稳定的前提）；
 *   3. 同 uid 稳定重建：同一存档重建同一事件，正文逐字一致（canon 在场也不漂移）；
 *   4. 槽位取值归属：subunit/org/project 槽的取值落在设定档登记池内；
 *   5. 实战触发：多局推进中，设定档确实被真实事件触发（非仅探针直调）；
 *   6. 调度不受扰：canon 启用前后，首月供给件数一致（且 ≥8）。
 * 用法: node _dev/_probe_canon.cjs [局数]
 */
'use strict';
var ST = require('./_loadall')();
var E = ST.rt.engine;
var inst = ST.svc.inst;
var RUNS = parseInt(process.argv[2] || '8', 10);
var fails = [];

function assert(cond, msg) { if (!cond) fails.push(msg); }
var byId = {};
ST.content.all().forEach(function (t) { if (t && t.id) byId[t.id] = t; });

function build(s, it) {
  var t = byId[it.tplId];
  if (!t) return null;
  return inst.build(t, s, it.uid, it.caseFacts ? { caseFacts: it.caseFacts } : null);
}

function checkCanonShape(s, tag) {
  var c = s.canon;
  if (!c) return;   /* 旧档兼容：未触发任何设定档槽位时允许缺省 */
  assert(c.v === 1 && typeof c.lines === 'object', tag + ': canon 结构非法');
  Object.keys(c.lines || {}).forEach(function (lk) {
    var ln = c.lines[lk];
    if (ln.projects) assert(ln.projects.length <= 4 && ln.projects.every(function (x) { return typeof x === 'string'; }),
      tag + '/' + lk + ': 项目池异常');
    if (ln.people) assert(ln.people.length <= 8 && ln.people.every(function (x) { return typeof x === 'string'; }),
      tag + '/' + lk + ': 人名池异常');
  });
  if (c.subunits) {
    assert(c.subunits.length <= 6, tag + ': 下属单位池超员');
    c.subunits.forEach(function (n) {
      assert(ST.content.names.subunit.indexOf(n) >= 0, tag + ': 下属单位 ' + n + ' 不在词表内');
    });
  }
  if (c.corps) {
    assert(c.corps.length <= 6, tag + ': 企业池超员');
    c.corps.forEach(function (n) {
      assert(ST.content.names.corp.indexOf(n) >= 0, tag + ': 企业 ' + n + ' 不在词表内');
    });
  }
}

/* —— 1：旧档兼容（无 canon 字段推进与展示不崩，结构合法）—— */
var seedBase = 888000;
var triggered = 0;
for (var run = 0; run < RUNS; run++) {
  var seed = (seedBase + run * 7919) >>> 0;
  var s = E.newRun(seed);
  delete s.canon;                       /* 模拟旧档 */
  var shown = 0;
  for (var m = 0; m < 24 && !s.over; m++) {
    E.nextMonth(s);
    ((s.monthEvents && s.monthEvents.items) || []).forEach(function (it) {
      if (build(s, it)) shown++;
    });
  }
  assert(shown > 0, 'run' + run + ': 未展示任何事件');
  checkCanonShape(s, 'run' + run);
  if (s.canon) triggered++;
}
assert(triggered >= Math.floor(RUNS / 2), '实战触发率过低：' + triggered + '/' + RUNS);

/* —— 2：登记接口（按需生成、词表内、幂等）—— */
(function () {
  var s = E.newRun(777003);
  delete s.canon;
  var line = inst.lineOf(s);
  var p1 = ST.content.canonProjects(s, line), p2 = ST.content.canonProjects(s, line);
  var people1 = ST.content.canonPeople(s, line), people2 = ST.content.canonPeople(s, line);
  var su1 = ST.content.canonSubunits(s), su2 = ST.content.canonSubunits(s);
  var co1 = ST.content.canonCorps(s), co2 = ST.content.canonCorps(s);
  assert(JSON.stringify(p1) === JSON.stringify(p2), '登记接口: 项目池不幂等');
  assert(JSON.stringify(people1) === JSON.stringify(people2), '登记接口: 人名池不幂等');
  assert(JSON.stringify(su1) === JSON.stringify(su2), '登记接口: 下属单位池不幂等');
  assert(JSON.stringify(co1) === JSON.stringify(co2), '登记接口: 企业池不幂等');
  if (p1) {
    assert(p1.length === 4, '登记接口: 项目池应为 4 个，实际 ' + p1.length);
    var words = { edu: 1, fin: 1, dev: 1, pub: 1 }[line] ? null : null;
    p1.forEach(function (n) { assert(typeof n === 'string' && n, '登记接口: 项目名非法'); });
  } else {
    assert(!{ edu: 1, fin: 1, dev: 1, pub: 1 }[line], '登记接口: 已铺词表条线应有项目池');
  }
  assert(people1.length === 8, '登记接口: 人名池应为 8 个，实际 ' + people1.length);
  assert(su1.length === 6, '登记接口: 下属单位池应为 6 个，实际 ' + su1.length);
  assert(co1.length === 6, '登记接口: 企业池应为 6 个，实际 ' + co1.length);
  checkCanonShape(s, '登记接口');
})();

/* —— 3：同 uid 稳定重建（canon 在场）—— */
(function () {
  var s = E.newRun(777001);
  for (var m = 0; m < 6 && !s.over; m++) {
    E.nextMonth(s);
    ((s.monthEvents && s.monthEvents.items) || []).forEach(function (it) { build(s, it); });
  }
  var checked = 0;
  ((s.monthEvents && s.monthEvents.items) || []).concat((s.pool || []).slice(0, 10)).forEach(function (it) {
    if (!byId[it.tplId]) return;
    var sc1 = build(s, it), sc2 = build(s, it);
    if (sc1 && sc2 && JSON.stringify(sc1) !== JSON.stringify(sc2)) fails.push('重建漂移: uid=' + it.uid);
    checked++;
  });
  if (!checked) fails.push('重建检查未覆盖任何事件');
})();

/* —— 4：槽位取值归属设定档 —— */
(function () {
  var s = E.newRun(777002);
  for (var m = 0; m < 3 && !s.over; m++) {
    E.nextMonth(s);
    ((s.monthEvents && s.monthEvents.items) || []).forEach(function (it) { build(s, it); });
  }
  ST.content.canonSubunits(s);
  ST.content.canonCorps(s);
  var canon = s.canon;
  assert(canon && canon.subunits && canon.subunits.length, '归属检查: 下属单位池为空');
  assert(canon && canon.corps && canon.corps.length, '归属检查: 企业池为空');
  var t = { id: 'probe-canon', slots: { a: { kind: 'subunit' }, b: { kind: 'org' } } };
  for (var i = 0; i < 12; i++) {
    var vals = inst.slotVals(t, s, 'probe-canon-' + i);
    assert(canon.subunits.indexOf(vals.a) >= 0, '归属检查: subunit 取值 ' + vals.a + ' 不在登记池');
    assert(canon.corps.indexOf(vals.b) >= 0, '归属检查: org 取值 ' + vals.b + ' 不在登记池');
  }
  /* 项目槽：仅当玩家条线铺了词表时检查归属 */
  var line = inst.lineOf(s);
  if ({ edu: 1, fin: 1, dev: 1, pub: 1 }[line] && canon.lines[line] && canon.lines[line].projects) {
    var t2 = { id: 'probe-canon-p', slots: { p: { kind: 'project' } } };
    for (var j = 0; j < 8; j++) {
      var v2 = inst.slotVals(t2, s, 'probe-canon-p-' + j);
      var bare = String(v2.p).replace(/项目$/, '');
      assert(canon.lines[line].projects.indexOf(bare) >= 0, '归属检查: project 取值 ' + v2.p + ' 不在登记池');
    }
  }
})();

/* —— 5：调度不受扰——canon 删除前后，首月供给件数一致 —— */
(function () {
  function firstMonth(seed) {
    var s = E.newRun(seed);
    delete s.canon;
    E.nextMonth(s);
    var n1 = (s.monthEvents && s.monthEvents.items || []).length;
    var s2 = E.newRun(seed);
    E.nextMonth(s2);
    var n2 = (s2.monthEvents && s2.monthEvents.items || []).length;
    return [n1, n2];
  }
  for (var sd = 5001; sd < 5011; sd++) {
    var r = firstMonth(sd);
    if (r[0] !== r[1]) fails.push('seed' + sd + ': canon 影响了供给件数 ' + r[0] + ' vs ' + r[1]);
    if (r[0] < 8) fails.push('seed' + sd + ': 首月不足 8 件 (' + r[0] + ')');
  }
})();

if (fails.length) {
  console.log('FAIL ' + fails.length + ' 项');
  fails.slice(0, 20).forEach(function (f) { console.log('  - ' + f); });
  process.exit(1);
}
console.log('设定档探针：全部通过（' + RUNS + ' 局旧档兼容，实战触发 ' + triggered + '/' + RUNS +
  '；登记幂等 + 重建稳定 + 槽位归属 + 调度不受扰）');
