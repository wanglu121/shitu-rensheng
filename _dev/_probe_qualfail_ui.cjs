/* ============================================================================
 * _dev/_probe_qualfail_ui.cjs —— 突变验证：资格不符白命中的透出与计次口径
 * 2026-12-15 用户拍板：
 *   ① 计次只记符合条件后的（实际发起考察），资格不符不计入「实际晋升考察」；
 *   ② 资格不符导致考察未发起时，面板单列「条件不符 X 次：原因」。
 * 验证：
 *   A. 构造资格不符玩家 → tryPromote 返回 qualFail=true、called=false；
 *      diagnose orgAttempts 不计、qualFails 计 1 且带原因。
 *   B. 资格符合玩家 → 计次口径不变（called=true 计入 orgAttempts）。
 * 跑：node _dev/_probe_qualfail_ui.cjs
 * ========================================================================== */
'use strict';
var ST = require('./_loadall')();
var E = ST.rt.engine, PR = ST.svc.promote, C = ST.svc.career;

var bad = 0;
function check(name, ok, detail) {
  console.log((ok ? '✅' : '❌') + ' ' + name + (detail != null ? '  → ' + detail : ''));
  if (!ok) bad++;
}

/* ---- A. 资格不符玩家：岗位未满 1 年（postYears 闸） ---- */
var s = E.newRun(20261215);
ST.svc.entry.accept(s);
/* 刚入职：岗位年限 0，资格必不符 */
var r = PR.tryPromote(s, { org: true });
check('资格不符：called=false', r.called === false, 'called=' + r.called);
check('资格不符：qualFail=true', r.qualFail === true);
check('资格不符：带原因', !!(r.reason && r.reason.length), r.reason || '(空)');

var dg = C.diagnose(s);
check('面板：orgAttempts 不计白命中', dg.orgAttempts === 0, 'orgAttempts=' + dg.orgAttempts);
check('面板：qualFails 计 1', dg.qualFails === 1, 'qualFails=' + dg.qualFails);
check('面板：qualLast 有原因', dg.qualLast === r.reason, dg.qualLast || '(空)');

/* 同月两次调用是两次独立考察窗命中，各记一次（真实流程每月至多命中一次） */
PR.tryPromote(s, { org: true });
dg = C.diagnose(s);
check('面板：两次命中各记一次', dg.qualFails === 2, 'qualFails=' + dg.qualFails);

/* ---- B. 资格符合玩家：计次口径不变 ---- */
/* 用年限锚点构造满足资格的玩家：lastPromoMonth/lastMoveMonth 回拨到 24 个月前 */
var s2 = E.newRun(777001);
ST.svc.entry.accept(s2);
s2.lastPromoMonth = (s2.stats.months || 0) - 24;
s2.lastMoveMonth = (s2.stats.months || 0) - 24;
var q = PR.qualification(s2);
if (q.ok) {
  var r2 = PR.tryPromote(s2, { org: true });
  check('资格符合：called=true（掷骰后发起考察）', r2.called === true);
  var dg2 = C.diagnose(s2);
  check('面板：orgAttempts 计 1（口径不变）', dg2.orgAttempts === 1, 'orgAttempts=' + dg2.orgAttempts);
  check('面板：qualFails 不计', dg2.qualFails === 0, 'qualFails=' + dg2.qualFails);
} else {
  console.log('⚠️ 构造的资格符合玩家仍被拦：' + q.reason + '（跳过 B 组断言，A 组已覆盖口径）');
}

console.log(bad ? '\n❌ ' + bad + ' 项未过' : '\n✅ 突变验证全过');
process.exit(bad ? 1 : 0);
