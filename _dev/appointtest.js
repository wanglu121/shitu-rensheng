'use strict';
/* 3.6 任命文件体系校验：序列是否符合决策表、红线是否零违规、文号是否确定性 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js',
 'L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, AP = ST.svc.appoint;
var bad = 0;
function chk(cond, msg) { if (!cond) { console.log('  !! ' + msg); bad++; } }

/* 造一个岗位候选对象（只填 AP.sequence 需要的字段） */
function cand(kind, lv, sys, title, band) {
  return { kind: kind, lv: lv, sys: sys || 'gov', title: title || '副县长', display: title || '副县长',
    band: band, deptName: (sys === 'gov-dept' ? '县教育局' : ''), org: { mid: '' } };
}

var cases = [
  { lv: 0, c: cand('staff', 0, 'gov', '科员'),             want: ['E1'],               name: '科员（非领导职务·职级，本级自任 U1）' },
  { lv: 1, c: cand('clerk', 1, 'gov', '主任科员'),          want: ['E1'],               name: '主任科员（非领导职务·职级，本级自任 U1）' },
  { lv: 0, c: cand('deputy', 0, 'gov', '副科长'),          want: ['E1'],               name: '副科长（m15060 修复：本部门自任）' },
  { lv: 3, c: cand('deputy', 3, 'gov', '副县长'),         want: ['A1', 'B2'],         name: '县政府副职（上级提名→常代会表决）' },
  { lv: 4, c: cand('chief', 4, 'gov', '县长'),            want: ['A1', 'B1'],         name: '政府正职（上级提名→民代会选举，m23038）' },
  { lv: 5, c: cand('exec', 5, 'gov', '常务副县长'),        want: ['A0','A1','B2','C'], name: '政府常务副职' },
  { lv: 5, c: cand('chief', 5, 'gov', '局长'),             want: ['A1p','B2'],         name: '组成部门正职（政府自任口径：本级党委提名＋人大决定任命）' },
  { lv: 5, c: cand('deputy', 5, 'gov', '副局长'),          want: ['C'],                name: '组成部门副职（政府自任，回归：不得出现市委/人大）' },
  { lv: 2, c: cand('deputy', 2, 'gov', '副局长'),          want: ['C'],                name: '县局副局长（真实 sys=gov，政府自任，回归：不得出现市委/人大）' },
  { lv: 6, c: cand('deputy', 6, 'gov', '副局长'),          want: ['C'],                name: '市局副局长（真实 sys=gov，政府自任，回归）' },
  { lv: 5, c: cand('chief', 5, 'court', '法院院长'),       want: ['A1','B1'],          name: '法院正职（上级党委提名→本级民代会选举，对齐 T21 第 9 行）' },
  { lv: 5, c: cand('deputy', 5, 'procuratorate', '副检察长'), want: ['B2'],            name: '检察院副职' },
  { lv: 5, c: cand('chief', 5, 'procuratorate', '检察长'), want: ['A1','B1','D'],      name: '检察院正职（上级党委提名→民代会选举→上级批准，对齐 T21 第 11 行）' },
  { lv: 6, c: cand('chief', 6, 'committee', '组织部长'),   want: ['A1','A1p'],         name: '委员会部门正职（上级批准任常委 A₁→本级任部长 A₁′，对齐 T21 第 7 行）' },
  { lv: 4, c: cand('chief', 4, 'police', '公安局局长'),    want: ['A1','B2','C'],      name: '公安局长（兼政府副职：上级党委提名→人大决定任命→政府分工，对齐 T21 第 15 行）' },
  /* m24009：内设机构/下属单位不是部门领导班子——不论 kind 记成 chief 还是 deputy，
   * 一律本机关（或直接上级单位）自任 E₁，不进人大、不进党组。 */
  { lv: 3, c: cand('chief', 3, 'police', '支队长'),         want: ['E1'],               name: '支队长（支队＝科级建制，总队自任 E₁）' },
  { lv: 5, c: cand('chief', 5, 'police', '总队长'),         want: ['E1'],               name: '总队长（厅内设处级单位，厅自任 E₁）' },
  { lv: 2, c: cand('chief', 2, 'police', '派出所所长'),     want: ['E1'],               name: '派出所所长（县局派出机构，局自任 E₁，不设党组）' },
  { lv: 2, c: cand('deputy', 2, 'police', '副支队长'),      want: ['E1'],               name: '副支队长（副科级，总队自任 E₁）' },
  { lv: 6, c: cand('deputy', 6, 'committee', '机关副部长'), want: ['A1p'],              name: '委员会部门副职（委员会任命 A₁′，m17520③）' },
  { lv: 7, c: cand('deputy', 7, 'gov-dept', '副部长', 'national'), want: ['C'],        name: '中央副部长（政务院任命）' },
  { lv: 7, c: cand('chief', 7, 'gov-dept', '部长', 'national'), want: ['P2','P2d'],   name: '中央部长（总理提名→全国民代会决定，m23038）' },
  { lv: 2, c: cand('deputy', 2, 'gov', '办公室副主任'),    want: ['E1'],               name: '部门内设副职 E₁ 文号' },
  { lv: 9, c: cand('chief', 9, 'gov', '国务委员', 'national'),         want: ['P2','P2d'],         name: '国务委员（全国民代会决定，m23038）' },
  { lv: 10, c: cand('chief', 10, 'gov', '总理'),           want: ['P2', 'P2d'],       name: '国家级 lv10（P₂ 双段：会议公告＋元首令）' },
  { lv: 11, c: cand('chief', 11, 'party', '委员会主席', 'national'), want: ['P1','P2','P2d'], name: '主席兼国家元首（两段分记 P0543①）' },
  /* m17520③ 委员会系统专项 */
  { lv: 9, c: cand('chief', 9, 'committee', '委员会主席', 'national'), want: ['P1'], name: '国家级委员会主席 lv9（全国委员会全体会议选举）' },
  { lv: 9, c: cand('chief', 9, 'committee', '纪律委员会书记', 'national'), want: ['P1'], name: '纪律委员会书记 lv9（全国委员会全体会议选举）' },
  { lv: 9, c: cand('chief', 9, 'committee', '副主席', 'national'), want: ['P1'], name: '委员会副主席 lv9（全国委员会全体会议选举）' },
  { lv: 9, c: cand('chief', 9, 'committee', '政议员', 'national'), want: ['P1'], name: '政议局政议员 lv9（全国委员会全体会议选举）' },
  { lv: 6, c: cand('exec', 6, 'committee', '常务副县长'), want: ['A1p','B2'], name: '委员会兼任政府职务（exec 民大常代会/全国民大任命 B₂）' },
  { lv: 4, c: cand('inner', 4, 'committee', '办公室副主任'), want: ['E1'], name: '委员会内设科室（部务会议自任 E₁）' },
  { lv: 7, c: cand('chief', 7, 'committee', '部长', 'national'), want: ['A1p'], name: '国家级委员会内部部门正职（委员会中央任命/批准）' }
];

