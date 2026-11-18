/* _probe_follow.js —— 选择驱动后续 + 决策类控频 探针（2026-11-17 用户口径）
 * 验证：
 *  A follow 线模板已加载且不进日常池（pickable 抽不到）
 *  B 办结「两个方案/领导关注」类事务 → followQueue 入队（档位决定走向）
 *  C 走真 nextMonth：下月台面上真的出现 follow 卡（标题带 subject、正文带上情前缀）
 *  D 第二环：执行遇阻力没办好 → 分管领导听汇报；落实得好 → 做法被上级注意到；ring2 办结即收束
 *  E 控频：决策类场景冷却 6 个月 + 同场景整局 ≤3 次
 *  F 事务形态档案（arc）：全库按 链/衍生后果/有后续/可恶化/一次办结 区分统计
 *  G 形态扩建：突发→inc 善后链 / 违纪→disc 函询链 / 越权→ovr 纠正链 / 重点→key 督查链
 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst, PL = ST.svc.pool;
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }

var all = ST.content.all();
console.log('模板总数', all.length);

/* ---------- A：follow 线加载与日常池隔离 ---------- */
(function () {
  console.log('[A] follow 线加载与隔离');
  var flw = all.filter(function (t) { return (t.line || '') === 'follow'; });
  ok(flw.length === 31, 'follow 线 31 张模板（实际 ' + flw.length + '）');
  var s = E.newRun(5100); EN.accept(s);
  var pick = I.pickable(s, all);
  ok(pick.every(function (t) { return (t.line || '') !== 'follow'; }), '日常池抽不到 follow 线');
  ok(pick.every(function (t) { return (t.line || '') !== 'derive'; }), '日常池抽不到 derive 线');
  ok(!!G.followTplOf({ kind: 'pick' }) && !!G.followTplOf({ kind: 'exec' }) &&
     !!G.followTplOf({ kind: 'esc' }) && !!G.followTplOf({ kind: 'good' }) &&
     !!G.followTplOf({ kind: 'inc' }) && !!G.followTplOf({ kind: 'incBad' }) &&
     !!G.followTplOf({ kind: 'incGood' }) && !!G.followTplOf({ kind: 'disc' }) &&
     !!G.followTplOf({ kind: 'discOk' }) && !!G.followTplOf({ kind: 'discBad' }) &&
     !!G.followTplOf({ kind: 'ovr' }) && !!G.followTplOf({ kind: 'ovrBad' }) &&
     !!G.followTplOf({ kind: 'key' }) && !!G.followTplOf({ kind: 'keyGood' }) &&
     !!G.followTplOf({ kind: 'keyBad' }), '十五种后续走向都有对应模板');
})();

/* ---------- B/C/D：办结 → 入队 → 下月出卡 → 第二环 → 收束 ---------- */
function findFollowTpl() {
  var hit = null;
  all.forEach(function (t) { if (!hit && G.isFollowTpl(t)) hit = t; });
  return hit;
}
function setupEvent(s, tid) {
  s.pool = s.pool || [];
  s.pool.push({ uid: 'tX', tplId: tid, fp: '', born: { y: s.date.y, m: s.date.m }, decay: 0 });
  s.monthEvents = { y: s.date.y, m: s.date.m, items: [{ uid: 'tX', tplId: tid }], done: [], incidentQueue: [] };
}
function findFollowCard(s) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  for (var i = 0; i < items.length; i++) {
    var x = items[i];
    if (!x || !x.follow) continue;
    /* 已办结的 follow 卡还留在 items 里（done 记在 me.done），跳过 */
    var done = (s.monthEvents.done || []).some(function (d) { return (d.uid || d.id) === x.uid; });
    if (!done) return x;
  }
  return null;
}
function waitFollowCard(s, tries) {
  for (var i = 0; i < tries; i++) {
    var c = findFollowCard(s);
    if (c) return c;
    E.nextMonth(s);
    if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
  }
  return findFollowCard(s);
}
function doneIdx(ins, tier) {
  for (var i = 0; i < ins.opts.length; i++) if (ins.opts[i].tier === tier) return i;
  return 0;
}

