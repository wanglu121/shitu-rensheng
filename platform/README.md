# platform/ · Android 单端宿主

游戏只交付 Android。JS 规则与界面运行在 Android WebView 中，浏览器入口仅供开发调试，不再维护 Windows 宿主、安装器或双端资源同步。

## 目录

```text
platform/
  android/                      Android 工程
    app/src/main/java/com/wanglu/shitu/{MainActivity,StorageBridge}.java
    app/src/main/assets/         由 sync-assets.js 生成
  shared/storage-bridge.js      Android STNative / 开发调试 localStorage 垫片
  shared/file-storage-backend.js 端侧文件存储 Node 参考实现
  scripts/sync-assets.js        同步资源到 Android assets 并生成 SHA-256 清单
  scripts/build-android.ps1     Android APK 构建
  scripts/run-tests.js          平台与游戏回归
  tests/                        Node 测试
../version.json                 版本号唯一真源
```

## 存档

Android 宿主注入 `STNative`，存档写入应用私有 `filesDir/saves`，使用原子写入、校验和与 `.bak` 回退。开发调试未注入宿主时透传浏览器 `localStorage`；无可用存储时进入内存模式并明确告警。

新事务核心不兼容旧存档。覆盖安装后首次启动应重置旧 schema 存档。

## 构建与验收

```bash
node platform/scripts/sync-assets.js
node platform/scripts/run-tests.js --skip=effect,source-balance
```

Windows 构建机可运行：

```powershell
& platform\scripts\build-android.ps1
```

产物为 debug 与 release APK。release 签名读取不入库的 `platform/android/keystore.properties`；缺失时回退 debug 签名，仅供侧载。
