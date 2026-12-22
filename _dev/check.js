#!/usr/bin/env node
/* _dev/check.js —— 在 Node 里加载全部 L0 配置并跑自检
 * 用法:  node _dev/check.js
 * 退出码: 0 全绿 / 1 有失败项
 * 说明: 用 require 逐个加载配置模块（模块内已用 global 兜底），不依赖浏览器。
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');

global.window = global; // 配置模块里的 window 兜底

/* 2026-12-23 引擎重写后对齐：settle/scale/slot/matrix/chain/perf/doc/fitness
 * 八个配置模块随旧供给引擎一并退役（L0-config 现存 17 个文件）。
 * 清单改成「现存即应加载」，少一个就红——避免以后再攒出僵尸配置。 */
var ORDER = [
  'index', 'calendar', 'ranks', 'panel', 'score', 'posts', 'move', 'powers',
  'salary', 'econ', 'ending', 'asset', 'effect',
  /* 以下不进 MANIFEST（无 _check 自检项），但同属 L0 配置层，必须能加载 */
  'deptprofiles', 'expense', 'institutions', 'institution-data'
];

var loaded = [], missing = [];
ORDER.forEach(function (n) {
  var p = path.join(ROOT, 'L0-config', n + '.js');
  try {
    require(p);
    loaded.push(n);
  } catch (e) {
    missing.push(n + '  (' + (e.code === 'MODULE_NOT_FOUND' ? '文件不存在' : e.message) + ')');
  }
});

var ST = global.ST || {};
if (!ST.cfg || !ST.cfg.check) {
  console.log('[FATAL] L0-config/index.js 未正确加载');
  process.exit(1);
}

var res = ST.cfg.summary();
var pad = function (s, n) { s = String(s); while (s.length < n) s += ' '; return s; };

console.log('');
console.log('仕途人生 · L0 配置自检');
console.log('='.repeat(72));
res.rows.forEach(function (r) {
  console.log((r.ok ? '  ✅ ' : '  ❌ ') + pad(r.name, 12) + pad(r.key, 9) + (r.ok ? '' : r.msg));
});
console.log('='.repeat(72));
console.log('  ' + res.pass + ' / ' + res.total + ' 通过   ' + (res.allOK ? '配置全绿' : '存在失败项'));
if (missing.length) {
  console.log('  未加载: ' + missing.join('; '));
}
console.log('');
process.exit(res.allOK && !missing.length ? 0 : 1);
