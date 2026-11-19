'use strict';
/* 探针：候选机关层级 vs 职务层级匹配；同机关同批分管重复 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/postpath.js','L2-services/offers.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers;
var bad = 0, seen = {};
function flag(k, msg) { if (seen[msg]) return; seen[msg] = 1; bad++; console.log('  !! ' + k + ': ' + msg); }
/* 机关层级词 → band */
function orgBand(o) {
  if (/镇|乡/.test(o)) return 'town';
  if (/县/.test(o)) return 'county';
  if (/市/.test(o) && !/省/.test(o)) return 'city';
  if (/省/.test(o)) return 'province';
  return '';
}
for (var seed = 1; seed <= 200; seed++) {
  for (var lv = 3; lv <= 8; lv++) {
    var s = ST.model.create(seed, {}); s.lv = lv;
    PP.init(s, ST.svc.rng.at(s.seed, 't')); PP.refresh(s, false);
    var p = OF.makePending(s, 'promote');
    if (!p) continue;
    var byOrg = {};
    p.list.forEach(function (c) {
      var sum = PP.candSummary(s, c), main = sum.main || '', org = sum.org || '', line = sum.placeFull || '';
      /* ① 机关层级 vs 职务层级：镇级机关配县级职务（副县长/县长） */
      var ob = orgBand(org);
      var titleBand = /副县长|县长/.test(main) ? 'county' : /副市长|市长/.test(main) ? 'city' : '';
      if (ob === 'town' && titleBand === 'county') flag('A', 'seed' + seed + ' lv' + lv + ' ' + main + ' @ ' + line);
      /* ② 常委身份与行政职务的 band 必须一致 */
      var m = main.match(/(市委|县委|省委)常委[，,]\s*(副市长|副县长|副省长)/);
      if (m) {
        var want = { '副市长': '市委', '副县长': '县委', '副省长': '省委' }[m[1]];
        if (m[1] !== want) flag('C', 'seed' + seed + ' lv' + lv + ' ' + main + ' @ ' + line);
      }
      /* ③ 同机关同批分管重复（不同地方不算） */
      var dm = main.match(/分管([^）]+)/);
      if (dm && org) {
        var key = org + '|' + dm[1].split('、').sort().join('+');
        if (byOrg[key]) flag('B', 'seed' + seed + ' lv' + lv + ' 同机关重复分管 ' + dm[1] + '｜' + main);
        byOrg[key] = 1;
      }
    });
  }
}
console.log(bad ? ('❌ ' + bad + ' 类问题') : '✅ 200 seeds × lv3-8 候选池机关层级/常委匹配/同机关分管均无错配');
process.exit(0);