console.log('=== AP.sequence 决策表 ===');
cases.forEach(function (t) {
  var s = ST.model.create(2026, {}); s.lv = t.lv; s.name = '张启明';
  var rng = ST.svc.rng.at(s.seed, 't'); PP.init(s, rng); PP.refresh(s, false);
  var r = AP.sequence(s, t.c, null);
  var got = r.seq.join(',');
  console.log('  ' + t.name + ' → ' + got + (got === t.want.join(',') ? '' : '  期望 ' + t.want.join(',')));
  chk(got === t.want.join(','), t.name + ' 序列不符');
});

console.log('=== AP.build 生成完整文件 ===');
var s = ST.model.create(2026, {}); s.lv = 5; s.name = '张启明';
var rng = ST.svc.rng.at(s.seed, 't'); PP.init(s, rng); PP.refresh(s, false);
var pack = AP.appointPack(s, cand('exec', 5, 'gov', '常务副县长'), 'promote');
console.log('  title=' + pack.title + ' | note=' + pack.note);
chk(pack.files.length === 5, '四文件＋组委会（党组）任免应为 5 份，实得 ' + pack.files.length);
chk(!!pack.board && pack.board.type === 'GB', '常务副县长应有组委会任免文书');
chk(pack.board && !pack.board.red, '组委会文书红线：' + (pack.board && pack.board.red));
chk(pack.board && /研究决定/.test(pack.board.body), '组委会文书须写「经××委员会研究决定」');
chk(pack.board && /委任〔\d{4}〕\d+号$/.test(pack.board.docNo), '组委会文书文号应为「××委任〔年〕n号」（不写「第」），实得 ' + (pack.board && pack.board.docNo));
pack.files.forEach(function (f) {
  console.log('  ' + f.label + ' ' + f.type + ' | ' + f.org + ' | ' + f.docNo);
  console.log('     ' + f.docTitle);
  console.log('     ' + f.body);
  if (f.red) { console.log('     !! 红线: ' + f.red); bad++; }
  chk(!!f.org && !!f.docTitle && !!f.docNo && !!f.body, '文件字段缺失');
  chk(/〔\d+〕/.test(f.docNo), '文号缺〔年〕: ' + f.docNo);
  chk(!/undefined|NaN|\{|\}/.test(f.body), '正文残留占位符: ' + f.body);
  ['{姓名}','{机关}','{上级}','{本级}','{部门}','{职务}','{届}','{次}'].forEach(function (ph) {
    chk(f.body.indexOf(ph) < 0, '占位符未替换 ' + ph);
  });
});

