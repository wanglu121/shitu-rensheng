'use strict';
/* 排查：退役/优抚事件泛滥探针（只读）
 * 用户 2026-11-25：「和退役军人事务部有关的事件非常多，各级都有，是不是有问题」
 * ① 静态：哪些簇词表含退役/优抚词、占比多少
 * ② 全库：多少模板用 livelihood 簇的裸 word 槽（会被注入退役词）
 * ③ 仿真：各级实际事件里出现退役/优抚/军人、退役军人事务部门的占比
 * 跑：node _dev/_probe_veteran.js
 */
var L = require('./_loadbrowser.js')();
var ST = L.ST, E = ST.rt.engine, I = ST.svc.inst, G = ST.svc.gen;
if (!E || !I) { console.error('加载失败', L.bad); process.exit(2); }

var VET_WORD = /退役|优抚|军人|双拥/;
var VET_DEPT = /退役军人/;

console.log('== ① slot 簇词表里的退役/优抚词占比 ==');
(ST.cfg.slot.clusters || []).forEach(function (c) {
  var w = c.words || [];
  var hit = w.filter(function (x) { return VET_WORD.test(x); });
  if (hit.length) console.log('  ' + c.key + ' (' + c.name + ') ' + hit.length + '/' + w.length + ': ' + hit.join('、'));
});

console.log('\n== ② 全库用 livelihood 簇裸 word 槽的模板 ==');
var all = ST.content.all();
var livelihoodWord = 0, withOwnWords = 0, external = 0;
all.forEach(function (t) {
  var sl = t.slots || {};
  Object.keys(sl).forEach(function (k) {
    var m = sl[k] || {};
    if (m.kind === 'word' && (m.cluster === 'livelihood' || (!m.cluster && t.cluster === 'livelihood'))) {
      if (m.words && m.words.length) withOwnWords++; else livelihoodWord++;
    }
    if ((m.kind === 'external' || m.kind === 'dept') && t.cluster === 'livelihood') external++;
  });
});
console.log('  裸 word 槽（会从 livelihood 11 词抽、含 3 个退役词）:', livelihoodWord);
console.log('  自带词表 word 槽（不受影响）:', withOwnWords);
console.log('  external/dept 槽在 livelihood 簇（会从含退役部门的池抽）:', external);
var livelihoodTpls = all.filter(function (t) { return t.cluster === 'livelihood'; }).length;
console.log('  cluster=livelihood 的模板总数:', livelihoodTpls, '/', all.length);

console.log('\n== ③ matters 各级 PEERS 池含退役军人部门 ==');
var M = ST.content.matters;
if (M && M.PEERS) {
  Object.keys(M.PEERS).forEach(function (b) {
    var v = M.PEERS[b].filter(function (x) { return VET_DEPT.test(x); });
    console.log('  ' + b + ': ' + v.join(',') + '  (' + v.length + '/' + M.PEERS[b].length + ')');
  });
} else console.log('  (matters.PEERS 未暴露，见 CLUSTER_DEPTS)');

console.log('\n== ④ 仿真：各级事件文案出现退役/优抚的占比 ==');
function mkState(seed, band, title, dept, kind, lv, sys) {
  var s = E.newRun(seed);
  s.lv = lv;
  s.post = { band: band, prov: '海西省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: kind, lv: lv, sys: sys || 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5, line: '' };
  return s;
}
var CASES = [
  ['town', '镇长', '镇政府', 'chief', 4], ['county', '县长', '县人民政府', 'chief', 5],
  ['city', '市长', '市人民政府', 'chief', 7], ['province', '省长', '省人民政府', 'chief', 9],
  ['national', '政务院总理', '政务院', 'chief', 11],
  ['county', '教育局局长', '县教育局', 'chief', 5]
];
CASES.forEach(function (c) {
  var hit = 0, total = 0, vetDept = 0, samples = [];
  for (var seed = 1; seed <= 12; seed++) {
    var s = mkState(seed * 7919, c[0], c[1], c[2], c[3], c[4]);
    var pool = I.pickable(s, all);
    /* 只取本线可推的模板构建实例（避免跨条线） */
    pool.forEach(function (t) {
      var uid = t.id + ':' + seed;
      var ins;
      try { ins = I.build(t, s, uid); } catch (e) { return; }
      if (!ins) return;
      total++;
      var txt = String(ins.title || '') + ' ' + String(ins.body || '');
      if (VET_WORD.test(txt)) { hit++; if (samples.length < 3) samples.push(t.id + '「' + (ins.title || '') + '」'); }
      if (VET_DEPT.test(txt)) vetDept++;
    });
  }
  console.log('  ' + c[1] + ': 退役/优抚词 ' + hit + '/' + total +
    ' (' + (total ? (hit / total * 100).toFixed(1) : '0') + '%), 退役部门名 ' + vetDept +
    (samples.length ? '\n      ' + samples.join('\n      ') : ''));
});
