# platform/ · 双端宿主工程

依据：交付方案 v1.5 §3.5.1（Q13 具体选型）。本页保留工程与环境记录；**当前行为和实际验收范围以 [项目改造记录](../docs/PROJECT-IMPROVEMENTS.md) 为准**，端侧存档的完整契约见 [端侧存档契约](../docs/STORAGE-CONTRACT.md)。

## 目录

```
platform/
  shared/storage-bridge.js      localStorage 兼容垫片（三模式），注入到 index.html 最前
  shared/file-storage-backend.js  端侧文件存储的 Node 参考实现（行为契约真源）
  windows/                      .NET 8 WPF + WebView2 工程源码
    ShituRensheng.Windows.csproj / App.xaml(.cs) / MainWindow.xaml(.cs) / StorageBridge.cs
    installer/ShituRensheng.iss   Inno Setup 6 安装器脚本
    assets/                     由 sync-assets.js 生成（不手工编辑）
  android/                      Android Studio 原生工程源码
    settings.gradle / build.gradle / app/build.gradle / gradle-version.txt
    app/build.gradle             版本号读 ../../version.json，签名读 keystore.properties
    app/src/main/java/com/wanglu/shitu/{MainActivity,StorageBridge}.java
    app/src/main/assets/         由 sync-assets.js 生成
  scripts/
    ci.js                        本地一键验收：平台验收 + 全量回归 + 可选 Java 编译
    sync-assets.js               按 index.html 引用顺序同步资源到两端 + SHA-256 清单
    content-scan.js              Q16 三类硬禁扫描（机械类走词表，语义类出人工复核清单）
    content-redlines.json        词表（由用户维护，仓库不预置现实政治专名）
    run-tests.js                 平台验收（垫片/存档/资源/红线/版本）
    build-android.ps1            Android APK 构建（工具链自动定位）
    build-windows.ps1            Windows 宿主构建（dotnet 自动定位）
    build-installer.ps1          Windows 安装器构建（Inno Setup 6）
    test-windows-storage.ps1    Windows 端存档契约测试（真编译真跑，需 .NET 8 SDK）
  tests/                        Node 测试（无第三方依赖）
    independent-probe.js        独立探针：自带加载器与断言，不依赖其他测试文件
    event-order-lock.test.js   事件目录顺序锁校验（order 只能追加不能插入）
  windows/tests/StorageBridgeContract/
                               Windows 端存档契约测试（零依赖，编译真实 StorageBridge.cs）
../version.json                 版本号唯一真源（version / versionCode）
../docs/IMPLEMENTATION-PLAN.md  分阶段实施规划
```

## 平台验收

```bash
node platform/scripts/run-tests.js
```

（要连全量回归一起跑，用 `node platform/scripts/ci.js`。）

**独立探针** `platform/tests/independent-probe.js` 已纳入上面这套验收。它和仓库其他测试不一样：**自己**解析 `index.html`、**自己**在 vm 沙箱里加载全部脚本、**自己**写断言，不共用任何夹具与加载器——避免"测试与被测代码共享同一套假设，假设错了就一起错"。它守的是玩家视角的不变量：每月八件事务、uid 唯一、模板不连月重复、真实卡面正文非空且选项四档无占位符残留、存档写读闭环与坏档容错、语料模板全可渲染、语料统一入口对普通模板不炸。可单独跑：

```bash
node platform/tests/independent-probe.js
```

**Windows 端存档契约测试** `platform/windows/tests/StorageBridgeContract/` 编译真实的 `StorageBridge.cs` 并逐条跑契约，与 Node 参考实现、Android JVM 版同口径：

```powershell
& platform\scripts\test-windows-storage.ps1
```

零依赖（不引 NuGet），退出码 0 即全过。

**事件目录顺序锁** `_dev/event-order-lock.json` 锁住已发布的 `event-type-map.js` 的 `order`：`order` 决定「随机流第 k 次抽样对应哪张卡」，在中间插入模板会让存量存档抽到的事件变样。收割器检不出这件事（自洽回路），所以锁放在回路之外——顺序被动就拒绝落盘，要改顺序必须显式 `node _dev/harvest-events.js --lock`。校验见 `platform/tests/event-order-lock.test.js`。

覆盖：垫片三模式、真实 `save.js` 的写入/删除失败与导入校验、四档入池抽样、Node 文件备份回退、两端实际资源哈希、破坏资源的故障测试、版本号单一真源校验，以及机械红线扫描。该命令不编译 Java/C#，不代表原生安装包已经验收。

只读校验已有资源（不会重同步掩盖损坏）：

```bash
node platform/scripts/sync-assets.js --check
```

Android 存储类的可选 JVM 验证（需 JDK ≥17 与本地 `org.json` JAR；不自动下载）：

```bash
JSON_JAR=/path/to/org-json.jar node platform/scripts/test-android-storage.js
```

## 存档怎么做到「刷新不丢」

