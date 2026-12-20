/* Shared, DOM-lazy interaction primitives for browser and native WebViews. */
(function (ST) {
  'use strict';
  var V = ST.view = ST.view || {};
  var UI = V.ui = {};
  var serial = 0, noticeTimer;
  function visible(el) {
    return !el.disabled && el.getAttribute('tabindex') !== '-1' &&
      !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }
  /* 可聚焦元素：原生控件 + 官方 Material 自定义元素。
   * 官方组件把真实按钮放在 shadow DOM 里，外层 focus() 转发进去；
   * document.activeElement 指向外层（shadow host），contains / === 判断都成立。 */
  var FOCUS_SEL = 'button, input, select, textarea, a[href], [tabindex], ' +
    'md-filled-button, md-outlined-button, md-text-button, md-filled-tonal-button, md-elevated-button, ' +
    'md-icon-button, md-filled-icon-button, md-filled-tonal-icon-button, md-outlined-icon-button, ' +
    'md-fab, md-filter-chip, md-assist-chip, md-switch, md-slider, md-radio, ' +
    'md-outlined-text-field, md-filled-text-field, md-outlined-select, md-filled-select, md-list-item, ' +
    'md-primary-tab, md-secondary-tab';

  /* 官方组件的 focus() 依赖 shadow DOM 里的按钮，首次渲染前是 undefined。
   * 立即试一次，下一拍再试一次（此时 Lit 已完成首次渲染）。 */
  UI.focusWhenReady = function (el) {
    if (!el || !el.focus) return;
    try { el.focus({ preventScroll: true }); } catch (e) {}
    setTimeout(function () {
      try { if (document.activeElement !== el) el.focus({ preventScroll: true }); } catch (e) {}
    }, 0);
  };
  /* Resolve the trigger again after a synchronous render replaces the workspace. */
  UI.restoreFocus = function (trigger) {
    var key = trigger && trigger.getAttribute('data-focus-key');
    var uid = trigger && trigger.getAttribute('data-event');
    setTimeout(function () {
      var masks = document.querySelectorAll('.cfg-panel');
      var scope = masks.length ? masks[masks.length - 1] : document;
      if (masks.length && scope.contains(document.activeElement)) return;
      var target = trigger && document.body.contains(trigger) && visible(trigger) ? trigger : null;
      if (target && masks.length && !scope.contains(target)) target = null;
      if (!target && (key || uid)) {
        var candidates = scope.querySelectorAll(key ? '[data-focus-key]' : '[data-event]');
        for (var i = 0; i < candidates.length; i++) {
          if (candidates[i].getAttribute(key ? 'data-focus-key' : 'data-event') === (key || uid) &&
              visible(candidates[i])) { target = candidates[i]; break; }
        }
      }
      if (!target) {
        var fallbacks = scope.querySelectorAll(masks.length ? '.st-x' : '.tab.on');
        for (var j = 0; j < fallbacks.length; j++) {
          if (visible(fallbacks[j])) { target = fallbacks[j]; break; }
        }
      }
      if (target) target.focus({ preventScroll: true });
    }, 0);
  };
  UI.feedback = function () {
    var el = document.createElement('div');
    el.className = 'form-feedback';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    el.hidden = true;
    return el;
  };
  UI.say = function (el, text, state) {
    el.textContent = text || '';
    el.setAttribute('data-state', state || 'error');
    el.hidden = !text;
    if (text && document.body.contains(el)) el.scrollIntoView({ block: 'nearest' });
  };
  UI.dialog = function (mask) {
    var title = mask.querySelector('.st-title');
    var id = 'st-dialog-' + (++serial);
    mask.setAttribute('role', 'dialog');
    mask.setAttribute('aria-modal', 'true');
    if (title) { title.id = id; mask.setAttribute('aria-labelledby', id); }
    var inner = mask.querySelector('.cfg-sheet');
    if (inner) {
      inner.removeAttribute('role');
      inner.removeAttribute('aria-modal');
      inner.removeAttribute('aria-labelledby');
    }
    var tabs = mask.querySelector('.st-tabs');
    if (tabs) {
      tabs.setAttribute('role', 'tablist');
      tabs.setAttribute('aria-label', title ? title.textContent : '详情页签');
      Array.prototype.forEach.call(tabs.children, function (b, i) {
        var pane = mask.querySelector('.st-pane[data-pane="' + b.getAttribute('data-pane') + '"]');
        b.id = id + '-tab-' + i;
        b.setAttribute('role', 'tab');
        if (pane) {
          pane.id = id + '-pane-' + i;
          pane.setAttribute('role', 'tabpanel');
          pane.setAttribute('aria-labelledby', b.id);
          b.setAttribute('aria-controls', pane.id);
        }
      });
      function sync() {
        Array.prototype.forEach.call(tabs.children, function (b) {
          var on = b.classList.contains('on');
          b.setAttribute('aria-selected', on ? 'true' : 'false');
          b.tabIndex = on ? 0 : -1;
        });
      }
      sync();
      tabs.addEventListener('click', sync);
      tabs.addEventListener('keydown', function (e) {
        var idx = Array.prototype.indexOf.call(tabs.children, e.target);
        if (idx < 0) return;
        if (e.key === 'ArrowRight') idx = (idx + 1) % tabs.children.length;
        else if (e.key === 'ArrowLeft') idx = (idx + tabs.children.length - 1) % tabs.children.length;
        else if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = tabs.children.length - 1;
        else return;
        e.preventDefault();
        tabs.children[idx].click();
        tabs.children[idx].focus();
      });
    }
    mask.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var items = Array.prototype.filter.call(mask.querySelectorAll(FOCUS_SEL), visible);
      if (!items.length) { e.preventDefault(); mask.tabIndex = -1; mask.focus(); return; }
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !mask.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !mask.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    });
    var close = mask.querySelector('.st-x');
    if (close) UI.focusWhenReady(close);
  };
  UI.notice = function (text) {
    var el = document.querySelector('.ui-notice');
    if (!el) {
      el = document.createElement('div');
      el.className = 'ui-notice';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
    }
    /* sheet 是 md-dialog top layer，body 上的 notice 永远被遮罩盖住：
     * 有弹窗时把 notice 挂进最顶层弹窗内部，无弹窗挂 body。 */
    var panels = document.querySelectorAll('.cfg-panel');
    var host = panels.length ? panels[panels.length - 1] : document.body;
    if (el.parentNode !== host) host.appendChild(el);
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { el.classList.remove('show'); }, 4200);
  };
})(window.ST);
