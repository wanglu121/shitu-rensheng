/* storage-bridge 测试：Node 直跑，或由 scripts/run-tests.js 调用 */
'use strict';
var vm = require('vm');
var fs = require('fs');
var path = require('path');
var assert = require('assert');

var CODE = fs.readFileSync(path.join(__dirname, '..', 'shared', 'storage-bridge.js'), 'utf8');
var SAVE_CODE = fs.readFileSync(path.join(__dirname, '..', '..', 'L3-runtime', 'save.js'), 'utf8');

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
      if (opts.refuseSet) return false;
      files[k] = String(v); return true;
    },
    removeItem: function (k) {
      if (opts.throwRemove) throw new Error('native delete failed');
      if (opts.refuseRemove) return false;
      delete files[k]; return true;
    },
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
  sb.window = sb;
  sb.globalThis = sb;
  vm.createContext(sb);
  vm.runInContext(CODE, sb, { filename: 'storage-bridge.js' });
  sb.ST = { cfg: { ranks: { byLv: function () { return { name: '科员' }; } } }, svc: {} };
  sb.btoa = function (s) { return Buffer.from(s, 'binary').toString('base64'); };
  sb.atob = function (s) { return Buffer.from(s, 'base64').toString('binary'); };
  vm.runInContext(SAVE_CODE, sb, { filename: 'save.js' });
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

