'use strict';
/* ============================================================================
 * platform/scripts/build-theme.js —— 生成 theme.css（仅开发期）
 * ----------------------------------------------------------------------------
 * 产物：theme.css（随仓库入库，index.html 双击即玩时直接生效，运行时零依赖）
 *
 * 两条来源，都取官方值，不手抄：
 *   1. 颜色：@material/material-color-utilities 按品牌色生成 M3 色角色
 *      （主色=朱红、次色=藏青、三级=描金、中性=宣纸；明暗两套；四季只换纸色）。
 *   2. 形状 / 字阶 / 动效 / 状态 / 高度，以及官方包里「没有组件、只有令牌」的
 *      导航轨 / 底部弹窗 / snackbar / 顶栏：直接解析 @material/web 的
 *      tokens/versions/v0_192/*.scss 官方令牌文件。
 *
 * 用法：
 *   npm ci && node platform/scripts/build-theme.js
 *   工具链在仓库外时：SHITU_TOOLCHAIN=/abs/path/to/node_modules node platform/scripts/build-theme.js
 *   加 --print 打印关键配色表（人工核对用）。
 *
 * 诚实标注：theme.css 里以 --st- 开头的变量不是 M3 官方令牌，是本项目派生值
 * （如三级文字色：M3 只有 on-surface / on-surface-variant 两级文字色，
 *   旧 CSS 需要第三级，这里从 neutralVariant 取「满足 AA 的最浅/最深色阶」）。
 * ========================================================================== */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
/* SHITU_OUT_DIR：check-build.js 用它把产物重建到临时目录再做逐字节比对。 */
const OUT = process.env.SHITU_OUT_DIR ? path.resolve(process.env.SHITU_OUT_DIR, 'theme.css') : path.join(ROOT, 'theme.css');
const TOOLCHAIN = path.resolve(process.env.SHITU_TOOLCHAIN || path.join(ROOT, 'node_modules'));
const TOKEN_DIR = path.join(TOOLCHAIN, '@material', 'web', 'tokens', 'versions', 'v0_192');

/* -------------------------------------------------------------------------- */
/* 主题配置：改主题只改这里                                                     */
/* -------------------------------------------------------------------------- */
const BRAND = {
  primary:   '#A5363B',   /* 朱红：任命、印章、主操作 */
  secondary: '#2B4B6F',   /* 藏青：次强调、链接、选中态 */
  tertiary:  '#A9852C',   /* 描金：序号、进度、点缀 */
  success:   '#3D6B4F'    /* 墨绿：办结、正向（M3 扩展色） */
};

/* 宣纸：每季只换纸色，不动卡色与字色（用户 2026-11-09 的原设计口径）。
 * neutral 决定 surface 家族，neutralVariant 决定 on-surface-variant / outline。 */
const PAPER = {
  base:   { label: '宣纸（默认）', neutral: '#F5F1E6', neutralVariant: '#E7E5DF' },
  spring: { label: '春', neutral: '#F3F2E3', neutralVariant: '#E7EBD6' },
  summer: { label: '夏', neutral: '#EEF3EF', neutralVariant: '#DCE8E1' },
  autumn: { label: '秋', neutral: '#F7F0DF', neutralVariant: '#EEE0C6' },
  winter: { label: '冬', neutral: '#F0F1F5', neutralVariant: '#E1E4EC' }
};

/* 字体：拉丁与数字走随包内嵌的 Roboto（M3 官方字面），中文走系统字体。
 * 公文原件保留宋体（--font-serif），不参与 M3 字阶。 */
const FONT_SANS = '"Roboto", -apple-system, "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Noto Sans SC", "Noto Sans CJK SC", sans-serif';
const FONT_SERIF = '"Songti SC", "SimSun", "Noto Serif SC", "Noto Serif CJK SC", "Source Han Serif SC", Georgia, serif';

/* 官方包里没有组件、只有令牌的四个：自建时用它们的官方令牌值。 */
const SELF_BUILT = [
  ['_md-comp-navigation-rail.scss', 'md-navigation-rail'],
  ['_md-comp-sheet-bottom.scss', 'md-sheet-bottom'],
  ['_md-comp-snackbar.scss', 'md-snackbar'],
  ['_md-comp-top-app-bar-small.scss', 'md-top-app-bar-small']
];

