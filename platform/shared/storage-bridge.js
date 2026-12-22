/* ============================================================================
 * platform/shared/storage-bridge.js —— localStorage 兼容垫片
 * ----------------------------------------------------------------------------
 * 目的：让仓库 L3-runtime/save.js（只用 getItem/setItem/removeItem）在安装包里
 *       把存档写到**应用私有数据目录**，从而解决"浏览器刷新/清缓存丢档"。
 *       save.js 同时接受浏览器的 undefined 与宿主布尔返回值，写入失败向上传递。
 *
 * 两种模式，按优先级自动选择：
 *   1) window.STNative                                  Android addJavascriptInterface
 *   2) 原生 localStorage 透传                          开发调试 / 宿主未注入时
 *
 * native 接口（宿主侧原子写入 + 校验和 + .bak 回退；写入异步排队落盘）：
 *   string getItem(string key)        -> 值或 null（先读未落盘 pending）
 *   bool   setItem(string key, string value)   -> true=已接受入队
 *   bool   removeItem(string key)              -> true=删除完成且正式/备份/临时文件均已消失（false=删除未成功，调用方须保留存档卡）
 *   string listKeys()                 -> JSON 数组字符串（合并 pending）
 *   bool   flush()                    -> 等写队列排空（pagehide/宿主 onPause 调）
 *
 * 依据：方案 v1.5 §3.5.1、Q2/Q10/Q11/Q13/Q14。
 * 注意：本文件必须是 index.html 中**第一个**脚本（在 L0-config/index.js 之前）。
 * ========================================================================== */
(function (global) {
  'use strict';

  var original = null;
  try { original = global.localStorage; } catch (e) { original = null; }

  function resolveNative() {
    return global.STNative || null;
  }

  function safeKeys(native) {
    try {
      var raw = native.listKeys();
      var arr = raw ? JSON.parse(raw) : [];
      return Object.prototype.toString.call(arr) === '[object Array]' ? arr : [];
    } catch (e) { return []; }
  }

  function makeNativeStorage(native) {
    return {
      getItem: function (key) {
        key = String(key);
        try { var v = native.getItem(key); return v == null ? null : String(v); }
        catch (e) { return null; }
      },
      setItem: function (key, value) {
        key = String(key);
        try { return !!native.setItem(key, String(value)); }
        catch (e) { return false; }
      },
      removeItem: function (key) {
        try { return !!native.removeItem(String(key)); }
        catch (e) { return false; }
      },
      key: function (i) {
        var keys = safeKeys(native);
        return i >= 0 && i < keys.length ? keys[i] : null;
      },
      get length() { return safeKeys(native).length; },
      clear: function () {
        safeKeys(native).forEach(function (k) {
          try { native.removeItem(k); } catch (e) { }
        });
      }
    };
  }

  function makePassthroughStorage(ls) {
    /* 浏览器版：直接透传原生 localStorage，行为与改造前一致。 */
    return {
      getItem: function (k) { try { return ls.getItem(String(k)); } catch (e) { return null; } },
      setItem: function (k, v) { try { return ls.setItem(String(k), String(v)) !== false; } catch (e) { return false; } },
      removeItem: function (k) { try { return ls.removeItem(String(k)) !== false; } catch (e) { return false; } },
      key: function (i) { try { return ls.key(i); } catch (e) { return null; } },
      get length() { try { return ls.length; } catch (e) { return 0; } },
      clear: function () { try { ls.clear(); } catch (e) { } }
    };
  }

  var native = resolveNative();
  // Android 宿主已在容器上避让系统栏，网页不再重复增加安全区。
  if (global.STNative && global.document && global.document.documentElement) {
    global.document.documentElement.setAttribute('data-native-insets', '');
  }
  var impl = native
    ? makeNativeStorage(native)
    : (original ? makePassthroughStorage(original) : null);

  if (!impl) {
    /* 极端兜底：纯内存，保证 save.js 不抛异常（不落盘，仅用于自检环境） */
    var mem = Object.create(null);
    impl = {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, String(k)) ? mem[String(k)] : null; },
      setItem: function (k, v) { mem[String(k)] = String(v); return true; },
      removeItem: function (k) { delete mem[String(k)]; return true; },
      key: function (i) { var ks = Object.keys(mem); return i < ks.length ? ks[i] : null; },
      get length() { return Object.keys(mem).length; },
      clear: function () { mem = Object.create(null); }
    };
  }

  /* 宿主异步写队列：页面隐藏/卸载前请宿主排空队列，防未落盘存档丢失。
   * 旧宿主无 flush 方法时静默跳过（同步写时代不需要）。 */
  if (native && typeof native.flush === 'function' && global.addEventListener) {
    var flushNative = function () { try { native.flush(); } catch (e) { } };
    global.addEventListener('pagehide', flushNative);
    if (global.document && global.document.addEventListener) {
      global.document.addEventListener('visibilitychange', function () {
        if (global.document.visibilityState === 'hidden') flushNative();
      });
    }
  }

  var installed = false;
  try {
    Object.defineProperty(global, 'localStorage', {
      value: impl, configurable: true, enumerable: true, writable: false
    });
    installed = (global.localStorage === impl);
  } catch (e) { installed = false; }

  /* 供宿主/自检判断模式；不参与业务逻辑 */
  global.ST_STORAGE_INFO = {
    mode: native ? 'native' : (original ? 'passthrough' : 'memory'),
    installed: installed,
    /* 落盘回执（2026-12-22）：native 等写队列排空并如实返回成败——
     * setItem 的 true 只表示已入队，落盘失败此前只进 Logcat、玩家无感；
     * 透传 localStorage 是同步写，写成功即落盘；memory 模式恒 false。
     * 旧宿主无 flush 方法时返回 false（无法确认落盘，不冒充成功）。 */
    flush: function () {
      if (native) {
        if (typeof native.flush !== 'function') return false;
        try { return !!native.flush(); } catch (e) { return false; }
      }
      return !!original;
    },
    /* memory 模式**不落盘**：宿主未注入且浏览器禁用了 localStorage。
       页面据此显式告警，避免玩家以为存档成功（刷新即丢）。 */
    persistent: !!native || !!original
  };
})(typeof window !== 'undefined' ? window : globalThis);
