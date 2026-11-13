/* 家庭系统三项需求回归（用户 2026-11-14）：
 *   ① 走动亲属每月只能一次（kinVisit/kinLeft）；
 *   ② 孩子 3 个封顶（canChild）；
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

/* ---------- 2. 走动亲属每月一次 ---------- */
console.log('\n[2] 走动亲属：每月一次，换月重置');
var s2 = E.newRun(20261114, {});
s2.money = 100000;
var net0 = s2.attrs.net;
var r1 = F.kinVisit(s2);
ok(r1 && r1.ok === true, '第一次走动成功', JSON.stringify(r1));
ok(s2.attrs.net > net0, '人脉上涨 ' + net0 + ' → ' + s2.attrs.net);
var r2 = F.kinVisit(s2);
ok(r2.ok === false, '同月第二次被拦', JSON.stringify(r2));
ok(F.kinLeft(s2) === false, 'kinLeft 本月为 false');
s2.date.m = (s2.date.m >= 12) ? 1 : s2.date.m + 1;   /* 翻到下个月 */
ok(F.kinLeft(s2) === true, '换月后恢复可走动');
var r3 = F.kinVisit(s2);
ok(r3 && r3.ok === true, '换月后走动成功', JSON.stringify(r3));

/* ---------- 3. 家庭助力：未婚无、已婚有、公式与封顶 ---------- */
console.log('\n[3] 家庭助力 homeBonus/promoBonus');
var s3 = E.newRun(20261114, {});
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
F.haveChild(s5); F.haveChild(s5); F.haveChild(s5);
ok(f5.kids === 3, '连生 3 个成功', String(f5.kids));
ok(F.canChild(s5) === false, '第 4 个被 canChild 拦下');
ok(F.haveChild(s5) === null, 'haveChild 第 4 次返回 null');

console.log('\n合计：' + pass + ' PASS / ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
