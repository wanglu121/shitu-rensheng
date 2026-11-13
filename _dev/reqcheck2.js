/* 用户 2026-11-14 最后一轮核对 ①岗位生成合理性 ②跨系统任命文书
 * 用法：node _dev/reqcheck2.js
 * 输出全是"实例证据"：岗位三段身份、跨级高配命中、任命文书全文摘要。
 * 注意：PP.init/refresh 会按 band/lv 重算职务名，故核验特定岗位时必须在
 * refresh 之后覆盖 s.post 字段，模拟"任命落地后的真实岗位"。 */
global.window = global;
var ST = require('./_loadall.js')();
var PP = ST.svc.postpath, AP = ST.svc.appoint, P = ST.cfg.posts, M = ST.model;

function baseState() {
  var s = M.create(2026, {});
  s.name = '沈既明';
  var rng = ST.svc.rng.at(s.seed, 't');
  PP.init(s, rng); PP.refresh(s, false);
  return s;
}
function setPost(s, band, kind, title, dept, lv, sys, geo) {
  s.lv = lv;
  s.post = { band: band, kind: kind, title: title, deptName: dept, sys: sys || 'gov',
    core: 0.7, base: title, org: { band: band, top: dept, mid: '', sec: '', sub: '' } };
  if (geo) Object.keys(geo).forEach(function (k) { s.post[k] = geo[k]; });
  return s;
}
function line(t) { console.log('\n---- ' + t + ' ----'); }

/* ============ ① 岗位生成：三段身份 ============ */
line('①a 常务副县长（用户例：县委常委＋县政府组委会副书记＋常务副县长）');
var s1 = baseState(); setPost(s1, 'county', 'exec', '常务副县长', '望江县人民政府', 5);
var r1 = PP.roles(s1);
console.log('  ①段决策层: ' + r1.committee + '\n  ②段组委会: ' + r1.board + '\n  ③段行政: ' + r1.admin);

line('①b 副县长兼公安局局长（用户例「副市长兼市公安局局长」同构，县级）');
var s2 = baseState(); setPost(s2, 'county', 'chief', '副县长兼公安局局长', '望江县公安局', 4, 'police');
var r2 = PP.roles(s2);
console.log('  ①段决策层: ' + r2.committee + '（公安正职应不进常委会）\n  ②段组委会: ' + r2.board + '\n  ③段行政: ' + r2.admin);

line('①c 市委常委兼组织部长（用户例：常委兼任部门正职）');
var s3 = baseState(); setPost(s3, 'city', 'chief', '部长', '临水市委组织部', 6, 'party', { city: '临水', prov: '岳湾' });
var r3 = PP.roles(s3);
console.log('  ①段决策层: ' + r3.committee + '\n  ②段组委会: ' + r3.board + '（党委机关不设组委会应为 null）\n  ③段行政: ' + r3.admin);

line('①d 跨级高配：县委书记由上级市委常委兼任（200 县名统计命中率）');
var hit = 0, N = 200, samples = [];
for (var i = 0; i < N; i++) {
  var nm = '测' + ((i * 37) % 97) + '号县' + i;
  var s = baseState(); setPost(s, 'county', 'chief', '书记', nm + '县委', 5, 'party', { county: nm, city: '临水', prov: '岳湾' });
  var hc = PP.highConfigSecretary(s);
  if (hc) { hit++; if (samples.length < 3) samples.push(nm + '→' + hc.label + '兼'); }
}
console.log('  命中 ' + hit + '/' + N + '（理论约 19%：地名 hash 20%T1×35% + 60%T2×18% + 20%T3×6%）');
samples.forEach(function (x) { console.log('    例：' + x); });

line('①e 红线抽查：民大常委会不设「常务副主任」、委员会本级不设「常务副书记」');
var bad1 = 0;
['town','county','city','province','national'].forEach(function (b) {
  P.sysPosts(b, 99).forEach(function (p) {
    if (/常务副主任|常务副书记/.test(p.title)) { console.log('  !! ' + b + ' ' + p.title); bad1++; }
  });
});
console.log(bad1 ? '  违例 ' + bad1 : '  ✅ 全层级无「常务副主任／常务副书记」岗位');

/* ============ ② 任命文书：一个岗位多顶职务，各系统各下各的文 ============ */
function showPack(tag, c, geo) {
  var s = baseState(); setPost(s, c.band, c.kind, c.title, c.deptName, c.lv, c.sys, geo);
  var pack = AP.appointPack(s, c, 'promote');
  line('② ' + tag + ' → ' + pack.title);
  console.log('  note: ' + pack.note);
  (pack.files || []).forEach(function (f, i) {
    console.log('  [' + (i + 1) + '] ' + f.type + ' ' + (f.docNo || ''));
    console.log('      ' + String(f.body || '').replace(/\n/g, ' ').slice(0, 120));
  });
  if (pack.board) {
    console.log('  [GB] ' + pack.board.type + ' ' + (pack.board.docNo || ''));
    console.log('      ' + String(pack.board.body || '').replace(/\n/g, ' ').slice(0, 120));
  }
}
showPack('常务副县长（三重身份：常委+组委会副书记+常务副）',
  { band: 'county', kind: 'exec', lv: 5, sys: 'gov', title: '常务副县长', display: '常务副县长',
    deptName: '望江县人民政府', org: { band: 'county', top: '望江县人民政府', mid: '', sec: '', sub: '' } },
  { county: '望江', city: '临水', prov: '岳湾' });
showPack('副县长兼公安局局长（两顶职务两条程序）',
  { band: 'county', kind: 'chief', lv: 4, sys: 'police', title: '副县长兼公安局局长', display: '副县长兼公安局局长',
    deptName: '望江县公安局', org: { band: 'county', top: '望江县公安局', mid: '', sec: '', sub: '' } },
  { county: '望江', city: '临水', prov: '岳湾' });
showPack('市委常委兼组织部长',
  { band: 'city', kind: 'chief', lv: 6, sys: 'party', title: '部长', display: '部长',
    deptName: '临水市委组织部', org: { band: 'city', top: '临水市委组织部', mid: '', sec: '', sub: '' } },
  { city: '临水', prov: '岳湾' });
showPack('县纪委书记（纪委两段程序，不设党组）',
  { band: 'county', kind: 'chief', lv: 4, sys: 'disc', title: '书记', display: '书记',
    deptName: '望江县纪律检查委员会', org: { band: 'county', top: '望江县纪律检查委员会', mid: '', sec: '', sub: '' } },
  { county: '望江', city: '临水', prov: '岳湾' });
showPack('县检察院检察长（提名→选举→上级批准）',
  { band: 'county', kind: 'chief', lv: 5, sys: 'procuratorate', title: '检察长', display: '检察长',
    deptName: '望江县人民检察院', org: { band: 'county', top: '望江县人民检察院', mid: '', sec: '', sub: '' } },
  { county: '望江', city: '临水', prov: '岳湾' });
showPack('政务院秘书长（政务委员兼，国家级双重任命）',
  { band: 'national', kind: 'chief', lv: 10, sys: 'gov', title: '政务院秘书长', display: '政务院秘书长',
    deptName: '政务院办公厅', org: { band: 'national', top: '政务院办公厅', mid: '', sec: '', sub: '' } },
  {});

console.log('\n核验完成。');
