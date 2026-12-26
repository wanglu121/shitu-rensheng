'use strict';
/* 一方名册与主动组织（2026-12-25 wang 定稿）回归：
 * 按座位展示口径、副职配比、三指标、候选人池只五人小组、
 * 三按钮权限矩阵、月一次、会议表决写回。真实落岗 profile 构造。 */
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
  ok(!again.ok && /一个月只能一次/.test(again.msg), '辖区人事月一次');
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

console.log(checks + '/' + checks +
  ' PASS：一方名册与主动组织（座位口径/配比/三指标/权限/月一次/表决写回/辖区班子）');
