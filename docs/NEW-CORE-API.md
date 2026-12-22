# 新引擎 API 速查（android-only-core）

> 分支 `android-only-core` · 2026-12-23 实跑探针实测得出。
> 本分支做过一次**彻底引擎重写**：旧供给引擎整族删除，改为 `matter-core` 的
> 事项状态机 + 五本账 + schema 3。**旧注释、旧设计文档与本文件冲突时以本文件为准**，
> 新写代码/新写测试请先对一遍这里的接口。
> 背景与逐条处置见 [REGRESSION-CLEANUP.md](REGRESSION-CLEANUP.md)。

## 0. 加载器

```js
const loaded = require('./_loadbrowser.js')({skipBoot:true});  // loaded.bad === []
const ST = loaded.ST;
```
- **必须传 `{skipBoot:true}`**，否则 `loaded.bad === ['boot.js: document is not defined']`，断言 bad===[] 会假失败。
- `require('./_loadall')()` 也能用，但不含浏览器视图（`ST.view.events.autoPlay`）。
- `_dev/_office-fixture.js`、`_dev/_loadall.js`、`_dev/_loadbrowser.js` 都还在。

## 1. 旧供给引擎已整体退役（一律不可再引用）

`ST.content.templates` / `ST.content.all` / `addTemplates` / `byLine` / `byCell` 均已删（引用即崩）。

下列 API **全部不存在**，引用即崩：
- `ST.svc.template.checkAll` / `ST.content.templates`
- `ST.svc.inst.roleOf`（只有 `inst.lineOf`）
- `ST.svc.project.start / makeInstance / byUid / placeOf / ensureOwners / belongs / onTransfer`（project 只剩 jurisdictionOf/scopeOf；项目移交走 matter-core noteTransfer + advanceProjects 继任推进）
- `ST.svc.gen.markDone / settleSkips / deriveAtOf / deriveOdds / ensureYear / purge / reconcileOffice`（后三者曾是 monthlySupply 改名垫片，2026-12-22 已删，换岗重供给统一 `gen.monthly`）
- `ST.svc.gen.SLOTS / TARGET`、`ST.svc.pool`（整族已删，含 monthIndex）、`ST.svc.decision`、`ST.svc.meeting.route/preview/canReview/summary/credit`（meeting 只剩 name/identities/access）
- `ST.svc.linkage`（整个服务没了）、`ST.svc.inst.authorized`、`G.FOLLOW_PROFILES`、`G.isFollowTpl`、`G.followRouteFor`
- `s.pool`（整组事件池没了）、`s.evSkip`、`s.skipLedger`、`s.followQueue`、`s.followBacklog`
- `G.INCIDENT_MAX`、`P.COOL`、`G.TARGET`
- L0-config 已删：settle.js / scale.js / slot.js / matrix.js / chain.js / perf.js / doc.js / fitness.js
- L2-services 已删：supply/pool/instantiate/template/generate/project/leader/mattertype/meeting/decision/apply/linkage/business-flow
  （保留的是 appoint/asset/career/entitygen/entry/expense/family/legacy-shim/matter-core/offers/office/panel/people/perf/postpath/promote/punish/rest/rng/salary/terms/worldaxis/worldtree）

## 2. 新核心 API

### ST.svc.matterCore（记作 MC）
`init/ensure/applyLedger/createMatter/resolveMatter/transition/optionsForMatter/dispositionsForProfile/
requiredBlocking/monthlySupply/monthlyInstances/byUid/resolveInstance/attentionState/attentionCostOf/
profileForState/SEAT_PROFILES/healthOf/applyEffects/prepareAuthorization/decideAuthorization/advanceProjects`

### ST.svc.gen（供给入口，垫片在 matter-core.js 尾部）
`monthly(s) / instances(s[,uid]) / byUid(s,uid) / resolve(s,uid,optIdx) / slotsLeft(s) /
incidentMonths(s) / fallenHook(s,p) / deferIncidents(s) / reinstateDeferredIncidents(s)`

### 月清单形状
```
s.monthEvents = {
  y, m, coreMonth, profileId, core2:true, officeVersion:5,
  items: [{uid, tplId, matterId, core2:true, required, incident, inbox, attentionCost, inboxSourceKind}],
  done: [], slotN, inboxSize, inboxCount,
  attentionBudget, attentionUsed, attentionRemaining, inboxComposition, freshSeedCount,
  incidentQueue:[uid], incidentShown
}
s.monthEvents.items[i].uid === 'core2:matter-N'
s.monthEvents.items[i].tplId === 'core2.<seedId>'
```

### 实例（`G.instances(s)` 每项）字段
`uid, tplId, title, body, bodyFull, source, cluster, incident, suddenCategory, seatProfileId,
seedLine, conflictKey, skeletonKey, adapter, size, required, requiredReason, deterioration,
category, categoryLabel, core2, inbox, inboxSize, inboxSourceKind, attentionCost, attentionBudget,
attentionUsed, attentionRemaining, personalAvailable, matterId, seedId, returnCount, isMeeting,
major, meetingTopic, proposer, projectId, projectName, status, deadlineMonth, urgency,
personalOpts[], dispositionOpts[], opts[], done`

