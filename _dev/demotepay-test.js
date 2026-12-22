/* 用户 2026-11-09 定口径回归：降级减薪——月薪按新职级重算。
 * 月薪基数原本锚定入职单位层级、与职级无关（4.3），晋升不动它；降级不能白降：
 *   · 基数按 4.3 层级系数表比例折算（base ×= lc[新lv]/lc[旧lv]），降一级约 -6%~7%
 *   · 落地当月即生效（不等次年 1 月）
 *   · 职务变动加成清零（postBonus + pendingPost），绩效加成保留
 *   · 下限钳在入职单位基数 × 0.5；原基数已低于下限时只降不升
 * 验证：
 *   ① 单元：onDemote 折算 / 加成清理 / 只对真降级生效 / 下限钳 / 只降不升
 *   ② 集成：处分降级择岗（PUN.add demote → resolvePending）落地面薪双降
 *   ③ 集成：兜底直改降级（摘掉 offers）面薪双降
 *   ④ 集成：4.4 绩效降级兜底直改（猴补 perf.yearScore=fail）面薪双降
 *   ⑤ 年终补贴按上一年绩效档发（部门基数×绩效档系数×地区系数），与 lv 无关
 *   ⑥ 处分文号年份 = 处分作出年份（公历），非违纪年 */
var ST = require('./_loadall.js')();
var ENG = ST.rt.engine;
var PUN = ST.svc.punish;
var OF = ST.svc.offers;
var SAL = ST.svc.salary;
var LC = ST.cfg.salary.yearEnd.levelCoef;
var fails = 0;
function ok(cond, msg) {
  console.log((cond ? '  ✓ ' : '!! ') + msg);
  if (!cond) fails++;
}
function mkDeputy(seed, lv) {
  var s = ENG.newRun(seed);
  s.name = '周明远';
  s.date = { y: 6, m: 3 };
  s.lv = lv || 4;
  s.post = {
    band: 'city', kind: 'deputy', title: '副局长', sys: 'gov',
    deptName: '历云市民政局',
    prov: '汉东省', city: '历云市', county: '随云县', town: '望江镇',
    org: { top: '历云市民政局', mid: '', sec: '', sub: '' }
  };
  return s;
}
function forcedPay(s, band, base, region) {
  s.pay = {
    unitBand: band, base: base, region: region || 'T2',
    perfBonus: 0.05, postBonus: 0.30, pendingPost: 0.15, daysPaid: 0
  };
}

console.log('='.repeat(72));
console.log('① 单元：SAL.onDemote 折算 / 加成 / 下限 / 只降不升');

/* 1a. 基本折算：lv5→lv4，base 10000 → 10000×1.4/1.5 = 9333 */
var s1 = mkDeputy(62001, 5);
forcedPay(s1, 'city', 10000);
var mBefore = SAL.monthly(s1);
var log1 = SAL.onDemote(s1, 5, 4);
ok(!!log1, 'onDemote 返回减薪记录');
ok(log1.oldBase === 10000 && log1.newBase === Math.round(10000 * LC.lv4 / LC.lv5),
  '基数按层级系数比例折算：10000 → ' + log1.newBase + '（期望 ' + Math.round(10000 * LC.lv4 / LC.lv5) + '）');
ok(s1.pay.postBonus === 0 && s1.pay.pendingPost === 0, '职务变动加成清零（postBonus/pendingPost）');
ok(s1.pay.perfBonus === 0.05, '绩效加成保留');
var mAfter = SAL.monthly(s1);
ok(mAfter < mBefore, '月薪只降不升：' + mBefore + ' → ' + mAfter);
console.log('   月薪：' + mBefore + ' → ' + mAfter + '（-'
  + Math.round((1 - mAfter / mBefore) * 100) + '%，含加成清理）');

/* 1b. 非降级不动：同级 / 升级返回 null 且 base 不变 */
var bBefore = s1.pay.base;
ok(SAL.onDemote(s1, 4, 4) === null && SAL.onDemote(s1, 3, 4) === null,
  '同级/升级不触发减薪（返回 null）');
ok(s1.pay.base === bBefore, '非降级调用不动基数');

/* 1c. 下限钳：county base 2300（下限 4500×0.5=2250）lv5→lv4 折算 2147 → 钳 2250 */
var s1c = mkDeputy(62002, 5);
forcedPay(s1c, 'county', 2300);
var log1c = SAL.onDemote(s1c, 5, 4);
ok(log1c.newBase === 2250, '低于下限时钳在 2250（实得 ' + log1c.newBase + '）');

/* 1d. 原基数已低于下限：只降不升（不得借下限反向抬薪） */
var s1d = mkDeputy(62003, 3);
forcedPay(s1d, 'county', 2000);
var log1d = SAL.onDemote(s1d, 3, 2);
ok(log1d.newBase === Math.round(2000 * LC.lv2 / LC.lv3),
  '原基数低于下限不做上抬：2000 → ' + log1d.newBase);

/* 1e. 硬保底：任何参数下 newBase ≤ oldBase */
ok(log1.newBase <= log1.oldBase && log1c.newBase <= log1c.oldBase
  && log1d.newBase <= log1d.oldBase, '所有路径 newBase ≤ oldBase');

console.log('='.repeat(72));
console.log('② 集成：处分降级择岗落地 → 基数折减入账');
var s2 = mkDeputy(62011, 4);
var base2 = s2.pay.base, mon2 = SAL.monthly(s2);
PUN.add(s2, 'demote', { note: '测试' });
if (!s2.pendingOffer || s2.pendingOffer.type !== 'demote') {
  ok(false, '处分降级未弹出择岗');
} else {
  ENG.resolvePending(s2, 'best');
  var lg2 = s2.pay && s2.pay.demoteLog;
  ok(s2.lv === 3, '择岗落定降一级（lv → ' + s2.lv + '）');
  ok(!!lg2, '择岗落地生成减薪记录 demoteLog');
  ok(lg2 && lg2.newBase <= lg2.oldBase,
    '基数折减：' + lg2.oldBase + ' → ' + (lg2 && lg2.newBase));
  ok(SAL.monthly(s2) <= mon2, '月薪不升：' + mon2 + ' → ' + SAL.monthly(s2));
}

