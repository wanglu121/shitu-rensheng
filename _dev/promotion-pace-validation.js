'use strict';
/* 晋升调速回归（2026-12-22，wang：最优打法 61/62 岁到正国）。
 * 长局口径见 career-promotion-calibration.js（robust 本科/硕士中位61、
 * 博士中位62、和气止步正厅/副省）；本文件只锁结构参数防回退。 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepEqual(loaded.bad, []);
const ST = loaded.ST, PR = ST.svc.promote, C = ST.cfg.score;
let checks = 0;
const ok = (v, m) => { assert.ok(v, m); checks++; };
for (const lv of [8, 9, 10, 11]) {
  ok(C.seniorVacancies.tiers[lv].opening >= 0.95, 'lv' + lv + ' 补缺有缺概率不低于95%（纯噪声延迟已砍）');
  ok(!C.seniorVacancies.tiers[lv].applicantsPerSeat, 'lv' + lv + ' 不再单独放大对手池');
}
ok(C.seniorVacancies.applicantsPerSeat === 2.2, '对手池统一2.2/席');
ok(C.formula.competition.k0 >= 0.7 && C.formula.competition.contrast >= 4, '竞争系数不再把最优压成慢速');
ok(C.base[7].base >= 0.66, 'lv7→8 基础概率已抬离单点瓶颈');
ok(C.formula.polGateRatio[6] <= 0.30 && C.formula.polGateRatio[8] <= 0.44, '博士压档：lv6/lv8 政绩门不再把最优打法拖离最低链');
ok(C.seniorVacancies.tiers[9].benchmarkPolScale <= 0.92, '博士压档：lv9 对手基准不再形成落选墙');
ok(C.stayRule.resetOn.join() === 'promote', '停留修正只在晋升后清零，平调不清');
console.log(checks + '/' + checks + ' PASS：晋升调速结构参数');
