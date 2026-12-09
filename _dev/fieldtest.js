'use strict';
/* 调动岗位来源口亲和探针（2026-11-16 用户：跨系统流动要贴合现实）：
 *  1) 名字对：政府序列「委员会」建制岗位称谓必须是主任/副主任，不得再出现
 *     把委员会正副职错写成局长/副局长；系统口岗位称谓按建制。
 *  2) 职级对：晋升池恒 lv+1，重用/轮岗池恒平级。
 *  3) 跨系统约束：政法来源（公安/法检/纪监/司法）的政府口候选只出政法系统
 *     部门（公安/司法行政）或地方主官岗，不冒发改/财政/民政；政府来源不受限。
 *  4) 政法系统内下放：公安副科级轮岗池出现「派出所所长」。
 *  5) 进常委低频：未进班子的局长来源，党委 standing 正职（部长）候选被压到 15%。
 * 跑：node _dev/_probe_field.js
 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js',
 'L2-services/entry.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, P = ST.cfg.posts;
var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  FAIL ' + name + (extra ? '  <- ' + extra : '')); }
}
function mkState(seed, lv, title, dept, sys) {
  var s = ST.model.create(2030, {});
  s.seed = seed; s.name = '韩正'; s.lv = lv;
  s.post = { band: 'county', prov: '北原省', city: '潮阳市', county: '随云县',
    deptName: dept, title: title, kind: 'deputy', lv: lv, sys: sys || 'gov',
    org: { band: 'county', top: dept, mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
  s.postYears = 2; s.postHis = [];
  return s;
}
/* 政府序列「委员会」建制的岗位，称谓不得是局长/副局长/厅长/部长 */
function badCommitteeTitle(c) {
  var top = (c.org && c.org.top) || '';
  if (!/委员会$/.test(top)) return false;
  if (c.sys === 'party' || c.sys === 'disc') return false;   // 党委/纪委的委员会不算
  if (/纪律检查委员会|政法委员会/.test(top)) return false;
  return /局长|厅长|部长/.test(c.title || '');
}
/* 非政法口的政府部门（政法来源候选里不该出现） */
function isNonLawGovDept(c) {
  var top = (c.org && c.org.top) || '';
  if (c.sys !== 'gov') return false;
  if (/公安|司法|派出所/.test(top)) return false;
  if (/人民政府$/.test(top)) return false;                  // 地方主官岗挂本级政府
  return /发展改革|财政|民政|教育|住房和|交通运输|农业农村|生态环境|市场监督|自然资源|卫生健/.test(top);
}

var cases = [
  { name: '公安副局长', lv: 3, title: '副局长', dept: '县公安局', sys: 'police' },
  { name: '法院副院长', lv: 4, title: '副院长', dept: '县人民法院', sys: 'court' },
  { name: '检察院副检察长', lv: 4, title: '副检察长', dept: '县人民检察院', sys: 'procuratorate' },
  { name: '纪委副书记', lv: 4, title: '副书记', dept: '县纪律检查委员会', sys: 'disc' },
  { name: '司法局局长', lv: 4, title: '局长', dept: '县司法局', sys: 'gov' },
  { name: '组织部副部长', lv: 4, title: '副部长', dept: '县委组织部', sys: 'party' },
  { name: '民大常委会副主任', lv: 5, title: '副主任', dept: '县民众代表大会常务委员会', sys: 'peoplecongress' },
  { name: '发改主任(政府来源对照)', lv: 4, title: '主任', dept: '县发展改革委员会', sys: 'gov' }
];

