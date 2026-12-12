'use strict';
/* ============================================================================
 * platform/scripts/build-vendor.js —— 构建并入库第三方前端产物（仅开发期）
 * ----------------------------------------------------------------------------
 * 产物（全部随仓库入库；运行时零依赖、零网络，index.html 仍可双击打开）：
 *   L4-view/vendor/material.js             官方 @material/web 组件包（IIFE + DOM 守卫）
 *   L4-view/vendor/icons.js                官方 Material Symbols 图标按需子集（内联 SVG 字符串）
 *   L4-view/vendor/fonts.css               Roboto 拉丁子集 400/500/700（base64 内嵌）
 *   L4-view/vendor/THIRD-PARTY-NOTICES.md  实际被打进产物的第三方许可全文
 *
 * 用法：
 *   npm ci && node platform/scripts/build-vendor.js
 *   仓库在网络盘 / 只读盘时，把工具链放在仓库外：
 *   SHITU_TOOLCHAIN=/abs/path/to/node_modules node platform/scripts/build-vendor.js
 *
 * 为什么产物要「入库」：游戏是 file:// 直开的离线单机，没有打包服务器；
 * 产物入库后，任何机器克隆即可玩，只有改第三方依赖时才需要重跑本脚本。
 * ========================================================================== */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
/* SHITU_OUT_DIR：check-build.js 用它把产物重建到临时目录再做逐字节比对。 */
const OUT = process.env.SHITU_OUT_DIR ? path.resolve(process.env.SHITU_OUT_DIR) : path.join(ROOT, 'L4-view', 'vendor');
const ENTRY = path.join(ROOT, 'platform', 'vendor', 'material-entry.js');
const ICONS = require('../vendor/icons.json');

/* 工具链目录：默认仓库 node_modules；SHITU_TOOLCHAIN 可指向外部目录。 */
const TOOLCHAIN = path.resolve(process.env.SHITU_TOOLCHAIN || path.join(ROOT, 'node_modules'));
const tool = name => require(path.join(TOOLCHAIN, name));
const toolFile = (...p) => path.join(TOOLCHAIN, ...p);

/* 产物语法目标：与两端 WebView 的最低 Chromium 对齐（es2020 ≈ Chromium 80）。 */
const TARGET = ['es2020'];

function pkgVersion(name) {
  return JSON.parse(fs.readFileSync(toolFile(name, 'package.json'), 'utf8')).version;
}

function rel(p) { return path.relative(ROOT, p).split(path.sep).join('/'); }

/* -------------------------------------------------------------------------- */
/* 1. 官方 Material Web 组件包                                                  */
/* -------------------------------------------------------------------------- */
async function buildMaterial() {
  const esbuild = tool('esbuild');
  const result = await esbuild.build({
    entryPoints: [ENTRY],
    bundle: true,
    format: 'iife',
    globalName: 'STMaterial',
    minify: true,
    write: false,
    target: TARGET,
    charset: 'utf8',
    legalComments: 'eof',     // 保留各文件 @license 版权声明，移到文件末尾
    nodePaths: [TOOLCHAIN],
    metafile: true,
    logLevel: 'warning'
  });
  const js = result.outputFiles[0].text;
  const inputs = Object.keys(result.metafile.inputs);

  /* 实际被打进产物的包（按 node_modules/<包名> 归并），用于许可清单。 */
  const packages = new Map();
  for (const input of inputs) {
    const norm = input.split(path.sep).join('/');
    const m = norm.match(/(?:^|\/)node_modules\/((?:@[^/]+\/)?[^/]+)\//);
    if (m) {
      if (!packages.has(m[1])) packages.set(m[1], []);
      packages.get(m[1]).push(norm);
    }
  }
  const entrySrc = fs.readFileSync(ENTRY, 'utf8');
  const declared = (entrySrc.match(/'md-[a-z0-9-]+'/g) || []).map(s => s.slice(1, -1));
  const uniq = Array.from(new Set(declared));
  for (const tag of uniq) {
    if (!js.includes("'" + tag + "'") && !js.includes('"' + tag + '"')) {
      throw new Error('组件标签未出现在产物中（导入路径或标签名有误）：' + tag);
    }
  }

  const mw = pkgVersion('@material/web');
  const banner = [
    '/*! 仕途人生 · Material Web 组件包（生成物，勿手改）',
    ' * 源：platform/vendor/material-entry.js · 构建：platform/scripts/build-vendor.js',
    ' * @material/web ' + mw + '（Apache-2.0）· 许可全文见 L4-view/vendor/THIRD-PARTY-NOTICES.md',
    ' * 运行时零依赖：经典脚本，file:// 可直接加载；无 DOM 环境（Node 跑批/探针沙箱）下整体不执行。',
    ' * tags: ' + uniq.join(','),
    ' */',
    ''
  ].join('\n');

  /* DOM 守卫：Node 侧加载器（_dev/_loadbrowser.js、platform/tests/independent-probe.js）
   * 会按 index.html 顺序把全部脚本跑一遍。没有真实 DOM 时 Lit 无法定义自定义元素，
   * 这里直接返回，既不报错也不产生副作用。 */
  const guard = [
    '(function (g) {',
    "  'use strict';",
    "  if (typeof g.customElements !== 'object' || typeof g.HTMLElement !== 'function' ||",
    "      typeof g.ShadowRoot !== 'function' || typeof g.CSSStyleSheet !== 'function' ||",
    "      !g.document || typeof g.document.createElement !== 'function') return;",
    ''
  ].join('\n');
  const tail = [
    '',
    '  g.ST_MATERIAL = STMaterial;',
    "})(typeof window !== 'undefined' ? window : globalThis);",
    ''
  ].join('\n');

  const out = banner + guard + js + tail;
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'material.js'), out, 'utf8');
  return { bytes: Buffer.byteLength(out), tags: uniq, packages: packages, inputs: inputs };
}

