/* ============================================================================
 * platform/tests/file-storage-backend.test.js —— M3 存档闭环端到端测试
 * ----------------------------------------------------------------------------
 * 两层：
 *   ① backend 单元：直接驱动 file-storage-backend.js（Node 行为契约参考），
 *      覆盖 校验和损坏回退 .bak / 正式与 .bak 都坏返回 null / 崩溃残留 .tmp 不污染 /
 *      删除彻底（修复「删除后仍能读回」bug）/ 算法对齐（文件名·信封·checksum）。
 *   ② 端到端：用**真实 save.js** + **真实 storage-bridge.js** 走 native 路径，
 *      模拟「写入 → 杀进程/重启 → 读档完整还原」「篡改文件安全回退」「空目录启动」。
 * 该测试不编译 Java/C#，不能代替原生安装包验收。Windows 既有大写文件名/
 * PascalCase 信封仍保持兼容，Node 与 Android 使用小写。
 * 用法：node platform/scripts/run-tests.js（自动纳入）或 node 本文件。
 * ========================================================================== */
'use strict';

var fs = require('fs');
var os = require('os');
var path = require('path');
var vm = require('vm');
var crypto = require('crypto');
var assert = require('assert');

var Backend = require('../shared/file-storage-backend.js');
var BRIDGE_CODE = fs.readFileSync(path.join(__dirname, '..', 'shared', 'storage-bridge.js'), 'utf8');
var SAVE_CODE = fs.readFileSync(path.join(__dirname, '..', '..', 'L3-runtime', 'save.js'), 'utf8');

function sha256(s) { return crypto.createHash('sha256').update(s, 'utf8').digest('hex'); }
function tmpDir() { return fs.mkdtempSync(path.join(os.tmpdir(), 'st-m3-')); }
function rmDir(d) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) {} }

/* ---- 端到端沙箱：真实 storage-bridge + 真实 save.js，STNative 指向本目录文件 ---- */
function boot(dir) {
  var sb = {
    console: console, JSON: JSON, Object: Object, Array: Array, String: String,
    Number: Number, Boolean: Boolean, Math: Math, Date: Date, Error: Error,
    STNative: new Backend(dir)
  };
  sb.window = sb;
  sb.globalThis = sb;
  vm.createContext(sb);
  vm.runInContext(BRIDGE_CODE, sb, { filename: 'storage-bridge.js' });
  sb.window.ST = { cfg: { ranks: { byLv: function () { return { name: '' }; } } }, svc: {} };
  vm.runInContext(SAVE_CODE, sb, { filename: 'save.js' });
  return sb;
}

/* 模拟「重启」：丢弃旧内存，用同一目录重新构造 bridge+save（新进程语义） */
function reboot(dir) { return boot(dir); }

function fakeState(over) {
  return Object.assign({
    v: 1, rankSystem: 'foundation', name: '测试员', age: 22, lv: 0, date: { y: 1, m: 1 }, seed: 'seed-x',
    post: { deptName: '公安局', title: '科员', band: 'core' }
  }, over || {});
}