/* 旧 CSS 变量 → M3 令牌的别名表（app.css/ui.css 还在用旧名，避免大改）。
 * 值可以是字符串，或 {light, dark} —— 页面底色 / 卡片 / 凹陷区两模式取值不同：
 * 浅色保持「宣纸底 + 白卡」（页面比卡片深），深色保持 M3 的明暗关系（卡片比页面亮）。 */
const ALIASES = [
  ['--paper', {
    light: 'var(--md-sys-color-surface-container-low)',
    dark: 'var(--md-sys-color-surface)'
  }, '页面底色：浅色取 container-low（贴近宣纸明度），深色取 surface'],
  ['--paper-deep', {
    light: 'var(--md-sys-color-surface-container)',
    dark: 'var(--md-sys-color-surface-container-lowest)'
  }, '凹陷区底色：始终比页面底色深一档'],
  ['--card', {
    light: 'var(--md-sys-color-surface-container-lowest)',
    dark: 'var(--md-sys-color-surface-container-low)'
  }, '卡片底色：始终比页面底色浅一档'],
  ['--ink', 'var(--md-sys-color-on-surface)', '正文'],
  ['--ink-2', 'var(--md-sys-color-on-surface-variant)', '次级文字'],
  ['--ink-3', 'var(--st-ink-3)', '三级文字（派生，见上）'],
  ['--line', 'var(--md-sys-color-outline-variant)', '分隔线'],
  ['--line-2', 'var(--md-sys-color-outline)', '强分隔线 / 描边'],
  ['--red', 'var(--md-sys-color-primary)', '朱红'],
  ['--red-soft', 'var(--md-sys-color-primary-container)', '朱红容器'],
  ['--gold', 'var(--md-sys-color-tertiary)', '描金'],
  ['--gold-soft', 'var(--md-sys-color-tertiary-container)', '描金容器'],
  ['--blue', 'var(--md-sys-color-secondary)', '藏青'],
  ['--blue-soft', 'var(--md-sys-color-secondary-container)', '藏青容器'],
  ['--green', 'var(--md-ext-success)', '墨绿'],
  ['--green-soft', 'var(--md-ext-success-container)', '墨绿容器'],
  ['--r-lg', 'var(--md-sys-shape-corner-large)', '16px'],
  ['--r-md', 'var(--md-sys-shape-corner-medium)', '12px'],
  ['--r-sm', 'var(--md-sys-shape-corner-small)', '8px']
];

/* WCAG 对比度闸门：生成后逐对校验，不过就退出非零。 */
const CONTRAST_GATES = [
  ['onSurface', 'surface', 4.5],
  ['onSurfaceVariant', 'surface', 4.5],
  ['onBackground', 'background', 4.5],
  ['onPrimary', 'primary', 4.5],
  ['onPrimaryContainer', 'primaryContainer', 4.5],
  ['onSecondary', 'secondary', 4.5],
  ['onSecondaryContainer', 'secondaryContainer', 4.5],
  ['onTertiary', 'tertiary', 4.5],
  ['onTertiaryContainer', 'tertiaryContainer', 4.5],
  ['onError', 'error', 4.5],
  ['onErrorContainer', 'errorContainer', 4.5],
  ['primary', 'surface', 4.5],
  ['outline', 'surface', 3]
];

/* -------------------------------------------------------------------------- */
/* 工具                                                                        */
/* -------------------------------------------------------------------------- */
function pkgVersion(name) {
  return JSON.parse(fs.readFileSync(path.join(TOOLCHAIN, ...name.split('/'), 'package.json'), 'utf8')).version;
}

function rel(p) { return path.relative(ROOT, p).split(path.sep).join('/'); }

/* material-color-utilities 在 Node 20 下 require 会因无扩展名导入报错，
 * 这里用 esbuild 打成一段 CJS 再求值（不落临时文件）。 */
