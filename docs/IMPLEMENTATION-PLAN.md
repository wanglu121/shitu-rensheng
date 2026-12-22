# 仕途人生 · 实施规划（简明版）

> ⚠️ **历史规划（2026-12-22 标注）**：本文基线是 `feat/dual-platform-installer` 双端方案，Windows 壳/`platform/windows/`/`build-windows.ps1` 均已删除。现行 `android-only-core` Android 单端，入口见 [新引擎 API 速查](NEW-CORE-API.md) 与 [../platform/README.md](../platform/README.md)；本文仅作历史记录。

> 分支：`feat/dual-platform-installer`，基线 `8a7c602`。依据：交付方案 v1.5（Q1–Q19 全部裁定）。
> 原则：**规则层零改动**（除 Q6.1 明确要求的玩法改动）；两端共用同一份 L0–L5 静态资源；每阶段可独立验证。

## 阶段总览

| 阶段 | 目标 | 主要产出 | 验收 | 状态 |
|---|---|---|---|---|
| **M1 地基** | 让"安装包里的存档"有可落地、可测试的地基 | 存储垫片（三模式）、双端宿主工程源码、资源同步、内容红线扫描、Q6.1 入池改动、Node 测试 | `node platform/scripts/run-tests.js` 全绿；资源清单两端哈希一致 | ✅ 本轮完成 |
| **M2 宿主可运行** | 两端 WebView 跑起现有游戏 | 补 .NET 8 SDK（装 D:\Code\Downloads，避开 C 盘）；编译 Windows 壳；Android Studio 构建 APK；首屏可见 | 两端各能打开首页并新建一局；产物可离线启动 | ✅ 本轮完成 |
| **M3 存档闭环** | 刷新/重启不丢档 | 端侧文件存储参考实现（与 Java/C# 算法对齐）、修复 removeItem 残留 .bak 导致删除失效的 bug、端到端存档闭环测试 | 杀进程/重启后读档完整还原；损坏文件可回退 .bak；删除彻底 | ✅ 本轮完成 |
| **M4 玩法对齐** | 兑现 Q6.1/Q16/Q18 | 入池口径已按现行混合体定稿（见下注），语料覆盖只对池内部门；三类硬禁全量扫描；两套 UI 交互范式 | 池内不空月；扫描无未处理命中；两端功能对等 | 待做（Q6.1 扩池项已关闭） |
| **M5 验收发布** | 按 Q19 交付 | 两端各跑完整一局、30 组黄金种子、覆盖安装存档保留 | 无 P0 缺陷；安装包可安装、可离线启动 | 待做 |

## M1 做了什么（本轮）

1. `platform/shared/storage-bridge.js` —— **关键最小改动点**：给 WebView 注入 `localStorage` 兼容垫片，三种模式自动选择（Android `STNative` / Windows WebView2 HostObject / 浏览器原生 localStorage 透传）。仓库 `L3-runtime/save.js` 只调用 `getItem/setItem/removeItem`，因此**一行都不用改**就具备"存档落应用私有目录"的能力。
2. `platform/windows/` —— .NET 8 WPF + WebView2 工程源码（`SetVirtualHostNameToFolderMapping` 加载随包资源，规避 `file://` 限制）。
3. `platform/android/` —— Android Studio 原生 WebView Activity + Gradle 工程源码，SDK API 37 / JDK 27 可直接构建。
4. `platform/scripts/sync-assets.js` —— 按 `index.html` 脚本顺序把静态资源同步到两端 assets 并生成 SHA-256 清单，保证两端同源。
5. `platform/scripts/content-scan.js` —— Q16 三类硬禁扫描框架：机械可判定的走词表，语义类输出人工复核清单。
6. `L2-services/entry.js` —— Q6.1 入池（**现行混合体，2026-12-22 wang 裁定以代码为准回写、不改代码，保晋升校准**）：具名二线档低权重入池（政府口数据统计 `hand=low` 0.55、委员会口政策研究室类内权重 0.30）；**未具名部门（`dept` 通用）仍不入池**（无入池条目，旧文「二线与未具名均低权重入池」与代码不符，已纠正）；烟草/电网正职专属排除、民代会入职权重 0；五口比例政府 48/委员会 30/法检 12/纪检 10/民代会 0，上手度权重 1.30/1.00/0.55，二线核心度 0.25。详见 SPEC-INDEX 2.2 与 6.10.7 回写注。
7. `index.html` —— 在 L0 之前插入垫片脚本（装载层改动，不碰规则层）。

## M3 做了什么（本轮）

把"存档闭环"从"调用方 + 宿主桩"真正打通并端到端验证。**规则层（L0–L5、`save.js` 本身）零改动**；本次只新增 `platform/` 内文件、改两端宿主 `StorageBridge.removeItem`、修 `platform/shared` 参考实现。

