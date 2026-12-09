'use strict';
/* 政府秘书长 / 办公室主任（2026-11-14 用户裁定 + 联网核实）
 * ----------------------------------------------------------------------------
 * 现实口径（「进班子不进级别」）：
 *   省＝省政府秘书长（正厅级 lv8）→ 省政府党组成员；
 *   市＝市政府秘书长（正处级 lv6，与市直局长同级）→ 市政府党组成员；
 *   县＝县政府办公室主任（正科级 lv4）→ 县政府党组成员；
 *   乡镇不设；中央为政务院秘书长（政务委员兼任，另走 lv11 分支）。
 * 游戏落地：
 *   · 席位：boardSeat = 成员（不是书记/副主任）；
 *   · ①段：不进党委常委会；②段：进本级政府组委会成员；
 *   · 候选池小概率出现（独立子流掷骰，不污染主随机流）；
 *   · 任命：A₁p（本级党委：任组委会成员＋提名秘书长人选）→
 *           B₂（民大常委会决定任命，行政首长提请）；不另发 GB；
 *   · 级别不变：lv 仍按本级政府序列，读档 refresh 保留头衔。
 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
 'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/offers.js', 'L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, AP = ST.svc.appoint, OF = ST.svc.offers, C = ST.cfg.posts;
var ok = 0, bad = 0;
function chk(cond, msg) { if (cond) ok++; else { console.log('  FAIL ' + msg); bad++; } }

/* ---------- A. 建制表 ---------- */
chk(C.govSecretaryOf('province').lv === 8 && C.govSecretaryOf('province').title === '省政府秘书长', 'A 省秘书长 lv8 正厅（省级与办公厅主任分设）');
chk(C.govSecretaryOf('city').lv === 6 && C.govSecretaryOf('city').title === '市政府秘书长兼办公室主任', 'A 市秘书长兼办公室主任 lv6 正处');
chk(C.govSecretaryOf('county').lv === 4 && C.govSecretaryOf('county').title === '县政府办公室主任', 'A 县办公室主任 lv4 正科');
chk(!C.govSecretaryOf('town') && !C.govSecretaryOf('central'), 'A 乡镇不设；中央为政务院秘书长（另表）');
chk(C.isGovSecretary({ title: '市政府秘书长兼办公室主任', band: 'city' }), 'A isGovSecretary 认合并岗全称');
chk(C.isGovSecretary({ title: '秘书长兼办公室主任', band: 'city' }), 'A isGovSecretary 认去层级字合并岗');
chk(C.isGovSecretary({ title: '省政府秘书长', band: 'province' }), 'A isGovSecretary 认省政府秘书长');
chk(!C.isGovSecretary({ title: '省政府秘书长兼办公厅主任', band: 'province' }), 'A 省级分设：不认「秘书长兼办公厅主任」');
chk(C.isGovSecretary({ title: '市政府秘书长', band: 'city' }), 'A isGovSecretary 兼容旧存档「市政府秘书长」');
chk(C.isGovSecretary({ title: '政府秘书长', band: 'city' }), 'A isGovSecretary 认去层级字写法');
chk(!C.isGovSecretary({ title: '市政府秘书长兼办公厅主任', band: 'city' }), 'A 市级不兼「办公厅主任」（省级建制）');
chk(!C.isGovSecretary({ title: '市政府秘书长', band: 'county' }), 'A band 不匹配应 false');
chk(!C.isGovSecretary({ title: '市委秘书长', band: 'city' }), 'A 党委秘书长不是政府秘书长');
chk(PP.kindAt('city', 5, '市政府秘书长兼办公室主任') === 'chief', 'A kindAt 认合并岗为正职格位');
chk(PP.kindAt('province', 7, '省政府秘书长') === 'chief', 'A kindAt 认省政府秘书长为正职格位');
chk(PP.kindAt('county', 3, '县政府办公室主任') === 'chief', 'A kindAt 认办公室主任为正职格位');

/* ---------- B. 席位：进本级组委会成员，不是书记/副主任 ---------- */
[['city', '市政府秘书长兼办公室主任', '潮阳市人民政府'],
 ['city', '市政府秘书长', '潮阳市人民政府'],
 ['county', '县政府办公室主任', '随云县人民政府'],
 ['province', '省政府秘书长', '岳湾省人民政府']].forEach(function (k) {
  var seat = C.boardSeat({ kind: 'chief', title: k[1], band: k[0], sys: 'gov', deptName: k[2] });
  chk(seat === '成员', 'B ' + k[1] + ' 应为组委会成员，实为 ' + seat);
});
chk(C.boardSeat({ kind: 'chief', title: '市政府秘书长兼办公室主任', band: 'city', sys: 'gov', deptName: '潮阳市人民政府' }) !== '书记',
  'B 秘书长不得任组委会书记（书记是本级政府正职）');

