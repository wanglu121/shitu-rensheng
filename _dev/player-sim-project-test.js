'use strict';
/* ============================================================================
 * _dev/player-sim-project-test.js —— 新核心项目事项状态机回归（android-only-core 分支）
 * ----------------------------------------------------------------------------
 * 旧版这个测试跑的是已整体退役的项目服务（ST.svc.project.start/makeInstance/
 * due/press/settleSkips），android-only-core 里项目改由新核心 matterCore 承载：
 *   · 项目实体：s.core2.projects（id / name / status / progress / quality…）
 *   · 项目事项：MC.createProjectNode 造的 kind='project-node' 事项，带 projectId /
 *     projectName，随月清单（MC.monthlyInstances → s.monthEvents.items）出现
 *   · 办理 = ST.svc.gen.resolve(s, uid, optIdx) → MC.resolveMatter →
 *     MC.applyEffects 把选项的 effects.project 落到项目实体上（进度/质量/支持…）
 *   · MC.advanceProjects 每月按账面推项目进度——那是月度漂移，不是玩家行为。
 *     所以「项目推进由办理带来」必须在同一个月内、办理前后对比才能证伪。
 * 本测试断言：
 *   ① 月清单里确实出现带 projectId 的项目事项（projectId 非空、projectName 有值，
 *      且能在 core2.projects 里对上同名项目）
 *   ② 办理后：事项状态按合法状态机迁移离开 active，项目 progress 真的增加；
 *      同月内没被办理的项目事项状态不变、别的项目进度不变
 *      （推进只发生在办理之后）
 *   ③ 36 个月窗口内能观测到推进过的项目
 * 玩家一律由引擎生成：E.newRun(seed) ＋ ST.svc.entry.accept(s)，不手造项目/岗位。
 * 跑：node _dev/player-sim-project-test.js
 * ========================================================================== */
var assert = require('node:assert/strict');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '所有脚本按 index.html 顺序加载成功');

var E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore, EV = ST.view.events;
var PUN = ST.svc.punish, PR = ST.svc.promote;
assert.ok(MC && MC.TRANSITIONS && MC.advanceProjects && MC.findMatter,
  'matter-core 项目/事项状态机服务须可用（TRANSITIONS/advanceProjects/findMatter）');
assert.ok(G && G.instances && G.resolve, 'gen 入口须可用（instances/resolve 走真实结算链）');

var SEEDS = [87101, 87102, 87103, 87104];
var MAX_MONTHS = 36;

var checks = 0;
function ok(cond, msg) { assert.ok(cond, msg); checks++; }

function projectsOf(s) { return (s.core2 && s.core2.projects) || []; }
function projectById(s, id) {
  return projectsOf(s).filter(function (p) { return p.id === id; })[0] || null;
}
function matterOf(s, inst) {
  return inst && inst.matterId ? MC.findMatter(s.core2, inst.matterId) : null;
}
function personalIdx(inst) {
  for (var i = 0; i < (inst.opts || []).length; i++) if (inst.opts[i].personal) return i;
  return -1;
}

