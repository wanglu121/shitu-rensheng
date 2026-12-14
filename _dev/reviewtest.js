/* 审查→处分联动机制断言（用户 2026-11-11）
 * 用法：node _dev/reviewtest.js
 *   职级审查阈值 / 半年保底触发 / 审查不占突发位 /
 *   四档态度影响定档（拒不交代+1 / 推卸责任+1 / 部分交代0 / 全部交代-1）/
 *   无事路径 / 处分后廉洁风险大幅回落 / 审查与处分记录
 */
global.window = global;
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
var PUN = ST.svc.punish, RK = ST.cfg.effect.risk;

/* ---------- 1. 职级审查阈值 ---------- */
console.log('\n[1] 职级审查阈值');
ok(PUN.reviewAtOf({ lv: 0 }) === RK.reviewAt[0], 'lv0 取阈值首档', PUN.reviewAtOf({ lv: 0 }));
ok(PUN.reviewAtOf({ lv: 0 }) > PUN.reviewAtOf({ lv: 5 }), '职级越高阈值越低（盯得越紧）');
ok(PUN.reviewAtOf({ lv: 99 }) === RK.reviewAt[RK.reviewAt.length - 1], '越界夹取末位');
ok(RK.reviewFloorMonths === 6, '半年保底');

/* ---------- 2. 触发：半年保底 / 达线概率 / 开局不触发 ---------- */
console.log('\n[2] 触发节奏');
var s2 = ST.rt.engine.newRun(1, {});
ok(!s2.pendingReview, '开局首月不触发审查');
/* 半年保底：新口径保底间隔随廉洁风险反向（floor=clamp(round(24-risk/2),6,24)）。
 * 低风险拉长、高风险缩短；「半年保底」= 风险≥36 时 floor 落到下限 6 个月。
 * 把 risk 拉到 40（floor=6），上次审查拨到 7 个月前，推进一个月必须触发。 */
s2.attrs.risk = 40;
s2._lastReviewAt = { y: s2.date.y - 1, m: s2.date.m + 7 };
s2.monthEvents = null;
ST.rt.engine.nextMonth(s2);
ok(!!s2.pendingReview, '距上次审查满半年(风险≥36→floor=6) → 保底触发', JSON.stringify(s2.pendingReview));
/* 互补断言：低风险拉长保底间隔——risk=0 时 floor=24，仅隔 7 个月不应触发 */
var s2b = ST.rt.engine.newRun(1, {});
s2b.attrs.risk = 0;
s2b._lastReviewAt = { y: s2b.date.y - 1, m: s2b.date.m + 7 };
s2b.monthEvents = null;
ST.rt.engine.nextMonth(s2b);
ok(!s2b.pendingReview, '低风险(risk=0→floor=24) 仅隔7个月不触发');
/* 达线概率：risk 拉满，同一局连续 12 个月每月判定一次
 * （'review' 流在同一 s 上逐月推进，骰值独立），统计触发次数 */
var fired = 0;
var s12 = ST.rt.engine.newRun(1, {});
for (var i = 0; i < 12; i++) {
  s12.attrs.risk = 95;                      /* lv0 阈值 72，远超 */
  s12._lastReviewAt = { y: s12.date.y, m: s12.date.m };   /* 上月刚审过，只看达线概率 */
  s12.monthEvents = null;
  ST.rt.engine.nextMonth(s12);
  if (s12.pendingReview) fired++;
  s12.pendingReview = null;                 /* 模拟玩家已处置，下月继续判定 */
}
ok(fired >= 2, '风险达职级阈值 → 高概率触发（12 个月中 ' + fired + ' 次达线触发）');
/* 处分期内不触发 */
var s3 = ST.rt.engine.newRun(1, {});
s3.punish = [{ key: 'warn', name: '警告', i: 0, y: s3.date.y, m: 1, periodYears: 1, endY: s3.date.y + 1, released: false }];
s3._lastReviewAt = { y: s3.date.y - 2, m: 1 };
s3.monthEvents = null;
ST.rt.engine.nextMonth(s3);
ok(!s3.pendingReview, '处分期内不叠加审查');

