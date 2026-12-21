#!/usr/bin/env node
/* render-parity-validation.js —— 渲染差距防回归（2026-12-22）
 *
 * 口径：A版设计稿（aban-xian-dai-jiao-hu-dui-bi-gao.html）的令牌与动效
 * 是已批准值；本校验锁住已对齐项，防层叠残留/硬切退场/重影嫌疑项回潮。
 * 尚未对齐、待 wang 定的差距（实底遮罩 vs 半透明、常驻 CTA 占高、
 * textZoom 跟随系统字号、整页重建渲染）不在此断言，见渲染差距报告。
 *
 * 用法：node _dev/render-parity-validation.js（失败退出码 1）
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(ROOT, 'app.css'), 'utf8');
const uiCss = fs.readFileSync(path.join(ROOT, 'ui.css'), 'utf8');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'L4-view/app.js'), 'utf8');
const evJs = fs.readFileSync(path.join(ROOT, 'L4-view/view-events.js'), 'utf8');
const noComments = css.replace(/\/\*[\s\S]*?\*\//g, '');

let fail = 0;
function check(name, ok) {
  console.log((ok ? 'OK   ' : 'FAIL ') + name);
  if (!ok) fail++;
}

/* 1. 稿面令牌（浅色）：红/墨/次级/描边/绿/金与设计稿 :root 一致 */
for (const [token, val] of [['--red', '#e60012'], ['--ink', '#111111'],
    ['--ink-3', '#8a8a8a'], ['--line', '#eeeeee'], ['--green', '#0a9d58'],
    ['--gold', '#e8890c'], ['--seg', '#f2f2f2'], ['--seg-on', '#ffffff']]) {
  check('令牌 ' + token + '=' + val,
    new RegExp(token + ':\\s*' + val).test(noComments));
}
/* 暗色分段走令牌，不许再叠硬编码暗色覆盖块 */
check('暗色 seg 令牌', /--seg:\s*#222222/.test(noComments) &&
  /--seg-on:\s*#333333/.test(noComments));
check('无 arch-tabs 暗色硬编码覆盖',
  !/data-theme="dark"\] \.arch-tabs/.test(noComments));

/* 2. color-scheme：明暗各一份 + meta，防 WebView 表单控件/滚动条错配 */
check('color-scheme light', /color-scheme:\s*light/.test(noComments));
check('color-scheme dark', /color-scheme:\s*dark/.test(noComments));
check('index color-scheme meta',
  /name="color-scheme" content="light dark"/.test(indexHtml));

/* 3. 防重影嫌疑项清零：阴影模糊/滤镜/毛玻璃/will-change/半透明大面 */
check('无 box-shadow（除 none）',
  ![...noComments.matchAll(/box-shadow:\s*([^;}]+)/g)]
    .some(m => m[1].trim() !== 'none'));
