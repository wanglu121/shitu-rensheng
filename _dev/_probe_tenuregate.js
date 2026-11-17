/* ============================================================================
 * _dev/_probe_tenuregate.js —— 调动岗位满 1 年硬闸探针（用户 2026-11-17）
 * ----------------------------------------------------------------------------
 * 用户口径：自主申请晋升 = 层级年限满 + 当前岗位满 1 年；其他调动（上级考察
 * 晋升、重用、轮岗等）也都必须当前岗位满 1 年——「一个岗位一年都做不满就
 * 频繁调动，怎么积累政绩？」。
 * 「上级发起不受 1 年限」= 不受自主申请结果影响（不必本人先开口），
 * 不等于豁免年限；组织酝酿照样要筛选考察。
 * 截图案例：杨绍勇 2033-01 任河宁县发改委组委会成员、2033-07 任柳塘县委办
 * 主任，半年一调（岗位年限 0 年 6 月）——本探针验证该情形已被堵住。
 * 用法：node _dev/_probe_tenuregate.js
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine, P = ST.svc.promote;
var pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
/* 造一个层级年限充足、绩效优秀、岗位年限可控的状态。
 * 年限走引擎真源：getTenure = (stats.months - lastMoveMonth)/12 取整。 */
function mk(postMonths, lv) {
  var s = E.newRun(20330115);
  s.lv = lv || 6;
  s.post.kind = 'chief'; s.post.band = 'county';
  s.post.title = '主任'; s.post.deptName = '柳塘县委办公室';
  s.stats.months = 300;
  s.lastMoveMonth = 300 - postMonths;   /* 岗位年限 = postMonths/12 年 */
  s.lastPromoMonth = 240;               /* 层级年限 = 60 月 = 5 年，充足 */
  s.perf = { year: 2032, score: 95, band: 'excellent' };
  s.attrs = { rep: 80, sub: 80, net: 80, health: 90, pol: 0 };
  return s;
}

/* ① 核心：岗位不满 1 年，上级考察（org）也不得调动。 */
[0, 3, 6, 11].forEach(function (pm) {
  var s = mk(pm);
  var r = P.tryPromote(s, { org: true });
  ok('岗位 ' + pm + ' 月：上级考察被岗位 1 年闸拦住',
    !r.called && /未满 1 年/.test(r.reason || ''), r.reason);
});
/* ② 自主申请同样受岗位 1 年闸（旧机制已有，确认没被这次改动破坏）。 */
var sSelf = mk(6);
var rSelf = P.tryPromote(sSelf, {});
ok('岗位 6 月：自主申请被拦住', !rSelf.called && /未满 1 年/.test(rSelf.reason || ''), rSelf.reason);

/* ③ 岗位满 1 年后越过年限闸（后面可能被政绩门槛拦，但reason不再是年限）。 */
[12, 18, 24].forEach(function (pm) {
  var s = mk(pm);
  var r = P.tryPromote(s, { org: true });
  ok('岗位 ' + pm + ' 月：越过岗位年限闸',
    !/未满 1 年/.test(r.reason || ''), r.reason);
});

/* ④ org 通道语义：不受自主申请结果影响——没申请过也不拦（只看年限/绩效等硬条件）。
 * 造一个层级年限不足的态：org 也被层级年限拦住（证明 org 不放行硬门槛）。 */
var sLowRank = mk(24, 2);
sLowRank.lastPromoMonth = 294;          /* 层级年限仅 6 月 < 该级 minYears */
var rOrgLow = P.tryPromote(sLowRank, { org: true });
ok('org 通道不额外放行层级年限不足', !rOrgLow.called && /最低任职年限/.test(rOrgLow.reason || ''), rOrgLow.reason);

/* ⑤ 平级三规则：岗位不满 1 年绝不触发 reuse/rotate（现有 reusePostYears≥2 已覆盖，
 * 这里显式钉死半年岗位不调动）。 */
var sFlat = mk(6);
sFlat.perf = { year: 2032, score: 99, band: 'excellent' };
var fw = P.flatRules(sFlat);
ok('岗位 6 月：平级三规则不触发调动', fw.kind === 'stay', JSON.stringify(fw));

console.log('\n_probe_tenuregate: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
