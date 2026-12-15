'use strict';
/* 复现探针：审查处置后 deferIncidents 清空 incidentQueue，但突发事项仍留在
 * me.items —— resolve 的 required 拦截把普通卡全部挡掉，而 UI 三把锁全不亮。 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish, EV = ST.view.events;
var assert = require('node:assert/strict');

/* 找一个能出突发的种子：跑到出突发的月份为止 */
function findIncidentMonth(seed) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  for (var m = 0; m < 60; m++) {
    if (s.over) return null;
    while (s.pendingOffer) { if (!E.resolvePending(s, 'best')) break; }
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.over) return null;
    EV.autoPlay(s, 'good');
    E.nextMonth(s);
    if (s.monthEvents && s.monthEvents.incidentQueue && s.monthEvents.incidentQueue.length) return s;
  }
  return null;
}

var s = null, seed = 1000;
while (!s && seed < 1000 + 40 * 7919) { seed += 7919; s = findIncidentMonth(seed); }
assert.ok(s, '找到带突发的月份');
console.log('种子 ' + seed + '，' + s.date.y + '-' + s.date.m + ' 出现突发，队列=' +
  JSON.stringify(s.monthEvents.incidentQueue));

/* 本月再办一件普通卡（模拟录屏里的「已办 1/4」后续卡） */
var regular = G.instances(s).filter(function (ev) { return !ev.incident && !ev.required; })[0];
if (regular) {
  var rec = G.resolve(s, regular.uid, 0);
  console.log('突发未清时办普通卡: ' + (rec ? 'OK（预期，突发未清应先办突发）' : 'null'));
}
/* 先把突发办掉，恢复到可办普通卡的状态 */
var inc = G.instances(s).filter(function (ev) { return ev.incident; })[0];
assert.ok(inc, '突发实例存在');
var incRec = G.resolve(s, inc.uid, 0);
assert.ok(incRec, '突发可正常办结');
console.log('突发办结 OK');

/* 再办一件普通卡，确认此时一切正常 */
var reg2 = G.instances(s).filter(function (ev) { return !ev.incident && !ev.done; })[0];
if (reg2) {
  var r2 = G.resolve(s, reg2.uid, 0);
  console.log('清完突发后办普通卡: ' + (r2 ? 'OK' : 'null（异常）'));
}

/* 重新进一个月，制造「突发已弹未办 + 审查处置」场景 */
var s2 = null, seed2 = seed;
function findBoth(seed0) {
  for (var sd = seed0; sd < seed0 + 40 * 7919; sd += 7919) {
    var t = E.newRun(sd, {});
    ST.svc.entry.accept(t);
    for (var m = 0; m < 60; m++) {
      if (t.over) break;
      while (t.pendingOffer) { if (!E.resolvePending(t, 'best')) break; }
      if (t.pendingReview) PUN.resolveReview(t, 'full');
      if (t.over) break;
      EV.autoPlay(t, 'good');
      E.nextMonth(t);
      if (t.monthEvents && t.monthEvents.incidentQueue && t.monthEvents.incidentQueue.length &&
          t.monthEvents.incidentShown === false) return t;
    }
  }
  return null;
}
s2 = findBoth(3000);
if (s2) {
  console.log('\n场景二：' + s2.date.y + '-' + s2.date.m + ' 突发未弹出，队列=' +
    JSON.stringify(s2.monthEvents.incidentQueue));
  /* 模拟：本月中途审查弹起并处置 → deferIncidents 顺延突发 */
  s2.pendingReview = s2.pendingReview || { evidenceIds: [] };
  /* 直接调 deferIncidents（openReview 处置后就是这么调的） */
  var n = G.deferIncidents(s2);
  console.log('deferIncidents 顺延 ' + n + ' 件，队列现在=' +
    JSON.stringify(s2.monthEvents.incidentQueue) +
    '，items 里残留突发=' + s2.monthEvents.items.filter(function (it) { return it.incident; }).length);

  /* UI 视角：三把锁 */
  console.log('UI requiredLeft=' + EV.requiredLeft(s2) +
    ' incidentPending=' + EV.incidentPending(s2) +
    ' pendingReview=' + !!s2.pendingReview +
    ' slotsLeft=' + G.slotsLeft(s2));

  /* 玩家视角：点普通卡的选项（排除必办/链/后续/派生——这些不受拦截） */
  var reg3 = G.instances(s2).filter(function (ev) {
    return !ev.incident && !ev.done && !ev.required && !ev.chain && !ev.follow && !ev.derived;
  })[0];
  assert.ok(reg3, '普通卡存在');
  var r3 = G.resolve(s2, reg3.uid, 0);
  console.log('审查处置后点普通卡: ' + (r3 ? 'OK' : 'null ←【点击无效复现】'));
  if (!r3) {
    var blockers = G.instances(s2).filter(function (ins) { return ins.required && !ins.done; });
    console.log('拦截者: ' + JSON.stringify(blockers.map(function (b) {
      return { uid: b.uid, tplId: b.tplId, incident: !!b.incident };
    })));
  }
} else {
  console.log('\n未找到「突发未弹」种子，改用直接构造');
}