/* ---------- 3. 态度影响定档 ---------- */
console.log('\n[3] 四档态度影响处分结果');
/* 底数：reviewRisk=78（band1 一般）、主导性质 duty、廉洁风险值低于 bandAt 不干扰 */
function reviewWith(att, rr) {
  var s = ST.rt.engine.newRun(1, {});
  s.post.kind = 'staff';                        /* 非领导职务，不上浮 */
  s.attrs.risk = 40;
  ST.svc.punish.tagRisk(s, rr, 'duty');          /* 累线索 */
  if (rr >= 60) PUN.recordEvidence(s, { nature: 'duty', points: rr - 60,
    proven: true, mitigable: false }, 'review-test', '已核对的失职记录');
  s.pendingReview = { y: s.date.y, m: s.date.m, kind: 'evidence' };
  return PUN.resolveReview(s, att);
}
var rFull = reviewWith('full', 78);
var rPartial = reviewWith('partial', 78);
var rShift = reviewWith('shift', 78);
var rRefuse = reviewWith('refuse', 78);
ok(rFull.outcome !== 'expel' && rankIdx(rFull.outcome) <= rankIdx(rPartial.outcome),
  '全部交代不重于部分交代', rFull.outcome + ' vs ' + rPartial.outcome);
ok(rankIdx(rFull.outcome) < rankIdx(rShift.outcome) || rFull.outcome === 'none',
  '全部交代轻于推卸责任', rFull.outcome + ' vs ' + rShift.outcome);
ok(rankIdx(rRefuse.outcome) >= rankIdx(rPartial.outcome),
  '拒不交代不轻于部分交代（对抗组织审查）', rRefuse.outcome + ' vs ' + rPartial.outcome);
ok(rPartial.outcome === 'demerit', '部分交代 + band1 → 记过（基线不偏移）', rPartial.outcome);
function rankIdx(key) {
  return { none: -1, warn: 0, demerit: 1, major: 2, dismiss: 3, expel: 4 }[key] || 0;
}

/* ---------- 4. 无事路径与记录 ---------- */
console.log('\n[4] 无事路径与审查记录');
var r4 = reviewWith('partial', 30);
ok(r4.outcome === 'none', '线索不足（30<60）→ 无事', r4.outcome);
ok(r4.note && r4.note.length > 0, '无事也有结论文本');
var s4 = ST.rt.engine.newRun(1, {});
s4.attrs.risk = 40;
ST.svc.punish.tagRisk(s4, 30, 'duty');
s4.pendingReview = { y: s4.date.y, m: s4.date.m, kind: 'implicate', relName: '周某某' };
var r4b = PUN.resolveReview(s4, 'full');
ok(s4.reviewLog && s4.reviewLog.length === 1 && s4.reviewLog[0].kind === 'implicate',
  '审查记录入 reviewLog（含来源）');
ok(s4.docs && s4.docs.some(function (d) { return d.kind === '审查'; }),
  '审查结论文书保留（履历仅显示实际处分）');
ok(s4.pendingReview === null && s4._lastReviewAt, '处置后阻断解除、保底计时刷新');

/* ---------- 5. 处分后廉洁风险大幅回落 ---------- */
console.log('\n[5] 处分后风险清账');
var s5 = ST.rt.engine.newRun(1, {});
s5.post.kind = 'staff';
s5.attrs.risk = 50;                              /* 低于 bandAt=55，不触发顶风上浮 */
ST.svc.punish.tagRisk(s5, 78, 'duty');
PUN.recordEvidence(s5, { nature: 'duty', points: 18, proven: true, mitigable: false },
  'review-clear-test', '已核对的失职记录');
s5.pendingReview = { y: s5.date.y, m: s5.date.m, kind: 'evidence' };
var before = s5.attrs.risk;
var r5 = PUN.resolveReview(s5, 'partial');
ok(r5.outcome === 'demerit', '基线：部分交代 band1 → 记过', r5.outcome);
ok(s5.reviewRisk === 0, '审查带走线索：审查风险清零', s5.reviewRisk);
ok(s5.attrs.risk <= Math.round(before * 0.55 * 10) / 10 + 0.01 && s5.attrs.risk < before,
  '处分下达后廉洁风险大幅回落（×0.55）', before + ' → ' + s5.attrs.risk);
ok(s5.punish && s5.punish.length === 1 && s5.punish[0].fromReview === true,
  '处分记录 fromReview 留痕');
ok(ST.svc.punish.records(s5).length === 1, '处分记录永久留存可查');

