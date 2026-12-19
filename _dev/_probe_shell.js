'use strict';
/* ============================================================================
 * _dev/_probe_shell.js —— M2 新壳探针（headless 可测部分）
 * ----------------------------------------------------------------------------
 * 守：① index.html 全序加载无坏文件（shell/pages/css 均就位）
 *     ② 回退开关默认关闭、读写正确（localStorage 不可用时安全降级）
 *     ③ 五页签注册表顺序正确（施政/同僚/事项/履历/资产）
 *     ④ 施政页模块已注册、vm 投影可用
 * DOM 渲染部分由 uicheck 冒烟覆盖。跑：node _dev/_probe_shell.js
 * ========================================================================== */
var loaded = require('./_loadbrowser.js')();
var ST = loaded.ST, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 加载健全');
var realBad = loaded.bad.filter(function (x) { return !/boot\.js: document is not defined/.test(x); });
chk(realBad.length === 0, 'index.html 全序加载无坏文件' + (realBad.length ? '：' + realBad.join(' | ') : ''));
chk(!!ST.view.shell, 'shell.js 已加载（ST.view.shell 就位）');
chk(!!ST.view.pages && !!ST.view.pages.govern, 'pages/govern.js 已加载（施政页注册）');
chk(!!ST.view.vm && !!ST.view.vm.govern, 'vm 投影层已加载');

console.log('[B] 回退开关（默认旧 UI，读写往返）');
/* 先关闭确保干净起点；开启→读回 true→关闭→读回 false。headless 可能有 localStorage polyfill。 */
ST.view.shell.setEnabled(false);
chk(ST.view.shell.enabled() === false, '默认关闭（走旧 UI）');
var okSet = ST.view.shell.setEnabled(true);
chk(okSet === true && ST.view.shell.enabled() === true, '开启后读回 true（切到新壳）');
ST.view.shell.setEnabled(false);
chk(ST.view.shell.enabled() === false, '关闭后读回 false（切回旧 UI）');

console.log('[C] 五页签注册表');
var T = ST.view.shell.TABS;
chk(T.length === 5, '五页签数量 = 5');
chk(T.map(function (t) { return t.key; }).join(',') === 'govern,people,matter,archive,asset',
  '页签顺序符合真源：' + T.map(function (t) { return t.name; }).join('/'));

console.log('[D] 施政页投影可用');
var E = ST.rt.engine, s = E.newRun(2026, {});
var g = ST.view.vm.govern(s);
chk(!!g && !!g.identity && !!g.status && !!g.slots, 'govern 投影含身份/状态/名额');
chk(typeof ST.view.shell.state === 'function' && typeof ST.view.shell.mount === 'function',
  'shell 导出 mount/state 接口');

console.log(bad ? 'SHELL PROBE FAIL ' + bad : 'SHELL PROBE PASS');
process.exit(bad ? 1 : 0);
