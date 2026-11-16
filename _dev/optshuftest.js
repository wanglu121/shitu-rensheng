/* 事件选项位置随机回归（用户 2026-11-14：选项不要按优劣从上到下排）
 * 用法：node _dev/optshuftest.js
 * 验证四件事：
 *   ① 实例化后的选项档位多重集与模板一致（洗牌不丢选项、不改档位）；
 *   ② 同 seed 同 uid 两次 build 顺序完全一致（读档/重绘稳定）；
 *   ③ 不同 uid 的顺序确实有变化（不是全体保持模板原序）；
 *   ④ 不同 seed 下顺序会变（不是写死的一种排法）。
 */
global.window = global;
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
var I = ST.svc.inst;
var tpls = (ST.content.templates || []).filter(function (t) { return t.opts && t.opts.length >= 3; });
ok(tpls.length > 0, '模板库有多选项模板', String(tpls.length));
var tpl = tpls[0];
var tplTiers = tpl.opts.map(function (o) { return o.tier; }).join(',');

/* ①+③：同一局面下大量 uid，顺序应有多样性 */
var s1 = ST.rt.engine.newRun(20261114, {});
var orders = {}, sameAsTpl = 0, N = 48, badTiers = 0;
for (var i = 0; i < N; i++) {
  var ins = I.build(tpl, s1, 'shuf' + i);
  var seq = ins.opts.map(function (o) { return o.tier; }).join(',');
  orders[seq] = (orders[seq] || 0) + 1;
  if (seq === tplTiers) sameAsTpl++;
  /* 档位多重集一致（排序后逐位比） */
  var a = ins.opts.map(function (o) { return o.tier; }).sort().join(',');
  var b = tpl.opts.map(function (o) { return o.tier; }).sort().join(',');
  if (a !== b) badTiers++;
  /* 文本集合一致（洗牌只换位置不换内容）。
   * 2026-11-16 起非变体模板的 great 选项会注入「职级处置姿态」前缀
   * （stance 只前拼、不改写原文，见 instantiate.build）——比对前先把
   * 实例文本映射回「以模板文本为后缀」的原条目；映射不回才算不一致。 */
  var tbArr = tpl.opts.map(function (o) { return o.text; });
  var ta = ins.opts.map(function (o) {
    var t = o.text;
    for (var k = 0; k < tbArr.length; k++) {
      if (t === tbArr[k] || t.slice(-tbArr[k].length) === tbArr[k]) return tbArr[k];
    }
    return t;
  }).sort().join('|');
  var tb = tbArr.slice().sort().join('|');
  if (ta !== tb) badTiers++;
}
ok(badTiers === 0, '洗牌不丢选项/不改档位/不改文本', badTiers + ' 处不一致');
ok(Object.keys(orders).length > 1, '不同事件的选项顺序有变化',
  '仅 ' + Object.keys(orders).length + ' 种排法');
ok(sameAsTpl < N, '并非全部保持模板原序', sameAsTpl + '/' + N + ' 与原序相同');

/* ②：同 uid 确定性 */
var d1 = I.build(tpl, s1, 'det1');
var d2 = I.build(tpl, s1, 'det1');
ok(JSON.stringify(d1.opts) === JSON.stringify(d2.opts), '同 seed 同 uid 两次 build 顺序一致');

/* ④：不同 seed 顺序不同（统计意义：至少有一个 uid 的排法不同） */
var s2 = ST.rt.engine.newRun(777001, {});
var diff = false;
for (i = 0; i < 12 && !diff; i++) {
  var ia = I.build(tpl, s1, 'x' + i).opts.map(function (o) { return o.tier; }).join(',');
  var ib = I.build(tpl, s2, 'x' + i).opts.map(function (o) { return o.tier; }).join(',');
  if (ia !== ib) diff = true;
}
ok(diff, '不同 seed 下选项顺序会变');

console.log('\n合计：' + pass + ' PASS / ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
