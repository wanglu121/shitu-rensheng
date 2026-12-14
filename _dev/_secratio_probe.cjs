#!/usr/bin/env node
'use strict';
/* 科室配比池探针（只读 + 状态内模拟，不改存档契约）：
 *   ① 分布收敛：同科室多月月度清单的场景分布向「本职题材域」收敛；
 *   ② 无硬过滤：域外场景仍持续出现，任何模板取向系数 > 0；
 *   ③ 层级衰减：同一科室取向，lv 越高系数越平；
 *   ④ 轮岗生效：轮岗落地重抽配比（同条线要求与原岗不同），分布随新岗走；
 *   ⑤ 老档补抽：岗位档缺 ratioMix 时运行时补抽，不迁移老档。
 * 突变验证：把 sec-ratio.coefOf 改成恒返 1（注释掉系数），①必须失败。
 * 跑：node _dev/_secratio_probe.cjs [seed] [months] */
var LB = require('./_loadbrowser.js')({ skipBoot: true });
var ST = LB.ST;
var E = ST.rt.engine, EN = ST.svc.entry, OF = ST.svc.offers, G = ST.svc.gen;
var SEC = ST.cfg.secRatio;

var SEED = Number(process.argv[2] || 20261225);
var NM = Number(process.argv[3] || 18);

var fails = 0, total = 0;
function ok(msg) { total++; console.log('  ✓ ' + msg); }
function bad(msg) { total++; fails++; console.log('  ✗ ' + msg); }
function assert(cond, msg) { (cond ? ok : bad)(msg); return cond; }

/* ---- 开局：摇到 united 条线县级科员，且科室场景域 ≥ 2（多场景域才有收敛可言）---- */
var s = null;
for (var seed = SEED; seed < SEED + 400; seed++) {
  var t = E.newRun(seed);
  if (!t.post || t.post.line !== 'united' || t.post.band !== 'county') continue;
  var org0 = t.post.org || {};
  var sec0 = org0.sub || org0.sec || org0.mid || '';
  var d0 = SEC.domainOf('united', sec0) || [];
  if (d0.length >= 2) { s = t; break; }
}
assert(!!s, '开局摇到 united 县级岗且科室域 ≥ 2 场景（seed=' + (s ? s.seed : '-') + '）');
if (!s) { console.log('FATAL: 没摇到目标条线'); process.exit(1); }

var line = s.post.line;
var org = s.post.org || {};
var sec = org.sub || org.sec || org.mid || '';
var own = SEC.domainOf(line, sec) || [];
console.log('  科室：' + sec + ' → 场景域 [' + own.join(',') + ']  配比：' +
  JSON.stringify(s.post.ratioMix));

/* ---- ① + ②：跑 NM 个月，统计月度清单场景分布 ---- */
var byScene = {}, ffTotal = 0, itemsTotal = 0, months = 0;
for (var mi = 0; mi < NM; mi++) {
  if (mi > 0) E.nextMonth(s);
  months++;
  var me = s.monthEvents || { items: [] };
  var all = [];
  try { all = G.instances(s) || []; } catch (e) { all = []; }
  (me.items || []).forEach(function (x) {
    if (!x || x.incident) return;
    itemsTotal++;
    var inst = all.filter(function (q) { return q.uid === x.uid; })[0] || null;
    var tplId = (inst && inst.tplId) || x.tplId;
    var tpl = ST.content.all().filter(function (q) { return q.id === tplId; })[0] || null;
    if (!tpl || !tpl.factFill || tpl.factFill.functionKey || tpl.factFill.line !== line) return;
    ffTotal++;
    var idx = tpl.factFill.index;
    byScene[idx] = (byScene[idx] || 0) + 1;
  });
}
console.log('  ' + months + ' 个月，清单 ' + itemsTotal + ' 件，本线 factFill ' + ffTotal + ' 件');
var sceneKeys = Object.keys(byScene).map(Number);
var ownHits = own.reduce(function (a, i) { return a + (byScene[i] || 0); }, 0);
var ownShare = ffTotal ? ownHits / ffTotal : 0;
var uniform = own.length / 15;
console.log('  本职域占比 ' + (ownShare * 100).toFixed(1) + '%（均匀基准 ' +
  (uniform * 100).toFixed(1) + '%），域外场景出现 ' + sceneKeys.filter(function (i) { return own.indexOf(i) < 0; }).length + ' 类');