/* ---------- C. 候选生成：晋升池小概率出秘书长岗 ---------- */
var s = ST.model.create(2026, {}); s.lv = 5; s.name = '李文远';
var rng0 = ST.svc.rng.at(s.seed, 'init'); PP.init(s, rng0); PP.refresh(s, false);
var hit = null;
for (var v = 0; v < 80 && !hit; v++) {
  var r2 = ST.svc.rng.at(s.seed, 'cand' + v);
  var cd = PP.candidate(s, r2, { band: 'city', lv: 6, kind: 'chief', vary: v });
  if (C.isGovSecretary({ title: cd.title, band: cd.band })) hit = cd;
}
chk(!!hit, 'C 扫 80 个候选应出现「市政府秘书长」');
if (hit) {
  chk(hit.lv === 6, 'C 市政府秘书长级别不变：lv=6（正处），实为 ' + hit.lv);
  chk(hit.kind === 'chief', 'C kind=chief，实为 ' + hit.kind);
  chk(hit.sys === 'gov', 'C sys=gov，实为 ' + hit.sys);
  chk(/人民政府$/.test(hit.org.top || ''), 'C 挂本级政府：org.top=' + hit.org.top);
  chk(/人民政府$/.test(hit.deptName || ''), 'C deptName=' + hit.deptName);
  /* 三段身份：不进党委常委会（①段空），进政府组委会成员（②段） */
  var roles = PP.roles({ post: hit, lv: 6, seed: s.seed, name: '李文远', date: s.date });
  chk(!roles.committee, 'C ①段不进党委常委会：' + roles.committee);
  chk(!!roles.board && /组委会成员$/.test(roles.board), 'C ②段=××人民政府组委会成员：' + roles.board);
  chk(!!roles.board && !/书记|副主任/.test(roles.board), 'C ②段不是书记/副主任：' + roles.board);
  /* 读档重算保留头衔 */
  var back = JSON.parse(JSON.stringify(hit));
  var ss = { post: back, lv: 6, seed: s.seed, name: '李文远' };
  PP.refresh(ss, false);
  chk(ss.post.title === hit.title, 'C refresh 保留秘书长头衔，实为 ' + ss.post.title);
  chk(ss.post.kind === 'chief', 'C refresh 保留 kind=chief，实为 ' + ss.post.kind);
}

/* ---------- D. 各层级候选：县办公室主任 / 省秘书长 ---------- */
function scanSec(lv, band, wantTitle, tag) {
  var found = null;
  for (var i = 0; i < 80 && !found; i++) {
    var rr = ST.svc.rng.at(s.seed, tag + i);
    var cc = PP.candidate(s, rr, { band: band, lv: lv, kind: 'chief', vary: i });
    if (cc.title === wantTitle) found = cc;
  }
  chk(!!found, 'D 应扫出 ' + wantTitle);
  if (found) chk(found.lv === lv, 'D ' + wantTitle + ' lv=' + lv + '，实为 ' + found.lv);
  return found;
}
scanSec(4, 'county', '县政府办公室主任', 'csec');  /* M0 1c：旧 lv3→新 lv4 */
scanSec(8, 'province', '省政府秘书长', 'psec');   /* M0 1c：旧 lv7→新 lv8 */

/* ---------- E. 任命文书：A₁p（组委会成员＋提名）→ B₂（决定任命），无 GB ---------- */
var secC = hit || { kind: 'chief', lv: 6, sys: 'gov', title: '市政府秘书长兼办公室主任', display: '市政府秘书长兼办公室主任',
  band: 'city', deptName: (s.post.city || '潮阳市') + '人民政府', org: { mid: '', top: (s.post.city || '潮阳市') + '人民政府' },
  prov: s.post.prov, city: s.post.city, county: s.post.county, town: s.post.town };
