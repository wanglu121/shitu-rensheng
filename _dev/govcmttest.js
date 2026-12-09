'use strict';
/* 常委副县长/常委副市长（用户 2026-11-17：政府一般有 2-3 人入常——正职、常务副、
 * 分管重要领域的副职）：
 *   · PP.candidate：county/city/province 政府副职按 20% 概率带 standing 标记
 *     （独立子流掷骰，不扰动主候选 rng 流）；乡镇/国家层不掷；常务副（exec）不掷。
 *   · orgMembership：standing 副县长 committee=true（与 roles 显示口径统一——
 *     此前 roles 已有 20% 副职入常显示、orgMembership 却恒 false 的两套口径）。
 *   · PP.roles：standing 副县长 ①段显示「××县委常委」；旧存档无标记回落原 20% 掷骰。
 *   · OF.apply：standing 透传 s.post（转任时随 c.prev 防重复任命）。
 *   · 文书：常委副县长 seq 仍 A1+B2，A₁ 上级党委文件含「任××县委常委」帽；
 *     普通副县长 A₁ 不写常委。
 *   · 入常门槛：常委副县长来源可竞党委副书记（sysPool 不过滤 party 班子岗）。
 * 跑：node _dev/govcmttest.js
 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'].forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/offers.js', 'L2-services/appoint.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers, AP = ST.svc.appoint;
var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra ? '  (' + extra + ')' : ''));
}

console.log('—— 一、PP.candidate 生成 ——');
var s0 = ST.model.create(777001, {});
s0.lv = 4; s0.post.band = 'county';
PP.init(s0, ST.svc.rng.at(s0.seed, 'g0')); PP.refresh(s0, false);
var cmtN = 0, tot = 0;
for (var i = 0; i < 300; i++) {
  var c = PP.candidate(s0, ST.svc.rng.at(s0.seed, 'g1'), { band: 'county', lv: 4, kind: 'deputy', vary: 'v' + i });
  if (c.sys !== 'gov' || c.title !== '副县长') continue;
  tot++;
  if (c.standing) cmtN++;
}
ok('副县长候选样本足够', tot >= 200, tot + ' 个');
ok('常委副县长约 20%（10%~35%）', tot > 0 && cmtN / tot > 0.10 && cmtN / tot < 0.35, (cmtN / tot * 100).toFixed(1) + '%');
ok('同起点计数器可复现（重置 _cmtSeq 后同骰同果）', (function () {
  s0._cmtSeq = 0;
  var a = PP.candidate(s0, ST.svc.rng.at(s0.seed, 'g1'), { band: 'county', lv: 4, kind: 'deputy', vary: 'v0' });
  s0._cmtSeq = 0;
  var b = PP.candidate(s0, ST.svc.rng.at(s0.seed, 'g1'), { band: 'county', lv: 4, kind: 'deputy', vary: 'v0' });
  return !!a.standing === !!b.standing;
})());
ok('常务副县长恒带常委身份（exec 本就入常，2026-12-09 口径）', (function () {
  var e = PP.candidate(s0, ST.svc.rng.at(s0.seed, 'g2'), { band: 'county', lv: 4, kind: 'exec', vary: 'x1' });
  return e.standing;
})());
ok('乡镇副镇长不入常', !(function () {
  var t = PP.candidate(s0, ST.svc.rng.at(s0.seed, 'g3'), { band: 'town', lv: 4, kind: 'deputy', vary: 'x2' });
  return t.standing;
})(), '');
ok('国家层副职不掷（另设 lv>=10 门槛）', !(function () {
  var n = PP.candidate(s0, ST.svc.rng.at(s0.seed, 'g4'), { band: 'national', lv: 8, kind: 'deputy', vary: 'x3' });
  return n.standing;
})());

console.log('—— 二、orgMembership 三态 ——');
function mShip(post) { return AP.orgMembership(null, post); }
ok('常委副县长（standing）进常委会', mShip({ band: 'county', kind: 'deputy', title: '副县长', sys: 'gov', standing: true, org: { top: '随云县人民政府' }, deptName: '随云县人民政府' }).committee === true);
ok('普通副县长不进常委会', mShip({ band: 'county', kind: 'deputy', title: '副县长', sys: 'gov', org: { top: '随云县人民政府' }, deptName: '随云县人民政府' }).committee === false);
ok('常务副县长进常委会', mShip({ band: 'county', kind: 'exec', title: '副县长', base: '副县长', sys: 'gov', org: { top: '随云县人民政府' }, deptName: '随云县人民政府' }).committee === true);
ok('常委副县长仍算政府班子成员（board）', mShip({ band: 'county', kind: 'deputy', title: '副县长', sys: 'gov', standing: true, org: { top: '随云县人民政府' }, deptName: '随云县人民政府' }).board === true);

console.log('—— 三、PP.roles 显示 ——');
function mkS(seed, standing) {
  return { seed: seed, lv: 4, name: '测试', post: {
    band: 'county', kind: 'deputy', title: '副县长', sys: 'gov', base: '副县长',
    org: { top: '随云县人民政府' }, deptName: '随云县人民政府',
    prov: '江南省', city: '潮阳市', county: '随云县',
    standing: standing } };
}
var r1 = PP.roles(mkS(555001, true));
ok('常委副县长 ①段为「县委常委」', /常委$/.test(r1.committee || ''), r1.committee);
ok('常委副县长 ③段仍是副县长（可带分管后缀）', /^副县长/.test(r1.admin || ''), r1.admin);
var showN = 0;
for (var j = 0; j < 200; j++) {
  if (PP.roles(mkS(900000 + j, undefined)).committee) showN++;
}
ok('旧档（无标记）回落 20% 掷骰，显示率 8%~35%', showN / 200 > 0.08 && showN / 200 < 0.35, showN + '/200');
ok('显式 standing=false 不显示常委', PP.roles(mkS(555001, false)).committee === null);

console.log('—— 四、OF.apply 落地透传 ——');
var s3 = ST.model.create(888001, {});
s3.lv = 3; s3.post.band = 'county';
PP.init(s3, ST.svc.rng.at(s3.seed, 'h1')); PP.refresh(s3, false);
var cc = null;
for (var k = 0; k < 400 && !cc; k++) {
  var cx = PP.candidate(s3, ST.svc.rng.at(s3.seed, 'h2'), { band: 'county', lv: 4, kind: 'deputy', vary: 'u' + k });
  if (cx.standing && cx.title === '副县长' && cx.sys === 'gov') cc = cx;
}
ok('找到常委副县长候选', !!cc, cc && cc.title);
if (cc) {
  s3.pendingOffer = { type: 'promote', list: [cc] };
  OF.apply(s3, 0);
  ok('落地后 s.post.standing=true', s3.post.standing === true, s3.post.title);
  ok('落地后职务仍是副县长', s3.post.title === '副县长', s3.post.title);
  var r3 = PP.roles(s3);
  ok('落地后身份串接含常委', /常委$/.test(r3.committee || ''), r3.committee);
}

console.log('—— 五、任命文书 ——');
var s4 = ST.model.create(2026, {});
s4.lv = 4; s4.name = '张启明';
PP.init(s4, ST.svc.rng.at(s4.seed, 'd0')); PP.refresh(s4, false);
var c4 = null, c5 = null;
for (var m = 0; m < 400; m++) {
  var cy = PP.candidate(s4, ST.svc.rng.at(s4.seed, 'd1'), { band: 'county', lv: 4, kind: 'deputy', vary: 'w' + m });
  if (cy.title !== '副县长' || cy.sys !== 'gov') continue;
  if (cy.standing && !c4) c4 = cy;
  if (!cy.standing && !c5) c5 = cy;
}
ok('文书用例样本齐（常委/普通各一）', !!c4 && !!c5);
if (c4) {
  var seq4 = AP.sequence(s4, c4, null);
  ok('常委副县长 seq 仍为 A1+B2', seq4.seq.join(',') === 'A1,B2', seq4.seq.join(','));
  var pack4 = AP.appointPack(s4, c4, 'promote');
  var a14 = pack4.files.filter(function (f) { return f.type === 'A1'; })[0];
  ok('常委副县长 A₁ 上级党委文件含「任××县委常委」帽', a14 && /同志任[^，。]*常委/.test(a14.body), a14 && a14.body);
  ok('常委副县长 B₂ 任命副县长（法定名）', pack4.files.some(function (f) { return f.type === 'B2' && /副县长/.test(f.body); }));
  var bad4 = pack4.files.filter(function (f) { return f.red; }).length;
  ok('常委副县长文书零红线', bad4 === 0, bad4 + ' 处');
}
if (c5) {
  var pack5 = AP.appointPack(s4, c5, 'promote');
  var a15 = pack5.files.filter(function (f) { return f.type === 'A1'; })[0];
  ok('普通副县长 A₁ 不写「任常委」帽（「常委会会议」程序措辞不算）', a15 && !/同志任[^，。]*常委/.test(a15.body), a15 && a15.body);
}

console.log('—— 六、入常门槛联动 ——');
var s6 = ST.model.create(314159, {});
s6.lv = 4;
PP.init(s6, ST.svc.rng.at(s6.seed, 'e0')); PP.refresh(s6, false);
s6.post.band = 'county'; s6.post.kind = 'deputy'; s6.post.title = '副县长';
s6.post.base = '副县长'; s6.post.sys = 'gov'; s6.post.standing = true;
s6.post.deptName = s6.post.deptName || '随云县人民政府';
var hasFs6 = [4, 5].some(function (L) {
  return OF.sysPool(s6, L).some(function (p) { return p.sys === 'party' && /副书记/.test(p.title); });
});
ok('常委副县长来源可见党委副书记岗（入常门槛放行）', hasFs6);
s6.post.standing = undefined; delete s6.post.standing;
var hasFs7 = [4, 5].some(function (L) {
  return OF.sysPool(s6, L).some(function (p) { return p.sys === 'party' && /副书记/.test(p.title); });
});
ok('普通副县长被入常门槛拦截党委副书记岗', !hasFs7);

console.log('');
console.log(bad === 0 ? '全部通过：' + total + ' 项' : '❌ 失败 ' + bad + ' / ' + total + ' 项');
process.exit(bad === 0 ? 0 : 1);
