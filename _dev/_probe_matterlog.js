/* ============================================================================
 * _dev/_probe_matterlog.js —— 事项归档探针（M2-5）
 * ----------------------------------------------------------------------------
 * 真源 REDESIGN 6.2「历史事项归档」。
 * 核心约束：归档是**旁挂记录**，不得改变"收束即删"的既有语义——
 *   matterState 仍是活跃判定的唯一真源，玩法（取片/结算/生成）零影响。
 * 覆盖：
 *   A. 收束即归档：advance 无转移时写一条，且实例仍被删除（旧口径不变）
 *   B. 归档内容如实：标题/收束阶段/档位/关注方/时长/责任归属
 *   C. 容量上限：超 LOG_MAX 丢最旧，不无限膨胀
 *   D. 旁挂性：归档不影响活跃判定、不复活事项、不改结算读数
 *   E. 兼容：老档无 matterLog 也能归档；非收束推进不写档
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

/* 把事项推到末阶段，下一次 advance 即无转移 → 收束 */
function atEnd(seed, id) {
  var s = E.newRun(seed || 777, {});
  M.begin(s, id);
  var stages = M.matters[id].stages;
  s.matterState[id].stage = stages[stages.length - 1];
  return s;
}

console.log('[A] 收束即归档，且实例仍被删除');
var id = 'budget-cycle';
var s = atEnd(777, id);
chk(!s.matterLog || s.matterLog.length === 0, '收束前无归档');
var r = M.advance(s, id, 'good');
chk(r === null, '末阶段 advance 返回 null（收束）');
chk(!s.matterState[id], '实例已删除——收束即删的既有语义未变');
chk(!!s.matterLog && s.matterLog.length === 1, '归档写入 1 条');
var e = s.matterLog[0];
chk(e.id === id, '归档记录事项 id：' + e.id);

console.log('[B] 归档内容如实');
chk(e.title === M.matters[id].title, '标题取定义：' + e.title);
chk(e.stage === M.matters[id].stages[M.matters[id].stages.length - 1],
    '记录收束所在阶段：' + e.stage);
chk(e.tier === 'good', '记录收束档位：' + e.tier);
chk(e.cause === 'concluded', '记录收束因由：' + e.cause);
chk(Array.isArray(e.watchers) && e.watchers.length > 0,
    '保留关注方快照 ' + e.watchers.length + ' 个');
chk(typeof e.endY === 'number' && e.endM >= 1 && e.endM <= 12,
    '收束年月合法：' + e.endY + '年' + e.endM + '月');
chk(typeof e.months === 'number' && e.months >= 0, '时长非负：' + e.months + ' 月');
chk(typeof e.liability === 'string' && e.liability.length > 0,
    '责任归属：' + e.liability);

console.log('[C] 容量上限：不无限膨胀');
var s2 = E.newRun(888, {});
var cap = M.LOG_MAX;
for (var i = 0; i < cap + 12; i++) {
  M.begin(s2, id);
  s2.matterState[id].stage = M.matters[id].stages[M.matters[id].stages.length - 1];
  M.advance(s2, id, 'pass');
}
chk(s2.matterLog.length === cap, '归档条数封顶 LOG_MAX=' + cap + '（实际 ' + s2.matterLog.length + '）');
chk(s2.matterLog.length <= M.LOG_MAX, '不超上限，长局不撑大存档');

console.log('[D] 旁挂性：不改玩法读数');
var s3 = E.newRun(999, {});
M.begin(s3, 'land-cycle');
var activeBefore = M.active(s3, 'land-cycle');
M.begin(s3, 'budget-cycle');
s3.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
var mtListBefore = Object.keys(s3.matterState).length;
M.advance(s3, 'budget-cycle', 'good');
chk(M.active(s3, 'land-cycle') === activeBefore, '归档不影响其他事项的活跃判定');
chk(Object.keys(s3.matterState).length === mtListBefore - 1, '只删掉收束的那条，不多删');
chk(s3.matterLog && s3.matterLog.length === 1, '归档可见但不在 matterState 里');
chk(!s3.matterState['budget-cycle'], '归档不会把事项"复活"进活跃集合');

console.log('[E] 兼容与边界');
var s4 = E.newRun(555, {});
delete s4.matterLog;
M.begin(s4, id);
s4.matterState[id].stage = M.matters[id].stages.slice(-1)[0];
var threw = false;
try { M.advance(s4, id, 'pass'); } catch (x) { threw = true; }
chk(!threw, '老档无 matterLog 字段也能归档（惰性补建）不抛错');
chk(!!s4.matterLog && s4.matterLog.length === 1, '老档归档后自动补出 matterLog');
/* 非收束推进不应写档 */
var s5 = E.newRun(556, {});
M.begin(s5, 'land-cycle');
var before5 = (s5.matterLog || []).length;
var st5 = M.advance(s5, 'land-cycle', 'good');   /* 首阶段有转移，不收束 */
chk(st5 !== null, '首阶段推进到下一阶段：' + st5);
chk(((s5.matterLog || []).length) === before5, '非收束推进不写归档');
/* 未注册事项不炸 */
var s6 = E.newRun(557, {});
var t6 = false;
try { M.advance(s6, 'ghost', 'good'); } catch (x) { t6 = true; }
chk(!t6, '未注册事项 advance 不抛错');

console.log('');
console.log(bad ? ('MATTERLOG PROBE FAIL ' + bad) : 'MATTERLOG PROBE PASS');
process.exit(bad ? 1 : 0);