1. `platform/shared/file-storage-backend.js` —— **新增 Node 版算法参考实现**，与 `StorageBridge.java` / `StorageBridge.cs` 逐条对齐：文件名 = sha256(key) 前 32 位 + `.json`、信封 `JSON{key,value,checksum}`、checksum = sha256(value)、`.tmp` 原子写、写前 `.bak`、损坏回退、listKeys 只枚举 `*.json`。它是 Java/C# 真实现的"契约"：任一方改算法都必须让此测试通过。
2. **修复一处真实 bug**：原 `removeItem` 把正式文件复制成 `.bak` 再删正式，而 `getItem` 会回退读 `.bak`，导致**删除后仍能读回旧值（删除失效）**。三端（Java/C#/Node）`removeItem` 改为同时删除正式 + `.bak` + `.tmp`。该 bug 在 M3 端到端用例"删除槽位彻底生效"中被捕获并验证修复。
3. `platform/tests/file-storage-backend.test.js` —— **端到端存档闭环测试**：用真实 `save.js` + 真实 `storage-bridge.js` 走 native 路径，模拟"写入 → 杀进程/重启 → 读档完整还原"；并覆盖校验和损坏回退 `.bak`、正式与 `.bak` 双损坏返回 null、崩溃残留 `.tmp` 不污染、删除彻底、空目录启动、算法对齐（文件名/信封/checksum 与 Java/C# 契约一致）。
4. `platform/scripts/run-tests.js` —— 纳入 `file-storage-backend` 套件，标题改为"全量验收"。

**M3 验收**：`node platform/scripts/run-tests.js` → **25/25 通过**。存档重启完整还原、篡改文件安全回退 `.bak`、删除彻底、崩溃残留不污染，全部验证。

## M2 做了什么（本轮）

把"两端宿主可运行"真正落地为可安装/可启动的产物。**规则层零改动**；本阶段只新增/修正 `platform/` 内构建脚本与工程配置。本机工具链全部装在 **D 盘**（用户要求避开 C 盘）。

1. **工具链落地（D 盘，非 C 盘）**
   - .NET 8 SDK 8.0.427 → `D:\Code\Downloads\dotnet`（Windows 壳编译用）。
   - Gradle 9.9.0 → `D:\Code\Downloads\gradle\gradle-9.9.0`（安卓构建用；本机另有 9.0.0/9.1.0 旧版本，构建脚本按语义版本号降序自动选最新的 9.9.0，避免误选旧版）。
   - 复用本机已有 Android Studio 2026.2.2.9 自带 JBR（JDK 25）、Android SDK（`D:\Code\Downloads\sdk`，API 37 / build-tools 36）。
2. **版本配对**：AGP 9.5.1 + Gradle 9.9.0 + AS 自带 JBR（JDK 25）。AGP 9.x 对 Gradle 最低版本门槛持续抬升（9.0.0→≥9.1.0，9.1.0→≥9.3.1，9.5.1→≥9.6.0），锁定 AGP 9.5.1 + Gradle 9.9.0 满足版本检查。
3. **网络绕墙**：`settings.gradle` 的 `pluginManagement` 与 `dependencyResolutionManagement` 统一走阿里云镜像（`maven.aliyun.com/repository/google|central|gradle-plugin`），绕开本环境被墙的 `maven.google.com`（502）。AGP/AndroidX 依赖首次构建从阿里云拉取成功。
4. **Windows 壳编译**：`dotnet build -c Release` 零警告零错误，产出 `platform/windows/bin/Release/net8.0-windows/仕途人生.exe`（含全部随包资源）。
5. **Android APK 构建**：修正 `build-android.ps1` 两处 bug（路径重复 `platform\platform\android`、`$gradleBat` 字符串误用 `.FullName`），`assembleDebug` 成功，产出 `platform/android/app/build/outputs/apk/debug/app-debug.apk`（约 1.6 MB，内打包 115 个 assets 条目，含 index.html/app.css/L0–L5/storage-bridge.js）。
6. **构建脚本**：`platform/scripts/build-windows.ps1` / `build-android.ps1` 默认工具链路径，支持环境变量覆盖（`ANDROID_HOME` / `JAVA_HOME` / `GRADLE_HOME`）。

**M2 验收**：Windows `仕途人生.exe` 与 Android `app-debug.apk` 均成功产出；APK 内 assets 清单与 `sync-assets.js` 输出一致（25/25 Node 测试仍全绿）。两端首屏（`file:///android_asset/index.html` 与 WebView2 虚拟主机映射）由静态资源直接加载，离线可启动。

## M1 明确**没做**（不冒充完成）

- 没有实现两套 UI 范式（Q18）、没有跑数值调平（B1–B9）。`deptprofiles` 全量部门语料/Q6.1「全部入池」完整覆盖**不再是待办**：2026-12-22 wang 裁定入池以现行混合体为准（未具名不入池），扩池须先重校晋升。
- 没有做跨端存档迁移（Q10 已裁定不做）、没有加密（Q11 已裁定不加密）。
- 没有产出**发布形态**安装包（MSIX/Setup 与签名 APK/AAB）：M2 仅产出调试态 exe/APK 证明宿主可运行，正式打包留到 M5。

## 关键约束（实现时不得破坏）

- 单一事实来源 = 仓库最新代码；命名以「公安」为准（Q15）；架空只针对现实专名（Q9/Q16）。
- 每次结算 Δ属性与 Δ面板双写、判定纯查表、随机可复现 —— 规则层不得因双端改造被改写。
- 两端资源副本必须来自同一次 `sync-assets.js` 输出，哈希一致（Q13/N16/R15）。
