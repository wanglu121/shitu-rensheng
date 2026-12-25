'use strict';
/* 定额全办+联动接线（2026-12-25 wang）真实落岗回归：
 * 科员4 / 负责人6+1 / 班子6+2，v2新线接管，内设合并池，
 * 联动件占比，面板效应写回，取消交办暂缓选项。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) throw new Error('FAIL: ' + msg); }
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

function mkState(profileInput, post, seed) {
  const core = MC.init({});
  core.seed = seed || 42; core.playerName = '测试玩家'; core.month = 3;
  const profile = MC.seatProfileFor(profileInput);
  core.seatProfile = profile; core.seatProfileId = profile.id;
  const s = { seed: seed || 42, name: '测试玩家', date: { y: 2, m: 6 },
    lv: 6, post: post, core2: core,
    panels: { gdp: 200, budget: 24, pop: 50, env: 60, debt: 30,
      land: 20000, income: 3, landPrice: 18, finCost: 4.5 },
    attrs: {} };
  return { s, core, profile };
}
function agendaOf(ctx) {
  const agenda = MC.buildAgenda(ctx.core, ctx.s);
  const meetings = agenda.filter(m => MC.isMeetingMatter(m));
  const matters = agenda.filter(m => !MC.isMeetingMatter(m) && !m.required);
  return { agenda, meetings, matters };
}
const county = { band: 'county', place: '青山县' };

/* 科员：4件0会议，财政线场景库供件 */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'staff', scope: 'staff',
      sys: 'gov', title: '科员', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '科员', kind: 'staff' }));
  const { agenda, meetings, matters } = agendaOf(ctx);
  eq(meetings.length, 0, '科员无会议');
  ok(matters.length <= 4, '科员事项≤4 实得' + matters.length);
  ok(agenda.length >= 3, '科员箱不空');
  ok(matters.some(m => m.channel === 'scene-lib'), '科员场景库供件');
}
/* 部门正职：6+1，v2 审计线接管（政府办主任是政府班子成员走班子供给） */
{
  const ctx = mkState(
    { line: 'audit', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县审计局' },
    Object.assign({}, county, { deptName: '青山县审计局', title: '局长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto && proto.v2, '审计 v2 原型命中 ' + (proto && proto.key));
  const { meetings, matters } = agendaOf(ctx);
  eq(meetings.length, 1, '部门正职1会议');
  ok(matters.length <= 6, '部门正职事项≤6 实得' + matters.length);
  ok(matters.some(m => m.sceneLib && m.sceneLib.line === 'audit'),
    '审计 v2 件进箱');
  ok(matters.every(m => !m.linkage || Array.isArray(m.linkage.tags)),
    '联动标注齐');
}
/* 党委线组织部长（非常委构造）：v2 接管 */
{
  const ctx = mkState(
    { line: 'org', band: 'county', kind: 'chief', scope: 'department',
      sys: 'party', title: '部长', deptName: '青山县委组织部' },
    Object.assign({}, county, { deptName: '青山县委组织部', title: '部长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto && proto.v2 && proto.line === 'org', '组织部 v2 命中');
}
/* 法院院长 v2 */
{
  const ctx = mkState(
    { line: 'court', band: 'county', kind: 'chief', scope: 'department',
      sys: 'court', title: '院长', deptName: '青山县人民法院' },
    Object.assign({}, county, { deptName: '青山县人民法院', title: '院长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto && proto.v2 && proto.line === 'court', '法院 v2 命中 ' + (proto && proto.key));
}
/* 内设合并池：市财政副科长与科长同池且池>60 */
{
  const mk = title => MC.seatProfileFor(
    { line: 'fin', band: 'city', kind: 'inner', scope: 'inner',
      sys: 'gov', title: title, deptName: '临湖市财政局' });
  const a = MC.scenePrototypeFor(mk('副科长'));
  const b = MC.scenePrototypeFor(mk('科长'));
  ok(a && b && a.key === b.key, '内设正副同池 ' + (a && a.key));
  ok(a.scenes.length >= 120, '内设合并池≥120 实得' + a.scenes.length);
}
/* 县委书记：6+2，县班子座位池书记原型接管定额供给（不混供） */
{
  const ctx = mkState('county-party-secretary',
    Object.assign({}, county, { deptName: '青山县委', title: '县委书记',
      kind: 'chief', standing: true }));
  if (MC.ensureTeam) MC.ensureTeam(ctx.core, ctx.profile);
  const { meetings, matters } = agendaOf(ctx);
  eq(meetings.length, 2, '书记2会议 实得' + meetings.length);
  eq(matters.length, 6, '书记事项定额6 实得' + matters.length);
  ok(matters.every(m => m.channel !== 'scene-lib' ||
    (m.sceneLib && ((m.sceneLib.local &&
     m.sceneLib.line === 'teams-county' && m.sceneLib.proto === 'secretary') ||
     (m.sceneLib.line === 'npc' && m.sceneLib.identity === 'concurrent')))),
    '书记场景件主池出自县班子座位池书记原型、兼职池出自民大');
  const secMain = matters.filter(m => m.channel === 'scene-lib' &&
    m.sceneLib.identity === 'main').length;
  const secConc = matters.filter(m => m.channel === 'scene-lib' &&
    m.sceneLib.identity === 'concurrent').length;
  ok(secMain > secConc && secConc >= 1,
    '书记兼民大主任双池主多兼少（主' + secMain + '/兼' + secConc + '）');
  ok(matters.filter(m => m.channel === 'scene-lib').length >= 4,
    '书记座位池件为主供给');
}
/* 面板效应写回：构造带 panelEffect 选项定案后 flush 落账 */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '局长', kind: 'chief' }));
  const { matters } = agendaOf(ctx);
  const m = matters[0];
  ok(m, '有事项可办');
  const opt = m.options[0];
  opt.panelEffect = { balance: -2, debt: 1, land: -1, mag: 2 };
  const debt0 = ctx.s.panels.debt, land0 = ctx.s.panels.land;
  const r = MC.resolveMatter(ctx.core, m, opt);
  ok(r && r.ok, '定案成功');
  ok((ctx.core.panelQueue || []).length >= 1, '面板效应入队');
  MC.flushPanelQueue(ctx.s);
  ok(ctx.s.panels.debt > debt0, '债务写回 ' + debt0 + '->' + ctx.s.panels.debt);
  ok(ctx.s.panels.land < land0, '地块写回 ' + land0 + '->' + ctx.s.panels.land);
}
/* 取消交办暂缓：实例选项无 disposition */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'staff', scope: 'staff',
      sys: 'gov', title: '科员', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '科员', kind: 'staff' }));
  const inst = MC.monthlyInstances(ctx.s);
  ok(inst.length >= 3, '实例生成');
  ok(inst.every(i => !(i.options || []).some(o => o.core2Disposition)),
    '无交办暂缓处置选项');
}
console.log('quota-link-test OK', checks, 'checks');