async function loadMcu() {
  const esbuild = require(path.join(TOOLCHAIN, 'esbuild'));
  const res = await esbuild.build({
    stdin: {
      contents: "module.exports = require('@material/material-color-utilities');",
      resolveDir: TOOLCHAIN,
      loader: 'js'
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
    nodePaths: [TOOLCHAIN],
    logLevel: 'warning'
  });
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', res.outputFiles[0].text)(mod, mod.exports, require);
  return mod.exports;
}

/* 解析官方 SCSS 令牌文件的 values()：返回 [{key, value}]（保持文件内顺序）。
 * 条目形如 'corner-large': if($exclude-hardcoded-values, null, 16px),
 * 值可能跨行、可能含括号（cubic-bezier / 多值圆角），所以按括号深度切分。 */
function parseTokenValues(file) {
  const src = fs.readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  const at = src.indexOf('@return');
  if (at < 0) return [];
  const open = src.indexOf('(', at);
  let depth = 0, end = -1, inStr = false;
  for (let i = open; i < src.length; i++) {
    const ch = src[i];
    if (inStr) { if (ch === "'") inStr = false; continue; }
    if (ch === "'") { inStr = true; continue; }
    if (ch === '(') depth++;
    else if (ch === ')') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return [];
  const body = src.slice(open + 1, end);

  const marks = [];
  depth = 0; inStr = false;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (inStr) { if (ch === "'") inStr = false; continue; }
    if (ch === "'") { inStr = true; continue; }
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ':' && depth === 0) {
      /* 回头找这个冒号所属的键名（紧邻的 '...'） */
      const before = body.slice(0, i);
      const m = before.match(/'([a-z0-9-]+)'\s*$/);
      if (m) marks.push({ key: m[1], keyStart: m.index, valueFrom: i + 1 });
    }
  }
  const out = [];
  for (let k = 0; k < marks.length; k++) {
    /* 值 = 本条冒号之后、下一条键名引号之前；去掉尾部逗号与换行。 */
    const to = k + 1 < marks.length ? marks[k + 1].keyStart : body.length;
    const raw = body.slice(marks[k].valueFrom, to).trim().replace(/,\s*$/, '').trim();
    out.push({ key: marks[k].key, raw: raw });
  }
  return out;
}

