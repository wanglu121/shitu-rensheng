/* ============================================================================
 * _dev/_probe_transfer_bind.js —— 项目跟部门绑定（2026-11-23 用户口径）验证
 * ----------------------------------------------------------------------------
 * 口径：项目跟部门不跟人——换岗后原部门项目与玩家无关，不再结算、不进新部门
 * 事件池、财政影响不再感知；已结算保留；未完成项目移交（k 清零、调回从零累进）。
 * 验证五项：
 *   ① 换部门后链节点不推（P.due 部门过滤 + G.monthly 不注入）
 *   ② 换部门后财政不扣（monthFinance 部门过滤）
 *   ③ onTransfer 移交（k 清零、former 记录；同部门不误伤）
 *   ④ 调回原部门后项目恢复（due 重新返回、链节点重新注入）
 *   ⑤ 投产期回流（建成项目 monthFinance 走 earn 表，budget 回流、gdp 受益）
 * 跑：node _dev/_probe_transfer_bind.js
 * ========================================================================== */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry;
var PRJ = ST.svc.project;
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }

/* 构造玩家局面（同 _probe_project_audit.js） */
function mkState(seed, band, dept, title, kind, lv, line) {
  var s = E.newRun(seed);
  EN.accept(s);
  s.lv = lv;
  s.post = {
    band: band, prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: kind, lv: lv, sys: 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5,
    line: line || ''
  };
  s.panels = { gdp: 250, budget: 20, pop: 60, env: 70, debt: 60, land: 30000, income: 3.2, landPrice: 20, finCost: 5.0 };
  return s;
}

/* 月度清单里的链节点 */
function chainItem(s) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  return items.filter(function (it) { return it && it.chain; })[0] || null;
}

/* ============================================================================
 * ① 换部门后链节点不推
 * ========================================================================== */
(function () {
  console.log('[①] 换部门后链节点不推');

  var s = mkState(7301, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });
  /* 推进到第 2 阶段 */
  PRJ.settle(s, 'ch:' + p.id + ':0', 'good', { next: 'cond' });
  ok(p.stageIdx === 1, '项目推进到第 2 阶段（stageIdx=1）');

  /* 日期推进到 gap 之后，让链节点到期 */
  s.date.y = 2026; s.date.m = 8;

  /* 基线：玩家仍在住建局，链节点应推 */
  var due0 = PRJ.due(s);
  ok(!!due0 && due0.id === p.id, '同部门基线：P.due 返回该项目（' + (due0 ? due0.id : '无') + '）');
  G.monthly(s);
  ok(!!chainItem(s), '同部门基线：月度清单含链节点（' + (chainItem(s) ? chainItem(s).uid : '无') + '）');

  /* 换部门：玩家从住建局调到财政局 */
  s.post.deptName = '县财政局';
  s.post.org.top = '县财政局';
  console.log('  玩家换岗 → ' + s.post.deptName);

  /* 换部门后：due 不返回、月度清单无链节点 */
  var due1 = PRJ.due(s);
  ok(!due1, '换部门后 P.due 不返回原部门项目（due=' + (due1 ? due1.id : 'null') + '）');
  G.monthly(s);
  ok(!chainItem(s), '换部门后月度清单无链节点（原部门项目不进新部门事件池）');
})();

/* ============================================================================
 * ② 换部门后财政不扣
 * ========================================================================== */
(function () {
  console.log('\n[②] 换部门后财政不扣');

  var s = mkState(7401, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });

  /* 基线：玩家在住建局，建设期扣减生效 */
  var b0 = s.panels.budget, d0 = s.panels.debt;
  var out0 = PRJ.monthFinance(s);
  ok(out0.length > 0 && s.panels.budget < b0,
    '同部门基线：建设期扣预算 ' + b0 + ' → ' + s.panels.budget.toFixed(2) +
    '、抬债务 ' + d0 + ' → ' + s.panels.debt.toFixed(2));

  /* 换部门到财政局：原部门项目财政影响不再感知 */
  var b1 = s.panels.budget, d1 = s.panels.debt;
  s.post.deptName = '县财政局';
  s.post.org.top = '县财政局';
  var out1 = PRJ.monthFinance(s);
  ok(out1.length === 0, '换部门后 monthFinance 无输出（原部门项目财政影响不再感知）');
  ok(s.panels.budget === b1 && s.panels.debt === d1,
    '换部门后预算/债务不再变动（budget ' + s.panels.budget.toFixed(2) + '、debt ' + s.panels.debt.toFixed(2) + '）');
})();

