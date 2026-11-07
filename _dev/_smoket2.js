#!/usr/bin/env node
/* _dev/smoke.js —— 无 DOM 冒烟测试：把 L0–L3 与 L5 加载起来，跑一局到退休
 * 用法: node _dev/smoke.js [seed] [局数]
 * 检查：属性不越界、月推进单调、到龄必结束、同 seed 可复现
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;

function load(rel) { require(path.join(ROOT, rel)); }

['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L5-content/names.js');
load('L2-services/template.js'); load('L2-services/instantiate.js'); load('L2-services/pool.js'); load('L2-services/generate.js'); load('L2-services/project.js'); load('L2-services/apply.js'); load('L2-services/panel.js'); load('L5-content/lines/index.js'); load('L5-content/lines/gov.js',
 'L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');

var ST = global.ST;
var E = ST.rt.engine;
var seed = parseInt(process.argv[2] || '20261031', 10) >>> 0;
var runs = parseInt(process.argv[3] || '30', 10);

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
  var guard = 0;
  while (!s.over && guard++ < 1200) {
    var before = s.date.y * 12 + s.date.m;
    var _t1 = Date.now();
    E.nextMonth(s);
    var _d1 = Date.now() - _t1;
    var after = s.date.y * 12 + s.date.m;
    if (_d1 > 100) console.log('    slow month ' + (guard-1) + ': nextMonth ' + _d1 + 'ms, pool ' + ((s.pool||[]).length));
    if (after - before !== 1) errors.push('月推进不单调: ' + before + ' -> ' + after);
    checkAttrs(s, 'seed=' + sd + ' y=' + s.date.y);
  }
  if (!s.over) errors.push('seed=' + sd + ' 跑了 ' + guard + ' 个月仍未结束');
  return s;
}

/* 复现性：同 seed 两次应完全一致 */
function fingerprint(s) {
  return [s.name, s.age, s.lv, Math.round(s.attrs.rep), Math.round(s.attrs.sub),
          Math.round(s.attrs.net), s.date.y, s.date.m, s.over && s.over.ending && s.over.ending.key].join('|');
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

var sum = ST.cfg && ST.cfg.summary ? ST.cfg.summary() : { pass: 0, total: 0 };
console.log('');
console.log('冒烟测试 · ' + runs + ' 局');
console.log('='.repeat(60));
console.log('  配置自检   ' + sum.pass + ' / ' + sum.total + (sum.allOK ? ' 全绿' : ' 有失败项'));
console.log('  退休年龄   ' + ages.join(', '));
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
