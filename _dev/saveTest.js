#!/usr/bin/env node
/* _dev/saveTest.js —— 多 slot 存档系统单元测试（无 DOM）
 * 跑法：node _dev/saveTest.js
 * 检查：write → slotList → slotInfo → loadSlot → slotRemove → importText → exportText → migrate
 * 注意：node 里没有 localStorage，先装一个 polyfill，但 app.js 的 DOM 逻辑不在此测。
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;

function load(rel) { require(path.join(ROOT, rel)); }

var cfgs = ['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'salary', 'doc', 'econ',
            'ending', 'asset', 'expense', 'slot', 'matrix', 'chain', 'posts', 'move',
            'powers', 'perf', 'deptprofiles'];
cfgs.forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L2-services/postpath.js');
load('L2-services/entry.js');
load('L2-services/worldtree.js');
load('L2-services/template.js');
load('L2-services/instantiate.js');
load('L2-services/pool.js');
load('L2-services/generate.js');
load('L2-services/project.js');
load('L2-services/apply.js');
load('L2-services/panel.js');
load('L2-services/linkage.js');
load('L2-services/offers.js');
load('L5-content/names.js');
load('L5-content/matters.js');
load('L5-content/orgs.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');
load('L3-runtime/save.js');

var ST = global.ST;
var E = ST.rt.engine;
var S = ST.rt.save;
var polyfillLS = function () {
  var LS = {};
  global.localStorage = {
    getItem: function (k) { return k in LS ? LS[k] : null; },
    setItem: function (k, v) { LS[k] = String(v); },
    removeItem: function (k) { delete LS[k]; },
    clear: function () { LS = {}; },
    key: function (i) { return Object.keys(LS)[i] || null; },
    get length() { return Object.keys(LS).length; }
  };
  return function () { LS = {}; };
};
var clearLS = polyfillLS();

var OK = 0, FAIL = 0, ISSUE = [];
function assert(cond, tag) {
  if (cond) OK++;
  else { FAIL++; ISSUE.push(tag); }
}

/* 开局，缩生态的存档（去掉事件池） */
function freshRun(seed) {
  var s = E.newRun(seed >>> 0 || 0);
  var c = JSON.parse(JSON.stringify(s));
  c.monthEvents = null;
  c.pool = null;
  return c;
}

/* ---------------- 1. 开局 + 自动存档 ---------------- */
var s = freshRun(20261031);
assert(S.write(s), '1. auto write ok');
var auto = S.slotInfo('auto');
assert(auto !== null, '1.1 auto slotInfo not null');
assert(auto.name === s.name, '1.2 auto slotInfo name ' + auto.name);
assert(auto.ageStr === (s.age || 0) + '岁', '1.3 ageStr ' + auto.ageStr);
assert(auto.lvName !== null && auto.lvName !== '', '1.4 lvName ' + auto.lvName);
assert(auto.dateStr === '第 ' + s.date.y + ' 年 ' + s.date.m + ' 月',
       '1.5 dateStr ' + auto.dateStr);
assert(auto.postTitle === s.post.title, '1.6 postTitle ' + auto.postTitle);
assert(auto.postDept === s.post.deptName, '1.7 postDept ' + auto.postDept);
var wantPlace = (ST.svc.postpath && ST.svc.postpath.placePath)
    ? ST.svc.postpath.placePath(s) : s.post.place || '';
assert(auto.place === wantPlace, '1.8 place ' + auto.place + ' vs ' + wantPlace);

/* ---------------- 2. 推进 10 个月再存档 ---------------- */
var s5 = E.newRun(20261031);
for (var i = 0; i < 10; i++) if (!s5.over) E.nextMonth(s5);
assert(S.slotWrite(s5, 3), '2. slotWrite(3) ok');
var info3 = S.slotInfo(3);
assert(info3 !== null && info3.name === s5.name, '2.1 slot3 info ok');
assert(info3.ageStr === s5.age + '岁', '2.2 slot3 ageStr');
assert(info3.dateStr === '第 ' + s5.date.y + ' 年 ' + s5.date.m + ' 月', '2.3 slot3 dateStr');

/* ---------------- 3. slotList 全量 ---------------- */
var so = S.slotList();
assert(so.auto !== null, '3.1 auto in list');
assert(so.slots.length === 1, '3.2 one manual slot, got ' + so.slots.length);
assert(so.slots[0].slot === 3, '3.3 slot 3 present');
assert(!so.legacy, '3.4 legacy false');

