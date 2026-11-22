/* ============================================================================
 * _dev/_audit_promo_levels.js —— 晋升/重用池职位级别全面审计（2026-11-18 用户：
 * 「再好好检查下晋升的职位生成，不要再挂错级别」）
 * ----------------------------------------------------------------------------
 * 来源岗位矩阵 × 晋升/重用池 × N 局，逐候选校验：
 *   A 级别一致：非 gov 口 gradeOf(band,kind,sys).careerLv === c.lv；
 *               gov 口 titleAt(band,lv) 与 title 基名一致（委员会→主任改写）
 *   B 绑定越级：chief 候选带 REQUIRES 前置（公安局长=副县长 lv4 等）时，
 *               来源 lv 不得低于前置 lv
 *   C 常务合法：exec 候选剥「常务」后须是法定副职名（EXEC_BASE），且
 *               execGate(band,sys,基名,dept) 判定可设常务（政府条线/县委办/
 *               人大常委会/委员会本级均不可）
 *   D 称谓建制：法检监 title ∈ 表集合；委员会正职不叫局长/厅长/部长
 * 跑：node _dev/_audit_promo_levels.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/offers.js',
  'L2-services/appoint.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, P = ST.cfg.posts, PP = ST.svc.postpath;

function src(band, sys, kind, title, lv, dept) {
  return { band: band, prov: '江南省', city: '西阳市',
    county: (band === 'county' || band === 'town') ? '阳平县' : '',
    deptName: dept || '', title: title, kind: kind, lv: lv, sys: sys,
    org: { band: band, top: dept || '', mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
}

var SOURCES = [
  ['县教育局局长(gov)',        src('county', 'gov', 'chief', '局长', 3, '县教育局')],
  ['县教育局副局长(gov)',      src('county', 'gov', 'deputy', '副局长', 2, '县教育局')],
  ['副县长(gov)',             src('county', 'gov', 'deputy', '副县长', 4, '县人民政府')],
  ['县长(gov)',               src('county', 'gov', 'chief', '县长', 5, '县人民政府')],
  ['县公安局副局长',           src('county', 'police', 'deputy', '副局长', 2, '县公安局')],
  ['县公安局常务副局长',        src('county', 'police', 'exec', '常务副局长', 3, '县公安局')],
  ['县法院副院长',             src('county', 'court', 'deputy', '副院长', 2, '县人民法院')],
  ['县法院院长',               src('county', 'court', 'chief', '院长', 4, '县人民法院')],
  ['县检察院副检察长',          src('county', 'procuratorate', 'deputy', '副检察长', 2, '县人民检察院')],
  ['县纪委副书记',             src('county', 'disc', 'deputy', '副书记', 3, '县纪律检查委员会')],
  ['县委组织部副部长',          src('county', 'party', 'deputy', '副部长', 3, '县委组织部')],
  ['县委办公室主任',           src('county', 'party', 'chief', '主任', 3, '县委办公室')],
  ['县人大副主任',             src('county', 'peoplecongress', 'deputy', '副主任', 4, '县民众代表大会常务委员会')],
  ['市教育局副局长(gov)',      src('city', 'gov', 'deputy', '副局长', 4, '市教育局')],
  ['市教育局局长(gov)',        src('city', 'gov', 'chief', '局长', 5, '市教育局')],
  ['市公安局副局长',           src('city', 'police', 'deputy', '副局长', 4, '市公安局')],
  ['市公安局常务副局长',        src('city', 'police', 'exec', '常务副局长', 5, '市公安局')],
  ['副市长(gov)',             src('city', 'gov', 'deputy', '副市长', 6, '市人民政府')],
  ['市检察院副检察长',          src('city', 'procuratorate', 'deputy', '副检察长', 4, '市人民检察院')],
  ['市中院常务副院长',          src('city', 'court', 'exec', '常务副院长', 6, '市中级人民法院')],
  ['市委政研室副主任',          src('city', 'party', 'deputy', '副主任', 4, '市委政策研究室')],
  ['市委组织部长',             src('city', 'party', 'chief', '部长', 6, '市委组织部')],
  ['市人大副主任',             src('city', 'peoplecongress', 'deputy', '副主任', 6, '市民众代表大会常务委员会')],
  ['省财政厅副厅长(gov)',      src('province', 'gov', 'deputy', '副厅长', 8, '省财政厅')],
  ['省检察院副检察长',          src('province', 'procuratorate', 'deputy', '副检察长', 6, '省人民检察院')],
  ['省纪委副书记',             src('province', 'disc', 'deputy', '副书记', 7, '省纪律检查委员会')]
];

var LEGAL_TITLES = {
  court: ['院长', '副院长', '常务副院长'],
  procuratorate: ['检察长', '副检察长', '常务副检察长'],
  supervisory: ['监察长', '副监察长', '第一副监察长']
};
function legalSysOf(dept) {
  var d = String(dept || '');
  if (/法院/.test(d)) return 'court';
  if (/检察院/.test(d)) return 'procuratorate';
  if (/监察/.test(d)) return 'supervisory';
  return '';
}

var issues = {}, issueN = 0;
function bad(key) {
  if (!issues[key]) { issues[key] = 0; issueN++; }
  issues[key]++;
}

function check(srcLabel, srcLv, c, pool) {
  var dept = c.deptName || (c.org && c.org.top) || '';
  var sys = c.sys;
  var who = srcLabel + ' ⇒ [' + pool + '] ' + c.title + '@' + dept + '（' + c.band + ' lv' + c.lv + ' ' + c.kind + '）';
  var isInner = (c.depth || 1) >= 2 || c.kind === 'inner' || c.kind === 'staff';
  /* A 级别一致 */
  if (sys === 'gov') {
    var baseT = PP.titleAt(c.band, c.lv);
    var t = String(c.title).replace(/^常务/, '');
    var orgTop = (c.org && c.org.top) || '';
    var ok = (t === baseT);
    if (!ok && /委员会$/.test(orgTop)) ok = /主任$/.test(t);            /* 委员会→主任改写 */
    /* 政府/党委办公厅（室）主任、政府办主任、内设办公室/政治部负责人：
     * 正职叫主任不叫局长/科长（建制特例，用户 2026-11-14） */
    if (!ok && /主任$/.test(t) && (/人民政府$|办公室$|办公厅$/.test(dept) ||
        /办公室|政治部|政工/.test(String((c.org && c.org.mid) || '')))) ok = true;
    /* 政府秘书长：省政府秘书长 lv7 与厅长同档，职务名不走阶梯（2026-11-14 裁定） */
    if (!ok && /秘书长$/.test(t) && /人民政府$|政务院$/.test(dept)) ok = true;
    if (!ok) bad('A级别错配 ' + who + ' 期望基名=' + baseT);
  } else if (!isInner) {
    var g = P.gradeOf({ band: c.band, kind: c.kind, sys: sys, title: c.title,
      deptName: dept, org: c.org });
    if (!g) bad('A无建制 ' + who);
    else if (g.careerLv !== c.lv) bad('A级别错配 ' + who + ' 建制格位=' + g.careerLv);
  }
  /* B 绑定越级：候选岗位自身的晋升格位低于 REQUIRES 前置格位才算越级——
   * 来源 lv3 晋升出 lv4 常委部长（格位达前置）是合理提拔；lv3 出 lv3「局长@公安局」
   * （前置 lv4）才是越级（2026-11-18 用户测试题）。 */
  var req = c.requires || P.concurrentOf({ band: c.band, kind: c.kind, sys: sys,
    title: c.title, deptName: dept, org: c.org });
  if (req && req.lv > c.lv) bad('B绑定越级 ' + who + ' 前置需lv' + req.lv);
  /* C 常务合法 */
  if (c.kind === 'exec') {
    var base = String(c.base || c.title).replace(/^常务/, '');
    if (!P.isExecBase(base)) bad('C exec基名非法(' + base + ') ' + who);
    if (!P.execGate(c.band, sys, base, dept)) bad('C execGate拒绝 ' + who);
  }
  /* D 称谓建制 */
  var ls = legalSysOf(dept);
  if (ls && sys !== 'police') {
    if (LEGAL_TITLES[ls].indexOf(String(c.title).replace(/^常务/, '')) < 0 &&
        LEGAL_TITLES[ls].indexOf(String(c.title)) < 0) {
      bad('D法检监称谓出表 ' + who + ' 允许=' + LEGAL_TITLES[ls].join('/'));
    }
  }
  if (sys === 'gov' && /委员会$/.test((c.org && c.org.top) || '') &&
      /局长|厅长|部长/.test(String(c.title))) {
    bad('D委员会误称局/厅/部长 ' + who);
  }
}

var N = 200;
SOURCES.forEach(function (row) {
  var label = row[0], o = row[1];
  ['promote', 'reuse'].forEach(function (pool) {
    for (var seed = 1; seed <= N; seed++) {
      var s = ST.model.create(2030, {});
      s.seed = seed * 7919 + 13; s.name = '审计'; s.lv = o.lv;
      s.post = JSON.parse(JSON.stringify(o));
      s.postYears = 2;
      var list = OF.build(s, pool) || [];
      list.forEach(function (c) { check(label, o.lv, c, pool); });
    }
  });
});

console.log('== 晋升/重用池级别审计 ==');
console.log('来源矩阵 ' + SOURCES.length + ' 类 × 晋升/重用 × ' + N + ' 局');
if (issueN === 0) {
  console.log('全部通过：无级别错配、无绑定越级、无常务违规、无称谓出表');
} else {
  console.log('发现 ' + issueN + ' 类问题：');
  Object.keys(issues).forEach(function (k) { console.log('  × [' + issues[k] + '次] ' + k); });
  process.exit(1);
}