assert(ffTotal >= 30, '样本量足够（本线 factFill ' + ffTotal + ' 件 ≥ 30）');
assert(ownShare > uniform * 1.25, '分布收敛：本职域占比显著高于均匀（' +
  (ownShare * 100).toFixed(1) + '% > ' + (uniform * 125).toFixed(1) + '%）——突变验证时此条必须失败');
assert(sceneKeys.filter(function (i) { return own.indexOf(i) < 0; }).length >= 5,
  '无硬过滤：域外场景仍大量出现（' + sceneKeys.filter(function (i) { return own.indexOf(i) < 0; }).length + ' 类）');

/* 系数恒正：全库模板在本状态下的取向系数一个不为 0 的都不能有 */
var zeroCoef = 0;
ST.content.all().forEach(function (t) { if (SEC.coefOf(s, t) <= 0) zeroCoef++; });
assert(zeroCoef === 0, '取向系数恒正（0 张模板系数 ≤ 0）');

/* ---- ③：层级衰减分档 ---- */
var attSeq = [SEC.attOf(0), SEC.attOf(2), SEC.attOf(4), SEC.attOf(6), SEC.attOf(8)];
assert(attSeq[0] === 1 && attSeq[0] > attSeq[2] && attSeq[2] > attSeq[4],
  '衰减分档单调：lv0=' + attSeq[0] + ' lv4=' + attSeq[2] + ' lv8=' + attSeq[4]);
/* 同一科室，lv8 的「本职/域外」系数比应明显比 lv0 更平 */
var probeOwn = ST.content.all().filter(function (t) {
  return t.factFill && !t.factFill.functionKey && t.factFill.line === line && own.indexOf(t.factFill.index) >= 0;
})[0];
var probeRest = ST.content.all().filter(function (t) {
  return t.factFill && !t.factFill.functionKey && t.factFill.line === line && own.indexOf(t.factFill.index) < 0;
})[0];
if (probeOwn && probeRest) {
  var s0 = Object.assign({}, s, { lv: 0, post: Object.assign({}, s.post) });
  var s8 = Object.assign({}, s, { lv: 8, post: Object.assign({}, s.post) });
  var r0 = SEC.coefOf(s0, probeOwn) / SEC.coefOf(s0, probeRest);
  var r8 = SEC.coefOf(s8, probeOwn) / SEC.coefOf(s8, probeRest);
  assert(r8 < r0, '层级越平：本职/域外系数比 lv0=' + r0.toFixed(2) + ' → lv8=' + r8.toFixed(2));
}

/* ---- ④：轮岗生效（真实择岗路径 OF.makePending + OF.apply）---- */
var oldMix = s.post.ratioMix && ST.cfg.secRatio.poolOf(line).length > 1 ? s.post.ratioMix.id : null;
var pend = OF.makePending(s, 'rotate');
if (pend && pend.list && pend.list.length) {
  var before = s.post.ratioMix ? s.post.ratioMix.id : null;
  var applied = OF.apply(s, 0);
  assert(!!applied !== false, '轮岗落地成功');
  var nm = s.post.ratioMix;
  assert(!!nm, '轮岗后岗位档带新配比（' + (nm ? nm.id : '-') + '，原 ' + before + '）');
  if (nm && before && s.post.line === line && SEC.poolOf(line).length > 1)
    assert(nm.id !== before, '同条线轮岗重抽与原配比不同（' + before + ' → ' + nm.id + '）');
  E.nextMonth(s);
  assert((s.monthEvents || { items: [] }).items.length > 0, '轮岗后次月供给正常');
} else {
  bad('轮岗池为空，无法验证落地路径（type=rotate）');
}

/* ---- ⑤：老档补抽 ---- */
delete s.post.ratioMix;
var m1 = SEC.mixOf(s);
assert(m1 && s.post.ratioMix && s.post.ratioMix.line === s.post.line,
  '老档缺字段运行时补抽（' + (m1 ? m1.id : '-') + '，条线 ' + s.post.line + '）');
var c1 = SEC.coefOf(s, probeOwn || ST.content.all()[0]);
assert(typeof c1 === 'number' && c1 > 0, '补抽后系数可用（' + c1.toFixed(2) + '）');

console.log('');
console.log(fails ? 'RESULT: ' + (total - fails) + '/' + total + ' 通过，' + fails + ' 失败' : 'RESULT: ' + total + '/' + total + ' 全部通过');
process.exit(fails ? 1 : 0);
