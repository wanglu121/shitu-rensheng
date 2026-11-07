/* 生活支出测试（用户 m14808「收入不能纯累加，也要有支出」）
 * 覆盖：六项常规支出、按层级/地域/婚育分档、孩子按年龄分档、年度一次性
 *       （过年人情 / 升学 / 老人住院）、钱不够时的「省吃俭用」惩罚、
 *       累计支出记账、收支结余、engine.nextMonth 接线、存档往返。
 * 跑：node _dev/expensetest.js
 */
var path = require('path');
var FILES = ['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score',
  'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move',
  'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
  'L0-config/ending', 'L0-config/asset', 'L0-config/expense',
  'L2-services/rng', 'L2-services/template', 'L2-services/instantiate', 'L2-services/pool',
  'L2-services/generate', 'L2-services/project', 'L2-services/apply', 'L2-services/panel',
  'L1-model/state', 'L5-content/names', 'L5-content/lines/index', 'L5-content/lines/gov',
  'L2-services/perf', 'L2-services/promote', 'L2-services/punish', 'L2-services/salary',
  'L3-runtime/engine', 'L2-services/family', 'L2-services/asset', 'L2-services/expense'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var X = ST.svc.expense;
var A = ST.svc.asset;
var E = ST.rt.engine;
var SAL = ST.svc.salary;

var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra ? '  (' + extra + ')' : ''));
}
function fresh(seed) {
  var s = E.newRun(seed || 20261101);
  s.money = 0;
  s.reviewRisk = 0;
  s.family = null;
  ST.svc.family.init(s);
  return s;
}
function sumParts(s) { return X.parts(s).reduce(function (n, p) { return n + p.amount; }, 0); }
function partOf(s, key) {
  var p = X.parts(s).filter(function (x) { return x.key === key; })[0];
  return p ? p.amount : 0;
}

console.log('—— 一、配置自检 ——');
var errs = ST.cfg._check.expense();
ok('配置自检通过', errs.length === 0, errs.join('；'));

console.log('—— 二、科员县直未婚：月支出占月薪四成上下 ——');
var s = fresh();
var base = sumParts(s);
var inc = SAL.monthly(s);
ok('有六项常规支出（无房无车无孩：吃用/房租/赡养/人情）', X.parts(s).length === 4,
  X.parts(s).map(function (p) { return p.name; }).join('、'));
ok('月支出为正', base > 0, base + ' 元');
ok('月支出低于月薪（不至于一入职就欠账）', base < inc, base + ' < ' + inc);
ok('还能存下钱', inc - base > inc * 0.25, '每月结余 ' + (inc - base) + ' 元（占 ' +
  Math.round((inc - base) / inc * 100) + '%）');

console.log('—— 三、层级与地域：越往上越贵 ——');
var bands = ['town', 'county', 'city', 'province', 'ministry'];
var byBand = bands.map(function (b) {
  var t = fresh(); t.pay.unitBand = b; return partOf(t, 'living');
});
ok('日常吃用随层级递增', byBand.join(',') === byBand.slice().sort(function (a, b) { return a - b; }).join(','),
  bands.map(function (b, i) { return b + ' ' + byBand[i]; }).join(' · '));
var t1 = fresh(); t1.pay.region = 'T1';
var t3 = fresh(); t3.pay.region = 'T3';
ok('T1 比 T2 贵、T2 比 T3 贵',
  partOf(t1, 'living') > partOf(fresh(), 'living') && partOf(t3, 'living') < partOf(fresh(), 'living'),
  'T1 ' + partOf(t1, 'living') + ' / T2 ' + partOf(fresh(), 'living') + ' / T3 ' + partOf(t3, 'living'));

console.log('—— 四、成家：配偶并进来吃用、赡养翻倍 ——');
var s2 = fresh();
var single = { living: partOf(s2, 'living'), parents: partOf(s2, 'parents') };
s2.family.married = true;
s2.family.spouse = { name: '测试', trait: { key: 'gentle' } };
ok('婚后吃用增加', partOf(s2, 'living') > single.living,
  single.living + ' → ' + partOf(s2, 'living'));
ok('婚后赡养增加', partOf(s2, 'parents') > single.parents,
  single.parents + ' → ' + partOf(s2, 'parents'));