1. `index.html` 第一个脚本是垫片；它检测宿主注入的 `STNative`（Android）或 `chrome.webview.hostObjects.sync.STNative`（Windows WebView2）。
2. 检测到就把 `window.localStorage` 覆盖为转发到宿主的实现；宿主把每个存档键写成一个 JSON 文件（含 SHA-256 校验和），**原子写入 + `.bak` 备份 + 损坏回退**。
3. 未检测到宿主（浏览器版过渡期试玩）则**透传原生 localStorage**，行为与改造前完全一致。
4. 若浏览器连 localStorage 都不可用（隐私模式等），垫片进入 **memory 模式**：此时**不落盘**，页面启动时给出明确告警，不让玩家以为存档成功。
5. `L3-runtime/save.js` 同时接受浏览器成功时的 `undefined` 和宿主布尔返回值；宿主返回 `false` 或抛异常时，存档接口返回失败。手动保存、导入和删除界面据此显示实际结果。

存档位置：Windows `%LOCALAPPDATA%\ShituRensheng\saves`；Android 应用私有 `filesDir/saves`。两端独立，不做跨端迁移（Q10），不加密（Q11）。

## 构建

两个构建脚本都会**先自动跑一次 `sync-assets.js`**，避免出现「壳子是新的、包里的规则层还是旧的」。

### 工具链自动定位

脚本按 **环境变量 → PATH → 常见安装位置** 顺序找工具链，不再绑定某一台机器的目录：

| 工具 | 环境变量 | 兜底查找 |
|---|---|---|
| Android SDK | `ANDROID_HOME` / `ANDROID_SDK_ROOT` | `%LOCALAPPDATA%\Android\Sdk` |
| JDK 17+ | `JAVA_HOME` | PATH 上的 `java.exe`、Android Studio 自带 JBR |
| Gradle | `GRADLE_HOME` | `platform/android/gradle-version.txt` 指定版本下的最高版本、PATH 上的 `gradle.bat` |
| .NET 8 SDK | `DOTNET_ROOT` | PATH 上的 `dotnet.exe`、`C:\Program Files\dotnet` |
| Inno Setup 6 | — | PATH、`Program Files(x86)\Inno Setup 6` |

### Windows

```powershell
& platform\scripts\build-windows.ps1
```

产物：`platform/windows/bin/Release/net8.0-windows/`（含 `仕途人生.exe`、`assets/` 与原生 `WebView2Loader.dll`）。
依赖机器上已装 .NET 8 Desktop Runtime 与 Edge WebView2 浏览器运行时（系统提供）。
**注意**：`WebView2Loader.dll` 是 WebView2 SDK 的原生加载器，已由本 csproj 的生成后事件扁平拷入输出目录，
必须随 `仕途人生.exe` 一起发布；若遗漏，运行时会报
`Unable to load DLL 'WebView2Loader.dll' (0x8007007E)`。打包时切勿只挑托管 DLL 而漏掉它。

### Windows 安装器（Inno Setup 6.1+）

```powershell
& platform\scripts\build-installer.ps1
```

先构建宿主，再用 `ISCC` 打包安装器；版本号自动取自 `version.json`。
产物：`platform/windows/installer/output/仕途人生-<版本>-setup.exe`。

安装器行为：

- **前置检查**：装之前检测 `.NET 8 Desktop Runtime` 与 `Edge WebView2 运行时`，缺了就提示并给出官方下载页链接（按约定不打包这两个运行时）。
- **覆盖更新**：`AppId` 固定为同一个 GUID，新包会被识别为同一产品的升级，走「卸旧装新」。
- **升级不丢档**：存档在 `%LOCALAPPDATA%\ShituRensheng\saves`，**不在安装目录**，替换安装目录里的 exe 与 assets 不影响存档。
- `CloseApplications=yes`：游戏开着时会先关掉再替换 exe，避免文件占用导致替换失败。

### Android

```powershell
& platform\scripts\build-android.ps1
```

产物：`platform/android/app/build/outputs/apk/debug/app-debug.apk`（debug 签名）与
`platform/android/app/build/outputs/apk/release/app-release.apk`（签名取决于下节）。

### 发布签名（Android）

release 包的签名来自 `platform/android/keystore.properties`（**不入库**，由下面的脚本生成）。

**一次性固化签名身份**：

```powershell
& platform\scripts\setup-keystore.ps1
```

它做三件事：把**当前机器的 `debug.keystore`** 复制成稳定身份文件 `platform/android/keystore/shitu-signing.jks`，写好 `keystore.properties`，并打印证书指纹（SHA1/SHA256）供你核对各处是不是同一把钥匙。

为什么固化 debug.keystore 而不是新建密钥：

- `debug.keystore` 是每台机器本地自动生成的，**换台机器打出来的包签名不同，互相覆盖不了**。固化成一份固定文件后，每台打包机放同一份 → 签名一致 → 可覆盖更新。
- 实机上现在装着的那个包就是用 `debug.keystore` 签的。固化后签名与之一致，**可以直接覆盖升级、存档不丢**，不用先卸载重装。

代价与注意：

