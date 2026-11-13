/* 临时验证：晋升候选称谓修复（用户 2026-11-14 截图反馈）
 * ① 县委办公室副职 → 副主任（不再回落政府阶梯「副局长」）
 * ② 内设「办公室」正副职 → 主任/副主任（不再叫科长/副科长）
 * ③ 纪委书记 → ③段行政职务写全「纪委书记」，不再与党委书记混淆
 * ④ 党委机关副职也带分工（分管一致性）
 */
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

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine, C = ST.cfg.posts;
var OK = 0, BAD = 0;
function check(name, cond, extra) {
  if (cond) { OK++; console.log('  PASS ' + name); }
  else { BAD++; console.log('  FAIL ' + name + (extra !== undefined ? ('  :: ' + extra) : '')); }
}

var s = E.newRun(20261031);
var rng = ST.svc.rng.stream(s, 'verify');

/* ---------- ① 县委办公室副职：内部晋升沿用全称机关名，应得「副主任」 ---------- */
console.log('① 县委办公室副职称谓');
(function () {
  var got = null;
  for (var i = 0; i < 400 && !got; i++) {
    var cd = PP.candidate(s, rng, {
      band: 'county', lv: 2, kind: 'deputy',
      dept: '随云县委办公室', core: 0.7, circle: 0.5
    });
    if (cd && /县委办公室/.test(cd.deptName || '')) got = cd;
  }
  check('县委办公室副职 title=副主任', got && got.title === '副主任', got && got.title);
  check('县委办公室副职 sys=party', got && got.sys === 'party', got && got.sys);
  /* 党委机关副职应有分工（分管一致性） */
  var sum = got ? PP.candSummary(s, got) : null;
  check('县委办公室副职带分工', !!(sum && sum.duty && sum.duty.length), sum && sum.duty);
})();

/* ---------- ② 内设「办公室」正副职：称谓按单位类型 ---------- */
console.log('② 内设办公室称谓');
(function () {
  var got = null;
  for (var i = 0; i < 400 && !got; i++) {
    var cd = PP.candidate(s, rng, {
      band: 'city', lv: 2, kind: 'inner', core: 0.5, circle: 0.3
    });
    if (cd && cd.org && cd.org.mid && /办公室$/.test(cd.org.mid)) got = cd;
  }
  check('内设办公室副职 title=副主任', got && got.title === '副主任', got && (got.org.mid + ' / ' + got.title));
  if (got) check('内设办公室副职职级仍副科级', got.lv === 2, got.lv);
})();

/* ---------- ③ 纪委书记：③段写全「纪委书记」 ---------- */
console.log('③ 纪委书记称谓');
(function () {
  var got = null;
  for (var i = 0; i < 600 && !got; i++) {
    var cd = PP.sysCandidate(s, rng, { band: 'town', lv: 2, sys: 'disc' });
    if (cd && cd.sys === 'disc' && cd.kind === 'chief') got = cd;
  }
  if (!got) { console.log('  (skip：未抽到乡镇纪委书记候选)'); return; }
  var sum = PP.candSummary(s, got);
  var main = sum.main || '';
  check('纪委书记③段含「纪委书记」', /纪委书记/.test(main), main);
  check('纪委书记不是裸「书记」', !/，书记$/.test(main), main);
})();

/* ---------- ④ 党委机关副职分工内容（非政府业务口） ---------- */
console.log('④ 党委机关分工');
(function () {
  var sum = null;
  for (var i = 0; i < 300 && !sum; i++) {
    var cd = PP.candidate(s, rng, { band: 'county', lv: 2, kind: 'deputy', dept: '随云县委组织部', core: 0.7, circle: 0.5 });
    if (cd && /组织部/.test(cd.deptName || '')) sum = PP.candSummary(s, cd);
  }
  check('组织部副职分工是党务口径', !!(sum && sum.duty && /干部|组织|人才|党员/.test(sum.duty)), sum && sum.duty);
})();

console.log('\n==== ' + OK + ' PASS / ' + BAD + ' FAIL ====');
process.exit(BAD ? 1 : 0);