console.log('=== 公安局长（兼政府副职）完整文书：A₁+B₂+C＋党组，且 A₁ 不得写「常委」 ===');
var sg = ST.model.create(2026, {}); sg.lv = 4; sg.name = '韩立';
sg.post = { band: 'county', county: '随云县', city: '潮阳市', prov: '江南省', title: '副县长兼公安局局长', kind: 'chief',
  sys: 'police', deptName: '随云县公安局', org: { band: 'county', deptName: '随云县公安局', top: '随云县公安局' } };
var gp = AP.appointPack(sg, { kind: 'chief', lv: 4, sys: 'police', title: '公安局局长', display: '公安局局长', band: 'county',
  deptName: '随云县公安局', org: { mid: '', top: '随云县公安局' } }, 'promote');
console.log('  title=' + gp.title + ' | note=' + gp.note);
var gtypes = gp.files.map(function (f) { return f.type; });
console.log('  文件类型：' + gtypes.join(','));
chk(gtypes.indexOf('A1') >= 0 && gtypes.indexOf('B2') >= 0 && gtypes.indexOf('C') >= 0, '公安局长应含 A₁/B₂/C');
chk(gtypes.indexOf('B1') < 0, '公安局长不应走民代会选举 B₁');
gp.files.forEach(function (f) {
  if (f.type === 'A1') chk(!/委员会常委|县委常委/.test(f.body), '公安局长 A₁ 不得写「常委」（身份规则：公安正职不兼常委），实得：' + f.body.slice(0, 40));
  if (f.red) { console.log('     !! 红线: ' + f.red); bad++; }
});
chk(!!gp.board && /研究决定/.test(gp.board.body), '公安局长应有党组（组委会）文书且写研究决定');

console.log('=== 委员会部长完整文书：A₁+A₁′，且不设党组（委员会不设组委会） ===');
var sm = ST.model.create(2026, {}); sm.lv = 6; sm.name = '周岚';
sm.post = { band: 'county', county: '随云县', city: '潮阳市', prov: '江南省', title: '组织部长', kind: 'chief',
  sys: 'committee', deptName: '随云县委员会组织部', org: { band: 'county', deptName: '随云县委员会组织部', top: '随云县委员会组织部' } };
var mp = AP.appointPack(sm, { kind: 'chief', lv: 6, sys: 'committee', title: '组织部长', display: '组织部长', band: 'county',
  deptName: '随云县委员会组织部', org: { mid: '', top: '随云县委员会组织部' } }, 'promote');