/* -------------------------------------------------------------------------- */
/* 2. 官方 Material Symbols 图标子集                                            */
/* -------------------------------------------------------------------------- */
/* 官方包给的是 <svg width="48" height="48" viewBox="0 -960 960 960"> 原始导出：
 * 去掉固定宽高（交给 CSS / md-icon 的 ::slotted(*) 撑满），颜色改走 currentColor，
 * 并补 aria-hidden —— 图标是装饰性内容，读屏不念路径。 */
function inlineSvg(svg) {
  return svg
    .replace(/\s+xmlns="[^"]*"/, '')
    .replace(/\s+width="[^"]*"/, '')
    .replace(/\s+height="[^"]*"/, '')
    .replace(/<svg\s+/, '<svg aria-hidden="true" focusable="false" fill="currentColor" ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildIcons() {
  const src = ICONS.source;
  const style = ICONS.style || 'outlined';
  const base = toolFile(...src.split('/'), style);
  const fillSet = new Set(ICONS.fill || []);
  const missing = [];
  const table = { outlined: {}, fill: {} };
  let count = 0;
  for (const name of ICONS.names) {
    /* 官方包同一目录里放两套：<name>.svg（线框）与 <name>-fill.svg（实心）。 */
    const jobs = [['outlined', name + '.svg']];
    if (fillSet.has(name)) jobs.push(['fill', name + '-fill.svg']);
    for (const [w, file] of jobs) {
      const f = path.join(base, file);
      if (!fs.existsSync(f)) { missing.push(style + '/' + file); continue; }
      table[w][name] = inlineSvg(fs.readFileSync(f, 'utf8'));
      count++;
    }
  }
  if (missing.length) throw new Error('Material Symbols 图标不存在：' + missing.join(', '));

  const ver = pkgVersion(src);
  const body = [
    '/*! 仕途人生 · Material Symbols 图标子集（生成物，勿手改）',
    ' * 源：platform/vendor/icons.json · ' + src + ' ' + ver + '（Apache-2.0，' + style + ' 400）',
    ' * 许可全文见 L4-view/vendor/THIRD-PARTY-NOTICES.md',
    ' * names: ' + ICONS.names.join(','),
    ' */',
    "(function (g) {",
    "  'use strict';",
    '  var I = g.ST_ICONS = g.ST_ICONS || {};',
    '  I.outlined = ' + JSON.stringify(table.outlined) + ';',
    '  I.fill = ' + JSON.stringify(table.fill) + ';',
    '  /* 取一个图标的 SVG 字符串；weight 省略或非 fill 时取线框。找不到返回空串，',
    '   * 调用方拿不到图标时就不插 DOM，不会渲染出半截标签。 */',
    "  I.svg = function (name, weight) {",
    "    var t = weight === 'fill' ? I.fill : I.outlined;",
    '    return (t && t[name]) || "";',
    '  };',
    '  I.meta = ' + JSON.stringify({ source: src + '@' + ver, style: style, license: 'Apache-2.0', count: count }) + ';',
    "})(typeof window !== 'undefined' ? window : globalThis);",
    ''
  ];
  const out = body.join('\n');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'icons.js'), out, 'utf8');
  return { bytes: Buffer.byteLength(out), count: count };
}