- 这把钥匙的口令是 Android 公开的默认值（`android`），**仅适合个人自用分发**，不要用来上架公开商店。要上架请用 `setup-keystore.ps1 -Generate -StorePassword xxx -KeyPassword xxx` 新建专用密钥（实机首次需卸载重装一次）。
- **务必把 `shitu-signing.jks` 备份到密钥管理或离线介质**——丢了就再也无法覆盖已安装的包（只能卸载重装，存档会丢）。
- `keystore/` 与 `keystore.properties` 均在 `.gitignore` 中，不会入库；每台打包机都要自己放**同一份**。

**没有** `keystore.properties` 时，release 会显式回退到 debug 签名并在构建日志里告警——那是仅供内部侧载的包，且**换机器后签名会变、覆盖不了已装的包**。

### 版本号递增（发布前必做）

Android 覆盖更新要求新包的 `versionCode` **严格大于**已装版本，否则系统直接拒收（`INSTALL_FAILED_VERSION_DOWNGRADE`）。所以每次发布都要递增：

```bash
node platform/scripts/bump-version.js              # 0.75 -> 0.76，versionCode 17 -> 18
node platform/scripts/bump-version.js --code-only  # 只递增 versionCode（热修，显示版本不变）
node platform/scripts/bump-version.js --dry-run    # 只看会改成什么
```

它同时更新 `version.json`（唯一真源）与 README 头部版本号；两者的一致性由 `version-consistency.test.js` 强制。

### 一键发布（递增版本 + 构建三端 + 归档 + 校验）

```bash
node platform/scripts/release.js                # 递增版本 → 构建三端 → 归档 → 资源同源校验 → 生成发布说明
node platform/scripts/release.js --dry-run      # 只打印将做什么（不 bump、不构建、不写文件）
node platform/scripts/release.js --no-bump      # 沿用当前版本号重打（热修，不递增）
node platform/scripts/release.js --skip-android  # 仅打 Windows
node platform/scripts/release.js --skip-windows  # 仅打 Android
```

一键发布把上面的「版本递增 + 三端构建 + 归档 + 资源同源校验 + 发布说明」串成一条命令：
每次运行**先自动 bump 版本号**（这是补上"打包器不会自动涨版本"的缺口），再构建三端，产物归档到
`<workspace>/仕途人生_vX.XX_发布包_YYYY-MM-DD/`。三端均从 `version.json` 真源读取版本，
所以 zip / setup.exe / APK 的版本号始终一致。脚本默认**不 commit、不 push**，
产物检查无误后再由人决定提交。工具链沿用上表的自动定位；本机 Android JDK/Gradle
在自定义目录时，脚本会注入常见路径的环境变量（存在才注入）。

### 验证包里资源与源码同源

比对产物内 `assets/**` 与仓库源文件的 SHA-256，应当 0 不一致
（`assets-manifest.json` 是 sync 生成物，源里没有属正常）。

## 一键验收（本地）

```bash
node platform/scripts/ci.js                    # 平台验收 + 全量回归（约 14 分钟）
node platform/scripts/ci.js --fast             # 迭代期快跑（约 10 秒）
node platform/scripts/ci.js --skip-regression  # 只跑完整平台验收（约 2 分钟）
node platform/scripts/ci.js --with-java        # 额外做 Android Java 源码编译校验
```

**`--fast` 是什么**：平台验收里 `effect`（约 69s）和 `source-balance`（约 56s）两个游戏规则大套件占掉绝大多数时间，其余套件都在 1 秒内。`--fast` 跳过这两个、不跑全量回归，**10 秒出结果**，适合改一行就跑一遍。发布前再跑完整的一套。

`run-tests.js` 本身也支持筛选：

```bash
node platform/scripts/run-tests.js --skip=effect,source-balance
node platform/scripts/run-tests.js --only=storage-bridge,version-consistency
```

每个套件结束后会打印自己的用时，方便定位慢在哪。

输出统一汇总与退出码：任何一步失败 → 退出码 1。回归那一步直接跑 `node _dev/regression.js`（`fullregress.sh` 只是 exec 它），**不依赖 bash**，Windows 上同样可用。

`--with-java` 需要 JDK 17+（`JAVA_HOME` 或 PATH 上有 `javac`）；缺 `org.json` / `android.jar` 会自动下载到 `.ci-libs/`（已 gitignore）。

> 本仓库**不用 GitHub Actions**：只有一个开发者，本机跑完全等价，而 Actions 需要给令牌额外开 `workflow` 权限——不划算，于是把验收收回成本地一条命令。

## 明确未做

- 两套 UI 交互范式（Q18）、`deptprofiles` 全量 37 条线的语料覆盖（Q6.1 完整覆盖）、B1–B9 数值调平 —— 留 M4。
- 前后台自动存档与崩溃恢复的端到端验证 —— 留 M3。

## 已验证

- 真机安装与存档读写：**2026-12-11 由用户在实际设备上安装验证通过**。
- Windows 端 `StorageBridge.cs` 已由契约测试工程在 .NET 8.0.428 上真编译真跑（24/24，提交 `7346410`）；本仓库不用 CI，入口是 `platform\scripts\test-windows-storage.ps1`（需 .NET 8 SDK）。在 Windows 上装包的人工行为验证待补。
