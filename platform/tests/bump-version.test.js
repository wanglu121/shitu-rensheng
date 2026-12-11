/* ============================================================================
 * platform/tests/bump-version.test.js —— 版本号递增逻辑
 * ----------------------------------------------------------------------------
 * 在临时目录上跑真实脚本逻辑：版本号递增、versionCode 递增、README 头部同步、
 * 以及「新版本必须比当前新」的拒绝条件。
 * ========================================================================== */
'use strict';

var fs = require('fs');
var os = require('os');
var path = require('path');
var assert = require('assert');

var bump = require('../scripts/bump-version.js');

function fixture() {
  var d = fs.mkdtempSync(path.join(os.tmpdir(), 'st-bump-'));
  fs.writeFileSync(path.join(d, 'version.json'),
    JSON.stringify({ version: '0.75', versionCode: 17, updatedAt: '2026-12-11' }, null, 2),
    'utf8');
  fs.writeFileSync(path.join(d, 'README.md'),
    '# 仕途人生（v0.75 试玩版）\n\n正文。\n', 'utf8');
  return d;
}

function rmDir(d) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) {} }

function run() {
  var results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: e.message }); }
  }

  test('bump：默认递增显示版本号与 versionCode，并同步 README 头部', function () {
    var d = fixture();
    try {
      var res = bump.applyBump(d, {});
      assert.strictEqual(res.to.version, '0.76');
      assert.strictEqual(res.to.versionCode, 18);
      var v = JSON.parse(fs.readFileSync(path.join(d, 'version.json'), 'utf8'));
      assert.strictEqual(v.version, '0.76');
      assert.strictEqual(v.versionCode, 18);
      var head = fs.readFileSync(path.join(d, 'README.md'), 'utf8').split('\n')[0];
      assert.ok(head.indexOf('v0.76') >= 0, 'README 头部应同步为 v0.76，实际：' + head);
      assert.ok(head.indexOf('v0.75') < 0, 'README 头部不应残留旧版本号');
    } finally { rmDir(d); }
  });

  test('bump：--code-only 只递增 versionCode，显示版本号不动', function () {
    var d = fixture();
    try {
      var res = bump.applyBump(d, { codeOnly: true });
      assert.strictEqual(res.to.version, '0.75');
      assert.strictEqual(res.to.versionCode, 18);
    } finally { rmDir(d); }
  });

  test('bump：显式指定版本号与 versionCode', function () {
    var d = fixture();
    try {
      var res = bump.applyBump(d, { version: '0.80', code: 18 });
      assert.strictEqual(res.to.version, '0.80');
      assert.strictEqual(res.to.versionCode, 18);
    } finally { rmDir(d); }
  });

  test('bump：--dry-run 不写任何文件', function () {
    var d = fixture();
    try {
      var before = fs.readFileSync(path.join(d, 'version.json'), 'utf8');
      var res = bump.applyBump(d, { dryRun: true });
      assert.strictEqual(res.to.version, '0.76');
      assert.strictEqual(fs.readFileSync(path.join(d, 'version.json'), 'utf8'), before, 'dry-run 不应改文件');
    } finally { rmDir(d); }
  });

  test('bump：versionCode 不递增时必须报错（避免覆盖更新被系统拒）', function () {
    var d = fixture();
    try {
      assert.throws(function () { bump.applyBump(d, { version: '0.75', code: 17 }); }, /比当前版本新/);
    } finally { rmDir(d); }
  });

  test('bump：version.json 字段非法时必须报错', function () {
    var d = fixture();
    try {
      fs.writeFileSync(path.join(d, 'version.json'), JSON.stringify({ version: 'x', versionCode: 1 }));
      assert.throws(function () { bump.applyBump(d, {}); }, /version 非法/);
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
