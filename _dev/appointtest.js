'use strict';
/* 3.6 任命文件体系校验：序列是否符合决策表、红线是否零违规、文号是否确定性 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js',
 'L2-services/entry.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js']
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
  { lv: 5, c: cand('exec', 5, 'gov', '常务副县长'),        want: ['A1p','B2','C'],     name: '政府常务副职（进班子：党委合并任命→民大常委会→政府分工）' },
  { lv: 5, c: cand('chief', 5, 'gov', '局长'),             want: ['A1p','B2'],         name: '组成部门正职（政府自任口径：本级党委提名＋人大决定任命）' },
  { lv: 5, c: cand('deputy', 5, 'gov', '副局长'),          want: ['C'],                name: '组成部门副职（政府自任，回归：不得出现市委/人大）' },
  { lv: 2, c: cand('deputy', 2, 'gov', '副局长'),          want: ['C'],                name: '县局副局长（真实 sys=gov，政府自任，回归：不得出现市委/人大）' },
  { lv: 6, c: cand('deputy', 6, 'gov', '副局长'),          want: ['C'],                name: '市局副局长（真实 sys=gov，政府自任，回归）' },
  { lv: 5, c: cand('chief', 5, 'court', '法院院长'),       want: ['A1','B1'],          name: '法院正职（上级党委提名→本级民代会选举，对齐 T21 第 9 行）' },
  { lv: 5, c: cand('deputy', 5, 'procuratorate', '副检察长'), want: ['B2'],            name: '检察院副职' },
  { lv: 5, c: cand('chief', 5, 'procuratorate', '检察长'), want: ['A1','B1','D'],      name: '检察院正职（上级党委提名→民代会选举→上级批准，对齐 T21 第 11 行）' },
  { lv: 6, c: cand('chief', 6, 'committee', '组织部长'),   want: ['A1','A1p'],         name: '委员会部门正职（上级批准任常委 A₁→本级任部长 A₁′，对齐 T21 第 7 行）' },
  { lv: 4, c: cand('chief', 4, 'police', '公安局局长'),    want: ['A1','B1','B2','C'], name: '公安局长（两顶职务：上级党委提名→人大选举副县长→常委会决定任命局长→政府分工，T21 第 15 行）' },
  /* m24009：内设机构/下属单位不是部门领导班子——不论 kind 记成 chief 还是 deputy，
   * 一律本机关（或直接上级单位）自任 E₁，不进人大、不进党组。 */
  { lv: 3, c: cand('chief', 3, 'police', '支队长'),         want: ['E1'],               name: '支队长（支队＝科级建制，总队自任 E₁）' },
  { lv: 5, c: cand('chief', 5, 'police', '总队长'),         want: ['E1'],               name: '总队长（厅内设处级单位，厅自任 E₁）' },
  { lv: 2, c: cand('chief', 2, 'police', '派出所所长'),     want: ['E1'],               name: '派出所所长（县局派出机构，局自任 E₁，不设党组）' },
  { lv: 2, c: cand('deputy', 2, 'police', '副支队长'),      want: ['E1'],               name: '副支队长（副科级，总队自任 E₁）' },
  { lv: 6, c: cand('deputy', 6, 'committee', '机关副部长'), want: ['A1p'],              name: '委员会部门副职（委员会任命 A₁′，m17520③）' },
  { lv: 7, c: cand('deputy', 7, 'gov-dept', '副部长', 'central'), want: ['C'],        name: '中央副部长（政务院任命）' },
  { lv: 7, c: cand('chief', 7, 'gov-dept', '部长', 'central'), want: ['P2','P2d'],   name: '中央部长（总理提名→全国民代会决定，m23038）' },
  { lv: 2, c: cand('deputy', 2, 'gov', '办公室副主任'),    want: ['E1'],               name: '部门内设副职 E₁ 文号' },
  { lv: 10, c: cand('chief', 10, 'gov', '政务委员', 'central'),        want: ['P2','P2d'],         name: '政务委员（＝国务委员，副国级：总理提名→全国民代会决定，m23038）' },
  { lv: 10, c: cand('chief', 10, 'gov', '总理'),           want: ['P2', 'P2d'],       name: '国家级 lv10（P₂ 双段：会议公告＋元首令）' },
  { lv: 11, c: cand('chief', 11, 'party', '委员会主席', 'central'), want: ['P1','P2'], name: '主席兼国家元首（P₁ 委员会段＋P₂ 国家段；选举类不发元首令，宪法第80条）' },
  /* m17520③ 委员会系统专项 */
  { lv: 9, c: cand('chief', 9, 'committee', '委员会主席', 'central'), want: ['P1'], name: '国家级委员会主席 lv9（全国委员会全体会议选举）' },
  { lv: 9, c: cand('chief', 9, 'committee', '纪律委员会书记', 'central'), want: ['P1'], name: '纪律委员会书记 lv9（全国委员会全体会议选举）' },
  { lv: 9, c: cand('chief', 9, 'committee', '副主席', 'central'), want: ['P1'], name: '委员会副主席 lv9（全国委员会全体会议选举）' },
  { lv: 9, c: cand('chief', 9, 'committee', '政议员', 'central'), want: ['P1'], name: '政议局政议员 lv9（全国委员会全体会议选举）' },
  { lv: 6, c: cand('exec', 6, 'committee', '常务副县长'), want: ['A1p','B2'], name: '委员会兼任政府职务（exec 民大常代会/全国民大任命 B₂）' },
  { lv: 4, c: cand('inner', 4, 'committee', '办公室副主任'), want: ['E1'], name: '委员会内设科室（部务会议自任 E₁）' },
  { lv: 7, c: cand('chief', 7, 'committee', '部长', 'central'), want: ['A1p'], name: '国家级委员会内部部门正职（委员会中央任命/批准）' }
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
chk(pack.files.length === 3, '三文件（党委合并任命＋民大常委会＋政府分工），实得 ' + pack.files.length);
chk(!pack.board, '常务副县长（进班子）组委会副书记并入党委文件，不再单发 GB');
var pA1p = pack.files.filter(function (f) { return f.type === 'A1p'; })[0];
chk(!!pA1p, '应有 A₁′ 合并任命文件');
chk(pA1p && /\d+年\d+月\d+日.+批准，.+同志任.+委员、常委；/.test(pA1p.body), 'A₁′ 上级段应为「××批准，××同志任××委员、常委」（本级党委发文，批准段不加「经」），实得 ' + (pA1p && pA1p.body));
chk(pA1p && /；经.+研究决定，.+同志任.+组委会副书记/.test(pA1p.body), 'A₁′ 本级段应写「经××研究决定，××同志任组委会副书记」（两段式），实得 ' + (pA1p && pA1p.body));
chk(pA1p && /委员、常委/.test(pA1p.body), 'A₁′ 应写「委员、常委」（上级批准进常委会）');
chk(pA1p && /组委会副书记/.test(pA1p.body), 'A₁′ 应写「组委会副书记」（本级任命党组职务）');
var pB2x = pack.files.filter(function (f) { return f.type === 'B2'; })[0];
chk(pB2x && /副县长/.test(pB2x.body) && !/常务/.test(pB2x.body), 'B₂ 只写法定职务「副县长」，不写「常务」');
var pCx = pack.files.filter(function (f) { return f.type === 'C'; })[0];
chk(pCx && /为常务副职/.test(pCx.body) && /分管/.test(pCx.body), 'C 应「明确…为常务副职，分管…日常工作」');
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
chk(gtypes.indexOf('B1') >= 0, '公安局长兼任的政府副职应由本级民代会选举 B₁（地方组织法第8条）');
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

