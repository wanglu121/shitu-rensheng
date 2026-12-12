'use strict';
/* ============================================================================
 * platform/scripts/check-build.js —— 校验入库的生成物（仅开发期）
 * ----------------------------------------------------------------------------
 * 生成物（theme.css / L4-view/vendor/*）是随仓库入库的，所以必须能证明
 * 「入库的这份 = 用当前源重新构建出来的那份」，否则改了源忘了重建也不会有人发现。
 *
 * 两层校验：
 *   A. 静态契约（零依赖）：index.html 的引用形态与顺序、DOM 守卫、图标/组件清单、
 *      主题令牌完整性、theme.css 不含类选择器、敏感词红线。
 *   B. 同步校验（需要工具链）：把两个构建脚本重跑到临时目录，逐字节比对。
 *
 * 用法：
 *   node platform/scripts/check-build.js            静态 + 同步
 *   node platform/scripts/check-build.js --static   只做静态（无 node_modules 时用）
 * 退出码：0 通过 / 1 有失败项 / 2 缺工具链（仅同步校验需要）
 * ========================================================================== */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOLCHAIN = path.resolve(process.env.SHITU_TOOLCHAIN || path.join(ROOT, 'node_modules'));
const STATIC_ONLY = process.argv.indexOf('--static') >= 0;

const VENDOR = path.join(ROOT, 'L4-view', 'vendor');
const GENERATED = [
  ['theme.css', path.join(ROOT, 'theme.css')],
  ['material.js', path.join(VENDOR, 'material.js')],
  ['icons.js', path.join(VENDOR, 'icons.js')],
  ['fonts.css', path.join(VENDOR, 'fonts.css')],
  ['THIRD-PARTY-NOTICES.md', path.join(VENDOR, 'THIRD-PARTY-NOTICES.md')]
];

/* 官方 v0.192 的 49 个 sys 颜色角色（与 @material/web 编译产物里读的变量名一致）。 */
const COLOR_ROLES = [
  'background', 'on-background', 'surface', 'surface-dim', 'surface-bright',
  'surface-container-lowest', 'surface-container-low', 'surface-container',
  'surface-container-high', 'surface-container-highest', 'on-surface', 'on-surface-variant',
  'surface-variant', 'surface-tint', 'inverse-surface', 'inverse-on-surface', 'inverse-primary',
  'outline', 'outline-variant', 'shadow', 'scrim',
  'primary', 'on-primary', 'primary-container', 'on-primary-container',
  'primary-fixed', 'primary-fixed-dim', 'on-primary-fixed', 'on-primary-fixed-variant',
  'secondary', 'on-secondary', 'secondary-container', 'on-secondary-container',
  'secondary-fixed', 'secondary-fixed-dim', 'on-secondary-fixed', 'on-secondary-fixed-variant',
  'tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container',
  'tertiary-fixed', 'tertiary-fixed-dim', 'on-tertiary-fixed', 'on-tertiary-fixed-variant',
  'error', 'on-error', 'error-container', 'on-error-container'
];
const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
const SELF_BUILT_PREFIX = ['md-navigation-rail', 'md-sheet-bottom', 'md-snackbar', 'md-top-app-bar-small'];

const results = [];
function check(name, ok, detail) {
  results.push({ name: name, ok: !!ok, detail: detail || '' });
}
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