/* 加载真实存档实现，不在测试里复制其逻辑。 */
function state(name) {
  return { v: 'm0.1', lv: 0, name: name || '测试员', age: 22,
    date: { y: 1, m: 1 }, post: {}, attrs: { rep: 60, sub: 60, net: 30, health: 90 },
    panels: {}, stats: { months: 0 }, perf: {}, polLedger: [],
    core2: { schema: 3, month: 1, matters: [], projects: [],
      ledgers: { trust: 50, team: 55, rep: 52, risk: 18, achievement: 0 },
      perfYear: { weighted: 0, weight: 0, items: [] },
      ledgerEntries: [], achievementLedger: [], riskLedger: [],
      resultLog: [], perfHistory: [], consequences: [], team: null,
      grassrootsCadres: null } };
}
function exerciseSave(sb) {
  var save = sb.ST.rt.save, s = state();
  assert.strictEqual(save.write(s), true);
  assert.strictEqual(save.read().name, s.name);
  assert.strictEqual(save.slotWrite(s, 2), true);
  assert.strictEqual(save.slotRead('2').name, s.name);
  assert.strictEqual(save.loadSlot('2').name, s.name);
  assert.strictEqual(save.deleteSlot('2'), true);
  assert.strictEqual(save.slotRead(2), null);
  assert.strictEqual(save.importText(save.exportText(s)), true);
  assert.strictEqual(save.slotInfo('auto').name, s.name);
  assert.strictEqual(sb.localStorage.getItem('undefined'), null);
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
    exerciseSave(sb);
  });

  test('Android STNative：存档走宿主文件桥接', function () {
    var n = makeNative();
    var sb = boot({ native: n });
    assert.strictEqual(sb.ST_STORAGE_INFO.mode, 'native');
    assert.strictEqual(sb.ST_STORAGE_INFO.installed, true);
    exercise(sb.localStorage, 'native');
    exerciseSave(sb);
  });

  test('宿主抛异常时不崩溃，save.js 形态可兜底', function () {
    var sb = boot({ native: makeNative({ throwGet: true, throwSet: true }) });
    assert.strictEqual(sb.localStorage.getItem('x'), null);
    assert.strictEqual(sb.localStorage.setItem('x', 'y'), false);
    assert.strictEqual(sb.localStorage.removeItem('x'), true);
    assert.strictEqual(sb.localStorage.length, 0);
  });

  test('落盘回执：flush 如实报告 native 成败，memory 恒 false（R8）', function () {
    var okNative = makeNative(); okNative.flush = function () { return true; };
    var sb1 = boot({ native: okNative });
    assert.strictEqual(sb1.ST_STORAGE_INFO.flush(), true);
    assert.strictEqual(sb1.ST.rt.save.flushWrite(state()).ok, true);
    assert.strictEqual(sb1.ST.rt.save.verify('auto').ok, true);

    var badNative = makeNative(); badNative.flush = function () { return false; };
    var sb2 = boot({ native: badNative });
    assert.strictEqual(sb2.ST_STORAGE_INFO.flush(), false);
    var receipt = sb2.ST.rt.save.flushWrite(state());
    assert.strictEqual(receipt.written, true, '入队成功');
    assert.strictEqual(receipt.ok, false, '落盘未确认不得报成功');
    assert.strictEqual(sb2.ST.rt.save.verify('auto').ok, false);

    var sb3 = boot({ localStorage: false });
    assert.strictEqual(sb3.ST_STORAGE_INFO.flush(), false, 'memory 模式不落盘');
    assert.strictEqual(sb3.ST.rt.save.verify('auto').ok, false);

    var sb4 = boot({});
    assert.strictEqual(sb4.ST_STORAGE_INFO.flush(), true, 'localStorage 同步写即落盘');
  });

  test('导入长度上限：超限拒绝且不覆盖（R7）', function () {
    var sb = boot({}), save = sb.ST.rt.save;
    save.slotWrite(state('正常档'), 0);
    assert.throws(function () {
      save.importText('A'.repeat(save.MAX_IMPORT_CHARS + 1), 0);
    }, /过长/);
    assert.strictEqual(save.slotRead(0).name, '正常档');
  });

  test('无 localStorage 环境：内存兜底不抛异常', function () {
    var sb = boot({ localStorage: false });
    assert.strictEqual(sb.ST_STORAGE_INFO.mode, 'memory');
    exercise(sb.localStorage, 'memory');
    exerciseSave(sb);
  });

  test('真实 save：宿主返回 false / 抛异常均不得报告写入和删除成功', function () {
    [{ refuseSet: true, refuseRemove: true }, { throwSet: true, throwRemove: true }].forEach(function (opts) {
      var sb = boot({ native: makeNative(opts) }), save = sb.ST.rt.save;
      var s = state('失败档');
      assert.strictEqual(save.write(s), false);
      assert.strictEqual(save.slotWrite(s, 0), false);
      assert.strictEqual(save.importText(save.exportText(s)), false);
      assert.strictEqual(save.clear(), false);
      assert.strictEqual(save.deleteSlot(0), false);
    });
  });

  test('真实 save：槽位统一、非法参数不写键、不删除、不覆盖', function () {
    var sb = boot({}), save = sb.ST.rt.save, s = { v: 1, name: '甲' };
    save.write(s); save.slotWrite(s);
    assert.strictEqual(save.keyFor(), save.AUTO);
    assert.strictEqual(save.slotRead().name, '甲');
    [-1, 9, 18, 0.5, NaN, Infinity, '', 'bad', {}, [], true].forEach(function (slot) {
      var before = sb.localStorage.length;
      assert.strictEqual(save.keyFor(slot), null);
      assert.strictEqual(save.slotWrite(s, slot), false);
      assert.strictEqual(save.slotRead(slot), null);
      assert.strictEqual(save.loadSlot(slot), null);
      assert.strictEqual(save.slotInfo(slot), null);
      assert.strictEqual(save.slotRemove(slot), false);
      assert.strictEqual(save.deleteSlot(slot), false);
      assert.strictEqual(sb.localStorage.length, before);
    });
    assert.strictEqual(save.slotWrite({ v: 1, name: '乙' }, 'auto'), true);
    assert.strictEqual(save.read().name, '乙');
    assert.strictEqual(save.slotRead(0).name, '甲');
    assert.strictEqual(save.slotInfo().slot, 'auto');
  });

  test('真实 save：手动续玩写 auto 失败不返回成功、不破坏旧档；迁移失败保留 legacy', function () {
    var n = makeNative({ refuseSet: true }), sb = boot({ native: n }), save = sb.ST.rt.save;
    n._files[save.AUTO] = '{"v":1,"name":"原自动档"}';
    n._files[save.SLOTS[0]] = '{"v":1,"name":"手动档"}';
    n._files[save.LEGACY] = '{"v":1,"name":"旧版档"}';
    assert.strictEqual(save.loadSlot(0), null);
    assert.strictEqual(save.read().name, '原自动档');
    assert.strictEqual(save.migrate(), false);
    assert.ok(n._files[save.LEGACY]);
    assert.strictEqual(save.slotRead(0).name, '手动档');
  });

  test('真实 save：搁置权重和有效空月事件原样恢复；循环状态报告写入失败', function () {
    var sb = boot({}), save = sb.ST.rt.save, regenerated = 0;
    sb.ST.svc.gen = { monthly: function () { regenerated++; } };
    var s = { v: 1, evSkip: { 'gov.C4.a': 3 }, monthEvents: { items: [], done: [] } };
    assert.strictEqual(save.write(s), true);
    assert.strictEqual(save.read().evSkip['gov.C4.a'], 3);
    assert.strictEqual(regenerated, 0);
    s.self = s;
    assert.strictEqual(save.write(s), false);
  });

  test('真实 save：缺字段、非法日期或数值的导入不得覆盖有效档', function () {
    var sb = boot({}), save = sb.ST.rt.save, before = state('正常档');
    save.slotWrite(before, 0);
    [{ v: 1 }, Object.assign(state(), { date: { y: 1, m: 13 } }),
      Object.assign(state(), { lv: -1 }), Object.assign(state(), { attrs: {} })].forEach(function (s) {
      assert.throws(function () { save.importText(save.exportText(s), 0); }, /存档/);
      assert.strictEqual(save.slotRead(0).name, '正常档');
    });
  });

  test('真实 save：准备损坏档失败时返回 null，自动档还能回退手动档', function () {
    var sb = boot({}), save = sb.ST.rt.save;
    sb.ST.svc.postpath = { refresh: function (s) { if (!s.post) throw new Error('bad post'); } };
    sb.localStorage.setItem(save.AUTO, '{"v":1}');
    save.slotWrite(state('后备档'), 0);
    assert.strictEqual(save.read().name, '后备档');
    assert.strictEqual(save.loadSlot('auto'), null);
    assert.strictEqual(save.slotRead(7), null);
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