function run(seed) {
  var tag = 'seed' + seed;
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);

  ok(!!s.core2 && s.core2.schema === 3, tag + ' 开局由引擎生成新核心（core2 schema3）');
  ok(projectsOf(s).length > 0, tag + ' 开局即有项目实体（新核心按座位画像建项目）');
  projectsOf(s).forEach(function (p) {
    ok(typeof p.id === 'string' && typeof p.name === 'string' && p.name.length > 0,
      tag + ' 项目实体有 id/项目名');
  });

  var months = 0, monthsWithProject = 0, projectItems = 0, nodes = 0, advanced = 0;
  var controlChecks = 0, skipped = 0;

  for (var m = 0; m < MAX_MONTHS; m++) {
    if (s.over) break;
    var at = s.date.y + '-' + s.date.m;

    /* 玩家闸：择岗 / 审查（与真实 UI 同序），随后才进事项层 */
    var og = 0;
    while (s.pendingOffer && og++ < 5) E.resolvePending(s, 'best');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.over) break;

    var insts = G.instances(s);
    /* ① 月清单里的项目事项 */
    var projItems = insts.filter(function (i) { return !!i.projectId; });
    if (projItems.length) monthsWithProject++;
    projectItems += projItems.length;
    projItems.forEach(function (i) {
      ok(typeof i.projectName === 'string' && i.projectName.length > 0,
        tag + '@' + at + ' 项目事项带项目名（' + i.uid + '）');
      var p = projectById(s, i.projectId);
      ok(!!p, tag + '@' + at + ' 项目事项的 projectId 能在项目实体里对上（' + i.projectId + '）');
      ok(p && p.name === i.projectName,
        tag + '@' + at + ' 项目事项的 projectName 与项目实体同名');
      ok(!!(i.matterId), tag + '@' + at + ' 项目事项挂在真实事项上（matterId 非空）');
    });

    /* ② 办理项目节点事项：推进只发生在办理之后 */
    var nodeItems = projItems.filter(function (i) {
      return i.inboxSourceKind === 'project-node' && !i.done && i.status === 'active';
    });
    nodeItems.forEach(function (node) {
      nodes++;
      var idx = personalIdx(node);
      if (idx < 0) { skipped++; return; }
      var att = MC.attentionState(s.core2);
      var cost = node.opts[idx].attentionCost == null ? 1 : node.opts[idx].attentionCost;
      if (cost > att.remaining) { skipped++; return; }  /* 名额不够，本月办不了 */

      var p = projectById(s, node.projectId);
      var beforeStatus = p.status, beforeProgress = p.progress;
      var others = projItems.filter(function (i) { return i.uid !== node.uid; });
      var otherStatusBefore = others.map(function (i) {
        var mm = matterOf(s, i);
        return { uid: i.uid, status: mm ? mm.status : null };
      });
      var otherProgressBefore = projectsOf(s).filter(function (x) { return x.id !== node.projectId; })
        .map(function (x) { return { id: x.id, progress: x.progress }; });

      var rec = G.resolve(s, node.uid, idx);
      ok(!!rec, tag + '@' + at + ' 项目节点事项可办理（' + node.uid + '）');

      var matter = matterOf(s, node);
      ok(matter && matter.status !== 'active',
        tag + '@' + at + ' 办理后项目事项状态离开 active（' + (matter && matter.status) + '）');
      ok(matter && (MC.TRANSITIONS['active'] || []).indexOf(matter.status) >= 0,
        tag + '@' + at + ' 办理后的事项状态是合法状态机迁移（active→' + (matter && matter.status) + '）');

      var p2 = projectById(s, node.projectId);
      if (beforeStatus === 'active' && beforeProgress < 100) {
        ok(p2 && p2.progress > beforeProgress,
          tag + '@' + at + ' 办理后项目进度推进（' + beforeProgress.toFixed(2) + '→' +
          (p2 ? p2.progress.toFixed(2) : 'null') + '）');
        advanced++;
      }

      /* 对照：没办理的项目事项状态不变 */
      otherStatusBefore.forEach(function (o) {
        var mm = MC.findMatter(s.core2, (G.byUid(s, o.uid) || {}).matterId);
        var now = mm ? mm.status : null;
        ok(now === o.status,
          tag + '@' + at + ' 未办理的项目事项状态不变（' + o.uid + ' ' + o.status + '）');
        controlChecks++;
      });
      /* 对照：别的项目进度不变（推进只随办理发生） */
      otherProgressBefore.forEach(function (o) {
        var p3 = projectById(s, o.id);
        ok(p3 && p3.progress === o.progress,
          tag + '@' + at + ' 没办理的项目不会自己推进（' + o.id + '）');
        controlChecks++;
      });
    });

    /* ③ 其余事项照常办（真实玩家入口），然后进月 */
    EV.autoPlay(s, 'good');
    ok(MC.requiredBlocking(s.core2).length === 0, tag + '@' + at + ' 必办已清（不堵进月）');
    var res = E.nextMonth(s);
    ok(!(res && res.blocked), tag + '@' + at + ' 进月不被必办堵门');
    if (s.over) break;
    months++;
  }

  ok(monthsWithProject > 0, tag + ' 月清单里出现过带 projectId 的项目事项');
  ok(advanced > 0, tag + ' 36 个月窗口内观测到推进过的项目（办理带来进度）');
  ok(controlChecks > 0, tag + ' 对照检查（未办理事项/未办理项目不变）确实执行过');

  return { tag: tag, months: months, monthsWithProject: monthsWithProject,
    projectItems: projectItems, nodes: nodes, advanced: advanced,
    skipped: skipped, projects: projectsOf(s).length,
    progress: projectsOf(s).map(function (p) {
      return p.id + ':' + p.status + ':' + Math.round(p.progress);
    }).join(' ') };
}

function main() {
  var runs = [];
  SEEDS.forEach(function (seed) { runs.push(run(seed)); });

  console.log('===== 新核心项目事项状态机（' + runs.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月）=====');
  runs.forEach(function (r) {
    console.log('  ' + r.tag.padEnd(10) + ' 月=' + String(r.months).padStart(2) +
      ' 含项目事项月=' + String(r.monthsWithProject).padStart(2) +
      ' 项目事项=' + String(r.projectItems).padStart(3) +
      ' 节点=' + String(r.nodes).padStart(2) +
      ' 推进=' + String(r.advanced).padStart(2) +
      ' 名额不足跳过=' + r.skipped);
    console.log('      项目: ' + r.progress);
  });

  var totalAdvanced = runs.reduce(function (a, r) { return a + r.advanced; }, 0);
  ok(totalAdvanced > 0, '全部种子合计观测到项目推进（推进机制真的在跑）');
  ok(runs.every(function (r) { return r.advanced > 0; }),
    '每个种子在 36 个月窗口内都观测到项目推进');
  ok(runs.every(function (r) { return r.projectItems > 0; }),
    '每个种子的月清单里都出现过带 projectId 的项目事项');
}

try { main(); }
catch (err) {
  console.error('FAIL：' + ((err && err.message) || err));
  if (err && err.stack) console.error(err.stack.split('\n').slice(0, 6).join('\n'));
  process.exit(1);
}
console.log(checks + '/' + checks + ' PASS：新核心项目事项状态机（月清单项目事项/办理后状态与进度推进/未办理不变/36 月窗口内可观测推进）');
process.exit(0);
