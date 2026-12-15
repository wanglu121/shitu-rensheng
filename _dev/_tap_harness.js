/* 触控测量页内脚本（CDP 版）：定义 window.__tapRun()，返回 Promise<string>
 * 真实时钟下逐类点击计耗时；由 _tap_perf.cjs 经 Runtime.evaluate 调用。 */
(function () {
  function mdTags() { var n = 0; document.querySelectorAll('*').forEach(function (el) { if (el.tagName.indexOf('MD-') === 0) n++; }); return n; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function timeClick(el, label, R) { var t0 = performance.now(); el.click(); R.push(label + ': ' + (performance.now() - t0).toFixed(1) + 'ms'); }
  /* 弹层通用推进：找可见 .cfg-panel 里的主按钮（filled 优先）点掉，直到没有弹层 */
  function panelPrimary() {
    var panels = document.querySelectorAll('.cfg-panel');
    for (var i = 0; i < panels.length; i++) {
      var p = panels[i];
      /* md-dialog 宿主 display:contents 无盒，用 open 属性判断可见 */
      var vis = p.tagName === 'MD-DIALOG' ? p.hasAttribute('open') : (p.offsetWidth || p.offsetHeight);
      if (!vis) continue;
      var btns = p.querySelectorAll('md-filled-button, .btn.primary, md-filled-tonal-button, button');
      for (var j = 0; j < btns.length; j++) {
        var t = btns[j].textContent || '';
        if (t.indexOf('重新') >= 0 || t.indexOf('放弃') >= 0 || t.indexOf('取消') >= 0) continue;
        if (btns[j].disabled) continue;
        return btns[j];
      }
    }
    return null;
  }
  window.__tapRun = async function () {
    var R = [];
    try {
      var guard = 0;
      while (guard++ < 12) {
        var b = panelPrimary();
        if (b) { timeClick(b, '①' + (b.textContent || '').trim().slice(0, 6), R); await sleep(150); }
        else if (document.querySelector('.cfg-panel')) { await sleep(100); }
        else break;
      }
      if (guard > 12) R.push('⑦弹层推进超限');
      R.push('主屏md组件数: ' + mdTags());
      var tabs = document.querySelectorAll('.tabbar md-navigation-tab');
      for (var i = 0; i < Math.min(4, tabs.length); i++) { timeClick(tabs[i], '③切页签#' + i, R); await sleep(60); }
      var next = document.querySelector('.fab-main [data-focus-key="primary-action"], .fab-main button, .fab-main md-filled-button, .fab-main md-filled-tonal-button');
      if (next) timeClick(next, '⑤结束本月', R); else R.push('⑤未找到主钮');
      R.push('⑥结束后md数: ' + mdTags());
      return R.join(' | ');
    } catch (e) { return 'HARNESS ERR ' + e.message + ' | ' + R.join(' | '); }
  };
})();