console.log('—— 五、养孩子：按年龄分档，越大越贵 ——');
var s3 = fresh();
s3.family.married = true;
s3.family.spouse = { name: '测试', trait: { key: 'gentle' } };
var noKid = sumParts(s3);
var kidCosts = [];
[0, 4, 8, 13, 16, 20].forEach(function (age) {
  var t = fresh();
  t.family.married = true;
  t.family.spouse = { name: '测试', trait: { key: 'gentle' } };
  t.family.kids = 1;
  t.family.kidAt = [{ y: t.date.y - age, m: t.date.m }];
  t.family.childAt = { y: t.date.y - age, m: t.date.m };
  kidCosts.push(sumParts(t) - noKid);
});
ok('每个年龄段都要花钱', kidCosts.every(function (c) { return c > 0; }),
  '0岁 ' + kidCosts[0] + ' / 4岁 ' + kidCosts[1] + ' / 8岁 ' + kidCosts[2] +
  ' / 13岁 ' + kidCosts[3] + ' / 16岁 ' + kidCosts[4] + ' / 20岁 ' + kidCosts[5]);
ok('大学比婴幼儿贵', kidCosts[5] > kidCosts[0], kidCosts[5] + ' > ' + kidCosts[0]);
ok('22 岁以上不再计入', (function () {
  var t = fresh();
  t.family.married = true; t.family.spouse = { name: 'x', trait: {} };
  var baseNoKid = sumParts(t);
  t.family.kids = 1; t.family.kidAt = [{ y: t.date.y - 23, m: t.date.m }];
  return sumParts(t) === baseNoKid;
})());

console.log('—— 六、二孩 / 三孩：明显吃紧 ——');
var s4 = fresh();
s4.family.married = true; s4.family.spouse = { name: 'x', trait: {} };
s4.family.kids = 2;
s4.family.kidAt = [{ y: s4.date.y - 1, m: 1 }, { y: s4.date.y - 8, m: 1 }];
var two = sumParts(s4);
ok('二孩家庭月支出吃掉八成以上月薪', two > SAL.monthly(s4) * 0.8,
  two + ' / ' + SAL.monthly(s4) + ' = ' + Math.round(two / SAL.monthly(s4) * 100) + '%');

console.log('—— 七、年度一次性：过年人情 / 升学 / 老人住院 ——');
var jan = fresh();
jan.date.m = 1;
var feb = fresh();
feb.date.m = 2;
ok('1 月有过年人情', X.extra(jan).some(function (p) { return p.key === 'newyear'; }),
  X.extra(jan).map(function (p) { return p.name + ' ' + p.amount; }).join('、'));
ok('2 月没有过年人情', !X.extra(feb).some(function (p) { return p.key === 'newyear'; }));
var sept = fresh();
sept.date.m = 9;
sept.family.married = true; sept.family.spouse = { name: 'x', trait: {} };
sept.family.kids = 1;
sept.family.kidAt = [{ y: sept.date.y - 6, m: 9 }];
ok('9 月孩子 6 岁：小学入学一次性', X.extra(sept).some(function (p) { return /开学/.test(p.name); }),
  X.extra(sept).map(function (p) { return p.name + ' ' + p.amount; }).join('、'));
/* 老人住院：同一 seed 同年结果固定 */
var sickSame = [1, 2].map(function () {
  var t = fresh(777); t.date.m = 1;
  return JSON.stringify(X.extra(t).filter(function (p) { return p.key === 'eldersick'; }));
});
ok('老人住院同年同 seed 结果可复现', sickSame[0] === sickSame[1], sickSame[0]);

console.log('—— 八、扣款：钱够就付，钱不够就省吃俭用 ——');
var p1 = fresh();
p1.money = 100000;
var log1 = [];
var r1 = X.payMonth(p1, log1);
ok('扣款成功', r1.paid === r1.total && r1.short === 0, r1.total + ' 元');
ok('现金减少', p1.money === 100000 - r1.total, p1.money + ' 元');
ok('累计支出记账', A.init(p1).spent === r1.total, A.init(p1).spent + ' 元');
ok('不该有抱怨日志', log1.length === 0, log1.join(' / '));