(function () {
  console.log('[B/C/D] 办结 → 后续卡 → 第二环 → 收束');
  var tid = findFollowTpl();
  ok(!!tid, '找到命中 follow 的模板：' + (tid && tid.id) + '「' + (tid && tid.title) + '」');

  /* 线1：原事件选优秀 → 领导圈定方案（A1）→ 落实得好 → 做法被注意到（Z1）→ 收束 */
  var s1 = E.newRun(5201); EN.accept(s1); s1.lv = 3;
  setupEvent(s1, tid.id);
  var gIdx = doneIdx(G.byUid(s1, 'tX'), 'great');
  G.markDone(s1, 'tX', gIdx);   /* great（选项已洗牌，按档位找下标） */
  ok(s1.followQueue && s1.followQueue.length === 1 && s1.followQueue[0].kind === 'pick',
    '选优秀办结 → 入队「领导圈定方案」（pick）');
  ok(!!s1.followQueue[0].subject, '队列条目带原事件当事人要素：' + s1.followQueue[0].subject);
  var c1 = waitFollowCard(s1, 3);
  ok(!!c1, '下月台面出现 follow 卡');
  if (c1) {
    var i1 = G.byUid(s1, c1.uid);
    console.log('    后续卡：' + i1.title);
    ok(i1.title.indexOf('领导圈了方案') >= 0, '标题是「领导圈了方案，安排落实」');
    ok(String(i1.body).indexOf('【上情：') === 0, '正文带上情前缀');
    ok(String(i1.body).indexOf('【上情：「') >= 0 && String(i1.body).indexOf('」已办结') > 0, '前缀点名原事件');
    ok(String(i1.body).indexOf('{subject}') < 0, 'subject 已注入（无残留占位符）');
    var q0 = s1.followQueue.length;
    G.markDone(s1, c1.uid, 0);   /* A1 选 great → 第二环 good（正向收尾） */
    ok(s1.followQueue.length === q0 + 1 && s1.followQueue[s1.followQueue.length - 1].kind === 'good',
      '落实得好（优秀）→ 入队「做法被上级注意到」');
    var c2 = waitFollowCard(s1, 3);
    ok(!!c2 && /被上级注意/.test(G.byUid(s1, c2.uid).title), '第二环正向收尾卡出现');
    if (c2) {
      var q1 = s1.followQueue.length;
      G.markDone(s1, c2.uid, 0);
      ok(s1.followQueue.length === q1, 'ring2 办结 → 不再接第三环（收束）');
    }
  }

  /* 线2：原事件选差（自己拍板）→ 执行遇阻力（B1）→ 没办好 → 分管领导听汇报（B2）→ 收束 */
  var s2 = E.newRun(5202); EN.accept(s2); s2.lv = 3;
  setupEvent(s2, tid.id);
  var poorIdx = doneIdx(G.byUid(s2, 'tX'), 'poor');
  G.markDone(s2, 'tX', poorIdx);
  ok(s2.followQueue && s2.followQueue.length === 1 && s2.followQueue[0].kind === 'exec',
    '选差办结（自己拍板）→ 入队「执行遇阻力」（exec）');
  var c3 = waitFollowCard(s2, 3);
  ok(!!c3, '下月台面出现 follow 卡');
  if (c3) {
    var i3 = G.byUid(s2, c3.uid);
    console.log('    后续卡：' + i3.title);
    ok(i3.title.indexOf('执行却卡住了') >= 0, '标题是「方案定了，执行却卡住了」');
    G.markDone(s2, c3.uid, doneIdx(i3, 'poor'));   /* 阻力没解决 → esc */
    ok(s2.followQueue.length === 1 && s2.followQueue[0].kind === 'esc',
      '阻力没解决（差）→ 入队「分管领导要听专题汇报」');
    var c4 = waitFollowCard(s2, 3);
    ok(!!c4 && /专题汇报/.test(G.byUid(s2, c4.uid).title), '第二环阻力升级卡出现');
    if (c4) {
      var q2 = s2.followQueue.length;
      G.markDone(s2, c4.uid, 0);
      ok(s2.followQueue.length === q2, 'ring2 办结 → 收束');
    }
  }
})();

