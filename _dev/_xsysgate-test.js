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

/* 2026-11-25 补挂 gov 口的 16 张（用户裁定）：民大→政府监督链、法院→政府司法建议等，
 * 接收方/整改主体是政府部门，不得再投给法检监/民大/委员会玩家。 */
var GOV_GATED = ['xsys.C1.a', 'xsys.C1.b', 'xsys.C1.c',
                 'xsys.P1.a', 'xsys.P1.b', 'xsys.P1.c',
                 'xsys.J2.a', 'xsys.J2.b', 'xsys.J2.c', 'xsys.J2.d',
                 'xsys.J2.e', 'xsys.J2.f', 'xsys.J2.g',
                 'xsys.X1.e', 'xsys.X1.f', 'xsys.D2.a'];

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

/* 2. 其余 xsys（crossAll 四方通用）仍对 gov 开放 */
test('gov 玩家仍收到 crossAll 四方通用事件（如欠薪案三方）', function () {
  var s = baseState({ post: { kind: 'staff', title: '主任科员',
    deptName: '潮阳市文化和旅游局财务科', band: 'city', sys: 'gov',
    org: { top: '潮阳市文化和旅游局', band: 'city' } } });
  var ids = pickIds(s);
  var open = ['xsys.X1.a', 'xsys.X1.b', 'xsys.X1.c', 'xsys.X1.d'];
  var present = open.filter(function (id) { return ids.indexOf(id) >= 0; });
  assert(present.length > 0, 'gov 玩家未收到任何 crossAll 四方通用事件');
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

/* 5.（2026-11-25 用户裁定回归）legal 玩家不得收到任何 gov 口专属事件——
 * 原始穿帮：法院科员收到 xsys.X1.f「民大审议意见，政府承办部门挑软的改」。 */
test('legal 玩家不出现任何 gov 口专属事件（含原始穿帮 X1.f）', function () {
  for (var lv = 1; lv <= 30; lv++) {
    var s = baseState({ lv: lv, post: { kind: 'staff', title: '科员',
      deptName: '人民法院', band: 'city', sys: 'court',
      org: { top: '人民法院', band: 'city' } } });
    var ids = pickIds(s);
    var hit = ids.filter(function (id) { return GOV_GATED.indexOf(id) >= 0; });
    assert(hit.length === 0, 'legal 玩家（lv' + lv + '）抽到 gov 口事件：' + hit.join(','));
  }
});

/* 6. npc / party 玩家同样不得收到 gov 口专属事件 */
test('npc/party 玩家不出现任何 gov 口专属事件', function () {
  [['民大常委会', 'npc', 'standing'], ['委员会办公室', 'party', 'office']].forEach(function (cfg) {
    for (var lv = 1; lv <= 30; lv++) {
      var s = baseState({ lv: lv, post: { kind: 'staff', title: '主任科员',
        deptName: cfg[0], band: 'city', sys: cfg[1],
        org: { top: cfg[0], band: 'city' } } });
      var ids = pickIds(s);
      var hit = ids.filter(function (id) { return GOV_GATED.indexOf(id) >= 0; });
      assert(hit.length === 0, cfg[1] + ' 玩家（lv' + lv + '）抽到 gov 口事件：' + hit.join(','));
    }
  });
});

/* 7. gov 玩家仍能收到补挂 gov 口的事件（闸不能过严） */
test('gov 玩家仍能收到 gov 口专属事件（如督办单/代表建议）', function () {
  var saw = false;
  for (var lv = 1; lv <= 30; lv++) {
    var s = baseState({ lv: lv, post: { kind: 'staff', title: '主任科员',
      deptName: '潮阳市文化和旅游局', band: 'city', sys: 'gov',
      org: { top: '潮阳市文化和旅游局', band: 'city' } } });
    var ids = pickIds(s);
    if (GOV_GATED.some(function (id) { return ids.indexOf(id) >= 0; })) { saw = true; break; }
  }
  assert(saw, 'gov 玩家未收到任何 gov 口专属事件（闸过严）');
});

var failed = results.filter(function (r) { return !r.ok; }).length;
results.forEach(function (r) {
  console.log((r.ok ? '  PASS  ' : '  FAIL  ') + r.name + (r.error ? ' :: ' + r.error : ''));
});
console.log('\n' + (results.length - failed) + '/' + results.length + ' checks passed');
process.exit(failed ? 1 : 0);
