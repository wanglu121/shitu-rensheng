/* ============================================================================
 * _dev/_probe_m4_line_guard.js —— M4 L2 Matter 条线守卫探针（2027-01-02 用户授权）
 * ----------------------------------------------------------------------------
 * 验证：声明了 line/sysCls 的条线 Matter（housing/natres/transport/agri）——
 *   ① 本条线政府岗位正常出片；
 *   ② 调离本条线（即使绕过 onTransfer 直改 post）nextFor 也零出片（双保险）；
 *   ③ onTransfer 置 background=true 退居背景，但仍 tick 推进、不改写事实；
 *   ④ 调回本条线 onTransfer 后 background=false 恢复出片；
 *   ⑤ 非 gov 池口（纪委等）同样退居背景、零出片；
 *   ⑥ 未声明 line 的既有 Matter 完全保持旧 onTransfer/nextFor 行为（零回归）；
 *   ⑦ 真实 G.monthly 跨月跑批：调离后不再出现旧条线 Matter 卡。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

var CASES = [
  { id: 'housing-cycle', line: 'housing', dept: '住建局' },
  { id: 'natres-cycle', line: 'natres', dept: '自然资源局' },
  { id: 'transport-cycle', line: 'transport', dept: '交通局' },
  { id: 'agri-cycle', line: 'agri', dept: '农业农村局' },
  { id: 'mca-cycle', line: 'mca', dept: '民政局' },
  { id: 'hrss-cycle', line: 'hrss', dept: '人社局' },
  { id: 'edu-cycle', line: 'edu', dept: '教育局' },
  { id: 'health-cycle', line: 'health', dept: '卫生健康局' },
  { id: 'medins-cycle', line: 'medins', dept: '医保局' },
  { id: 'mee-cycle', line: 'mee', dept: '生态环境局' },
  { id: 'mem-cycle', line: 'mem', dept: '应急管理局' },
  { id: 'miit-cycle', line: 'miit', dept: '工信局' },
  { id: 'commerce-cycle', line: 'commerce', dept: '商务局' },
  { id: 'samr-cycle', line: 'samr', dept: '市场监管局' },
  { id: 'culture-cycle', line: 'culture', dept: '文旅局' },
  { id: 'tax-cycle', line: 'tax', dept: '税务局' },
  { id: 'audit-cycle', line: 'audit', dept: '审计局' },
  { id: 'justice-cycle', line: 'justice', dept: '司法局' },
  { id: 'org-cycle', line: 'org', sysCls: 'party', dept: '组织部' },
  { id: 'court-cycle', line: 'court', sysCls: 'legal', dept: '法院' },
  { id: 'superv-cycle', line: 'superv', sysCls: 'disc', dept: '纪律检查委员会' },
  { id: 'npc-cycle', line: 'npc', sysCls: 'npc', dept: '民众代表大会' },
  { id: 'proc-cycle', line: 'proc', sysCls: 'legal', dept: '检察院' },
  { id: 'prop-cycle', line: 'prop', sysCls: 'party', dept: '宣传部' },
  { id: 'polaff-cycle', line: 'polaff', sysCls: 'party', dept: '政法委员会' }
];

function setPost(s, dept, kind, title, sys) {
  s.post.deptName = dept;
  s.post.band = 'county';
  s.post.kind = kind || 'staff';
  s.post.title = title || '科员';
  s.post.sys = sys || 'gov';
  delete s.post.org;
}

function nextForHits(s, id, months) {
  var hits = 0, y0 = s.date.y, m0 = s.date.m;
  for (var i = 0; i < months; i++) {
    s.date.y = y0 + Math.floor((m0 - 1 + i) / 12);
    s.date.m = ((m0 - 1 + i) % 12) + 1;
    delete s._matterShown;
    var n = M.nextFor(s);
    if (n && n.matterId === id) hits++;
  }
  s.date.y = y0; s.date.m = m0;
  return hits;
}

function pickStageFor(s, def) {
  var role = I.roleOf(s);
  for (var i = 0; i < def.stages.length; i++) {
    if (def.slices[def.stages[i] + '|' + role + '@' + (def.sysCls || 'gov')]) return def.stages[i];
  }
  return null;
}

console.log('[A] 声明 line/sysCls 字段与注册校验');
chk(M.check().length === 0, 'M.check() 0 错误');
CASES.forEach(function (c) {
  var d = M.matters[c.id];
  chk(!!d && d.line === c.line && d.sysCls === (c.sysCls || 'gov'), c.id + ' 声明 line=' + c.line + ' sysCls=' + d.sysCls);
});

console.log('[B] 四线逐条闭环：正常出片 → 调离阻断 → 背景推进 → 调回恢复');
CASES.forEach(function (c) {
  var def = M.matters[c.id];
  var s = E.newRun(2027, {});
  setPost(s, c.dept, 'staff', '科员', 'gov');
  chk(I.lineOf(s) === c.line && I.sysClsOf(s) === (c.sysCls || 'gov'), c.line + ' 岗位自检 line/sysCls 匹配');
  M.begin(s, c.id);
  var st0 = pickStageFor(s, def);
  chk(!!st0, c.id + ' 当前角色找到可投阶段：' + st0);
  s.matterState[c.id].stage = st0;

  var h0 = nextForHits(s, c.id, 36);
  chk(h0 > 0, '① 本条线岗位 nextFor 正常出片（36 月命中 ' + h0 + ' 次）');

  /* 调离到另一 gov 部门（教育局） */
  setPost(s, '财政局', 'staff', '科员', 'gov');
  /* ②a 先不调 onTransfer，直接扫 nextFor（模拟直改 post / 读档路径） */
  var hOutNoCb = nextForHits(s, c.id, 36);
  chk(hOutNoCb === 0, '② 绕过 onTransfer 直改 post 到财政局：nextFor 双保险仍 0 出片');
  M.onTransfer(s);
  chk(s.matterState[c.id].background === true, '③ onTransfer 后 background=true 退居背景');

  /* 背景期间事实不改写、tick 仍推进 */
  s.matterState[c.id].stage = def.stages[0];
  s.matterState[c.id].tier[def.stages[0]] = 'good';
  var wBefore = JSON.stringify(s.matterState[c.id].watchers.map(function (w) { return w.type; }));
  s.matterState[c.id].lastTick = s.date.y * 12 + s.date.m;
  s.date.m += M.STAGE_GAP;
  if (s.date.m > 12) { s.date.m -= 12; s.date.y++; }
  M.tick(s, c.id, 1);
  chk(s.matterState[c.id].stage === def.stages[1] &&
      s.matterState[c.id].tier[def.stages[0]] === 'good' &&
      JSON.stringify(s.matterState[c.id].watchers.map(function (w) { return w.type; })) === wBefore,
      '④ 背景事项仍按月 tick 推进且已办档位/关注方事实保留');

  /* 调回住建局恢复 */
  setPost(s, c.dept, 'staff', '科员', 'gov');
  M.onTransfer(s);
  chk(s.matterState[c.id].background === false, '⑤ 调回本条线 onTransfer 后 background=false 恢复');
  /* 调到非末阶段测恢复出片 */
  s.matterState[c.id].stage = st0;
  var hBack = nextForHits(s, c.id, 36);
  chk(hBack > 0, '⑥ 调回后 nextFor 恢复出片（36 月命中 ' + hBack + ' 次）');

  /* 调到非 gov 池口（纪委） */
  var otherSc = (c.sysCls === 'disc') ? '财政局' : '纪委';
  var otherSys = (c.sysCls === 'disc') ? 'gov' : 'committee';
  setPost(s, otherSc, 'staff', '科员', otherSys);
  chk(I.sysClsOf(s) !== (c.sysCls || 'gov'), c.id + ' 异池口对照岗位（' + otherSc + '）sysCls=' + I.sysClsOf(s));
  var hDisc = nextForHits(s, c.id, 24);
  M.onTransfer(s);
  chk(hDisc === 0 && s.matterState[c.id].background === true, '⑦ 异池口岗位 0 出片且 onTransfer 退居背景');
});

