'use strict';
/* 退役事件泛滥·归因探针：把每个命中退役/优抚词的事件拆到「簇 × 槽位 × 路径」 */
var L = require('./_loadbrowser.js')();
var ST = L.ST, E = ST.rt.engine, I = ST.svc.inst;
var VET = /退役|优抚/;
var all = ST.content.all();

/* ① 每个簇的 pickExternal 是否会误命中退役军人部门 */
console.log('== ① 各簇 CLUSTER_DEPTS 关键词对「退役军人事务局」的命中 ==');
var CD = ST.content.CLUSTER_DEPTS, PEERS = ST.content.PEERS;
var target = '县退役军人事务局';
Object.keys(CD).forEach(function (k) {
  var kw = CD[k], hit = kw.filter(function (x) { return target.indexOf(x) >= 0; });
  if (hit.length) console.log('  ' + k + ' 命中关键词: ' + hit.join(', ') + ' → ' + target);
});

/* ② 全库：带 external/dept 槽且簇会误命中退役部门的模板数 */
console.log('\n== ② 会被误命中簇污染 external/dept 槽的模板数 ==');
var BAD_CL = Object.keys(CD).filter(function (k) {
  return CD[k].some(function (x) { return target.indexOf(x) >= 0 && x !== '退役军人'; });
});
console.log('  问题簇:', BAD_CL.join(', '));
var tpl = all.filter(function (t) {
  if (!BAD_CL.indexOf(t.cluster) >= 0) return false;
  var sl = t.slots || {};
  return Object.keys(sl).some(function (k) { return sl[k] && (sl[k].kind === 'external' || sl[k].kind === 'dept' || sl[k].kind === 'word'); });
});
console.log('  受影响模板:', tpl.length, '张（其中 office_affairs', all.filter(function (t) { return t.cluster === 'office_affairs'; }).length, '张）');

/* ③ 仿真归因：每次命中记录模板 cluster + 槽位替换来源 */
function mkState(seed, band, title, dept, kind, lv) {
  var s = E.newRun(seed); s.lv = lv;
  s.post = { band: band, prov: '海西省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: kind, lv: lv, sys: 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5, line: '' };
  return s;
}
var CASES = [['county', '县长', '县人民政府', 'chief', 5], ['province', '省长', '省人民政府', 'chief', 9]];
var byCluster = {}, bySlot = {};
CASES.forEach(function (c) {
  for (var seed = 1; seed <= 10; seed++) {
    var s = mkState(seed * 7919, c[0], c[1], c[2], c[3], c[4]);
    I.pickable(s, all).forEach(function (t) {
      var ins; try { ins = I.build(t, s, t.id + ':' + seed); } catch (e) { return; }
      if (!ins) return;
      var title = String(ins.title || ''), body = String(ins.body || '');
      if (!VET.test(title + ' ' + body)) return;
      var cl = t.cluster || '(none)';
      byCluster[cl] = (byCluster[cl] || 0) + 1;
      /* 判断命中来自哪个槽：看模板槽位定义里哪个填充词含退役 */
      var sl = t.slots || {};
      Object.keys(sl).forEach(function (k) {
        var m = sl[k] || {};
        var value = (ins.slots && ins.slots[k]) || '';
        if (VET.test(String(value))) bySlot[k + '(' + (m.kind || '?') + ')'] = (bySlot[k + '(' + (m.kind || '?') + ')'] || 0) + 1;
      });
    });
  }
});
console.log('\n== ③ 命中按模板簇归因（县长+省长 20 seed） ==');
Object.keys(byCluster).sort(function (a, b) { return byCluster[b] - byCluster[a]; })
  .forEach(function (k) { console.log('  ' + k + ': ' + byCluster[k]); });
console.log('  按槽位:', JSON.stringify(bySlot));
