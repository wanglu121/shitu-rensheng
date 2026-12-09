/* 家庭系统回归（用户 2026-11-14 / 2026-11-16）：
 *   ① 家庭维护每月只有一次、三选一（2026-11-16 重构；走动亲属已删除）；
 *   ② 孩子 3 个封顶（canChild），且要孩子不占每月维护槽；
 *   ③ 择偶对象的条件（人脉/口碑/健康）进个人面板、实打实计入晋升
 *      （offers.health / homeBonus / promoBonus / promote.prob().famBoost）。
 * 用法：node _dev/familytest.js
 */
global.window = global;
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
var F = ST.svc.family, E = ST.rt.engine, PR = ST.svc.promote;

/* ---------- 1. 相亲候选带健康维度 ---------- */
console.log('\n[1] 相亲候选：人脉/口碑/健康/风险 四样齐全');
var s1 = E.newRun(20261114, {});
s1.age = 26;
var cands = F.offers(s1, 4);
ok(cands.length === 4, '给 4 位候选', String(cands.length));
var noH = cands.filter(function (c) { return typeof c.health !== 'number'; });
ok(!noH.length, '每位候选都带 health 数值', noH.map(function (c) { return c.id; }).join(','));
ok(cands.every(function (c) { return c.health >= -3 && c.health <= 6; }),
  'health 在合理区间 [-3,6]', cands.map(function (c) { return c.name + ':' + c.health; }).join(','));

/* ---------- 2. 家庭维护每月一次、三选一（2026-11-16 重构） ---------- */
console.log('\n[2] 家庭维护：接触期三选一，每月只能挑一件，换月重置');
var s2 = E.newRun(20261114, {});
s2.age = 26;
s2.money = 100000;
var cand2 = F.offers(s2, 4)[0];
F.startCourt(s2, cand2);
var l0 = s2.family.love;
var r1 = F.act(s2, 'walk');                 /* 散步：不花钱 */
ok(r1 && r1.ok === true, '第一件（散步）成功', JSON.stringify(r1));
ok(s2.family.love > l0, '感情上涨 ' + l0 + ' → ' + s2.family.love);
var r2 = F.act(s2, 'date');
ok(r2 && r2.ok === false, '同月第二件被拦（每月只有一次）', JSON.stringify(r2));
ok(F.actLeft(s2.family, s2) === false, 'actLeft 本月为 false');
s2.date.m = (s2.date.m >= 12) ? 1 : s2.date.m + 1;   /* 翻到下个月 */
ok(F.actLeft(s2.family, s2) === true, '换月后恢复可选');
var r3 = F.act(s2, 'date');
ok(r3 && r3.ok === true, '换月后另一件成功', JSON.stringify(r3));

/* ---------- 2b. 婚后三选一：冷淡全家负向可行，也占当月唯一一次 ---------- */
console.log('\n[2b] 婚后维护：聚餐/出去玩/冷淡全家 三选一');
var s2b = E.newRun(20261114, {});
s2b.age = 26;
s2b.money = 100000;
var cb = F.offers(s2b, 4)[0];
F.startCourt(s2b, cb);
s2b.family.love = 80;
s2b.family.courtSince = { y: s2b.date.y - 1, m: s2b.date.m };
F.marry(s2b);
var lb = s2b.family.love;
var rc = F.act(s2b, 'cold');
ok(rc && rc.ok === true && rc.add < 0, '冷淡全家可行且感情下降', JSON.stringify(rc));
ok(s2b.family.love < lb, '感情 ' + lb + ' → ' + s2b.family.love);
var rc2 = F.act(s2b, 'feast');
ok(rc2 && rc2.ok === false, '冷淡后同月不能再聚餐', JSON.stringify(rc2));
s2b.date.m = (s2b.date.m >= 12) ? 1 : s2b.date.m + 1;
var rc3 = F.act(s2b, 'outing');
ok(rc3 && rc3.ok === true && rc3.add > 0, '换月后花钱出去玩成功', JSON.stringify(rc3));
ok(s2b.money < 100000, '出去玩扣了钱', String(s2b.money));

/* ---------- 2c. 选项结构（2026-11-16 重设计） ---------- */
console.log('\n[2c] 维护选项：两段各三件，含免费项与负向项');
ok(F.ACTS.length === 3 && F.HOME.length === 3,
  '接触期/婚后各 3 个选项', F.ACTS.length + '/' + F.HOME.length);
ok(F.ACTS.some(function (d) { return d.cost === 0 && d.love[0] > 0; }), '接触期有免费正向项');
ok(F.HOME.some(function (d) { return d.key === 'cold' && d.love[0] < 0; }), '婚后含负向「冷淡全家」');
ok(F.HOME.every(function (d) { return d.key === 'cold' || d.cost > 0; }), '婚后正向项均需花钱');

/* ---------- 2d. 要孩子的亲密度门槛（2026-11-16 用户要求） ---------- */
console.log('\n[2d] 要孩子：亲密度 ≥60 才行');
var s2d = E.newRun(20261114, {});
var f2d = F.init(s2d);
f2d.married = true;
f2d.spouse = F.offers(s2d, 1)[0];
f2d.love = 55;
s2d.age = 30;
ok(F.canChild(s2d) === false, '感情 55（<60）不能要孩子', String(f2d.love));
f2d.love = 60;
ok(F.canChild(s2d) === false, '感情达标但未准备开支不能要孩子');
s2d.money = 10000;
ok(F.canChild(s2d) === true, '感情与开支条件同时达标可以要孩子', String(f2d.love));