/* 2026-12-06 批次2：纪委/监察院建制档位按 DESIGN-FOUNDATION F6.3 重排，
 * 室主任/常委/驻组组长 = 副院长再低一档；中央书记 lv12（政议局常委兼，主席才是 lv13）与院长 lv11 分设。 */
(function () {
  var Po = ST.cfg.posts;
  function g(band, title) { return Po.disciplineGrade({ band: band, title: title, deptName: '纪律检查委员会' }); }
  var want = {
    county:   { 书记: 5, 副书记: 4, 室主任: 3, 副主任: 2 },
    city:     { 书记: 7, 副书记: 6, 室主任: 5, 副主任: 4 },
    province: { 书记: 9, 副书记: 8, 室主任: 7, 副主任: 6 },
    central:  { 书记: 12, 第一副书记: 11, 副书记: 10, 室主任: 9, 副主任: 8 }
  };
  Object.keys(want).forEach(function (band) {
    Object.keys(want[band]).forEach(function (title) {
      chk(g(band, title) === want[band][title],
        band + ' ' + title + ' 建制档位应为 lv' + want[band][title] + '，实得 lv' + g(band, title));
    });
  });
  var sp = Po.SYS_POST.filter(function (r) { return r.sys === 'supervisory'; })[0];
  chk(sp && sp.chief === '院长' && sp.deputy === '副院长' && sp.exec === '第一副院长',
    '监察院称谓应为 院长/副院长/第一副院长，实得 ' + JSON.stringify(sp));
})();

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
  chk(/晋升为(四级|二级)?主任科员/.test(f.body), '职级晋升应写「晋升为」（职务职级并行后的规范用语）');
  chk(!/任主任科员（主任科员）/.test(f.body), '职级名不应重复出现两次');
  chk(f.org === '望江县委组织部', '发文机关应为县委组织部，实为 ' + f.org);
  chk(/^望江组任/.test(f.docNo), '组织部行文文号应为「×组任〔年〕n号」，实为 ' + f.docNo);
});