/* ============================================================================
 * ③ onTransfer 移交
 * ========================================================================== */
(function () {
  console.log('\n[③] onTransfer 移交（k 清零、former 记录；同部门不误伤）');

  var s = mkState(7501, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });
  PRJ.settle(s, 'ch:' + p.id + ':0', 'good', { next: 'cond' });
  ok(p.k === 1, '项目 k=1（已结算 1 阶段）');

  /* 同部门内调 onTransfer：不移交、k 保持 */
  PRJ.onTransfer(s, 'test-same');
  ok(p.k === 1 && !p.former, '同部门内 onTransfer 不误伤（k 保持 1、无 former）');

  /* 换部门后调 onTransfer：移交、k 清零、记 former */
  s.post.deptName = '县财政局';
  s.post.org.top = '县财政局';
  PRJ.onTransfer(s, 'rotate');
  ok(p.k === 0, '换部门后 onTransfer 移交：k 清零（' + p.k + '）');
  ok(!!p.former && p.former.length === 1 && p.former[0].k === 1,
    'former 记录移交历史（k=1、reason=' + (p.former && p.former[0] ? p.former[0].reason : '无') + '）');
  ok(p.settled.length === 1, '已结算 settled 全保留（' + p.settled.length + ' 条）');
})();

/* ============================================================================
 * ④ 调回原部门后项目恢复
 * ========================================================================== */
(function () {
  console.log('\n[④] 调回原部门后项目恢复');

  var s = mkState(7601, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });
  PRJ.settle(s, 'ch:' + p.id + ':0', 'good', { next: 'cond' });
  s.date.y = 2026; s.date.m = 8;

  /* 换走 + 移交 */
  s.post.deptName = '县财政局'; s.post.org.top = '县财政局';
  PRJ.onTransfer(s, 'rotate');
  ok(!PRJ.due(s), '换走后 due 不返回');

  /* 调回原部门 */
  s.post.deptName = '县住房和城乡建设局';
  s.post.org.top = '县住房和城乡建设局';
  var dueBack = PRJ.due(s);
  ok(!!dueBack && dueBack.id === p.id, '调回后 due 重新返回该项目（' + (dueBack ? dueBack.id : '无') + '）');
  G.monthly(s);
  ok(!!chainItem(s), '调回后月度清单重新注入链节点（' + (chainItem(s) ? chainItem(s).uid : '无') + '）');
  /* 调回后 k 从零累进（移交时已清零） */
  ok(p.k === 0, '调回后 k 从零累进（移交清零后未再结算，k=' + p.k + '）');
})();

/* ============================================================================
 * ⑤ 投产期回流（建成项目走 earn 表）
 * ========================================================================== */
(function () {
  console.log('\n[⑤] 投产期回流（建成项目 monthFinance 走 earn 表）');

  var s = mkState(7701, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });
  /* 建设期扣一轮 */
  var b0 = s.panels.budget;
  PRJ.monthFinance(s);
  ok(s.panels.budget < b0, '建设期扣预算：' + b0 + ' → ' + s.panels.budget.toFixed(2));

  /* 建成：结算全部阶段 */
  PRJ.settle(s, 'ch:' + p.id + ':0', 'great', { next: 'recheck' });
  PRJ.settle(s, 'ch:' + p.id + ':1', 'great', { next: 'solid' });
  PRJ.settle(s, 'ch:' + p.id + ':2', 'great', { next: 'clean' });
  ok(p.done, '项目建成（done=true）');

  /* 投产期：budget 回流、gdp 受益 */
  var b1 = s.panels.budget, g1 = s.panels.gdp;
  var out = PRJ.monthFinance(s);
  ok(out.length > 0, '建成后 monthFinance 有输出（投产期回流不再断档）');
  out.forEach(function (o) {
    console.log('    ' + o.key + ' ' + (o.delta > 0 ? '+' : '') + o.delta.toFixed(3) + '（' + o.proj + '·' + o.phase + '）');
  });
  ok(s.panels.budget > b1, '投产期预算回流：' + b1.toFixed(2) + ' → ' + s.panels.budget.toFixed(2));
  ok(s.panels.gdp > g1, '投产期 GDP 受益：' + g1.toFixed(2) + ' → ' + s.panels.gdp.toFixed(2));
})();

console.log('\n===== 结果：' + (fails ? fails + ' 项失败' : '全部通过') + ' =====');
process.exit(fails ? 1 : 0);
