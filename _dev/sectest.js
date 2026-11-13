'use strict';
/* 政府秘书长 / 办公室主任（2026-11-14 用户裁定 + 联网核实）
 * ----------------------------------------------------------------------------
 * 现实口径（「进班子不进级别」）：
 *   省＝省政府秘书长（正厅级 lv7）→ 省政府党组成员；
 *   市＝市政府秘书长（正处级 lv5，与市直局长同级）→ 市政府党组成员；
 *   县＝县政府办公室主任（正科级 lv3）→ 县政府党组成员；
 *   乡镇不设；中央为政务院秘书长（政务委员兼任，另走 lv10 分支）。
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
chk(C.govSecretaryOf('province').lv === 7 && C.govSecretaryOf('province').title === '省政府秘书长', 'A 省秘书长 lv7 正厅');
chk(C.govSecretaryOf('city').lv === 5 && C.govSecretaryOf('city').title === '市政府秘书长', 'A 市秘书长 lv5 正处');
chk(C.govSecretaryOf('county').lv === 3 && C.govSecretaryOf('county').title === '县政府办公室主任', 'A 县办公室主任 lv3 正科');
chk(!C.govSecretaryOf('town') && !C.govSecretaryOf('national'), 'A 乡镇不设；中央为政务院秘书长（另表）');
chk(C.isGovSecretary({ title: '市政府秘书长', band: 'city' }), 'A isGovSecretary 认「市政府秘书长」');
chk(C.isGovSecretary({ title: '政府秘书长', band: 'city' }), 'A isGovSecretary 认去层级字写法');
chk(!C.isGovSecretary({ title: '市政府秘书长', band: 'county' }), 'A band 不匹配应 false');
chk(!C.isGovSecretary({ title: '市委秘书长', band: 'city' }), 'A 党委秘书长不是政府秘书长');
chk(PP.kindAt('city', 5, '市政府秘书长') === 'chief', 'A kindAt 认秘书长为正职格位');
chk(PP.kindAt('county', 3, '县政府办公室主任') === 'chief', 'A kindAt 认办公室主任为正职格位');

/* ---------- B. 席位：进本级组委会成员，不是书记/副主任 ---------- */
[['city', '市政府秘书长', '潮阳市人民政府'],
 ['county', '县政府办公室主任', '随云县人民政府'],
 ['province', '省政府秘书长', '岳湾省人民政府']].forEach(function (k) {
  var seat = C.boardSeat({ kind: 'chief', title: k[1], band: k[0], sys: 'gov', deptName: k[2] });
  chk(seat === '成员', 'B ' + k[1] + ' 应为组委会成员，实为 ' + seat);
});
chk(C.boardSeat({ kind: 'chief', title: '市政府秘书长', band: 'city', sys: 'gov', deptName: '潮阳市人民政府' }) !== '书记',
  'B 秘书长不得任组委会书记（书记是本级政府正职）');

