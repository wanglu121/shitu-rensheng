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

  /* 非致命告警：保留 #app 可用，只把风险讲清楚 */
  function warn(title, lines) {
    var box = document.createElement('div');
    box.style.cssText = 'max-width:560px;margin:24px auto 0;padding:14px 16px;background:#FFF8E6;' +
      'border:1px solid #E0C68A;border-radius:12px;color:#7A5A12;font:14px/1.7 -apple-system,"PingFang SC",sans-serif;';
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

    /* ③ 语料懒加载：L5 bundle 逐块动态加载（首屏先出进度，块间让帧），
     * 全部就绪才挂载——挂载即读存档/开新局供给，语料未齐不能先挂。 */
    var chunks = ST.lazyCorpus || [];
    if (chunks.length && !ST._lazyCorpusDone) {
      loadCorpus(chunks, function () { mount(sum); });
      return;
    }
    mount(sum);
  }

  function loadCorpus(chunks, done) {
    var app = document.getElementById('app');
    var box = document.createElement('div');
    box.style.cssText = 'max-width:420px;margin:18vh auto 0;padding:24px 22px;text-align:center;' +
      'font:15px/1.7 -apple-system,"PingFang SC",sans-serif;color:var(--md-sys-color-on-surface,#333);';
    box.innerHTML = '<div style="font-size:22px;font-weight:700;letter-spacing:.2em;">仕途人生</div>' +
      '<div id="st-boot-tip" style="margin:14px 0 8px;opacity:.75;">正在加载语料…</div>' +
      '<div style="height:6px;border-radius:3px;background:rgba(0,0,0,.12);overflow:hidden;">' +
      '<div id="st-boot-bar" style="height:100%;width:0;background:#8C1F28;transition:width .2s;"></div></div>';
    if (app) app.appendChild(box);
    var tip = box.querySelector('#st-boot-tip'), bar = box.querySelector('#st-boot-bar');
    var i = 0;
    function next() {
      if (i >= chunks.length) {
        ST._lazyCorpusDone = true;
        if (box.parentNode) box.parentNode.removeChild(box);
        done();
        return;
      }
      var src = chunks[i];
      if (tip) tip.textContent = '正在加载语料 ' + (i + 1) + ' / ' + chunks.length + '…';
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () {
        i++;
        if (bar) bar.style.width = Math.round(i / chunks.length * 100) + '%';
        /* 让一帧给进度条与输入，避免块间连续解析冻住界面 */
        if (window.requestAnimationFrame) requestAnimationFrame(function () { setTimeout(next, 0); });
        else setTimeout(next, 0);
      };
      s.onerror = function () {
        fail('启动失败：语料加载失败', [src + ' 未能加载，请确认安装包完整。']);
      };
      document.body.appendChild(s);
    }
    next();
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
