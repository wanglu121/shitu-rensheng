#!/usr/bin/env node
/* render-parity-validation.js —— 渲染差距防回归（2026-12-22）
 *
 * 口径：A版设计稿（aban-xian-dai-jiao-hu-dui-bi-gao.html）的令牌与动效
 * 是已批准值；本校验锁住已对齐项，防层叠残留/硬切退场/重影嫌疑项回潮。
 * 尚未对齐的差距（实底遮罩 vs 半透明、整页重建渲染）不在此断言；
 * 通栏 CTA 与大字号封顶 115% 已 wang 定（2026-12-22），在此锁住。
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
for (const [token, val] of [['--paper', '#FDF8EE'], ['--accent', '#9A6B42'],
    ['--accent-deep', '#7C5230'], ['--accent-tint', '#EFC98F'],
    ['--ink', '#2E2118'], ['--line', '#EFE0C8']]) {
  check('令牌 ' + token + '=' + val,
    new RegExp(token + ':\\s*' + val).test(noComments));
}
/* 暗色分段走令牌，不许再叠硬编码暗色覆盖块 */
check('暗色 seg 令牌', /--seg:\s*#3A2C20/.test(noComments));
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

/* 7. 底部通栏（2026-12-22 wang 定）：进月按钮与页签合成一层，
 *    通栏 48 + 页签 58 = 106，无间隙无圆角；非事件页只剩页签 58，
 *    阻断态通栏例外出现，见 app.js syncNextButton。 */
function px(re) { /* 取最后一处（级联生效值，横屏分档在前不算） */
  const all = [...noComments.matchAll(new RegExp(re.source, 'g'))];
  return all.length ? +all[all.length - 1][1] : NaN;
}
const fabBtn = px(/\.fab-main \.btn \{ min-height: (\d+)px/);
const tabH = px(/\.tabbar \{ order: 4; height: calc\((\d+)px/);
check('页签栏 58px 对稿（实测 ' + tabH + '）', tabH === 58);
check('悬浮胶囊 48px（实测 ' + fabBtn + '）', fabBtn === 48);
check('悬浮胶囊替通栏（fixed 右下+999圆角+深阶焦糖）',
  /\.fab-main \{ position: fixed;/.test(noComments) &&
  /\.fab-main \.btn \{[^}]*border-radius: 999px/.test(noComments) &&
  /\.fab-main \.btn \{[^}]*background: var\(--accent-fill\)/.test(noComments));
check('胶囊确认弹窗文案', /这个月就到这里？/.test(appJs) && /将自动交办或暂缓/.test(appJs));
check('叙事行+人生刻度+月份大字', /narr-row/.test(appJs) && /life-scale/.test(appJs) &&
  /ev-month-big/.test(evJs) && /quota-dots/.test(evJs));
check('渐变只 hero 头图', (noComments.match(/linear-gradient/g) || []).length === 1);
const mainJava = fs.readFileSync(path.join(ROOT,
  'platform/android/app/src/main/java/com/wanglu/shitu/MainActivity.java'), 'utf8');
check('系统大字号封顶 115%',
  /setTextZoom\(Math\.min\(115,/.test(mainJava));
check('CTA 非事件页隐藏（fab-hidden）',
  /\.fab-main\.fab-hidden \{ display: none; \}/.test(noComments) &&
  /fab-hidden/.test(appJs));
check('页签栏 order 4', /\.tabbar \{ order: 4;/.test(noComments));
/* 7b. 个人页对稿防回归：裸四格大数值、历年考核卡、档案裸三钮、
 *     状态选择器不得再写永不匹配的后代式、资产副文案不挂同槽 */
check('叙事行数值右对齐大字', /\.narr-val \{[^}]*text-align: right/.test(noComments));
check('无永不匹配 .blk .card 后代选择器',
  !/\.blk\[data-blk="status"\] \.card \{/.test(noComments) &&
  !/display: contents; \}/.test(noComments.split('status')[1] || ''));
check('历年考核卡在个人页渲染链',
  /function perfCard\(\)/.test(appJs) && /put\(perfCard, 'perf'/.test(appJs));
check('档案裸三钮无外层卡',
  !/arch-card/.test(appJs) && !/\.arch-card/.test(noComments));
check('资产副文案不挂 supporting-text 槽',
  !/abSub\.setAttribute\('slot'/.test(appJs));
check('投票 pos 只给徽标',
  /\.vote-badge\.pos-support/.test(noComments) &&
  !/vote-row pos-/.test(evJs));
check('事件抽屉有把手拖拽',
  (evJs.match(/sheet-grab/g) || []).length >= 1 && /dy > 70/.test(evJs));
check('开局主钮钉底+学历两行卡',
  /start-foot/.test(appJs) && /edu-cost/.test(appJs) &&
  /\.start-foot \.btn\.primary \{[^}]*background: var\(--accent-fill\)/.test(noComments));

/* 8. 字号阶梯封顶（400dp 不松散）：fs-md 上限 14.5、fs-lg 上限 16.5 */
check('字号阶梯封顶', /--fs-md: clamp\(13\.5px, 3\.9vw, 14\.5px\)/.test(noComments) &&
  /--fs-lg: clamp\(15px, 4\.3vw, 16\.5px\)/.test(noComments));

/* 9. 独立复核修复回归（2026-12-22）：暗色对比度/会议卡/头图/胶囊遮挡/令牌收尾 */
function tokenVal(name, dark) {
  const blocks = dark
    ? [...noComments.matchAll(/--accent-fill: (#[0-9A-Fa-f]{6})/g)].map(m => m[1])
    : null;
  if (blocks) return blocks[blocks.length - 1];
  const m = new RegExp(name + ':\\s*(#[0-9A-Fa-f]{6})').exec(noComments);
  return m && m[1];
}
function lum(hex) {
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function contrast(a, b) {
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const fillLight = tokenVal('--accent-fill');
const fillDark = tokenVal('--accent-fill', true);
const onFill = tokenVal('--on-accent-fill');
check('深底令牌明暗分离（浅 ' + fillLight + ' / 暗 ' + fillDark + '）',
  fillLight === '#7C5230' && fillDark === '#6E4A2A');
check('深底配奶油字对比 ≥4.5（明 ' + contrast(fillLight, onFill).toFixed(2) +
  ' / 暗 ' + contrast(fillDark, onFill).toFixed(2) + '）',
  contrast(fillLight, onFill) >= 4.5 && contrast(fillDark, onFill) >= 4.5);
check('头图渐变入令牌且暗色深底（暗 ' +
  contrast('#4A3420', '#F5EBDC').toFixed(2) + '）',
  /--hero-top: #F7E3C2/.test(noComments) && /--hero-top: #4A3420/.test(noComments) &&
  /linear-gradient\(180deg, var\(--hero-top\)/.test(noComments) &&
  contrast('#4A3420', '#F5EBDC') >= 4.5);
check('深底面不再用 accent-deep 作底（考核卡/胶囊/会议标签/开局钮）',
  /\.perf-card \{[^}]*background: var\(--accent-fill\)/.test(noComments) &&
  /\.ev-meeting-tag \{[^}]*background: var\(--accent-fill\)/.test(noComments) &&
  !/start-foot \.btn\.primary \{ background: var\(--red\)/.test(noComments) &&
  !/data-theme="dark"\] \.start-foot/.test(noComments));
check('会议卡 360 档 meta 整行换行（父级 head flex-wrap）',
  /\.ev-meeting-head \{ flex-wrap: wrap; \}/.test(noComments) &&
  /\.ev-meeting-head \.ev-meeting-meta \{ flex: 0 0 100%; \}/.test(noComments) &&
  !/\.ev-meeting-meta \{ flex-basis: 100%; \}/.test(noComments));
check('头图剪影双侧出血（宽度含左右 padding 变量）',
  /\.hero-sky \{[^}]*width: calc\(100% \+ var\(--hero-pl/.test(noComments) &&
  /margin: calc\(-1 \* var\(--hero-pt/.test(noComments) &&
  /preserveAspectRatio="xMidYMin slice"/.test(appJs));
check('胶囊可见才留 84px 底白（primary-visible 同源同步）',
  /body\.primary-visible \.workspace-content \{ padding-bottom: 84px; \}/
    .test(noComments) &&
  /\.workspace-content \{ padding-bottom: 16px; \}/.test(noComments) &&
  /classList\.toggle\('primary-visible', fabVisible\)/.test(appJs));
check('计数徽标改深阶焦糖（页签/子tab/三入口）',
  /\.tab-badge \{[^}]*background: var\(--accent-fill\)/.test(noComments) &&
  /\.ev-subtabs \.on \.ev-subtab-badge \{ background: var\(--accent-fill\)/
    .test(noComments) &&
  /\.arch-row3 button b \{ color: var\(--accent-deep\)/.test(noComments));
check('确认主钮焦糖/遮罩暖棕/圆角 14 档',
  /\.btn\.primary \{ background: var\(--accent-fill\)/.test(noComments) &&
  /\.btn\.primary\.btn-danger[^}]*background: var\(--red\)/.test(noComments) &&
  /--mask: #2A1B10/.test(noComments) &&
  /\.cfg-panel\.form-popup \{[^}]*background: var\(--mask\)/.test(noComments) &&
  !/border-radius: 20px/.test(noComments));
check('晋升可申请/必办徽标焦糖统一，叙事危险态语义红',
  /\.promo-apply\.ready \{ color: var\(--accent-deep\); background: var\(--accent-soft\)/
    .test(noComments) &&
  /\.evc-urg\.key \{ background: var\(--accent-soft\); color: var\(--accent-deep\)/
    .test(noComments) &&
  /\.narr-val\.danger \{ color: var\(--red\)/.test(noComments));

check('四页重排叙事行式（家业身家大字/一方地名大字/结局分档印/存档三态）',
  /estate-total/.test(appJs) && /estate-stage/.test(appJs) &&
  /local-place-big/.test(appJs) && /SEAL_TXT/.test(appJs) &&
  /save-current/.test(appJs) &&
  /\.asset2 \{ display: grid; grid-template-columns: minmax\(0,1fr\); \}/.test(noComments) &&
  /\.stat-band \{[^}]*grid-template-columns: minmax\(0,1fr\)/.test(noComments) &&
  /\.ending-kpis \{[^}]*grid-template-columns: minmax\(0,1fr\)/.test(noComments) &&
  /\.seal-renowned/.test(noComments) && /\.seal-jailed/.test(noComments));
check('抽屉选项去盒子化+设置行式',
  /\.ev-detail-opts \.opt-btn \{ border: 0; border-bottom: 1px solid var\(--line\)/.test(noComments) &&
  /\.set-row \{[^}]*border-bottom: 1px solid var\(--line\)/.test(noComments));

console.log(fail ? 'FAILURES: ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
