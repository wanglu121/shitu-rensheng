'use strict';
/* 同级重用四场景任命文书（2026-11-14 用户补充场景）：
 *  ① 进班子重用（副市长→市委常委兼副市长）：职务延续，只发上级党委批准进常委会一份 A₁，
 *    不重复提名/任命现职、不发免职红头、无 GB；
 *  ② 转岗（市委常委、市委秘书长→市委常委、市纪委书记）：A₁+A₁′ 纪委口径（现状已对，防回归）；
 *  ③ 晋升转岗（省委副书记兼政法委书记→省长）：A₁ 帽子去重，已有身份「省委副书记」不重复写；
 *  ④ 跨地区调任（A市常务副市长→B市常务副市长）：人未到任，新辖区党委无从「研究决定」，
 *    由上级党委会议直接决定两顶帽子（A₁），再走 B₂/C。
 * 依据：offers.apply 把旧岗快照挂 c.prev（offers.js :646-652），appoint.js 的
 * samePostAsPrev / crossRegion / prevCmtHat 据此分流（appoint.js :166-191）。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js',
 'L2-services/entry.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, AP = ST.svc.appoint;
var bad = 0;
function chk(cond, msg) { if (!cond) { console.log('  !! ' + msg); bad++; } }

/* 造状态+候选：s.post 为新岗（offers.apply 时序），c.prev 为旧岗快照（offers.apply 注入） */
function run(newPost, c, prev, lv) {
  var s = ST.model.create(2026, {}); s.lv = lv; s.name = '韦兴';
  s.post = newPost;
  c.prev = prev;
  var r = AP.sequence(s, c, c.type || 'reuse');
  var p = AP.appointPack(s, c, c.type || 'reuse');
  return { seq: r.seq, note: r.note, p: p };
}
function types(r) { return r.p.files.map(function (f) { return f.type; }).join('+'); }
function body(r, type) {
  var f = r.p.files.filter(function (x) { return x.type === type; })[0];
  return f ? String(f.body || '') : '';
}
function allBodies(r) { return r.p.files.map(function (f) { return String(f.body || ''); }).join(' | '); }

/* ---------- 例1 进班子重用：副市长 → 市委常委兼副市长 ---------- */
console.log('=== 例1 进班子重用（副市长→市委常委兼副市长）：只发 A₁ 批准进常委会 ===');
var r1 = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市人民政府', title: '副市长', kind: 'deputy', org: { band: 'city', top: '临江市人民政府' } },
  { sys: 'gov', deptName: '临江市人民政府', title: '副市长', kind: 'deputy', band: 'city', lv: 6, display: '副市长', type: 'reuse', tag: '进入委员会常委会', org: { band: 'city', top: '临江市人民政府' } },
  { lv: 6, kind: 'deputy', band: 'city', sys: 'gov', title: '副市长', deptName: '临江市人民政府', org: { band: 'city', top: '临江市人民政府' }, display: '副市长', prov: '江南省', city: '临江市' },
  6);
console.log('  seq=' + r1.seq.join(',') + ' | ' + r1.note);
chk(r1.seq.join(',') === 'A1', '例1 序列应为 [A1]（只发上级批准进常委会一份），实得 ' + r1.seq.join(','));
chk(r1.p.files.length === 1, '例1 应只有 1 份文件，实得 ' + r1.p.files.length);
chk(types(r1) === 'A1', '例1 文件类型应为 A1，实得 ' + types(r1));
chk(!r1.p.board, '例1 职务延续，不应发党组（组委会）GB 文书');
var b1 = body(r1, 'A1');
chk(/经\d+年\d+月\d+日江南省委批准，韦兴同志任临江市委委员、常委。/.test(b1),
  '例1 A₁ 应为「经省委批准，韦兴同志任临江市委委员、常委」，实得 ' + b1);
chk(!/提名/.test(b1), '例1 现职在任，A₁ 不得再写「提名」');
chk(!/组委会副书记|人民政府副市长/.test(b1), '例1 不重复任命现职（副市长/组委会副书记），实得 ' + b1);
chk(!/免去|免职/.test(allBodies(r1)), '例1 同级重用不发免职内容，实得 ' + allBodies(r1));