console.log('[C] 未声明 line 的既有 Matter 行为零回归');
['fin-cycle', 'land-cycle', 'budget-cycle'].forEach(function (oldId) {
  var d = M.matters[oldId];
  var s = E.newRun(555, {});
  setPost(s, '财政局', 'staff', '科员', 'gov');
  M.begin(s, oldId);
  M.onTransfer(s);
  chk(d.line === undefined && s.matterState[oldId].background === false,
      oldId + ' 未声明 line → onTransfer 保持旧 keep 语义（background=false）');
});

console.log('[D] 真实 G.monthly 跨月跑批：调离后零旧条线卡');
CASES.forEach(function (c) {
  var s = E.newRun(31415, {});
  setPost(s, c.dept, 'staff', '科员', 'gov');
  M.begin(s, c.id);
  /* 起项当月直接调到教育局并 onTransfer */
  setPost(s, '财政局', 'staff', '科员', 'gov');
  M.onTransfer(s);
  var leaked = 0, monthsRun = 0;
  for (var m = 0; m < 12; m++) {
    E.nextMonth(s);
    setPost(s, '财政局', 'staff', '科员', 'gov');
    var arr = G.instances(s);
    arr.forEach(function (card) {
      if (card && card.matter && card.matter.matterId === c.id) leaked++;
    });
    monthsRun++;
    s.matterState && s.matterState[c.id] && (s._matterShown = (s.date.y * 12 + s.date.m) + '|' + c.id);
  }
  chk(leaked === 0,
      c.id + ' 真实跨月 ' + monthsRun + ' 个月在财政局岗位零出卡（leaked=' + leaked + '）');
});

console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