/* ---------- E：决策类控频 ---------- */
(function () {
  console.log('[E] 决策类场景控频');
  var s = E.newRun(5300); EN.accept(s);
  var t = findFollowTpl();
  var key = PL.sceneKey(t);
  var mi = PL.monthIndex(s);
  s.sceneShow = {};
  s.sceneShow[key] = { m: mi, c: 1 };
  ok(PL.sceneInCool(s, t, 'follow'), '刚露面：决策类在 6 个月冷却内');
  s.sceneShow[key] = { m: mi - 3, c: 1 };
  ok(PL.sceneInCool(s, t, 'follow'), '决策类：3 个月前露面 → 仍在冷却（普通场景 2 个月已出）');
  ok(!PL.sceneInCool(s, t, PL.SCENE_COOL) || (mi - 3 < 0), '对照：普通场景 3 个月前露面已出冷却');
  s.sceneShow[key] = { m: mi - 9, c: 3 };
  ok(PL.sceneInCool(s, t, 'follow'), '同场景整局已露面 3 次 → 永久冷却（整局上限）');
  s.sceneShow[key] = { m: mi - 9, c: 2 };
  ok(!PL.sceneInCool(s, t, 'follow'), '露面 2 次且过了 6 个月 → 可再现');
})();

/* ---------- F：事务形态档案（arc 区分） ---------- */
(function () {
  console.log('[F] 事务形态档案（全库区分）');
  var stat = { chain: 0, derive: 0, follow: 0, esc: 0, once: 0 };
  var cat = { inc: 0, disc: 0, ovr: 0, key: 0 };
  var escSample = [], followSample = [];
  all.forEach(function (t) {
    var ln = t.line || 'gov';
    if (ln === 'derive') { stat.derive++; return; }
    if (ln === 'follow') { stat.follow++; return; }
    if (ln === 'link' || t.key || t.id.indexOf('chain.') === 0) { stat.chain++; return; }
    if (G.isFollowTpl(t)) { stat.follow++; followSample.push(t.id); return; }
    if ((t.decay || 0) > 0) { stat.esc++; if (escSample.length < 5) escSample.push(t.id); return; }
    stat.once++;
  });
  /* 形态扩建触发类别：独立遍历（不受 decay/链桶早退影响；trap 围猎线排除） */
  all.forEach(function (t) {
    var ln = t.line || 'gov';
    if (ln === 'trap' || ln === 'derive' || ln === 'follow' || ln === 'link' || t.variants) return;
    if (ln === 'crisis') { cat.inc++; return; }
    if (t.flags && t.flags.corrupt) { cat.disc++; return; }
    if (t.flags && t.flags.overreach) { cat.ovr++; return; }
    if (t.source === 'key' || t.key) { cat.key++; return; }
  });
  console.log('    事件链（项目/联动等）: ' + stat.chain);
  console.log('    衍生后果（恶化第二段）: ' + stat.derive);
  console.log('    有后续（选择驱动接续）: ' + stat.follow + '  例：' + followSample.slice(0, 4).join(', '));
  console.log('    可恶化衍生（拖了会变）: ' + stat.esc + '  例：' + escSample.join(', '));
  console.log('    一次办结（无后续）: ' + stat.once);
  console.log('    形态扩建触发类：突发 ' + cat.inc + ' / 违纪 ' + cat.disc + ' / 越权 ' + cat.ovr + ' / 重点 ' + cat.key);
  ok(stat.chain > 0 && stat.derive > 0 && stat.follow > 0 && stat.esc > 0 && stat.once > 0,
    '五类事务形态都有覆盖');
  ok(stat.follow >= 40, '领导关注/方案类跨线副本全部纳入后续体系（≥40 张，实际 ' + stat.follow + '）');
  ok(cat.inc >= 20 && cat.disc >= 30 && cat.ovr >= 50 && cat.key >= 20,
    '突发/违纪/越权/重点四类全部接入后续体系（' + cat.inc + '/' + cat.disc + '/' + cat.ovr + '/' + cat.key + '）');
})();