var N = 60;
cases.forEach(function (cs) {
  var lawSrc = OF.isLawSrc({ post: { sys: cs.sys, title: cs.title, deptName: cs.dept } });
  var lvCnt = { promote: {}, reuse: {}, rotate: {} };
  var nonLawLeak = [], badTitle = [], pool = {};
  for (var seed = 1; seed <= N; seed++) {
    ['promote', 'reuse', 'rotate'].forEach(function (tp) {
      var s = mkState(seed * 7 + 1, cs.lv, cs.title, cs.dept, cs.sys);
      var list = OF.build(s, tp);
      list.forEach(function (c) {
        pool[c.org && c.org.top ? c.org.top : (c.deptName || '?')] = 1;
        /* 职级 */
        var want = tp === 'promote' ? cs.lv + 1 : cs.lv;
        if (c.lv !== want) lvCnt[tp][c.lv] = (lvCnt[tp][c.lv] || 0) + 1;
        /* 名字 */
        if (badCommitteeTitle(c)) badTitle.push(tp + ':' + (c.org ? c.org.top : '') + '|' + c.title);
        /* 政法来源的政府口部门亲和 */
        if (lawSrc && isNonLawGovDept(c)) nonLawLeak.push(tp + ':' + (c.org ? c.org.top : '') + '|' + c.title);
      });
    });
  }
  var lvBad = Object.keys(lvCnt).filter(function (t) { return Object.keys(lvCnt[t]).length; })
    .map(function (t) { return t + ':' + JSON.stringify(lvCnt[t]); });
  ok(cs.name + ' 职级严格（晋升+1/重用轮岗平级）', lvBad.length === 0, lvBad.join(' '));
  ok(cs.name + ' 无「委员会×局长/副局长」错名', badTitle.length === 0, badTitle.slice(0, 3).join(' | '));
  if (lawSrc) ok(cs.name + ' 政法来源不冒非政法政府部门', nonLawLeak.length === 0,
    nonLawLeak.slice(0, 3).join(' | '));
  console.log('  [' + cs.name + '] 候选部门分布: ' + Object.keys(pool).sort().join('、'));
});

/* 政法系统内下放：公安副科级轮岗池出现「派出所所长」 */
var sawDown = 0;
for (var seed = 1; seed <= 40; seed++) {
  var s = mkState(seed * 13 + 5, 3, '副局长', '县公安局', 'police');
  OF.build(s, 'rotate').forEach(function (c) {
    if ((c.title || '').indexOf('派出所所长') >= 0) sawDown++;
  });
}
ok('公安副科轮岗池出现下放派出所所长', sawDown > 0, '出现 ' + sawDown + ' 次');

/* 进常委低频：未进班子的发改主任，晋升池里党委 standing 正职（部长）占比应低 */
var standingCnt = 0, partyCnt = 0, batches = 0;
for (var seed2 = 1; seed2 <= 100; seed2++) {
  var s2 = mkState(seed2 * 11 + 3, 4, '主任', '县发展改革委员会', 'gov');
  var list2 = OF.build(s2, 'promote'); batches++;
  list2.forEach(function (c) {
    if (c.sys === 'party') {
      partyCnt++;
      if (/(组织部|宣传部|统一战线工作部|政法部)$/.test((c.org && c.org.top) || '') &&
          /^部长$/.test(c.title || '')) standingCnt++;
    }
  });
}
ok('科长/局长晋升「直接进常委（部长）」低频', standingCnt <= batches * 0.25,
  standingCnt + ' 次 / ' + batches + ' 批（party 候选 ' + partyCnt + '）');

/* 对照：副县长（政府班子成员）平级重用池不受降频影响——副县长转任常委兼
 * 部长是常规使用路径（部长为副处级建制，与副县长同格，走平级重用）。 */
var standingCnt2 = 0;
for (var seed3 = 1; seed3 <= 100; seed3++) {
  var s3 = mkState(seed3 * 11 + 3, 5, '副县长', '随云县人民政府', 'gov');
  OF.build(s3, 'reuse').forEach(function (c) {
    if (c.sys === 'party' && /(组织部|宣传部|统一战线工作部|政法部)$/.test((c.org && c.org.top) || '') &&
        /^部长$/.test(c.title || '')) standingCnt2++;
  });
}
console.log('  [对照] 副县长来源 100 批重用池部长候选 ' + standingCnt2 + ' 次（班子成员不降频）');

/* ---- 主官正职台阶闸门（2026-11-16 用户口径，联网核实）----
 * 普通副县长直升县长可能性几乎为零：须副县长→县委常委→县长，或转市直
 * 部门正职/省厅处长后再回任；公安局副局长也不直接晋升地方主官。 */
