/* _probe_resync.js —— 确认就职后当月事件整体刷新 探针（2026-11-17 用户口径）
 * 验证：
 *  A 开局基线：当月清单正常投放
 *  B 办结 2 件后触发调动择岗落地（OF.makePending + OF.apply，真服务层链路）
 *  C 落地后当月清单立即整组刷新：旧未办件全部消失、新件按新岗语境生成
 *  D 已办结凭据（me.done）保留拼回，不因重灌丢失
 *  E 重灌后 G.instances 全部可渲染（标题/正文非空、不炸）
 *  F 落地后 nextMonth 正常衔接（下月清单照常投放）
 *  G 多种子冒烟：办 2 件 → 落地 → 刷新断言 全过
 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst;
var OF = ST.svc.offers;
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }

function uidSet(me) {
  var out = {};
  ((me && me.items) || []).forEach(function (x) { if (x && x.uid) out[x.uid] = x.tplId; });
  return out;
}
function liveItems(s) {
  var me = s.monthEvents, done = {};
  ((me && me.done) || []).forEach(function (d) { done[d.uid || d.id] = 1; });
  return ((me && me.items) || []).filter(function (x) {
    return x && !done[x.uid];
  });
}
function markTwo(s) {
  var ins = G.instances(s).filter(function (x) { return x && !x.done && !x.chain; });
  var n = 0;
  for (var i = 0; i < ins.length && n < 2; i++) {
    if (G.markDone(s, ins[i].uid, 0)) n++;
  }
  return n;
}
function doApply(s) {
  var pend = OF.makePending(s, 'rotate') || OF.makePending(s, 'reuse') || OF.makePending(s, 'demote');
  if (!pend) return null;
  var before = s.post;
  var r = OF.apply(s, 0);
  return { pend: pend, r: r, beforeBand: before && before.band, afterBand: s.post && s.post.band };
}

/* ---------- A：开局基线 ---------- */
console.log('[A] 开局基线');
var s = E.newRun(6100); EN.accept(s);
var me0 = s.monthEvents;
ok(!!me0 && (me0.items || []).length >= 6, '开局当月清单已投放（' + ((me0 && me0.items) || []).length + ' 件）');
ok(me0.y === s.date.y && me0.m === s.date.m, '清单年月=当前年月');

/* ---------- B：办结 2 件 ---------- */
console.log('[B] 办结 2 件');
var doneN = markTwo(s);
ok(doneN === 2, '成功办结 2 件（实际 ' + doneN + '）');
var doneUid0 = (s.monthEvents.done || []).map(function (d) { return d.uid; });
ok(doneUid0.length === 2, 'done 凭据 2 条');

/* ---------- C/D/E：调动落地 → 当月整体刷新 ---------- */
console.log('[C] 调动择岗落地（rotate→reuse→demote 依次兜底）');
var oldItems = uidSet(s.monthEvents);
var oldLive = liveItems(s).map(function (x) { return x.uid; });
var res = doApply(s);
ok(!!res && !!res.r, '落地成功（type=' + (res && res.pend && res.pend.type) + '，band ' + res.beforeBand + '→' + res.afterBand + '）');
var me1 = s.monthEvents;
ok(!!me1 && me1.y === s.date.y && me1.m === s.date.m, '重灌后仍是当月清单');
var newItems = uidSet(me1);
var overlap = Object.keys(newItems).filter(function (u) { return oldItems[u]; });
ok(overlap.length === 0, '新旧当月清单 uid 零重叠（旧未办件全部随旧池作废）');
ok(liveItems(s).length >= 6, '新当月未办清单 ≥6 件（实际 ' + liveItems(s).length + '）');

console.log('[D] 已办凭据保留');
var kept = (me1.done || []).filter(function (d) { return doneUid0.indexOf(d.uid) >= 0; });
ok(kept.length === 2, '落地前办结的 2 条凭据仍在 done 中');

console.log('[E] 新清单全部可渲染');
var ins1 = G.instances(s);
ok(ins1.length === me1.items.length, 'instances 数与清单一致（' + ins1.length + '）');
ok(ins1.every(function (x) { return x && x.title && x.body; }), '每件 title/body 非空');
ok(!s._deferredIncidents, '审查顺延突发已作废（_deferredIncidents 清空）');

/* ---------- F：落地后下月衔接 ---------- */
console.log('[F] 落地后 nextMonth 衔接');
var nmOk = true;
try { E.nextMonth(s); } catch (e) { nmOk = false; console.log('  nextMonth 异常：', e.message); }
ok(nmOk, 'nextMonth 不抛异常');
ok(!!s.monthEvents && s.monthEvents.y === s.date.y && s.monthEvents.m === s.date.m, '下月清单已投放且年月对齐');
ok(liveItems(s).length >= 6, '下月未办清单 ≥6 件（实际 ' + liveItems(s).length + '）');

/* ---------- G：多种子冒烟 ---------- */
console.log('[G] 多种子冒烟（8 seed）');
var smokeFails = 0;
[6201, 6202, 6203, 6204, 6205, 6206, 6207, 6208].forEach(function (seed) {
  try {
    var t = E.newRun(seed); EN.accept(t);
    markTwo(t);
    var pre = liveItems(t).map(function (x) { return x.uid; }).join(',');
    var rr = doApply(t);
    if (!rr || !rr.r) { console.log('  ✗ seed ' + seed + '：无可用候选'); smokeFails++; return; }
    var post = liveItems(t).map(function (x) { return x.uid; }).join(',');
    if (pre === post) { console.log('  ✗ seed ' + seed + '：落地后清单未刷新'); smokeFails++; return; }
    if (liveItems(t).length < 6) { console.log('  ✗ seed ' + seed + '：刷新后不足 6 件'); smokeFails++; return; }
    var keepOk = (t.monthEvents.done || []).length >= 2;
    if (!keepOk) { console.log('  ✗ seed ' + seed + '：done 凭据丢失'); smokeFails++; return; }
    E.nextMonth(t);
    if (liveItems(t).length < 6) { console.log('  ✗ seed ' + seed + '：下月清单不足'); smokeFails++; return; }
    console.log('  ✓ seed ' + seed + '：刷新+凭据保留+下月衔接');
  } catch (e) {
    console.log('  ✗ seed ' + seed + ' 异常：' + e.message);
    smokeFails++;
  }
});
ok(smokeFails === 0, '8 seed 冒烟全过');

console.log('\n==== ' + (fails ? 'FAIL ' + fails : 'ALL PASS') + ' ====');
process.exit(fails ? 1 : 0);