/* ---------- 例2 转岗：市委常委、市委秘书长 → 市委常委、市纪委书记 ---------- */
console.log('=== 例2 转岗（市委秘书长→市纪委书记）：A₁+A₁′ 纪委口径，防回归 ===');
var r2 = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市委员会办公室', title: '秘书长', kind: 'chief', org: { band: 'city', top: '临江市委员会办公室' } },
  { deptName: '临江市纪律检查委员会', title: '书记', kind: 'chief', band: 'city', lv: 6, display: '书记', type: 'reuse', org: { band: 'city', top: '临江市纪律检查委员会' } },
  { lv: 6, kind: 'chief', band: 'city', sys: 'party', title: '秘书长', deptName: '临江市委员会办公室', org: { band: 'city', top: '临江市委员会办公室' }, display: '秘书长', prov: '江南省', city: '临江市' },
  6);
console.log('  seq=' + r2.seq.join(',') + ' | ' + r2.note);
chk(r2.seq.join(',') === 'A1,A1p', '例2 纪委书记序列应为 A₁+A₁p，实得 ' + r2.seq.join(','));
chk(types(r2) === 'A1+A1p', '例2 文件应为 A1+A1p，实得 ' + types(r2));
chk(!r2.p.board, '例2 纪委不设党组，不应有 GB 文书');
chk(!/人民政府|民大/.test(allBodies(r2)), '例2 纪委是党的工作机关，不走政府/人大任免，实得 ' + allBodies(r2));
chk(/临江市纪律检查委员会书记/.test(allBodies(r2)), '例2 正文应写纪委机关全称职务，实得 ' + allBodies(r2));

/* ---------- 例3 晋升转岗：省委副书记兼政法委书记 → 省长 ---------- */
console.log('=== 例3 晋升转岗（省委副书记→省长）：A₁ 帽子去重，不重复写已有身份 ===');
var r3 = run(
  { band: 'province', prov: '江南省', deptName: '江南省人民政府', title: '省长', kind: 'chief', org: { band: 'province', top: '江南省人民政府' } },
  { deptName: '江南省人民政府', title: '省长', kind: 'chief', band: 'province', lv: 9, display: '省长', type: 'promote', org: { band: 'province', top: '江南省人民政府' } },
  { lv: 9, kind: 'deputy', band: 'province', sys: 'party', title: '副书记', deptName: '江南省委员会政法委员会', org: { band: 'province', top: '江南省委员会政法委员会' }, display: '副书记', prov: '江南省' },
  9);
console.log('  seq=' + r3.seq.join(',') + ' | ' + r3.note);
chk(r3.seq.join(',') === 'A1,B1', '例3 政府正职序列应为 A₁（上级提名）+B₁（民代会选举），实得 ' + r3.seq.join(','));
var b3 = body(r3, 'A1');
chk(/提名为江南省省长候选人/.test(b3), '例3 A₁ 应写「提名为江南省省长候选人」，实得 ' + b3);
chk(!/任江南省委副书记/.test(b3), '例3 已有身份不重复写：A₁ 不得再写「任江南省委副书记」，实得 ' + b3);
chk(!/组委会副书记/.test(b3), '例3 A₁ 不得写政府党组职务（党组另有 GB），实得 ' + b3);
chk(/选举/.test(body(r3, 'B1')), '例3 B₁ 应为民众代表大会选举省长，实得 ' + body(r3, 'B1'));
chk(!!r3.p.board, '例3 省政府设党组，省长任组委会书记应有 GB 文书');

/* ---------- 例4 跨地区调任：A市常务副市长 → B市常务副市长 ---------- */
console.log('=== 例4 跨市平调（临江市→临州市常务副市长）：上级党委直接决定 A₁+B₂+C ===');
var r4 = run(
  { band: 'city', city: '临州市', prov: '江南省', deptName: '临州市人民政府', title: '常务副市长', kind: 'exec', org: { band: 'city', top: '临州市人民政府' } },
  { sys: 'gov', deptName: '临州市人民政府', title: '常务副市长', kind: 'exec', band: 'city', lv: 6, display: '常务副市长', type: 'reuse', tag: '转任更重要平台', org: { band: 'city', top: '临州市人民政府' } },
  { lv: 6, kind: 'exec', band: 'city', sys: 'gov', title: '常务副市长', deptName: '临江市人民政府', org: { band: 'city', top: '临江市人民政府' }, display: '常务副市长', prov: '江南省', city: '临江市' },
  6);
