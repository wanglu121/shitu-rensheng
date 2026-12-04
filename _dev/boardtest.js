/* m20849 组委会（＝现实党组）席位规则 / m22031 副总理协助分管 / m22027 内设处室去地方概率
 * 依据《中国共产党党组工作条例》（2019）第七条、第九条、第十四条。
 * 用户 m20849：「组委会是类似地方常委会的部门决策机构……内部科室的科长、副科长是不会进的」 */
'use strict';
var fs = require('fs');
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f); } catch (e) { } });
['template', 'instantiate', 'pool', 'linkage', 'generate', 'project', 'apply', 'panel', 'perf', 'punish', 'salary', 'rest', 'family', 'asset', 'expense',
  'worldtree', 'worldaxis', 'people', 'postpath', 'entry', 'offers', 'appoint', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine, C = ST.cfg.posts, OF = ST.svc.offers;
var OK = 0, BAD = 0;
function check(name, cond, extra) { if (cond) OK++; else { BAD++; console.log('FAIL ' + name + (extra ? ('  : ' + extra) : '')); } }
function seat(kind, title, band, sys) { return C.boardSeat({ kind: kind, title: title, band: band || 'county', sys: sys || 'gov' }); }

var s = E.newRun(20261031);

/* ---------- A. 席位规则：内设机构正副职一律无席位 ---------- */
(function testInnerNoSeat() {
  var cases = ['科长', '副科长', '处长', '副处长', '司长', '副司长', '股长', '副股长'];
  cases.forEach(function (t) {
    check('A 内设「' + t + '」无席位', seat('inner', t) === null, String(seat('inner', t)));
  });
  /* 部内设司司长（national）也不进部党组 */
  check('A 中央司长不进部党组', seat('inner', '司长', 'central') === null);
  /* 非领导职务无席位 */
  check('A 科员无席位', seat('staff', '科员') === null);
  check('A 主任科员无席位', seat('staff', '主任科员') === null);
})();

/* ---------- B. 席位规则：本机关领导班子成员 ---------- */
(function testLeaders() {
  var K = [
    ['chief', '局长', '书记'], ['chief', '县长', '书记'], ['chief', '市长', '书记'],
    ['chief', '厅长', '书记'], ['chief', '部长', '书记'], ['chief', '总理', '书记'],
    /* 3.3.8 规则二：「常务副职任副主任」——「常务」二字只出现在任命文书 C 类 */
    ['exec', '常务副县长', '副书记'], ['exec', '常务副部长', '副书记'],
    ['deputy', '副局长', '成员'], ['deputy', '副县长', '成员'], ['deputy', '副厅长', '成员'],
    ['deputy', '副部长', '成员'], ['deputy', '副总理', '成员'], ['deputy', '副镇长', '成员']
  ];
  K.forEach(function (k) {
    check('B 「' + k[1] + '」→ ' + k[2], seat(k[0], k[1]) === k[2], String(seat(k[0], k[1])));
  });
})();

/* ---------- C. 例外进班子（条例第十四条后半句 + 用户 m20849 总师） ---------- */
(function testExtra() {
  ['秘书长', '办公厅主任', '办公室主任', '政治部主任', '总工程师', '总会计师', '总审计师']
    .forEach(function (t) { check('C 例外「' + t + '」→ 委员', seat('inner', t) === '成员', String(seat('inner', t))); });
  check('C 庭长无席位', seat('inner', '庭长') === null);
})();

/* ---------- D. 委员会系统部门不设组委会；法检监设 ---------- */
(function testSys() {
  check('D 委员会部门正职无组委会', seat('chief', '组织部部长', 'province', 'committee') === null);
  check('D 法院院长设组委会书记', seat('chief', '院长', 'city', 'court') === '书记');
  check('D 检察院副检察长设委员', seat('deputy', '副检察长', 'city', 'procuratorate') === '成员');
})();

/* ---------- E. 全量岗位扫描：内设机构出身的岗位永不出现「组委会」 ---------- */
(function testScan() {
  var bad = [];
  ['central', 'province', 'city', 'county', 'town'].forEach(function (b) {
    for (var lv = 0; lv <= 13; lv++) {   /* M0 1c：新 14 级 */
      var t = (C.TITLE[b] || [])[lv];
      if (!t) continue;
      var kd = PP.kindAt(b, lv, t);
      var st = seat(kd, t, b);
      var innerish = (kd === 'inner' || kd === 'innerDeputy' || kd === 'staff' || kd === 'clerk');
      if (innerish && st) bad.push(b + '/' + lv + ' ' + t + ' kind=' + kd + ' seat=' + st);
    }
  });
  check('E 全部内设/非领导岗位无组委会席位', bad.length === 0, bad.join(' | '));
})();

/* ---------- F. 头衔串接实测：科长无②段，局长有②段主任 ---------- */
(function testRolesString() {
  function stub(band, lv, kind, title) {
    var st = E.newRun(20261101);
    st.lv = lv; st.post.band = band; st.post.kind = kind; st.post.title = title;
    st.post.base = title; st.post.sys = 'gov';
    /* 部门名也要清空：入职池已包含法院/检察院/纪委等系统口单位，
     * 只改 title 会留下一个与职务不符的 deptName，系统归属就被带偏。 */
    st.post.deptName = '';
    if (st.post.org) { st.post.org.top = ''; st.post.org.mid = ''; }
    return st;
  }
  var a = stub('city', 3, 'inner', '科长');
  var r1 = PP.roles(a);
  check('F 科长 ②段为空', !r1.board, String(r1.board));
  var b = stub('city', 5, 'chief', '局长');
  var r2 = PP.roles(b);
  check('F 局长 ②段＝书记', /组委会书记$/.test(r2.board || ''), String(r2.board));
  var c = stub('city', 4, 'deputy', '副局长');
  var r3 = PP.roles(c);
  check('F 副局长 ②段＝成员', /组委会成员$/.test(r3.board || ''), String(r3.board));
})();

/* ---------- G. 副总理「协助总理分管」 ---------- */
(function testAssist() {
  var st = E.newRun(20261102);
  st.lv = 11; st.post.band = 'central'; st.post.kind = 'deputy'; st.post.title = '副总理'; st.post.sys = 'gov';  /* M0 1c：旧 lv10→新 lv11 */
  var d = PP.dutyText(st);
  check('G 副总理写「协助总理分管」', /^协助总理分管/.test(d), d);
  var again = PP.dutyText(st);
  check('G 同种子可复现', d === again, d + ' vs ' + again);
  var r = PP.roles(st);
  check('G 副总理②段成员', /组委会成员$/.test(r.board || ''), String(r.board));
  /* 副部长仍写「分管」 */
  var st2 = E.newRun(20261102);
  st2.lv = 9; st2.post.band = 'central'; st2.post.kind = 'deputy'; st2.post.title = '副部长';  /* M0 1c：旧 lv8→新 lv9 */
  st2.post.line = 'gov'; st2.post.sys = 'gov';
  var d2 = PP.dutyText(st2);
  check('G 副部长仍写「分管」', /^分管/.test(d2), d2);
})();

/* ---------- H. 内设处室→地方任职概率（用户 m22027） ---------- */
(function testInnerCrossRate() {
  var innerCross = 0, innerRuns = 0, leadCross = 0, leadRuns = 0;
  for (var n = 0; n < 160; n++) {
    /* 内设机构出身：city 层级的科长（depth 2） */
    var sa = E.newRun(30000000 + n);
    sa.lv = 3; sa.post.band = 'city'; sa.post.depth = 2; sa.post.kind = 'inner';
    sa.post.title = '科长'; sa.post.base = '科长'; sa.post.sys = 'gov';
    sa.post.core = 0.35; sa.post.tenure = 99;
    var la = OF.build(sa, 'promote') || [];
    innerRuns++;
    if (la.some(function (c) { return c.band !== 'city'; })) innerCross++;
    /* 机关本级副职出身：city 副局长 */
    var sb = E.newRun(40000000 + n);
    sb.lv = 4; sb.post.band = 'city'; sb.post.depth = 1; sb.post.kind = 'deputy';
    sb.post.title = '副局长'; sb.post.base = '副局长'; sb.post.sys = 'gov';
    sb.post.core = 0.35; sb.post.tenure = 99;
    var lb = OF.build(sb, 'promote') || [];
    leadRuns++;
    if (lb.some(function (c) { return c.band !== 'city'; })) leadCross++;
  }
  var ri = innerCross / innerRuns, rl = leadCross / leadRuns;
  console.log('  内设出身出现跨层级候选：' + innerCross + '/' + innerRuns + ' = ' + (ri * 100).toFixed(1) + '%');
  console.log('  机关副职出现跨层级候选：' + leadCross + '/' + leadRuns + ' = ' + (rl * 100).toFixed(1) + '%');
  check('H 内设出身跨层级候选 ≤20%', ri <= 0.20, (ri * 100).toFixed(1) + '%');
  check('H 内设出身明显低于机关副职', ri < rl, (ri * 100).toFixed(1) + '% vs ' + (rl * 100).toFixed(1) + '%');
})();

/* ---------- I. 政议局常委/委员入口（m23556：四名常委＋若干委员） ---------- */
(function testPolitburo() {
  var C0 = ST.cfg.posts;
  /* 用户 m22775：主席/副主席按**职务**判（3.3.1）。M0 1c 新体系：副国 lv11 / 正国 lv12 / 主席 lv13 */
  check('I 委员会中央主席→政议局常委', C0.politburoSeat({ band: 'central', lv: 13, title: '委员会中央主席' }) === '常委');
  check('I 总理→政议局常委（兼任）', C0.politburoSeat({ band: 'central', lv: 12, title: '总理' }) === '常委');
  check('I 副总理→政议局委员', C0.politburoSeat({ band: 'central', lv: 11, title: '副总理' }) === '委员');

  check('I lv12 总理 → 政议局常委', C0.politburoSeat({ band: 'central', lv: 12, title: '总理', circle: 0.9 }) === '常委');
  check('I lv11 副总理 → 政议局委员', C0.politburoSeat({ band: 'central', lv: 11, title: '副总理', circle: 0.9 }) === '委员');
  check('I 地方无政议局席位', C0.politburoSeat({ band: 'province', lv: 10, circle: 1 }) === null);
  var st = E.newRun(20261103);
  st.lv = 13; st.post.band = 'central'; st.post.kind = 'chief'; st.post.title = '委员会中央主席';
  st.post.base = '总理'; st.post.sys = 'gov'; st.post.circle = 0.75;
  check('I 委员会中央主席头衔串出政议局常委', /政议局常委/.test(PP.roles(st).committee || ''), String(PP.roles(st).committee));
  st.post.title = '民大常委会主任';
  check('I 民大常委会主任→政议局常委', /政议局常委/.test(PP.roles(st).committee || ''), String(PP.roles(st).committee));
  /* 总理不写「协助总理分管」 */
  check('I 总理无分管标注', PP.dutyText(st) === '', PP.dutyText(st));
})();
/* ---------- J. 组委会设立与任免（条例第 6/7/9/12/14/15 条，m22520） ---------- */
(function testBoardRules() {
  var C0 = ST.cfg.posts, AP = ST.svc.appoint;
  /* J1 名额：副省部级以上 ≤9，其余 3–7 */
  check('J1 省级名额 9', C0.boardQuota('province') === 9, String(C0.boardQuota('province')));
  check('J1 中央名额 9', C0.boardQuota('central') === 9, String(C0.boardQuota('central')));
  check('J1 县级名额 7', C0.boardQuota('county') === 7, String(C0.boardQuota('county')));
  check('J1 乡镇名额 7', C0.boardQuota('town') === 7, String(C0.boardQuota('town')));

  /* J2 批准设立的党组织：本级地方党委；乡镇是镇党委 */
  check('J2 县级批准机关', C0.boardApprover('county', '河东县') === '河东县委', C0.boardApprover('county', '河东县'));
  check('J2 市级批准机关', C0.boardApprover('city', '临水市') === '临水市委', C0.boardApprover('city', '临水市'));
  check('J2 中央批准机关', C0.boardApprover('central', '中央') === '委员会中央', C0.boardApprover('central', '中央'));
  check('J2 乡镇批准机关', C0.boardApprover('town', '白沙镇') === '白沙镇委员会', C0.boardApprover('town', '白沙镇'));

  /* J3 应设/不设（第七条、第九条） */
  check('J3 政府工作部门设组委会', C0.boardEligible({ sys: 'gov', title: '教育局', members: 4 }).ok);
  check('J3 街道办事处不设', !C0.boardEligible({ sys: 'gov', org: '望江街道办事处', members: 5 }).ok);
  check('J3 委员会系统不设', !C0.boardEligible({ sys: 'committee', org: '组织部', members: 5 }).ok);
  check('J3 共青团不设', !C0.boardEligible({ sys: 'youth', org: '共青团县委', members: 5 }).ok);
  check('J3 地方国企不设', !C0.boardEligible({ sys: 'soe', org: '县城投公司', members: 5 }).ok);
  check('J3 非直属事业单位不设', !C0.boardEligible({ sys: 'public_inst', org: '县人民医院', members: 5 }).ok);
  check('J3 直属事业单位设', C0.boardEligible({ sys: 'public_inst', org: '县融媒体中心', govDirect: true, members: 5 }).ok);
  check('J3 成员不足 3 人不设', !C0.boardEligible({ sys: 'gov', title: '档案局', members: 2 }).ok);

  /* J4 任免文书：发文机关是委员会、文号「××委〔年〕第n号」、红线 */
  var s2 = E.newRun(20261103);
  var doc = AP.boardDoc(s2, { kind: 'chief', title: '县长', band: 'county', lv: 4, sys: 'gov' });
  check('J4 县长有组委会任免文书', !!doc);
  check('J4 发文机关是党委', /(省委|市委|县委|镇党委|委员会中央)$/.test(doc.org), doc.org);
  check('J4 文号形如 ××委任〔年〕n号（不带「第」）', /委任〔\d{4}〕\d+号$/.test(doc.docNo), doc.docNo);
  check('J4 正文写「研究决定」', /研究决定/.test(doc.body));
  check('J4 红线通过', !doc.red, String(doc.red));
  check('J4 成员名额写进正文', /人以内组成/.test(doc.body));
  var d2 = AP.boardDoc(s2, { kind: 'inner', title: '科长', band: 'city', lv: 3, sys: 'gov' });
  check('J4 科长无组委会任免文书', d2 === null);
  check('J4 党委文书红线：出现「选举」应报错',
    !!AP.checkBoardRedline('经××委员会研究决定：××同志任××组委会书记，报本级人民代表大会选举。', '××组委会'));
  check('J4 党内文书禁「决定任命」',
    !!AP.checkBoardRedline('经××委员会决定任命：××同志任××组委会书记。', '××组委会'));

  /* J5 组成人员名单 3–7 人，含派驻纪检组组长 */
  var st2 = E.newRun(20261103);
  st2.post.band = 'county'; st2.post.kind = 'chief'; st2.post.title = '县长';
  st2.post.sys = 'gov'; st2.post.deptName = '人民政府';
  var ro = PP.boardRoster(st2);
  check('J5 名单人数在 3–7', ro.total >= 3 && ro.total <= 7, String(ro.total));
  check('J5 主任是本人', ro.seats[0].role === '书记' && ro.seats[0].name === st2.name, JSON.stringify(ro.seats[0]));
  check('J5 含派驻纪检监察组组长', ro.seats.some(function (x) { return /纪检监察组组长/.test(x.note || ''); }), JSON.stringify(ro.seats));
  var ro2 = PP.boardRoster(st2);
  check('J5 同种子名单可复现', JSON.stringify(ro2.seats) === JSON.stringify(ro.seats));
})();

/* ---------- K. 入常（①段常委）正确性：部门正职不入常 ----------
 * 用户 2026-11-18：晋升正科池出一堆「县委常委，××局组委会书记、局长」——
 * 既越级（常委副处 lv4、部门正职正科 lv3）也不合现实（常委不兼政府部门正职）。
 * 旧代码 `want = isGovChief || depTap < 40` 让部门正职 40% 随机入常，已删。 */
(function testCommitteeEntry() {
  function rolesOf(title, band, lv, sys, dept, kind) {
    var st = { seed: 7, lv: lv, post: { kind: kind || 'chief', title: title, band: band,
      sys: sys || 'gov', deptName: dept || '', county: '青川县' },
      stats: {}, date: {}, entry: {} };
    return PP.roles(st);
  }
  /* K1 政府组成部门正职（局长/委员会主任）一律不入常。 */
  var govChiefs = [
    ['教育局长', '青川县教育局'],
    ['发展改革委员会主任', '青川县发展改革委员会'],
    ['卫生健康委员会主任', '青川县卫生健康委员会'],
    ['农业农村局长', '青川县农业农村局'],
    ['民政局长', '青川县民政局']
  ];
  govChiefs.forEach(function (c) {
    var r = rolesOf(c[0], 'county', 3, 'gov', c[1]);
    check('K1 ' + c[0] + ' 不入常委', !r.committee, String(r.committee));
  });
  /* K2 政府本级正职（县长）仍入常（任副书记）。 */
  var county = rolesOf('县长', 'county', 4, 'gov', '');
  check('K2 县长入常', !!county.committee && /副书记|常委/.test(county.committee), String(county.committee));
  /* K3 党委工作部门正职（组织部长）由常委兼任，仍入常。 */
  var org = rolesOf('组织部长', 'county', 4, 'party', '青川县委组织部');
  check('K3 组织部长入常', !!org.committee && /常委/.test(org.committee), String(org.committee));
  /* K4 纪委书记、常务副县长仍入常。 */
  var disc = rolesOf('纪委书记', 'county', 4, 'disc', '青川县纪委');
  check('K4 纪委书记入常', !!disc.committee && /常委/.test(disc.committee), String(disc.committee));
  var exec = rolesOf('常务副县长', 'county', 4, 'gov', '', 'exec');
  check('K4 常务副县长入常', !!exec.committee && /常委/.test(exec.committee), String(exec.committee));
  /* K5 全 seed 扫描：正科晋升池里政府部门正职 0 个带常委。 */
  var bad = 0, n = 0;
  for (var seed = 1; seed <= 40; seed++) {
    var s2 = E.newRun(seed * 104729);
    s2.lv = 2;
    s2.post = { kind: 'deputy', title: '副局长', deptName: '青川县教育局', band: 'county',
      sys: 'gov', core: 0.6, circle: 0.5, county: '青川县', prov: '河东省' };
    s2.stats.months = 60; s2.lastMoveMonth = 48; s2.lastPromoMonth = 36;
    OF.build(s2, 'promote').forEach(function (c) {
      if (c.lv !== 3 || c.sys !== 'gov') return;
      n++;
      var txt = PP.candText(s2, c);
      if (/常委/.test(txt)) bad++;
    });
  }
  check('K5 正科晋升池政府部门正职带常委 = 0', bad === 0, bad + '/' + n);
})();
console.log('\n' + (BAD === 0 ? '✅ 全通过' : '❌ 失败') + '（' + (OK + BAD) + ' 项，失败 ' + BAD + '）');
process.exit(BAD === 0 ? 0 : 1);