console.log('='.repeat(72));
console.log('③ 集成：兜底直改降级（无择岗服务）→ 基数折减入账');
var s3 = mkDeputy(62012, 4);
var base3 = s3.pay.base;
ST.svc.offers = null;
var rec3 = PUN.add(s3, 'demote', { note: '测试' });
ST.svc.offers = OF;
ok(rec3 && rec3.demoted && s3.lv === 3, '兜底直改降一级');
ok(s3.pay.base < base3, '兜底直改基数折减：' + base3 + ' → ' + s3.pay.base);
ok(!!s3.pay.demoteLog, '兜底直改生成减薪记录');

console.log('='.repeat(72));
console.log('④ 集成：4.4 绩效降级兜底直改 → 基数折减入账');
var s4 = mkDeputy(62013, 4);
var base4 = s4.pay.base;
var origYs = ST.svc.perf.yearScore;
ST.svc.perf.yearScore = function () { return { score: 20, band: 'fail' }; };
ST.svc.offers = null;
try {
  ENG.yearEnd(s4);
} finally {
  ST.svc.perf.yearScore = origYs;
  ST.svc.offers = OF;
}
ok(s4.lv === 3, '4.4 兜底直改降一级（lv → ' + s4.lv + '）');
ok(s4.pay.base < base4, '4.4 兜底基数折减：' + base4 + ' → ' + s4.pay.base);
ok(!!s4.pay.demoteLog, '4.4 兜底生成减薪记录');

console.log('='.repeat(72));
console.log('⑤ 年终补贴按绩效档发：同部门同地区绩效高者补贴高，与 lv 无关');
/* 民政部门基数 32000 × 地区 T2 系数 1.0；绩效档系数
 * 不合格0.3／合格1.0／良好1.15／优秀1.3（score.perf.bands 同口径）。 */
var s5 = mkDeputy(62014, 4);
forcedPay(s5, 'city', 8000);
var subByBand = {};
['fail', 'pass', 'good', 'excellent'].forEach(function (band) {
  s5.perf = { year: 5, score: 0, band: band };
  subByBand[band] = SAL.yearEndSubsidy(s5);
});
ok(subByBand.fail === 9600 && subByBand.pass === 32000 &&
   subByBand.good === 36800 && subByBand.excellent === 41600,
  '四档补贴 9600/32000/36800/41600（实得 ' +
  [subByBand.fail, subByBand.pass, subByBand.good, subByBand.excellent].join('/') + '）');
ok(subByBand.excellent > subByBand.good && subByBand.good > subByBand.pass &&
   subByBand.pass > subByBand.fail, '绩效档越高补贴越高');
s5.perf = { year: 5, score: 95, band: 'excellent' };
var subLv4 = SAL.yearEndSubsidy(s5);
s5.lv = 9;
ok(SAL.yearEndSubsidy(s5) === subLv4, '同部门同地区同绩效，lv4 与 lv9 补贴相同（' + subLv4 + '）');
SAL.onDemote(s5, 9, 8); s5.lv = 8;
ok(SAL.yearEndSubsidy(s5) === subLv4, '降级不直接改年终补贴（仍按绩效档）');
delete s5.perf;
ok(SAL.yearEndSubsidy(s5) === 32000, '无上年绩效（首年）按合格 1.0 发');
/* 年结时点：1 月结算上一年，补贴取刚定档的上一年绩效，
 * 不是 s.perf 里再上一年旧档（预置 fail，定档 excellent 应发优秀档）。 */
var s6 = mkDeputy(62015, 4);
forcedPay(s6, 'city', 8000);
s6.perf = { year: 4, score: 20, band: 'fail' };
var origYs6 = ST.svc.perf.yearScore;
ST.svc.perf.yearScore = function () { return { score: 95, rawScore: 95, band: 'excellent' }; };
try { ENG.yearEnd(s6); } finally { ST.svc.perf.yearScore = origYs6; }
var rep6 = (s6.annualReports || [])[s6.annualReports.length - 1];
ok(rep6 && rep6.subsidy === 41600,
  '年结补贴取上一年刚定档绩效（优秀 41600，实得 ' + (rep6 && rep6.subsidy) + '）');

console.log('='.repeat(72));
console.log('⑥ 处分文号年份 = 作出年份，非违纪年');
/* baseYear 2030、局内第 5 年作出处分 → 文号〔2034〕；
 * 违纪在第 2 年（2031），硬编码 2025+y 会写成〔2029〕，两者都不得出现。 */
var s7 = mkDeputy(62016, 4);
s7.baseYear = 2030;
s7.date = { y: 5, m: 3 };
PUN.add(s7, 'warn', { note: '第2年收受礼金，事后查实' });
var doc7 = (s7.docs || []).filter(function (d) { return d.kind === '处分'; })[0];
ok(!!doc7 && doc7.no.indexOf('〔2034〕') >= 0,
  '处分文号用作出年 2034：' + (doc7 && doc7.no));
ok(!!doc7 && doc7.no.indexOf('〔2031〕') < 0 && doc7.no.indexOf('〔2029〕') < 0,
  '文号不取违纪年 2031、也不硬编码 2029');

console.log('='.repeat(72));
console.log(fails ? 'FAILED=' + fails : '全部通过');
process.exit(fails ? 1 : 0);
