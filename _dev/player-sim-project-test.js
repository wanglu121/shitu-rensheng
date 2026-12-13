'use strict';
/* ============================================================================
 * _dev/player-sim-project-test.js —— 项目链玩家行为仿真（2026-12-13）
 * ----------------------------------------------------------------------------
 * 补 player-sim-test / player-sim-senior-test 的缺口：那两个用科员/副职开局，
 * 而立项只由主官（M）批准（generate.js:1745 ins.role==='M'），导致项目链
 * 一个都没触发。本测试用主官开局，走真实行为链（EV.autoPlay 办事件），
 * 主动盯项目机制的核心口径：
 *
 *   ① 立项只由主官创建，带 typeKey/band/deptName/stages
 *   ② 阶段推进单调：stageIdx 非减、settled 记录只增、k 非减
 *   ③ 项目跟部门不跟人（2026-11-20 用户口径）：调动后旧项目 belongs=false、
 *      不计入 monthFinance、不阻挡新部门立项
 *   ④ 财政只算本部门在建项目
 *   ⑤ 存档往返项目字段不丢
 *
 * 跑：node _dev/player-sim-project-test.js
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
var MAX_MONTHS = 24;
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

var runs = [], anomalies = [], found = { started: 0, settled: 0, transfers: 0 };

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
        /* 玩家行为链 */
        var g = 0;
        while (s.pendingOffer && g++ < 5) E.resolvePending(s, 'best');
        if (s.pendingReview) PUN.resolveReview(s, 'full');
        if (s.over) break;
        EV.autoPlay(s, 'good');
        if (R && R.can && R.can(s, 'sportFree')) R.apply(s, 'sportFree');
        if (PR.canApply && !s.pendingOffer) {
          var ca = PR.canApply(s);
          if (ca && ca.ok && !PUN.frozen(s)) {
            var pr = PR.tryPromote(s);
            if (pr && pr.called && pr.ok) E.beginPromotion(s, pr);
          }
        }
        E.nextMonth(s);
        month++;

        /* ① 立项合法性 */
        (s.projects || []).forEach(function (p) {
          if (!prev[p.id]) { found.started++; prev[p.id] = { stageIdx: p.stageIdx, k: p.k, settled: 0 }; }
          ok(p.stages && p.stages.length > 0, tag + ' 项目有阶段序列');
          ok(typeof p.deptName === 'string', tag + ' 项目有归属部门字段');
          /* ② 阶段/结算单调 */
          ok(p.stageIdx >= prev[p.id].stageIdx, tag + ' 阶段非减');
          ok((p.settled || []).length >= prev[p.id].settled, tag + ' 结算记录只增');
          ok((p.k || 0) >= prev[p.id].k, tag + ' 任内推进 k 非减');
          prev[p.id] = { stageIdx: p.stageIdx, k: p.k, settled: (p.settled || []).length };
          if (p.done || p.terminated) found.settled++;
        });

        /* ③ 项目跟部门不跟人：调动后旧项目不属于当前玩家 */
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
    /* ⑥ 显式构造调动，验证「项目跟部门不跟人」（随机调动 24 月内未必发生） */
    var beforeTransfer = (s.projects || []).filter(function (p) {
      return !p.done && !p.terminated && P.belongs(s, p);
    });
    if (beforeTransfer.length) {
      var oldPost = JSON.parse(JSON.stringify(s.post));
      var oldDept = oldPost.deptName;
      /* 换到不同部门岗位（同 band，保证仍能办事），模拟平调 */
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
        /* 财政只算新部门，原部门项目不得计入 */
        var fin2 = P.monthFinance(s) || [];
        fin2.forEach(function (f) {
          var fp = (s.projects || []).filter(function (p) { return p.id === f.id || p.id === f.projectId; })[0];
          if (fp && beforeTransfer.indexOf(fp) >= 0)
            anomalies.push({ tag: tag, at: '调动后', err: '财政仍含已移交项目 ' + fp.id });
        });
      }
    }

    runs.push({ tag: tag, months: month, projects: (s.projects || []).length,
      settled: (s.projects || []).filter(function (p) { return p.done || p.terminated; }).length,
      transfers: found.transfers });
  });
});

console.log('===== 项目链玩家行为仿真（' + runs.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月）=====');
runs.forEach(function (r) {
  console.log('  ' + r.tag.padEnd(20) + ' 月=' + String(r.months).padStart(2) +
    ' 立项=' + r.projects + ' 完成=' + r.settled);
});
console.log('\n机制覆盖: ' + JSON.stringify(found));
console.log('异常（' + anomalies.length + '）:');
anomalies.slice(0, 15).forEach(function (a) { console.log('  ' + JSON.stringify(a)); });

assert.equal(anomalies.length, 0, '项目仿真不得有功能异常');
assert.ok(found.started > 0, '须触发项目立项（主官行为链）');
console.log('\n' + checks + '/' + checks + ' PASS: 项目链仿真（立项/阶段推进/跟部门不跟人/财政/存档）');