/* ---------- G：形态扩建四族端到端（突发/违纪/越权/重点） ---------- */
(function () {
  console.log('[G] 形态扩建：突发/违纪/越权/重点 → 后续链');
  function tplWhere(pred) {
    var hit = null;
    all.forEach(function (t) { if (!hit && pred(t)) hit = t; });
    return hit;
  }
  function runCase(tag, tid, tier1, expKind1, ring2Tier, expKind2, titleRe) {
    var s = E.newRun(5400 + tag.length * 7 + tid.length); EN.accept(s); s.lv = 3;
    setupEvent(s, tid);
    var ins0 = G.byUid(s, 'tX');
    G.markDone(s, 'tX', doneIdx(ins0, tier1));
    var q = s.followQueue || [];
    ok(q.length >= 1 && q[q.length - 1].kind === expKind1,
      tag + '：办结（' + tier1 + '）→ 入队 ' + expKind1 + (q.length ? '（' + (q[q.length - 1].subject || '') + '）' : ''));
    var c = waitFollowCard(s, 4);
    ok(!!c, tag + '：下月台面出现 follow 卡');
    if (!c) return;
    var ins = G.byUid(s, c.uid);
    console.log('    后续卡：' + ins.title);
    if (titleRe) ok(titleRe.test(ins.title), tag + '：标题匹配 ' + titleRe);
    ok(String(ins.body).indexOf('【上情：') === 0, tag + '：正文带上情前缀');
    ok(String(ins.body).indexOf('{subject}') < 0, tag + '：subject 已注入');
    var q1 = s.followQueue.length;
    G.markDone(s, c.uid, doneIdx(ins, ring2Tier));
    var q2 = s.followQueue;
    if (expKind2) {
      ok(q2.length === q1 + 1 && q2[q2.length - 1].kind === expKind2,
        tag + '：ring1 选 ' + ring2Tier + ' → 接 ' + expKind2);
    } else {
      ok(q2.length === q1, tag + '：ring1 选 ' + ring2Tier + ' → 链收束（不接第二环）');
    }
  }
  /* 突发：crisis 线模板 → inc（善后追责）→ poor → incBad（追责谈话） */
  var crisisTpl = tplWhere(function (t) { return (t.line || '') === 'crisis'; });
  ok(!!crisisTpl, '找到 crisis 线模板：' + (crisisTpl && crisisTpl.id));
  if (crisisTpl) runCase('突发', crisisTpl.id, 'great', 'inc', 'poor', 'incBad', /善后|责任认定/);
  /* 违纪：corrupt 模板 → disc（纪委函询）→ poor → discBad（立案审查） */
  var corruptTpl = tplWhere(function (t) {
    return (t.line || 'gov') !== 'trap' && (t.line || 'gov') !== 'crisis' && !t.variants &&
      !G.isFollowTpl(t) && t.flags && t.flags.corrupt;
  });
  ok(!!corruptTpl, '找到违纪（corrupt）模板：' + (corruptTpl && corruptTpl.id));
  if (corruptTpl) runCase('违纪', corruptTpl.id, 'good', 'disc', 'poor', 'discBad', /函询/);
  /* 越权：overreach 模板 → ovr（纠正补程序）→ poor → ovrBad（挂牌督办） */
  var ovrTpl = tplWhere(function (t) {
    return (t.line || 'gov') !== 'trap' && (t.line || 'gov') !== 'crisis' && !t.variants &&
      !G.isFollowTpl(t) && !(t.flags && t.flags.corrupt) && t.flags && t.flags.overreach;
  });
  ok(!!ovrTpl, '找到越权（overreach）模板：' + (ovrTpl && ovrTpl.id));
  if (ovrTpl) runCase('越权', ovrTpl.id, 'pass', 'ovr', 'poor', 'ovrBad', /越权|纠正|重新走程序/);
  /* 重点：key 模板 → key（督查回头看）→ great → keyGood（通报表扬） */
  var keyTpl = tplWhere(function (t) {
    return (t.line || 'gov') !== 'trap' && (t.line || 'gov') !== 'crisis' && !t.variants &&
      !G.isFollowTpl(t) && !(t.flags && (t.flags.corrupt || t.flags.overreach)) &&
      (t.source === 'key' || t.key);
  });
  ok(!!keyTpl, '找到重点（key）模板：' + (keyTpl && keyTpl.id));
  if (keyTpl) runCase('重点', keyTpl.id, 'good', 'key', 'great', 'keyGood', /督查|回头看/);
  /* 中档收束：突发选合格 → inc 卡 → 合格 → 不接第二环 */
  if (crisisTpl) runCase('突发中档', crisisTpl.id, 'pass', 'inc', 'pass', null, /善后|责任认定/);
})();

console.log(fails ? '\n探针失败 ' + fails + ' 项' : '\n探针全部通过');
process.exit(fails ? 1 : 0);
