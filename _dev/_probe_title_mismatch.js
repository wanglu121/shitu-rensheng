/* 候选池职称错配探针（用户 2026-11-22：发改委局长这类还在）
 * 扫真实引擎产出的候选（promote/reuse/rotate/idle）× 多起点 × 多 seed，
 * 找「机关名 × 职务名」跨系统/跨建制的错配。
 * 已知历史修复：11-16「委员会正职称主任」（postpath:1240 有映射），
 * 但用户实测仍有「发改委局长」——说明有路径绕过映射。
 * 跑：node _dev/_probe_title_mismatch.js
 */
'use strict';
var path = require('path'), ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'move', 'posts', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense', 'fitness', 'deptprofiles'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel', 'perf',
  'promote', 'punish', 'salary', 'rest', 'family', 'asset', 'expense', 'people', 'postpath', 'entry',
  'offers', 'appoint', 'worldtree', 'worldaxis', 'linkage'
].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js'); load('L5-content/matters.js');
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, OF = ST.svc.offers, C = ST.cfg.posts;
/* 错配规则：机关名关键词 → 允许的职务尾字 */
var RULES = [
  { re: /发展改革委员会|发改委|发展和改革委员会/, bad: /局长$/, why: '委员会正职应称主任，不是局长' },
  { re: /委员会$/, bad: /^(?:副)?(?:局长|厅长|部长)$/, why: '委员会正副职称主任/副主任' },
  { re: /人民法院$/, bad: /^(?:副)?(?:局长|县长|市长|厅长)$/, why: '法院应称院长/副院长' },
  { re: /人民检察院$/, bad: /^(?:副)?(?:局长|县长|市长|厅长)$/, why: '检察院应称检察长/副检察长' },
  { re: /监察院$/, bad: /^(?:副)?(?:局长|县长|市长|厅长)$/, why: '监察院应称监察长/副监察长' },
  { re: /民众代表大会/, bad: /^(?:副)?(?:局长|县长|市长|厅长)$/, why: '人大机关不挂政府职务' },
  { re: /人民政府办公室$/, bad: /^(?:副)?(?:局长)$/, why: '办公室应称主任/副主任' }
];
var starts = [
  { band: 'county', dept: '财政局', lv: 2 },
  { band: 'county', dept: '教育局', lv: 3 },
  { band: 'city', dept: '教育局', lv: 4 },
  { band: 'province', dept: '农业农村厅', lv: 5 },
  { band: 'national', dept: '农业农村部', lv: 5 }
];
var hits = {}, samples = {};
starts.forEach(function (st0) {
  for (var seed = 1; seed <= 60; seed++) {
    var s = E.newRun(seed * 17 + st0.lv);
    s.lv = st0.lv;
    s.post = { band: st0.band, title: (C.TITLE[st0.band] || [])[st0.lv] || '科长',
      deptName: st0.dept, clusters: ['office_affairs'], kind: 'inner', sys: 'gov', core: 0.6,
      org: { top: st0.dept, mid: '', sec: '' } };
    ['promote', 'reuse', 'rotate'].forEach(function (type) {
      (OF.build(s, type) || []).forEach(function (c) {
        var dept = c.deptName || (c.org && c.org.top) || '';
        var title = String(c.title || '');
        RULES.forEach(function (r) {
          if (r.re.test(dept) && r.bad.test(title)) {
            var k = r.why + ' | ' + dept + '·' + title;
            hits[k] = (hits[k] || 0) + 1;
            if (!samples[k]) samples[k] = st0.band + ' lv' + st0.lv + ' ' + type + ' seed' + seed;
          }
        });
      });
    });
  }
});
var keys = Object.keys(hits);
console.log('职称错配 ' + keys.length + ' 类：');
keys.forEach(function (k) { console.log('  ×' + hits[k] + '  ' + k + '  —— ' + samples[k]); });
if (keys.length) process.exit(1);