var pack = AP.appointPack(s, secC, 'promote');
var types = pack.files.map(function (f) { return f.type; });
chk(types.indexOf('A1p') >= 0, 'E 应有 A₁p（本级党委）');
chk(types.indexOf('B2') >= 0, 'E 应有 B₂（民大常委会决定任命）');
chk(types.indexOf('B1') < 0 && types.indexOf('C') < 0, 'E 秘书长非选举职务、无政府分工 C：实得 ' + types.join(','));
chk(types.filter(function (x) { return x === 'A1p'; }).length === 1 && types.filter(function (x) { return x === 'B2'; }).length === 1,
  'E 合并岗（秘书长兼办公室主任）不拆分，A₁p/B₂ 各一份：实得 ' + types.join(','));
chk(!pack.board, 'E 组委会成员并入 A₁p，不另发 GB');
var pA1p = pack.files.filter(function (f) { return f.type === 'A1p'; })[0];
var pB2 = pack.files.filter(function (f) { return f.type === 'B2'; })[0];
chk(pA1p && /组委会成员/.test(pA1p.body), 'E A₁p 写「任××人民政府组委会成员」：' + (pA1p && pA1p.body));
chk(pA1p && /提名任/.test(pA1p.body) && /秘书长/.test(pA1p.body), 'E A₁p 提名秘书长人选');
chk(pB2 && /决定任命/.test(pB2.body), 'E B₂ 用「决定任命」（政府组成人员口径）');
chk(pB2 && /人民政府秘书长兼办公室主任/.test(pB2.body), 'E B₂ 写全称「××人民政府秘书长兼办公室主任」：' + (pB2 && pB2.body));
chk(pB2 && !/市政府市政府|人民政府市政府秘书长/.test(pB2.body), 'E B₂ 无机关名重复病句');
chk(pB2 && /提请/.test(pB2.body), 'E B₂ 由行政首长提请');
pack.files.forEach(function (f) {
  chk(!f.red, 'E 红线：' + f.type + ' ' + f.red);
  chk(!/undefined|NaN/.test(f.body), 'E 正文无残留：' + f.body.slice(0, 40));
});

/* ---------- F. 级别不变：晋升链继续向上 ---------- */
var up = C.TITLE.city[7];   /* M0 1c：副市长由旧 city[6] 移到 city[7] */
chk(up === '副市长', 'F 秘书长（lv6）晋升下一格是副市长（lv7）：' + up);

/* ---------- G. 降级池不出现秘书长 ---------- */
var sg = ST.model.create(2026, {}); sg.lv = 7; sg.name = '赵谦';
var rg = ST.svc.rng.at(sg.seed, 'init'); PP.init(sg, rg); PP.refresh(sg, false);
var secInDemote = 0;
for (var d = 0; d < 12; d++) {
  sg.seed = 1000 + d * 7; sg.rng = {};
  var dl = OF.build(sg, 'demote') || [];
  secInDemote += dl.filter(function (x) { return C.isGovSecretary({ title: x.title, band: x.band }); }).length;
}
chk(secInDemote === 0, 'G 降级池不应出现秘书长岗，实出现 ' + secInDemote);

/* ---------- H. 晋升池整体扫描：命中即结构合法 ---------- */
var hits = 0;
for (var t = 0; t < 40; t++) {
  var st2 = ST.model.create(900 + t, {}); st2.lv = 5; st2.name = '测试' + t;
  var rr2 = ST.svc.rng.at(st2.seed, 'init'); PP.init(st2, rr2); PP.refresh(st2, false);
  var ls = OF.build(st2, 'promote') || [];
  ls.forEach(function (x) {
    if (C.isGovSecretary({ title: x.title, band: x.band })) {
      hits++;
      chk(x.lv === C.govSecretaryOf(x.band).lv, 'H ' + x.title + ' 级别不变 lv=' + C.govSecretaryOf(x.band).lv + '，实为 ' + x.lv);
      chk(/人民政府$/.test(x.org.top || ''), 'H ' + x.title + ' 挂本级政府：' + x.org.top);
      chk(x.kind === 'chief', 'H ' + x.title + ' kind=chief');
    }
  });
}
chk(hits > 0, 'H 40 个种子晋升池应出现秘书长岗，实出现 ' + hits);

