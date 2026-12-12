# 回归分档与耗时实测

> 数据来源：2026-12-12 在 2 核沙箱上的实测（每套件单跑一次，含进程启动）。
> 机器不同耗时不同，但**相对关系**（谁是长周期模拟）稳定。

## 两档

| 档 | 命令 | 套件 | 实测 CPU 合计 | 墙钟（2 worker） |
|---|---|---|---|---|
| **快档** | `bash _dev/fullregress.sh --fast` | 38 个（跳过 15 个长周期模拟 + 平台验收里的 effect/source-balance） | **309s** | **约 90s** |
| **全档** | `bash _dev/fullregress.sh` | 53 个 | 约 2000s | 约 13 分钟 |

快档约快 **8 倍**，适合日常改动后随手跑一遍；全档留给发布前。
也可用环境变量：`SHITU_REGRESSION_FAST=1 bash _dev/fullregress.sh`。

## 为什么慢：长周期生涯模拟

慢的不是断言多，是**每个断言背后都在跑引擎**。实测最慢的几个：

| 套件 | 实测 | 慢在哪 |
|---|---|---|
| `_dev/monththeme-test.js` | **298s** | 逐月推进 + 主题轮换组合 |
| `_dev/discipline-review-test.js` | **250s** | 处分/审查各分支 |
| `_dev/expensetest.js` | **221s** | **120 个月**的完整生活收支生涯 |
| `_dev/boardtest.js` | **154s** | 面板各层级组合 |
| `_dev/eventsupplytest.js` | **142s** | 事件供给配平抽样 |
| `_dev/discipline-consequence-test.js` | 89s | |
| `_dev/inctest.js` | 86s | |
| `_dev/global-system-test.js` | 84s | 4747 项全局组合 |
| `_dev/eventyeartest.js` | 72s | |
| `_dev/calendartest.js` | 53s | |

其余 38 个套件各自都在 23 秒内。

## 超时上限

单套件超时上限默认 **600s**（`SHITU_REGRESSION_TIMEOUT=600` 可改），原来�� 360s。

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