console.log('  title=' + mp.title + ' | note=' + mp.note);
var mtypes = mp.files.map(function (f) { return f.type; });
console.log('  文件类型：' + mtypes.join(','));
chk(mtypes.indexOf('A1') >= 0 && mtypes.indexOf('A1p') >= 0, '委员会部长应含 A₁（上级批准任常委）+A₁′（本级任部长）');
chk(mtypes.indexOf('B1') < 0 && mtypes.indexOf('B2') < 0, '委员会内部干部不走民代程序（不得出现 B₁/B₂）');
chk(!mp.board, '委员会部门不设组委会（党组），不应有 GB 附文');
mp.files.forEach(function (f) { if (f.red) { console.log('     !! 红线: ' + f.red); bad++; } });

console.log('=== 公安内部单位副职（副支队长/副队长）完整文书：由直接上级单位（总队）以队务会自任 E₁；内设机构不设党组，无 GB 文书 ===');
var sp = ST.model.create(2026, {}); sp.lv = 3; sp.name = '高翔';
sp.post = { band: 'province', county: '', city: '', prov: '河西省', title: '副支队长', kind: 'deputy', sys: 'police',
  deptName: '河西省公安厅', org: { band: 'province', deptName: '河西省公安厅', top: '河西省公安厅', mid: '禁毒总队一支队' } };
var pp = AP.appointPack(sp, { kind: 'deputy', lv: 3, sys: 'police', title: '副支队长', display: '副支队长', band: 'province',
  deptName: '河西省公安厅', org: { mid: '禁毒总队一支队', top: '河西省公安厅' } }, 'promote');
console.log('  title=' + pp.title + ' | note=' + pp.note);
var ptypes = pp.files.map(function (f) { return f.type; });
console.log('  文件类型：' + ptypes.join(','));
chk(ptypes.indexOf('E1') >= 0, '公安内部单位副职主文件应为 E₁（本机关/上级单位自任），实为 ' + ptypes.join(','));
chk(ptypes.indexOf('C') < 0, '公安内部单位副职不应走政府任免 C（那是部门副职副局长/副厅长的），实得 ' + ptypes.join(','));
chk(ptypes.indexOf('A1') < 0 && ptypes.indexOf('B1') < 0 && ptypes.indexOf('B2') < 0, '公安内部单位副职不得出现党委提名 A₁/民代会 B₁/人大 B₂（不得越级到省政府/省委/人大），实得 ' + ptypes.join(','));
var mainE1 = pp.files.filter(function (f) { return f.type === 'E1'; })[0];
chk(mainE1 && mainE1.org === '河西省公安厅禁毒总队', '副支队长的发文机关应是直接上级单位「河西省公安厅禁毒总队」，实得 ' + (mainE1 && mainE1.org));
chk(mainE1 && /经河西省公安厅禁毒总队队务会研究决定/.test(mainE1.body), '内设单位干部应经上级单位队务会研究决定，实得 ' + (mainE1 && mainE1.body.slice(0, 34)));
chk(mainE1 && /禁毒总队一支队副支队长/.test(mainE1.body), '主文件正文应含完整内部单位职务名「禁毒总队一支队副支队长」，实得 ' + (mainE1 && mainE1.body));
chk(mainE1 && /（副科级）/.test(mainE1.body), '支队是科级建制 ⇒ 副支队长必须是副科级（不得沿用传入的 lv3 正科），实得 ' + (mainE1 && mainE1.body));
chk(!pp.board, '内设机构（支队）不设党组（《党组工作条例》），不应有 GB 组委会文书，实得 ' + (pp.board && pp.board.org));
pp.files.forEach(function (f) { if (f.red) { console.log('     !! 红线: ' + f.red); bad++; } });

console.log('=== 纪委正副职完整文书：上级党委决定 A₁ + 同级党委全会通过 A₁′；不设党组、不进人大、不走政府任免 ===');
var sj = ST.model.create(2026, {}); sj.lv = 7; sj.name = '沈墨白';
sj.post = { band: 'province', prov: '北原省', title: '副书记', kind: 'deputy', sys: 'gov',
  deptName: '北原省纪律检查委员会', org: { band: 'province', deptName: '北原省纪律检查委员会', top: '北原省纪律检查委员会' } };
