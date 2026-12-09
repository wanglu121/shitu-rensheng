/* 出身护栏 + 学历定级/层级验收（M0 批次1b + 2026-12-06 重设计）
 * 用法：node _dev/origintest.js
 * 覆盖：学历→年龄/定级/层级、出身起始覆盖(含真实 newRun 入口 bug 修复)、
 *       锚点托底与情境衰减、商人忠诚随 risk 散、矛盾钩子、risk 统一基线、老档 no-op。
 */
global.window = global;
var ST = require('./_loadall.js')();
var M = ST.model, AP = ST.svc.apply, E = ST.rt.engine, EN = ST.svc.entry;
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}

/* ---------- 1. 学历→起始年龄 + 定级（开局字段，走真实入口 E.newRun） ---------- */
console.log('\n[1] 学历绑定年龄与起始职级');
ok(E.newRun(11, { education: 'bachelor' }).age === 22, '真实入口：本科 22 岁');
ok(E.newRun(11, { education: 'master' }).age === 24, '真实入口：硕士 24 岁');
ok(E.newRun(11, { education: 'doctor' }).age === 27, '真实入口：博士 27 岁');
ok(E.newRun(11, {}).age === 22, '真实入口：无学历字段回落 22（老档兼容）');
ok(E.newRun(11, { education: 'bachelor' }).lv === 0, '真实入口：本科起步 lv0 科员');
ok(E.newRun(11, { education: 'master' }).lv === 1, '真实入口：硕士起步 lv1 四主');
ok(E.newRun(11, { education: 'doctor' }).lv === 2, '真实入口：博士起步 lv2 二主');
ok(E.newRun(11, { education: 'doctor', lv: 5 }).lv === 5, '真实入口：显式 lv 优先于学历定级（debug 跳转）');

/* ---------- 2. 学历→起点层级权重（EN.bandsFor） ---------- */
console.log('\n[2] 学历起点层级分表');
function bandsOf(ed) { return EN.bandsFor({ education: ed }).map(function (b) { return b.band + ':' + b.w; }).join(','); }
ok(bandsOf('bachelor') === 'town:0.4,county:0.6', '本科仅乡镇/县', bandsOf('bachelor'));
ok(/city:0\.6/.test(bandsOf('master')) && /province:0\.3/.test(bandsOf('master')) &&
   /county:0\.1/.test(bandsOf('master')) && !/town|central/.test(bandsOf('master')),
   '硕士 市60/省30/县10', bandsOf('master'));
ok(/province:0\.4/.test(bandsOf('doctor')) && /central:0\.4/.test(bandsOf('doctor')) &&
   /city:0\.2/.test(bandsOf('doctor')) && !/town|county:/.test(bandsOf('doctor')),
   '博士 省40/部委40/市20', bandsOf('doctor'));

/* ---------- 3. 真实 newRun 入口：出身起始覆盖（bug 修复） ---------- */
console.log('\n[3] 真实开局路径的出身起始覆盖');
function s0(origin, band) {
  return M.create(1, { origin: origin, post: { band: band || 'county' } });
}
var a = s0('ruralScholar');
ok(a.attrs.rep === 70 && a.attrs.net === 15, '直调 M.create：做题家 rep70/net15', JSON.stringify(a.attrs));
/* 真实 newRun：随机赋值之后覆盖必须落到最终值（旧 bug 在此暴露） */
var rs = E.newRun(12345, { origin: 'ruralScholar' });
ok(rs.attrs.rep === 70 && rs.attrs.net === 15, '真实 newRun：做题家 rep70/net15 不被随机冲掉',
   'rep=' + rs.attrs.rep + ' net=' + rs.attrs.net);
var vs = E.newRun(12345, { origin: 'veteran' });
ok(vs.attrs.health === 100 && vs.attrs.rep === 65, '真实 newRun：军人 health100/rep65',
   'health=' + vs.attrs.health + ' rep=' + vs.attrs.rep);
var ms = E.newRun(12345, { origin: 'merchant' });
ok(ms.attrs.sub === 70 && ms.attrs.net === 30, '真实 newRun：商人 sub70/net30',
   'sub=' + ms.attrs.sub + ' net=' + ms.attrs.net);
/* risk 统一基线 12（出身不再给 risk 起始） */
ok(rs.attrs.risk === 12 && vs.attrs.risk === 12 && ms.attrs.risk === 12,
   '四类 risk 统一基线 12', 'r=' + rs.attrs.risk + '/' + vs.attrs.risk + '/' + ms.attrs.risk);

/* ---------- 4. 干部子弟 countyOnly + 离县衰减 ---------- */
console.log('\n[4] 干部子弟 band 判定与离县衰减');
ok(M.create(1, { origin: 'countyOfficial', post: { band: 'town' } }).attrs.net === 45, '乡镇 band net45 生效');
ok(M.create(1, { origin: 'countyOfficial', post: { band: 'county' } }).attrs.net === 45, '县 band net45 生效');
var city = M.create(1, { origin: 'countyOfficial', post: { band: 'city' } });
ok(city.attrs.net !== 45, '市 band net45 不生效', 'net=' + city.attrs.net);
var co = M.create(1, { origin: 'countyOfficial', post: { band: 'province' } });
co.attrs.net = 30; M.clampToOrigin(co);
ok(co.attrs.net === 30, '离县后 net 不再托底到 35（可重新挣）', 'net=' + co.attrs.net);

