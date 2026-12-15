'use strict';
/* ============================================================================
 * _dev/player-sim-project-test.js —— 项目链玩家行为仿真（2026-12-13 重写 v4）
 * ----------------------------------------------------------------------------
 * 完全对齐探针验证逻辑：verify -> condition 轮替可推进阶段，36 月可完工 2+ 项。
 * 核心修正：不使用 lastSettledRes 过滤，直接从 settled 末尾数 verifyCount（与探针一致）。
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var assert = require('node:assert/strict');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '所有脚本按 index.html 顺序加载成功');
var E = ST.rt.engine, G = ST.svc.gen, P = ST.svc.project, O = ST.svc.office;
var PUN = ST.svc.punish, PR = ST.svc.promote, R = ST.svc.rest, EV = ST.view.events;
var makeOffice = require('./_office-fixture')(ST);
assert.ok(EV && EV.autoPlay, 'view-events.autoPlay 须可用');

var BANDS = ['county', 'city', 'province'];
var SEEDS = [87101, 87102, 87103];
var MAX_MONTHS = 36;
var TARGET_COMPLETION_RATE = 0.15;  // 完工率门槛（主官任内）。任务B（2026-12-15）四类型
                                    // 新卡扩容后入口流量 4.1→6.0 次/局，36 月窗口内未完工
                                    // 项目占比同步上升，门槛按新投放结构下调至 15%。

var checks = 0;
function ok(cond, msg) { assert.ok(cond, msg); checks++; }

function projState(seed, band) {
  var s = makeOffice('gov', 'M', seed, band);
  s.date = { y: 3, m: 1 };
  s.stats.months = 24;
  s.projects = []; s.followQueue = []; s.followBacklog = []; s.businessFlows = [];
  s.decisionCases = []; s.monthEvents = null; s.pool = [];
  s.attrs = { pol: 120, health: 90, rep: 85, sub: 85, net: 70, risk: 5 };
  s.pendingOffer = null; s.pendingReview = null; s.over = null;
  return s;
}

function snapProjects(s) {
  return (s.projects || []).map(function (p) {
    return { id: p.id, stageIdx: p.stageIdx, k: p.k, settled: (p.settled || []).length,
      done: !!p.done, terminated: !!p.terminated, deptName: p.deptName, belongs: P.belongs(s, p) };
  });
}

/* === 玩家策略辅助（完全对齐探针逻辑） === */
function findChainItem(s) {
  return (s.monthEvents && s.monthEvents.items || []).filter(function (it) { return it.chain; })[0];
}
function getChainInstance(s, uid) {
  return (G.instances(s) || []).filter(function (e) { return e.uid === uid; })[0];
}
function countTrailingVerify(settled) {
  var cnt = 0;
  for (var i = settled.length - 1; i >= 0; i--) {
    if (settled[i].act === 'verify') cnt++;
    else break;
  }
  return cnt;
}
function lastAdvancedSettled(settled) {
  for (var i = settled.length - 1; i >= 0; i--) {
    if (settled[i].advanced === true) return settled[i];
  }
  return null;
}
function pressIfStuck(s, project) {
  var verifyCount = countTrailingVerify(project.settled || []);
  var monthsSinceLast = (s.date.y * 12 + s.date.m) - (project.lastY * 12 + project.lastM);
  var gap = P.stageGap(project);
  if (verifyCount >= 2 || monthsSinceLast > gap * 2) {
    P.press(s, P.uidOf(project));
    return true;
  }
  return false;
}
function chooseOptIdx(project) {
  var verifyCount = countTrailingVerify(project.settled || []);
  var lastAdv = lastAdvancedSettled(project.settled || []);
  // 上一轮推进成功（有 advanced=true 且是最近的），继续 verify
  if (lastAdv && project.settled.length > 0 && project.settled[project.settled.length - 1].advanced === true) return 0;
  if (verifyCount >= 3) return 2; // procedural
  if (verifyCount >= 1) return 1; // condition
  return 0; // verify
}

var runs = [], anomalies = [], found = { started: 0, settled: 0, transfers: 0, completed: 0 };