var pj = AP.appointPack(sj, { kind: 'deputy', lv: 7, sys: 'gov', title: '副书记', display: '副书记', band: 'province',
  prov: '北原省', deptName: '北原省纪律检查委员会', org: { top: '北原省纪律检查委员会' } }, 'promote');
var jtypes = pj.files.map(function (f) { return f.type; });
console.log('  文件类型：' + jtypes.join(',') + ' | note=' + pj.note);
chk(jtypes.join('+') === 'A1+A1p', '省纪委副书记应为 A₁（上级党委决定）→ A₁′（同级党委全会通过），实得 ' + jtypes.join(','));
chk(jtypes.indexOf('C') < 0, '纪委是党的工作机关，不得走政府任免 C，实得 ' + jtypes.join(','));
chk(jtypes.indexOf('B1') < 0 && jtypes.indexOf('B2') < 0, '纪委不进人大，不得出现 B₁/B₂，实得 ' + jtypes.join(','));
chk(!pj.board, '纪委本身不设党组（《党组工作条例》第二、七条），不应有 GB 组委会文书，实得 ' + (pj.board && pj.board.org));
var jA1 = pj.files.filter(function (f) { return f.type === 'A1'; })[0];
var jA1p = pj.files.filter(function (f) { return f.type === 'A1p'; })[0];
chk(jA1 && jA1.org === '委员会中央', '省纪委副书记的上级党委文件应出自「委员会中央」，实得 ' + (jA1 && jA1.org));
chk(jA1p && jA1p.org === '北原省委', '同级党委全会通过文件应出自「北原省委」，实得 ' + (jA1p && jA1p.org));
chk(jA1 && /北原省纪律检查委员会副书记/.test(jA1.body), '正文须写纪委机关全称「北原省纪律检查委员会副书记」，实得 ' + (jA1 && jA1.body));
chk(jA1 && /（正厅级）/.test(jA1.body), '省纪委副书记按建制是正厅级（不得沿用传入的 lv8 副省部级），实得 ' + (jA1 && jA1.body));
chk(jA1p && /纪律检查委员会全体会议选举/.test(jA1p.body) && /(委员会|省委|市委|县委)全体会议通过/.test(jA1p.body),
  'A₁′ 须体现「纪委全会选举 + 同级党委全会通过」（《党章》第45条），实得 ' + (jA1p && jA1p.body));
pj.files.forEach(function (f) { if (f.red) { console.log('     !! 红线: ' + f.red); bad++; } });

/* 县级纪委副书记：职级按建制降为副科上一级＝正科级 */
var sjc = { post: { band: 'county', prov: '北原省', city: '潮阳市', county: '随云县' }, seed: sj.seed };
var pjc = AP.appointPack(sjc, { kind: 'deputy', lv: 4, sys: 'gov', title: '副书记', band: 'county',
  prov: '北原省', city: '潮阳市', county: '随云县', deptName: '随云县纪律检查委员会', org: { top: '随云县纪律检查委员会' } }, 'promote');
var jcMain = pjc.files.filter(function (f) { return f.type === 'A1'; })[0];
chk(jcMain && /（正科级）/.test(jcMain.body), '县纪委副书记按建制是正科级，实得 ' + (jcMain && jcMain.body));

console.log('=== 纪委内设机构（室主任）：本机关委务会议自任 E₁，不写「组委会」、文号用「×纪」 ===');
var sr = ST.model.create(2026, {}); sr.lv = 5; sr.name = '周允';
sr.post = { band: 'province', prov: '北原省', title: '室主任', kind: 'chief', sys: 'gov',
  deptName: '北原省纪律检查委员会', org: { band: 'province', deptName: '北原省纪律检查委员会', top: '北原省纪律检查委员会', mid: '案件监督管理室' } };