function run() {
  var results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: e.message + '\n' + (e.stack || '') }); }
  }

  /* ============ ① backend 单元 ============ */
  test('backend：基本 写/读/删/listKeys', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      assert.strictEqual(b.setItem('k', 'v'), true);
      assert.strictEqual(b.getItem('k'), 'v');
      assert.strictEqual(b.setItem('k2', 'v2'), true);
      assert.deepStrictEqual(JSON.parse(b.listKeys()).sort(), ['k', 'k2']);
      assert.strictEqual(b.removeItem('k'), true);
      assert.strictEqual(b.getItem('k'), null);
      assert.deepStrictEqual(JSON.parse(b.listKeys()), ['k2']);
    } finally { rmDir(d); }
  });

  test('backend：校验和损坏 → 回退 .bak（写入两次后破坏正式）', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      b.setItem('k', 'v1');
      b.setItem('k', 'v2');                       // 此时 .bak 为 v1 信封
      var f = b._fileOf('k');
      fs.writeFileSync(f, '{"key":"k","value":"CORRUPT","checksum":"deadbeef"}'); // 正式损坏
      assert.strictEqual(b.getItem('k'), 'v1', '应回退到 .bak 的值');
    } finally { rmDir(d); }
  });

  test('backend：正式与 .bak 都损坏 → 返回 null（不抛异常）', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      b.setItem('k', 'v1');
      var f = b._fileOf('k');
      fs.writeFileSync(f, 'garbage');
      fs.writeFileSync(f + '.bak', 'garbage');
      assert.strictEqual(b.getItem('k'), null);
    } finally { rmDir(d); }
  });

  test('backend：崩溃残留 .tmp 不污染读取与列表', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      b.setItem('k', 'v');
      var f = b._fileOf('k');
      fs.writeFileSync(f + '.tmp', '{broken');     // 模拟写入中断残留
      assert.strictEqual(b.getItem('k'), 'v', '应读正式文件，忽略 .tmp');
      assert.deepStrictEqual(JSON.parse(b.listKeys()), ['k'], '.tmp 不应进入列表');
    } finally { rmDir(d); }
  });

  test('backend：removeItem 彻底删除（不残留可恢复 .bak/.tmp）', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      b.setItem('k', 'v');
      b.removeItem('k');
      assert.strictEqual(b.getItem('k'), null, '删除后读取应为 null');
      assert.strictEqual(fs.existsSync(b._fileOf('k')), false, '正式文件应被删');
      assert.strictEqual(fs.existsSync(b._fileOf('k') + '.bak'), false, '.bak 不应残留（否则删除失效）');
      assert.strictEqual(fs.existsSync(b._fileOf('k') + '.tmp'), false);
    } finally { rmDir(d); }
  });

  test('backend：Node 文件名 / 信封 / checksum 契约', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      var key = 'st.save.v1.auto';
      var val = JSON.stringify({ v: 1, name: 'x', date: { y: 2, m: 3 } });
      b.setItem(key, val);
      var expectName = sha256(key).substring(0, 32) + '.json';
      assert.strictEqual(path.basename(b._fileOf(key)), expectName, '文件名必须为 sha256(key) 前 32 位 + .json');
      var o = JSON.parse(fs.readFileSync(b._fileOf(key), 'utf8'));
      assert.strictEqual(o.key, key);
      assert.strictEqual(o.value, val);
      assert.strictEqual(o.checksum, sha256(val), 'checksum 必须为 sha256(value)');
    } finally { rmDir(d); }
  });

  test('backend：文件名与 key 哈希不一致的存档不得进入 listKeys', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      b.setItem('k', 'v');
      // 模拟被改名/复制过来的文件：内容合法，但文件名已不对应 key 的哈希
      fs.copyFileSync(b._fileOf('k'), path.join(d, '0000000000000000000000000000dead.json'));
      assert.deepStrictEqual(JSON.parse(b.listKeys()), ['k'],
        '文件名不匹配的存档不得出现在列表里（与 Android/Windows 同一口径）');
    } finally { rmDir(d); }
  });

  test('backend：正式文件损坏后再次保存，不能覆盖有效备份', function () {
    var d = tmpDir();
    try {
      var b = new Backend(d);
      assert.strictEqual(b.setItem('k', 'v1'), true);
      assert.strictEqual(b.setItem('k', 'v2'), true);
      fs.writeFileSync(b._fileOf('k'), 'corrupt');
      assert.strictEqual(b.setItem('k', 'v3'), true);
      fs.writeFileSync(b._fileOf('k'), 'corrupt-again');
      assert.strictEqual(b.getItem('k'), 'v1', '有效备份仍在');
    } finally { rmDir(d); }
  });

  test('backend：替换失败保留正式文件和有效备份', function () {
    var d = tmpDir(), rename = fs.renameSync;
    try {
      var b = new Backend(d);
      b.setItem('k', 'before');
      fs.renameSync = function () { throw new Error('injected rename failure'); };
      assert.strictEqual(b.setItem('k', 'after'), false);
      assert.strictEqual(b.getItem('k'), 'before');
      assert.strictEqual(fs.existsSync(b._fileOf('k')), true, '不能先 unlink 正式文件');
    } finally { fs.renameSync = rename; rmDir(d); }
  });

  /* ============ ② 端到端：真实 save.js + storage-bridge(native) ============ */
  test('E2E：写入多槽位+auto → 杀进程重启 → 读档完整还原', function () {
    var d = tmpDir();
    try {
      var s1 = boot(d), ST1 = s1.window.ST.rt.save;
      var auto = fakeState({ name: '甲', lv: 2, date: { y: 5, m: 3 }, seed: 's1' });
      ST1.write(auto);
      ST1.slotWrite(fakeState({ name: '乙', lv: 5, seed: 's2' }), 0);
      ST1.slotWrite(fakeState({ name: '丙', lv: 7, seed: 's3' }), 3);
      ST1.slotWrite(fakeState({ name: '丁', seed: 's4' }), 7);
      // 模拟进程退出（丢弃 s1 内存）
      var s2 = reboot(d), ST2 = s2.window.ST.rt.save;   // 重启：同目录、新内存
      var r = ST2.read();
      assert.ok(r, 'auto 应可还原');
      assert.strictEqual(r.name, '甲'); assert.strictEqual(r.lv, 2); assert.strictEqual(r.date.y, 5);
      assert.strictEqual(ST2.slotRead(0).name, '乙');
      assert.strictEqual(ST2.slotRead(3).name, '丙');
      assert.strictEqual(ST2.slotRead(7).name, '丁');
      var list = ST2.slotList();
      assert.strictEqual(list.slots.length, 3, '应有 3 个手动槽位');
      assert.ok(list.auto, 'auto 槽位应非空');
      assert.strictEqual(list.legacy, false);
    } finally { rmDir(d); }
  });

  test('E2E：auto 存档文件被篡改 → 重启安全回退 .bak', function () {
    var d = tmpDir();
    try {
      var s1 = boot(d), ST1 = s1.window.ST.rt.save;
      ST1.write(fakeState({ name: '旧', seed: 'a' }));   // v1
      ST1.write(fakeState({ name: '新', seed: 'b' }));   // v2，.bak 为 v1
      // 破坏 auto 正式文件
      var b = s1.STNative;
      fs.writeFileSync(b._fileOf('st.save.v1.auto'), '{"key":"st.save.v1.auto","value":"X","checksum":"bad"}');
      var s2 = reboot(d), ST2 = s2.window.ST.rt.save;
      var r = ST2.read();
      assert.ok(r, '应从 .bak 回退还原');
      assert.strictEqual(r.name, '旧', '回退后应为 .bak 中的旧档');
    } finally { rmDir(d); }
  });

  test('E2E：删除槽位彻底生效（验证 removeItem bug 修复）', function () {
    var d = tmpDir();
    try {
      var s1 = boot(d), ST1 = s1.window.ST.rt.save;
      ST1.slotWrite(fakeState({ name: '待删', seed: 'z' }), 2);
      var s1b = reboot(d), ST1b = s1b.window.ST.rt.save;
      assert.strictEqual(ST1b.slotRead(2).name, '待删', '删前可读');
      ST1b.deleteSlot(2);                                  // 删除
      var s2 = reboot(d), ST2 = s2.window.ST.rt.save;
      assert.strictEqual(ST2.slotRead(2), null, '删后读应为 null（不能回退 .bak）');
      var list = ST2.slotList();
      assert.ok(!list.slots.some(function (x) { return x.slot === 2; }), '槽位列表不应含已删槽');
      // 磁盘层面：.bak 不应残留
      var backend = new Backend(d);
      assert.strictEqual(fs.existsSync(backend._fileOf('st.save.v1.slot.2') + '.bak'), false, '删除后不应残留 .bak');
    } finally { rmDir(d); }
  });

  test('E2E：空目录首次启动不崩溃，读档返回 null', function () {
    var d = tmpDir();
    try {
      var s = boot(d), ST = s.window.ST.rt.save;
      assert.strictEqual(ST.read(), null, '无存档时 read 应返回 null');
      var list = ST.slotList();
      assert.strictEqual(list.slots.length, 0);
      assert.strictEqual(list.auto, null);
      assert.strictEqual(list.legacy, false);
    } finally { rmDir(d); }
  });

  test('E2E：storage-bridge 模式应为 native（非 passthrough/memory）', function () {
    var d = tmpDir();
    try {
      var s = boot(d);
      assert.strictEqual(s.ST_STORAGE_INFO.mode, 'native', '安装包内应走 native 桥接');
      assert.strictEqual(s.ST_STORAGE_INFO.installed, true);
    } finally { rmDir(d); }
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
