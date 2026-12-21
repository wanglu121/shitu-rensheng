'use strict';
/* 原生 JVM 验证：
 *   JSON_JAR=/path/to/json.jar ANDROID_JAR=/path/to/android-all.jar \
 *     node platform/scripts/test-android-storage.js
 * 需要 JDK >=17。
 * 两个 jar 都必须在 classpath 上：StorageBridge 引用 android.content.Context 与
 * android.util.Log，只给 org.json 会报「程序包android.util不存在」。
 * 本测试不代替 Android APK/设备验收。
 */
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const root = path.resolve(__dirname, '../..');
const jar = process.env.JSON_JAR, androidJar = process.env.ANDROID_JAR;
if (!jar || !fs.existsSync(jar)) {
  console.error('JSON_JAR must point to an org.json JAR; JDK >=17 is required.');
  process.exit(1);
}
if (!androidJar || !fs.existsSync(androidJar)) {
  console.error('ANDROID_JAR must point to an android-all JAR（提供 android.* 类，缺它无法编译 StorageBridge）。');
  process.exit(1);
}
const classpath = [jar, androidJar].join(path.delimiter);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'st-native-'));
try {
  const sources = [
    'platform/tests/native/android/content/Context.java',
    'platform/tests/native/android/webkit/JavascriptInterface.java',
    'platform/tests/native/StorageBridgeTest.java',
    'platform/android/app/src/main/java/com/wanglu/shitu/StorageBridge.java'
  ].map(rel => path.join(root, rel));
  cp.execFileSync('javac', ['--release', '17', '-cp', classpath, '-d', dir, ...sources], { stdio: 'inherit' });
  cp.execFileSync('java', ['-cp', [dir, classpath].join(path.delimiter), 'StorageBridgeTest', dir], { stdio: 'inherit' });
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