var pr = AP.appointPack(sr, { kind: 'chief', lv: 5, sys: 'gov', title: '室主任', band: 'province',
  prov: '北原省', deptName: '北原省纪律检查委员会', org: { top: '北原省纪律检查委员会', mid: '案件监督管理室' } }, 'promote');
var rtypes = pr.files.map(function (f) { return f.type; });
chk(rtypes.indexOf('E1') >= 0, '纪委内设室主任应由本机关自任 E₁，实得 ' + rtypes.join(','));
chk(rtypes.indexOf('A1') < 0 && rtypes.indexOf('A1p') < 0, '纪委内设室主任不得套用纪委正副职的上级/同级党委程序，实得 ' + rtypes.join(','));
chk(!pr.board, '纪委内设机构不设党组，不应有 GB，实得 ' + (pr.board && pr.board.org));
var rE1 = pr.files.filter(function (f) { return f.type === 'E1'; })[0];
chk(rE1 && /委务会议研究决定/.test(rE1.body), '纪委机关内部职务应由「委务会议」研究决定，不得写「组委会」，实得 ' + (rE1 && rE1.body.slice(0, 40)));
chk(rE1 && /^北原纪〔/.test(rE1.docNo), '纪委 E₁ 文号应为「北原纪〔年〕n号」（不用党组「组」字），实得 ' + (rE1 && rE1.docNo));

/* 2026-11-10 按现实校准：非领导职级是「职级晋升」不是「领导职务任免」。
 * 地方层由本级委员会组织部部务会议研究审批、组织部行文（绿春县方案、
 * 陵川县职级并行、《公务员职务与职级并行规定》第 20 条授权省级细化）；
 * 乡镇不设组织部，由县级组织部门管理。本作组织部是委员会下设工作部门。 */
console.log('=== 非领导职务（科员/主任科员）任命文件：职级晋升通知（组织部行文）===');
var sn = ST.model.create(2026, {}); sn.lv = 1; sn.name = '赵守拙';
sn.post = { band: 'town', county: '望江县', deptName: '澄江镇人民政府', town: '澄江镇', title: '科员', kind: 'staff', org: { band: 'town', deptName: '澄江镇人民政府' } };
var np = AP.appointPack(sn, cand('clerk', 1, 'gov', '主任科员'), 'promote');
console.log('  title=' + np.title + ' | note=' + np.note);
chk(np.files.length === 1, '非领导职务应只有 1 份文件，实得 ' + np.files.length);
chk(np.files[0] && np.files[0].type === 'E1', '非领导职务文件类型应为 E1，实为 ' + (np.files[0] && np.files[0].type));
np.files.forEach(function (f) {
  console.log('  ' + f.label + ' ' + f.type + ' | ' + f.org + ' | ' + f.docNo);
  console.log('     ' + f.docTitle);
  console.log('     ' + f.body);
  /* 职级晋升的审批主体＝本级委员会组织部（乡镇不设组织部，归县级）。 */
  chk(/经望江县委组织部部务会议研究审批：/.test(f.body), '职级晋升应经县委组织部部务会议研究审批，实为 '+f.body.slice(0,32));
  chk(!/常务委员会|组委会/.test(f.body), '职级晋升不经常委会／组委会（不是领导职务任免）');
  chk(!/人民政府主任科员|镇人民政府科员/.test(f.body), '非领导职务不能写成「XX人民政府主任科员」');
  chk(f.body.indexOf('主任科员') >= 0, '非领导职务文件应写明职级名');
  chk(/晋升为主任科员/.test(f.body), '职级晋升应写「晋升为」（职务职级并行后的规范用语）');
  chk(!/任主任科员（主任科员）/.test(f.body), '职级名不应重复出现两次');
  chk(f.org === '望江县委组织部', '发文机关应为县委组织部，实为 ' + f.org);
  chk(/^望江组任/.test(f.docNo), '组织部行文文号应为「×组任〔年〕n号」，实为 ' + f.docNo);
});

