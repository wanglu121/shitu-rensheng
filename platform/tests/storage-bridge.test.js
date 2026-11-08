/* storage-bridge 测试：Node 直跑，或由 scripts/run-tests.js 调用 */
'use strict';
var vm = require('vm');
var fs = require('fs');
var path = require('path');
var assert = require('assert');

var CODE = fs.readFileSync(path.join(__dirname, '..', 'shared', 'storage-bridge.js'), 'utf8');

function makeNative(opts) {
  opts = opts || {};
  var files = Object.create(null);
  return {
    _files: files,
    getItem: function (k) {
      if (opts.throwGet) throw new Error('native read failed');
      return Object.prototype.hasOwnProperty.call(files, k) ? files[k] : null;
    },
    setItem: function (k, v) {
      if (opts.throwSet) throw new Error('native write failed');
      files[k] = String(v); return true;
    },
    removeItem: function (k) { delete files[k]; return true; },
    listKeys: function () { return JSON.stringify(Object.keys(files)); }
  };
}

function makeLocalStorage() {
  var m = Object.create(null);
  return {
    _m: m,
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
    setItem: function (k, v) { m[k] = String(v); },
    removeItem: function (k) { delete m[k]; },
    key: function (i) { var ks = Object.keys(m); return i < ks.length ? ks[i] : null; },
    get length() { return Object.keys(m).length; },
    clear: function () { m = Object.create(null); }
  };
}

function boot(opts) {
  opts = opts || {};
  var sb = { console: console, JSON: JSON, Object: Object, Array: Array, String: String,
             Number: Number, Boolean: Boolean, Math: Math, Date: Date, Error: Error };
  if (opts.localStorage !== false) sb.localStorage = makeLocalStorage();
  if (opts.native) sb.STNative = opts.native;
  if (opts.hostObject) sb.chrome = { webview: { hostObjects: { sync: { STNative: opts.hostObject } } } };
  sb.window = sb;
  sb.globalThis = sb;
  vm.createContext(sb);
  vm.runInContext(CODE, sb, { filename: 'storage-bridge.js' });
  return sb;
}

function exercise(ls, label) {
  assert.strictEqual(ls.getItem('missing'), null, label + ': 缺失键应为 null');
  assert.strictEqual(ls.setItem('st.save.v1.auto', '{"v":"m0.1"}'), true, label + ': setItem 应成功');
  assert.strictEqual(ls.getItem('st.save.v1.auto'), '{"v":"m0.1"}', label + ': 读回应一致');
  ls.setItem('st.save.v1.slot.0', 'A');
  ls.setItem('st.save.v1.slot.1', 'B');
  assert.strictEqual(ls.length, 3, label + ': length 应为 3');
  var keys = [ls.key(0), ls.key(1), ls.key(2)].sort();
  assert.deepStrictEqual(keys, ['st.save.v1.auto', 'st.save.v1.slot.0', 'st.save.v1.slot.1'], label + ': key(i) 应可枚举');
  assert.strictEqual(ls.removeItem('st.save.v1.slot.0'), true, label + ': removeItem 应成功');
  assert.strictEqual(ls.getItem('st.save.v1.slot.0'), null, label + ': 删除后应为 null');
  assert.strictEqual(ls.length, 2, label + ': 删除后 length 应为 2');
  ls.clear();
  assert.strictEqual(ls.length, 0, label + ': clear 应清空');
}

/* 模拟 save.js 的 _get/_set/_del（源码 L3-runtime/save.js:27-29），验证零改动可用 */
function exerciseSaveJsShape(ls) {
  function _get(k) { try { return ls.getItem(k); } catch (e) { return null; } }
  function _set(k, v) { try { ls.setItem(k, v); return true; } catch (e) { return false; } }
  function _del(k) { try { ls.removeItem(k); return true; } catch (e) { return false; } }
  assert.strictEqual(_set('st.save.v1.slot.2', '{"v":"m0.1","lv":0}'), true, 'save.js _set');
  assert.strictEqual(_get('st.save.v1.slot.2'), '{"v":"m0.1","lv":0}', 'save.js _get');
  assert.strictEqual(_del('st.save.v1.slot.2'), true, 'save.js _del');
  assert.strictEqual(_get('st.save.v1.slot.2'), null, 'save.js _del 生效');
}

function run() {
  var results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: e.message }); }
  }

  test('浏览器版透传：localStorage 行为不变', function () {
    var sb = boot({});
    assert.strictEqual(sb.ST_STORAGE_INFO.mode, 'passthrough');
    assert.strictEqual(sb.ST_STORAGE_INFO.installed, true, '应成功覆盖 window.localStorage');
    exercise(sb.localStorage, 'passthrough');
    exerciseSaveJsShape(sb.localStorage);
  });

  test('Android STNative：存档走宿主文件桥接', function () {
    var n = makeNative();
    var sb = boot({ native: n });
    assert.strictEqual(sb.ST_STORAGE_INFO.mode, 'native');
    assert.strictEqual(sb.ST_STORAGE_INFO.installed, true);
    exercise(sb.localStorage, 'native');
    exerciseSaveJsShape(sb.localStorage);
  });

  test('Windows WebView2 hostObjects.sync：存档走宿主文件桥接', function () {
    var n = makeNative();
    var sb = boot({ hostObject: n });
    assert.strictEqual(sb.ST_STORAGE_INFO.mode, 'native');
    exercise(sb.localStorage, 'hostObject');
  });

  test('STNative 优先于 hostObject', function () {
    var a = makeNative(), b = makeNative();
    var sb = boot({ native: a, hostObject: b });
    sb.localStorage.setItem('k', 'v');
    assert.strictEqual(a._files.k, 'v', '应写入 STNative');
    assert.strictEqual(b._files.k, undefined, '不应写入 hostObject');
  });

  test('宿主抛异常时不崩溃，save.js 形态可兜底', function () {
    var sb = boot({ native: makeNative({ throwGet: true, throwSet: true }) });
    assert.strictEqual(sb.localStorage.getItem('x'), null);
    assert.strictEqual(sb.localStorage.setItem('x', 'y'), false);
    assert.strictEqual(sb.localStorage.removeItem('x'), true);
    assert.strictEqual(sb.localStorage.length, 0);
  });

  test('无 localStorage 环境：内存兜底不抛异常', function () {
    var sb = boot({ localStorage: false });
    assert.strictEqual(sb.ST_STORAGE_INFO.mode, 'memory');
    exercise(sb.localStorage, 'memory');
  });

  return results;
}

module.exports = { run: run };

if (require.main === module) {
  var rs = run();
  rs.forEach(function (r) { console.log((r.ok ? '  PASS  ' : '  FAIL  ') + r.name + (r.error ? ' :: ' + r.error : '')); });
  var failed = rs.filter(function (r) { return !r.ok; }).length;
  console.log('\n' + (rs.length - failed) + '/' + rs.length + ' passed');
  process.exit(failed ? 1 : 0);
}
