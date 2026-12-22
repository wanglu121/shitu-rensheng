# 下一轮待办（2026-11-04 停笔时留档）

本页是历史留档（v0.28 基线），以下旧口径和机器环境不作为现行操作指令。现行入口先读 [新引擎 API 速查](docs/NEW-CORE-API.md)、[设计合同](docs/DESIGN-CONTRACT.md) 与 [platform/README.md](platform/README.md)；[项目改造记录（2026-12-09）](docs/PROJECT-IMPROVEMENTS.md) 只到 2026-12-12，其八选四/双端/Windows 口径已失效。

## 一句话现状

**v0.28 批次已完成**（README 首行 v0.28 试玩版；年限口径 + 调动/晋升落地，详见 README v0.28 节）。
lint 1062 张全绿；22 个 `_dev/*test.js` FAILED_TOTAL=0（含新 `tenuretest.js` 22 条）；冒烟 6 局 ✅。

## 没有排队的待做——等试玩反馈

- B15–B17（联动链投放节奏/开链概率与环间隔/crisis 扩量）见 OPEN-ITEMS v0.26 留档；v0.27 后 B15 已定稿 8 链×4 环+32 张专属模板，节奏常量仍等体感。
- B21（年限口径与「待择岗」阻塞体验）见 OPEN-ITEMS v0.28 留档：目前 `step()` 在择岗未定时不放行下月，是硬阻塞，需试玩确认是否要「暂缓/自动派人」出口。
- 此前遗留的 B10–B14 仍等试玩数据。

## 已知遗留（不阻塞）

- **年限锚点是月数**：`E.stampTenure` 用 `stats.months`，所以「层级年限」「岗位年限」显示的都是整月差；跨月推进时才变，同月反复查看不会漂。
- **转任闲职（idle）目前按 `'post'` 盖章**（职级不变、只清岗位年限）；若将来要「闲职也算层级停摆」再改 `'rank'`。
- **冒烟 12 局批偶发 10 分钟+**：种子 20284788（85s/局）、20292707 后半年每月 0.2~1s；慢点在 G.monthly 内部（pickFromPool/pushableOne/inst.build 一带，薄条线+高 lv 每月重建 6 实例）。批跑前先 `powershell Get-Process node | Stop-Process -Force` 清残留、timeout ≥400s。
- 12 条冷门线 lv0 只有 3 张模板。
- `_slotspec.py` 有「声明未使用 slot」提示，不影响判定。
- 围猎挂账只影响审查风险/口碑/追缴，还没接到「主动交代换轻处分」的互动。
- 支出仍是纯固定，家事选项化（花钱换好感/健康）没做。
- 联动链目前复用既有模板原文案（环与环的衔接感靠时机不靠文本）；扩链时可写「承接上环」的 body 前缀。

## 环境速查

- node: `C:/Users/31999/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node.exe`（bash 里 `node` 不在 PATH，必须用全路径）
- python 需 `PYTHONIOENCODING=utf-8`
- 截图：`_shot/frame.html` 是 390×844 iframe 壳；验收截图壳 `_shot/qa_promo.html`（`?noname=1&entryok=1&months=60&open=promo`）、`_shot/qa_offer.html`（`&offer=rotate`）、`_shot/qa_take.html`（`&offer=rotate&take=1`，直接选定第 1 岗并弹任免文书，看年限提醒用）
- 验收 URL：`?new=1&seed=2026&noname=1&entryok=1`（**必须带 `new=1`**，否则 localStorage 旧档覆盖 seed）
- 择岗浮层：`&offer=promote|reuse|rotate|idle|demote`；晋升条件浮层：`&open=promo`
- 资产面板：`&open=assets`；按揭：`&loan=house:flat_old:10`；启动资金：`&cash=30`
- 规格全文：`../仕途人生游戏_dump.txt`（任命体系 3.6 以 OPEN-ITEMS U1 为准；
  另有优化版规格索引 `../shitu_index.md`，上下文组 G0–G9 可按问题加载）
