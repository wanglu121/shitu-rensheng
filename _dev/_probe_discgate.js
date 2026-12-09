'use strict';
/* ============================================================================
 * _dev/_probe_discgate.js —— disc（纪检）口 sysGate 隔离探针
 * 2026-12-06 批次2（F2.1 五口拆分）：纪委+监察院从党委口拆出独立 disc 口，
 * 本探针守三件事：
 *   A. 纪委/监察院玩家的 sysClsOf 必须 = disc（不是 party/gov）；
 *   B. disc 门事件（xsys.J3.c/d、xsys.C1.d）必须能投给 disc 口玩家；
 *   C. party-only 的 xsys 卡不得越口投给 disc 玩家（防「文旅局财务科撞上
 *      纪检监察」式职位-事件错配）。
 * 加载走 _loadbrowser.js（按 index.html 的真实 script 顺序，避免 RNG 流偏移）。
 * 只读。跑：node _dev/_probe_discgate.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var I = ST.svc.inst, ALL = ST.content.templates || [], bad = 0;
function fail(m) { bad++; console.log('  FAIL ' + m); }
function mk(dept, title, kind) {
  return { seed: 1, lv: 4, date: { y: 1, m: 1 },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' },
    post: { kind: kind || 'chief', title: title, deptName: dept, band: 'county',
      sys: 'disc', prov: '北原省', city: '随云市', county: '云溪县' } };
}

/* A. 系统分类：纪委 + 监察院均须归 disc */
var jw = mk('云溪县纪律检查委员会', '副书记', 'deputy');
var jc = mk('云溪县监察院', '副院长', 'deputy');
[['纪委', jw], ['监察院', jc]].forEach(function (p) {
  var c = I.sysClsOf(p[1]);
  if (c !== 'disc') fail(p[0] + ' sysClsOf 未归 disc：' + c);
  else console.log('  OK  ' + p[0] + ' → disc');
});

/* B/C. 用纪委副职（roles C/D 卡）验投放 */
var cls = I.sysClsOf(jw);
console.log('纪委玩家 sysClsOf = ' + cls);
if (cls !== 'disc') fail('纪委 sysClsOf 未归 disc：' + cls);
var pick = I.pickable(jw, ALL), ids = {};
pick.forEach(function (t) { ids[t.id] = 1; });
['xsys.J3.c', 'xsys.J3.d', 'xsys.C1.d'].forEach(function (id) {
  if (!ids[id]) fail('disc 门事件未投给 disc 玩家：' + id);
  else console.log('  OK  ' + id + ' 投给 disc');
});
var partyOnly = ALL.filter(function (t) {
  return t.sysGate && t.sysGate.length === 1 && t.sysGate[0] === 'party' && (t.line || '') === 'xsys';
});
var leak = partyOnly.filter(function (t) { return ids[t.id]; });
console.log('  party-only 卡 ' + partyOnly.length + ' 张，disc 玩家命中 ' + leak.length + ' 张');
if (leak.length) fail('disc 玩家漏入 party-only：' + leak.map(function (t) { return t.id; }).join(','));

console.log(bad ? 'DISC GATE FAIL ' + bad : 'DISC GATE PASS');
process.exit(bad ? 1 : 0);
