'use strict';
/* UI 重构验收冒烟（静态契约断言）。
 *
 * 背景：run-tests.js 原本只跑纯逻辑单测 + 资源同源 + 内容红线，
 * 不加载页面、不解析 URL —— 统一浮层工厂改名后，app.js 里的 ?open=
 * 验收钩子会静默失效，而回归仍然全绿（走查发现的验收断层）。
 * 本套件把「钩子 → 目标函数映射」「弹窗契约」「时序常量」固化成断言。
 *
 * 局限（不假绿）：这是静态源码断言，验证钩子目标存在、契约一致；
 * 真正的浏览器渲染冒烟（截图 / 点击事件）仍需人工或浏览器工具完成。
 *
 * 用法：由 platform/scripts/run-tests.js 调用 run()，返回 [{name, ok, error}]。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function run() {
  const out = [];
  const t = (name, ok, error) => out.push({ name, ok: !!ok, error: error || '' });

  let app = '', ve = '', css = '', html = '';
  try {
    app = read('L4-view/app.js');
    ve  = read('L4-view/view-events.js');
    css = read('app.css') + '\n' + read('ui.css');
    html = read('index.html');
  } catch (e) {
    return [{ name: '读取源文件', ok: false, error: String(e.message || e) }];
  }

  /* ---- 1. ?open= 钩子 → 目标函数映射完整（防工厂改名静默失效） ---- */
  const hooks = [
    ['save',     'openSave',     app],
    ['archive',  'openArchive',  app],
    ['cv',       'openArchive',  app],
    ['doc',      'docViewer',    app],
    ['people',   'openArchive',  app],
    ['rest',     'openRest',     app],
    ['family',   'openFamily',   app],
    ['match',    'openMatch',    app],
    ['promo',    'openPromo',    app],
    ['projects', 'openProjects', app],
    ['assets',   'openAssets',   app],
    ['appoint',  'openAppoint',  app]
  ];
  const missingBranch = hooks.filter(([key]) => !new RegExp("op === '" + key + "'").test(app));
  t('?open= 12 个分支键齐全', missingBranch.length === 0,
    missingBranch.length ? '缺: ' + missingBranch.map(x => x[0]).join(', ') : '');

  const missingFn = [...new Set(hooks.map(x => x[1]))]
    .filter(fn => !new RegExp('function\\s+' + fn + '\\s*\\(').test(app));
  t('?open= 目标函数全部有定义', missingFn.length === 0,
    missingFn.length ? '缺: ' + missingFn.join(', ') : '');

  /* 其余 URL 钩子：?tab= / ?open=N / ?ev= / ?cfg=1 / ?months=N */
  t('?tab= 钩子保留', /qs\.get\('tab'\)/.test(app) && /function\s+setTab\s*\(/.test(app));
  t('?open=N 钩子保留', /qs\.get\('open'\)/.test(app) && /openByIndex/.test(app) && /openByIndex/.test(ve));
  t('?ev= 钩子保留', /qs\.get\('ev'\)/.test(app) && /openById/.test(ve));
  t('?cfg=1 钩子保留', /qs\.get\('cfg'\)/.test(app));
  t('?months=N 推进钩子保留', /qs\.get\('months'\)/.test(app));

  /* ---- 2. 统一浮层工厂：旧签名兼容 + Escape 单点 ---- */
  t('sheet(title, opts) 兼容旧调用', /function\s+sheet\s*\(\s*title\s*,\s*opts\s*\)/.test(app)
    && /opts\s*=\s*opts\s*\|\|\s*\{\}/.test(app));
  t('sheet 根节点与子元素都带 data-level',
    /mask\.setAttribute\('data-level'/.test(app) && /sheetEl\.setAttribute\('data-level'/.test(app));
  t('Escape 全局单点注册', /function\s+sheetEscHandler\s*\(/.test(app)
    && /addEventListener\('keydown'/.test(app)
    && !/ev?\.key\s*===?\s*['"](?:Escape|Esc)['"]/.test(ve),
    '事件卡可监听 Enter/Space；Escape 仍由主视图单点处理');
  t('Escape 取 DOM 最顶层并触发 .st-x',
    /querySelectorAll\('\.cfg-panel(?:\[data-level\])?'\)/.test(app) && /\.st-x'\)/.test(app));
  const escBody = (app.match(/function sheetEscHandler[\s\S]*?\n  }/) || [''])[0];
  t('Escape 不抢输入框焦点',
    /isContentEditable/.test(escBody) && /tagName/.test(escBody),
    '需在 sheetEscHandler 函数体内判断 INPUT/TEXTAREA/SELECT 与 contentEditable');

  /* ---- 3. 弹窗契约类名：JS 输出的子类在 CSS 中都有定义 ---- */
  const emitted = new Set();
  const re = /'([a-z][a-z0-9-]*(?: [a-z][a-z0-9-]*)*)'/g;
  let m;
  while ((m = re.exec(app)) !== null) {
    m[1].split(' ').forEach(c => {
      if (/^(st|sum|sl|nc|seg|in)-/.test(c) || ['sumline', 'nav-grid', 'nav-cell', 'seg-item', 'ev-closing'].includes(c)) {
        emitted.add(c);
      }
    });
  }
  const noCss = [...emitted].filter(c => css.indexOf('.' + c) < 0).sort();
  t('JS 新组件类全部有 CSS 定义', noCss.length === 0,
    noCss.length ? '缺: ' + noCss.join(', ') : emitted.size + ' 类全覆盖');

  /* ---- 4. 分段与时序 ---- */
  t('弹窗页签/分段带 .on 激活态', /'st-tab' \+ \(i === 0 \? ' on'/.test(app)
    || /st-tab on/.test(app));
  /* md-dialog 换装（用户 2026-12-15 授权）：事件层浮层与 app.js sheet() 同款，
   * 遮罩/焦点陷阱/Esc 由官方组件自带；旧自绘淡出（FADE_MS / .ev-closing）整体移除。 */
  t('事件层浮层走官方 md-dialog（宿主 + type=modal + show）',
    /h\('md-dialog',\s*'cfg-panel'\)/.test(ve)
    && /setAttribute\('type',\s*'modal'\)/.test(ve)
    && /mask\.show\(\)/.test(ve)
    && /addEventListener\('cancel'/.test(ve) && /addEventListener\('closed'/.test(ve)
    && !/FADE_MS/.test(ve) && !/ev-closing/.test(ve));
  t('弹窗关闭不出现一长段滚动', /\.st-panes/.test(css) && /\.st-pane/.test(css));

  /* ---- 5. 内容真实性 / 可访问性 / 规则层边界 ---- */
  const falseClaims = ['仍须处置', '不会销号', '不等于跳过', '无法进下月', '必当月处置', '办完之前不进下月'];
  const hits = falseClaims.filter(w => app.indexOf(w) >= 0 || ve.indexOf(w) >= 0);
  t('无「突发必办」不实文案', hits.length === 0, hits.length ? '残留: ' + hits.join(', ') : '');
  t('viewport 允许缩放', html.indexOf('user-scalable=no') < 0 && html.indexOf('maximum-scale') < 0);
  t('保留启动导出 mount/state', /mount\s*:\s*function|mount\s*\(/.test(app) && /state\s*:\s*function/.test(app));
  t('保留 ST.view.events.card 调用', /ST\.view\.events\.card/.test(app));

  return out;
}

module.exports = { run };
