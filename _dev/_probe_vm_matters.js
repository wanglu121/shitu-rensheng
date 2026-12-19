/* ============================================================================
 * _dev/_probe_vm_matters.js —— M2 事项页 vm 投影探针（headless）
 * ----------------------------------------------------------------------------
 * 验 VM.vm.matters(S)：纯投影、只读 state、与 matter 编排器读同一真源。
 * 覆盖：空盘不炸 / 单事项阶段红绿灯 / 关注方强度与热度 / 退居背景排序 /
 *       定义缺失不外抛 / 边界 null。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var VM = ST.view.vm;
var E = ST.rt.engine, M = ST.svc.matter;

var bad = 0;
function chk(ok, msg) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + msg);
  if (!ok) bad++;
}

console.log('[A] 边界：空 state / null');
var s0 = E.newRun(2026, {});
chk(VM.matters(null) === null, 'matters(null) 返回 null 不抛错');
var m0 = VM.matters(s0);
chk(!!m0 && m0.count === 0 && Array.isArray(m0.list), '开局无活跃事项：count=0、list 为空数组');

console.log('[B] 单事项：阶段红绿灯与进度');
var s1 = E.newRun(2026, {});
M.begin(s1, 'land-cycle');
s1.matterState['land-cycle'].stage = '调指标';
var m1 = VM.matters(s1);
chk(m1.count === 1, '起一条土地事项后 count=1');
var it = m1.list[0];
var def = M.matters['land-cycle'];
chk(it.title === def.title, '标题取定义 title：' + it.title);
chk(it.stage === '调指标', '当前阶段=' + it.stage);
var idx = def.stages.indexOf('调指标');
chk(it.stageIdx === idx && it.stageTotal === def.stages.length,
    '阶段序号 ' + (it.stageIdx + 1) + '/' + it.stageTotal + '（阶段总数来自定义）');
var doneN = it.stagePath.filter(function (p) { return p.state === 'done'; }).length;
var nowN = it.stagePath.filter(function (p) { return p.state === 'now'; }).length;
var todoN = it.stagePath.filter(function (p) { return p.state === 'todo'; }).length;
chk(doneN === idx && nowN === 1 && todoN === def.stages.length - idx - 1,
    '红绿灯分布正确：已完成' + doneN + ' / 进行中' + nowN + ' / 未到' + todoN);
chk(it.stagePath[idx].name === '调指标' && it.stagePath[idx].state === 'now',
    '阶段线上当前格位正确落点');
chk(it.progress >= 0 && it.progress <= 100, '进度百分比在 0~100：' + it.progress + '%');

console.log('[C] 关注方：强度如实、热度阈值、0 强度不列');
chk(it.watchers.length > 0, '有关注方 ' + it.watchers.length + ' 个');
var w0 = it.watchers[0];
chk(typeof w0.label === 'string' && w0.label.length > 0, '关注方有中文标签：' + w0.label);
chk(it.watchers.every(function (w) { return w.strength > 0; }), '0 强度关注方已被过滤');
chk(it.watchers.every(function (w) { return w.hot === (w.strength >= 0.6); }), '热度阈值 0.6 判定一致');
chk(it.watchers.every(function (w, i, arr) { return i === 0 || arr[i - 1].strength >= w.strength; }),
    '关注方按强度降序');
/* 强度升到 0.7 后应变 hot */
s1.matterState['land-cycle'].watchers.forEach(function (w) { w.strength = 0.7; });
var m1b = VM.matters(s1);
chk(m1b.list[0].hotCount === m1b.list[0].watchers.length, '全部 0.7 强度 → hotCount=全部');
chk(m1b.hot === 1, '页面级 hot 计数=1（有高压事项）');

console.log('[D] 条线名与来路：走真源不拼死值');
chk(it.domains.length > 0, '条线 ' + it.domains.length + ' 个');
chk(it.domains.every(function (d) { return !!d.name; }),
    '条线名全部有值：' + it.domains.slice(0, 3).map(function (d) { return d.name; }).join('、'));