console.log('  seq=' + r4.seq.join(',') + ' | ' + r4.note);
chk(r4.seq.join(',') === 'A1,B2,C', '例4 跨地区调任序列应为 A₁+B₂+C，实得 ' + r4.seq.join(','));
var f4A1 = r4.p.files.filter(function (x) { return x.type === 'A1'; })[0];
var b4 = body(r4, 'A1');
chk(f4A1 && f4A1.org === '江南省委', '例4 A₁ 应由上级党委（江南省委）发文，实得 ' + (f4A1 && f4A1.org));
chk(/经\d+年\d+月\d+日江南省委常委会会议研究决定：韦兴同志任临州市委委员、常委，临州市人民政府组委会副书记。/.test(b4),
  '例4 A₁ 应为上级党委会议直接决定两顶帽子（决定式），实得 ' + b4);
chk(!/批准/.test(b4), '例4 新辖区党委不经「研究决定/批准」程序，A₁ 不应出现「批准」，实得 ' + b4);
chk(!/临江市委/.test(b4), '例4 旧任职地（临江市）不应出现在新任文书中，实得 ' + b4);
chk(/临州市民大常委会/.test(body(r4, 'B2')) && /副市长/.test(body(r4, 'B2')), '例4 B₂ 应为新辖区民大常委会决定任命副市长');
chk(/常务副职|分管/.test(body(r4, 'C')), '例4 C 应明确常务分工，实得 ' + body(r4, 'C'));
chk(!r4.p.board, '例4 常委兼组委会副书记已并入 A₁，不再单发 GB');

/* ---------- 例5 轮岗：市财政局局长 → 市发改委主任（同市跨部门·部门正职） ---------- */
console.log('=== 例5 轮岗（财政局长→发改主任）：本级党委提名 A₁p + 民大常委会任命 B₂ + 新部门党组 GB ===');
var r5 = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市发展和改革委员会', title: '主任', kind: 'chief', org: { band: 'city', top: '临江市发展和改革委员会' } },
  { sys: 'gov', deptName: '临江市发展和改革委员会', title: '主任', kind: 'chief', band: 'city', lv: 5, display: '主任', type: 'rotate', tag: '交流轮岗', org: { band: 'city', top: '临江市发展和改革委员会' } },
  { lv: 5, kind: 'chief', band: 'city', sys: 'gov', title: '局长', deptName: '临江市财政局', org: { band: 'city', top: '临江市财政局' }, display: '局长', prov: '江南省', city: '临江市' },
  5);
console.log('  seq=' + r5.seq.join(',') + ' | ' + r5.note);
chk(r5.seq.join(',') === 'A1p,B2', '例5 部门正职轮岗序列应为 A₁p+B₂，实得 ' + r5.seq.join(','));
chk(/发展和改革委员会主任/.test(body(r5, 'A1p')), '例5 A₁p 应写新任职务全称，实得 ' + body(r5, 'A1p'));
chk(/民大常委会/.test(body(r5, 'B2')) && /发展和改革委员会主任/.test(body(r5, 'B2')), '例5 B₂ 应为民大常委会决定任命');
chk(!!r5.p.board && /发展和改革委员会组委会书记/.test(r5.p.board.body), '例5 应附新部门党组（组委会）书记 GB 文书');
chk(!/免去/.test(body(r5, 'A1p')), '例5 轮岗不发免职红头，A₁p 不写「免去」（旧职按有关规定办理）');

/* ---------- 例6 平调：市政府办公厅副主任 → 市财政局副局长（部门副职） ---------- */
console.log('=== 例6 平调（办公厅副主任→财政局副局长）：本级政府任免 C + 党组 GB ===');
var r6 = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市财政局', title: '副局长', kind: 'deputy', org: { band: 'city', top: '临江市财政局' } },
  { sys: 'gov', deptName: '临江市财政局', title: '副局长', kind: 'deputy', band: 'city', lv: 4, display: '副局长', type: 'rotate', tag: '交流轮岗', org: { band: 'city', top: '临江市财政局' } },
  { lv: 4, kind: 'deputy', band: 'city', sys: 'gov', title: '副主任', deptName: '临江市人民政府办公室', org: { band: 'city', top: '临江市人民政府办公室' }, display: '副主任', prov: '江南省', city: '临江市' },
  4);
