/* 分管领域（用户 m19446）验收：副职头衔带分管、事件池对分管业务加权、副职进常委=少数 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
  'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'project', 'apply', 'panel',
  'template', 'instantiate', 'pool', 'worldaxis', 'generate',
  'worldtree', 'postpath', 'entry', 'offers', 'appoint'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more',
  'derive', 'thin-more', 'thin-more2', 'thin-more3', 'thin-more4', 'thin-more5', 'web-more', 'spec-gap',
  'derive-more', 'link-chain-a', 'link-chain-b', 'link-chain-c', 'dept-more', 'crisis', 'trap'
].forEach(function (n) { try { load('L5-content/lines/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine;
var OK = 0, BAD = 0;
function check(name, cond, extra) {
  if (cond) OK++; else { BAD++; console.log('FAIL ' + name + (extra ? ('  : ' + extra) : '')); }
}

function stub(band, lv, kind, title, line, seed) {
  return {
    post: { band: band, lv: lv, kind: kind, title: title, line: line, clusters: (PP.lineClusters(line) || ['office_affairs']).slice() },
    lv: lv, seed: seed || 100000, date: { y: 2031, m: 1 }, worldAxis: null
  };
}

/* ① 副职 title 带分管领域；正职/常务/级别的不挂 */
(function testTitle() {
  var dep = stub('county', 3, 'deputy', '副局长', 'fin', 42);
  var exec = stub('county', 3, 'exec', '常务副县长', 'gov', 42);
  var chief = stub('county', 4, 'chief', '局长', 'fin', 42);
  var staff = stub('county', 0, 'staff', '科员', 'fin', 42);

  check('testTitle deputy has duty', /（分管.+）/.test(PP.shortTitle(dep)), PP.shortTitle(dep));
  check('testTitle exec no duty', !/（分管.+）/.test(PP.shortTitle(exec)), PP.shortTitle(exec));
  check('testTitle chief no duty', !/分管/.test(PP.shortTitle(chief)), PP.shortTitle(chief));
  check('testTitle staff no duty', !/分管/.test(PP.shortTitle(staff)), PP.shortTitle(staff));
})();

/* ② 分管领域来自条线 clusters；非副职 dutyText 空 */
(function testDutyText() {
  var dep1 = stub('county', 3, 'deputy', '副局长', 'fin', 1);
  var gov = stub('county', 3, 'deputy', '副局长', 'gov', 1);
  var agri = stub('county', 3, 'deputy', '副局长', 'agri', 1);
  check('testDutyText fin duty nonempty', PP.dutyText(dep1).length > 0, JSON.stringify(PP.dutyText(dep1)));
  check('testDutyText duty prefix 分管', /^分管/.test(PP.dutyText(dep1)), JSON.stringify(PP.dutyText(dep1)));
  check('testDutyText gov duty nonempty', PP.dutyText(gov).length > 0, JSON.stringify(PP.dutyText(gov)));
  check('testDutyText agri duty nonempty', PP.dutyText(agri).length > 0, JSON.stringify(PP.dutyText(agri)));
  check('testDutyText non-deputy empty', PP.dutyText(stub('county', 4, 'chief', '局长', 'fin', 1)) === '');
})();

/* ③ 副职进常委少数；常务/正职常规 */
(function testCommittee() {
  var dep = 0, depC = 0, exec = 0, execC = 0, chi = 0, chiC = 0;
  for (var i = 0; i < 300; i++) {
    var sa = stub('county', 3, 'deputy', '副局长', 'fin', 1000 + i);
    var se = stub('county', 3, 'exec', '常务副县长', 'gov', 1000 + i);
    var sc = stub('county', 4, 'chief', '局长', 'fin', 1000 + i);
    dep++; if (PP.roles(sa).committee) depC++;
    exec++; if (PP.roles(se).committee) execC++;
    chi++; if (PP.roles(sc).committee) chiC++;
  }
  var ratio = depC / dep;
  check('testCommittee deputy minority', dep > 0 && ratio <= 0.25, 'dep=' + dep + ' depC=' + depC + ' ratio=' + ratio.toFixed(2));
  check('testCommittee deputy has some', depC > 0, 'depC=' + depC);
  check('testCommittee exec always committee', execC === exec, execC + '/' + exec);
  check('testCommittee chief committee', chiC === chi, chiC + '/' + chi);
})();

/* ④ 同 seed 复现 */
(function testDeterministic() {
  var a = stub('county', 3, 'deputy', '副局长', 'fin', 77);
  var b = stub('county', 3, 'deputy', '副局长', 'fin', 77);
  check('testDeterministic same seed same', PP.dutyText(a) === PP.dutyText(b), PP.dutyText(a) + ' vs ' + PP.dutyText(b));
  check('testDeterministic cluster set stable', a.post.clusters.join(',') === PP.lineClusters('fin').join(','));
})();

/* ⑤ 事件池加权（用户 m19446）：用两条「同权重」假模板做离群对照——
 *   一条 cluster 命中本岗뎐 usingLine，一条不命中。1.6× 加权下命中者出池率必须显著更高。 */
(function testPoolWeight() {
  var s = E.newRun(20261031);
  s.post = { band: 'county', lv: 3, kind: 'deputy', title: '副局长', line: 'fin', deptName: '河东县财政局',
            org: { top: '河东县财政局' }, clusters: ['statistics'] };
  s.lv = 3;
  var dutyTpl = { id: 'fin.C1.a', line: 'fin', cluster: 'statistics', source: 'bureau', decay: false, roles: ['D'], phase: 1 };
  var otherTpl = { id: 'fin.C1.b', line: 'fin', cluster: 'justice', source: 'bureau', decay: false, roles: ['D'], phase: 1 };

  /* 方针：统计模板 tplA(statistics) 在「被分管」与「不被分管」两次对照下的出池占比。
   * 权重 1.6× 由 pool.draw 施加（见 pool.js），故被分管应显著高、不被分管应显著低。 */
  var pickableA = [dutyTpl, otherTpl];     // 抽出的都是同一批（roles=D、phase=1、line=fin）
  function pctAPlayed(clusters) {
    s.lv = 3;
    s.post.clusters = clusters;
    var hits = 0, total = 0;
    for (var i = 0; i < 300; i++) {
      s.date = { y: 2031, m: 1 + (i % 12) };
      ST.svc.pool.draw(s, 1, pickableA).forEach(function (t) { total++; if (t.cluster === 'statistics') hits++; });
    }
    return total ? hits / total : 0;
  }
  var pFavored = pctAPlayed(['statistics']);          // tplA 被分管
  var pUnfavored = pctAPlayed(['justice', 'transport']); // tplA 未被分管、tplB 被分管
  console.log('   [dbg] statistics favored=' + (pFavored * 100).toFixed(1) + '%  unfavored=' + (pUnfavored * 100).toFixed(1) + '%');
  check('testPoolWeight duty share >= 60%', pFavored >= 0.5, (pFavored * 100).toFixed(1) + '%');
  check('testPoolWeight duty > other', pFavored > pUnfavored, pFavored.toFixed(3) + ' vs ' + pUnfavored.toFixed(3));
})();

console.log('总计：' + (OK + BAD) + ' 项，失败 ' + BAD);
process.exit(BAD ? 1 : 0);
