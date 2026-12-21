#!/usr/bin/env node
/* css-coverage.js —— 呈现层类名契约断言（2026-12-21 从零重写后更新）
 *
 * 断言：
 *  1. JS 实际输出的每个类名，在 app.css/ui.css 里有样式定义，
 *     或在下面白名单里写明「为什么有意无样式」；
 *  2. CSS 里定义的每个类名，JS（全仓一等 JS 的字符串字面量）确实会输出，
 *     或属于动态后缀族（'tone-' + 值 这类拼接）——防死类回潮；
 *  3. 无 content-visibility、无入场动画 keyframes（真机重影根源）；
 *  4. grid-template-columns 的 fr 列一律 minmax(0, …)，防子项撑爆。
 *
 * 用法：node _dev/css-coverage.js（失败退出码 1）
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

/* 有意无样式的 JS 类名：值 = 原因。新增无样式类必须在这里登记。 */
const WHITELIST = {
  // 列容器：样式挂在 .col（display:contents）上，三列名只是 JS 分块标记
  'col-l': '由 .col 统一 display:contents', 'col-c': '由 .col 统一 display:contents',
  'col-r': '由 .col 统一 display:contents',
  // 按钮形态标记：视觉由 .btn.primary/.tonal 等组合类决定
  'primary': 'mkBtn 形态标记', 'tonal': 'mkBtn 形态标记',
  // 内联 style.cssText 已给全样式，类名只作结构标记
  'card-soft': '内联样式', 'doc-notice': '内联样式', 'doc-to': '内联样式',
  'kv-row': '内联样式', 'sec-t': '内联样式', 'unit': '内联样式',
  'evc-result': '内联样式',
  // 结构包裹：自身不排版，子元素各有样式
  'offer-block': '复用 .inc-bar', 'review-block': '复用 .inc-bar',
  'stock': '复用 .sd-cell', 'offer-contest': '结构包裹，继承正文',
  // 密度/形态标记：视觉由组合的基类决定，标记只供 JS/验收定位
  'archive-compact': '密度标记', 'hero-compact': '密度标记',
  'personal-compact': '密度标记', 'promo-compact': '密度标记',
  'status-compact': '密度标记', 'mobile-action': '形态标记',
  'promo-sheet': '抽屉标记，样式走 .cfg-sheet', 'health-cell': '格标记，样式走 .ledger-cell',
  'ft-lead': '结构包裹，子元素 .ft-k/.ft-v 有样式',
  'ui-meter': '结构包裹，子元素 .ui-meter-hd/-track 有样式',
  'form-': '动态拼接 form-popup/half/full 的前缀残片',
  'offer-contest-line': '结构包裹，继承正文', 'settlement': '结构包裹',
  'ending-timeline': '结构包裹，行样式在 .ending-tl-row',
  'punish-records': '结构包裹',
};
/* 动态拼接的类名族：'tone-' + tone 等，前缀本身不是类名 */
const DYNAMIC_PREFIXES = ['tone-', 'chip-', 'pos-', 'sig-', 'status-'];

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '_dev', 'vendor', 'assets', 'platform', '.git'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.js')) out.push(p);
  }
  return out;
}

