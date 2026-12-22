# 回归分档与耗时实测

> 数据来源：2026-12-23 在 2 核沙箱上的实测（每套件单跑一次，含进程启动）。
> 机器不同耗时不同，但**相对关系**（谁是长周期模拟）稳定。
> 本分支（`android-only-core`）引擎重写后重测，旧表里 monththeme-test 等
> 套件已随旧引擎退役，不再出现在清单中。

## 两档

| 档 | 命令 | 套件 | 实测 CPU 合计 | 墙钟（2 worker） |
|---|---|---|---|---|
| **快档** | `bash _dev/fullregress.sh --fast` | 41 个（跳过 8 个慢套件 + 平台验收里的 effect/source-balance） | **138s** | 约 70s |
| **全档** | `bash _dev/fullregress.sh` | **49 个** | **286s** | 约 3.5 分钟 |

快档约快 **2.2 倍**，适合日常改动后随手跑一遍；全档留给发布前。
也可用环境变量：`SHITU_REGRESSION_FAST=1 bash _dev/fullregress.sh`。

## 为什么慢：长周期生涯模拟

慢的不是断言多，是**每个断言背后都在跑引擎**。全档实测最慢的几个：

| 套件 | 实测 | 慢在哪 |
|---|---|---|
| `_dev/trigger-audit-test.js` | **45.9s** | 真实 mount + 点按路径审计 |
| `platform/scripts/run-tests.js` | **35.1s** | 平台验收（含 effect / source-balance 两个慢套件） |
| `_dev/player-sim-senior-test.js` | **32.3s** | 高层生涯模拟 |
| `_dev/player-sim-test.js` | **19.1s** | 玩家行为链仿真（8671 项断言） |
| `_dev/eventsupplytest.js` | **15.2s** | 30 种子 × 18 月供给配平（6049 项断言） |
| `_dev/player-sim-project-test.js` | **12.6s** | 项目事项状态机仿真 |
| `_dev/eventyeartest.js` | **12.1s** | 3 局 × 36 月推进 |
| `_dev/boardtest.js` | **10.3s** | 面板各层级组合 |
| `_dev/post-value-validation.js` | **7.0s** | 项目价值口径与生成文本扫描 |
| `_dev/resume-test.js` | **9.6s** | 履历时间轴（含真实晋升落地） |

其余 40 个套件各自都在 **10 秒内**。

## 超时上限

单套件超时上限默认 **600s**（`SHITU_REGRESSION_TIMEOUT=600` 可改），原来 360s。

改的理由：`monththeme-test` 实测 298s，**离旧上限只剩 62 秒余量**。只要机器上有任何别的负载
（另一个 node 进程、编辑器插件、CI 并行），它就会被顶成超时假失败——这个坑我自己在
并发跑测量任务时踩了两次（`monththeme-test` 与 `discipline-review-test` 双双超时，
清空环境重跑两条都过）。600s 给慢套件留一倍余量。

## 并行度

默认 worker 数 = `max(2, 核数-1)`，上限 4（`SHITU_REGRESSION_WORKERS` 可改）。
核多的机器上全档会明显更快。

## 每次回归都自报耗时

回归现在会打印每套件耗时、耗时前 10、以及套件 CPU 合计。改了慢套件能立刻看出来，
不用再靠猜。

## 与平台验收的关系

平台验收（`node platform/scripts/ci.js`）是回归的最后一个套件，另有两档：

- `node platform/scripts/ci.js --fast` → 约 16s（跳过 effect / source-balance 两个慢套件）
- `node platform/scripts/ci.js` → 约 2.5 分钟

## 套件清单与僵尸测试清理

2026-12-23 引擎重写后，回归清单里 22 个套件因引用已删 API 而全红，已按
「修 / 删 / 重写」逐条处置；随后又体检了 `_dev/` 下全部散落脚本，
实跑 326 个只读脚本后清掉 447 个失效探针、另 6 个真门禁补进清单。
详见 [REGRESSION-CLEANUP.md](REGRESSION-CLEANUP.md)。
