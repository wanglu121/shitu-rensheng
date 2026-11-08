# 仕途人生 · 实施规划（简明版）

> 分支：`feat/dual-platform-installer`，基线 `8a7c602`。依据：交付方案 v1.5（Q1–Q19 全部裁定）。
> 原则：**规则层零改动**（除 Q6.1 明确要求的玩法改动）；两端共用同一份 L0–L5 静态资源；每阶段可独立验证。

## 阶段总览

| 阶段 | 目标 | 主要产出 | 验收 | 状态 |
|---|---|---|---|---|
| **M1 地基** | 让"安装包里的存档"有可落地、可测试的地基 | 存储垫片（三模式）、双端宿主工程源码、资源同步、内容红线扫描、Q6.1 入池改动、Node 测试 | `node platform/scripts/run-tests.js` 全绿；资源清单两端哈希一致 | ✅ 本轮完成 |
| **M2 宿主可运行** | 两端 WebView 跑起现有游戏 | 补 .NET 8 SDK；编译 Windows 壳；Android Studio 构建 APK；首屏可见 | 两端各能打开首页并新建一局 | 待做 |
| **M3 存档闭环** | 刷新/重启不丢档 | 端侧文件存储参考实现（与 Java/C# 算法对齐）、修复 removeItem 残留 .bak 导致删除失效的 bug、端到端存档闭环测试 | 杀进程/重启后读档完整还原；损坏文件可回退 .bak；删除彻底 | ✅ 本轮完成 |
| **M4 玩法对齐** | 兑现 Q6.1/Q16/Q18 | 全部部门入池的语料覆盖补齐；三类硬禁全量扫描；两套 UI 交互范式 | 扩池不空月；扫描无未处理命中；两端功能对等 | 待做 |
| **M5 验收发布** | 按 Q19 交付 | 两端各跑完整一局、30 组黄金种子、覆盖安装存档保留 | 无 P0 缺陷；安装包可安装、可离线启动 | 待做 |

## M1 做了什么（本轮）

1. `platform/shared/storage-bridge.js` —— **关键最小改动点**：给 WebView 注入 `localStorage` 兼容垫片，三种模式自动选择（Android `STNative` / Windows WebView2 HostObject / 浏览器原生 localStorage 透传）。仓库 `L3-runtime/save.js` 只调用 `getItem/setItem/removeItem`，因此**一行都不用改**就具备"存档落应用私有目录"的能力。
2. `platform/windows/` —— .NET 8 WPF + WebView2 工程源码（`SetVirtualHostNameToFolderMapping` 加载随包资源，规避 `file://` 限制）。
3. `platform/android/` —— Android Studio 原生 WebView Activity + Gradle 工程源码，SDK API 37 / JDK 27 可直接构建。
4. `platform/scripts/sync-assets.js` —— 按 `index.html` 脚本顺序把静态资源同步到两端 assets 并生成 SHA-256 清单，保证两端同源。
5. `platform/scripts/content-scan.js` —— Q16 三类硬禁扫描框架：机械可判定的走词表，语义类输出人工复核清单。
6. `L2-services/entry.js` —— Q6.1：二线档与未具名部门不再被排除，以低权重入池。
7. `index.html` —— 在 L0 之前插入垫片脚本（装载层改动，不碰规则层）。

## M3 做了什么（本轮）

把"存档闭环"从"调用方 + 宿主桩"真正打通并端到端验证。**规则层（L0–L5、`save.js` 本身）零改动**；本次只新增 `platform/` 内文件、改两端宿主 `StorageBridge.removeItem`、修 `platform/shared` 参考实现。

1. `platform/shared/file-storage-backend.js` —— **新增 Node 版算法参考实现**，与 `StorageBridge.java` / `StorageBridge.cs` 逐条对齐：文件名 = sha256(key) 前 32 位 + `.json`、信封 `JSON{key,value,checksum}`、checksum = sha256(value)、`.tmp` 原子写、写前 `.bak`、损坏回退、listKeys 只枚举 `*.json`。它是 Java/C# 真实现的"契约"：任一方改算法都必须让此测试通过。
2. **修复一处真实 bug**：原 `removeItem` 把正式文件复制成 `.bak` 再删正式，而 `getItem` 会回退读 `.bak`，导致**删除后仍能读回旧值（删除失效）**。三端（Java/C#/Node）`removeItem` 改为同时删除正式 + `.bak` + `.tmp`。该 bug 在 M3 端到端用例"删除槽位彻底生效"中被捕获并验证修复。
3. `platform/tests/file-storage-backend.test.js` —— **端到端存档闭环测试**：用真实 `save.js` + 真实 `storage-bridge.js` 走 native 路径，模拟"写入 → 杀进程/重启 → 读档完整还原"；并覆盖校验和损坏回退 `.bak`、正式与 `.bak` 双损坏返回 null、崩溃残留 `.tmp` 不污染、删除彻底、空目录启动、算法对齐（文件名/信封/checksum 与 Java/C# 契约一致）。
4. `platform/scripts/run-tests.js` —— 纳入 `file-storage-backend` 套件，标题改为"全量验收"。

**M3 验收**：`node platform/scripts/run-tests.js` → **25/25 通过**。存档重启完整还原、篡改文件安全回退 `.bak`、删除彻底、崩溃残留不污染，全部验证。

## M1 明确**没做**（不冒充完成）

- 没有编译出 Windows 安装包 / Android APK：本机**缺 .NET 8 SDK**，Android 侧 Gradle 构建需联网拉依赖，留到 M2。
- 没有实现两套 UI 范式（Q18）、没有补齐 `deptprofiles` 全量部门的语料（Q6.1 完整覆盖）、没有跑数值调平（B1–B9）。
- 没有做跨端存档迁移（Q10 已裁定不做）、没有加密（Q11 已裁定不加密）。

## 关键约束（实现时不得破坏）

- 单一事实来源 = 仓库最新代码；命名以「公安」为准（Q15）；架空只针对现实专名（Q9/Q16）。
- 每次结算 Δ属性与 Δ面板双写、判定纯查表、随机可复现 —— 规则层不得因双端改造被改写。
- 两端资源副本必须来自同一次 `sync-assets.js` 输出，哈希一致（Q13/N16/R15）。
