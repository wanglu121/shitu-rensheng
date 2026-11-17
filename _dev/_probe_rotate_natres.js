/* 交流轮岗池同款检查：lv3 县局局长 rotate 池是否出现绑定越级的公安局局长 */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/offers.js',
  'L2-services/appoint.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers;
function mk(seed) {
  var s = ST.model.create(2030, {});
  s.seed = seed; s.lv = 3;
  s.post = { band: 'county', prov: '北原省', city: '潮阳市', county: '阳平县',
    deptName: '县自然资源局', title: '局长', kind: 'chief', lv: 3, sys: 'gov',
    org: { band: 'county', top: '县自然资源局', mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
  s.postYears = 2;
  return s;
}
var bad = 0, tot = 0, sample = null, tags = {};
for (var seed = 1; seed <= 600; seed++) {
  var s = mk(seed * 7919);
  (OF.build(s, 'rotate') || []).forEach(function (c) {
    tot++;
    var d = c.deptName || (c.org && c.org.top) || '';
    tags[c.tag || '?'] = (tags[c.tag || '?'] || 0) + 1;
    if (/公安局/.test(d) && c.kind === 'chief') {
      bad++;
      if (!sample) sample = c.title + '@' + d + ' lv' + c.lv + ' tag=' + c.tag;
    }
  });
}
console.log('rotate 池 600 局候选 ' + tot + ' 个，chief@公安局 ' + bad + ' 个' + (sample ? '  例:' + sample : ''));
console.log('tag 分布: ' + JSON.stringify(tags));
