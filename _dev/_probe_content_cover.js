'use strict';
/* #298 内容层覆盖现状探针（只读，不改产品代码）
 * 回答三个子项：
 *   ① 县级/市级体系视角 —— band 维度怎么落（bandGate/seatGate/variants）
 *   ② 省长/省委书记区分 —— M/P 格是否用 sysCls（party/gov）变体区分系统口
 *   ③ 非政府部门条线 —— 党口/垂直/司法/人大各条线的模板量与格位覆盖
 * 用法：node _dev/_probe_content_cover.js
 */
var load = require('./_loadbrowser.js');
var R = load();
var ST = R.ST;
if (!ST || !ST.content || !ST.content.templates) { console.log('内容层加载失败'); process.exit(1); }
var T = ST.content.templates;
console.log('模板总数', T.length, '（加载', R.count, '个脚本，失败', R.bad.length, '）');
R.bad.slice(0, 5).forEach(function (b) { console.log('  BAD', b); });

var ROLES = ['C', 'D', 'E', 'M', 'P'];
function roleSet(t) {
  var rs = {};
  (t.roles || []).forEach(function (r) { rs[r] = 1; });
  return rs;
}

/* ---- ①+③ 条线 × 模板数 × 格位覆盖 ---- */
console.log('\n== A. 条线 × 模板数 × 格位（C经办 D副职 E执行 M主官 P议长） ==');
var byLine = {};
T.forEach(function (t) {
  var k = t.line || '(无)';
  byLine[k] = byLine[k] || { n: 0, roles: {}, varn: 0, bandGate: 0, seatGate: 0, sysVar: {} };
  var o = byLine[k];
  o.n++;
  roleSet(t);
  (t.roles || []).forEach(function (r) { o.roles[r] = (o.roles[r] || 0) + 1; });
  if (t.variants) {
    o.varn++;
    Object.keys(t.variants).forEach(function (vk) {
      var at = vk.indexOf('@');
      if (at >= 0) {
        var sys = vk.slice(at + 1).split('.')[0];
        o.sysVar[sys] = (o.sysVar[sys] || 0) + 1;
      }
    });
  }
  if (t.bandGate) o.bandGate++;
  if (t.seatGate) o.seatGate++;
});
var keys = Object.keys(byLine).sort(function (a, b) { return byLine[b].n - byLine[a].n; });
keys.forEach(function (k) {
  var o = byLine[k];
  var rs = ROLES.map(function (r) { return r + ':' + (o.roles[r] || 0); }).join(' ');
  var sv = Object.keys(o.sysVar).length ? (' sysVar[' + Object.keys(o.sysVar).map(function (s) { return s + '=' + o.sysVar[s]; }).join(',') + ']') : '';
  var gates = [];
  if (o.bandGate) gates.push('bandGate=' + o.bandGate);
  if (o.seatGate) gates.push('seatGate=' + o.seatGate);
  console.log('  ' + pad(k, 10) + ' n=' + pad(String(o.n), 4) + '  ' + rs + (o.varn ? ' variants=' + o.varn : '') + sv + (gates.length ? '  ' + gates.join(' ') : ''));
});
function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }

/* ---- ② 省长/省委书记区分：M/P 模板的系统口变体 ---- */
console.log('\n== B. M/P 格的系统口（sysCls）变体使用 ==');
var mpTotal = 0, mpSysVar = 0, sysClsCount = {};
T.forEach(function (t) {
  var rs = roleSet(t);
  if (!(rs.M || rs.P)) return;
  mpTotal++;
  var has = false;
  (t.roles || []).forEach(function () {});
  if (t.variants) {
    Object.keys(t.variants).forEach(function (vk) {
      var at = vk.indexOf('@');
      if (at < 0) return;
      var r = vk.slice(0, at);
      if (r !== 'M' && r !== 'P') return;
      var sys = vk.slice(at + 1).split('.')[0];
      sysClsCount[sys] = (sysClsCount[sys] || 0) + 1;
      has = true;
    });
  }
  if (has) mpSysVar++;
});
console.log('  含 M/P 的模板', mpTotal, '张；其中带 M/P 系统口变体的', mpSysVar, '张');
console.log('  M/P 系统口变体键分布:', JSON.stringify(sysClsCount));

/* ---- ① band 维度：模板自带 bandGate 的覆盖面 ---- */
console.log('\n== C. bandGate 覆盖的 (band,role) 组合 ==');
var bg = {};
T.forEach(function (t) {
  if (!t.bandGate) return;
  (t.roles || []).forEach(function (r) {
    (t.bandGate || []).forEach(function (b) {
      var k = b + '/' + r;
      bg[k] = (bg[k] || 0) + 1;
    });
  });
});
Object.keys(bg).sort().forEach(function (k) { console.log('  ' + k + '  ' + bg[k]); });

/* ---- ④ 党口/垂直/司法/人大条线的 M/P 覆盖（高层视角是否缺内容）---- */
console.log('\n== D. 重点条线的高层格位（M/P）覆盖 ==');
['gov', 'org', 'prop', 'united', 'polaff', 'policy', 'office', 'npc', 'court', 'proc', 'superv', 'tax', 'xsys'].forEach(function (k) {
  var o = byLine[k];
  if (!o) { console.log('  ' + pad(k, 8) + ' 无模板'); return; }
  console.log('  ' + pad(k, 8) + ' n=' + pad(String(o.n), 4) + '  M=' + (o.roles.M || 0) + ' P=' + (o.roles.P || 0));
});
