'use strict';
/* 可选原生 JVM 验证：JSON_JAR=/path/to/org-json.jar node platform/scripts/test-android-storage.js
 * 需要 JDK >=17；不自动下载依赖。该测试不代替 Android APK/设备验收。
 */
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const root = path.resolve(__dirname, '../..'), jar = process.env.JSON_JAR;
if (!jar || !fs.existsSync(jar)) {
  console.error('JSON_JAR must point to an org.json JAR; JDK >=17 is required.');
  process.exit(1);
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'st-native-'));
try {
  const sources = [
    'platform/tests/native/android/content/Context.java',
    'platform/tests/native/android/webkit/JavascriptInterface.java',
    'platform/tests/native/StorageBridgeTest.java',
    'platform/android/app/src/main/java/com/wanglu/shitu/StorageBridge.java'
  ].map(rel => path.join(root, rel));
  cp.execFileSync('javac', ['--release', '17', '-cp', jar, '-d', dir, ...sources], { stdio: 'inherit' });
  cp.execFileSync('java', ['-cp', dir + path.delimiter + jar, 'StorageBridgeTest', dir], { stdio: 'inherit' });
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