console.log('=== 系统归属（委员会／政府／民大／法检监）——按现实规则逐类核验 ===');
/* 现状：游戏数据 post.sys 恒为 'gov'，系统必须由部门名/职务名推断。
 * F2.1（2026-12-06）：sysOf 收敛为 5 值身份分类，细分识别迁到 P.postSys；
 * 任免口径依赖细分（公安/纪委/监察/人大各走不同程序），故断言改锁 postSys。 */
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

  /* —— 系统识别（细分标签 postSys）—— */
  chk(P.postSys({ deptName: '随云县委组织部', title: '局长', kind: 'chief' }) === 'party', '县委组织部应识别为委员会系统');
  chk(P.postSys({ deptName: '北原省委', title: '副书记', kind: 'deputy' }) === 'party', '省委应识别为委员会系统');
  chk(P.postSys({ deptName: '随云县民众代表大会', title: '局长', kind: 'chief' }) === 'peoplecongress', '民代会应识别为人大系统');
  chk(P.postSys({ deptName: '随云县监察院', title: '院长', kind: 'chief' }) === 'supervisory', '监察院应识别为监察系统');
  chk(P.postSys({ deptName: '随云县人民法院', title: '法院院长', kind: 'chief' }) === 'court', '法院应识别为法院系统');
  chk(P.postSys({ deptName: '随云县公安局', title: '副局长', kind: 'deputy' }) === 'police', '公安局应识别为公安系统');
  chk(P.postSys({ deptName: '随云县教育局', title: '局长', kind: 'chief' }) === 'gov', '教育局应识别为政府系统');
  chk(P.postSys({ deptName: '随云县发展和改革局', title: '局长', kind: 'chief' }) === 'gov', '发改局不得因「委员会/改革」被误判为党委');

  /* —— 党委办公机构（用户 2026-11-13 实测 bug：县委办被县政府任命）—— */
  chk(P.postSys({ deptName: '随云县委办公室', title: '副局长', kind: 'deputy' }) === 'party', '县委办公室（党委办）应识别为委员会系统，不得归政府');
  chk(P.postSys({ deptName: '潮阳市委办公室', title: '主任', kind: 'chief' }) === 'party', '市委办公室应识别为委员会系统');
  chk(P.postSys({ deptName: '北原省委办公厅', title: '主任', kind: 'chief' }) === 'party', '省委办公厅应识别为委员会系统');
  chk(P.postSys({ deptName: '随云县人民政府办公室', title: '主任', kind: 'chief' }) === 'gov', '政府办公室（政府组成部门）不得被误判为党委');
  chk(P.postSys({ deptName: '县发展和改革委员会办公室', title: '副主任', kind: 'deputy' }) === 'gov', '政府部门办公室不得因「委员会」被误判为党委');
  var xb = mk('county', C, '随云县委办公室', '副局长', 'deputy', 2);
  chk(types(xb.p) === 'A1p', '县委办公室副主任应为本级党委决定 A₁′，实得 ' + types(xb.p));
  chk(!xb.p.board, '党委办不设党组，不应产生 GB 文书');
  chk(/(随云)?县委/.test(xb.p.files[0].org || ''), '县委办发文机关应为县委，实得 ' + (xb.p.files[0] && xb.p.files[0].org));
  chk(!/人民政府|县政府/.test(xb.p.files[0].body), '县委办不得出现「人民政府/县政府」任免机关，实得 ' + (xb.p.files[0] && xb.p.files[0].body));
  chk(/副主任/.test(xb.p.files[0].body), '县委办副职文书职务应为「副主任」，实得 ' + (xb.p.files[0] && xb.p.files[0].body));
  chk(/（副科级）/.test(xb.p.files[0].body), '县委办副主任应为副科级（县委办系正科级建制单位、副职低一级），实得 ' + (xb.p.files[0] && xb.p.files[0].body));

  /* 县委办主任（县区党委办）：用户 2026-11-14 裁定不入常（2016 年后现实趋势）——
   * 正科级建制单位本级正职，只发本级党委文件 A₁′、不进常委会（与市委办口径统一） */
  var xbc = mk('county', C, '随云县委办公室', '主任', 'chief', 3);
  chk(/（正科级）/.test(xbc.p.files[0].body), '县委办主任应为正科级（不入常，正科级建制单位本级正职），实得 ' + (xbc.p.files[0] && xbc.p.files[0].body));
  chk(types(xbc.p) === 'A1p', '县委办主任（不入常）只发本级党委文件 A₁′，实得 ' + types(xbc.p));
  chk(!/任随云县委常委/.test(xbc.p.files[0].body), '县委办主任不应入常（用户 2026-11-14 裁定），实得 ' + (xbc.p.files[0] && xbc.p.files[0].body));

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
  /* 市委办（市州，设秘书长→办公厅主任非入常）：只发本级党委文件 A₁′、正处级、不入常 */
  var C2 = { prov: '北原省', city: '潮阳市' };
  var xo = mk('city', C2, '潮阳市委办公厅', '局长', 'chief', 5);
  chk(types(xo.p) === 'A1p', '市委办公厅主任（非入常）只发本级党委文件，实得 ' + types(xo.p));
  chk(/潮阳市委办公厅主任/.test(xo.p.files[0].body), '办公厅应写「市委办公厅」，实得 ' + xo.p.files[0].body);
  chk(/（正处级）/.test(xo.p.files[0].body), '市委办主任应为正处级（非入常，正处级建制单位本级正职），实得 ' + xo.p.files[0].body);
  chk(!/任潮阳市委常委/.test(xo.p.files[0].body), '市委办主任不应入常（由市秘书长入常），实得 ' + xo.p.files[0].body);

  /* —— 2026-11-13 体系重构：公安/法检监职级高配 + 党委办/秘书长分级入常 —— */
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'chief', sys: 'police', title: '公安局局长', deptName: '随云县公安局' }) === 5, '县公安局长应高配副处级 lv5');
  chk(ST.cfg.posts.sysGrade({ band: 'city', kind: 'chief', sys: 'police', title: '公安局局长', deptName: '潮阳市公安局' }) === 7, '市公安局长应高配副厅级 lv7');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'chief', sys: 'court', title: '院长', deptName: '随云县人民法院' }) === 5, '县法院院长应高配副处级 lv5');
  chk(ST.cfg.posts.sysGrade({ band: 'city', kind: 'deputy', sys: 'party', title: '副部长', deptName: '潮阳市委组织部' }) === 5, '市委组织部副部长应副处级 lv5');
  chk(ST.cfg.posts.sysGrade({ band: 'city', kind: 'exec', sys: 'party', title: '常务副部长', deptName: '潮阳市委组织部' }) === 6, '市委组织部常务副部长应高配正处级 lv6（比副部长高半级）');
  /* 市委秘书长（市州，设秘书长→入常）：副厅级、入常、A₁+A₁′ */
  var xsec = mk('city', C2, '潮阳市委秘书长', '秘书长', 'chief', 6);
  chk(/（副厅级）/.test(xsec.p.files[1].body), '市委秘书长应为副厅级（入常高配），实得 ' + xsec.p.files[1].body);
  chk(types(xsec.p) === 'A1+A1p', '市委秘书长应为 A₁+A₁p，实得 ' + types(xsec.p));
  chk(/任潮阳市委常委/.test(xsec.p.files[0].body), '市委秘书长 A₁ 应明确入常（任市委常委），实得 ' + xsec.p.files[0].body);

  /* —— 法检监：常务副职高半级、普通副职低两级（用户 m 腾讯新闻：常务副职比正职低半格、
   * 比普通副职高半格）——与 doc.js rankRule 锚点（县常务副检察长正科／普通副科、
   * 市州常务正处／普通副处）严格对齐。 */
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'chief',  sys: 'procuratorate', title: '检察长',     deptName: '随云县人民检察院' }) === 5, '县检察长应副处级 lv5');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'exec',   sys: 'procuratorate', title: '常务副检察长', deptName: '随云县人民检察院' }) === 4, '县常务副检察长应正科级 lv4（比正职低半格）');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'deputy', sys: 'procuratorate', title: '副检察长',   deptName: '随云县人民检察院' }) === 3, '县副检察长应副科级 lv3（比正职低两级）');
  chk(ST.cfg.posts.sysGrade({ band: 'city',   kind: 'exec',   sys: 'procuratorate', title: '常务副检察长', deptName: '潮阳市人民检察院' }) === 6, '市州常务副检察长应正处级 lv6');
  chk(ST.cfg.posts.sysGrade({ band: 'city',   kind: 'deputy', sys: 'procuratorate', title: '副检察长',   deptName: '潮阳市人民检察院' }) === 5, '市州副检察长应副处级 lv5');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'exec',   sys: 'court',        title: '常务副院长', deptName: '随云县人民法院' }) === 4, '县常务副院长应正科级 lv4');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'deputy', sys: 'court',        title: '副院长',     deptName: '随云县人民法院' }) === 3, '县副院长应副科级 lv3');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'exec',   sys: 'supervisory',  title: '第一副院长', deptName: '随云县监察院' }) === 4, '县第一副院长应正科级 lv4');
  chk(ST.cfg.posts.sysGrade({ band: 'county', kind: 'deputy', sys: 'supervisory',  title: '副院长',   deptName: '随云县监察院' }) === 3, '县副院长应副科级 lv3');

  /* —— 中央两办高配（用户 m：中央办公厅高配政治局委员，国务院办公厅高配国务委员）——
   * 中央办公厅主任：职位本身正部级 lv9，因「必须由政议局委员兼任」这一任职资格前置，
   * 晋升格位为副国级 lv10；其 standing 由 GRADE_SPEC.requires 派生为 true
   * （政议局委员入最高决策层，用户 2026-11-13 设定）。
   * 更正：此前注释称「national 由委员会中央秘书长入常、故办公厅主任不入常」系 AI 外推，
   * 全仓无出处、非用户裁定，已删除。 */
  chk(ST.cfg.posts.sysGrade({ band: 'central', kind: 'chief', sys: 'party', title: '主任', deptName: '中央办公室' }) === 11, '中央办公厅主任应高配副国级 lv11（政治局委员级）');
  chk(ST.cfg.posts.sysGrade({ band: 'central', kind: 'exec',  sys: 'party', title: '常务副主任', deptName: '中央办公室' }) === 10, '中央办公厅常务副主任应正省部级 lv10');

  /* —— 国务院办公厅（national gov）高配国务委员（副国级 lv10）——
   * 用户 m：国务院办公厅高配国务委员；且「国务院秘书长是因为国务委员的高配才副国级的」。
   * 游戏中对应架空词：政务委员（＝国务委员）、政务院秘书长。二者均为 national lv10 副国级，
   * 由 PP.candidate 在 national 顶端随机生成（副总理为主、政务委员次之、政务院秘书长再次），
   * 任命走 P2（总理提名）→ P2d（全国民代会决定、元首令）。 */
  var seenGovHigh = {};
  for (var gh = 0; gh < 200; gh++) {
    var sg0 = ST.model.create(2026, {}); sg0.lv = 10;
    var rg0 = ST.svc.rng.at(sg0.seed, 'gh' + gh); PP.init(sg0, rg0);
    var cp = PP.candidate(sg0, rg0, { band: 'central', lv: 10, kind: 'chief', core: 0.7, sys: 'gov' });
    if (cp.title === '政务委员' || cp.title === '政务院秘书长') seenGovHigh[cp.title] = cp;
  }
  chk(seenGovHigh['政务委员'] || seenGovHigh['政务院秘书长'], 'central lv10 应可生成政务委员/政务院秘书长（国务委员级职位）');
  ['政务委员', '政务院秘书长'].forEach(function (gt) {
    if (!seenGovHigh[gt]) return;
    var sq = ST.model.create(2026, {});
    var gp2 = AP.sequence(sq, { kind: 'chief', lv: 10, sys: 'gov', title: gt, display: gt, band: 'central',
      deptName: '政务院', org: { top: '政务院' } }, null);
    chk(gp2.seq.join(',') === 'P2,P2d', gt + ' 任命序列应为 P2,P2d（总理提名→全国民代会决定），实得 ' + gp2.seq.join(','));
    chk(seenGovHigh[gt].org && seenGovHigh[gt].org.top === '政务院', gt + ' 机关应为政务院本级，实得 ' + (seenGovHigh[gt].org && seenGovHigh[gt].org.top));
    chk(seenGovHigh[gt].kind === 'chief', gt + ' 应为 chief 级，实得 ' + seenGovHigh[gt].kind);
  });

  /* —— 公安部部长：因政务委员（＝国务委员）兼任才副国级，并非职位本身副国级 ——
   * 用户 2026-11-13 纠正：一把手高配只针对正职，不得推广为整个公安系统高配。
   *   · national 公安部部长＝副国级 lv10（仅因在职者由政务委员兼任）；
   *   · national 常务副部长＝正部长级 lv9、副部长＝lv8（exec/deputy 不越界）；
   *   · 省/市/县公安一把手为「同级政府副职兼任」高配半级（副省部/副厅/副处），
   *     exec/deputy 同样只低半级/两级，不整体高配。 */
  var SG = ST.cfg.posts.sysGrade;
  /* M0 1c：新体系实际返回 11/10/9/5/4/9（旧 10/9/8/4/3/8 +1） */
  chk(SG({ band: 'central', kind: 'chief', sys: 'police', title: '公安部部长', deptName: '公安部' }) === 11,
    'central 公安部部长应副国级 lv11（因在职者由政务委员兼任）');
  chk(SG({ band: 'central', kind: 'exec',  sys: 'police', title: '常务副部长', deptName: '公安部' }) === 10,
    'central 公安常务副部长应为正部长级 lv10（一把手高配不波及常务副职）');
  chk(SG({ band: 'central', kind: 'deputy', sys: 'police', title: '副部长', deptName: '公安部' }) === 9,
    'central 公安副部长应为 lv9（不整体高配）');
  chk(SG({ band: 'county', kind: 'chief', sys: 'police', title: '副县长兼公安局局长', deptName: '随云县公安局' }) === 5,
    '县公安一把手＝副县长兼任高配半级 lv5（副处级，非副国级推广）');
  chk(SG({ band: 'county', kind: 'exec', sys: 'police', title: '常务副局长', deptName: '随云县公安局' }) === 4,
    '县公安常务副局长＝正科 lv4（一把手高配只及正职）');
  chk(SG({ band: 'province', kind: 'chief', sys: 'police', title: '副省长兼公安厅厅长', deptName: '江南省公安厅' }) === 9,
    '省公安一把手＝副省长兼任高配半级 lv9（副省部级）');

  /* —— 绑定兼任体系（GRADE_SPEC 单一真源）：baseLv / careerLv / requires / lineOrg / standing ——
   * 用户 2026-11-13：「公安部部长本身是正部级，但是由于被政务委员绑定，所以在晋升
   * 序列中是 lv10」「组织部长自身级别就是正处级，但是这个职位一定是市委常委兼任的」
   * 「我设定里也是中央办公厅主任由政议局委员兼任」。
   * 现实依据：《中国共产党工作机关条例（试行）》第七条（正职由上级领导成员兼任
   * → 可设常务副职 → 常务副职级别相当于其他部门一把手）；中发〔2003〕13号、
   * 《政法工作条例》地方实施细则（公安主要负责同志由同级政府副职兼任）。 */
  var GP = ST.cfg.posts, GO = GP.gradeOf;
  function five(o) { return GO(o); }
  var gOrg = five({ band: 'city', kind: 'chief', sys: 'party', title: '部长', deptName: '市委组织部' });
  chk(gOrg.baseLv === 6 && gOrg.careerLv === 7, '市委组织部长：职位本身正处 lv6、晋升格位副厅 lv7');
  chk(gOrg.requires && gOrg.requires.post === '市委常委', '市委组织部长任职资格前置应为市委常委');
  chk(gOrg.standing === true, '市委组织部长应由常委兼任而入常');
  var gPol = five({ band: 'central', kind: 'chief', sys: 'police', title: '公安部部长', deptName: '公安部' });
  chk(gPol.baseLv === 10 && gPol.careerLv === 11, '公安部部长：职位本身正部 lv10、晋升格位副国 lv11');
  chk(gPol.requires && gPol.requires.post === '政务委员', '公安部长任职资格前置应为政务委员');
  chk(gPol.lineOrg === '公安部', '公安部长事务归口应仍为公安部（substantiveOnly）');
  chk(gPol.standing === false, '公安部长不兼常委（doc.js 明文）');
  var gSec = five({ band: 'central', kind: 'chief', sys: 'gov', title: '政务院秘书长', deptName: '政务院' });
  chk(gSec && gSec.baseLv === 10 && gSec.careerLv === 11 && gSec.requires.post === '政务委员',
    '政务院秘书长：正部 lv9 → 副国 lv10，前置政务委员');
  var gOff = five({ band: 'central', kind: 'chief', sys: 'party', title: '主任', deptName: '中央办公室' });
  chk(gOff.baseLv === 10 && gOff.careerLv === 11 && gOff.requires.post === '政议局委员',
    '中央办公厅主任：正部 lv9 → 副国 lv10，前置政议局委员（用户设定）');
  chk(gOff.standing === true, '中央办公厅主任由政议局委员兼任，入最高决策层');
  var gCityOff = five({ band: 'city', kind: 'chief', sys: 'party', title: '主任', deptName: '市委办公厅' });
  chk(gCityOff.baseLv === gCityOff.careerLv && !gCityOff.requires,
    '市委办主任无绑定（市/省由秘书长入常），职位本身与晋升格位同级');
  /* 高配只挂正职行：exec/deputy 不继承 requires，故整体系统不会被推广高配 */
  var gExec = five({ band: 'central', kind: 'exec', sys: 'police', title: '常务副部长', deptName: '公安部' });
  chk(gExec && !gExec.requires, '常务副职不继承绑定（不推广整体）');

  /* 玩法层任职资格门槛：未持有「政务委员」时不得生成绑定本职；已持有才可兼任。
   * 依据 T21 i19「第一顶已有完整任命，仅追加第二顶」。 */
  var gateBlocked = true, seenHeld = null;
  for (var pn = 0; pn < 400; pn++) {
    var sp = ST.model.create(2026, {}); sp.lv = 10;
    var rp = ST.svc.rng.at(sp.seed, 'pn' + pn); PP.init(sp, rp);
    var cp = PP.candidate(sp, rp, { band: 'central', lv: 10, kind: 'chief', core: 0.7, sys: 'gov' });
    if (cp.title === '公安部部长' || cp.title === '政务院秘书长') gateBlocked = false;
    var sp2 = ST.model.create(2026, {}); sp2.lv = 10;
    var rp2 = ST.svc.rng.at(sp2.seed, 'pn' + pn); PP.init(sp2, rp2);
    /* init 会重建 post；真实落定走 refresh（已保留绑定职务名），此处模拟已持有状态。 */
    sp2.post.title = '政务委员'; sp2.post.band = 'central';
    var cp2 = PP.candidate(sp2, rp2, { band: 'central', lv: 10, kind: 'chief', core: 0.7, sys: 'gov' });
    if (cp2.title === '公安部部长' || cp2.title === '政务院秘书长') seenHeld = seenHeld || cp2;
  }
  chk(gateBlocked, '未持有政务委员时不得生成公安部部长/政务院秘书长（任职资格前置）');
  chk(!!seenHeld, '已持有政务委员时方可生成兼任本职');
  if (seenHeld) {
    chk(seenHeld.lineOrg === '公安部' || seenHeld.lineOrg === '政务院',
      '兼任本职机关应为实质任职机关，实得 ' + seenHeld.lineOrg);
    chk(seenHeld.requires && seenHeld.requires.post === '政务委员', '兼任本职应带绑定约束');
  }
  /* 双重任命：政务委员走 P₂/P₂d，本职走 B₂，党内组委会职务经委员会中央批准（GB）。 */
  var sqNat = AP.sequence(ST.model.create(2026, {}), {
    kind: 'chief', lv: 10, sys: 'police', title: '公安部部长', display: '公安部部长',
    band: 'central', deptName: '公安部', org: { top: '公安部' } }, null);
  chk(sqNat.seq.join(',') === 'P2,P2d,B2', '公安部长应为双重任命 P2,P2d（政务委员）＋B2（部长），实得 ' + sqNat.seq.join(','));
  var heldState = ST.model.create(2026, {}); heldState.post.title = '政务委员';
  var sqHeld = AP.sequence(heldState, {
    kind: 'chief', lv: 10, sys: 'police', title: '公安部部长', display: '公安部部长',
    band: 'central', deptName: '公安部', org: { top: '公安部' } }, null);
  chk(sqHeld.seq.join(',') === 'B2', '已持有政务委员时只追加第二顶 B₂（T21 i19），实得 ' + sqHeld.seq.join(','));

  /* —— 人大：本级民代会选举，不走政府 —— */
  var n = mk('county', C, '随云县民众代表大会', '局长', 'chief', 4);
  chk(types(n.p) === 'B1', '县民大常委会主任应为 B₁，实得 ' + types(n.p));
  chk(/随云县民大常委会主任/.test(n.p.files[0].body), 'B₁ 应写「随云县民大常委会主任」，实得 ' + n.p.files[0].body);
  chk(n.p.files[0].org === '随云县民众代表大会', 'B₁ 发文机关应为本级民代会，实得 ' + n.p.files[0].org);

  /* —— 监察院：与纪委合署，不设党组 —— */
  var m = mk('county', C, '随云县监察院', '院长', 'chief', 4);
  chk(types(m.p) === 'A1+B1', '院长应为 A₁+B₁，实得 ' + types(m.p));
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

