'use strict';
/* 一方名册与主动组织（2026-12-25 wang 定稿）回归：
 * 按座位展示口径、副职配比、三指标、候选人池只五人小组、
 * 三按钮权限矩阵、分级月发起上限、会议表决写回。真实落岗 profile 构造。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore, OR = ST.svc.orgRoster;
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) throw new Error('FAIL: ' + msg); }
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

function mkSeat(profileInput, post, seed, panels) {
  const core = MC.init({});
  core.seed = seed || 42; core.playerName = '测试玩家'; core.month = 3;
  const profile = MC.seatProfileFor(profileInput);
  core.seatProfile = profile; core.seatProfileId = profile.id;
  if (MC.ensureTeam) MC.ensureTeam(core, profile);
  const s = { seed: seed || 42, name: '测试玩家', date: { y: 2, m: 6 }, lv: 6,
    post: post, core2: core,
    panels: panels || { gdp: 100, budget: 20, pop: 50, income: 3.6,
      debt: 30 }, attrs: {} };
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
  ok(!again.ok && /每月1次/.test(again.msg), '县级月一次限制');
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
/* ---- 辖区班子（2026-12-25 wang 批准，样本包第 17 件） ---- */
function jurAllPeople(j) {
  const out = [];
  j.systems.forEach(sys => sys.team.forEach(p => out.push(p)));
  return out;
}
/* 县委书记看 5 乡镇街道：六系统班子、三指标、空缺/任满、财政联动 */
{
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  eq(v.jurisdictions.length, 5, '县管 5 个辖区');
  ok(v.jurisdictions.every(j => ['town', 'street'].indexOf(j.type) >= 0),
    '县辖区为乡镇街道');
  eq(new Set(v.jurisdictions.map(j => j.name)).size, 5, '辖区名互不重名');
  ok(v.jurisdictions.every(j => j.systems.length === 6 &&
    j.systems.map(x => x.key).join() ===
      'committee,gov,npc,court,proc,superv'), '每辖区六系统齐');
  ok(v.jurisdictions.every(j => j.systems[0].team.length === 9 &&
    j.systems[1].team.length === 3), '乡镇街道班子 9 人、政府 3 人');
  ok(v.jurisdictions.every(j => jurAllPeople(j).every(p =>
    p.ability > 0 && p.favor > 0 &&
    ['本土派', '改革派'].indexOf(p.faction) >= 0)), '辖区人物三指标齐');
  ok(v.jurisdictions.every(j =>
    j.systems[2].team[0].name === j.secretary.name &&
    j.systems[5].team[0].name ===
      j.systems[0].team.filter(p => p.role === 'superv')[0].name),
    '书记兼民大主任、纪委书记兼监察委员会主任同名');
  eq(v.jurisdictions.filter(j => j.head.vacant).length, 1,
    '一辖区政府正职空缺');
  eq(v.jurisdictions.filter(j => j.secretary.termFull).length, 1,
    '一辖区书记任满');
  eq(v.jurisdictions.filter(j => j.head.termFull).length, 1,
    '一辖区政府正职任满');
  const popSum = v.jurisdictions.reduce((a, j) => a + j.pop, 0);
  const budgetSum = v.jurisdictions.reduce((a, j) => a + j.budget, 0);
  const shareSum = v.jurisdictions.reduce((a, j) => a + j.budgetShare, 0);
  ok(Math.abs(popSum - 50) <= 0.6, '辖区人口合计即全县人口：' + popSum);
  ok(Math.abs(budgetSum - 20) <= 0.6, '辖区财政合计即全县财政：' + budgetSum);
  ok(Math.abs(shareSum - 100) <= 0.6, '财政占比合计 100%：' + shareSum);
  ok(v.jurisdictions.every(j => typeof j.incomeGrowth === 'number' &&
    j.income > 0 && j.pop > 0), '辖区人口/收入/增速有数');
  /* 确定性 + 持久化：重建与 JSON 往返后名册/空缺/任满不变 */
  const names1 = v.jurisdictions.map(j => j.name + j.secretary.name).join();
  eq(OR.build(s).jurisdictions.map(j => j.name + j.secretary.name).join(),
    names1, '辖区确定性生成');
  const s2 = JSON.parse(JSON.stringify(s));
  const v2 = OR.build(s2);
  eq(v2.jurisdictions.map(j => j.name + j.secretary.name).join(), names1,
    '存档往返辖区不变');
  eq(v2.jurisdictions.filter(j => j.head.vacant).length, 1,
    '存档往返空缺保留');
  eq(v2.jurisdictions.filter(j => j.secretary.termFull).length, 1,
    '存档往返任满保留');
}
/* 权限：五人小组调书记/政府正职三按钮；上级系统与班子其余人只看 */
{
  const { v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  const j0 = v.jurisdictions.filter(j => !j.secretary.vacant &&
    !j.head.vacant)[0];
  eq(JSON.stringify(OR.actionsFor(v, j0.secretary)),
    '["transfer","dismiss","promote"]', '五人小组调辖区书记三按钮');
  eq(OR.actionsFor(v, j0.head).length, 3, '五人小组调辖区政府正职三按钮');
  j0.systems.slice(2).forEach(sys => {
    eq(OR.actionsFor(v, sys.team[0]).length, 0,
      sys.label + '正职上级任命只看不调');
  });
  const deputySec = j0.systems[0].team.filter(p => p.role === 'deputySec')[0];
  eq(OR.actionsFor(v, deputySec).length, 0, '辖区副书记只看不调');
  ok(OR.targetsFor(v, j0.head, 'promote').some(t => t.termFull &&
    /书记（任满待调整）$/.test(t.label)), '政府正职提拔有书记任满岗');
  ok(OR.targetsFor(v, j0.secretary, 'promote').some(t =>
    /副县长（任满待调整）$/.test(t.label)), '书记提拔有本级副县长任满岗');
  ok(OR.targetsFor(v, j0.head, 'transfer').some(t =>
    /（正职空缺）$/.test(t.label)), '政府正职调换有同级空缺');
}
/* 五人小组外只看不调：副县长看得见 5 辖区，无按钮；组织部长可调 */
{
  const vice = mkSeat(
    { line: 'gov', band: 'county', kind: 'deputy', scope: 'government',
      sys: 'gov', title: '副县长' },
    countyPost('青山县人民政府', '副县长', 'deputy')).v;
  eq(vice.jurisdictions.length, 5, '副县长看 5 辖区');
  ok(vice.jurisdictions.every(j =>
    OR.actionsFor(vice, j.secretary).length === 0 &&
    OR.actionsFor(vice, j.head).length === 0), '五人小组外只看不调');
  const org = mkSeat(
    { line: 'org', band: 'county', kind: 'chief', scope: 'department',
      sys: 'party', title: '组织部部长', standing: true },
    countyPost('青山县委组织部', '部长', 'chief', { standing: true })).v;
  const oj = org.jurisdictions.filter(j => !j.head.vacant)[0];
  eq(OR.actionsFor(org, oj.head).length, 3, '组织部长属五人小组可调辖区正职');
}
/* 市管 5 县区、省管 5 地市；乡镇与中央无下级辖区 */
{
  const city = mkSeat(
    { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee',
      sys: 'party', title: '市委书记' },
    { band: 'city', city: '岳湾市', place: '岳湾市',
      deptName: '岳湾市委', title: '市委书记', kind: 'chief',
      standing: true }, 42,
    { gdp: 2000, budget: 180, pop: 320, income: 4.8, debt: 300 }).v;
  ok(city.player.five, '市委书记属五人小组');
  eq(city.jurisdictions.length, 5, '市管 5 个辖区');
  ok(city.jurisdictions.every(j =>
    ['county', 'district'].indexOf(j.type) >= 0), '市辖区为县区');
  ok(city.jurisdictions.every(j => j.systems.length === 6 &&
    j.systems[1].team.length === 7), '县区六系统、政府班子 7 人');
  ok(city.jurisdictions.some(j => j.type === 'district' &&
    j.secretary.title === '区委书记' && j.head.title === '区长'),
    '区书记区长称谓');
  const prov = mkSeat(
    { line: 'party-lead', band: 'province', kind: 'chief',
      scope: 'committee', sys: 'party', title: '省委书记' },
    { band: 'province', prov: '岳湾省', place: '岳湾省',
      deptName: '岳湾省委', title: '省委书记', kind: 'chief',
      standing: true }, 42,
    { gdp: 30000, budget: 2600, pop: 4200, income: 4.4, debt: 3000 }).v;
  ok(prov.player.five, '省委书记属五人小组');
  eq(prov.jurisdictions.length, 5, '省管 5 个辖区');
  ok(prov.jurisdictions.every(j => j.type === 'city' &&
    j.secretary.title === '市委书记' && j.head.title === '市长'),
    '省辖地市书记市长称谓');
  const town = mkSeat(
    { line: 'party-lead', band: 'town', kind: 'chief', scope: 'committee',
      sys: 'party', title: '镇委书记' },
    { band: 'town', town: '铁口镇', place: '铁口镇',
      deptName: '铁口镇委员会', title: '镇委书记', kind: 'chief',
      standing: true }).v;
  eq(town.jurisdictions.length, 0, '乡镇无下级辖区');
}
/* 主动人事走既有表决通道：提拔镇长任书记（任满岗），月一次，写回 */
{
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }), 23);
  const termJur = v.jurisdictions.filter(j => j.secretary.termFull)[0];
  const incumbent = termJur.secretary.name;
  const fromJur = v.jurisdictions.filter(j => !j.head.vacant &&
    !j.head.termFull && j.id !== termJur.id)[0];
  const head = fromJur.head;
  const target = OR.targetsFor(v, head, 'promote')
    .filter(t => t.id === termJur.secretary.id)[0];
  ok(target, '镇长提拔目标含任满书记岗');
  const r = OR.initiate(s, head.id, 'promote', target.id);
  ok(r.ok, '发起提拔辖区正职：' + r.msg);
  const meeting = (s.core2.matters || []).filter(m => m.org && m.org.action)[0];
  ok(meeting && /县委常委会会议/.test(meeting.title),
    '辖区人事挂常委会表决');
  const again = OR.initiate(s, termJur.head.id, 'dismiss', null);
  ok(!again.ok && /每月1次/.test(again.msg), '辖区人事县级月一次');
  const res = resolveMeeting(s, meeting, 'robust');
  ok(res.ok && meeting.org.appointedName === head.name, '表决通过任命落账');
  const v2 = OR.build(s);
  const moved = v2.jurisdictions.filter(j => j.id === termJur.id)[0];
  eq(moved.secretary.name, head.name, '提拔写回辖区书记');
  ok(!moved.secretary.termFull, '任满标记随交接清除');
  ok(v2.jurisdictions.filter(j => j.id === fromJur.id)[0].head.vacant,
    '原政府正职岗成空缺');
  ok(v2.candidates.some(c => c.name === incumbent &&
    c.current === '任满交接待安排'), '任满现任进候选池待安排');
  ok(typeof moved.incomeGrowth === 'number', '任命后增速重算有数');
}
/* 免职辖区书记：表决通过成空缺，人进候选池，增速受空缺拖累 */
{
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }), 31);
  const j0 = v.jurisdictions.filter(j => !j.secretary.vacant &&
    !j.secretary.termFull && !j.head.vacant)[0];
  const growthBefore = j0.incomeGrowth;
  const r = OR.initiate(s, j0.secretary.id, 'dismiss', null);
  ok(r.ok, '发起免职辖区书记：' + r.msg);
  const meeting = (s.core2.matters || []).filter(m => m.org && m.org.action)[0];
  resolveMeeting(s, meeting, 'robust');
  const v2 = OR.build(s);
  const after = v2.jurisdictions.filter(j => j.id === j0.id)[0];
  ok(after.secretary.vacant, '免职后书记岗空缺');
  ok(v2.candidates.some(c => c.name === j0.secretary.name),
    '免职书记进候选池');
  ok(after.incomeGrowth < growthBefore,
    '书记空缺拖累收入增速（' + growthBefore + '→' + after.incomeGrowth + '）');
}