console.log('=== 系统归属（委员会／政府／民大／法检监）——按现实规则逐类核验 ===');
/* 现状：游戏数据 post.sys 恒为 'gov'，系统必须由部门名/职务名推断（P.sysOf）。
 * 这段锁住四类系统的任免口径与发文机关，防止再退回「政府一口通吃」。 */
(function () {
  var P = ST.cfg.posts;
  function mk(band, place, dept, title, kind, lv) {
    var s = ST.model.create(2026, {}); s.lv = lv; s.name = '沈墨白';
    s.post = { band: band, prov: place.prov || '', city: place.city || '', county: place.county || '',
      title: title, kind: kind, deptName: dept, org: { band: band, deptName: dept, top: dept } };
    PP.init(s, ST.svc.rng.at(s.seed, 't')); PP.refresh(s, false);
    var c = { kind: kind, lv: lv, title: title, display: title, band: band, deptName: dept,
      prov: place.prov || '', city: place.city || '', county: place.county || '', org: { top: dept } };
    return { s: s, c: c, p: AP.appointPack(s, c, 'promote') };
  }
  /* 只取主序列（GB 党组文书单独用 board 断言，避免混进序列比较） */
  function types(p) { return p.files.filter(function (f) { return f.type !== 'GB'; }).map(function (f) { return f.type; }).join('+'); }
  var C = { prov: '北原省', city: '潮阳市', county: '随云县' };

  /* —— 系统识别 —— */
  chk(P.sysOf({ deptName: '随云县委组织部', title: '局长', kind: 'chief' }) === 'party', '县委组织部应识别为委员会系统');
  chk(P.sysOf({ deptName: '北原省委', title: '副书记', kind: 'deputy' }) === 'party', '省委应识别为委员会系统');
  chk(P.sysOf({ deptName: '随云县民众代表大会', title: '局长', kind: 'chief' }) === 'peoplecongress', '民代会应识别为人大系统');
  chk(P.sysOf({ deptName: '随云县监察院', title: '监察长', kind: 'chief' }) === 'supervisory', '监察院应识别为监察系统');
  chk(P.sysOf({ deptName: '随云县人民法院', title: '法院院长', kind: 'chief' }) === 'court', '法院应识别为法院系统');
  chk(P.sysOf({ deptName: '随云县公安局', title: '副局长', kind: 'deputy' }) === 'police', '公安局应识别为公安系统');
  chk(P.sysOf({ deptName: '随云县教育局', title: '局长', kind: 'chief' }) === 'gov', '教育局应识别为政府系统');
  chk(P.sysOf({ deptName: '随云县发展和改革局', title: '局长', kind: 'chief' }) === 'gov', '发改局不得因「委员会/改革」被误判为党委');

  /* —— 党委：不进人大、不走政府、不发党组文书 —— */
  var x = mk('county', C, '随云县委组织部', '局长', 'chief', 3);
  chk(types(x.p) === 'A1+A1p', '县委组织部部长应为 A₁+A₁p，实得 ' + types(x.p));
  chk(/任随云县委常委。/.test(x.p.files[0].body), 'A₁ 只明确党内身份（任县委常委），实得 ' + x.p.files[0].body);
  chk(/随云县委组织部部长/.test(x.p.files[1].body), 'A₁′ 应写机关全称「随云县委组织部部长」，实得 ' + x.p.files[1].body);
  chk(/（副处级）/.test(x.p.files[1].body), '县委组织部部长按建制为副处级，实得 ' + x.p.files[1].body);
  chk(!x.p.board, '党委机关不设党组，不应产生 GB 文书');
  var xc = mk('province', { prov: '北原省' }, '北原省委', '副书记', 'deputy', 8);
  chk(types(xc.p) === 'A1+A1p', '省委副书记应为 A₁+A₁p，实得 ' + types(xc.p));
  chk(xc.p.files[0].org === '委员会中央', '省委副书记的上级党委文件应出自委员会中央，实得 ' + xc.p.files[0].org);
  chk(!xc.p.board, '省委不设党组');
  var xo = mk('county', C, '随云县委员会办公厅', '局长', 'chief', 3);
  chk(types(xo.p) === 'A1p', '办公厅主任（非常委兼任）只发本级党委文件，实得 ' + types(xo.p));
  chk(/随云县委办公厅主任/.test(xo.p.files[0].body), '办公厅应写「县委办公厅」，实得 ' + xo.p.files[0].body);

  /* —— 人大：本级民代会选举，不走政府 —— */
  var n = mk('county', C, '随云县民众代表大会', '局长', 'chief', 4);
  chk(types(n.p) === 'B1', '县民大常委会主任应为 B₁，实得 ' + types(n.p));
  chk(/随云县民大常委会主任/.test(n.p.files[0].body), 'B₁ 应写「随云县民大常委会主任」，实得 ' + n.p.files[0].body);
  chk(n.p.files[0].org === '随云县民众代表大会', 'B₁ 发文机关应为本级民代会，实得 ' + n.p.files[0].org);

  /* —— 监察院：与纪委合署，不设党组 —— */
  var m = mk('county', C, '随云县监察院', '监察长', 'chief', 4);
  chk(types(m.p) === 'A1+B1', '监察长应为 A₁+B₁，实得 ' + types(m.p));
  chk(!m.p.board, '监察院与纪委合署，不设党组，不应产生 GB 文书');

  /* —— 法院／检察院：设党组，正职党委提名＋民代会选举 —— */
  var f = mk('county', C, '随云县人民法院', '法院院长', 'chief', 4);
  chk(types(f.p) === 'A1+B1', '法院院长应为 A₁+B₁，实得 ' + types(f.p));
  chk(/随云县人民法院院长/.test(f.p.files[1].body) && !/法院法院/.test(f.p.files[1].body),
    '法院院长不得写成「人民法院法院院长」，实得 ' + f.p.files[1].body);
  chk(!!f.p.board, '法院设党组，应有 GB 文书');
  var pr = mk('county', C, '随云县人民检察院', '副检察长', 'deputy', 3);
  chk(types(pr.p) === 'B2', '检察院副检察长应为 B₂（检察长提请人大常委会），实得 ' + types(pr.p));

  /* —— 政府：口径不变 —— */
  var g = mk('county', C, '随云县人民政府', '县长', 'chief', 5);
  chk(types(g.p) === 'A1+B1', '县长应为 A₁+B₁，实得 ' + types(g.p));
  chk(/随云县委副书记/.test(g.p.files[0].body), '县长 A₁ 应明确县委副书记身份，实得 ' + g.p.files[0].body);
  var gd = mk('county', C, '随云县教育局', '副局长', 'deputy', 2);
  chk(types(gd.p) === 'C', '教育局副局长应为 C（本级政府任免），实得 ' + types(gd.p));
})();

