/* 2026-11-13 回归：xsys 系统专属闸（sysGate）
 * 原则：跨系统协作事件里，凡是玩家必须是某系统口 operative 的（监委线索、法检量刑、
 * 政法协调、民大选举差票等），只能投放给该口玩家；玩家部门作为接收/协办方的
 * 仍对所有条线开放。避免「文旅局财务科撞上纪检监察」。
 *
 *   gov 玩家 → 不得出现任何 sysGate 命中的事件（村级联络员直报/量刑建议/退回补充调查等）
 *   party 玩家 → 至少能收到 sysGate=['party'] 的事件
 */
'use strict';
var path = require('path');
var load = require('./_loadall.js');
var ST = load();
var INST = ST.svc.inst;
var TPLS = ST.content.templates;

var GATED = ['xsys.C1.d', 'xsys.J1.a', 'xsys.J1.b', 'xsys.J1.c', 'xsys.J1.d',
             'xsys.J3.a', 'xsys.J3.b', 'xsys.J3.c', 'xsys.J3.d',
             'xsys.P1.d', 'xsys.P1.e', 'xsys.D1.a'];

function baseState(over) {
  var s = {
    date: { y: 1, m: 1 }, lv: 1,
    post: { kind: 'staff', title: '主任科员', deptName: '某部门', band: 'city',
            sys: 'gov', org: { top: '某部门', band: 'city' } },
    evPlayed: {}, evSkip: {}, evLast: {}, evShow: {}, fpShow: {}, fpRun: {}
  };
  for (var k in over) if (over.hasOwnProperty(k)) {
    if (k === 'post') for (var p in over.post) s.post[p] = over.post[p];
    else s[k] = over[k];
  }
  return s;
}

function pickIds(s) {
  return INST.pickable(s, TPLS).map(function (t) { return t.id; });
}

var results = [];
function test(name, fn) {
  try { fn(); results.push({ name: name, ok: true }); }
  catch (e) { results.push({ name: name, ok: false, error: e.message }); }
}
function assert(c, m) { if (!c) throw new Error(m); }

/* 1. gov 玩家（文旅局财务科）绝不应抽到任何 sysGate 事件 */
test('gov 玩家不出现任何 sysGate 系统专属事件', function () {
  var s = baseState({ post: { kind: 'staff', title: '主任科员',
    deptName: '潮阳市文化和旅游局财务科', band: 'city', sys: 'gov',
    org: { top: '潮阳市文化和旅游局', band: 'city' } } });
  var ids = pickIds(s);
  var hit = ids.filter(function (id) { return GATED.indexOf(id) >= 0; });
  assert(hit.length === 0, 'gov 玩家抽到系统专属事件：' + hit.join(','));
});

/* 2. 其余 xsys（无 sysGate，玩家部门为接收/协办方）仍对 gov 开放 */
test('gov 玩家仍收到无 sysGate 的跨系统事件（如督办单/代表建议/司法建议）', function () {
  var s = baseState({ post: { kind: 'staff', title: '主任科员',
    deptName: '潮阳市文化和旅游局财务科', band: 'city', sys: 'gov',
    org: { top: '潮阳市文化和旅游局', band: 'city' } } });
  var ids = pickIds(s);
  var open = ['xsys.C1.a', 'xsys.P1.a', 'xsys.J2.a', 'xsys.J2.b', 'xsys.X1.a'];
  var present = open.filter(function (id) { return ids.indexOf(id) >= 0; });
  assert(present.length > 0, 'gov 玩家未收到任何无门槛跨系统事件');
});

/* 3. party 玩家（监察院）应能收到 sysGate=['party'] 的系统专属事件 */
test('party 玩家（监察院）能收到 sysGate=party 事件（如村级联络员直报）', function () {
  var sawParty = false;
  for (var lv = 1; lv <= 30; lv++) {
    var s = baseState({ lv: lv, post: { kind: 'staff', title: '主任科员',
      deptName: '监察院', band: 'city', sys: 'supervisory',
      org: { top: '监察院', band: 'city' } } });
    var ids = pickIds(s);
    if (GATED.some(function (id) { return ids.indexOf(id) >= 0; })) { sawParty = true; break; }
  }
  assert(sawParty, 'party 玩家未收到任何系统专属事件（闸过严）');
});

/* 4. legal 玩家（法院/检察院）应能收到 sysGate=['legal'] 的事件 */
test('legal 玩家能收到 sysGate=legal 事件（如量刑建议/抗诉调卷）', function () {
  var sawLegal = false;
  for (var lv = 1; lv <= 30; lv++) {
    var s = baseState({ lv: lv, post: { kind: 'staff', title: '科员',
      deptName: '人民法院', band: 'city', sys: 'court',
      org: { top: '人民法院', band: 'city' } } });
    var ids = pickIds(s);
    if (['xsys.J1.a', 'xsys.J1.b', 'xsys.J1.c', 'xsys.J1.d'].some(function (id) { return ids.indexOf(id) >= 0; })) {
      sawLegal = true; break;
    }
  }
  assert(sawLegal, 'legal 玩家未收到任何 legal 专属事件（闸过严）');
});

var failed = results.filter(function (r) { return !r.ok; }).length;
results.forEach(function (r) {
  console.log((r.ok ? '  PASS  ' : '  FAIL  ') + r.name + (r.error ? ' :: ' + r.error : ''));
});
console.log('\n' + (results.length - failed) + '/' + results.length + ' checks passed');
process.exit(failed ? 1 : 0);
