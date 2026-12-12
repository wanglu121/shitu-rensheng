# 端侧存档契约（Windows / Android / Node 参考实现）

> 适用范围：安装包内的存档读写。三端共用同一套**行为契约**，文件格式有一处**历史遗留差异**（见第三节），已显式记录，不再靠口口相传。
> 真源：行为契约写在 `platform/shared/file-storage-backend.js` 头部注释；宿主实现分别在 `platform/windows/StorageBridge.cs`、`platform/android/app/src/main/java/com/wanglu/shitu/StorageBridge.java`。

## 一、行为契约（三端必须一致）

| # | 规则 | 违反时的后果 |
|---|---|---|
| ① | 一个存档键 = 一个 JSON 文件，文件名 = `sha256(key)` 十六进制前 32 字符 + `.json` | 读不到档；listKeys 漏列 |
| ② | 信封 = `{key, value, checksum}`，`checksum = sha256(value)` | 存档被判定损坏 |
| ③ | `setItem`：**只有正式文件本身校验通过**才先复制为 `.bak`；写 `.tmp` → fsync → 原子替换正式文件 | 用坏文件覆盖有效备份 |
| ④ | `getItem`：依次查 `[正式, 正式+".bak"]`，校验 key 一致且 checksum 匹配；任一失败跳下一个；都失败返回 null | 静默返回错档 |
| ⑤ | `removeItem`：删除 正式 + `.bak` + `.tmp`，不残留可恢复的旧值 | 删除后仍能读回旧档 |
| ⑥ | `listKeys`：只枚举 `.json`（`.bak`/`.tmp` 自然排除），且**文件名必须等于该 key 的哈希文件名**，校验通过才收录 | 被改名/复制的文件被当成有效档 |

第 ⑥ 条里的「文件名 ↔ key 一致性」原先只有 Node 参考实现和 Windows 做了，Android 漏了——2026-12-11 已补齐，并在 `platform/tests/native/StorageBridgeTest.java` 加了对应覆盖。

## 二、三端实现对照

| | 宿主 | 存档目录 | 文件名 | 信封字段 | 原子写 |
|---|---|---|---|---|---|
| Windows | WebView2 sync HostObject | `%LOCALAPPDATA%\ShituRensheng\saves` | **大写**十六进制 | **PascalCase**（Key/Value/Checksum） | `File.Move(tmp, f, true)` |
| Android | `addJavascriptInterface` | 应用私有 `filesDir/saves` | 小写十六进制 | 小写（key/value/checksum） | `Files.move(ATOMIC_MOVE, REPLACE_EXISTING)` |
| Node 参考 | `platform/shared/file-storage-backend.js` | 传入目录 | 小写十六进制 | 小写 | `fs.renameSync` |

Windows 侧比对文件名时用 `StringComparison.OrdinalIgnoreCase`，因此大小写差异不影响判定。

## 三、已知差异：Windows 的文件格式

Windows 端沿用**早期版本已写出的存档格式**：文件名是大写十六进制、信封字段是 PascalCase。

**为什么不统一**：统一格式会让已经装到玩家机器上的 Windows 存档读不出来。要迁移就必须写「读旧写新」的迁移逻辑，而当前两端目录互不相通、各自独立（Q10 口径），为一个尚未发生的问题引入迁移代码，收益为负、风险为正。

**因此的约束**：

1. Windows 的**行为**必须与其他两端一致（第一节六条规则逐条对齐），只有**文件字节格式**不同。
2. 若将来确实要统一，正确做法是：Windows 读取时同时接受两种信封格式，写入统一改用小写格式，保留对旧文件的读取能力；改完必须补 Windows 侧测试。
3. 改动前先确认没有存量用户存档（Windows 安装包目前是免安装目录、无正式分发，因此实际上还没有存量）。

## 四、怎么验证

```bash
node platform/scripts/run-tests.js      # 平台验收（含 Node 参考实现 + 真实 save.js）
```

- Node 侧：`platform/tests/file-storage-backend.test.js`，含六条规则的单元与端到端用例。
- Android 侧：编译**真实** `StorageBridge.java` 在 JVM 上跑 `platform/tests/native/StorageBridgeTest.java`（Context/注解是桩，JSON 用真实库）：

```bash
JSON_JAR=/path/to/org-json.jar node platform/scripts/test-android-storage.js
```

- Windows 侧：`platform/windows/tests/StorageBridgeContract/` 是零依赖契约测试工程（不引 NuGet），编译**真实** `StorageBridge.cs` 并逐条跑第一节六条规则，含 Windows 既有格式（大写文件名 + PascalCase 信封）；24 项断言，提交 `7346410` 实测 24/24（.NET 8.0.428）。入口 `platform/scripts/test-windows-storage.ps1`，需 .NET 8 SDK。在 Windows 上装包的人工行为验证仍是当前契约覆盖的薄弱点。

## 五、与存档业务层的关系

`L3-runtime/save.js` 只用 `getItem/setItem/removeItem`，并同时接受浏览器的 `undefined` 与宿主的布尔返回值：宿主返回 `false` 或抛异常时，存档接口**如实返回失败**，手动保存、导入、删除界面据此显示真实结果。

浏览器试玩版走 passthrough 模式（原生 `localStorage` 透传），行为与接入宿主前完全一致。