/* ---------- 6. 轻情节 + 全部交代 → 无事（坦白从宽） ---------- */
console.log('\n[6] 坦白从宽');
var r6 = reviewWith('full', 82);                 /* band1 一般，full → band0 → 警告 */
ok(r6.outcome === 'warn', '一般情节 + 全部交代 → 降为警告', r6.outcome);
var r6b = reviewWith('refuse', 82);
ok(r6b.outcome === 'major', '同样情节拒不交代 → 记大过（态度就是代价）', r6b.outcome);

/* ---------- 7. 审查优先于突发：顺延机制 ----------
 * 2026-12-14 契约修正：顺延按模板暂存（uid 是月度编号，跨月无意义），
 * 且必须连当月条目一起撤下——旧实现只清队列、条目残留 items，
 * resolve 的必办拦截把普通卡全部静默挡死（用户录屏「点击无生效」根因）。 */
console.log('\n[7] 审查优先，突发顺延下月');
var s7 = ST.rt.engine.newRun(1, {});
s7.monthEvents = { y: 1, m: 5, items: [
  { uid: 't3', tplId: 'trap.C1.a', incident: true, required: true, noSlot: true },
  { uid: 't5', tplId: 'trap.C4.b', incident: true, required: true, noSlot: true },
  { uid: 'r1', tplId: 'fin.x1.a' }
], done: [], incidentQueue: ['t3', 't5'] };
var tplA = s7.monthEvents.items[0].tplId, tplB = s7.monthEvents.items[1].tplId;
var dn = ST.svc.gen.deferIncidents(s7);
ok(dn === 2 && s7.monthEvents.incidentQueue.length === 0, '处置审查时当月突发全部顺延（队列清空）', dn);
ok(Array.isArray(s7._deferredIncidents) && s7._deferredIncidents.length === 2 &&
  s7._deferredIncidents.indexOf(tplA) >= 0 && s7._deferredIncidents.indexOf(tplB) >= 0,
  '顺延项按模板暂存 _deferredIncidents', JSON.stringify(s7._deferredIncidents));
ok(!s7.monthEvents.items.some(function (it) { return it.incident; }),
  '顺延的突发条目已从当月 items 撤下（不再挡普通卡）');
ok(s7.monthEvents.items.some(function (it) { return it.uid === 'r1'; }),
  '普通卡条目不受影响');
/* 撤下后普通卡可正常办理（软锁回归断言） */
var G7 = ST.svc.gen;
var reg7 = G7.instances(s7).filter(function (ev) {
  return !ev.incident && !ev.done && !ev.required && !ev.chain && !ev.follow && !ev.derived;
})[0];
if (reg7) {
  var rec7 = G7.resolve(s7, reg7.uid, 0);
  ok(!!rec7, '顺延后普通卡可正常办理（旧版此处静默返回 null）');
}
/* 下月重新上台：按模板重建条目并入队列前部 */
s7.monthEvents = { y: 1, m: 6, items: [], done: [], incidentQueue: ['t9'] };
var rn = G7.reinstateDeferredIncidents(s7);
ok(rn === 2 && s7._deferredIncidents === null, '下月顺延突发重新上台并清空暂存', rn);
ok(s7.monthEvents.incidentQueue.length === 3 &&
  s7.monthEvents.incidentQueue[2] === 't9',
  '重新上台的突发并入队列前部', JSON.stringify(s7.monthEvents.incidentQueue));
ok(s7.monthEvents.items.filter(function (it) { return it.incident; }).length === 2,
  '重新上台的突发条目带完整标记（incident/required/noSlot）');
/* 已处置的不顺延 */
var s7b = ST.rt.engine.newRun(1, {});
s7b.monthEvents = { y: 1, m: 5, items: [
  { uid: 't3', tplId: 'trap.C1.a', incident: true, required: true, noSlot: true },
  { uid: 't5', tplId: 'trap.C4.b', incident: true, required: true, noSlot: true }
], done: [{ uid: 't3' }], incidentQueue: ['t3', 't5'] };
var dn2 = ST.svc.gen.deferIncidents(s7b);
ok(dn2 === 1 && s7b._deferredIncidents.join(',') === 'trap.C4.b', '已处置的突发不顺延，只顺延未处置的');
ok(!s7b.monthEvents.items.some(function (it) { return it.uid === 't5'; }),
  '已处置的突发条目保留（在 done 里，不产生孤儿）');

console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
process.exit(fail ? 1 : 0);