/* —— 任免文书现实核查（2026-11-13 联网核对）——
 * 依据：宪法第 62 条（全国人大「选举」法检监正职 / 「根据提名决定」国务院组成
 * 人员人选）、第 80 条（元首令只任免国务院组成人员）；地方组织法第 8/44 条
 * （政府组成部门正职由本级人大常委会根据行政首长提名决定任免）；人民法院
 * 组织法第 42 条、人民检察院组织法第 38 条（副院长/副检察长由院长/检察长
 * 提请本级人大常委会任免）；《党政领导干部选拔任用工作条例》第 35/36 条。 */
(function () {
  var PLC = { prov: '江南省', city: '潮阳市', county: '随云县' };
  function doc(band, dept, title, kind, lv, sys) {
    var s = ST.model.create(2026, {}); s.lv = lv; s.name = '沈墨白';
    s.post = { band: band, prov: PLC.prov, city: PLC.city, county: PLC.county,
      title: title, kind: kind, deptName: dept, org: { band: band, deptName: dept, top: dept } };
    PP.init(s, ST.svc.rng.at(s.seed, 't')); PP.refresh(s, false);
    var c = { kind: kind, lv: lv, title: title, display: title, band: band, deptName: dept,
      sys: sys, prov: PLC.prov, city: PLC.city, county: PLC.county, org: { top: dept } };
    return AP.appointPack(s, c, 'promote');
  }
  function body(p, type) {
    var f = (p.files || []).filter(function (x) { return x.type === type; })[0];
    return f ? String(f.body || '') : '';
  }
  function allBodies(p) {
    return (p.files || []).map(function (f) { return String(f.body || ''); }).join(' | ');
  }
  /* ① 国务院组成人员＝决定类，不得写「当选」（宪法第 62 条） */
  ['公安部部长', '政务院秘书长', '政务委员', '副总理'].forEach(function (t) {
    var p = doc('central', t === '公安部部长' ? '公安部' : '政务院', t,
      t === '副总理' ? 'deputy' : 'chief', 10, t === '公安部部长' ? 'police' : 'gov');
    var b2 = body(p, 'P2');
    chk(/根据政务院总理的提名/.test(b2) && /决定任命/.test(b2) && !/当选/.test(b2),
      t + ' P₂ 应写「根据总理提名…决定任命」，不得写「当选」，实得 ' + b2);
    chk(/元首令/.test(body(p, 'P2d')) && !/任免事项/.test(body(p, 'P2d')),
      t + ' P₂d 应为元首令公布决定任命');
  });
  /* ② 总理人选由国家元首提名，不能写成总理提名自己 */
  var pm = doc('central', '政务院', '总理', 'chief', 11, 'gov');
  chk(/根据国家元首的提名/.test(body(pm, 'P2')), '总理提名主体应为国家元首，实得 ' + body(pm, 'P2'));
  /* ③ 最高法院院长＝选举类：只发 P₂ 大会选举公告，不发 P₂d（宪法第 80 条） */
  var cj = doc('central', '最高人民法院', '院长', 'chief', 10, 'court');
  chk(/当选最高人民法院院长/.test(body(cj, 'P2')), '最高法院院长应「当选最高人民法院院长」，实得 ' + body(cj, 'P2'));
  chk(!(cj.files || []).some(function (f) { return f.type === 'P2d'; }),
    '选举类职务不应发 P₂d 元首令（元首令只任免国务院组成人员，宪法第80条）');
  /* ④ 双重任命：两顶职务各走各的程序、各发各的文，不写「兼任××」一句话。
   * 现实链条：公安部「任党委书记→提名为部长人选→提请全国人大常委会履行
   * 法律程序」；政务委员由总理提名、全国民代会决定、元首令公布。 */
  ['公安部部长', '政务院秘书长'].forEach(function (t) {
    var p = doc('central', t === '公安部部长' ? '公安部' : '政务院', t, 'chief', 10,
      t === '公安部部长' ? 'police' : 'gov');
    chk(/决定任命沈墨白同志为政务委员/.test(body(p, 'P2')),
      t + ' P₂ 应单独决定任命政务委员，实得 ' + body(p, 'P2'));
    chk(new RegExp(t).test(body(p, 'B2')), t + ' B₂ 应单独决定任命本职，实得 ' + body(p, 'B2'));
    chk(!/兼任/.test(allBodies(p)), t + ' 不得把两顶职务合进同一句');
    chk(/政务院组委会成员/.test(allBodies(p)), t + ' GB 应并列写明政务院组委会成员');
    chk(/经委员会中央批准/.test(allBodies(p)), t + ' 党内组委会职务应写「经委员会中央批准」');
  });
  var co = doc('central', '中央办公室', '主任', 'chief', 10, 'party');
  chk(/任委员会中央办公室主任/.test(allBodies(co)), '中央办公厅主任文书应写明本职');
  var zo = doc('city', '市委组织部', '部长', 'chief', 6, 'party');
  chk(/任潮阳市委常委/.test(body(zo, 'A1')) && /任潮阳市委组织部部长/.test(body(zo, 'A1p')),
    '市委组织部长两顶职务应由 A₁（上级党委定常委）与 A₁′（本级党委定部长）分别行文');
  /* ⑤ 文本硬伤与任免主体：每份文书只写一顶职务 */
  chk(!/委员会中央中央/.test(allBodies(co)), '中央办公厅机关名不得重复「中央」');
  var po = doc('county', '随云县公安局', '副县长兼公安局局长', 'chief', 4, 'police');
  chk(!/县公安局副县长/.test(allBodies(po)), '复合职务不得拼成「随云县公安局副县长…」');
  chk(/依据随云县民众代表大会选举结果及随云县民大常委会的决定/.test(body(po, 'C')),
    'C 应依据人大选举结果与常委会决定发任职通知，实得 ' + body(po, 'C'));
  chk(!/副县长/.test(body(po, 'B2')), 'B₂ 不得把人大选举的副县长写进常委会决定任命');
  chk(!/公安局局长/.test(body(po, 'B1')), 'B₁ 不得把常委会任命的局长写进人大选举结果');
  /* ⑧ 通用性：所有多重任命岗位都由 P.appointmentParts 自动拆分，非个别特例 */
  ['副县长兼公安局局长', '副市长兼公安局局长', '副省长兼公安厅厅长'].forEach(function (t) {
    var ap = ST.cfg.posts.appointmentParts({ band: 'county', kind: 'chief',
      sys: 'police', title: t, deptName: '随云县公安局' });
    chk(ap.length === 2 && ap[0].role === 'pre' && ap[1].role === 'own',
      t + ' 应自动分解为两顶独立职务，实得 ' + JSON.stringify(ap));
  });
  /* ⑥ 一个机关一名组委会书记：政务委员/秘书长不是政务院一把手 */
  ['政务委员', '政务院秘书长'].forEach(function (t) {
    var p = doc('central', '政务院', t, 'chief', 10, 'gov');
    chk(!/任政务院组委会书记/.test(allBodies(p)), t + ' 不得任政务院组委会书记');
  });
  /* ⑦ 红线校验器按两类区分，不再把「决定任命」一律误拦 */
  chk(AP.checkRedline('P2', '根据政务院总理的提名，决定任命张为部长') === null,
    'P₂ 决定类合规写法不应被红线误拦');
  chk(AP.checkRedline('P2', '经大会选举，提名张为部长') !== null,
    'P₂ 选举类出现「提名」应被拦下');
  chk(AP.checkRedline('P2d', '根据政务院总理的提名，任命张为部长，签署元首令公布') !== null,
    'P₂d 决定类缺「决定任命」应被拦下');
})();

console.log(bad ? ('\u274c ' + bad + ' 处不符') : '\u2705 3.6 任命文件体系全部符合');
process.exit(bad ? 1 : 0);