/* 场景三：老档修复——构造孤儿突发状态，走读档 prepare()，验证重新入队 */
console.log('\n场景三：老档孤儿突发读档修复');
var s3 = E.newRun(5001, {});
ST.svc.entry.accept(s3);
for (var m3 = 0; m3 < 60; m3++) {
  if (s3.over) break;
  while (s3.pendingOffer) { if (!E.resolvePending(s3, 'best')) break; }
  if (s3.pendingReview) PUN.resolveReview(s3, 'full');
  if (s3.over) break;
  EV.autoPlay(s3, 'good');
  E.nextMonth(s3);
  if (s3.monthEvents && s3.monthEvents.incidentQueue && s3.monthEvents.incidentQueue.length) break;
}
if (s3.monthEvents && s3.monthEvents.incidentQueue && s3.monthEvents.incidentQueue.length) {
  /* 复刻旧 bug：只清队列、条目残留 */
  var orphan = s3.monthEvents.incidentQueue[0];
  s3.monthEvents.incidentQueue = [];
  var before3 = G.resolve(s3, G.instances(s3).filter(function (ev) {
    return !ev.incident && !ev.done && !ev.required && !ev.chain && !ev.follow && !ev.derived;
  })[0].uid, 0);
  console.log('修复前点普通卡: ' + (before3 ? 'OK' : 'null（旧 bug 状态）'));
  /* 模拟存档往返 + 读档 prepare */
  var saved = JSON.parse(JSON.stringify(s3));
  var LS3 = {};
  Object.defineProperty(global, 'localStorage', {
    value: {
      getItem: function (k) { return k in LS3 ? LS3[k] : null; },
      setItem: function (k, v) { LS3[k] = String(v); },
      removeItem: function (k) { delete LS3[k]; }
    }, configurable: true
  });
  var prepared = null;
  try {
    ST.rt.save.slotWrite(saved, 8);
    prepared = ST.rt.save.slotRead(8);
    ST.rt.save.slotRemove(8);
  } catch (e3) { console.log('存档往返失败: ' + e3.message); }
  console.log('读档后队列=' + JSON.stringify(prepared.monthEvents.incidentQueue));
  var inc3 = G.instances(prepared).filter(function (ev) { return ev.incident; })[0];
  var rec3 = inc3 ? G.resolve(prepared, inc3.uid, 0) : null;
  console.log('修复后突发可处置: ' + (rec3 ? 'OK' : 'null'));
  var reg4 = G.instances(prepared).filter(function (ev) {
    return !ev.incident && !ev.done && !ev.required && !ev.chain && !ev.follow && !ev.derived;
  })[0];
  var rec4 = reg4 ? G.resolve(prepared, reg4.uid, 0) : null;
  console.log('处置突发后普通卡: ' + (rec4 ? 'OK（软锁解除）' : 'null'));
} else {
  console.log('未找到突发月份，跳过');
}
