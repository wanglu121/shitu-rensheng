'use strict';
/* 状态件占槽（2026-12-25 wang）：整段手写720件、真状态填槽、
 * 科员占1/负责人班子占2、场景库按剩余定额补位、会议定额不变。
 * 中央班子补深（2026-12-29 长程模拟复验）：project 班子60
 * （过滤地方词后36）、revisit 班子48，vacancy 班子维持36。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) throw new Error('FAIL: ' + msg); }
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

const lib = ST.content.sceneState;
ok(lib, '状态件库已挂载');
['project', 'vacancy', 'revisit'].forEach(k =>
  ['staff', 'leader', 'team'].forEach(t => {
    eq(lib[k][t].length, t === 'staff' ? 24 : t === 'team' ? 60 : 48,
      k + '/' + t + ' 件数');
    eq(lib[k].central[t].length,
      t === 'staff' ? 24
        : t === 'team' && k === 'project' ? 60
        : t === 'team' && k === 'revisit' ? 48 : 36,
      k + '/central/' + t + ' 件数');
    lib[k][t].forEach(sc => {
      eq(sc[2].length, 4, k + '/' + t + ' 四选项 ' + sc[0]);
      ok(sc[3] && sc[4], '条件效应齐 ' + sc[0]);
    });
  }));

function mkState(profileInput, post, month) {
  const core = MC.init({});
  core.seed = 42; core.playerName = '测试玩家'; core.month = month || 6;
  const profile = MC.seatProfileFor(profileInput);
  core.seatProfile = profile; core.seatProfileId = profile.id;
  const s = { seed: 42, name: '测试玩家', date: { y: 2, m: 6 }, lv: 6,
    post, core2: core,
    panels: { gdp: 200, budget: 24, pop: 50, env: 60, debt: 30,
      land: 20000, income: 3, landPrice: 18, finCost: 4.5 }, attrs: {} };
  return { s, core, profile };
}
const county = { band: 'county', place: '青山县' };
function run(ctx) {
  const agenda = MC.buildAgenda(ctx.core, ctx.s);
  return {
    agenda,
    meetings: agenda.filter(m => MC.isMeetingMatter(m)),
    matters: agenda.filter(m => !MC.isMeetingMatter(m) && !m.required),
    state: agenda.filter(m => m.channel === 'state-slot')
  };
}
function noSlots(matters, label) {
  matters.forEach(m => {
    ok(!/\{[^}]+\}/.test(m.title + m.body), label + ' 无残留槽位 ' + m.title);
    (MC.optionsForMatter(m) || []).forEach(o =>
      ok(!/\{[^}]+\}/.test(o.label), label + ' 选项无槽位 ' + o.label));
  });
}

/* 审计局长（负责人）：6件中状态件占2，1会议，项目真数上屏 */
{
  const ctx = mkState(
    { line: 'audit', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县审计局' },
    Object.assign({}, county, { deptName: '青山县审计局', title: '局长', kind: 'chief' }));
  const r = run(ctx);
  eq(r.meetings.length, 1, '负责人1会议');
  ok(r.matters.length <= 6, '负责人事项≤6 实得' + r.matters.length);
  ok(r.state.length >= 1, '状态件进箱 实得' + r.state.length);
  ok(r.state.length <= 2, '状态件不超占槽2 实得' + r.state.length);
  noSlots(r.state, '审计局长');
  const proj = r.state.filter(m => m.stateSlot.kind === 'project')[0];
  if (proj) {
    const p = ctx.core.projects.filter(x => x.id === proj.projectId)[0];
    ok(p && (proj.title + proj.body).includes(p.name), '项目件填真项目名');
    ok(proj.options.some(o => o.effects && o.effects.project &&
      o.effects.project.id === p.id), '项目件选项写回项目账');
  }
}
/* 财政科员：4件中状态件占1，0会议 */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'staff', scope: 'staff',
      sys: 'gov', title: '科员', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '科员', kind: 'staff' }));
  const r = run(ctx);
  eq(r.meetings.length, 0, '科员0会议');
  ok(r.matters.length <= 4, '科员事项≤4 实得' + r.matters.length);
  ok(r.state.length <= 1, '科员状态件≤1 实得' + r.state.length);
  noSlots(r.state, '财政科员');
}
/* 县委书记（班子）：6件中状态件占3（2026-12-29分层：县以上
 * 班子状态多占，乡镇街道维持2），2会议 */
{
  const ctx = mkState('county-party-secretary',
    Object.assign({}, county, { deptName: '青山县委', title: '县委书记', kind: 'chief' }));
  if (MC.ensureTeam) { try { MC.ensureTeam(ctx.core, ctx.profile); } catch (e) {} }
  const r = run(ctx);
  eq(r.meetings.length, 2, '班子2会议');
  ok(r.matters.length <= 6, '班子事项≤6 实得' + r.matters.length);
  ok(r.state.length >= 1 && r.state.length <= 3,
    '班子状态件占槽≤3 实得' + r.state.length);
  noSlots(r.state, '县委书记');
}
/* 多月轮转：三类都出现过，同件不连月复演 */
{
  const ctx = mkState(
    { line: 'audit', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县审计局' },
    Object.assign({}, county, { deptName: '青山县审计局', title: '局长', kind: 'chief' }), 1);
  const kinds = new Set(); let prevSeeds = new Set(); let consecutive = 0;
  for (let m = 1; m <= 12; m++) {
    ctx.core.month = m;
    ctx.s.date = { y: 1 + Math.floor((m - 1) / 12), m: ((m - 1) % 12) + 1 };
    ctx.core.supplyKey = null;
    const agenda = MC.buildAgenda(ctx.core, ctx.s);
    const st = agenda.filter(x => x.channel === 'state-slot' &&
      x.createdMonth === m);
    st.forEach(x => {
      kinds.add(x.stateSlot.kind);
      if (prevSeeds.has(x.seedId)) consecutive++;
    });
    prevSeeds = new Set(st.map(x => x.seedId));
    agenda.forEach(x => {
      if (x.channel === 'state-slot' || x.channel === 'scene-lib')
        x.choice = { label: (MC.optionsForMatter(x)[0] || {}).label || '办结',
          month: m };
      x.status = 'closed';
    });
  }
  ok(kinds.has('project'), '12月内项目状态件出现');
  ok(kinds.size >= 2, '12月内状态件至少两类 实得' + [...kinds].join(','));
  eq(consecutive, 0, '状态件同件不连月复演');
}
console.log('state-slot-test PASS ' + checks + ' 项断言');