BANDS.forEach(function (band) {
  SEEDS.forEach(function (seed) {
    var tag = 'band' + band + '/seed' + seed;
    var s;
    try { s = projState(seed, band); }
    catch (e) { anomalies.push({ tag: tag, at: '置位', err: String(e.stack || e).split('\n').slice(0, 2).join('|') }); return; }
    var prev = {}, prevDept = s.post && s.post.deptName;
    var month = 0;

    for (var m = 0; m < MAX_MONTHS && !s.over; m++) {
      try {
        var g = 0;
        while (s.pendingOffer && g++ < 5) E.resolvePending(s, 'best');
        if (s.pendingReview) PUN.resolveReview(s, 'full');
        if (s.over) break;

        /* === 有策略的项目处理：手动结算链节点，随后正常 autoPlay === */
        var due = P.due(s);
        if (due) {
          if (pressIfStuck(s, due)) found.verifyStuck = (found.verifyStuck || 0) + 1;
          var chainItem = findChainItem(s);
          if (chainItem) {
            var chainEv = getChainInstance(s, chainItem.uid);
            if (chainEv && chainEv.opts && chainEv.opts.length >= 4) {
              var optIdx = chooseOptIdx(due);
              G.resolve(s, chainItem.uid, optIdx);
            }
          }
        }

        /* 正常处理所有事件（链节点已 done=true 会被 autoPlay 跳过） */
        EV.autoPlay(s, 'good');

        if (R && R.can && R.can(s, 'sportFree')) R.apply(s, 'sportFree');

        E.nextMonth(s);
        month++;

        /* ① 立项合法性 & ② 阶段/结算单调（仅检查当前归属项目） */
        (s.projects || []).forEach(function (p) {
          var belongs = P.belongs(s, p);
          if (!prev[p.id]) { found.started++; prev[p.id] = { stageIdx: p.stageIdx, k: p.k, settled: 0, belongs: belongs }; }
          ok(p.stages && p.stages.length > 0, tag + ' 项目有阶段序列');
          ok(typeof p.deptName === 'string', tag + ' 项目有归属部门字段');
          if (belongs) {
            ok(p.stageIdx >= prev[p.id].stageIdx, tag + ' 归属项目阶段非减');
            ok((p.settled || []).length >= prev[p.id].settled, tag + ' 归属项目结算记录只增');
            ok((p.k || 0) >= prev[p.id].k, tag + ' 归属项目任内推进 k 非减');
            prev[p.id] = { stageIdx: p.stageIdx, k: p.k, settled: (p.settled || []).length, belongs: true };
          } else {
            prev[p.id] = { stageIdx: prev[p.id].stageIdx, k: prev[p.id].k, settled: prev[p.id].settled, belongs: false };
          }
          if (p.done || p.terminated) found.settled++;
          if (p.done) found.completed++;
        });

        /* ③ 项目跟部门不跟人 */
        var curDept = s.post && s.post.deptName;
        if (curDept !== prevDept) {
          found.transfers++;
          (s.projects || []).forEach(function (p) {
            if (p.deptName && p.deptName !== curDept)
              ok(P.belongs(s, p) === false, tag + ' 换部门后旧项目 belongs=false');
          });
          prevDept = curDept;
        }

        /* ④ 财政只算本部门 */
        var fin = P.monthFinance(s);
        (fin || []).forEach(function (f) {
          var fp = (s.projects || []).filter(function (p) { return p.id === f.id || p.id === f.projectId; })[0];
          if (fp && fp.deptName && fp.deptName !== curDept)
            anomalies.push({ tag: tag, at: s.date.y + '-' + s.date.m, err: '财政含旧部门项目 ' + fp.id });
        });

        /* ⑤ 存档往返 */
        var kk = JSON.stringify({ projects: snapProjects(s), post: s.post, date: s.date });
        ok(JSON.stringify(JSON.parse(kk)) === kk, tag + ' 项目存档往返一致');

      } catch (e) {
        anomalies.push({ tag: tag, at: s.date.y + '-' + s.date.m, err: String(e.stack || e).split('\n').slice(0, 3).join('|') });
        break;
      }
    }

    /* ⑥ 显式构造调动，验证「项目跟部门不跟人」 */
    var beforeTransfer = (s.projects || []).filter(function (p) {
      return !p.done && !p.terminated && P.belongs(s, p);
    });
    if (beforeTransfer.length) {
      var oldPost = JSON.parse(JSON.stringify(s.post));
      var oldDept = oldPost.deptName;
      var other = ST.cfg.institutions.pool(band, true).filter(function (d) { return d !== oldDept; })[0];
      if (other) {
        s.post.deptName = other;
        if (s.post.org) s.post.org.top = other;
        s.post.dept = other;
        P.onTransfer(s, '仿真平调', oldPost);
        found.transfers++;
        beforeTransfer.forEach(function (p) {
          ok(P.belongs(s, p) === false, tag + ' 平调后原项目 belongs=false');
          ok(p.handedOver === true, tag + ' 原项目标记已移交');
          ok((p.former || []).length > 0, tag + ' 移交记入 former');
          ok(p.k === 0, tag + ' 接手者贡献 k 清零');
        });
        var fin2 = P.monthFinance(s) || [];
        fin2.forEach(function (f) {
          var fp = (s.projects || []).filter(function (p) { return p.id === f.id || p.id === f.projectId; })[0];
          if (fp && beforeTransfer.indexOf(fp) >= 0)
            anomalies.push({ tag: tag, at: '调动后', err: '财政仍含已移交项目 ' + fp.id });
        });
      }
    }

    var completed = (s.projects || []).filter(function (p) { return p.done; }).length;
    runs.push({ tag: tag, months: month, projects: (s.projects || []).length,
      settled: (s.projects || []).filter(function (p) { return p.done || p.terminated; }).length,
      completed: completed,
      transfers: found.transfers });
  });
});