/* ---------- I. 2026-11-14 考题校准：副秘书长 / 办公室主任 / 一人双职复合岗 ----------
 * 现实依据（联网核实）：
 *   · 荆州市政府人事任免办法：副秘书长由**市政府**任免（C）；秘书长与政府工作
 *     部门正职由市长提请、市人大常委会任免（B₂）；议案根据市委/市委组织部
 *     干部任免文件拟定（A₁p 党内在前）。
 *   · 安宁市人大常委会 2026-09 任免名单：市长提请、决定任命「市政府办公室主任」。
 *   · 石嘴山市委组织部公示：市政府副秘书长任「办公室党组成员」——副秘书长进
 *     **办公室**党组，不进市政府党组。
 *   · 衡阳/永州：秘书长常兼办公室主任，两顶同由人大常委会决定任命。 */
var CITY2 = s.post.city || '潮阳市';
function mkCand(title, kind, deptName, lv) {
  return { kind: kind, lv: lv, sys: 'gov', title: title, display: title, band: 'city',
    deptName: deptName, org: { mid: '', top: deptName },
    prov: s.post.prov, city: s.post.city, county: s.post.county, town: s.post.town };
}
/* I1 副秘书长：政府序列中层——本级政府直接任免（C），不进组委会、不发 GB */
var dSec = mkCand('市政府副秘书长', 'deputy', CITY2 + '人民政府', 5);
chk(C.boardSeat({ kind: 'deputy', title: '市政府副秘书长', band: 'city', sys: 'gov', deptName: CITY2 + '人民政府' }) === null,
  'I 副秘书长不进本级组委会');
var pDep = AP.appointPack(s, dSec, 'reuse');
var tDep = pDep.files.map(function (f) { return f.type; });
chk(tDep.indexOf('C') >= 0 && tDep.indexOf('GB') < 0 && tDep.indexOf('B2') < 0,
  'I 副秘书长只发 C（政府任免），实得 ' + tDep.join(','));
var cDep = pDep.files.filter(function (f) { return f.type === 'C'; })[0];
chk(cDep && cDep.body.indexOf(CITY2 + '人民政府副秘书长') >= 0,
  'I C 写全称「××人民政府副秘书长」：' + (cDep && cDep.body));
chk(!pDep.files.some(function (f) { return /市政府市政府|人民政府市政府/.test(f.body); }),
  'I 副秘书长文书无机关名重复');

/* I2 办公室主任（政府办正职）：A₁p 提名 → B₂ 决定任命 + GB 办公室组委会成员 */
var oDir = mkCand('办公室主任', 'chief', CITY2 + '人民政府办公室', 5);
var pDir = AP.appointPack(s, oDir, 'promote');
var tDir = pDir.files.map(function (f) { return f.type; });
chk(tDir.indexOf('A1p') >= 0 && tDir.indexOf('B2') >= 0 && tDir.indexOf('GB') >= 0,
  'I 办公室主任 = A₁p+B₂+GB，实得 ' + tDir.join(','));
chk(!pDir.files.some(function (f) { return /办公室办公室/.test(f.body); }),
  'I 办公室主任文书无「办公室办公室」叠词');
chk(pDir.files.some(function (f) { return f.type === 'B2' && f.body.indexOf(CITY2 + '人民政府办公室主任') >= 0; }),
  'I B₂ 写全称「××人民政府办公室主任」');

/* I3 一人双职「市政府副秘书长兼办公室主任」：逐顶行文（2026-11-13 多重任命裁定） */
var dual = mkCand('市政府副秘书长兼办公室主任', 'deputy', CITY2 + '人民政府办公室', 5);
var pDual = AP.appointPack(s, dual, 'promote');
var tDual = pDual.files.map(function (f) { return f.type; });
chk(tDual.indexOf('A1p') >= 0 && tDual.indexOf('B2') >= 0 && tDual.indexOf('C') >= 0 && tDual.indexOf('GB') >= 0,
  'I 复合岗 = A₁p+B₂+C+GB（逐顶行文），实得 ' + tDual.join(','));
chk(!pDual.files.some(function (f) { return /办公室办公室|市政府市政府|人民政府市政府/.test(f.body); }),
  'I 复合岗文书无叠词/重复机关名');
chk(pDual.files.some(function (f) { return f.type === 'C' && f.body.indexOf('副秘书长') >= 0 && f.body.indexOf('办公室主任') < 0; }),
  'I 复合岗 C 只写副秘书长顶');
chk(pDual.files.some(function (f) { return f.type === 'B2' && f.body.indexOf('办公室主任') >= 0; }),
  'I 复合岗 B₂ 只写办公室主任顶');