/* 把一条 SCSS 令牌值解析成 CSS 值；解析不了的（复合字阶、null）返回 null。 */
function resolveToken(raw, refTypeface) {
  let v = raw.trim();
  const wrapped = v.match(/^if\(\s*\$exclude-hardcoded-values\s*,\s*null\s*,\s*([\s\S]*)\)$/);
  if (wrapped) v = wrapped[1].trim();
  const dep = v.match(/^map\.get\(\s*\$deps\s*,\s*'([a-z0-9-]+)'\s*,\s*'([a-z0-9-]+)'\s*\)$/);
  if (dep) {
    const [, group, key] = dep;
    if (group === 'md-ref-typeface') {
      if (refTypeface[key] == null) return null;
      return refTypeface[key];
    }
    if (/^md-(sys|comp)-[a-z0-9-]+$/.test(group)) return 'var(--' + group + '-' + key + ')';
    return null;
  }
  if (v === 'null' || /^(if\(|map\.get)/.test(v)) return null;
  v = v.replace(/\s+/g, ' ').trim();
  if (/^\((.*)\)$/.test(v) && !/^(cubic-bezier|rgb|rgba|hsl|var|calc)\(/i.test(v)) v = v.slice(1, -1).trim();
  return v;
}

/* 官方 md-elevation 的两层阴影公式（elevation/internal/_elevation.scss），
 * 换算成静态 box-shadow：key light（不透明度 .3）+ ambient（.15）。 */
function elevationShadow(level) {
  const c = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const y1 = c(level, 0, 1) + c(level - 3, 0, 1) + 2 * c(level - 4, 0, 1);
  const b1 = 2 * c(level, 0, 1) + c(level - 2, 0, 1) + c(level - 4, 0, 1);
  const y2 = c(level, 0, 1) + c(level - 1, 0, 1) + 2 * c(level - 2, 0, 3);
  const b2 = 3 * c(level, 0, 2) + 2 * c(level - 2, 0, 3);
  const s2 = c(level, 0, 4) + 2 * c(level - 4, 0, 1);
  return '0 ' + y1 + 'px ' + b1 + 'px 0 rgba(0, 0, 0, .3), 0 ' + y2 + 'px ' + b2 + 'px ' + s2 + 'px rgba(0, 0, 0, .15)';
}

function rgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
}

function luminance(hex) {
  const ch = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function contrast(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

/* -------------------------------------------------------------------------- */
(async function main() {
  if (!fs.existsSync(path.join(TOOLCHAIN, 'esbuild', 'package.json'))) {
    console.error('未找到构建工具链：' + TOOLCHAIN);
    console.error('请先在仓库根执行 npm ci，或用 SHITU_TOOLCHAIN 指向外部 node_modules。');
    process.exit(2);
  }
  const mcu = await loadMcu();
  const { Hct, TonalPalette, DynamicScheme, Variant, MaterialDynamicColors, argbFromHex, hexFromArgb } = mcu;
  const hct = hex => Hct.fromInt(argbFromHex(hex));
  const toHex = argb => hexFromArgb(argb).toUpperCase();
  const kebab = s => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

  /* ---- 1. 官方令牌：字面 / 字阶 / 形状 / 动效 / 状态 / 高度 ---- */
  const refTypeface = {};
  for (const e of parseTokenValues(path.join(TOKEN_DIR, '_md-ref-typeface.scss'))) {
    const v = resolveToken(e.raw, {});
    if (v != null) refTypeface[e.key] = v;
  }
  /* 官方字面是 (Roboto)；本项目把中文回退一并写进同一条变量。 */
  const typefaceVar = key => (key === 'plain' || key === 'brand')
    ? 'var(--md-ref-typeface-' + key + ')'
    : refTypeface[key];

  const sys = { typescale: [], shape: [], motion: [], state: [], elevation: [] };
  const readSys = (file, bucket, filter) => {
    for (const e of parseTokenValues(path.join(TOKEN_DIR, file))) {
      if (filter && !filter(e.key)) continue;
      const v = resolveToken(e.raw, refTypeface);
      if (v == null) continue;
      sys[bucket].push([e.key, v]);
    }
  };
  /* 字阶只要离散令牌（-font/-line-height/-size/-tracking/-weight），复合令牌跳过。 */
  readSys('_md-sys-typescale.scss', 'typescale', k => /-(font|line-height|size|tracking|weight(-prominent)?)$/.test(k));
  readSys('_md-sys-shape.scss', 'shape');
  readSys('_md-sys-motion.scss', 'motion');
  readSys('_md-sys-state.scss', 'state');
  readSys('_md-sys-elevation.scss', 'elevation');

  /* 字阶的 -font 令牌在官方文件里是 map.get(...'plain'|'brand')，这里换成变量引用。 */
  for (const item of sys.typescale) {
    const m = item[0].match(/^(.*)-font$/);
    if (m) item[1] = 'var(--md-ref-typeface-' + (m[1].indexOf('display') === 0 || m[1].indexOf('headline') === 0 || m[1].indexOf('title-large') === 0 ? 'brand' : 'plain') + ')';
  }
  const typefaceOf = key => (/^(display|headline|title-large)/.test(key) ? 'brand' : 'plain');

  /* ---- 2. 自建组件的官方令牌 ---- */
  const selfBuilt = SELF_BUILT.map(([file, prefix]) => {
    const items = [];
    for (const e of parseTokenValues(path.join(TOKEN_DIR, file))) {
      const v = resolveToken(e.raw, refTypeface);
      if (v == null) continue;
      items.push([e.key, v]);
    }
    return { prefix: prefix, items: items };
  });

  /* ---- 3. 颜色：品牌色 + 宣纸 → M3 色角色 ---- */
  const primary = hct(BRAND.primary), secondary = hct(BRAND.secondary);
  const tertiary = hct(BRAND.tertiary), success = hct(BRAND.success);
  const pal = (h, chroma) => TonalPalette.fromHueAndChroma(h.hue, chroma);
  const successPalette = pal(success, success.chroma);

  const SEASON_KEYS = Object.keys(PAPER);
  const NEUTRAL_ROLES = [
    'background', 'onBackground', 'surface', 'surfaceDim', 'surfaceBright',
    'surfaceContainerLowest', 'surfaceContainerLow', 'surfaceContainer',
    'surfaceContainerHigh', 'surfaceContainerHighest', 'onSurface',
    'inverseSurface', 'inverseOnSurface', 'surfaceVariant', 'onSurfaceVariant',
    'outline', 'outlineVariant'
  ];

  function schemeFor(isDark, seasonKey) {
    const paper = PAPER[seasonKey];
    const n = hct(paper.neutral), nv = hct(paper.neutralVariant);
    return new DynamicScheme({
      sourceColorHct: primary,
      variant: Variant.TONAL_SPOT,
      isDark: isDark,
      contrastLevel: 0,
      specVersion: '2021',
      primaryPalette: pal(primary, primary.chroma),
      secondaryPalette: pal(secondary, secondary.chroma),
      tertiaryPalette: pal(tertiary, tertiary.chroma),
      neutralPalette: pal(n, n.chroma),
      neutralVariantPalette: pal(nv, Math.min(nv.chroma + 5, 16))
    });
  }

  function rolesOf(scheme) {
    const out = {};
    for (const role of Object.keys(MaterialDynamicColors)) {
      const dc = MaterialDynamicColors[role];
      if (!dc || typeof dc.getArgb !== 'function') continue;
      out[role] = toHex(dc.getArgb(scheme));
    }
    return out;
  }

  const modes = { light: {}, dark: {} };
  for (const mode of ['light', 'dark']) {
    for (const seasonKey of SEASON_KEYS) {
      modes[mode][seasonKey] = rolesOf(schemeFor(mode === 'dark', seasonKey));
    }
  }

  /* M3 扩展色（成功）：角色结构与 secondary/tertiary 一致。 */
  function successRoles(isDark) {
    const t = isDark
      ? { main: 80, on: 20, container: 30, onContainer: 90 }
      : { main: 40, on: 100, container: 90, onContainer: 10 };
    return {
      'success': toHex(successPalette.tone(t.main)),
      'on-success': toHex(successPalette.tone(t.on)),
      'success-container': toHex(successPalette.tone(t.container)),
      'on-success-container': toHex(successPalette.tone(t.onContainer))
    };
  }

  /* 三级文字：在 neutralVariant 上取「满足 AA 的最浅（浅色）/最深（深色）色阶」。 */
  function inkTone(isDark, seasonKey) {
    const paper = PAPER[seasonKey];
    const nv = hct(paper.neutralVariant);
    const palette = pal(nv, Math.min(nv.chroma + 5, 16));
    const surface = modes[isDark ? 'dark' : 'light'][seasonKey].surface;
    for (let t = 0; t <= 100; t++) {
      const tone = isDark ? t : 100 - t;
      if (contrast(toHex(palette.tone(tone)), surface) >= 4.5) return tone;
    }
    return isDark ? 100 : 0;
  }

  const stateOpacity = {};
  for (const [k, v] of sys.state) stateOpacity[k] = parseFloat(v);

  /* ---- 4. 对比度闸门 ---- */
  const failures = [];
  for (const mode of ['light', 'dark']) {
    for (const seasonKey of SEASON_KEYS) {
      const r = modes[mode][seasonKey];
      for (const [fg, bg, min] of CONTRAST_GATES) {
        const got = contrast(r[fg], r[bg]);
        if (got < min) {
          failures.push(mode + '/' + seasonKey + ' ' + fg + ' on ' + bg + ' = ' + got.toFixed(2) + '（需 ≥ ' + min + '）');
        }
      }
      const ink3 = toHex(pal(hct(PAPER[seasonKey].neutralVariant), Math.min(hct(PAPER[seasonKey].neutralVariant).chroma + 5, 16)).tone(inkTone(mode === 'dark', seasonKey)));
      const c3 = contrast(ink3, r.surface);
      if (c3 < 4.5) failures.push(mode + '/' + seasonKey + ' 三级文字 = ' + c3.toFixed(2) + '（需 ≥ 4.5）');
    }
  }

  /* ---- 5. 输出 ---- */
  const mw = pkgVersion('@material/web');
  const mcuVer = pkgVersion('@material/material-color-utilities');
  const L = [];
  const push = s => L.push(s);

  push('/*! 仕途人生 · Material 3 主题令牌（生成物，勿手改）');
  push(' * 源：platform/scripts/build-theme.js · 构建：npm run build:theme');
  push(' * 颜色：@material/material-color-utilities ' + mcuVer + '（2021 规范）按品牌色生成；');
  push(' *       主色=朱红 ' + BRAND.primary + '，次色=藏青 ' + BRAND.secondary + '，三级=描金 ' + BRAND.tertiary + '，中性=宣纸。');
  push(' * 形状/字阶/动效/状态/高度 + 自建组件令牌：@material/web ' + mw + ' tokens v0.192 官方值。');
  push(' * 四季：只换纸色（neutral / neutralVariant），不动卡色与字色 —— 与 2026-11-09 的原设计口径一致。');
  push(' * --st- 前缀 = 本项目派生值（非 M3 官方令牌），逐条在注释里说明来源。');
  push(' */');
  push('');

  push('/* ===== 1. 与明暗无关的令牌 ===== */');
  push(':root {');
  push('  /* 字面：拉丁与数字走随包 Roboto，中文回退系统字体 */');
  push('  --md-ref-typeface-plain: ' + FONT_SANS + ';');
  push('  --md-ref-typeface-brand: ' + FONT_SANS + ';');
  push('  --font-sans: var(--md-ref-typeface-plain);');
  push('  --font-serif: ' + FONT_SERIF + ';');
  push('');
  push('  /* 字阶（官方离散令牌） */');
  for (const [k, v] of sys.typescale) push('  --md-sys-typescale-' + k + ': ' + v + ';');
  push('');
  push('  /* 形状 */');
  for (const [k, v] of sys.shape) push('  --md-sys-shape-' + k + ': ' + v + ';');
  push('');
  push('  /* 动效 */');
  for (const [k, v] of sys.motion) push('  --md-sys-motion-' + k + ': ' + v + ';');
  push('');
  push('  /* 状态层不透明度 */');
  for (const [k, v] of sys.state) push('  --md-sys-state-' + k + ': ' + v + ';');
  push('');
  push('  /* 高度：level 给 md-elevation 用；--st-shadow-* 是同一公式算出的静态 box-shadow */');
  for (const [k, v] of sys.elevation) push('  --md-sys-elevation-' + k + ': ' + v + ';');
  for (const [k, v] of sys.elevation) {
    if (k === 'level0') continue;
    push('  --st-shadow-' + k.replace('level', '') + ': ' + elevationShadow(Number(v)) + ';');
  }
  push('');
  push('  /* 自建组件的官方令牌（官方包无对应组件，只有令牌） */');
  for (const comp of selfBuilt) {
    push('  /* ' + comp.prefix + ' */');
    for (const [k, v] of comp.items) push('  --' + comp.prefix + '-' + k + ': ' + v + ';');
    push('');
  }
  push('}');
  push('');

  /* 颜色块：mode × season */
  function colorBlock(indent, mode, seasonKey, opts) {
    const r = modes[mode][seasonKey];
    const isDark = mode === 'dark';
    const pad = ' '.repeat(indent);
    const only = opts && opts.onlyNeutral;
    const roles = only ? NEUTRAL_ROLES : Object.keys(r).filter(k => NEUTRAL_ROLES.indexOf(k) < 0 || true);
    const ordered = only ? NEUTRAL_ROLES : Object.keys(r);
    for (const role of ordered) {
      if (role.indexOf('PaletteKeyColor') >= 0) continue;
      push(pad + '--md-sys-color-' + kebab(role) + ': ' + r[role] + ';');
    }
    /* 状态层：on-surface / on-primary 按官方 state 令牌的不透明度叠在容器上。
     * 写成 rgba 而不是 color-mix，是为了兼容旧版 WebView（color-mix 需 Chromium 111+）。 */
    const op = name => stateOpacity[name + '-state-layer-opacity'];
    push(pad + '/* 状态层（官方 state 令牌的不透明度） */');
    push(pad + '--st-state-hover: ' + rgba(r.onSurface, op('hover')) + ';');
    push(pad + '--st-state-pressed: ' + rgba(r.onSurface, op('pressed')) + ';');
    push(pad + '--st-state-focus: ' + rgba(r.onSurface, op('focus')) + ';');
    push(pad + '--st-state-dragged: ' + rgba(r.onSurface, op('dragged')) + ';');
    push(pad + '--st-state-primary-hover: ' + rgba(r.onPrimary, op('hover')) + ';');
    push(pad + '--st-state-primary-pressed: ' + rgba(r.onPrimary, op('pressed')) + ';');
    if (only) return;
    /* 扩展色 + 旧变量别名 + 三级文字 */
    const ext = successRoles(isDark);
    for (const k of Object.keys(ext)) push(pad + '--md-ext-' + k + ': ' + ext[k] + ';');
    const nv = hct(PAPER[seasonKey].neutralVariant);
    push(pad + '/* 三级文字：neutralVariant 第 ' + inkTone(isDark, seasonKey) + ' 阶（对 surface ≥ 4.5:1） */');
    push(pad + '--st-ink-3: ' + toHex(pal(nv, Math.min(nv.chroma + 5, 16)).tone(inkTone(isDark, seasonKey))) + ';');
    push(pad + '--shadow: var(--st-shadow-1);');
    for (const [name, value, note] of ALIASES) {
      const v = typeof value === 'string' ? value : value[mode];
      push(pad + name + ': ' + v + ';' + (note ? '  /* ' + note + ' */' : ''));
    }
  }

  function modeBlock(selector, mode) {
    push(selector + ' {');
    push('  color-scheme: ' + mode + ';');
    colorBlock(2, mode, 'base', {});
    push('}');
  }

  function seasonBlocks(prefix, mode) {
    for (const seasonKey of SEASON_KEYS) {
      if (seasonKey === 'base') continue;
      push(prefix + ' body[data-season="' + seasonKey + '"] {  /* ' + PAPER[seasonKey].label + ' */');
      colorBlock(2, mode, seasonKey, { onlyNeutral: true });
      push('}');
    }
  }

  push('/* ===== 2. 浅色（默认） ===== */');
  modeBlock(':root', 'light');
  push('');
  push('/* 四季：只覆盖纸色家族（surface / on-surface / outline 等） */');
  seasonBlocks(':root', 'light');
  push('');

  push('/* ===== 3. 深色（显式选择） ===== */');
  modeBlock(':root[data-theme="dark"]', 'dark');
  seasonBlocks(':root[data-theme="dark"]', 'dark');
  push('');

  push('/* ===== 4. 深色（跟随系统；显式选了浅色时不生效） ===== */');
  push('@media (prefers-color-scheme: dark) {');
  const darkBase = [];
  {
    const keep = L.slice();
    L.length = 0;
    modeBlock(':root:not([data-theme="light"])', 'dark');
    seasonBlocks(':root:not([data-theme="light"])', 'dark');
    darkBase.push.apply(darkBase, L);
    L.length = 0;
    L.push.apply(L, keep);
  }
  for (const line of darkBase) push(line ? '  ' + line : '');
  push('}');
  push('');

  const css = L.join('\n');
  fs.writeFileSync(OUT, css, 'utf8');

  /* ---- 6. 报告 ---- */
  console.log('== 生成主题令牌 ==');
  console.log('  工具链        : ' + TOOLCHAIN);
  console.log('  ' + rel(OUT) + '  ' + (Buffer.byteLength(css) / 1024).toFixed(1) + ' KB，' + L.length + ' 行');
  console.log('  官方令牌      : 字阶 ' + sys.typescale.length + ' · 形状 ' + sys.shape.length +
    ' · 动效 ' + sys.motion.length + ' · 状态 ' + sys.state.length + ' · 高度 ' + sys.elevation.length +
    ' · 自建组件 ' + selfBuilt.reduce((n, c) => n + c.items.length, 0));
  console.log('  颜色          : 明暗 × ' + SEASON_KEYS.length + ' 季 = ' + (2 * SEASON_KEYS.length) + ' 套');
  if (process.argv.indexOf('--print') >= 0) {
    for (const mode of ['light', 'dark']) {
      for (const seasonKey of SEASON_KEYS) {
        const r = modes[mode][seasonKey];
        const paper = mode === 'dark' ? r.surface : r.surfaceContainerLow;
        const card = mode === 'dark' ? r.surfaceContainerLow : r.surfaceContainerLowest;
        console.log('  [' + (mode + '/' + seasonKey).padEnd(13) + '] paper ' + paper + ' card ' + card +
          ' | primary ' + r.primary + ' pCont ' + r.primaryContainer +
          ' | secondary ' + r.secondary + ' sCont ' + r.secondaryContainer +
          ' | tertiary ' + r.tertiary + ' tCont ' + r.tertiaryContainer +
          ' | onSurf ' + r.onSurface + ' onVar ' + r.onSurfaceVariant + ' outline ' + r.outline + ' outlineVar ' + r.outlineVariant +
          ' | error ' + r.error + ' eCont ' + r.errorContainer);
      }
    }
  }
  if (failures.length) {
    console.error('对比度闸门未通过：');
    failures.forEach(f => console.error('  - ' + f));
    process.exitCode = 1;
  } else {
    console.log('  对比度闸门    : 全部通过（' + (CONTRAST_GATES.length + 1) + ' 对 × ' + (2 * SEASON_KEYS.length) + ' 套）');
  }
})().catch(e => {
  console.error('生成失败：' + (e && e.stack || e));
  process.exit(1);
});
