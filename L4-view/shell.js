/* ============================================================================
 * L4-view / shell.js —— M2 工作台新壳（五页签 + 视图模型驱动）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.2 五页签 / 6.3 桌面三栏 / 6.5 vm 投影 + 组件注册表 + 事件委托。
 * 2026-12-19 M2-2 落地。
 *
 * 绞杀式（四句准则一）：新壳与旧 UI 并存，默认走旧 UI；设置菜单「启用新工作台（实验）」
 *   开启后走新壳。新壳不重写玩法——6 卡办理复用 ST.view.events.card（自带结算），
 *   择岗/审查/突发/进月全走引擎与 view-events 公共 API，数值全部来自 vm 投影。
 *
 * 分层：L4 视图层，依赖 L0-L3 + vm 投影 + view-events，不依赖 app.js 私有函数。
 * 五页签按真源顺序逐页做：施政（本刀完整）→ 同僚/事项/履历/资产（占位，逐刀补）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var SH = ST.view = ST.view || {};
  SH.shell = SH.shell || {};

  var TABS = [
    { key: 'govern', name: '施政' },
    { key: 'people', name: '同僚' },
    { key: 'matter', name: '事项' },
    { key: 'archive', name: '履历' },
    { key: 'asset', name: '资产' }
  ];
  SH.shell.TABS = TABS;

  var root = null, S = null, cur = 'govern';

  /* 回退开关（localStorage 持久化）：'v2' 走新壳，其它走旧 UI。 */
  var KEY = 'shitu_ui_mode';
  SH.shell.enabled = function () {
    /* URL 参数 ?ui=v2 优先（开发者/探针入口），其次 localStorage 设置菜单开关。 */
    if (typeof location !== 'undefined' && location.search) {
      try {
        var u = new URLSearchParams(location.search);
        if (u.get('ui') === 'v2') return true;
        if (u.get('ui') === 'v1') return false;
      } catch (e) { /* URLSearchParams 不可用时走 localStorage */ }
    }
    try { return (typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'v2'); }
    catch (e) { return false; }
  };
  SH.shell.setEnabled = function (on) {
    try {
      if (typeof localStorage === 'undefined') return false;
      if (on) localStorage.setItem(KEY, 'v2'); else localStorage.removeItem(KEY);
      return true;
    } catch (e) { return false; }
  };
  /* 持久化偏好（只读 localStorage，不含 URL 参数覆盖）。
   * 与 enabled() 的区别：enabled() 是"本次生效哪个 UI"（?ui=v1/v2 可强制覆盖），
   * pref() 是"玩家自己设的偏好"。
   * 设置菜单必须用 pref() 判断文案与动作——否则玩家在新壳里（偏好=v2）用 ?ui=v1
   * 打开旧 UI 想切回去时，菜单会显示"启用新工作台"并把偏好又设成 v2，
   * 造成"进了新壳就再也切不回来"的死锁（2026-12-19 回退验收探针实证）。 */
  SH.shell.pref = function () {
    try { return (typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'v2'); }
    catch (e) { return false; }
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }

  /* 事件委托：统一在 root 上挂一个 click，按 data-act 分发（REDESIGN 6.5）。
   * 页面模块只需在节点上标 data-act，不各自 addEventListener。 */
  var ACTS = {};
  SH.shell.on = function (act, fn) { ACTS[act] = fn; };
  function delegate(ev) {
    var t = ev.target;
    while (t && t !== root && !(t.getAttribute && t.getAttribute('data-act'))) t = t.parentNode;
    if (!t || t === root) return;
    var raw = t.getAttribute('data-act') || '';
    /* act 支持 "name:arg" 形式（如 tab:people）：按 name 分发，arg 由 handler 从节点自取。 */
    var name = raw.split(':')[0];
    if (ACTS[name]) { ev.preventDefault(); ACTS[name](t, ev); }
  }

  /* 五页签导航 */
  function nav() {
    var wrap = el('nav', 'sh-tabs');
    TABS.forEach(function (t) {
      var b = el('button', 'sh-tab' + (t.key === cur ? ' on' : ''), t.name);
      b.setAttribute('type', 'button');
      b.setAttribute('data-act', 'tab:' + t.key);
      b.setAttribute('data-key', t.key);
      wrap.appendChild(b);
    });
    /* 设置入口：复用旧 UI 的设置面板（同一份 settingsSheet，含回退切换项）。
     * 没有它，玩家进了新壳就找不到切回旧 UI 的路——回退开关形同虚设。 */
    if (ST.view.app && ST.view.app.settingsSheet) {
      var sb = el('button', 'sh-set', '设置');
      sb.setAttribute('type', 'button');
      sb.setAttribute('data-act', 'settings');
      sb.setAttribute('title', '设置（可切回经典界面）');
      wrap.appendChild(sb);
    }
    return wrap;
  }

  SH.shell.on('settings', function () {
    if (ST.view.app && ST.view.app.settingsSheet) ST.view.app.settingsSheet();
  });

  SH.shell.on('tab', function (node) {
    var key = node.getAttribute('data-key');
    if (!key) return;
    cur = key;
    render();
  });

  /* 页面注册表：页面模块注册到 ST.view.pages[key]（见 pages/govern.js），
   * 逐页补齐时新增文件即可，shell 不持有独立注册表。 */
  SH.shell.registerPage = function (key, fn) {
    SH.pages = SH.pages || {};
    SH.pages[key] = fn;
  };

  function render() {
    if (!root || !S) return;
    while (root.firstChild) root.removeChild(root.firstChild);
    root.classList.add('sh-shell');
    root.appendChild(nav());
    var host = el('div', 'sh-page');
    host.setAttribute('data-page', cur);
    root.appendChild(host);
    var build = SH.pages && SH.pages[cur];
    if (build) {
      try { build(host, S, refresh); }
      catch (e) { host.appendChild(el('div', 'sh-err', '页面渲染出错：' + e.message)); throw e; }
    } else {
      host.appendChild(el('div', 'sh-placeholder',
        (TABS.filter(function (t) { return t.key === cur; })[0] || {}).name + '页 · 待后续里程碑落地'));
    }
  }
  function refresh() { render(); }

  /* 挂载：从存档读 state（与旧 app.mount 同源），渲染新壳。 */
  SH.shell.mount = function (elRoot) {
    root = elRoot;
    /* body 标记：弹窗挂在 body 下（不在 #app 内），移动端详情层样式需要
     * 仅对新壳生效——用 body.sh-shell-on 限定，旧 UI 零影响。 */
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.add('sh-shell-on');
    }
    root.addEventListener('click', delegate);
    S = ST.rt.save.read();
    if (!S) {
      S = ST.rt.engine.newRun(0);
      ST.rt.save.write(S);
    }
    if (ST.rt.engine.normalizePanels) ST.rt.engine.normalizePanels(S);
    cur = 'govern';
    render();
  };
  SH.shell.state = function () { return S; };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