- `opts[].decide`：亲办时为策略名 `robust / aggressive / harmonious / delay`；处置项为动作名。
- `opts[].core2Option` = 原始选项对象（含 effects）；`opts[].core2Disposition` = 处置动作名。
- `opts[].personal` true=亲办；`opts[].available` false=本月亲办名额已满（文案会追加「（本月亲办件数已满）」）。
- `G.slotsLeft(s)` = **未办实例数**（不是 4 也不是 3）。
- `inst.required === true` → 必办（MC.requiredBlocking(core) 返回必办事项数组）。
- `inst.incident === true` → 突发：单独弹窗、**不占亲办名额、不进 agenda.matterIds**。
- `MC.attentionState(core)` → `{budget,quota,used,personalUsed,remaining,overwork,health,meetingTotal,meetingHandled,inboxSize,handled}`。

### 座位画像
`MC.SEAT_PROFILES` 共 8 个静态画像（county-mca-chief / county-head / county-party-secretary /
city-bureau-chief / discipline-deputy / provincial-division-chief / ministry-division-chief /
street-director），另有按地点动态生成的画像（如 `county-cyber-staff-place-松丘县`）。
`MC.profileForState(s).id` 是当月画像。

## 3. 岗位/玩家生成规则（**禁止手造玩家**）

必须让引擎自己生成：
```js
const s = E.newRun(seed, {education, origin});
ST.svc.entry.accept(s);                                   // 真实「选岗就位」后的开局
s.post = ST.svc.postpath.candidate(s, ST.svc.rng.at(seed,'tag'),
            {band, lv, sys, kind, dept, title});
s.post = ST.svc.postpath.sysCandidate(s, ST.svc.rng.at(seed,'tag'), {band, lv, entry});
```
- `ST.svc.postpath.candidate` 会自动填齐 deptName/org/line/sys/职称。
- 学历决定起始职级（本科 0 / 硕士 1 / 博士 2），手拼岗位会漏测市/省/中央档。

## 4. 其他服务（当前真实导出）

- `ST.svc.promote` (PR)：prob / canApply / S / norms / tryPromote / qualification / placement /
  vacancy / vacancyProgress / seniorCandidates / seniorSeats / seniorAppointment /
  seniorScore / seniorStanding / seniorSlots / centralVacancyChance / competition /
  competitionTier / tenureLimit / flatRules / moveScore / recordInspection /（decideMove 已删，届满落点走 flatRules）
  educationBoost / isLocalLeader / fameOn / bumpStay / repGradient / pv
  - `canApply(s)` → `{ok, items:[{key,label,cur,curText,need,unit,ok,reason}], p,S,pv,comp,to,fame,senior,qualified,vacancy,vacancyProgress,famBoost}`
  - **items 的 key 现在只有 lvYears / postYears / punish / retire，没有 'pol'**。
- `ST.svc.office` (O)：describe / assess / consequence / note / recordPost / resume / sameOffice / stats
  - `O.resume(s)` → `[{y,m,kind:'教育'|'任职',title,body,end,active}]`
- `ST.svc.offers` (OF)：build(s,type) → 候选数组；apply / makePending / candidateOrder /
  seniorSeat / seniorSeats / deptPoolFit / lineDeptPool / quota / label / signalOf ...
  - 候选数量随层级/画像变化，**不要写死 6/4**。
- `ST.svc.career` (C)：observe / offers / attempt / diagnose / dutiesOf / beginYear / finishYear
- `ST.svc.rt.save`：KEY_PREFIX / AUTO / LEGACY / SLOTS / COUNT / keyFor / write / read / clear /
  slotWrite / slotRead / slotRemove / loadSlot / deleteSlot / slotInfo / slotList / migrate /
  core2Problem / exportText / importText
- `ST.svc.rng`：at(s.seed, tag) / stream(s, key) …
- `ST.svc.punish`、`ST.svc.family`、`ST.svc.asset`、`ST.svc.expense`、`ST.svc.salary`、`ST.svc.rest`、
  `ST.svc.people`、`ST.svc.panel`、`ST.svc.worldaxis`、`ST.svc.worldtree` 均在。
- `ST.view.events.autoPlay(s, 'good')` 存在（可批量办件）。

## 5. 存档

- 新 schema **3**；旧 schema 2 档由 matter-core 自动迁移（旧事项转 closed / legacy-history，不丢弃）。
- `save.core2Problem(s)` 用于校验 core2 结构。

## 6. 写测试的硬性要求

1. **只改 `_dev/<该测试文件>.js`**，不得改 L0–L5 游戏代码、不得改 `_dev/regression.js`。
2. **不许靠删断言蒙混过关**：新测试必须断言新架构里**真实存在**的机制。
3. 断言要**可证伪**：禁止「恒真」断言（例如 `assert.ok(true)`、只比较自己刚赋的值）。
4. 断言消息用中文，写清楚「测的是哪条机制」。
5. 每个测试跑完 `console.log(checks + '/' + checks + ' PASS：…')` 并 `process.exit(0)`；失败必须 `process.exit(1)`。
6. 不要假设「每月固定 8 件」：新架构件数随座位画像与状态变化，先实测再定基线
   （现行口径：**件数 = 议程容量 + 1**，容量三口径一致，见 `_dev/eventsupplytest.js`）。
7. 种子要用多个（≥3 个不同 seed），避免只对单一种子成立。
8. 测试必须能在 **2 核沙箱**上跑完，单文件 < 60 秒。