var dParts = C.appointmentParts({ band: 'city', title: '市政府副秘书长兼办公室主任',
  kind: 'deputy', sys: 'gov', deptName: CITY2 + '人民政府办公室' });
chk(dParts.length === 2 && dParts[0].elect === false, 'I 副秘书长前置顶 elect=false（非选举职务）');

/* I4 对照：副市长仍是政府班子成员；政府办公室副主任仍是本机关组委会成员 */
chk(C.boardSeat({ kind: 'deputy', title: '副市长', band: 'city', sys: 'gov', deptName: CITY2 + '人民政府' }) === '成员',
  'I 副市长仍是组委会成员');
chk(C.boardSeat({ kind: 'deputy', title: '办公室副主任', band: 'city', sys: 'gov', deptName: CITY2 + '人民政府办公室' }) === '成员',
  'I 政府办公室副主任仍是本机关组委会成员');

/* ---------- J. 省级补题（2026-11-14）：省政府副秘书长兼办公厅主任 ----------
 * 现实依据（联网核实）：省级秘书长与办公厅主任**分设**；办公厅主任由省长提请、
 * 省民大常委会决定任免（贵州省人大任免条例 2026 版第五条），副秘书长由省政府
 * 任免；办公厅主任兼办公厅党组（组委会）书记。两顶常一人兼：
 * 「省政府副秘书长、办公厅主任」（正厅级 lv8，与秘书长同格不同岗）。 */
var PROV = s.post.prov || '岳湾省';
chk(C.govDeputySecOf('province') && C.govDeputySecOf('province').lv === 8 &&
    C.govDeputySecOf('province').title === '省政府副秘书长兼办公厅主任', 'J 省级复合岗建制 lv8');
chk(!C.govDeputySecOf('city') && !C.govDeputySecOf('county') &&
    !C.govDeputySecOf('town') && !C.govDeputySecOf('central'), 'J 复合岗仅省级设置');
chk(C.isGovDeputySec({ title: '省政府副秘书长兼办公厅主任', band: 'province' }), 'J isGovDeputySec 认全称');
chk(C.isGovDeputySec({ title: '政府副秘书长兼办公厅主任', band: 'province' }), 'J isGovDeputySec 认去层级字写法');
chk(!C.isGovDeputySec({ title: '市政府副秘书长兼办公室主任', band: 'city' }), 'J 市级复合岗不误判成省级建制');
chk(!C.isGovSecretary({ title: '省政府副秘书长兼办公厅主任', band: 'province' }), 'J 复合岗不是 GOV_SECRETARY 建制岗');
chk(PP.kindAt('province', 7, '省政府副秘书长兼办公厅主任') === 'chief', 'J kindAt 认复合岗为正职格位');
chk(C.boardSeat({ kind: 'chief', title: '省政府副秘书长兼办公厅主任', band: 'province', sys: 'gov',
  deptName: PROV + '人民政府办公厅' }) === '书记', 'J 复合岗任办公厅组委会（党组）书记');

/* J1 候选生成：省级 lv8 独立子流（未命中秘书长时掷出） */
var dhit = null;
for (var w = 0; w < 120 && !dhit; w++) {
  var r3 = ST.svc.rng.at(s.seed, 'dsec' + w);
  var cd3 = PP.candidate(s, r3, { band: 'province', lv: 8, kind: 'chief', vary: w });
  if (C.isGovDeputySec({ title: cd3.title, band: cd3.band })) dhit = cd3;
}
chk(!!dhit, 'J1 扫 120 个省级候选应出现「省政府副秘书长兼办公厅主任」');
if (dhit) {
  chk(dhit.lv === 8, 'J1 lv=8（正厅级），实为 ' + dhit.lv);
  chk(dhit.kind === 'chief', 'J1 kind=chief，实为 ' + dhit.kind);
  chk(dhit.sys === 'gov', 'J1 sys=gov，实为 ' + dhit.sys);
  chk(dhit.org.top === '省人民政府办公厅', 'J1 挂省政府办公厅：org.top=' + dhit.org.top);
  chk(dhit.deptName === PROV + '人民政府办公厅', 'J1 deptName=' + dhit.deptName);
  var rolesD = PP.roles({ post: dhit, lv: 8, seed: s.seed, name: '李文远', date: s.date });
  chk(!rolesD.committee, 'J1 ①段不进党委常委会：' + rolesD.committee);
  chk(!!rolesD.board && rolesD.board === PROV + '人民政府办公厅组委会书记',
    'J1 ②段=办公厅组委会书记：' + rolesD.board);
  var backD = JSON.parse(JSON.stringify(dhit));
  var ssD = { post: backD, lv: 8, seed: s.seed, name: '李文远' };
  PP.refresh(ssD, false);
  chk(ssD.post.title === dhit.title, 'J1 refresh 保留复合岗头衔，实为 ' + ssD.post.title);
  chk(ssD.post.kind === 'chief', 'J1 refresh 保留 kind=chief，实为 ' + ssD.post.kind);
}

