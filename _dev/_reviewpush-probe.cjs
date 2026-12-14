'use strict';
/* 探针：报主管(procedural)提高材料到位率；兜底句按环轮换；突变验证——
 * 把加成去掉后到位率必须显著回落（咬人）。 */
var assert = require('assert');
var loaded = require('./_loadbrowser.js')(), ST = loaded.ST;
var F = ST.content.scenarioFill, checks = 0;
function ok(v, m) { assert.ok(v, m); checks++; }

function makeFw(ring, decide, pending) {
  return { ring: ring, originUid: 'u' + ring,
    parent: { choice: { decide: decide, factResult: { pending: pending, caseFacts: {} } } } };
}
var s = { seed: 424242 };
function rates(decide, ring, n) {
  n = n || 4000; var hit = 0;
  for (var i = 0; i < n; i++) {
    var fw = makeFw(ring, decide, ['原件补核']);
    fw.originUid = 'u' + i;
    var r = F.review(fw, s);
    if (r.supplied.length) hit++;
  }
  return hit / n;
}
var base1 = rates('accomplish', 1), push1 = rates('procedural', 1);
var base2 = rates('accomplish', 2), push2 = rates('procedural', 2);
console.log('ring1 到位率 自行=%.3f 报主管=%.3f', base1, push1);
console.log('ring2 到位率 自行=%.3f 报主管=%.3f', base2, push2);
ok(push1 > base1 + 0.15, 'ring1 报主管应显著提高到位率');
ok(push2 > base2 + 0.1, 'ring2 报主管应显著提高到位率');
ok(Math.abs(base1 - 0.6) < 0.03 && Math.abs(base2 - 0.8) < 0.03, '自行跟进维持原概率');
/* 兜底句轮换：连续三环全落空时文案不重复 */
var texts = [];
for (var ring = 1; ring <= 3; ring++) {
  var fw = makeFw(ring, 'accomplish', []);
  fw.originUid = 'empty' + ring;
  texts.push(F.review(fw, s).body);
}
ok(texts[0] !== texts[1] && texts[1] !== texts[2], '兜底句按环轮换不重复');
ok(texts[0].indexOf('这次有了新消息：') === 0, '自行跟进保留原前缀');
/* 报主管前缀 */
var fwPush = makeFw(1, 'procedural', []);
fwPush.originUid = 'pushx';
ok(F.review(fwPush, s).body.indexOf('负责人过问之后') === 0, '报主管前缀生效');
console.log('探针通过，断言 %d 条', checks);
