'use strict';
/* #298 内容层覆盖三子项现状探针（只读）
 * ① 县级/市级体系视角：county/city/province/national 各级 M 格
 *    可推池的 affair×size 分布 + 各级 bandGate 体系视角模板数
 * ② 省长(P? no, M) vs 省委书记(P)：province M 池 vs P 池的重合与差异
 * ③ 非政府部门条线（org/prop/united/polaff/npc/court/proc/superv）
 *    在省级/国家级 M/P 的可推模板数 vs 政府部门条线
 * 跑：node _dev/_probe_cover298.js
 */
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, I = ST.svc.inst, G = ST.svc.gen;

function mkState(seed, band, title, dept, kind, lv, sys) {
  var s = E.newRun(seed);
  s.lv = lv;
  s.post = { band: band, prov: '海西省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: kind, lv: lv, sys: sys || 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5, line: '' };
  return s;
}

/* 可选模板池：I.pickable(s, all)（条线过滤 + fitGate + 阶段闸） */
function poolOf(s) {
  return I.pickable(s, ST.content.all().filter(function (t) { return !t.inMonth && !t.esc; }));
}
function dist(pool, keyfn) {
  var d = {};
  pool.forEach(function (t) { var k = keyfn(t); d[k] = (d[k] || 0) + 1; });
  return d;
}
function fmtDist(d) {
  return Object.keys(d).sort(function (a, b) { return d[b] - d[a]; })
    .map(function (k) { return k + '=' + d[k]; }).join(' ');
}

console.log('== ① 各级政府正职（M/chief）可推池：affair 分布（体系视角=deliberative+大 size 占比） ==');
[['county', '县长', '县人民政府', 4], ['city', '市长', '市人民政府', 6], ['province', '省长', '省人民政府', 8], ['national', '政务院总理', '政务院', 10]].forEach(function (cfg) {
  var s = mkState(20261125, cfg[0], cfg[1], cfg[2], 'chief', cfg[3]);
  var pool = poolOf(s);
  var byAf = dist(pool, function (t) { return t.affair; });
  var big = pool.filter(function (t) { return (t.size || 0) >= 1.5; }).length;
  var deliber = pool.filter(function (t) { return t.affair === 'deliberative'; }).length;
  console.log('  ' + cfg[0] + '(' + cfg[1] + ') 池=' + pool.length +
    '  deliberative=' + deliber + '  size>=1.5=' + big +
    '  [' + fmtDist(byAf) + ']');
});

console.log('\n== ② 省长(M) vs 省委书记(P)：池重合与视角差异 ==');
var mGov = poolOf(mkState(20261125, 'province', '省长', '省人民政府', 'chief', 8));
var pParty = poolOf(mkState(20261125, 'province', '省委书记', '省委', 'chair', 9, 'party'));
var idOf = function (t) { return t.id; };
var mIds = {}, pIds = {};
mGov.forEach(function (t) { mIds[t.id] = 1; });
pParty.forEach(function (t) { pIds[t.id] = 1; });
var shared = mGov.filter(function (t) { return pIds[t.id]; }).length;
var onlyM = mGov.filter(function (t) { return !pIds[t.id]; });
var onlyP = pParty.filter(function (t) { return !mIds[t.id]; });
console.log('  省长池=' + mGov.length + '  省委书记池=' + pParty.length + '  重合=' + shared);
console.log('  省长独有 affair 分布: ' + fmtDist(dist(onlyM, function (t) { return t.affair; })));
console.log('  书记独有 affair 分布: ' + fmtDist(dist(onlyP, function (t) { return t.affair; })));
function sample(arr, n, tag) {
  console.log('  -- ' + tag + ' 抽样 --');
  arr.slice(0, n).forEach(function (t) { console.log('     ' + t.id + '  ' + t.title); });
}
sample(onlyP, 8, '省委书记独有（应为党委视角）');
sample(onlyM, 6, '省长独有（应为政府视角）');

console.log('\n== ③ 非政府部门条线：省级与国家级 M/P 可推模板数 ==');
var lines = ['gov', 'org', 'prop', 'united', 'polaff', 'npc', 'court', 'proc', 'superv', 'edu', 'samr'];
console.log('  [省级]');
lines.forEach(function (ln) {
  var mk = (ln === 'gov') ? null : ln;
  var deptM = { gov: '省人民政府', org: '省委组织部', prop: '省委宣传部', united: '省委统战部', polaff: '省委政法委员会', npc: '省民众代表大会常委会', court: '省高级人民法院', proc: '省人民检察院', superv: '省监察委员会', edu: '省教育厅', samr: '省市场监督管理局' }[ln];
  var sys = ['org', 'prop', 'united', 'polaff'].indexOf(ln) >= 0 ? 'party' : (['court', 'proc', 'superv'].indexOf(ln) >= 0 ? 'legal' : (ln === 'npc' ? 'npc' : 'gov'));
  var kindM = (ln === 'npc') ? 'chair' : 'chief';
  var sM = mkState(20261125, 'province', '测试', deptM, kindM, 8, sys);
  var pool = poolOf(sM).filter(function (t) { return t.line === ln; });
  var poolP = (function () {
    var s = mkState(20261125, 'province', '测试', deptM, 'chair', 9, sys);
    return poolOf(s).filter(function (t) { return t.line === ln; });
  })();
  console.log('  ' + ln + pad(ln) + ' M格可推=' + pad(String(pool.length), 4) + ' P格可推=' + pad(String(poolP.length), 4));
});
console.log('  [国家级]');
lines.forEach(function (ln) {
  var deptM = { gov: '政务院', org: '中央组织部', prop: '中央宣传部', united: '中央统战部', polaff: '中央政法委员会', npc: '全国民众代表大会常委会', court: '最高人民法院', proc: '最高人民检察院', superv: '国家监察委员会', edu: '教育部', samr: '国家市场监督管理总局' }[ln];
  var sys = ['org', 'prop', 'united', 'polaff'].indexOf(ln) >= 0 ? 'party' : (['court', 'proc', 'superv'].indexOf(ln) >= 0 ? 'legal' : (ln === 'npc' ? 'npc' : 'gov'));
  var kindM = (ln === 'npc') ? 'chair' : 'chief';
  var sM = mkState(20261125, 'national', '测试', deptM, kindM, 10, sys);
  var pool = poolOf(sM).filter(function (t) { return t.line === ln; });
  console.log('  ' + ln + pad(ln) + ' M格可推=' + pad(String(pool.length), 4));
});
function pad(s, n) { s = String(s); while (s.length < 6) s += ' '; return s; }