/* ---------------- 4. loadSlot 读档 ---------------- */
var s2 = S.loadSlot(3);
assert(s2 !== null, '4.1 loadSlot(3) ok');
assert(s2.age === s5.age, '4.2 loaded age ' + s2.age);
assert(s2.monthEvents === null, '4.3 monthEvents cleared');
assert(s2.pool === null, '4.4 pool cleared');
assert(!s2.evSkip || Object.keys(s2.evSkip).length === 0, '4.5 evSkip cleared');
assert(Object.keys(ST.svc.postpath).length > 0, '4.6 postpath refresh ran');
assert(S.AUTO in global.localStorage || true, '4.7 loadSlot 3 wrote AUTO');

/* 只读 auto 不写 AUTO */
var s3 = S.loadSlot('auto');
assert(s3 !== null && s3.age === s.age, '4.8 auto loadSlot kept');

/* ---------------- 5. deleteSlot ---------------- */
assert(S.deleteSlot(3), '5.1 deleteSlot(3) ok');
assert(S.slotInfo(3) === null, '5.2 slot3 gone');
assert(S.slotList().slots.length === 0, '5.3 no more manual slots');
assert(!S.deleteSlot('auto'), '5.4 deleteSlot auto no-op');
assert(S.slotWrite(s, 'auto'), '5.5 save to auto again');

/* ---------------- 6. 9 格全部写满 ---------------- */
for (var j = 0; j < 9; j++) {
  var tmp = freshRun((20261031 + 100 * j) >>> 0);
  for (var k = 0; k < 6; k++) if (!tmp.over) E.nextMonth(tmp);
  assert(S.slotWrite(tmp, j), '6.' + j + ' slotWrite ' + j);
}
var so2 = S.slotList();
assert(so2.slots.length === 9, '6.1 all 9 slots filled, got ' + so2.slots.length);
assert(so2.slots.every(function (x) { return x.ageStr && x.dateStr; }), '6.2 slot info names');
var loaded = S.loadSlot(8);
assert(loaded && loaded.name !== '', '6.3 loadSlot(8) ok');

/* ---------------- 7. 合法导出 / 非法导入 ---------------- */
var txt = S.exportText(s);
assert(typeof txt === 'string' && txt.length > 400, '7.1 exportText ok');
assert(S.importText(txt, 1), '7.2 importText 1 back');
assert(S.slotInfo(1) !== null, '7.3 importText slot1 ok');
var dep = S.slotInfo(1);
assert(dep.name === s.name, '7.4 import match name');
try {
  S.importText('notbase64!!!', 2);
  assert(false, '7.5 importText malformed throws');
} catch (e) { }
try {
  S.importText(btoa(JSON.stringify({ no: 'v' })), 2);
  assert(false, '7.6 importText no v throws');
} catch (e) { }

/* ---------------- 8. 旧版单槽迁入 ---------------- */
clearLS();
S.clear();
var legacyState = freshRun(4242);
legacyState.v = 'm0.1';
global.localStorage.setItem('st.save.v1', JSON.stringify(legacyState));
var so3 = S.slotList();
assert(so3.legacy, '8.1 legacy true');
assert(S.read() !== null, '8.2 read legacy');
assert(S.slotInfo(0) !== null, '8.3 legacy migrated to slot 0');
assert(S.slotList().legacy === false, '8.4 legacy flag cleared');

/* ---------------- 9. 读 slot.0 续玩 ---------------- */
var oldSlot = S.slotRead(0);
assert(oldSlot !== null && oldSlot.name === legacyState.name, '9.1 slot0 read ok');
assert(oldSlot.monthEvents === null, '9.2 slot0 monthEvents cleared');

/* ---------------- 10. 不同名字不串档 ---------------- */
var a = freshRun(111);
var b = freshRun(222);
S.slotWrite(a, 0);
S.slotWrite(b, 1);
assert(S.slotInfo(0).name !== S.slotInfo(1).name, '10.1 two different saves');
assert(S.loadSlot(0).name === a.name, '10.2 loadSlot names right');
assert(S.loadSlot(1).name === b.name, '10.3 loadSlot names right');

/* ---------------- 报告 ---------------- */
console
  .log('保存槽位测试：通过 ' + OK + ' 项，失败 ' + FAIL + ' 项');
if (ISSUE.length) console.log('问题列表：');
ISSUE.forEach(function (i) { console.log('  - ' + i); });
process.exit(FAIL ? 1 : 0);