check('无 filter/backdrop-filter/blur',
  !/(^|[;{])\s*(backdrop-)?filter\s*:/.test(noComments) &&
  !/blur\(/.test(noComments));
check('无 will-change', !/will-change\s*:/.test(noComments + uiCss));
check('遮罩实底（无 rgba 遮罩）', !/rgba\(/.test(noComments));

/* 4. 动效对齐稿面：抽屉全程上滑+退场、弹窗、把手拖拽、撤销淡出 */
check('抽屉入场 300ms 稿面曲线全程上滑',
  /st-sheet-up 300ms cubic-bezier\(\.32,\.72,\.24,1\) backwards/.test(noComments) &&
  /@keyframes st-sheet-up \{ from \{ transform: translateY\(100%\)/.test(noComments));
check('抽屉退场 220ms 同曲线',
  /closing\.form-half \.cfg-sheet \{ animation: st-sheet-down 220ms cubic-bezier\(\.32,\.72,\.24,1\)/.test(noComments));
check('弹窗入场/退场 220/180ms',
  /st-pop 220ms/.test(noComments) && /st-pop-out 180ms/.test(noComments));
check('入场 fill 只用 backwards（不压拖拽内联 transform）',
  !/animation: st-(sheet-up|pop|rise|expand|done)\s[^;}]*\bboth\b/.test(noComments));
check('JS 退场流程 beginClose/finishClose',
  /function beginClose\(\)/.test(appJs) && /function finishClose\(\)/.test(appJs) &&
  /mask\.classList\.add\('closing'\)/.test(appJs));
check('JS 把手拖拽关闭 >70px',
  /sheet-grab/.test(appJs) && /dy > 70/.test(appJs) &&
  /\.sheet-grab \{/.test(noComments));
check('撤销条退场淡出', /\.undo-bar\.leaving/.test(noComments) &&
  /classList\.add\('leaving'\)/.test(evJs));
check('滑动旋转+rAF 节流',
  /dx \/ 70/.test(evJs) && /requestAnimationFrame\(paintSwipe\)/.test(evJs));
check('量表填充 width 过渡 ≤320ms 且仅量表选择器',
  /\.progress i, \.ui-meter-track i, \.contest-bar i, \.ev-project-track i \{ transition: width 320ms/.test(noComments));

/* 5. 字重不超 800：900 在无对应字重的 OEM 字体上合成加粗发虚 */
check('无 font-weight 900', !/font-weight:\s*900/.test(noComments));

/* 6. 层叠预算：非 media/keyframes 的同选择器同属性重复 ≤23 对
 *    （2026-12-22 实测 23；新增覆盖层必须先合并旧规则，不得超预算） */
function stripAt(src) {
  let out = '', i = 0;
  while (i < src.length) {
    const m = /@(media|keyframes)\b/.exec(src.slice(i));
    if (!m) { out += src.slice(i); break; }
    const j = i + m.index;
    out += src.slice(i, j);
    let p = src.indexOf('{', j), d = 0;
    for (; p < src.length; p++) {
      if (src[p] === '{') d++;
      else if (src[p] === '}' && --d === 0) break;
    }
    i = p + 1;
  }
  return out;
}
const sp = new Map();
for (const m of stripAt(noComments).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  for (const part of m[1].split(',')) {
    const sel = part.trim().replace(/\s+/g, ' ');
    for (const decl of m[2].split(';')) {
      const prop = decl.split(':')[0].trim();
      if (prop) sp.set(sel + '|' + prop, (sp.get(sel + '|' + prop) || 0) + 1);
    }
  }
}
const dupPairs = [...sp.values()].filter(v => v > 1).length;
check('层叠重复对 ≤23（实测 ' + dupPairs + '）', dupPairs <= 23);

/* 7. 底部占用预算：CTA(46+5+2) + 页签(46+2+2) = 103px 不得再涨
 *    （稿面只有 58px 页签；常驻 CTA 去留待 wang 定，此处只防继续膨胀） */
function px(re) { /* 取最后一处（级联生效值，横屏分档在前不算） */
  const all = [...noComments.matchAll(new RegExp(re.source, 'g'))];
  return all.length ? +all[all.length - 1][1] : NaN;
}
const fabBtn = px(/\.fab-main \.btn \{ min-height: (\d+)px/);
const tabMin = px(/\.tabbar \.tab \{ min-height: (\d+)px/);
check('底部占用预算 CTA+页签 ≤103px（实测 ' + (fabBtn + 7 + tabMin + 4) + '）',
  fabBtn + 7 + tabMin + 4 <= 103);

/* 8. 字号阶梯封顶（400dp 不松散）：fs-md 上限 14.5、fs-lg 上限 16.5 */
check('字号阶梯封顶', /--fs-md: clamp\(13\.5px, 3\.9vw, 14\.5px\)/.test(noComments) &&
  /--fs-lg: clamp\(15px, 4\.3vw, 16\.5px\)/.test(noComments));

console.log(fail ? 'FAILURES: ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
