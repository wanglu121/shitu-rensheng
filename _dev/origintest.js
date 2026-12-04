/* 出身护栏 + 学历年龄绑定验收（M0 批次1b，DESIGN-PERSON 2026-11-27）
 * 用法：node _dev/origintest.js
 * 只测「机制存在且方向正确」：起始覆盖 / 下限托底 / 上限封顶 /
 * 干部子弟 band 判定 / 学历→起始年龄 / 无出身与老档 no-op。不做平衡评价。
 */
global.window = global;
var ST = require('./_loadall.js')();
var M = ST.model, AP = ST.svc.apply, E = ST.rt.engine;
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}

/* ---------- 1. 学历→起始年龄 ---------- */
console.log('\n[1] 学历绑定起始年龄');
ok(M.create(1, { education: 'bachelor' }).age === 22, '本科 22 岁');
ok(M.create(1, { education: 'master' }).age === 24, '硕士 24 岁');
ok(M.create(1, { education: 'doctor' }).age === 27, '博士 27 岁');
ok(M.create(1, {}).age === 22, '无学历字段回落 22（老档兼容）');

/* ---------- 2. 四类出身起始覆盖 ---------- */
console.log('\n[2] 出身起始覆盖（県/乡镇 band）');
function s0(origin, band) {
  return M.create(1, { origin: origin, post: { band: band || 'county' } });
}
var a = s0('ruralScholar');
ok(a.attrs.rep === 70 && a.attrs.net === 15 && a.attrs.risk === 10, '农村做题家 rep70/net15/risk10',
   JSON.stringify(a.attrs));
var b = s0('countyOfficial', 'county');
ok(b.attrs.net === 45 && b.attrs.sub === 65, '县城干部子弟（县）net45/sub65', JSON.stringify(b.attrs));
var c = s0('veteran');
ok(c.attrs.health === 100 && c.attrs.risk === 15 && c.attrs.rep === 65, '退伍军人 health100/risk15/rep65', JSON.stringify(c.attrs));
var d = s0('merchant');
ok(d.attrs.sub === 70 && d.attrs.net === 30, '城市商人子弟 sub70/net30', JSON.stringify(d.attrs));

/* ---------- 3. 干部子弟 net45 仅县/乡镇 ---------- */
console.log('\n[3] 干部子弟 band 判定');
ok(s0('countyOfficial', 'town').attrs.net === 45, '乡镇 band net45 生效');
ok(s0('countyOfficial', 'county').attrs.net === 45, '县 band net45 生效');
var city = s0('countyOfficial', 'city');
ok(city.attrs.net === 20, '市 band net45 不生效（回落默认20）', 'net=' + city.attrs.net);
var nat = s0('countyOfficial', 'national');
ok(nat.attrs.net === 20, '中央 band net45 不生效（回落默认20）', 'net=' + nat.attrs.net);

/* ---------- 4. 下限托底 / 上限封顶（clampToOrigin） ---------- */
console.log('\n[4] 护栏钳制 clampToOrigin');
var t = s0('ruralScholar');
t.attrs.rep = 30; t.attrs.net = 5; M.clampToOrigin(t);
ok(t.attrs.rep === 65, '做题家 rep 下限 65 托底', 'rep=' + t.attrs.rep);
ok(t.attrs.net === 10, '做题家 net 下限 10 托底', 'net=' + t.attrs.net);
var v = s0('veteran');
v.attrs.health = 20; v.attrs.risk = 95; M.clampToOrigin(v);
ok(v.attrs.health === 65, '军人 health 下限 65 托底', 'health=' + v.attrs.health);
ok(v.attrs.risk === 70, '军人 risk 上限 70 封顶', 'risk=' + v.attrs.risk);
var m = s0('merchant');
m.attrs.sub = 10; M.clampToOrigin(m);
ok(m.attrs.sub === 60, '商人 sub 下限 60 托底', 'sub=' + m.attrs.sub);

/* ---------- 5. 无出身/老档 no-op ---------- */
console.log('\n[5] 无出身与老档 no-op');
var none = M.create(1, {});
var before = JSON.stringify(none.attrs);
M.clampToOrigin(none);
ok(JSON.stringify(none.attrs) === before, '无 origin 时 clampToOrigin 不改变属性');
ok(M.create(1, {}).origin === null, 'origin 字段存在且值为 null（无出身）');

/* ---------- 6. apply.delta 结算后也夹一次 ---------- */
console.log('\n[6] apply.delta 结算后钳制');
var ap = s0('ruralScholar');
ap.attrs.rep = 64;
AP.delta(ap, { rep: -3 });   /* 结算后应被出身下限拉回 65 */
ok(ap.attrs.rep >= 65, '做题家 rep 结算后不低于 65', 'rep=' + ap.attrs.rep);

console.log('\n' + (fail === 0 ? '✅ 全通过' : '❌ 失败') + '（' + (pass + fail) + ' 项，失败 ' + fail + '）');
process.exit(fail === 0 ? 0 : 1);
