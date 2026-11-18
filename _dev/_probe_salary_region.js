/* ============================================================================
 * _dev/_probe_salary_region.js —— 月薪地区档/风味错配 + 调动重算诊断
 * ----------------------------------------------------------------------------
 * 用户 2026-11-18 反馈：
 *  ① 月薪初始×地区系数与地方风味描述不对应（系数 1.3 发达，风味却欠发达/中等）
 *  ② 调动后（乡镇科员→县局长、县局副局长→副镇长）月薪按起始基数重算，
 *     而非约定的「新月薪 = 原月薪 × 调动系数」。
 * 本探针只读，跑真实引擎复现两问题，打印关键字段。
 * 跑：node _dev/_probe_salary_region.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/worldaxis.js',
  'L2-services/perf.js', 'L2-services/salary.js', 'L2-services/offers.js', 'L2-services/appoint.js',
  'L3-runtime/engine.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, E = ST.rt.engine, PP = ST.svc.postpath, SAL = ST.svc.salary;

var FAIL = 0;
console.log('== ① 初始地区档 vs 风味经济描述（20 个种子）==\n');
var mismatch = 0;
for (var seed = 1; seed <= 20; seed++) {
  var s = E.newRun(seed * 7919);
  var tier = (s.pay && s.pay.region) || '?';
  var coef = ST.cfg.salary.salaryCoef[tier];
  var flavor = PP.placeFlavor(s);
  if (!flavor) { console.log('  seed=' + (seed * 7919) + ' 中央岗不写风土，跳过'); continue; }  /* 部委本就不写风土 */
  /* 风味词（修复后按 s.pay.region 单一真源） */
  var ftier = flavor.indexOf('经济发达') >= 0 ? 'T1' : (flavor.indexOf('欠发达') >= 0 ? 'T3' : 'T2');
  var ok = (ftier === tier);
  if (!ok) { mismatch++; FAIL++; }
  console.log('  seed=' + (seed * 7919) + ' 工资档=' + tier + '(系数' + coef + ') 风味档=' + ftier +
    (ok ? '' : '  <== 错配') + '  | ' + flavor.slice(0, 42));
}
console.log('\n  错配 ' + mismatch + '/20\n');

console.log('== ② 调动后月薪 vs 约定「原月薪×系数」==\n');
/* 模拟 OF.apply 的薪酬落地：town 科员 → county 局长、county 副局长 → town 副镇长 */
function mkPay(band, region, lv) {
  var pay = {
    unitBand: band, base: ST.cfg.salary.unitBase[band === 'town' ? 'town' : band === 'county' ? 'county' : band],
    region: region, perfBonus: 0.15, postBonus: 0, pendingPost: 0, daysPaid: 12
  };
  return pay;
}
var cases = [
  { name: '乡镇科员→县局长', from: 'town', to: 'county', lv: 3 },
  { name: '县局副局长→副镇长', from: 'county', to: 'town', lv: 3 },
  { name: '县局长→市局长', from: 'county', to: 'city', lv: 5 }
];
cases.forEach(function (c) {
  var s = E.newRun(777001);
  s.pay = mkPay(c.from, 'T2', c.lv);
  var before = SAL.monthly(s);
  var oldRegion = s.pay.region, oldBonus = s.pay.perfBonus + s.pay.postBonus;
  /* 复刻 OF.apply 真实调用：relocate(s, destBand, rng.stream(s,'pay')) */
  SAL.relocate(s, c.to, ST.svc.rng.stream(s, 'pay'));
  var after = SAL.monthly(s);
  var ratio = s.pay.transfer ? s.pay.transfer.ratio : 0;
  var expect = Math.round(before * ratio);
  var regionChanged = s.pay.region !== oldRegion;
  var bonusLost = (s.pay.perfBonus + s.pay.postBonus) < oldBonus;
  var broken = Math.abs(after - expect) > Math.max(2, expect * 0.01);
  if (regionChanged || bonusLost || broken) FAIL++;
  console.log('  ' + c.name + ' (' + c.from + '→' + c.to + '): 原月薪 ' + before +
    ' × ' + ratio.toFixed(2) + ' 应=' + expect + ' 实=' + after +
    (broken ? '  <== 违约' : '  ✓') +
    (regionChanged ? '  地区档被重抽 ' + oldRegion + '→' + s.pay.region : '  地区档保持 ' + oldRegion) +
    (bonusLost ? '  <== 加成被清零' : '  加成保留 ' + oldBonus));
});

console.log('\n' + (FAIL ? ('FAIL: ' + FAIL + ' 项') : 'OK: 风味/工资档一致，调动遵守原月薪×系数且档位/加成不漂移'));
process.exit(FAIL ? 1 : 0);