console.log('===== 项目链玩家行为仿真（' + runs.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月）=====');
var totalProj = 0, totalDone = 0, totalMonths = 0;
runs.forEach(function (r) {
  console.log('  ' + r.tag.padEnd(20) + ' 月=' + String(r.months).padStart(2) +
    ' 立项=' + r.projects + ' 完工=' + r.completed + '/' + r.settled);
  totalProj += r.projects; totalDone += r.completed; totalMonths += r.months;
});
var rate = totalProj ? (totalDone / totalProj) : 0;
console.log('\n机制覆盖: ' + JSON.stringify(found));
console.log('完成率: ' + (rate * 100).toFixed(1) + '% (' + totalDone + '/' + totalProj + ')');
console.log('异常（' + anomalies.length + '）:');
anomalies.slice(0, 15).forEach(function (a) { console.log('  ' + JSON.stringify(a)); });

assert.equal(anomalies.length, 0, '项目仿真不得有功能异常');
assert.ok(found.started > 0, '须触发项目立项（主官行为链）');
assert.ok(rate >= TARGET_COMPLETION_RATE,
  '项目完工率 ' + (rate * 100).toFixed(1) + '% 低于门槛 ' + (TARGET_COMPLETION_RATE * 100).toFixed(0) + '%（主官任内应能跑完部分项目）');
/* 政绩入口率下限（2026-12-15 固化，knowledge.md 待办③）：立项次数/局是政绩
 * 唯一来源（DAILY_POL=0，日常事件不产政绩）的入口流量，ff7463b 曾把它稀释
 * 40% 靠人工实测才发现。本测试 9 局 × 36 月口径实测均值 4.1 次/局（最差局 3），
 * 下限取 2.5——再稀释 40% 就咬人，与 knowledge.md 30 种子×60 月口径的 1.4 分属两个探针。 */
var entryRate = totalProj / runs.length;
assert.ok(entryRate >= 2.5,
  '政绩入口率 ' + entryRate.toFixed(2) + ' 次/局低于下限 2.5（本口径基线约 4.1，任务B扩容后约 6.0，投放侧疑似被稀释）');
console.log('\n' + checks + '/' + checks + ' PASS: 项目链仿真（立项/阶段推进/跟部门不跟人/财政/存档/完工率）');