'use strict';
/* 入口卡可选性探针：lv 提到 5+ 后 pickable 为何仍为 0 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, I = ST.svc.inst, P = ST.svc.pool;
var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
/* 直接把职级抬到处级，观察入口卡可选性 */
s.lv = 6; s.post.lv = 6;
var tpls = ST.content.templates;
var entries = tpls.filter(P.isEntryTpl);
console.log('入口卡总数=' + entries.length);
var pickable = I.pickable(s, entries);
console.log('lv=6 时可选入口卡=' + pickable.length);
if (pickable.length) {
  pickable.slice(0, 5).forEach(function (t) {
    console.log('  可选: ' + t.id + ' line=' + t.line + ' phase=' + t.phase);
  });
}
/* 逐张失败原因采样 */
var reasons = {};
entries.slice(0, 72).forEach(function (t) {
  var line = I.lineOf(s);
  var why = t.line !== line ? 'line不匹配(' + t.line + '≠' + line + ')'
    : I.gateOf(s.lv).indexOf(t.phase) < 0 ? 'phase闸门'
    : '其他';
  reasons[why] = (reasons[why] || 0) + 1;
});
console.log('失败原因分布=' + JSON.stringify(reasons));
console.log('玩家line=' + I.lineOf(s) + ' gate=' + JSON.stringify(I.gateOf(6)));