var p2 = fresh();
p2.money = 100;
var health0 = p2.attrs.health, rep0 = p2.attrs.rep;
var log2 = [];
var r2 = X.payMonth(p2, log2);
ok('钱不够：只付得起的部分', r2.paid === 100 && r2.short === r2.total - 100, '欠 ' + r2.short + ' 元');
ok('现金清零不为负', p2.money === 0, p2.money + '');
ok('健康下降', p2.attrs.health === health0 - 1, health0 + ' → ' + p2.attrs.health);
ok('口碑下降', p2.attrs.rep === rep0 - 1, rep0 + ' → ' + p2.attrs.rep);
ok('有欠账提示', log2.length === 1 && /差/.test(log2[0]), log2[0]);
ok('欠账累计', X.init(p2).short === r2.short, X.init(p2).short + ' 元');
ok('连续欠账计数', X.init(p2).streak === 1, X.init(p2).streak + ' 个月');

var p3 = fresh();
p3.money = 100000;
X.payMonth(p3, []);
var st0 = X.init(p3).streak;
p3.money = 0;
X.payMonth(p3, []);
ok('还清后连续计数归零', (function () {
  p3.money = 100000; X.payMonth(p3, []); return X.init(p3).streak === 0;
})(), '之前 ' + st0);

console.log('—— 九、每月收支一览 ——');
var sm = X.summary(fresh());
ok('收支含三块', sm.income > 0 && sm.expense > 0 && typeof sm.due === 'number',
  '收入 ' + sm.income + ' − 支出 ' + sm.expense + ' − 月供 ' + sm.due + ' = ' + sm.net);
ok('结余＝收入−常规支出−月供', sm.net === sm.income - (sm.expense - sm.extra) - sm.due,
  sm.income + ' − ' + (sm.expense - sm.extra) + ' − ' + sm.due + ' = ' + sm.net);
ok('一次性支出单列后本月实际结余更少', sm.netThisMonth <= sm.net,
  '常规 ' + sm.net + ' / 本月 ' + sm.netThisMonth);
ok('明细条数与 parts 一致', sm.parts.length === X.parts(fresh()).length);

console.log('—— 十、engine.nextMonth 接线 ——');
var e1 = fresh(20261102);
e1.money = 500000;
var before = e1.money;
var incM = SAL.monthly(e1);
var mDue = A.monthlyDue(e1);
var expM = X.monthly(e1);
var ex1 = E.nextMonth(e1);
ok('一月后现金＝工资−月供−支出',
  Math.abs(e1.money - (before + incM - mDue - X.monthly(e1))) <= 0,   /* 上月与本月支出可能因月份不同（1 月有年货）而变，这里用当前月重算 */
  '实 ' + e1.money + ' / 期 ' + (before + incM - mDue - expM));
ok('累计支出增长', A.init(e1).spent > 0, A.init(e1).spent + ' 元');
ok('支出不会把现金扣成负数', e1.money >= 0, e1.money + '');

console.log('—— 十一、跑十年：不能把玩家榨干到无法行动 ——');
var life = E.newRun(20261103);
var worst = 0, months = 0, shorts = 0;
for (var k = 0; k < 120 && !life.over; k++) {
  var rr = E.nextMonth(life);
  months++;
  if (life.money < worst) worst = life.money;
  if (rr.log.join('').indexOf('差') >= 0) shorts++;
}
ok('十年内现金不为负', worst >= 0, '最低 ' + worst + ' 元');
ok('十年后仍有存款', life.money > 0 || life.over, '结余 ' + life.money + ' 元 / 共 ' + months + ' 月');
ok('欠账月份不至于占满全程', shorts <= months * 0.5, shorts + '/' + months + ' 个月入不敷出');

console.log('—— 十二、存读档往返 ——');
var sv = fresh(20261104);
sv.money = 300000;
X.payMonth(sv, []);
var snap = JSON.parse(JSON.stringify({ money: sv.money, exp: sv.expense, spent: A.init(sv).spent }));
var back = { money: snap.money, expense: snap.exp, asset: { spent: snap.spent } };
X.init(back);
ok('支出状态可序列化', typeof snap.exp.spent === 'number' && snap.spent > 0,
  'spent ' + snap.spent + ' / 存档 ' + JSON.stringify(snap.exp).length + ' 字节');

console.log(bad === 0 ? ('\n✓ 支出测试全部通过 ' + total + ' 项') : ('\n✗ 失败 ' + bad + ' / ' + total));
process.exit(bad === 0 ? 0 : 1);