chk(it.domains.every(function (d) {
  var pf = ST.cfg.deptprofiles.byId(d.id);
  var want = (pf && pf.id === d.id && pf.name) ? pf.name : d.id;
  return d.name === want;   /* 名必须来自真源；未知条线回退显示 id，不得静默错名 */
}), '条线名与 deptprofiles 真源一致（不拼死值、不静默错名）');
/* 未注册条线不得被 dept 档案冒名顶替 */
var ghost = VM.matters((function () {
  var s = E.newRun(2026, {});
  M.begin(s, 'land-cycle');
  s.matterState['land-cycle'].domain = ['no-such-line'];
  return s;
})());
chk(ghost.list[0].domains[0].name === 'no-such-line',
    '未注册条线原样显示 id，不被 dept 档案冒名');
chk(typeof it.sourceLabel === 'string' && it.sourceLabel !== 'undefined',
    '来路标签：' + it.sourceLabel);

console.log('[E] 退居背景：排序后置且 active 计数正确');
var s2 = E.newRun(2026, {});
M.begin(s2, 'land-cycle');
M.begin(s2, 'budget-cycle');
s2.matterState['land-cycle'].background = true;
var m2 = VM.matters(s2);
chk(m2.count === 2, '两条事项 count=2');
chk(m2.list[m2.list.length - 1].id === 'land-cycle', '退居背景的排在最后');
chk(m2.active === 1 && m2.background === 1, 'active=1 / background=1');

console.log('[F] 健壮性：定义缺失不外抛、时间列可算');
var s3 = E.newRun(2026, {});
M.begin(s3, 'land-cycle');
s3.matterState['ghost-matter'] = { stage: 'x', at: 1, watchers: [] };   /* 未注册定义 */
var m3 = null, threw = false;
try { m3 = VM.matters(s3); } catch (e) { threw = true; }
chk(!threw, '未注册定义的实例不抛错（跳过不出卡）');
chk(m3 && m3.count === 1, '只投影已注册的那条：count=' + (m3 && m3.count));
var it3 = m3.list[0];
chk(typeof it3.since.y === 'number' && it3.since.m >= 1 && it3.since.m <= 12,
    '起于年月合法：' + it3.since.y + '年' + it3.since.m + '月');
chk(it3.months >= 0, '持续月数非负：' + it3.months);

console.log('[G] 纯读：投影不改 state');
var snap = JSON.stringify(s1.matterState);
VM.matters(s1);
chk(JSON.stringify(s1.matterState) === snap, '调用投影后 matterState 原样未变（纯函数）');

console.log('[H] 历史归档投影（读 s.matterLog）');
var s4 = E.newRun(2026, {});
chk(VM.matters(s4).archiveCount === 0, '无归档时 archiveCount=0、archive 为空数组');
/* 推一条到收束，产生归档 */
M.begin(s4, 'budget-cycle');
s4.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
M.advance(s4, 'budget-cycle', 'poor');
var m4 = VM.matters(s4);
chk(m4.archiveCount === 1, '收束后归档投影 1 条');
var a0 = m4.archive[0];
chk(a0.id === 'budget-cycle' && !!a0.title, '归档含 id 与标题：' + a0.title);
chk(a0.tier === 'poor' && a0.tierLabel === '办砸', '档位与中文标签：' + a0.tier + '/' + a0.tierLabel);
chk(typeof a0.endY === 'number' && a0.endM >= 1 && a0.endM <= 12,
    '收束年月：' + a0.endY + '年' + a0.endM + '月');
chk(a0.sourceLabel === '机制互动' || typeof a0.sourceLabel === 'string',
    '来路标签：' + a0.sourceLabel);
/* 倒序：再推一条，最近的应在最前 */
M.begin(s4, 'land-cycle');
s4.matterState['land-cycle'].stage = M.matters['land-cycle'].stages.slice(-1)[0];
M.advance(s4, 'land-cycle', 'great');
var m4b = VM.matters(s4);
chk(m4b.archiveCount === 2, '两条归档');
chk(m4b.archive[0].id === 'land-cycle', '归档倒序：最近收束的排最前（' + m4b.archive[0].id + '）');
chk(m4b.archive[1].id === 'budget-cycle', '较早的排后');
/* 归档块不得污染活跃看板 */
chk(m4b.count === 0, '归档事项不再出现在活跃看板（count=0）');

console.log('');
console.log(bad ? ('FAILED ' + bad) : 'ALL PASS');
process.exit(bad ? 1 : 0);
