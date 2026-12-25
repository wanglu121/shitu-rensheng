'use strict';
/* 一方名册与主动组织（2026-12-25 wang 定稿）回归：
 * 按座位展示口径、副职配比、三指标、候选人池只五人小组、
 * 三按钮权限矩阵、月一次、会议表决写回。真实落岗 profile 构造。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore, OR = ST.svc.orgRoster;
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) throw new Error('FAIL: ' + msg); }
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

function mkSeat(profileInput, post, seed) {
  const core = MC.init({});
  core.seed = seed || 42; core.playerName = '测试玩家'; core.month = 3;
  const profile = MC.seatProfileFor(profileInput);
  core.seatProfile = profile; core.seatProfileId = profile.id;
  if (MC.ensureTeam) MC.ensureTeam(core, profile);
  const s = { seed: seed || 42, name: '测试玩家', date: { y: 2, m: 6 }, lv: 6,
    post: post, core2: core,
    panels: { gdp: 100, budget: 20, pop: 50, debt: 30 }, attrs: {} };
  return { s: s, v: OR.build(s) };
}
const county = { band: 'county', county: '青山县', place: '青山县' };
function countyPost(deptName, title, kind, extra) {
  return Object.assign({}, county, { deptName: deptName, title: title,
    kind: kind }, extra || {});
}
function finUnit(v) {
  return v.systems.filter(x => x.key === 'gov')[0].units
    .filter(u => u.lineId === 'fin')[0];
}
function resolveMeeting(s, meeting, strategy) {
  const opt = meeting.options.filter(o => o.strategy === strategy)[0] ||
    meeting.options[0];
  return MC.resolveMatter(s.core2, meeting, opt);
}
function teamPerson(v, role) {
  return v.systems[0].team.filter(p => p.id === 'team:' + role)[0];
}

/* 五人小组：全地区名册+候选人池+地方盘子；系统班子置顶数据齐 */
{
  const { v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  ok(v.player.five, '县委书记属五人小组');
  ok(v.player.showPlace, '县委书记看地方盘子');
  eq(v.systems.length, 6, '六系统齐');
  ok(v.systems.every(sys => sys.team.length >= 1), '每系统有班子');
  eq(v.systems[0].team.length, 9, '常委会班子 9 人');
  eq(v.systems[1].team.length, 7, '政府班子 7 人');
  ok(v.candidates.length >= 8, '候选人池有本地+外地');
  ok(v.candidates.some(c => c.pool === 'local') &&
     v.candidates.some(c => c.pool === 'external'), '候选人分本地外地');
  ok(v.vacancyCount >= 3, '初始有空缺可调换提拔');
  /* 三指标人人有 */
  const fin = finUnit(v);
  eq(fin.quota, 4, '县部门科级单独一正四副');
  ok(fin.deputies.every(p => p.ability > 0 && p.favor > 0 &&
    ['本土派', '改革派'].indexOf(p.faction) >= 0), '副职三指标齐');
  ok(v.systems[0].team.every(p => p.isPlayer ||
    (p.ability > 0 && p.favor > 0 && p.faction)), '班子三指标齐');
}
/* 权限矩阵：书记调常委；普通常委只有调换；县长/专职副书记无按钮 */
{
  const { v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  eq(JSON.stringify(OR.actionsFor(v, teamPerson(v, 'prop'))),
    '["transfer"]', '普通常委只有调换');
  eq(OR.actionsFor(v, teamPerson(v, 'head')).length, 0, '县长无按钮');
  eq(OR.actionsFor(v, teamPerson(v, 'deputySec')).length, 0,
    '专职副书记无按钮');
  eq(OR.actionsFor(v, finUnit(v).deputies[0]).length, 3,
    '部门副职三按钮');
  eq(OR.actionsFor(v, v.candidates[0]).length, 3, '候选人三按钮');
}
{
  const { v } = mkSeat(
    { line: 'org', band: 'county', kind: 'chief', scope: 'department',
      sys: 'party', title: '组织部部长', standing: true },
    countyPost('青山县委组织部', '部长', 'chief', { standing: true }));
  ok(v.player.five, '组织部长属五人小组');
  eq(OR.actionsFor(v, teamPerson(v, 'prop')).length, 0,
    '组织部长不能调常委');
  eq(OR.actionsFor(v, finUnit(v).deputies[0]).length, 3,
    '组织部长调非常委');
}
/* 非五人：副县长看地方盘子+分管 3 部门，无候选人权限 */
{
  const { v } = mkSeat(
    { line: 'gov', band: 'county', kind: 'deputy', scope: 'government',
      sys: 'gov', title: '副县长' },
    countyPost('青山县人民政府', '副县长', 'deputy'));
  ok(!v.player.five, '副县长非五人小组');
  ok(v.player.showPlace, '政府副职看地方盘子');
  eq(v.managedUnits.length, 3, '副县长分管展示 3 个具名部门');
  eq(OR.actionsFor(v, finUnit(v).deputies[0]).length, 0,
    '副县长无主动人事按钮');
}
/* 部门主官：无地方盘子；对本单位内设三按钮；科室具名挑 3 */
{
  const { v } = mkSeat(
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长' },
    countyPost('青山县财政局', '局长', 'chief'));
  ok(!v.player.showPlace, '部门主官不看地方盘子');
  eq(v.innerUnits.length, 3, '分管/内设具名挑 3');
  eq(v.innerUnits[0].quota, 1, '县内设股级一正一副');
  eq(OR.actionsFor(v, v.innerUnits[1].deputies[0]).length, 3,
    '局长对内设副职三按钮');
  eq(OR.actionsFor(v, finUnit(v).deputies[0]).length, 0,
    '局长不对同级副局长发起（上级权限）');
}
/* 部门副职：分管科室 3；科员同事含自己 4（县）/6（省）；内设副手 */
{
  const dep = mkSeat(
    { line: 'fin', band: 'county', kind: 'deputy', scope: 'department',
      sys: 'gov', title: '副局长' },
    countyPost('青山县财政局', '副局长', 'deputy')).v;
  eq(dep.managedUnits.length, 3, '副局长分管科室展示 3');
  ok(!dep.player.showPlace, '部门副职不看地方盘子');
  const staff = mkSeat(
    { line: 'fin', band: 'county', kind: 'staff', scope: 'department',
      sys: 'gov', title: '科员' },
    countyPost('青山县财政局', '科员', 'staff')).v;
  eq(staff.colleagues.length + 1, 4, '县科员同事含自己 4 人');
  ok(!staff.player.showPlace && !staff.player.five, '科员只看所在股');
  const staffProv = mkSeat(
    { line: 'fin', band: 'province', kind: 'staff', scope: 'department',
      sys: 'gov', title: '科员' },
    { band: 'province', prov: '岳湾省', place: '岳湾省',
      deptName: '岳湾省财政厅', title: '科员', kind: 'staff' }).v;
  eq(staffProv.colleagues.length + 1, 6, '厅级科员同事含自己 6 人');
}
/* 配比：市部门一正四副/内设一正三副；省厅一正六副/内设一正三副；
 * 中央部一正六副/司一正四副 */
{
  const city = mkSeat(
    { line: 'fin', band: 'city', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长' },
    { band: 'city', city: '岳湾市', place: '岳湾市',
      deptName: '岳湾市财政局', title: '局长', kind: 'chief' }).v;
  eq(finUnit(city).quota, 4, '市部门处级单独一正四副');
  eq(city.innerUnits[0].quota, 3, '市内设科级一正三副');
  const prov = mkSeat(
    { line: 'fin', band: 'province', kind: 'chief', scope: 'department',
      sys: 'gov', title: '厅长' },
    { band: 'province', prov: '岳湾省', place: '岳湾省',
      deptName: '岳湾省财政厅', title: '厅长', kind: 'chief' }).v;
  eq(finUnit(prov).quota, 6, '省厅一正六副');
  eq(prov.innerUnits[0].quota, 3, '省内设处级一正三副');
  const central = mkSeat(
    { line: 'fin', band: 'central', kind: 'chief', scope: 'department',
      sys: 'gov', title: '部长' },
    { band: 'central', place: '中央', deptName: '财政部',
      title: '部长', kind: 'chief' }).v;
  eq(finUnit(central).quota, 6, '中央部一正六副');
  eq(central.innerUnits[0].quota, 4, '中央司一正四副');
}
/* 主动发起：会议多事项、月一次、表决通过写回、失败不换人 */
{
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  const fin = finUnit(v);
  const dep = fin.deputies[0];
  const targets = OR.targetsFor(v, dep, 'promote');
  ok(targets.length >= 1, '副职提拔有高一级空缺目标');
  ok(targets.every(t => t.tier > dep.tier), '提拔目标层级更高');
  const r = OR.initiate(s, dep.id, 'promote', targets[0].id);
  ok(r.ok, '发起提拔成功：' + r.msg);
  const meeting = (s.core2.matters || []).filter(m => m.org && m.org.action)[0];
  ok(meeting, '会议多一个事项');
  ok(/县委常委会会议/.test(meeting.title), '事项挂常委会');
  const again = OR.initiate(s, fin.deputies[1].id, 'dismiss', null);
  ok(!again.ok && /一个月只能一次/.test(again.msg), '月一次限制');
  const res = resolveMeeting(s, meeting, 'robust');
  ok(res.ok && meeting.org.appointedName === dep.name, '表决通过任命落账');
  const v2 = OR.build(s);
  const moved = v2.systems.some(sys => sys.units.some(u =>
    u.chief && u.chief.name === dep.name));
  ok(moved, '提拔写回名册（新任正职）');
  ok(finUnit(v2).deputies.some(p => p.vacant), '原副职岗成空缺');
}
{
  /* 免职：表决通过成空缺，人进本地候选池待安排 */
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }), 7);
  const dep = finUnit(v).deputies[0];
  const r = OR.initiate(s, dep.id, 'dismiss', null);
  ok(r.ok, '发起免职：' + r.msg);
  const meeting = (s.core2.matters || []).filter(m => m.org && m.org.action)[0];
  resolveMeeting(s, meeting, 'robust');
  const v2 = OR.build(s);
  ok(finUnit(v2).deputies.some(p => p.vacant &&
    p.id === dep.id), '免职后岗位空缺');
  ok(v2.candidates.some(c => c.name === dep.name &&
    c.pool === 'local'), '免职人进本地候选池');
}
{
  /* 表决不通过：人留原岗 */
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }), 11);
  const dep = finUnit(v).deputies[0];
  const targets = OR.targetsFor(v, dep, 'transfer');
  ok(targets.length >= 1, '调换有同级空缺目标');
  ok(targets.every(t => t.tier === dep.tier), '调换目标同级');
  const r = OR.initiate(s, dep.id, 'transfer', targets[0].id);
  ok(r.ok, '发起调换：' + r.msg);
  const meeting = (s.core2.matters || []).filter(m => m.org && m.org.action)[0];
  const res = resolveMeeting(s, meeting, 'delay');
  ok(res.ok && !meeting.org.appointedName, '暂缓选项不产生任命');
  const v2 = OR.build(s);
  ok(finUnit(v2).deputies.some(p => p.name === dep.name),
    '不通过人留原岗');
}
/* 派系：首任地方本土派；已有他地名册再到新地方改革派 */
{
  const a = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  eq(a.v.player.faction, '本土派', '首任地方玩家本土派');
  const s = a.s;
  s.post = countyPost('江口县委', '县委书记', 'chief', { standing: true });
  s.post.county = '江口县'; s.post.place = '江口县';
  const v2 = OR.build(s);
  eq(v2.player.faction, '改革派', '外地调入任职玩家改革派');
}
console.log(checks + '/' + checks +
  ' PASS：一方名册与主动组织（座位口径/配比/三指标/权限/月一次/表决写回）');