console.log('=== 文号确定性（同 seed 同状态两次一致） ===');
var s2 = ST.model.create(2026, {}); s2.lv = 4; s2.name = '李慕白';
PP.init(s2, ST.svc.rng.at(s2.seed, 't')); PP.refresh(s2, false);
var a = AP.appointPack(s2, cand('chief', 4, 'gov', '县长'), 'promote');
var b = AP.appointPack(s2, cand('chief', 4, 'gov', '县长'), 'promote');
chk(JSON.stringify(a) === JSON.stringify(b), '同状态两次生成不一致');
console.log('  docNo: ' + a.files.map(function (f) { return f.docNo; }).join(' / '));

console.log('=== 红线校验器自测 ===');
chk(AP.checkRedline('A0', '经研究决定，任命张为主任') !== null, 'A₀ 出现「决定」应被拦下');
chk(AP.checkRedline('A1', '决定任命张为县长') !== null, 'A₁ 出现「决定任命」应被拦下');
chk(AP.checkRedline('B2', '任命张为常务副县长') !== null, 'B₂ 出现「常务」应被拦下');
chk(AP.checkRedline('A0', '建议张同志任主任，报请审批') === null, 'A₀ 合规写法被误拦');

console.log(bad ? ('\u274c ' + bad + ' 处不符') : '\u2705 3.6 任命文件体系全部符合');
process.exit(bad ? 1 : 0);