/* -------------------------------------------------------------------------- */
/* A. 静态契约                                                                 */
/* -------------------------------------------------------------------------- */
function staticChecks() {
  /* 1. index.html 引用形态与顺序 */
  let html = '';
  try { html = read('index.html'); } catch (e) { check('index.html 可读', false, String(e.message)); return; }

  const cssOrder = ['theme.css', 'app.css', 'ui.css', 'L4-view/vendor/fonts.css'];
  const cssPos = cssOrder.map(href => html.indexOf('href="' + href + '"'));
  check('样式引用顺序：theme → app → ui → fonts',
    cssPos.every((p, i) => p >= 0 && (i === 0 || p > cssPos[i - 1])),
    cssOrder.map((h, i) => h + '@' + cssPos[i]).join(' '));

  /* vendor 脚本标签必须能被 _dev/_loadbrowser.js 的
   * /<script\s+src="([^"]+)"\s*><\/script>/g 命中：不能带 type / defer / async 等属性。 */
  const loaderRe = /<script\s+src="([^"]+)"\s*><\/script>/g;
  const loaded = [];
  let m;
  while ((m = loaderRe.exec(html))) loaded.push(m[1]);
  const vendorScripts = ['L4-view/vendor/material.js', 'L4-view/vendor/icons.js'];
  const missingVendor = vendorScripts.filter(s => loaded.indexOf(s) < 0);
  check('vendor 脚本以无属性 <script src> 形式被加载器命中', missingVendor.length === 0,
    missingVendor.length ? '加载器看不到: ' + missingVendor.join(', ') : loaded.length + ' 个脚本全部命中');

  const firstL4 = loaded.findIndex(s => s.indexOf('L4-view/') === 0 && s.indexOf('L4-view/vendor/') !== 0);
  const lastVendor = Math.max.apply(null, vendorScripts.map(s => loaded.indexOf(s)));
  check('vendor 脚本排在 L4 视图层之前', firstL4 > 0 && lastVendor < firstL4,
    'vendor 末位 ' + lastVendor + ' / L4 首位 ' + firstL4);

  check('许可全文随包（<link rel="license">）',
    /<link\s+rel="license"\s+href="L4-view\/vendor\/THIRD-PARTY-NOTICES\.md">/.test(html));

  /* 2. material.js：DOM 守卫 + 组件清单 */
  let mat = '';
  try { mat = read('L4-view/vendor/material.js'); } catch (e) { check('material.js 可读', false, String(e.message)); mat = ''; }
  if (mat) {
    check('material.js 带 DOM 守卫（Node 侧加载不炸）',
      mat.indexOf("typeof g.customElements !== 'object'") > 0 && mat.indexOf('g.ST_MATERIAL = STMaterial') > 0);
    let entry = '';
    try { entry = read('platform/vendor/material-entry.js'); } catch (e) { entry = ''; }
    const declared = Array.from(new Set((entry.match(/'md-[a-z0-9-]+'/g) || []).map(s => s.slice(1, -1))));
    const banner = (mat.match(/^\/\*![\s\S]*?\*\//) || [''])[0];
    const tagsLine = (banner.match(/\* tags: (.*)/) || [])[1] || '';
    const bannerTags = tagsLine ? tagsLine.split(',') : [];
    const notInBanner = declared.filter(t => bannerTags.indexOf(t) < 0);
    const notInBundle = declared.filter(t => mat.indexOf("'" + t + "'") < 0 && mat.indexOf('"' + t + '"') < 0);
    check('组件清单：入口声明 = banner tags = 产物内实际标签',
      declared.length > 0 && notInBanner.length === 0 && notInBundle.length === 0,
      '声明 ' + declared.length + ' 个' +
      (notInBanner.length ? '；banner 缺: ' + notInBanner.join(',') : '') +
      (notInBundle.length ? '；产物缺: ' + notInBundle.join(',') : ''));
  }

  /* 3. icons.js：清单与表一致 */
  let icons = '';
  try { icons = read('L4-view/vendor/icons.js'); } catch (e) { check('icons.js 可读', false, String(e.message)); icons = ''; }
  if (icons) {
    let cfg = null;
    try { cfg = JSON.parse(read('platform/vendor/icons.json')); } catch (e) { cfg = null; }
    if (cfg) {
      const namesLine = (icons.match(/\* names: (.*)/) || [])[1] || '';
      const bannerNames = namesLine ? namesLine.split(',') : [];
      const missBanner = cfg.names.filter(n => bannerNames.indexOf(n) < 0);
      const missTable = cfg.names.filter(n => icons.indexOf('"' + n + '":"') < 0 && icons.indexOf('"' + n + '": "') < 0);
      check('图标清单：icons.json = banner names = outlined 表',
        missBanner.length === 0 && missTable.length === 0,
        cfg.names.length + ' 个' + (missBanner.length ? '；banner 缺: ' + missBanner.join(',') : '') +
        (missTable.length ? '；表内缺: ' + missTable.join(',') : ''));
      const fillMiss = (cfg.fill || []).filter(n => cfg.names.indexOf(n) < 0);
      check('fill 清单是 names 的子集', fillMiss.length === 0, fillMiss.join(','));
    }
    check('icons.js 不含外链（运行时零网络）', !/(src|href)\s*=\s*["']https?:/i.test(icons));
  }

  /* 4. fonts.css：三档字重、base64 内嵌、无外链 */
  let fonts = '';
  try { fonts = read('L4-view/vendor/fonts.css'); } catch (e) { check('fonts.css 可读', false, String(e.message)); fonts = ''; }
  if (fonts) {
    const faces = (fonts.match(/@font-face/g) || []).length;
    const b64 = (fonts.match(/url\(data:font\/woff2;base64,/g) || []).length;
    check('fonts.css：3 个 @font-face 全部 base64 内嵌', faces === 3 && b64 === 3, 'face=' + faces + ' base64=' + b64);
  }

  /* 5. theme.css：令牌完整、不含类选择器 */
  let theme = '';
  try { theme = read('theme.css'); } catch (e) { check('theme.css 可读', false, String(e.message)); theme = ''; }
  if (theme) {
    const noComments = theme.replace(/\/\*[\s\S]*?\*\//g, '');
    check('theme.css 不含类选择器（ui-hooks 的 CSS 扫描只看 app.css + ui.css）',
      !/[^{}]*\.[a-zA-Z][^{}]*\{/.test(noComments));

    /* 块解析用去注释后的文本：否则选择器前会带上块注释，匹配不上。 */
    const blocks = [];
    const re = /([^{}]+)\{([^{}]*)\}/g;
    let b;
    while ((b = re.exec(noComments))) blocks.push({ sel: b[1].trim().replace(/\s+/g, ' '), body: b[2] });

    const lightRoot = blocks.find(x => x.sel === ':root' && x.body.indexOf('--md-sys-color-primary:') > 0);
    const darkRoot = blocks.find(x => x.sel === ':root[data-theme="dark"]' && x.body.indexOf('--md-sys-color-primary:') > 0);
    const missingLight = lightRoot ? COLOR_ROLES.filter(r => lightRoot.body.indexOf('--md-sys-color-' + r + ':') < 0) : COLOR_ROLES;
    const missingDark = darkRoot ? COLOR_ROLES.filter(r => darkRoot.body.indexOf('--md-sys-color-' + r + ':') < 0) : COLOR_ROLES;
    check('浅色根块含全部 49 个官方颜色角色', missingLight.length === 0, missingLight.join(','));
    check('深色根块含全部 49 个官方颜色角色', missingDark.length === 0, missingDark.join(','));

    const seasonBlocks = SEASONS.map(s => {
      const light = blocks.some(x => x.sel.indexOf('body[data-season="' + s + '"]') > 0 && x.sel.indexOf('dark') < 0);
      const dark = blocks.some(x => x.sel.indexOf('[data-theme="dark"] body[data-season="' + s + '"]') > 0);
      const sys = blocks.some(x => x.sel.indexOf('not([data-theme="light"]) body[data-season="' + s + '"]') > 0);
      return { s: s, ok: light && dark && sys };
    }).filter(x => !x.ok);
    check('四季块齐全（浅色 / 显式深色 / 系统深色）', seasonBlocks.length === 0,
      seasonBlocks.map(x => x.s).join(','));

    const missingPrefix = SELF_BUILT_PREFIX.filter(p => theme.indexOf('--' + p + '-') < 0);
    check('自建组件的官方令牌已生成', missingPrefix.length === 0, missingPrefix.join(','));

    const hasSystemDark = /@media \(prefers-color-scheme: dark\)/.test(theme);
    check('支持跟随系统深色', hasSystemDark);
  }

  /* 6. 敏感词红线（与 platform/scripts/content-scan.js 同口径） */
  const hits = [];
  for (const [label, p] of GENERATED) {
    let s = '';
    try { s = fs.readFileSync(p, 'utf8'); } catch (e) { hits.push(label + ' 不可读'); continue; }
    if (s.indexOf('党') >= 0 || s.indexOf('中共') >= 0) hits.push(label);
  }
  check('生成物不含「党」「中共」', hits.length === 0, hits.join(','));

  /* 7. 许可清单 */
  let notices = '';
  try { notices = read('L4-view/vendor/THIRD-PARTY-NOTICES.md'); } catch (e) { notices = ''; }
  const need = ['@material/web', '@material-symbols/svg-400', '@fontsource/roboto', 'lit', 'lit-element', 'lit-html', '@lit/reactive-element', 'tslib'];
  const missNotice = need.filter(p => notices.indexOf('## ' + p + ' ') < 0);
  check('许可清单覆盖全部随包第三方', missNotice.length === 0, missNotice.join(','));
}

/* -------------------------------------------------------------------------- */
/* B. 同步校验：重跑到临时目录，逐字节比对                                      */
/* -------------------------------------------------------------------------- */
function syncChecks() {
  if (!fs.existsSync(path.join(TOOLCHAIN, 'esbuild', 'package.json'))) {
    console.error('未找到构建工具链：' + TOOLCHAIN);
    console.error('同步校验需要 node_modules（npm ci），或用 SHITU_TOOLCHAIN 指向外部工具链。');
    console.error('只想做静态校验：node platform/scripts/check-build.js --static');
    process.exitCode = 2;
    return;
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'shitu-check-'));
  const env = Object.assign({}, process.env, { SHITU_TOOLCHAIN: TOOLCHAIN, SHITU_OUT_DIR: tmp });
  try {
    for (const script of ['build-vendor.js', 'build-theme.js']) {
      execFileSync(process.execPath, [path.join(__dirname, script)], { env: env, stdio: 'pipe' });
    }
  } catch (e) {
    check('重跑构建', false, String((e && (e.stderr ? e.stderr.toString() : e.message)) || e).slice(0, 400));
    fs.rmSync(tmp, { recursive: true, force: true });
    return;
  }
  const diffs = [];
  for (const [label, committed] of GENERATED) {
    const fresh = path.join(tmp, label);
    if (!fs.existsSync(fresh)) { diffs.push(label + '（重建未产出）'); continue; }
    const a = fs.readFileSync(committed), b = fs.readFileSync(fresh);
    if (!a.equals(b)) diffs.push(label + '（入库 ' + a.length + ' 字节 / 重建 ' + b.length + ' 字节）');
  }
  check('入库产物 = 当前源重新构建的结果（逐字节）', diffs.length === 0,
    diffs.length ? diffs.join('；') + ' —— 跑 npm run build 后重新提交' : GENERATED.length + ' 个文件一致');
  fs.rmSync(tmp, { recursive: true, force: true });
}

/* -------------------------------------------------------------------------- */
staticChecks();
if (!STATIC_ONLY) syncChecks();

const failed = results.filter(r => !r.ok);
console.log('== 生成物校验 ==');
results.forEach(r => console.log('  ' + (r.ok ? '✓' : '✗') + ' ' + r.name + (r.detail ? '  —— ' + r.detail : '')));
console.log('  ' + (results.length - failed.length) + '/' + results.length + ' 通过' +
  (STATIC_ONLY ? '（仅静态）' : ''));
if (failed.length && !process.exitCode) process.exitCode = 1;
