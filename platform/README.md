# platform/ · 双端宿主工程（M1）

依据：交付方案 v1.5 §3.5.1（Q13 具体选型）。本页保留 M1/M2 阶段的工程与环境记录。2026-12-09 起按用户授权同时维护宿主与规则层，当前行为和实际验收范围以 [项目改造记录](../docs/PROJECT-IMPROVEMENTS.md) 为准。

## 目录

```
platform/
  shared/storage-bridge.js      localStorage 兼容垫片（三模式），注入到 index.html 最前
  windows/                      .NET 8 WPF + WebView2 工程源码
    ShituRensheng.Windows.csproj / App.xaml(.cs) / MainWindow.xaml(.cs) / StorageBridge.cs
    assets/                     由 sync-assets.js 生成（不手工编辑）
  android/                      Android Studio 原生工程源码
    settings.gradle / build.gradle / app/build.gradle / AndroidManifest.xml
    app/src/main/java/com/wanglu/shitu/{MainActivity,StorageBridge}.java
    app/src/main/assets/         由 sync-assets.js 生成
  scripts/
    sync-assets.js               按 index.html 引用顺序同步资源到两端 + SHA-256 清单
    content-scan.js              Q16 三类硬禁扫描（机械类走词表，语义类出人工复核清单）
    content-redlines.json        词表（由用户维护，仓库不预置现实政治专名）
    run-tests.js                 M1 一键验收
  tests/                        Node 测试（无第三方依赖）
docs/IMPLEMENTATION-PLAN.md     分阶段实施规划
```

## 一条命令验收

```bash
node platform/scripts/run-tests.js
```

覆盖：垫片三模式、真实 `save.js` 的写入/删除失败与导入校验、四档入池抽样、Node 文件备份回退、两端实际资源哈希、破坏资源的故障测试，以及机械红线扫描。该命令不编译 Java/C#，不代表原生安装包已经验收。

只读校验已有资源（不会重同步掩盖损坏）：

```bash
node platform/scripts/sync-assets.js --check
```

Android 存储类的可选 JVM 验证（需 JDK ≥17 与本地 `org.json` JAR；不自动下载）：

```bash
JSON_JAR=/path/to/org-json.jar node platform/scripts/test-android-storage.js
```

## 存档怎么做到"刷新不丢"

1. `index.html` 第一个脚本是垫片；它检测宿主注入的 `STNative`（Android）或 `chrome.webview.hostObjects.sync.STNative`（Windows WebView2）。
2. 检测到就把 `window.localStorage` 覆盖为转发到宿主的实现；宿主把每个存档键写成一个 JSON 文件（含 SHA-256 校验和），**原子写入 + `.bak` 备份 + 损坏回退**。
3. 未检测到宿主（浏览器版过渡期试玩）则**透传原生 localStorage**，行为与改造前完全一致。
4. `L3-runtime/save.js` 同时接受浏览器成功时的 `undefined` 和宿主布尔返回值；宿主返回 `false` 或抛异常时，存档接口返回失败。手动保存、导入和删除界面据此显示实际结果。

存档位置：Windows `%LOCALAPPDATA%\ShituRensheng\saves`；Android 应用私有 `filesDir/saves`。两端独立，不做跨端迁移（Q10），不加密（Q11）。

## M2 构建步骤（已可出包）

两个脚本都会**先自动跑一次 `sync-assets.js`**，避免出现「壳子是新的、包里的规则层还是旧的」。

**Windows**（.NET 8 SDK 实体在 `D:\Code\Downloads\dotnet`，WebView2 Runtime 158 / Desktop Runtime 8.0.7 已装）：

```powershell
& platform\scripts\build-windows.ps1
```

产物：`platform/windows/bin/Release/net8.0-windows/`（含 `仕途人生.exe`、`assets/` 与原生 `WebView2Loader.dll`）。
依赖机器上已装 .NET 8 Desktop Runtime 与 Edge WebView2 浏览器运行时（系统提供）。
**注意**：`WebView2Loader.dll` 是 WebView2 SDK 的原生加载器，已由本 csproj 的生成后事件扁平拷入输出目录，
必须随 `仕途人生.exe` 一起发布；若遗漏，运行时会报
`Unable to load DLL 'WebView2Loader.dll' (0x8007007E)`。打包时切勿只挑托管 DLL 而漏掉它。

**Android**（Android Studio 2026.2.2.9 / SDK API 37 / build-tools 36 / JDK 来自 AS 自带 JBR）：

```powershell
& platform\scripts\build-android.ps1
```

产物：`platform/android/app/build/outputs/apk/debug/app-debug.apk`（debug 签名，可直接侧载调试）。
脚本会显式设置 `ANDROID_HOME=D:\Code\Downloads\sdk`、`JAVA_HOME=<AS>\jbr`，并自动挑选
`D:\Code\Downloads\gradle` 下版本号最高的 gradle。

**验证包里资源与源码同源**：比对产物内 `assets/**` 与仓库源文件的 SHA-256，应当 0 不一致
（`assets-manifest.json` 是 sync 生成物，源里没有属正常）。

## 明确未做（见 IMPLEMENTATION-PLAN.md）

- 发布级签名与正式安装器（当前 Windows 为免安装目录、Android 为 debug 签名 APK）。
- 两套 UI 交互范式（Q18）、`deptprofiles` 全量 37 条线的语料覆盖（Q6.1 完整覆盖）、B1–B9 数值调平 —— 留 M4。
- 前后台自动存档与崩溃恢复的端到端验证 —— 留 M3。
