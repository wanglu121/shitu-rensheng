/* ============================================================================
 * platform/tests/version-consistency.test.js —— 版本号单一真源校验
 * ----------------------------------------------------------------------------
 * version.json 是版本号的唯一真源。Android build.gradle 必须从它取值，
 * README 头部的版本号必须与它一致。
 * 背景：曾出现 build.gradle 是 0.75/versionCode 17、README 首行仍写 v0.71 的漂移，
 * 安装包与文档对不上号，而且没有任何检查能发现。
 * ========================================================================== */
'use strict';

var fs = require('fs');
var path = require('path');
var assert = require('assert');

var ROOT = path.resolve(__dirname, '..', '..');
var VER_FILE = path.join(ROOT, 'version.json');
var GRADLE_FILE = path.join(ROOT, 'platform', 'android', 'app', 'build.gradle');
var README_FILE = path.join(ROOT, 'README.md');
var BOOT_FILE = path.join(ROOT, 'boot.js');

function run() {
  var results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: e.message }); }
  }

  test('version.json 存在且字段合法', function () {
    var v = JSON.parse(fs.readFileSync(VER_FILE, 'utf8'));
    assert.strictEqual(typeof v.version, 'string', 'version 应为字符串');
    assert.ok(/^\d+\.\d+(\.\d+)?$/.test(v.version), 'version 应形如 0.75，实际：' + v.version);
    assert.strictEqual(typeof v.versionCode, 'number', 'versionCode 应为数字');
    assert.ok(Number.isInteger(v.versionCode) && v.versionCode > 0, 'versionCode 应为正整数');
  });

  test('Android build.gradle 从 version.json 取版本号，不再硬编码', function () {
    var g = fs.readFileSync(GRADLE_FILE, 'utf8');
    assert.ok(g.indexOf('version.json') >= 0, 'build.gradle 应引用 version.json');
    assert.ok(/versionCode\s+ver\.versionCode/.test(g), 'versionCode 应取自 version.json');
    assert.ok(/versionName\s+ver\.version\b/.test(g), 'versionName 应取自 version.json');
    assert.ok(!/versionCode\s+\d+/.test(g), 'build.gradle 不应硬编码 versionCode');
    assert.ok(!/versionName\s+'[^']*'/.test(g), 'build.gradle 不应硬编码 versionName');
  });

  test('README 头部版本号与 version.json 一致', function () {
    var v = JSON.parse(fs.readFileSync(VER_FILE, 'utf8'));
    var head = fs.readFileSync(README_FILE, 'utf8').split('\n').slice(0, 6).join('\n');
    assert.ok(head.indexOf('v' + v.version) >= 0,
      'README 前 6 行应包含 v' + v.version + '，实际头部：' + JSON.stringify(head.slice(0, 80)));
  });

  test('boot.js 显示版本号（设置页）与 version.json 一致', function () {
    var v = JSON.parse(fs.readFileSync(VER_FILE, 'utf8'));
    var b = fs.readFileSync(BOOT_FILE, 'utf8');
    assert.ok(b.indexOf("ST.APP_VERSION = '" + v.version + "'") >= 0,
      'boot.js APP_VERSION 应为 ' + v.version);
    assert.ok(b.indexOf('ST.APP_VERSION_CODE = ' + v.versionCode) >= 0,
      'boot.js APP_VERSION_CODE 应为 ' + v.versionCode);
  });

  test('release 构建具备专用签名配置（缺密钥时明确回退 debug）', function () {
    var g = fs.readFileSync(GRADLE_FILE, 'utf8');
    assert.ok(/signingConfigs/.test(g), 'build.gradle 应声明 signingConfigs');
    assert.ok(/keystore\.properties/.test(g), 'build.gradle 应读取 keystore.properties');
    assert.ok(/signingConfig signingConfigs\.release/.test(g), '有专用密钥时 release 应使用 release 签名');
    assert.ok(/signingConfig signingConfigs\.debug/.test(g), '缺密钥时 release 应显式回退 debug 签名并告警');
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