function mkBand(seed, band, lv, title, dept, sys, kind) {
  var s = ST.model.create(2030, {});
  s.seed = seed; s.name = '韩正'; s.lv = lv;
  var place = band === 'city' ? '潮阳市' : '随云县';
  /* kind 缺省按称谓推导（与 posts.js 生成口径一致）：副职→deputy，正职称谓→chief */
  var k = kind || (function (t) {
    var b = String(t).replace(/^常务/, '');
    if (/^副/.test(b)) return 'deputy';
    return /^(部长|主任|局长|县长|市长|省长|州长|乡镇长|书记|院长|检察长|总监|主席)$/.test(b) ? 'chief' : 'deputy';
  })(title);
  s.post = { band: band, prov: '北原省', city: '潮阳市', county: '随云县',
    deptName: dept, title: title, kind: k, lv: lv, sys: sys || 'gov',
    org: { band: band, top: dept, mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
  s.postYears = 2; s.postHis = [];
  return s;
}
function chiefLeak(seedBase, band, lv, title, dept, sys, batches) {
  var leak = 0, pool2 = {};
  for (var i = 1; i <= batches; i++) {
    var s = mkBand(seedBase + i * 17, band, lv, title, dept, sys);
    OF.build(s, 'promote').forEach(function (c) {
      pool2[(c.band || '') + '|' + (c.title || '')] = 1;
      /* 只按头衔判泄漏：GOV_CHIEF 只匹配政府主官名号，与候选 sys 标签无关，
       * 防止 sys 错标把泄漏藏起来 */
      if (P.GOV_CHIEF.test(c.title || '')) leak++;
    });
  }
  return { leak: leak, variety: Object.keys(pool2).length };
}
var r1 = chiefLeak(9001, 'county', 5, '副县长', '随云县人民政府', 'gov', 100);
ok('副县长晋升池不出现县长（须先转县委常委）', r1.leak === 0, '县长候选 ' + r1.leak + ' 次； Variety=' + r1.variety);
var r2 = chiefLeak(9101, 'county', 3, '副局长', '县公安局', 'police', 100);
ok('公安局副局长晋升池不出现镇长/县长等地方主官', r2.leak === 0, '主官候选 ' + r2.leak + ' 次； Variety=' + r2.variety);
ok('公安局副局长晋升池保持多维选择（条线上移/跨地区/系统内）', r2.variety >= 8,
  '不同 band|title 组合仅 ' + r2.variety);
/* 对照：县委常委（已入常）晋升池应有县长 */
var chiefOk = 0, chiefSysBad = 0;
for (var i3 = 1; i3 <= 100; i3++) {
  var s4 = mkBand(9201 + i3 * 17, 'county', 5, '部长', '县委组织部', 'party');
  OF.build(s4, 'promote').forEach(function (c) {
    if (P.GOV_CHIEF.test(c.title || '')) {
      chiefOk++;
      if (c.sys !== 'gov') chiefSysBad++;
    }
  });
}
ok('县委常委（已入常）晋升池出现县长（正路）', chiefOk > 0, '县长候选 ' + chiefOk + ' 次');
ok('县长候选 sys=gov（跟随目标机关，不随来源）', chiefSysBad === 0, 'sys 错标 ' + chiefSysBad + ' 次');
/* 国家层豁免：副总理→总理是现实常规路径（政议局常委身份随任命授予），
 * 台阶闸门不适用于 national——否则终局择岗只剩 1 个。 */
var pmOk = 0;
for (var i5 = 1; i5 <= 60; i5++) {
  var s6 = mkBand(9401 + i5 * 13, 'central', 11, '副总理', '发展改革委员会', 'gov');
  OF.build(s6, 'promote').forEach(function (c) {
    if (c.title === '总理') pmOk++;
  });
}
ok('副总理（国家层）晋升池仍出现总理（豁免台阶闸门）', pmOk > 0, '总理候选 ' + pmOk + ' 次');

/* 市公安局副局长平级重用：重用=平级——出本市/邻市公安系统平级副局长；
 * 「常务副局长」格位是 lv5（局长=副市长兼任 lv6，常务=chief-1），lv4 来源
 * 任常务是升格——2026-11-18 格位复核后重用池不再出 exec 席（升常务走晋升池：
 * 副局长 lv4 → 晋升 lv5 常务副局长，见 promote 探针）。 */
var execHits = 0, execBad = 0;
for (var i4 = 1; i4 <= 100; i4++) {
  var s5 = mkBand(9301 + i4 * 19, 'city', 4, '副局长', '市公安局', 'police');
  OF.build(s5, 'reuse').forEach(function (c) {
    if (/公安/.test((c.org && c.org.top) || '')) {
      if (c.kind === 'exec' || c.lv !== 4) execBad++;
      else execHits++;
    }
  });
}
ok('市公安局副局长重用池出平级公安副局长（本级/跨市）', execHits > 0, execHits + ' 次');
ok('市公安局副局长重用池不出升格常务副局长（格位复核）', execBad === 0, execBad + ' 次');

console.log(bad === 0 ? '\n探针全部通过 (' + total + ' 项)' : '\n探针失败 ' + bad + '/' + total + ' 项');
process.exit(bad === 0 ? 0 : 1);
