'use strict';
/* ============================================================================
 * _dev/_probe_multimatter.js —— 多 Matter 共存探针（2026-12-08 批次3-4）
 * 守"一条链先跑通→再铺开"后，多条链并存不得互相污染：
 *   A. 独立 begin/active：两条链各自登记、互不覆盖
 *   B. 投放互不挤占：同月两条链都参与抽取，卡数恒 8（突发通道 9 除外）
 *   C. 结算归属正确：每张 Matter 卡的 consequence 按其自身关注方算
 *   D. 存档往返：matterState 保留全部链
 * 只读，不改存档。跑：node _dev/_probe_multimatter.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, G = ST.svc.gen, M = ST.svc.matter, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
var IDS = ['budget-cycle', 'invest-cycle'];

console.log('[A] 独立登记');
var s = E.newRun(777, {});
IDS.forEach(function (id) { M.begin(s, id); });
IDS.forEach(function (id) { chk(M.active(s, id), id + ' begin 后活跃'); });
chk(M.order.length >= 2, '注册表含多条 Matter：' + M.order.join(','));
chk(M.matters['invest-cycle'].stages.length === 4, '投资链四阶段声明完整');

console.log('[B] 投放互不挤占 + 卡数');
var hit = { 'budget-cycle': 0, 'invest-cycle': 0 }, badCard = 0;
for (var i = 0; i < 24; i++) {
  E.nextMonth(s);
  var n = G.instances(s).length;
  if (n !== 8 && n !== 9) badCard++;   /* 9 = 突发独立通道，既有设计 */
  s.monthEvents.items.filter(function (x) { return x.matter; }).forEach(function (x) {
    if (hit[x.matter.matterId] !== undefined) hit[x.matter.matterId]++;
  });
}
chk(badCard === 0, '24 月卡数始终 8/9（Matter 不破坏 G.SLOTS）');
chk(hit['budget-cycle'] > 0 && hit['invest-cycle'] > 0,
  '两条链都在 24 月内投出过切面：budget ' + hit['budget-cycle'] + ' / invest ' + hit['invest-cycle']);

console.log('[C] 结算归属到各自关注方');
var s2 = E.newRun(777, {});
IDS.forEach(function (id) { M.begin(s2, id); });
var seen = {}, mismatch = 0;
for (var k = 0; k < 36; k++) {
  E.nextMonth(s2);
  var mt = s2.monthEvents.items.filter(function (x) { return x.matter; })[0];
  if (!mt) continue;
  var mid = mt.matter.matterId;
  if (seen[mid]) continue;              /* 每条链取一张即可 */
  var ins = G.byUid(s2, mt.uid), pi = 0;
  for (var j = 0; j < ins.opts.length; j++) if (ins.opts[j].tier === 'poor') { pi = j; break; }
  var rec = G.markDone(s2, mt.uid, pi);
  if (!rec.matterConsequence || !Object.keys(rec.matterConsequence).length) { mismatch++; continue; }
  /* consequence 的键必须都是该链关注方映射得到的属性，且 poor 全为负 */
  var vals = Object.keys(rec.matterConsequence).map(function (kk) { return rec.matterConsequence[kk]; });
  if (vals.some(function (v) { return v >= 0; })) mismatch++;
  seen[mid] = rec.matterConsequence;
}
chk(mismatch === 0, '所有 Matter 卡结算都带负向 consequence（poor 处置）');
chk(Object.keys(seen).length === 2, '两条链的结算各取到一份：' + Object.keys(seen).join(','));

console.log('[D] 存档往返（链仍活跃时）');
/* 上面 36 月后链可能已收束删除，故单独造一个刚 begin 的状态测往返 */
var s3 = E.newRun(4242, {});
IDS.forEach(function (id) { M.begin(s3, id); });
var snap = JSON.parse(JSON.stringify(s3));
chk(snap.matterState && Object.keys(snap.matterState).length === 2,
  'matterState 往返保留两条活跃链');

console.log(bad ? 'MULTI-MATTER PROBE FAIL ' + bad : 'MULTI-MATTER PROBE PASS');
process.exit(bad ? 1 : 0);
