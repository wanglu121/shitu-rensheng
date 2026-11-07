/* 三屏（开局/个人主页/调动候选）地方风味与分管领域验收（用户 m19701/m19811） */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending',
  'asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng','template','instantiate','pool','worldaxis','generate','project','apply','panel','perf','punish','salary','worldtree','postpath','entry','offers','appoint','family','asset','expense'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','derive','thin-more','thin-more2','thin-more3','thin-more4','thin-more5','web-more','spec-gap','derive-more','link-chain-a','link-chain-b','link-chain-c','dept-more','crisis','trap'].forEach(function (n) { try { load('L5-content/lines/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine;
var OK = 0, BAD = 0;
function check(name, cond, extra) { if (cond) OK++; else { BAD++; console.log('FAIL ' + name + (extra ? ('  : ' + extra) : '')); } }

var s = E.newRun(20261031);

/* ---- 副职三屏要素验收 ---- */
(function testDeputySurfaces() {
  /* 造一个副职岗位（点儿局/乡镇副职） */
  var p = PP.candidate(s, ST.svc.rng.stream(s, 'p'), { band: 'county', lv: 3, kind: 'deputy', title: '副局长' });
  var probe = { post: p, lv: p.lv, seed: s.seed, worldAxis: s.worldAxis, entry: { line: p.line } };
  var id = PP.identities ? PP.identities(probe) : {};
  var sum = PP.candSummary(s, p);
  var home = PP.shortTitle(probe);
  var flat = PP.placeFlavor ? PP.placeFlavor(probe) : '';

  console.log('  副职 identity.full: ' + id.full);
  console.log('  副职 shortTitle:    ' + home);
  console.log('  副职 cand main:     ' + sum.main);
  console.log('  副职 cand flavor:   ' + sum.flavor);
  console.log('  副职 地方 brief:    ' + PP.placeBrief(probe).substring(0, 60));
  console.log('  ' + sum.duty);

  var hasDutyShort = /分管/.test(home);
  var hasDutyCand = /分管/.test(sum.main);
  var hasFlavor = /（/.test(sum.flavor || '');

  check('testDeputy shortTitle duty', hasDutyShort, home);
  check('testDeputy cand main has duty', hasDutyCand, sum.main);
  check('testDeputy cand flavor text', !!sum.flavor, sum.flavor || '(空)');
  check('testDeputy placeBrief has economic/flavor', /（.*（经济|风味）.*）/.test(PP.placeBrief(probe)) || /风味|经济/.test(PP.placeBrief(probe)), PP.placeBrief(probe));

  /* 参选的新岗位（县文旅局副局长）候选页：需要一个 deputy/exec title，职位带分管 */
  var c2 = PP.candidate(s, ST.svc.rng.stream(s, 'p'), { band: 'county', lv: 4, kind: 'deputy', title: '副局长', line: 'culture', clusters: PP.lineClusters('culture') });
  var sum2 = PP.candSummary(s, c2);
  check('testDeputy cand main has duty (culture)', /分管/.test(sum2.main), sum2.main);
  check('testDeputy cand main contains place', sum2.main.length > 3 && !!sum2.place, sum2.place);
})();

/* ---- 非副职不出现分管 ---- */
(function testNonDeputy() {
  var c = PP.candidate(s, ST.svc.rng.stream(s, 'p'), { band: 'county', lv: 4, kind: 'inner', title: '科长', line: 'culture' });
  var sum = PP.candSummary(s, c);
  check('testNonDeputy inner no duty', !/分管/.test(sum.main), sum.main);
})();

/* ---- 地场味（经济+风味）：招聘页 ---- */
(function testFlavorAtEntry() {
  for (var i = 0; i < 3; i++) {
    var a = PP.placeFlavor({ post: { band: 'city', deptName: '城关镇' }, seed: 1000 + i, worldAxis: { flavor: 'hills' }, pay: { region: 'T1' } });
    check('testFlavorAtEntry #' + i + ' 含辖区+风味+经济档',
      /地处/.test(a) && /(发达|中等|欠发达)/.test(a) && a.indexOf('：') > 0 && a.indexOf('丘陵') >= 0, a);
  }
})();

console.log('三屏验收 —— ' + (OK + BAD) + ' 项，失败 ' + BAD);
process.exit(BAD ? 1 : 0);
