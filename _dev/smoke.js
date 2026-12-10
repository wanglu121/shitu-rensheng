#!/usr/bin/env node
/* _dev/smoke.js —— 无 DOM 冒烟：真实装载、短程推进与同种子重放。
 * 用法: node _dev/smoke.js [seed] [局数] [--months=12] [--career] [--load-only]
 * 默认 3 局各推进 12 个月；--career 才验证完整生涯结束。
 */
'use strict';
/* 唯一装载清单是 index.html；新增服务与内容不再另维护一份手写列表。 */
var ST = require('./_loadall')();
var E = ST.rt.engine;
var args = process.argv.slice(2), positional = args.filter(function (a) { return a.indexOf('--') !== 0; });
var seed = parseInt(positional[0] || '20261031', 10) >>> 0;
var runs = parseInt(positional[1] || '3', 10);
if (!Number.isInteger(runs) || runs < 1) throw new Error('局数必须为正整数');
var career = args.indexOf('--career') >= 0;
var duration = args.filter(function (a) { return /^--months=/.test(a); })[0];
var months = career ? 1200 : duration ? Number(duration.slice(9)) : 12;
if (!Number.isInteger(months) || months < 1 || months > 1200) throw new Error('月份必须为 1–1200 的整数');
var sum = ST.cfg.summary(), lint = ST.svc.template.checkAll(ST.content.all());
if (!sum.allOK || lint.errors.length) {
  console.error('装载自检失败', sum.rows.filter(function (r) { return !r.ok; }), lint.errors);
  process.exit(1);
}
if (args.indexOf('--load-only') >= 0) {
  console.log('PASS：真实脚本全部加载；配置 ' + sum.pass + '/' + sum.total + '；内容契约 ' + lint.errors.length + ' 个错误');
  process.exit(0);
}

var errors = [];

function checkAttrs(s, tag) {
  ST.model.ATTRS.forEach(function (a) {
    var v = s.attrs[a.key];
    if (typeof v !== 'number' || !isFinite(v)) errors.push(tag + ' ' + a.key + ' 非数字');
    else if (v < a.min) errors.push(tag + ' ' + a.key + '=' + v + ' 低于下限 ' + a.min);
    else if (v > a.max) errors.push(tag + ' ' + a.key + '=' + v + ' 超过上限 ' + a.max);
  });
}

function playOne(sd) {
  var s = E.newRun(sd);
  ST.svc.entry.accept(s);
  var guard = 0;
  while (!s.over && guard++ < months) {
    if (s.pendingReview) ST.svc.punish.resolveReview(s, 'full');
    if (s.pendingOffer && !s.over) E.resolvePending(s, 'best');
    if (s.over) break;
    var before = s.date.y * 12 + s.date.m;
    E.nextMonth(s);
    var after = s.date.y * 12 + s.date.m;
    if (after < before || after > before + 1 || !s.over && after === before)
      errors.push('月推进不单调: ' + before + ' -> ' + after);
    checkAttrs(s, 'seed=' + sd + ' y=' + s.date.y);
  }
  if (career && !s.over) errors.push('seed=' + sd + ' 跑了 ' + months + ' 个月仍未结束');
  return s;
}

/* 复现性：同 seed 两次应完全一致 */
function fingerprint(s) {
  return JSON.stringify({ name:s.name,age:s.age,lv:s.lv,post:s.post,attrs:s.attrs,
    panels:s.panels,date:s.date,rng:s.rng,over:s.over });
}

var ages = [], names = {}, endings = {};
for (var i = 0; i < runs; i++) {
  var sd = (seed + i * 7919) >>> 0;
  var a = playOne(sd);
  ages.push(a.age);
  names[a.name] = 1;
  var k = (a.over && a.over.ending && a.over.ending.name) || '未结束';
  endings[k] = (endings[k] || 0) + 1;

  if (i < 5) {
    var b = playOne(sd);
    if (fingerprint(a) !== fingerprint(b)) {
      errors.push('seed=' + sd + ' 不可复现：' + fingerprint(a) + ' vs ' + fingerprint(b));
    }
  }
}

console.log('');
console.log('冒烟测试 · ' + runs + ' 局');
console.log('='.repeat(60));
console.log('  配置自检   ' + sum.pass + ' / ' + sum.total + (sum.allOK ? ' 全绿' : ' 有失败项'));
console.log('  检查范围   ' + (career ? '完整生涯' : '每局 ' + months + ' 个月'));
console.log('  检查年龄   ' + ages.join(', '));
console.log('  不同姓名   ' + Object.keys(names).length + ' 个');
console.log('  结局分布   ' + JSON.stringify(endings));
console.log('='.repeat(60));
if (errors.length) {
  console.log('  ❌ ' + errors.length + ' 个问题：');
  errors.slice(0, 12).forEach(function (e) { console.log('     ' + e); });
  process.exit(1);
} else {
  console.log('  ✅ 无异常');
}