/* ---------- 5. 锚点托底与商人忠诚可散 ---------- */
console.log('\n[5] 锚点托底与情境击穿');
var t = s0('ruralScholar');
t.attrs.rep = 30; M.clampToOrigin(t);
ok(t.attrs.rep === 65, '做题家 rep 锚点 65 托底', 'rep=' + t.attrs.rep);
var m1 = s0('merchant');
m1.attrs.sub = 70; m1.attrs.risk = 12; M.clampToOrigin(m1);
ok(m1.attrs.sub === 70, '商人 risk=12 时 sub 保持 70', 'sub=' + m1.attrs.sub);
var m2 = s0('merchant');
m2.attrs.sub = 70; m2.attrs.risk = 50; M.clampToOrigin(m2);
ok(m2.attrs.sub < 70, '商人 risk=50 时 sub 下滑（忠诚散了）', 'sub=' + m2.attrs.sub);
var m3 = s0('merchant');
m3.attrs.sub = 70; m3.attrs.risk = 100; M.clampToOrigin(m3);
ok(m3.attrs.sub <= 20, '商人 risk=100 时 sub 降到地板 20', 'sub=' + m3.attrs.sub);

/* ---------- 6. 矛盾钩子 ---------- */
console.log('\n[6] 矛盾→玩法出口');
var hi = M.create(1, { origin: 'ruralScholar', post: { band: 'province' } });
var d1 = { net: 2 }; M.originGain(hi, d1, { source: 'bureau' });
ok(Math.abs(d1.net - 1.4) < 1e-9, '做题家高层 bureau net 增益 ×0.7', 'net=' + d1.net);
var lo = M.create(1, { origin: 'ruralScholar', post: { band: 'county' } });
var d2 = { net: 2 }; M.originGain(lo, d2, { source: 'bureau' });
ok(d2.net === 2, '做题家基层不打折', 'net=' + d2.net);
var vt = s0('veteran');
var d3 = { sub: 2 }; M.originGain(vt, d3, { style: 'round' });
ok(d3.sub === 1, '军人圆融选项 sub ×0.5', 'sub=' + d3.sub);
var d4 = { rep: 2 }; M.originGain(vt, d4, { style: 'forthright' });
ok(d4.rep === 4, '军人耿直选项 rep ×2', 'rep=' + d4.rep);

/* ---------- 7. 学历提拔助力配置 ---------- */
console.log('\n[7] 学历提拔助力配置');
var EP = ST.cfg.score && ST.cfg.score.eduPromo;
ok(!!EP, 'eduPromo 配置存在');
ok(EP && EP.town.master === 1.00 && EP.central.master > EP.city.master && EP.city.master > EP.county.master,
   '助力随层级递增、基层为零', JSON.stringify(EP && EP.county));
ok(EP && Object.keys(EP).every(function (b) { return EP[b].bachelor === 1.0; }),
   '本科恒为基线 1.0');

/* ---------- 8. 端到端：markDone → apply.delta 透传 source/style ---------- */
console.log('\n[8] 结算链透传（钩子真实激活）');
var G = ST.svc.gen;
var es = E.newRun(777, { origin: 'ruralScholar', education: 'doctor' });
es.post.band = 'province'; es.lv = 6; es.attrs.net = 40;
/* 找一个 bureau 来源的待办，记录 rec 是否带 source */
var list = G.instances(es);
var found = null;
for (var i = 0; i < list.length && !found; i++) if (list[i].source === 'bureau') found = list[i];
ok(!!found, '存在上级交办来源的待办（供钩子验证）');
if (found) {
  var rec = G.markDone(es, found.uid, 0);
  ok(rec && rec.source === 'bureau', 'markDone 的 rec 带上 source', rec && rec.source);
  ok(rec && (rec.style === null || rec.style === 'round' || rec.style === 'forthright'),
     'rec.style 为 null 或明确风格', rec && rec.style);
}
/* styleOf 识别：明确词命中、普通文本不误伤 */
ok(M.styleOf('照章办事，据理力争') === 'forthright', 'styleOf 识别耿直文本');
ok(M.styleOf('敬酒三杯，灵活通融') === 'round', 'styleOf 识别圆融文本');
ok(M.styleOf('召开会议研究事项') === null, 'styleOf 普通文本不误判');

/* ---------- 9. 无出身/老档 no-op ---------- */
console.log('\n[9] 无出身与老档 no-op');
var none = M.create(1, {});
var before = JSON.stringify(none.attrs);
M.clampToOrigin(none); M.applyOriginStart(none);
ok(JSON.stringify(none.attrs) === before, '无 origin 时钩子不改变属性');
ok(M.create(1, {}).origin === null, 'origin 字段存在且值为 null');

console.log('\n' + (fail === 0 ? '✅ 全通过' : '❌ 失败') + '（' + (pass + fail) + ' 项，失败 ' + fail + '）');
process.exit(fail === 0 ? 0 : 1);
