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

  /* 显示版本号：与仓库根 version.json 同步（bump-version.js 递增时一并改写，
   * platform/tests/version-consistency.test.js 强制一致）。file:// 下读不到
   * version.json，故在此留一份受校验的副本，供设置页显示。 */
  ST.APP_VERSION = '0.81';
  ST.APP_VERSION_CODE = 23;

  function fail(title, lines) {
    var box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'max-width:560px;margin:40px auto;padding:16px 18px;background:#fff;' +
      'border:1px solid #eeeeee;border-radius:16px;color:#e60012;font:14px/1.7 -apple-system,"PingFang SC",sans-serif;';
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

  /* 非致命告警：保留 #app 可用，只把风险讲清楚 */
  function warn(title, lines) {
    var box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 12px);z-index:999;max-width:560px;margin:0 auto;padding:14px 16px;background:#ffffff;' +
      'border:1px solid #eeeeee;border-radius:16px;color:#111111;font:14px/1.7 -apple-system,"PingFang SC",sans-serif;';
    var t = document.createElement('div');
    t.style.cssText = 'font-size:16px;font-weight:700;margin-bottom:6px;';
    t.textContent = title;
    box.appendChild(t);
    lines.forEach(function (line) {
      var p = document.createElement('div');
      p.textContent = '· ' + line;
      box.appendChild(p);
    });
    document.body.appendChild(box);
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

    mount(sum);
  }

  function mount(sum) {
    /* ④ 挂载 */
    try {
      ST.view.app.mount(document.getElementById('app'));
    } catch (e) {
      fail('渲染出错', [e.message, String(e.stack || '').split('\n')[1] || '']);
      throw e;
    }

    /* ⑤ 存储可用性：memory 模式不落盘，必须明确告知玩家，不能静默丢档 */
    var info = window.ST_STORAGE_INFO;
    if (info && info.persistent === false) {
      warn('当前环境无法保存存档', [
        '浏览器禁用了本地存储（隐私模式或站点数据被拦截），进度只存在内存里，刷新即丢。',
        '请改用普通窗口打开，或使用已安装的 Android 版本。'
      ]);
    }

    console.log('%c仕途人生 v' + ST.APP_VERSION + ' · A 现代极简', 'color:#e60012;font-weight:700');
    console.log('配置自检：' + sum.pass + ' / ' + sum.total + ' 全绿');
    console.log('当前状态：', ST.view.app.state());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})(window.ST = window.ST || {});