/* ---------- C. 候选生成：晋升池小概率出秘书长岗 ---------- */
var s = ST.model.create(2026, {}); s.lv = 4; s.name = '李文远';
var rng0 = ST.svc.rng.at(s.seed, 'init'); PP.init(s, rng0); PP.refresh(s, false);
var hit = null;
for (var v = 0; v < 80 && !hit; v++) {
  var r2 = ST.svc.rng.at(s.seed, 'cand' + v);
  var cd = PP.candidate(s, r2, { band: 'city', lv: 5, kind: 'chief', vary: v });
  if (C.isGovSecretary({ title: cd.title, band: cd.band })) hit = cd;
}
chk(!!hit, 'C 扫 80 个候选应出现「市政府秘书长」');
if (hit) {
  chk(hit.lv === 5, 'C 市政府秘书长级别不变：lv=5（正处），实为 ' + hit.lv);
  chk(hit.kind === 'chief', 'C kind=chief，实为 ' + hit.kind);
  chk(hit.sys === 'gov', 'C sys=gov，实为 ' + hit.sys);
  chk(/人民政府$/.test(hit.org.top || ''), 'C 挂本级政府：org.top=' + hit.org.top);
  chk(/人民政府$/.test(hit.deptName || ''), 'C deptName=' + hit.deptName);
  /* 三段身份：不进党委常委会（①段空），进政府组委会成员（②段） */
  var roles = PP.roles({ post: hit, lv: 5, seed: s.seed, name: '李文远', date: s.date });
  chk(!roles.committee, 'C ①段不进党委常委会：' + roles.committee);
  chk(!!roles.board && /组委会成员$/.test(roles.board), 'C ②段=××人民政府组委会成员：' + roles.board);
  chk(!!roles.board && !/书记|副主任/.test(roles.board), 'C ②段不是书记/副主任：' + roles.board);
  /* 读档重算保留头衔 */
  var back = JSON.parse(JSON.stringify(hit));
  var ss = { post: back, lv: 5, seed: s.seed, name: '李文远' };
  PP.refresh(ss, false);
  chk(ss.post.title === '市政府秘书长', 'C refresh 保留秘书长头衔，实为 ' + ss.post.title);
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
scanSec(3, 'county', '县政府办公室主任', 'csec');
scanSec(7, 'province', '省政府秘书长', 'psec');

/* ---------- E. 任命文书：A₁p（组委会成员＋提名）→ B₂（决定任命），无 GB ---------- */
var secC = hit || { kind: 'chief', lv: 5, sys: 'gov', title: '市政府秘书长', display: '市政府秘书长',
  band: 'city', deptName: (s.post.city || '潮阳市') + '人民政府', org: { mid: '', top: (s.post.city || '潮阳市') + '人民政府' },
  prov: s.post.prov, city: s.post.city, county: s.post.county, town: s.post.town };
var pack = AP.appointPack(s, secC, 'promote');
var types = pack.files.map(function (f) { return f.type; });
chk(types.indexOf('A1p') >= 0, 'E 应有 A₁p（本级党委）');
chk(types.indexOf('B2') >= 0, 'E 应有 B₂（民大常委会决定任命）');
chk(types.indexOf('B1') < 0 && types.indexOf('C') < 0, 'E 秘书长非选举职务、无政府分工 C：实得 ' + types.join(','));
chk(!pack.board, 'E 组委会成员并入 A₁p，不另发 GB');
var pA1p = pack.files.filter(function (f) { return f.type === 'A1p'; })[0];
var pB2 = pack.files.filter(function (f) { return f.type === 'B2'; })[0];
chk(pA1p && /组委会成员/.test(pA1p.body), 'E A₁p 写「任××人民政府组委会成员」：' + (pA1p && pA1p.body));
chk(pA1p && /提名任/.test(pA1p.body) && /秘书长/.test(pA1p.body), 'E A₁p 提名秘书长人选');
chk(pB2 && /决定任命/.test(pB2.body), 'E B₂ 用「决定任命」（政府组成人员口径）');
chk(pB2 && /人民政府秘书长/.test(pB2.body), 'E B₂ 写全称「××人民政府秘书长」：' + (pB2 && pB2.body));
chk(pB2 && !/市政府市政府|人民政府市政府秘书长/.test(pB2.body), 'E B₂ 无机关名重复病句');
chk(pB2 && /提请/.test(pB2.body), 'E B₂ 由行政首长提请');
pack.files.forEach(function (f) {
  chk(!f.red, 'E 红线：' + f.type + ' ' + f.red);
  chk(!/undefined|NaN/.test(f.body), 'E 正文无残留：' + f.body.slice(0, 40));
});

/* ---------- F. 级别不变：晋升链继续向上 ---------- */
var up = C.TITLE.city[6];
chk(up === '副市长', 'F 秘书长（lv5）晋升下一格是副市长（lv6）：' + up);

/* ---------- G. 降级池不出现秘书长 ---------- */
var sg = ST.model.create(2026, {}); sg.lv = 6; sg.name = '赵谦';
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
  var st2 = ST.model.create(900 + t, {}); st2.lv = 4; st2.name = '测试' + t;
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

console.log('政府秘书长/办公室主任测试：' + ok + ' 通过，' + bad + ' 失败');
if (bad > 0) process.exit(1);