console.log('  seq=' + r6.seq.join(',') + ' | ' + r6.note);
chk(r6.seq.join(',') === 'C', '例6 部门副职平调序列应为 C，实得 ' + r6.seq.join(','));
chk(/财政局副厅长|财政局副局长/.test(body(r6, 'C')) && /免去原任职务/.test(body(r6, 'C')), '例6 C 应写新职并「免去原任职务」，实得 ' + body(r6, 'C'));
chk(!!r6.p.board && /财政局组委会成员/.test(r6.p.board.body), '例6 应附财政局党组（组委会）成员 GB 文书');
chk(!/民大|人大常委会|人大/.test(allBodies(r6)), '例6 部门副职不进人大，实得 ' + allBodies(r6));

/* ---------- 例7 跨系统：省政府党组成员、副省长 → 省民大常委会党组成员、副主任 ---------- */
console.log('=== 例7 跨系统（副省长→省民大常委会副主任）：民代会选举 B₁ + 常委会党组 GB ===');
var r7 = run(
  { band: 'province', prov: '江南省', deptName: '江南省民众代表大会', title: '副主任', kind: 'deputy', org: { band: 'province', top: '江南省民众代表大会' } },
  { sys: 'peoplecongress', deptName: '江南省民众代表大会', title: '副主任', kind: 'deputy', band: 'province', lv: 8, display: '副主任', type: 'rotate', tag: '交流轮岗', org: { band: 'province', top: '江南省民众代表大会' } },
  { lv: 8, kind: 'deputy', band: 'province', sys: 'gov', title: '副省长', deptName: '江南省人民政府', org: { band: 'province', top: '江南省人民政府' }, display: '副省长', prov: '江南省' },
  8);
console.log('  seq=' + r7.seq.join(',') + ' | ' + r7.note);
chk(r7.seq.join(',') === 'B1', '例7 民大常委会副主任由本级民代会选举，序列应为 B₁，实得 ' + r7.seq.join(','));
chk(/选举：韦兴为江南省民大常委会副主任/.test(body(r7, 'B1')), '例7 B₁ 应为选举结果公告，实得 ' + body(r7, 'B1'));
chk(!!r7.p.board && /民大常委会组委会成员/.test(r7.p.board.body), '例7 民大常委会领导班子设党组（《党组工作条例》第七条），应附组委会成员 GB 文书，实得 ' + (r7.p.board && r7.p.board.org));
chk(r7.p.board && r7.p.board.org === '江南省委', '例7 党组文书应由本级党委（江南省委）发文，实得 ' + (r7.p.board && r7.p.board.org));
chk(!/人民政府|副省长/.test(body(r7, 'B1')), '例7 B₁ 选举公告不写政府旧职，实得 ' + body(r7, 'B1'));

/* ---------- 例8 例外：常委升副书记（市委常委兼政法委书记 → 市委副书记） ---------- */
console.log('=== 例8 常委升副书记：本级只研究任用方向，具体职务由上级决定，只发 A₁ 一份 ===');
var r8 = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市委员会', title: '副书记', kind: 'deputy', org: { band: 'city', top: '临江市委员会' } },
  { sys: 'party', deptName: '临江市委员会', title: '副书记', kind: 'deputy', band: 'city', lv: 7, display: '副书记', type: 'promote', org: { band: 'city', top: '临江市委员会' } },
  { lv: 6, kind: 'chief', band: 'city', sys: 'party', title: '书记', deptName: '临江市委员会政法委员会', org: { band: 'city', top: '临江市委员会政法委员会' }, display: '书记', prov: '江南省', city: '临江市' },
  7);
console.log('  seq=' + r8.seq.join(',') + ' | ' + r8.note);
chk(r8.seq.join(',') === 'A1', '例8 常委升副书记应只发上级 A₁ 一份，实得 ' + r8.seq.join(','));
chk(r8.p.files.length === 1 && types(r8) === 'A1', '例8 应只有一份 A₁ 文件，实得 ' + types(r8));
chk(/江南省委常委会会议研究决定：韦兴同志任临江市委副书记/.test(body(r8, 'A1')), '例8 A₁ 应为上级常委会决定任副书记，实得 ' + body(r8, 'A1'));
chk(!/全体会议通过/.test(allBodies(r8)), '例8 本级不走全会通过（无后续文书），实得 ' + allBodies(r8));
chk(!r8.p.board, '例8 党委系统不发党组文书');
/* 对照：空降副书记（非常委出身，如财政局长升市委副书记）同样只发上级一份，
 * 但一份文须补齐「委员、常委」身份（现实：经省委研究决定，任市委委员、常委、副书记） */
