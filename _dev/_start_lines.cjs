'use strict';
/* 扫开局部门条线分布，找 gov 条线开局种子 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, I = ST.svc.inst;
var seen = {};
for (var seed = 20261214; seed < 20261214 + 40; seed++) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  var line = I.lineOf(s);
  var key = line + '|' + (s.post.deptName || '');
  seen[key] = (seen[key] || 0) + 1;
}
Object.keys(seen).sort().forEach(function (k) { console.log(k + ' x' + seen[k]); });