/* JS 严格位置的类名：h(tag, cls) 第二参、className、classList、querySelector、class="" */
function jsClasses() {
  const found = new Set();
  const files = ['L4-view/app.js', 'L4-view/view-events.js', 'L4-view/ui.js',
    'L4-view/ambient.js', 'boot.js', 'index.html'].map(f => path.join(ROOT, f));
  const add = s => s.split(/\s+/).forEach(t => {
    if (/^-?[A-Za-z_][A-Za-z0-9_-]*$/.test(t)) found.add(t);
  });
  for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    for (const m of src.matchAll(/\bh\(\s*'[a-z][a-z0-9-]*'\s*,\s*((?:'[^']*'\s*(?:\+\s*)?)+)/g))
      for (const lit of m[1].matchAll(/'([^']*)'/g)) add(lit[1]);
    for (const m of src.matchAll(/\bicoEl\(\s*'([^']+)'/g)) add(m[1]);
    for (const m of src.matchAll(/className\s*=\s*((?:'[^']*'\s*(?:\+\s*)?)+)/g))
      for (const lit of m[1].matchAll(/'([^']*)'/g)) add(lit[1]);
    for (const m of src.matchAll(/className\s*:\s*'([^']+)'/g)) add(m[1]);
    for (const m of src.matchAll(/classList\.(?:add|remove|toggle|contains)\(\s*'([^']+)'/g)) add(m[1]);
    for (const m of src.matchAll(/(?:querySelectorAll|querySelector|closest|matches)\(\s*'([^']+)'/g))
      for (const c of m[1].matchAll(/\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g)) found.add(c[1]);
    for (const m of src.matchAll(/class="([^"]+)"/g)) add(m[1]);
  }
  return found;
}

/* 全仓一等 JS 的字符串字面量词元（类名也可能经数据表/变量输出，如 SOURCE_META 的 cls） */
function literalTokens() {
  const toks = new Set();
  for (const f of walk(ROOT, [])) {
    const src = fs.readFileSync(f, 'utf8');
    for (const m of src.matchAll(/'([^'\n]*)'|"([^"\n]*)"/g)) {
      const lit = m[1] !== undefined ? m[1] : m[2];
      for (const t of lit.split(/\s+/)) {
        const c = t.replace(/^[.,;:()[\]{}]+|[.,;:()[\]{}]+$/g, '');
        if (/^-?[A-Za-z_][A-Za-z0-9_-]*$/.test(c)) toks.add(c);
      }
    }
  }
  return toks;
}

function cssClasses(css) {
  const noComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const found = new Set();
  for (const m of noComments.matchAll(/([^{}]+)\{/g)) {
    const sel = m[1].replace(/\[[^\]]*\]/g, '').replace(/"[^"]*"|'[^']*'/g, '');
    for (const c of sel.matchAll(/\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g)) found.add(c[1]);
  }
  return found;
}

const css = ['app.css', 'ui.css'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
const cssSet = cssClasses(css);
const jsSet = jsClasses();
const litSet = literalTokens();
let fail = 0;

const uncovered = [...jsSet].filter(c =>
  !cssSet.has(c) && !(c in WHITELIST) && !DYNAMIC_PREFIXES.includes(c)).sort();
console.log(`JS 类名 ${jsSet.size} 个，CSS 定义 ${cssSet.size} 个，白名单 ${Object.keys(WHITELIST).length} 个`);
if (uncovered.length) {
  fail = 1;
  console.log('✗ JS 输出但无样式且未登记白名单:', uncovered.join(', '));
} else {
  console.log(`✓ JS 类名覆盖率 100%（${[...jsSet].filter(c => cssSet.has(c)).length} 个有样式，其余白名单/动态族）`);
}

const dead = [...cssSet].filter(c =>
  !litSet.has(c) && !DYNAMIC_PREFIXES.some(p => c.startsWith(p))).sort();
if (dead.length) {
  fail = 1;
  console.log('✗ CSS 死类（JS 从不输出）:', dead.join(', '));
} else {
  console.log('✓ CSS 无死类');
}

/* 轻动画纪律（2026-12-21 wang 要动画）：transition 只许 transform/opacity/
 * background-color/border-color/color，时长 ≤260ms（办结高亮 animation 例外
 * ≤600ms）；禁 will-change/半透明遮罩式整层动画，防重影复发。 */
const trans = [...css.matchAll(/transition:\s*([^;}]+)/g)].map(m => m[1]);
const badTrans = trans.filter(v => {
  const t = v.trim();
  if (t === 'none !important') return false;
  /* 量表填充 width 过渡（稿面额度条 .35s）：只许单独 width 且 ≤320ms，
   * 作用域由 render-parity-validation 限定在 5px 量表填充选择器。 */
  if (/^width\s+\d+ms\b/.test(t))
    return [...t.matchAll(/(\d+)ms/g)].some(m => +m[1] > 320);
  return !/^(transform|opacity|background-color|border-color|color|visibility)\b/.test(t)
    || t.split(',').some(part => !/^\s*(transform|opacity|background-color|border-color|color|visibility)\b/.test(part)
      || [...part.matchAll(/(\d+)ms/g)].some(m => +m[1] > 260));
});
if (badTrans.length) { fail = 1; console.log('✗ transition 越界:', badTrans.join(' | ')); }
else console.log('✓ transition 仅 transform/opacity/颜色 ≤260ms（量表 width ≤320ms 例外）（' + trans.length + ' 处）');
if (/will-change\s*:/.test(css)) { fail = 1; console.log('✗ 出现 will-change'); }
else console.log('✓ 无 will-change');
if (/content-visibility\s*:/.test(css)) { fail = 1; console.log('✗ 出现 content-visibility'); }
else console.log('✓ 无 content-visibility');

const keyframes = [...css.matchAll(/@keyframes\s+([a-z-]+)/g)].map(m => m[1]);
const allowedKf = ['st-rise', 'st-pop', 'st-sheet-up', 'st-sheet-down', 'st-pop-out', 'st-rise-out', 'st-expand', 'st-done', 'undo-in']; // 轻动画白名单：transform/opacity/背景色
const badKf = keyframes.filter(k => !allowedKf.includes(k));
if (badKf.length) { fail = 1; console.log('✗ 非闪标 keyframes:', badKf.join(', ')); }
else console.log('✓ keyframes 仅轻动画白名单（' + keyframes.join(',') + '）');

function stripMinmax(v) {
  let out = '', i = 0;
  while (i < v.length) {
    if (v.startsWith('minmax(', i)) {
      let d = 0;
      while (i < v.length) { if (v[i] === '(') d++; else if (v[i] === ')' && --d === 0) { i++; break; } i++; }
    } else out += v[i++];
  }
  return out;
}
const badGrid = [...css.matchAll(/grid-template-columns:\s*([^;}]+)/g)]
  .map(m => m[1].trim())
  .filter(v => /(^|[\s(])\d*\.?\d+fr/.test(stripMinmax(v)));
if (badGrid.length) { fail = 1; console.log('✗ grid fr 列未用 minmax(0,…):', badGrid.join(' | ')); }
else console.log('✓ grid fr 列全部 minmax(0,…)');

process.exit(fail);