/* J2 任命文书（逐顶行文，法定顺序）：
 *   A₁p 本级党委提名办公厅主任 → B₂ 省长提请、省民大常委会决定任命办公厅主任
 *   → C 省人民政府任免副秘书长 → GB 办公厅组委会（党组）书记 */
var pDS = { kind: 'chief', lv: 8, sys: 'gov', title: '省政府副秘书长兼办公厅主任',
  display: '省政府副秘书长兼办公厅主任', band: 'province',
  deptName: PROV + '人民政府办公厅', org: { mid: '', top: PROV + '人民政府办公厅' },
  prov: s.post.prov, city: s.post.city, county: s.post.county, town: s.post.town };
var pkDS = AP.appointPack(s, pDS, 'promote');
var tDS = pkDS.files.map(function (f) { return f.type; });
chk(tDS.join(',') === 'A1p,B2,C,GB', 'J2 复合岗 = A₁p→B₂→C→GB（法定顺序），实得 ' + tDS.join(','));
var fA1p = pkDS.files.filter(function (f) { return f.type === 'A1p'; })[0];
var fB2 = pkDS.files.filter(function (f) { return f.type === 'B2'; })[0];
var fC = pkDS.files.filter(function (f) { return f.type === 'C'; })[0];
var fGB = pkDS.files.filter(function (f) { return f.type === 'GB'; })[0];
chk(fA1p && /提名/.test(fA1p.body) && fA1p.body.indexOf(PROV + '人民政府办公厅主任') >= 0,
  'J2 A₁p 本级党委提名办公厅主任：' + (fA1p && fA1p.body));
chk(fB2 && /决定任命/.test(fB2.body) && fB2.body.indexOf(PROV + '人民政府办公厅主任') >= 0,
  'J2 B₂ 决定任命办公厅主任（全称）：' + (fB2 && fB2.body));
chk(fB2 && /省长/.test(fB2.body) && /提请/.test(fB2.body), 'J2 B₂ 由省长提请');
chk(fC && /研究决定/.test(fC.body) && fC.body.indexOf(PROV + '人民政府副秘书长') >= 0,
  'J2 C 省人民政府任免副秘书长（全称）：' + (fC && fC.body));
chk(fGB && fGB.body.indexOf(PROV + '人民政府办公厅组委会书记') >= 0,
  'J2 GB 办公厅组委会（党组）书记：' + (fGB && fGB.body));
chk(!pkDS.files.some(function (f) { return /省政府省政府|人民政府省政府|办公厅办公厅/.test(f.body); }),
  'J2 无双层辖区/叠词病句');
pkDS.files.forEach(function (f) {
  chk(!f.red, 'J2 红线：' + f.type + ' ' + f.red);
  chk(!/undefined|NaN/.test(f.body), 'J2 正文无残留：' + f.body.slice(0, 40));
});

/* J3 回归（端到端探针发现）：「本机关内部晋升」槽位钉死 dept 时不得掷出
 * 机关按建制固定的岗位——否则会被内部晋升的机关覆盖成「民政厅办公厅主任」病句 */
var ownHit = 0;
for (var u = 0; u < 60; u++) {
  var r4 = ST.svc.rng.at(s.seed, 'ownsec' + u);
  var cd4 = PP.candidate(s, r4, { band: 'province', lv: 8, kind: 'chief', dept: PROV + '民政厅', vary: u });
  if (C.isGovDeputySec({ title: cd4.title, band: cd4.band }) ||
      C.isGovSecretary({ title: cd4.title, band: cd4.band })) ownHit++;
}
chk(ownHit === 0, 'J3 钉死 dept 的候选不得出现秘书长/副秘书长兼办公厅主任，实出现 ' + ownHit);

console.log('政府秘书长/办公室主任测试：' + ok + ' 通过，' + bad + ' 失败');
if (bad > 0) process.exit(1);