var r8b = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市委员会', title: '副书记', kind: 'deputy', org: { band: 'city', top: '临江市委员会' } },
  { sys: 'party', deptName: '临江市委员会', title: '副书记', kind: 'deputy', band: 'city', lv: 7, display: '副书记', type: 'promote', org: { band: 'city', top: '临江市委员会' } },
  { lv: 6, kind: 'chief', band: 'city', sys: 'gov', title: '局长', deptName: '临江市财政局', org: { band: 'city', top: '临江市财政局' }, display: '局长', prov: '江南省', city: '临江市' },
  7);
console.log('  对照(空降副书记) seq=' + r8b.seq.join(','));
chk(r8b.seq.join(',') === 'A1', '对照：空降副书记同样只发上级一份 A₁，实得 ' + r8b.seq.join(','));
chk(/江南省委常委会会议研究决定：韦兴同志任临江市委委员、常委、副书记/.test(body(r8b, 'A1')), '对照：空降副书记应一份文补齐委员、常委身份，实得 ' + body(r8b, 'A1'));
chk(!/全体会议通过/.test(allBodies(r8b)), '对照：空降副书记无本级后续文书，实得 ' + allBodies(r8b));
r8b.p.files.forEach(function (f) { chk(!!f.org && !!f.docTitle && !!f.body, '对照文件字段缺失'); });

/* ---------- 例9 已有常委身份兼任部门正职（市委副书记 → 兼政法委书记） ---------- */
console.log('=== 例9 常委兼任部门正职：常委身份已在，本级党委研究决定兼任，只发 A₁p 一份 ===');
var r9 = run(
  { band: 'city', city: '临江市', prov: '江南省', deptName: '临江市委员会政法委员会', title: '书记', kind: 'chief', org: { band: 'city', top: '临江市委员会政法委员会' } },
  { sys: 'party', deptName: '临江市委员会政法委员会', title: '书记', kind: 'chief', band: 'city', lv: 7, display: '书记', type: 'promote', org: { band: 'city', top: '临江市委员会政法委员会' } },
  { lv: 7, kind: 'deputy', band: 'city', sys: 'party', title: '副书记', deptName: '临江市委员会', org: { band: 'city', top: '临江市委员会' }, display: '副书记', prov: '江南省', city: '临江市' },
  7);
console.log('  seq=' + r9.seq.join(',') + ' | ' + r9.note);
chk(r9.seq.join(',') === 'A1p', '例9 已有常委身份兼任政法委书记应只发本级 A₁p，实得 ' + r9.seq.join(','));
chk(/临江市委常委会会议研究决定：韦兴同志任临江市委政法委员会书记/.test(body(r9, 'A1p')), '例9 A₁p 应为本级常委会决定任政法委书记，实得 ' + body(r9, 'A1p'));
chk(!/江南省委|民大|人民政府/.test(allBodies(r9)), '例9 本级党内任免，不涉上级批常/人大/政府，实得 ' + allBodies(r9));

/* ---------- 通用字段与红线 ---------- */
[r1, r2, r3, r4, r5, r6, r7, r8, r9].forEach(function (r, i) {
  r.p.files.forEach(function (f) {
    chk(!!f.org && !!f.docTitle && !!f.docNo && !!f.body, '例' + (i + 1) + ' 文件字段缺失');
    chk(/〔\d+〕/.test(f.docNo), '例' + (i + 1) + ' 文号缺〔年〕: ' + f.docNo);
    chk(!/undefined|NaN|\{|\}/.test(f.body), '例' + (i + 1) + ' 正文残留占位符: ' + f.body);
    if (f.red) { console.log('  !! 例' + (i + 1) + ' 红线: ' + f.red); bad++; }
  });
});

console.log(bad ? ('\u274c ' + bad + ' 处不符') : '\u2705 同级重用与轮岗各场景任命文书全部符合');
process.exit(bad ? 1 : 0);
