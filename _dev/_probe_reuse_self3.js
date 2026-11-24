/* ============================================================================
 * _dev/_probe_reuse_self3.js —— 石鼓市长同岗复现（2026-11-25 用户实例）
 * 玩家：石鼓市委副书记、石鼓市人民政府组委会书记、市长（city chief lv7 + standing）
 * 重用候选里又出现「石鼓市委副书记，石鼓市人民政府组委会书记，市长」。
 * 复用真实 OF.build(s,'reuse')，逐 seed 检查，打印漏判候选完整字段，
 * 定位 sameAsCur 在该复合岗下的漏判点。
 * 跑：node _dev/_probe_reuse_self3.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/appoint.js', 'L2-services/offers.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, PP = ST.svc.postpath;

function mkState(seed, post) {
  var s = ST.model.create(2038, {});
  s.seed = seed; s.name = '许亮和'; s.lv = post.lv;
  s.post = JSON.parse(JSON.stringify(post));
  s.postYears = 1;
  return s;
}

/* 用户实例：石鼓市委副书记、石鼓市人民政府组委会书记、市长 */
var SHIGU_CHIEF = {
  band: 'city', prov: '河东省', city: '石鼓市', county: '河东县',
  deptName: '石鼓市人民政府', title: '市长', kind: 'chief', lv: 7, sys: 'gov',
  org: { top: '石鼓市人民政府', mid: '', sec: '', sub: '' },
  standing: true, core: 1.00, circle: 1.00
};

/* 同岗判据：同地 + lv + kind + title + 机关同线（含 standing 方向性） */
function sameCorePost(c, post) {
  var samePlace = c.prov === post.prov && c.city === post.city && c.county === post.county;
  if (post.band === 'town' || c.band === 'town') samePlace = samePlace && c.town === post.town;
  if (!samePlace) return false;
  if ((c.lv || 0) !== (post.lv || 0)) return false;
  var tC = String(c.title || '').replace(/^常务/, '');
  var tP = String(post.title || '').replace(/^常务/, '');
  if (tC !== tP) return false;
  /* 现任常务（exec）而候选普通副职（deputy）= 假调动；其余 kind 须相同 */
  if (post.kind === 'exec' && c.kind === 'deputy') return true;
  if ((c.kind || '') !== (post.kind || '')) return false;
  var topC = (c.org && c.org.top) || c.deptName || '';
  var topP = post.deptName || (post.org && post.org.top) || '';
  if (topC === topP) return true;
  if ((c.band === 'town' || post.band === 'town') && c.kind === 'chief' && post.kind === 'chief') {
    var chiefOrg = /人民政府$|委员会$|党委$|工委$/;
    if (chiefOrg.test(topC) && chiefOrg.test(topP)) return true;
  }
  var rC = OF.deptRoot(topC, c), rP = OF.deptRoot(topP, post);
  return OF.deptLineMatch(rC, rP);
}

var hits = 0, total = 0, samples = [];
for (var seed = 1; seed <= 300; seed++) {
  var s = mkState(seed * 7919, SHIGU_CHIEF);
  var list = OF.build(s, 'reuse') || [];
  total += list.length;
  list.forEach(function (c) {
    if (sameCorePost(c, SHIGU_CHIEF)) {
      hits++;
      if (samples.length < 8) samples.push({
        seed: seed * 7919, tag: c.tag, title: c.title, kind: c.kind, lv: c.lv,
        standing: c.standing, sys: c.sys,
        top: (c.org && c.org.top) || '', deptName: c.deptName || '',
        prov: c.prov, city: c.city, county: c.county,
        curTitle: SHIGU_CHIEF.title, curKind: SHIGU_CHIEF.kind, curStanding: SHIGU_CHIEF.standing
      });
    }
  });
}
console.log('【石鼓市长（chief lv7 + standing）】300 局，重用池共 ' + total + ' 席，同岗命中 ' + hits + ' 次');
samples.forEach(function (x) { console.log('  · ' + JSON.stringify(x)); });
console.log('\n' + (hits ? ('FAIL: ' + hits + ' 次同岗') : 'OK: 无当前岗位候选'));
process.exit(hits ? 1 : 0);
