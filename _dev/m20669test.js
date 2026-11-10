/* m20669 收口复核：分管领域链条 / 层级差 / 头衔牌子 / 风土辖区 / 部门全称 / 事件池相关性
 * 用户 m20669：「从『地方上包括部门里副职也是由分管领域』开始到最后，哪些问题没解决，你就都解决完」 */
'use strict';
var fs = require('fs');
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
/* 与 index.html 完全一致的加载顺序（summary 容易漏 promote/linkage/matters） */
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/template.js');   /* lines/index.js 的 eventSources 依赖（惰性化后非必需，仍前置更稳） */
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f); } catch (e) { console.log('  (跳过线文件 ' + f + ': ' + e.message + ')'); } });
['template', 'instantiate', 'pool', 'linkage', 'generate', 'project', 'apply', 'panel', 'perf', 'punish', 'salary', 'rest', 'family', 'asset', 'expense',
  'worldtree', 'worldaxis', 'people', 'postpath', 'entry', 'offers', 'appoint', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine, C = ST.content;
var OK = 0, BAD = 0;
function check(name, cond, extra) { if (cond) OK++; else { BAD++; console.log('FAIL ' + name + (extra ? ('  : ' + extra) : '')); } }

var s = E.newRun(20261031);

/* ---------- A. 事件池与分管业务相关性（用户 m19669） ---------- */
(function testPoolCorrelation() {
  var g = ST.svc.gen;
  var tplById = {};
  C.templates.forEach(function (t) { tplById[t.id] = t; });
  check('A0 post.clusters 已填充', !!(s.post.clusters && s.post.clusters.length), JSON.stringify(s.post.clusters));

  var hit = 0, total = 0, months = 0;
  for (var i = 0; i < 14; i++) {
    E.nextMonth(s);
    months++;
    var ins = g.instances(s);
    for (var k = 0; k < ins.length; k++) {
      var t = tplById[ins[k].tplId];
      if (!t) continue;
      /* 突发围猎/衍生/关联不计入相关性口径 */
      if (t.source === 'incident' || ins[k].tplId.indexOf('drv.') === 0) continue;
      total++;
      var cl = s.post.clusters || [];
      if (cl.indexOf(t.cluster) >= 0) hit++;
    }
    if (months >= 12) break;
  }
  var pct = total ? hit / total : 0;
  console.log('  A 分管相关命中：' + hit + '/' + total + ' = ' + (pct * 100).toFixed(1) + '%  (clusters=' + JSON.stringify(s.post.clusters) + ')');
  check('A1 分管业务事件占比 > 35%', pct > 0.35, (pct * 100).toFixed(1) + '%');
})();

/* ---------- B. 副职进常议会只有少数（用户 m19646/m20205） ---------- */
(function testDeputyRare() {
  var rng = ST.svc.rng.stream(s, 'p');
  var dep = 0, depIn = 0, chief = 0, chiefIn = 0, exec = 0, execIn = 0, execExcluded = 0;
  for (var i = 0; i < 240; i++) {
    var band = ['county', 'city', 'province', 'town'][i % 4];
    var lv = band === 'province' ? 6 : band === 'city' ? 6 : 4;
    /* 一次 candidate 同时拿到「是否进常委会」与「系统口」，避免 RNG 流被
     * 二次抽样推进后两者对不上（2026-11-10 修测试自身的取样误差）。 */
    var mk = function (kind, title) {
      var p = PP.candidate(s, rng, { band: band, lv: lv, kind: kind, title: title });
      p.kind = kind; p.title = title;
      var probe = { post: p, lv: lv, seed: s.seed + ':' + i + kind, worldAxis: s.worldAxis, entry: { line: p.line } };
      var sysNow = ST.cfg.posts.sysOf({ title: p.title, deptName: p.deptName, sys: p.sys });
      return { in: !!PP.roles(probe).committee, sys: sysNow, dept: p.deptName };
    };
    if (mk('deputy', band === 'town' ? '副镇长' : '副市长').in) { depIn++; }
    dep++;
    if (mk('chief', band === 'town' ? '镇长' : '市长').in) { chiefIn++; }
    chief++;
    /* 3.3.7 P0136：公安／法检正副职一律不进委员会常委会（只进组委会）。
     * 候选部门可能被随机抽成「公安厅」，此时虽是常务副也不该进常委会；
     * 旧断言要求 100% 全进，把这条定案当成了缺陷。按系统计数。 */
    if (i % 2 === 0) {
      var ex = mk('exec', band === 'town' ? '常务副镇长' : '常务副市长');
      if (/^(police|court|procuratorate)$/.test(ex.sys)) { execExcluded++; }
      else { if (ex.in) { execIn++; } exec++; }
    }
  }
  var dp = dep ? depIn / dep : 0;
  console.log('  B 副职进常议会：' + depIn + '/' + dep + '；正职：' + chiefIn + '/' + chief +
    '；常务：' + execIn + '/' + exec + '（公安法检除外 ' + execExcluded + '）');
  check('B1 副职进常议会 ≤ 30%', (depIn / Math.max(1, dep)) <= 0.30, (100 * depIn / Math.max(1, dep)).toFixed(1) + '%');
  check('B2 正职基本都进（≥55%）', (chiefIn / Math.max(1, chief)) >= 0.55, (100 * chiefIn / Math.max(1, chief)).toFixed(1) + '%');
  check('B3 政府口常务必进（100%，公安法检按 3.3.7 除外）', execIn === exec,
    execIn + '/' + exec + '，除外 ' + execExcluded);
})();

/* ---------- C. 头衔牌子：中央=政议局，地方=常议会；且无现实违禁词 ---------- */
(function testCommitteeNaming() {
  var rng = ST.svc.rng.stream(s, 'p2');
  var natPost = PP.candidate(s, rng, { band: 'national', lv: 10, kind: 'chief', title: '副总理' });
  natPost.kind = 'chief'; natPost.title = '副总理';
  var nat = { post: natPost, lv: 10, seed: s.seed + ':nat', worldAxis: s.worldAxis, entry: { line: natPost.line } };
  var natR = PP.roles(nat);
  console.log('  C 中央 lv10 ①段：' + natR.committee);
  check('C1 中央用政议局', /政议局/.test(natR.committee || ''), natR.committee || '(空)');
  check('C2 中央不出现常议会', !/常议会/.test(natR.committee || ''), natR.committee || '(空)');

  var nat9 = PP.candidate(s, rng, { band: 'national', lv: 9, kind: 'chief', title: '部长' });
  nat9.kind = 'chief'; nat9.title = '部长';
  var nat9R = PP.roles({ post: nat9, lv: 9, seed: s.seed + ':nat9', worldAxis: s.worldAxis, entry: { line: nat9.line } });
  console.log('  C 中央 lv9 部长 ①段：' + (nat9R.committee || '(无)'));
  check('C3 正部级不进政议局', !nat9R.committee, nat9R.committee || '');

  /* 副国级以上：副总理必进政议局，且不写司局粒度的分管 */
  var vp = PP.candidate(s, rng, { band: 'national', lv: 10, kind: 'deputy', title: '副总理' });
  vp.kind = 'deputy'; vp.title = '副总理'; vp.band = 'national';
  var vpProbe = { post: vp, lv: 10, seed: s.seed + ':vp', worldAxis: s.worldAxis, entry: { line: vp.line } };
  var vpR = PP.roles(vpProbe);
  console.log('  C 副总理：' + [vpR.committee, vpR.board, vpR.admin].filter(Boolean).join('，'));
  check('C7 副总理进政议局', /政议局委员|政议局常委/.test(vpR.committee || ''), vpR.committee || '(空)');
  check('C8 副总理写「协助总理分管」', /^副总理（协助总理分管.+）$/.test(vpR.admin || ''), vpR.admin || '(空)');
  var minDuty = PP.dutyText({ post: { band: 'national', kind: 'deputy', title: '副部长', line: 'fin', clusters: PP.lineClusters('fin') }, lv: 8, seed: s.seed, entry: { line: 'fin' } });
  check('C9 副部长照常写分管', /^分管/.test(minDuty), minDuty || '(空)');

  var cn = PP.candidate(s, rng, { band: 'county', lv: 5, kind: 'chief', title: '县长' });
  cn.kind = 'chief'; cn.title = '县长';
  var cnR = PP.roles({ post: cn, lv: 5, seed: s.seed + ':cn', worldAxis: s.worldAxis, entry: { line: cn.line } });
  console.log('  C 县处 ①段：' + cnR.committee);
  /* 规格 3.3.2：政府主官由同级常议会**副议长**兼任；副县长等副职才是常议员 */
  check('C4 县长用县委副书记', /(省委|市委|县委|镇党委)副书记$/.test(cnR.committee || ''), cnR.committee || '(空)');
  var cnD = PP.candidate(s, rng, { band: 'county', lv: 4, kind: 'deputy', title: '副县长' });
  cnD.kind = 'deputy'; cnD.title = '副县长';
  var cnDR = PP.roles({ post: cnD, lv: 4, seed: s.seed + ':cnd', worldAxis: s.worldAxis, entry: { line: cnD.line } });
  /* 政府副职不必进常议会（少数才进），但绝不能被当成「副议长」（那是主官兼任） */
  check('C4b 副县长不是副书记', !/副书记/.test(cnDR.committee || ''), cnDR.committee || '(空)');
  check('C5 地方以辖区名起头', (cnR.committee || '').indexOf(cn.county) === 0, cnR.committee);

  /* 全量扫违禁词（用户 m23458 以后：常委是合法称谓，只禁现实机构名） */
  var bad = [];
  var bands = ['town', 'county', 'city', 'province', 'national'];
  for (var b = 0; b < bands.length; b++) {
    for (var lv = 0; lv <= 11; lv++) {
      var t = PP.titleAt(bands[b], lv);
      if (!t) continue;
      var k = PP.kindAt(bands[b], lv, t);
      var p = PP.candidate(s, rng, { band: bands[b], lv: lv, kind: k, title: t });
      p.kind = k; p.title = t;
      var probe = { post: p, lv: lv, seed: s.seed + ':w' + b + lv, worldAxis: s.worldAxis, entry: { line: p.line } };
      var id = PP.identities(probe);
      var full = [id.committee, id.board, id.admin].join('|');
      /* 合法：××省委/市委/县委/镇党委、常委、副书记、政议局、政议员、民大常委会。
       * 只禁直接照搬的现实机构名（政治局/人大常委会）与旧称。 */
      if (/政治局|人大常委会|人大[^常]|常议员|常议会|组委会主任|组委会委员/.test(full)) bad.push(bands[b] + '/lv' + lv + ': ' + full);
    }
  }
  check('C6 头衔无违禁词/无叠字', bad.length === 0, bad.slice(0, 3).join(' ; '));
})();

/* ---------- D. 风土：中央为空，地方以辖区名起头 ---------- */
(function testFlavorPlace() {
  var rng = ST.svc.rng.stream(s, 'p3');
  var bands = { county: 4, city: 5, province: 6, national: 9 };
  Object.keys(bands).forEach(function (band) {
    var t = PP.titleAt(band, bands[band]);
    var p = PP.candidate(s, rng, { band: band, lv: bands[band], kind: PP.kindAt(band, bands[band], t), title: t });
    var probe = { post: p, lv: bands[band], seed: s.seed + ':f' + band, worldAxis: s.worldAxis, entry: { line: p.line } };
    var fl = PP.placeFlavor(probe);
    if (band === 'national') {
      check('D1 中央无风土', fl === '', fl || '(空)');
    } else {
      var place = band === 'province' ? p.prov : band === 'city' ? p.city : p.county;
      check('D2 ' + band + ' 风土以辖区起头', fl.indexOf(place) === 0, place + ' vs ' + fl);
      check('D3 ' + band + ' 风土含经济档', /经济/.test(fl), fl);
    }
  });
})();

/* ---------- E. 部门全称：只剥一次层级字，拼辖区名，幂等 ---------- */
(function testDeptFull() {
  var PLACE = { county: '山阴县', city: '随云市', province: '河东省', town: '南岭乡' };
  var TOKEN = { province: '省', city: '市', county: '县', town: '镇' };
  var cases = [
    ['county', '县市场监督管理局'], ['city', '市市场监督管理局'],
    ['province', '省发展和改革委员会'], ['town', '镇人民政府']
  ];
  cases.forEach(function (c, i) {
    var band = c[0], name = c[1], place = PLACE[band];
    var s2 = { seed: 1, post: { band: band, county: '山阴县', city: '随云市', prov: '河东省', town: '南岭乡' } };
    var once = PP.deptFull(s2, name, band);
    var twice = PP.deptFull(s2, once, band);
    var base = (TOKEN[band] && name.charAt(0) === TOKEN[band]) ? name.slice(1) : name;
    var expect = place + base;
    check('E' + (i + 1) + ' 部门全称 ' + band, once === expect, once + ' ≠ ' + expect);
    check('E' + (i + 1) + 'b 幂等 ' + band, once === twice, once + ' / ' + twice);
  });
})();

/* ---------- F. 分管领域只在副职出现（含部门副职），其余一律不写 ---------- */
(function testDutyScope() {
  var rng = ST.svc.rng.stream(s, 'p4');
  var cases = [
    ['deputy', '副局长', true, 'county', 3],
    ['deputy', '副厅长', true, 'province', 6],
    ['chief', '局长', false, 'county', 4],
    ['exec', '常务副县长', false, 'county', 5],
    ['inner', '科长', false, 'city', 3],
    ['staff', '科员', false, 'county', 0],
    ['clerk', '主任科员', false, 'county', 1]
  ];
  cases.forEach(function (c, i) {
    var p = PP.candidate(s, rng, { band: c[3], lv: c[4], kind: c[0], title: c[1] });
    p.kind = c[0]; p.title = c[1];
    var probe = { post: p, lv: c[4], seed: s.seed + ':d' + i, worldAxis: s.worldAxis, entry: { line: p.line } };
    var admin = PP.roles(probe).admin || '';
    var has = /分管/.test(admin);
    check('F' + (i + 1) + ' ' + c[1] + ' 分管=' + c[2], has === c[2], admin);
  });
})();

/* ---------- G. 条线→簇→分管领域 三层映射闭合（防再出现 'social' 这类野簇） ---------- */
(function testClusterIntegrity() {
  var lines = ['gov', 'dev', 'fin', 'pub', 'edu', 'dept', 'mca', 'hrss', 'health', 'natres', 'housing', 'mee', 'mem', 'samr',
    'tax', 'tobacco', 'fsr', 'power', 'transport', 'commerce', 'agri', 'miit', 'org', 'prop', 'polaff', 'united', 'cyber',
    'office', 'policy', 'justice', 'culture', 'audit', 'npc', 'court', 'proc', 'superv', 'healthc', 'land', 'agri2'];
  var miss = [];
  lines.forEach(function (l) {
    var cl = PP.lineClusters(l);
    if (!cl) { miss.push(l + ':无簇'); return; }
    cl.forEach(function (c) {
      if (!/^(agri_water|supply|office_affairs|statistics|commerce_soe|justice|culture|urban|livelihood|tech|transport|archive)$/.test(c)) {
        miss.push(l + '→' + c);
      }
    });
  });
  check('G1 条线簇全部落在 12 域内', miss.length === 0, miss.slice(0, 4).join(','));
  /* 分管领域必须能算出非空 */
  var p = { band: 'county', lv: 3, kind: 'deputy', title: '副局长', line: 'mca', clusters: PP.lineClusters('mca') };
  var txt = PP.dutyText({ post: p, seed: 7, entry: { line: 'mca' } });
  check('G2 民政副局长有分管', /^分管.+/.test(txt), txt || '(空)');
})();

console.log('\n' + (BAD === 0 ? '全通过' : '失败') + '（' + (OK + BAD) + ' 项）: OK=' + OK + ' FAIL=' + BAD);
process.exit(BAD === 0 ? 0 : 1);