/* ---------- 2e. 月度衰减：不维护感情就掉（2026-11-16 用户要求） ---------- */
console.log('\n[2e] 月度结算：上月未维护 → 感情 -1（婚后不再只增不减）');
var s2e = E.newRun(20261114, {});
var f2e = F.init(s2e);
f2e.married = true;
f2e.spouse = F.offers(s2e, 1)[0];
f2e.love = 70;
s2e.date = { y: 2027, m: 5 };            /* nextMonth 已翻到新月份 */
F.monthEnd(s2e);
ok(f2e.love === 69, '从未维护：70 → 69', String(f2e.love));
f2e.lastMaint = { y: 2027, m: 4 };       /* 刚结束的上个月维护过 */
F.monthEnd(s2e);
ok(f2e.love === 69, '上月维护过：不再扣', String(f2e.love));
var s2f = E.newRun(20261114, {});
s2f.date = { y: 2027, m: 5 };
F.monthEnd(s2f);
ok(!s2f.family.love, '未婚无对象不结算');
var s2g = E.newRun(20261114, {});
s2g.age = 26;
var cg = F.offers(s2g, 4)[0];
F.startCourt(s2g, cg);
F.act(s2g, 'walk');
ok(!!(s2g.family.lastMaint && s2g.family.lastMaint.y === s2g.date.y && s2g.family.lastMaint.m === s2g.date.m),
  '维护后 lastMaint 记为当月');

/* ---------- 3. 家庭助力：未婚无、已婚有、公式与封顶 ---------- */
console.log('\n[3] 家庭助力 homeBonus/promoBonus');
var s3 = E.newRun(20261114, {});
s3.age = 26;
var hb0 = F.homeBonus(s3);
ok(hb0.married === false && hb0.mult === 1, '未婚 mult=1', JSON.stringify(hb0));
var cand = F.offers(s3, 4)[0];
F.startCourt(s3, cand);
s3.money = 1000000;
s3.family.love = 80;
s3.family.courtSince = { y: s3.date.y - 1, m: s3.date.m };  /* 快进处满 3 个月 */
F.marry(s3);
var hb1 = F.homeBonus(s3);
ok(hb1.married === true, '已婚后 homeBonus 生效', JSON.stringify(hb1));
ok(typeof hb1.health === 'number', 'homeBonus 带健康维度');
var expect = Math.max(0.95, Math.min(1.10, 1 + (hb1.net + hb1.rep + hb1.health) / 150));
ok(Math.abs(hb1.mult - expect) < 0.001, 'mult 符合 1+sum/150 夹 [0.95,1.10]', hb1.mult + ' vs ' + expect);
ok(hb1.mult >= 0.95 && hb1.mult <= 1.10, 'mult 在封顶区间内', String(hb1.mult));
ok(F.promoBonus(s3) === hb1.mult, 'promoBonus 与 homeBonus.mult 一致');

/* ---------- 4. 晋升链 famBoost ---------- */
console.log('\n[4] 晋升概率带 famBoost 字段');
var pr = PR.prob(s3);
ok(pr && typeof pr.famBoost === 'number', 'prob() 返回 famBoost', pr ? String(pr.famBoost) : 'prob 为 null');
if (pr) ok(Math.abs(pr.famBoost - hb1.mult) < 0.001, 'famBoost = 家庭助力 mult', pr.famBoost + ' vs ' + hb1.mult);

/* ---------- 5. 孩子 3 个封顶 ---------- */
console.log('\n[5] 孩子 3 个封顶');
var s5 = E.newRun(20261114, {});
var f5 = F.init(s5);
f5.married = true;
f5.spouse = F.offers(s5, 1)[0];
f5.love = 90;
s5.money = 10000000;
s5.age = 30;
F.haveChild(s5);
ok(F.haveChild(s5) === null, '不能在同月重复新增孩子');
s5.date.y++; F.haveChild(s5);
s5.date.y++; F.haveChild(s5);
ok(f5.kids === 3, '相隔一年新增 3 个成功', String(f5.kids));
ok(F.canChild(s5) === false, '第 4 个被 canChild 拦下');
ok(F.haveChild(s5) === null, 'haveChild 第 4 次返回 null');
ok(F.actLeft(s5.family, s5) === true, '要孩子不占每月维护槽');
/* 2026-11-18：家庭成员要显示年龄/姓名——配偶有 age、每个孩子有 name+出生年月 */
ok(typeof f5.spouse.age === 'number' && f5.spouse.age >= 22, '配偶有年龄字段', String(f5.spouse.age));
ok(Array.isArray(f5.kidAt) && f5.kidAt.length === 3, 'kidAt 记了 3 个孩子的出生', JSON.stringify(f5.kidAt));
ok(f5.kidAt.every(function (k) { return k.name && typeof k.y === 'number' && typeof k.m === 'number'; }),
  '每个孩子有姓名与出生年月', JSON.stringify(f5.kidAt));
ok(typeof F.offers(s5, 1)[0].age === 'number', '相亲候选人带年龄字段');

console.log('\n合计：' + pass + ' PASS / ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
