/* people.js 冒烟：按 index.html 顺序加载全部脚本，跑多局 newRun 并触发 PE.init/tick。
 * 修复前的 fatal：`N.personName is not a function`（people.js:84，N 指 ST.content.names，
 * 但 personName 挂在 ST.content）。回归基线：FAILED=0。
 */
var fs = require('fs'), path = require('path');
var ROOT = path.resolve(__dirname, '..');
var FILES = [
  'L0-config/index.js','L0-config/ranks.js','L0-config/deptprofiles.js','L0-config/panel.js',
  'L0-config/settle.js','L0-config/score.js','L0-config/scale.js','L0-config/slot.js',
  'L0-config/matrix.js','L0-config/chain.js','L0-config/posts.js','L0-config/move.js',
  'L0-config/powers.js','L0-config/perf.js','L0-config/salary.js','L0-config/doc.js',
  'L0-config/econ.js','L0-config/ending.js','L0-config/asset.js','L0-config/expense.js',
  'L1-model/state.js','L2-services/rng.js',
  'L5-content/names.js','L5-content/matters.js','L5-content/orgs.js',
  'L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js',
  'L5-content/lines/dev.js','L5-content/lines/fin.js','L5-content/lines/pub.js',
  'L5-content/lines/edu.js','L5-content/lines/dept.js','L5-content/lines/mca.js',
  'L5-content/lines/hrss.js','L5-content/lines/medins.js','L5-content/lines/health.js',
  'L5-content/lines/natres.js','L5-content/lines/housing.js','L5-content/lines/mee.js',
  'L5-content/lines/mem.js','L5-content/lines/samr.js',
  'L5-content/lines/edu-more.js','L5-content/lines/gov-more.js','L5-content/lines/dev-more.js',
  'L5-content/lines/fin-more.js','L5-content/lines/pub-more.js','L5-content/lines/thin-more.js',
  'L5-content/lines/thin-more2.js','L5-content/lines/thin-more3.js','L5-content/lines/thin-more4.js',
  'L5-content/lines/thin-more5.js','L5-content/lines/web-more.js','L5-content/lines/spec-gap.js',
  'L5-content/lines/derive.js','L5-content/lines/trap.js','L5-content/lines/gov-inner-more.js',
  'L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js',
  'L2-services/generate.js','L2-services/project.js','L2-services/offers.js','L2-services/entry.js',
  'L2-services/postpath.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js',
  'L2-services/promote.js','L2-services/punish.js','L2-services/salary.js','L2-services/rest.js',
  'L2-services/family.js','L2-services/appoint.js','L2-services/asset.js','L2-services/expense.js',
  'L2-services/people.js','L2-services/worldaxis.js','L2-services/linkage.js',
  'L3-runtime/engine.js','L3-runtime/save.js'
];
setTimeout(function () {}, 30000);
var ST = { content: {}, cfg: {}, svc: {} };
global.ST = ST;
global.window = global;
FILES.forEach(function (f) {
  var p = path.join(ROOT, f);
  if (!fs.existsSync(p)) { console.log('MISSING', f); return; }
  var code = fs.readFileSync(p, 'utf8');
  var fn = new Function(code);
  fn.call(global);
});
var FAIL = 0;
function A(c, m) { if (!c) { FAIL++; console.log('FAIL', m); } else console.log('ok  ', m); }
var ST_ = global.ST;
var E = ST_.rt && ST_.rt.engine;
A(!!E, 'engine 加载');
A(ST_.svc && ST_.svc.people, 'people 加载');
var seeds = [20261031, 20270203, 777, 99, 51234];
seeds.forEach(function (seed, i) {
  try {
    var s = E.newRun({ seed: seed });
    A(s && s.people && s.people.length >= 3, 'seed ' + seed + ' people ' + (s.people ? s.people.length : 'NA'));
    A(s.people.every(function (p) { return p.name && p.post; }), 'seed ' + seed + ' 姓名/职务非空');
    E.yearEnd(s);   /* people.tick 挂 yearEnd */
    A(s.lastPeopleYear === s.date.y, 'seed ' + seed + ' tick 年记录');
    for (var m = 0; m < 20; m++) E.nextMonth(s);
    A(true, 'seed ' + seed + ' 推进 20 月');
  } catch (e) {
    FAIL++; console.log('FAIL', 'seed ' + seed, e && e.message);
  }
});
console.log('FAILED=' + FAIL);
