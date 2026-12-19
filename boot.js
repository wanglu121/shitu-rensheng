/* ============================================================================
 * boot.js —— 启动与依赖自检
 * ----------------------------------------------------------------------------
 * 加载顺序写在 index.html 里（file:// 下不能动态 import），本文件负责：
 *   1. 检查各层是否就位（缺哪个层直接在页面上打红字，而不是静默白屏）
 *   2. 跑 L0 配置自检，把结果留在 window.ST.boot.report 供调试
 *   3. 挂载主视图
 * ========================================================================== */
(function (ST) {
  'use strict';

  function fail(title, lines) {
    var box = document.createElement('div');
    box.style.cssText = 'max-width:560px;margin:40px auto;padding:16px 18px;background:#fff;' +
      'border:1px solid #E7C9C6;border-radius:12px;color:#8C1F28;font:14px/1.7 -apple-system,"PingFang SC",sans-serif;';
    var h = document.createElement('div');
    h.style.cssText = 'font-size:17px;font-weight:700;margin-bottom:8px;';
    h.textContent = title;
    box.appendChild(h);
    lines.forEach(function (t) {
      var p = document.createElement('div');
      p.textContent = '· ' + t;
      box.appendChild(p);
    });
    document.body.appendChild(box);
    var app = document.getElementById('app');
    if (app) app.style.display = 'none';
  }

  function boot() {
    var problems = [];

    /* ① 分层就位检查 */
    if (!ST.cfg) problems.push('L0 配置层未加载（L0-config/index.js 缺失？）');
    if (!ST.model || !ST.model.create) problems.push('L1 数据层未加载（L1-model/state.js）');
    if (!ST.svc || !ST.svc.rng) problems.push('L2 服务层未加载（L2-services/rng.js）');
    if (!ST.content || !ST.content.names) problems.push('L5 内容层未加载（L5-content/names.js）');
    if (!ST.rt || !ST.rt.engine) problems.push('L3 运行时未加载（L3-runtime/engine.js）');
    if (!ST.view || !ST.view.app) problems.push('L4 视图层未加载（L4-view/app.js）');

    if (problems.length) {
      fail('启动失败：有文件没加载', problems.concat([
        '请确认 index.html 里的 <script> 顺序与文件都存在。'
      ]));
      return;
    }

    /* ② 配置自检 */
    var sum = ST.cfg.summary();
    ST.boot = ST.boot || {};
    ST.boot.report = sum;

    if (!sum.allOK) {
      var bad = sum.rows.filter(function (r) { return !r.ok; })
        .map(function (r) { return r.name + '：' + r.msg; });
      fail('配置自检未通过（' + sum.pass + ' / ' + sum.total + '）', bad.slice(0, 8));
      return;
    }

    /* ③ 挂载（M2：默认旧 UI；设置菜单开启「新工作台」后走五页签新壳）。
     * 绞杀式：新壳不可用时自动回退旧 UI，不让玩家白屏。 */
    try {
      var appEl = document.getElementById('app');
      var useShell = !!(ST.view.shell && ST.view.shell.enabled && ST.view.shell.enabled());
      if (useShell && ST.view.shell.mount && ST.view.pages && ST.view.pages.govern) {
        ST.view.shell.mount(appEl);
      } else {
        ST.view.app.mount(appEl);
      }
    } catch (e) {
      fail('渲染出错', [e.message, String(e.stack || '').split('\n')[1] || '']);
      throw e;
    }

    console.log('%c仕途人生 · M0 骨架', 'color:#8C1F28;font-weight:700');
    console.log('配置自检：' + sum.pass + ' / ' + sum.total + ' 全绿');
    console.log('当前状态：', ST.view.app.state());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})(window.ST = window.ST || {});
