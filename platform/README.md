# platform/ · 双端宿主工程（M1）

依据：交付方案 v1.5 §3.5.1（Q13 具体选型）。**本目录是新增的宿主层，规则层 L0–L5 保持零改动**（除 Q6.1 明确要求的 `entry.js` 玩法改动）。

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

覆盖：垫片三模式与异常兜底、`save.js` 调用形态兼容、Q6.1 四档入池抽样、两端资源清单同源、Q16 机械红线扫描。

## 存档怎么做到"刷新不丢"

1. `index.html` 第一个脚本是垫片；它检测宿主注入的 `STNative`（Android）或 `chrome.webview.hostObjects.sync.STNative`（Windows WebView2）。
2. 检测到就把 `window.localStorage` 覆盖为转发到宿主的实现；宿主把每个存档键写成一个 JSON 文件（含 SHA-256 校验和），**原子写入 + `.bak` 备份 + 损坏回退**。
3. 未检测到宿主（浏览器版过渡期试玩）则**透传原生 localStorage**，行为与改造前完全一致。
4. 仓库 `L3-runtime/save.js` 只用 `getItem/setItem/removeItem`，因此**零改动**。

存档位置：Windows `%LOCALAPPDATA%\ShituRensheng\saves`；Android 应用私有 `filesDir/saves`。两端独立，不做跨端迁移（Q10），不加密（Q11）。

## M2 构建步骤（本轮未编译）

**Windows**（本机已装 WebView2 Runtime 158 / .NET 8 Desktop Runtime，**缺 .NET 8 SDK**）：
1. 安装 .NET 8 SDK。
2. `node platform/scripts/sync-assets.js`（生成 `platform/windows/assets/`）。
3. `cd platform/windows && dotnet restore && dotnet build -c Release`。
4. `dotnet publish -c Release -r win-x64 --self-contained false`（产出免安装/可安装包由发布流程决定）。

**Android**（本机 Android Studio 2026.2.2.9 / SDK API 37 / build-tools 36 / JDK 27 已装）：
1. `node platform/scripts/sync-assets.js`（生成 `platform/android/app/src/main/assets/`）。
2. 用 Android Studio 打开 `platform/android/`，按提示同步 Gradle/AGP 版本。
3. Build → Build Bundle(s) / APK(s) → Build APK；本机 AVD `Medium_Phone_API_37.0` 可直接调试。
4. 构建脚本需显式设置 `ANDROID_HOME` / `JAVA_HOME`（本机未设，实体在 `D:\Code\Downloads\sdk` 与 `D:\Code\Downloads\jdk`）。

## 明确未做（见 IMPLEMENTATION-PLAN.md）

- 未编译出安装包/APK（缺 .NET 8 SDK；Android 侧 Gradle 需联网拉依赖）。
- 两套 UI 交互范式（Q18）、`deptprofiles` 全量 37 条线的语料覆盖（Q6.1 完整覆盖）、B1–B9 数值调平 —— 留 M4。
- 前后台自动存档与崩溃恢复的端到端验证 —— 留 M3。