/* -------------------------------------------------------------------------- */
/* 3. Roboto 拉丁子集（base64 内嵌，规避 file:// 下 WebView 的字体跨域限制）      */
/* -------------------------------------------------------------------------- */
function buildFonts() {
  const dir = toolFile('@fontsource', 'roboto', 'files');
  const faces = [
    [400, 'roboto-latin-400-normal.woff2'],
    [500, 'roboto-latin-500-normal.woff2'],
    [700, 'roboto-latin-700-normal.woff2']
  ];
  const ver = pkgVersion('@fontsource/roboto');
  const lines = [
    '/*! 仕途人生 · Roboto 拉丁子集（生成物，勿手改）',
    ' * 源：@fontsource/roboto ' + ver + '（字体 OFL-1.1）· 许可全文见 L4-view/vendor/THIRD-PARTY-NOTICES.md',
    ' * 只含拉丁字母与数字：中文走系统字体。base64 内嵌，file:// 与 WebView 都不依赖同源策略。',
    ' */'
  ];
  let raw = 0;
  for (const [weight, file] of faces) {
    const buf = fs.readFileSync(path.join(dir, file));
    raw += buf.length;
    lines.push('@font-face {');
    lines.push('  font-family: "Roboto";');
    lines.push('  font-style: normal;');
    lines.push('  font-weight: ' + weight + ';');
    lines.push('  font-display: swap;');
    lines.push('  src: url(data:font/woff2;base64,' + buf.toString('base64') + ') format("woff2");');
    lines.push('}');
  }
  lines.push('');
  const out = lines.join('\n');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'fonts.css'), out, 'utf8');
  return { bytes: Buffer.byteLength(out), raw: raw };
}

/* -------------------------------------------------------------------------- */
/* 4. 第三方许可清单：只列真正进入产物的包                                      */
/* -------------------------------------------------------------------------- */
const LICENSE_NAMES = ['LICENSE', 'LICENSE.txt', 'LICENSE.md', 'LICENSE-MIT', 'LICENSE-APACHE', 'license', 'license.md'];

function readLicense(pkg) {
  for (const n of LICENSE_NAMES) {
    const f = toolFile(pkg, n);
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return fs.readFileSync(f, 'utf8').trim();
  }
  return null;
}

function buildNotices(extraPkgs) {
  const all = new Set(extraPkgs);
  [ICONS.source, '@fontsource/roboto'].forEach(p => all.add(p));
  const parts = [
    '# 第三方许可清单（生成物）',
    '',
    '由 `platform/scripts/build-vendor.js` 生成，只收录**实际进入 `L4-view/vendor/` 产物**的第三方包。',
    '重跑构建会刷新本文件。',
    ''
  ];
  const missing = [];
  for (const pkg of Array.from(all).sort()) {
    let meta;
    try { meta = JSON.parse(fs.readFileSync(toolFile(pkg, 'package.json'), 'utf8')); }
    catch (e) { continue; }
    const lic = readLicense(pkg);
    parts.push('## ' + pkg + ' ' + meta.version + '（' + (meta.license || '见许可全文') + '）');
    parts.push('');
    if (lic) parts.push(lic); else missing.push(pkg);
    parts.push('');
  }
  if (missing.length) {
    parts.push('> 以下包在 node_modules 中未找到许可文件，需人工补录：' + missing.join('、'));
    parts.push('');
  }
  fs.writeFileSync(path.join(OUT, 'THIRD-PARTY-NOTICES.md'), parts.join('\n'), 'utf8');
  return { packages: all.size, missing: missing };
}

/* -------------------------------------------------------------------------- */
(async function main() {
  if (!fs.existsSync(toolFile('esbuild', 'package.json'))) {
    console.error('未找到构建工具链：' + TOOLCHAIN);
    console.error('请先在仓库根执行 npm ci，或用 SHITU_TOOLCHAIN 指向外部 node_modules。');
    process.exit(2);
  }
  const mat = await buildMaterial();
  const icons = buildIcons();
  const fonts = buildFonts();
  const notices = buildNotices(mat.packages.keys());

  const kb = n => (n / 1024).toFixed(1) + ' KB';
  console.log('== 构建第三方产物 ==');
  console.log('  工具链        : ' + TOOLCHAIN);
  console.log('  ' + rel(path.join(OUT, 'material.js')) + '  ' + kb(mat.bytes) +
    '（' + mat.tags.length + ' 个组件，' + mat.packages.size + ' 个包）');
  console.log('  ' + rel(path.join(OUT, 'icons.js')) + '     ' + kb(icons.bytes) + '（' + icons.count + ' 个图标）');
  console.log('  ' + rel(path.join(OUT, 'fonts.css')) + '    ' + kb(fonts.bytes) + '（原始 ' + kb(fonts.raw) + '）');
  console.log('  ' + rel(path.join(OUT, 'THIRD-PARTY-NOTICES.md')) + '  ' + notices.packages + ' 个包' +
    (notices.missing.length ? '，缺许可文件：' + notices.missing.join('、') : ''));
  if (notices.missing.length) process.exitCode = 1;
})().catch(e => {
  console.error('构建失败：' + (e && e.message || e));
  process.exit(1);
});