/* UI 结构（DOM 桩抽真实函数）：辖区列表 5 行点入详情六 tab、
 * 空缺行、人物行任满标；CSS 无固定宽溢出（360/400dp）。 */
{
  const fs = require('fs');
  const appSrc = fs.readFileSync(__dirname + '/../L4-view/app.js', 'utf8');
  const cssSrc = fs.readFileSync(__dirname + '/../app.css', 'utf8');
  function extract(name) {
    const i = appSrc.indexOf('function ' + name + '(');
    ok(i >= 0, 'app.js 有 ' + name);
    let depth = 0;
    const j = appSrc.indexOf('{', i);
    for (let k = j; k < appSrc.length; k++) {
      if (appSrc[k] === '{') depth++;
      else if (appSrc[k] === '}' && --depth === 0)
        return appSrc.slice(i, k + 1);
    }
    throw new Error('unbalanced ' + name);
  }
  function El(tag) {
    this.tagName = tag; this.children = []; this.className = '';
    this.textContent = ''; this.style = {}; this.attrs = {};
    this.listeners = {};
    const self = this;
    this.classList = {
      add: c => { self.className += ' ' + c; },
      toggle: (c, on) => {
        self.className = self.className.split(' ')
          .filter(x => x && x !== c).join(' ') + (on ? ' ' + c : '');
      }
    };
  }
  El.prototype.appendChild = function (c) { this.children.push(c); return c; };
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = v; };
  El.prototype.addEventListener = function (k, fn) { this.listeners[k] = fn; };
  Object.defineProperty(El.prototype, 'innerHTML', {
    set: function () { this.children = []; }, get: function () { return ''; }
  });
  function h(tag, cls, text) {
    const e = new El(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function textOf(e) {
    return (e.textContent || '') + ' ' + e.children.map(textOf).join(' ');
  }
  function findAll(e, cls, out) {
    out = out || [];
    if ((e.className || '').split(' ').indexOf(cls) >= 0) out.push(e);
    e.children.forEach(c => findAll(c, cls, out));
    return out;
  }
  let sheetTitle = null, sheetBody = null, openedPerson = null;
  const sandbox = {
    h: h,
    cleanVisible: x => String(x == null ? '' : x),
    document: { createTextNode: t => { const e = new El('#text');
      e.textContent = t; return e; } },
    orgMeter: (label, val) => h('span', 'org-meter', label + val),
    openOrgPerson: (view, p) => { openedPerson = p; },
    sheet: (title) => { sheetTitle = title; sheetBody = new El('div');
      return { body: sheetBody, close: () => {} }; }
  };
  const names = ['isNum', 'fmtYi', 'orgPersonRow', 'jurChiefText',
    'jurisdictionSection', 'jurPersonList', 'openJurisdiction'];
  const factory = new Function('sandbox',
    'with (sandbox) { ' + names.map(extract).join('\n') +
    '\nreturn { jurisdictionSection: jurisdictionSection }; }');
  const ui = factory(sandbox);
  const { v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  const sec = ui.jurisdictionSection(v);
  const rows = findAll(sec, 'jur-row');
  eq(rows.length, 5, '地方页辖区列表 5 行');
  ok(/辖区 · 5 个/.test(textOf(sec)), '辖区段标题');
  ok(findAll(sec, 'jur-vac-chip').length >= 1, '列表空缺标');
  ok(findAll(sec, 'jur-term-chip').length >= 1, '列表任满标');
  ok(!/上级任命|只看不调|五人小组可/.test(textOf(sec)),
    '屏内无设定说明');
  rows[0].listeners.click();
  eq(sheetTitle, v.jurisdictions[0].name, '点入辖区详情');
  const tabs = findAll(sheetBody, 'org-sys-tab');
  eq(tabs.length, 6, '详情六系统 tab');
  ok(/委员会.*政府.*民大.*法院.*检察院.*监委/s.test(textOf(sheetBody)),
    '六系统 tab 齐');
  ok(/常住人口/.test(textOf(sheetBody)) &&
    /居民收入增速/.test(textOf(sheetBody)) &&
    /财政收入/.test(textOf(sheetBody)), '详情人口收入财政');
  /* 切到法院 tab，人物行可点开半屏入口 */
  tabs[3].listeners.click();
  const courtRows = findAll(sheetBody, 'org-person');
  ok(courtRows.length >= 2, '法院班子人物行');
  courtRows[0].listeners.click();
  ok(openedPerson && openedPerson.system === 'court',
    '点人物进半屏（openOrgPerson）');
  /* 空缺辖区详情显空缺行 */
  const vacIdx = v.jurisdictions.findIndex(j => j.head.vacant);
  rows[vacIdx].listeners.click();
  const govTab = findAll(sheetBody, 'org-sys-tab')[1];
  govTab.listeners.click();
  ok(findAll(sheetBody, 'is-vacant').length === 1, '详情政府正职空缺行');
  /* CSS：辖区样式无超 360 的固定宽，网格 minmax(0,1fr) */
  const jurCss = cssSrc.slice(cssSrc.indexOf('.jur-section'));
  ok(!/(^|[^-])width:\s*([4-9]\d\d|\d{4,})px/.test(jurCss),
    '辖区 CSS 无固定宽溢出');
  ok(/\.jur-meta \{[^}]*minmax\(0, 1fr\)/.test(jurCss),
    '详情指标网格 minmax(0,1fr)');
  ok(/\.jur-row-main \{[^}]*min-width: 0/.test(jurCss),
    '辖区行主列 min-width:0 可收缩');
}

/* 中央人事分层（2026-12-29 wang 修正）：常委可发起调动所有人；
 * 委员可发起调动中央和地方副部级干部；都只发起，成败看
 * 政议局常委会表决。列席按本系统、正部本单位、副部级分管内设。 */
{
  const defs = MC.teamRoleDefs('central');
  eq(defs.length, 23, '中央23席');
  const standingRoles = ['chairman','premier','npcChair','superv','office'];
  defs.forEach(d => {
    const band = d.role === 'linjiang' ? 'province' : 'central';
    const { v } = mkSeat({ line: (d.lines && d.lines[0]) || 'gov', band: band,
      kind: 'chief', scope: 'committee', sys: 'party', title: d.title,
      teamRole: d.role, standing: !!d.standing,
      place: d.role === 'linjiang' ? '临江省' : undefined,
      prov: d.role === 'linjiang' ? '临江省' : undefined },
      { band: band, place: d.role === 'linjiang' ? '临江省' : '',
        deptName: d.title, title: d.title, kind: 'chief',
        standing: !!d.standing });
    const can = standingRoles.indexOf(d.role) >= 0;
    eq(v.player.role, d.role, '中央席角色识别 ' + d.role);
    eq(v.player.five, can, '中央五常委口径 ' + d.role);
    eq(v.player.centralInitiator, !can, '中央非五常委可发起 ' + d.role);
    const acts = Object.values(v.peopleById)
      .reduce((n, p) => n + OR.actionsFor(v, p).length, 0);
    ok(acts > 0, '中央调动发起权限 ' + d.role + ' actions=' + acts);
    /* 临江例外：band=province，看到的是省候选池（省委书记本职），
     * 不是中央候选池；中央候选池仍只5常委。 */
    eq(v.candidates.length > 0, can || d.role === 'linjiang',
      '中央候选人池只5常委（临江见省池） ' + d.role);
    if (can) {
      /* 常委所有人：班子/部门正副职/候选人/地方副部均三按钮 */
      const all = Object.values(v.peopleById)
        .filter(p => !p.isPlayer && !p.vacant &&
          ['team','chief','deputy','candidate'].indexOf(p.slot) >= 0);
      ok(all.length > 0 && all.every(p =>
        OR.actionsFor(v, p).length === 3),
        '常委可发起调动所有人 ' + d.role);
      ok(v.localViceMinisters.length === 16,
        '常委名册含地方副部级 ' + d.role);
    } else if (v.player.centralBureau) {
      /* 委员只动副部级：有按钮者必 rankLevel 副部，含地方副部 */
      const movable = Object.values(v.peopleById)
        .filter(p => OR.actionsFor(v, p).length > 0);
      ok(movable.length > 0 && movable.every(p =>
        p.rankLevel === '副部'), '委员只动副部级干部 ' + d.role);
      ok(movable.some(p => p.localViceMinister),
        '委员可动地方副部级 ' + d.role);
      ok(movable.some(p => !p.localViceMinister),
        '委员可动中央副部级 ' + d.role);
      eq(v.player.initiatorScope, 'vice-minister',
        '委员发起范围副部级 ' + d.role);
    } else {
      const teamActs = Object.values(v.peopleById)
        .filter(p => p.slot === 'candidate')
        .reduce((n, p) => n + OR.actionsFor(v, p).length, 0);
      eq(teamActs, 0, '中央列席不动候选人 ' + d.role);
    }
  });
  /* 委员发起统一挂政议局常委会 */
  const vp = mkSeat({ line: 'dev', band: 'central', kind: 'chief',
      scope: 'committee', sys: 'party', title: '政议局委员兼副总理',
      teamRole: 'vp1' },
    { band: 'central', place: '', deptName: '政议局委员兼副总理',
      title: '政议局委员兼副总理', kind: 'chief' });
  const target = Object.values(vp.v.peopleById)
    .filter(p => OR.actionsFor(vp.v, p).length === 3)[0];
  ok(target && target.rankLevel === '副部', '副总理副部级可发起对象');
  const r = OR.initiate(vp.s, target.id, 'dismiss', null);
  ok(r.ok && /政议局常委会会议/.test(r.matter.title),
    '委员发起挂政议局常委会：' + (r.matter && r.matter.title));
  /* 正部级本单位、副部级分管内设可发起；司长/科员不可 */
  const minister = mkSeat({ line: 'fin', band: 'central', kind: 'chief',
      scope: 'department', sys: 'gov', title: '部长' },
    { band: 'central', place: '中央', deptName: '财政部',
      title: '部长', kind: 'chief' });
  ok(minister.v.player.centralInitiator &&
     minister.v.player.initiatorScope === 'unit', '部长本单位发起');
  ok(OR.actionsFor(minister.v, minister.v.innerUnits[0].chief).length === 3,
    '部长对内设司长三按钮');
  eq(OR.actionsFor(minister.v, finUnit(minister.v).chief).length, 0,
    '部长不动同级正职');
  const vice = mkSeat({ line: 'fin', band: 'central', kind: 'deputy',
      scope: 'department', sys: 'gov', title: '副部长' },
    { band: 'central', place: '中央', deptName: '财政部',
      title: '副部长', kind: 'deputy' });
  ok(vice.v.player.centralInitiator &&
     vice.v.player.initiatorScope === 'inner', '副部长分管内设发起');
  ok(OR.actionsFor(vice.v, vice.v.innerUnits[0].chief).length === 3,
    '副部长对分管司长三按钮');
  eq(OR.actionsFor(vice.v, finUnit(vice.v).deputies[0]).length, 0,
    '副部长不动同级副职');
  const rv = OR.initiate(vice.s, vice.v.innerUnits[0].chief.id,
    'dismiss', null);
  ok(rv.ok && /政议局常委会会议/.test(rv.matter.title),
    '副部级发起挂政议局常委会：' + (rv.matter && rv.matter.title));
  const director = mkSeat({ line: 'fin', band: 'central', kind: 'inner',
      scope: 'department', sys: 'gov', title: '司长' },
    { band: 'central', place: '中央', deptName: '财政部',
      title: '司长', kind: 'inner' });
  ok(!director.v.player.centralInitiator, '司长不可发起中央人事');
}

/* 地方逐级推广：五人正副职级、其他常委只副职级，只发起上会 */
{
  const bands = [
    ['province', '岳湾省', '正厅', '副厅', '省委常委会会议'],
    ['city', '临川市', '正处', '副处', '市委常委会会议'],
    ['county', '青山县', '正科', '副科', '县委常委会会议']];
  bands.forEach(([band, place, chiefRank, depRank, meeting]) => {
    const post = (dept, title) => ({ band: band, place: place,
      deptName: dept, title: title, kind: 'chief', standing: true,
      prov: place, city: place, county: place });
    const five = mkSeat({ line: 'org', band: band, kind: 'chief',
        scope: 'department', sys: 'party', title: '组织部部长',
        standing: true }, post(place + '委组织部', '部长')).v;
    ok(five.player.five, band + '组织部长属五人');
    ok(OR.actionsFor(five, finUnit(five).chief).length === 3 &&
       finUnit(five).chief.rankLevel === chiefRank,
      band + '五人可发起' + chiefRank);
    ok(OR.actionsFor(five, finUnit(five).deputies.filter(pp=>!pp.vacant)[0]).length === 3 &&
       finUnit(five).deputies[0].rankLevel === depRank,
      band + '五人可发起' + depRank);
    const other = mkSeat({ line: 'prop', band: band, kind: 'chief',
        scope: 'department', sys: 'party', title: '宣传部部长',
        standing: true }, post(place + '委宣传部', '部长'));
    ok(!other.v.player.five && other.v.player.localInitiator,
      band + '其他常委副职级发起权');
    eq(OR.actionsFor(other.v, finUnit(other.v).chief).length, 0,
      band + '其他常委不可发起' + chiefRank);
    ok(OR.actionsFor(other.v, finUnit(other.v).deputies.filter(pp=>!pp.vacant)[0]).length === 3,
      band + '其他常委可发起' + depRank);
    ok(Object.values(other.v.peopleById).every(pp =>
      OR.actionsFor(other.v, pp).length === 0 ||
      pp.rankLevel === depRank), band + '其他常委按钮对象必' + depRank);
    eq(other.v.candidates.length, 0, band + '其他常委不看候选人池');
    const dep = finUnit(other.v).deputies.filter(pp => !pp.vacant)[0];
    const r = OR.initiate(other.s, dep.id, 'dismiss', null);
    ok(r.ok && r.matter.title.indexOf(meeting) >= 0,
      band + '其他常委发起上' + meeting + '：' +
      (r.matter && r.matter.title));
    const power = MC.orgPowerFor(other.s.core2.seatProfile);
    ok(power.tier === 'chief' && power.scope === 'deputy-rank' &&
       power.rankLevel === depRank, band + '事件层其他常委' + depRank);
  });
  /* 乡镇类推：副书记正副股级，其他委员只副股级 */
  const townPost = (title) => ({ band: 'town', place: '河口镇',
    town: '河口镇', deptName: '河口镇委员会', title: title,
    kind: 'chief', standing: true });
  const deputySec = mkSeat({ line: 'party-lead', band: 'town',
      kind: 'deputy', scope: 'party', sys: 'party', title: '副书记',
      standing: true, teamRole: 'deputySec' }, townPost('副书记')).v;
  ok(deputySec.player.townCore, '乡镇副书记属核心');
  const townOther = mkSeat({ line: 'prop', band: 'town', kind: 'chief',
      scope: 'department', sys: 'party', title: '宣传委员',
      standing: true }, townPost('宣传委员'));
  ok(townOther.v.player.localInitiator, '乡镇其他委员副股级发起权');
  ok(Object.values(townOther.v.peopleById).every(pp =>
    OR.actionsFor(townOther.v, pp).length === 0 ||
    pp.rankLevel === '副股'), '乡镇其他委员按钮对象必副股');
}

/* 发起频次：中央/省级每月2次且不占会议名额；市县乡镇每月1次。
 * 乡镇/街道只决定内设几办几中心正副职，名册不展示村。 */
{
  function dismissTwice(seat, label) {
    eq(seat.v.initiateLimit, 2, label + '每月可发起2次');
    eq(seat.v.initiatedRemaining, 2, label + '初始剩余2次');
    for (let i = 0; i < 2; i++) {
      const v = OR.build(seat.s);
      const target = Object.values(v.peopleById)
        .filter(pp => OR.actionsFor(v, pp).length === 3)[0];
      const r = OR.initiate(seat.s, target.id, 'dismiss', null);
      ok(r.ok && r.matter.meeting.quotaExempt,
        label + '第' + (i + 1) + '次发起且不占会议名额');
    }
    const v = OR.build(seat.s);
    eq(v.initiatedCount, 2, label + '已发起2次');
    eq(v.initiatedRemaining, 0, label + '剩余0次');
    const target = Object.values(v.peopleById)
      .filter(pp => OR.actionsFor(v, pp).length === 3)[0];
    const third = OR.initiate(seat.s, target.id, 'dismiss', null);
    ok(!third.ok && /每月2次/.test(third.msg), label + '第3次拦截');
    const quota = MC.quotaForProfile(seat.s.core2.seatProfile);
    const before = (seat.s.core2.matters || []).filter(m =>
      MC.isMeetingMatter(m) && !(m.meeting && m.meeting.quotaExempt)).length;
    MC.ensureQuotaMeetings(seat.s.core2, seat.s.core2.seatProfile, seat.s);
    const after = (seat.s.core2.matters || []).filter(m =>
      MC.isMeetingMatter(m) && !(m.meeting && m.meeting.quotaExempt)).length;
    ok(after >= Math.min(quota.meetings, before + quota.meetings),
      label + '人事发起不扣会议定额');
  }
  dismissTwice(mkSeat({ line: 'dev', band: 'central', kind: 'chief',
      scope: 'committee', sys: 'party', title: '政议局委员兼副总理',
      teamRole: 'vp1' },
    { band: 'central', place: '', deptName: '政议局委员兼副总理',
      title: '政议局委员兼副总理', kind: 'chief' }), '中央');
  dismissTwice(mkSeat({ line: 'org', band: 'province', kind: 'chief',
      scope: 'department', sys: 'party', title: '组织部部长',
      standing: true },
    { band: 'province', place: '岳湾省', prov: '岳湾省',
      deptName: '岳湾省委组织部', title: '部长', kind: 'chief',
      standing: true }), '省级');

  [['city', '临川市'], ['county', '青山县']].forEach(([band, place]) => {
    const seat = mkSeat({ line: 'org', band: band, kind: 'chief',
        scope: 'department', sys: 'party', title: '组织部部长',
        standing: true },
      { band: band, place: place, city: place, county: place,
        deptName: place + '委组织部', title: '部长', kind: 'chief',
        standing: true });
    eq(seat.v.initiateLimit, 1, band + '每月1次');
    const dep = finUnit(seat.v).deputies.filter(pp => !pp.vacant)[0];
    ok(OR.initiate(seat.s, dep.id, 'dismiss', null).ok,
      band + '首次发起');
    const dep2 = finUnit(OR.build(seat.s)).deputies
      .filter(pp => !pp.vacant && pp.id !== dep.id)[0];
    ok(!OR.initiate(seat.s, dep2.id, 'dismiss', null).ok,
      band + '第二次拦截');
  });

  [['town', '河口镇', '镇委书记'], ['street', '河口街道', '工委书记']]
  .forEach(([band, place, title]) => {
    const seat = mkSeat({ line: 'party-lead', band: band, kind: 'chief',
        scope: 'committee', sys: 'party', title: title,
        teamRole: 'secretary', standing: true },
      { band: band, place: place, town: place, deptName: place + '委员会',
        title: title, kind: 'chief', standing: true });
    eq(seat.v.initiateLimit, 1, band + '每月1次');
    eq(seat.v.jurisdictions.length, 0, band + '不展示下级辖区/村');
    const units = seat.v.systems.flatMap(sys => sys.units);
    ok(!units.some(u => /(村委会|居委会|村|社区)$/.test(u.name)),
      band + '人事名册不展示村社区单位');
    const movable = Object.values(seat.v.peopleById)
      .filter(pp => OR.actionsFor(seat.v, pp).length > 0);
    ok(movable.length > 0 && movable.every(pp => pp.townInnerUnit &&
      /(办公室|服务中心|中心)$/.test(pp.unit) &&
      ['正股', '副股'].indexOf(pp.rankLevel) >= 0),
      band + '只可决定几办几中心正副职');
    ok(units.filter(u => !/(办公室|服务中心|中心)$/.test(u.name))
      .every(u => OR.actionsFor(seat.v, u.chief).length === 0 &&
        u.deputies.every(pp => OR.actionsFor(seat.v, pp).length === 0)),
      band + '纪委派出所执法队等无决定按钮');
    const chief = movable.filter(pp => pp.slot === 'chief')[0];
    ok(OR.initiate(seat.s, chief.id, 'dismiss', null).ok,
      band + '首次发起内设正职');
    const dep = Object.values(OR.build(seat.s).peopleById)
      .filter(pp => pp.slot === 'deputy' &&
        OR.actionsFor(OR.build(seat.s), pp).length === 3)[0];
    ok(!OR.initiate(seat.s, dep.id, 'dismiss', null).ok,
      band + '第二次拦截');
  });
  /* 乡镇其他委员只可发起几办几中心副职。 */
  const townOther2 = mkSeat({ line: 'prop', band: 'town', kind: 'chief',
      scope: 'department', sys: 'party', title: '宣传委员',
      standing: true },
    { band: 'town', place: '河口镇', town: '河口镇',
      deptName: '河口镇委员会', title: '宣传委员', kind: 'chief',
      standing: true });
  const otherMovable = Object.values(townOther2.v.peopleById)
    .filter(pp => OR.actionsFor(townOther2.v, pp).length > 0);
  ok(otherMovable.length > 0 && otherMovable.every(pp =>
    pp.townInnerUnit && pp.rankLevel === '副股'),
    '乡镇其他委员只发起几办几中心副职');
}

console.log(checks + '/' + checks +
  ' PASS：一方名册与主动组织（座位口径/配比/三指标/权限/分级月上限/表决写回/辖区班子）');
