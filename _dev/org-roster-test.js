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
/* 权限矩阵（2026-12-29 wang）：三人看其他常委调换/免职+调分工；县长/专职副书记无按钮 */
{
  const { v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  eq(JSON.stringify(OR.actionsFor(v, teamPerson(v, 'prop'))),
    '["transfer","dismiss","division"]', '三人看其他常委调换/免职/调分工');
  ok(OR.isRecommend(v, teamPerson(v, 'prop'), 'dismiss', null),
    '免其他常委是推荐上报');
  ok(!OR.isRecommend(v, teamPerson(v, 'prop'), 'division', null),
    '调分工不上报');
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
/* 科员所在科（2026-12-29 wang）：只科长/副科长+同事，不见司长；
 * 同事/本人具体司处科；称谓无一级/二级科员；内设领导不挂科 */
{
  const { v } = mkSeat(
    { line: 'hrss', band: 'central', kind: 'staff', scope: 'department',
      sys: 'gov', title: '二级主任科员' },
    { band: 'central', place: '中央', deptName: '人力资源和社会保障部',
      title: '二级主任科员', kind: 'staff',
      org: { top: '人力资源和社会保障部', mid: '工伤保险司',
        sec: '认定鉴定处', sub: '政策标准科' } });
  eq(v.staffUnit.chief.title, '科长', '科员直系领导科长');
  ok(v.staffUnit.deputies.every(p => p.title === '副科长'),
    '科员只见副科长不见副司长');
  eq(v.staffUnit.name, '工伤保险司认定鉴定处政策标准科', '所在科全链');
  ok(v.colleagues.every(p => p.unit === v.staffUnit.name),
    '同事具体司处科');
  ok(v.colleagues.every(p => !/^(一级|二级)科员$/.test(p.title)),
    '无一级二级科员称谓');
  eq(v.player.unit, v.staffUnit.name, '本人具体司处科');
  ok(v.player.ability > 0 && v.player.favor > 0, '玩家行能力好感有值');
  ok(!/科$/.test(v.innerUnits[0].name), '司长不挂科');
  eq(v.innerUnits[0].chief.unit, '工伤保险司', '司长挂所在司');
  ok(!v.candidates.length && !v.player.showPlace, '科员不见候选池/地方盘子');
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
/* 县委书记看 5 乡镇街道：只委员会/工委会一套班子、三指标、空缺/任满、财政联动 */
{
  const { s, v } = mkSeat('county-party-secretary',
    countyPost('青山县委', '县委书记', 'chief', { standing: true }));
  eq(v.jurisdictions.length, 5, '县管 5 个辖区');
  ok(v.jurisdictions.every(j => ['town', 'street'].indexOf(j.type) >= 0),
    '县辖区为乡镇街道');
  eq(new Set(v.jurisdictions.map(j => j.name)).size, 5, '辖区名互不重名');
  ok(v.jurisdictions.every(j => j.systems.length === 1 &&
    j.systems[0].key === 'committee' &&
    j.systems[0].label === (j.type === 'street' ? '工委会' : '委员会')),
    '镇级辖区只展示委员会/工委会一套');
  ok(v.jurisdictions.every(j => j.systems[0].team.length === 9 &&
    j.systems[0].team.indexOf(j.secretary) >= 0 &&
    j.systems[0].team.indexOf(j.head) >= 0),
    '乡镇街道班子 9 人含书记与政府正职');
  ok(v.jurisdictions.every(j => jurAllPeople(j).every(p =>
    p.ability > 0 && p.favor > 0 &&
    ['本土派', '改革派'].indexOf(p.faction) >= 0)), '辖区人物三指标齐');
  ok(v.jurisdictions.every(j => jurAllPeople(j).length === 9),
    '镇级辖区无另五套班子人物');
  ok(v.jurisdictions.some(j => j.type === 'town' &&
      j.systems[0].label === '委员会') &&
    v.jurisdictions.some(j => j.type === 'street' &&
      j.systems[0].label === '工委会'), '乡镇委员会、街道工委会称谓');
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
  eq(j0.systems.length, 1, '镇级辖区详情只有一套班子');
  const deputySec = j0.systems[0].team.filter(p => p.role === 'deputySec')[0];
  eq(OR.actionsFor(v, deputySec).length, 0, '辖区副书记只看不调');
  ok(OR.targetsFor(v, j0.head, 'promote').some(t => t.termFull &&
    /书记（任满待调整）$/.test(t.label)), '政府正职提拔有书记任满岗');
  ok(OR.targetsFor(v, j0.secretary, 'promote').some(t =>
    /副县长（任满待调整）（推荐上报市委审批）$/.test(t.label)), '书记提拔有本级副县长任满岗');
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
  ok(prov.jurisdictions.every(j => j.systems.length === 6),
    '地市辖区仍六系统');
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
  eq(tabs.length, 0, '镇级辖区详情不显系统 tab 栏');
  ok(/(委员会|工委会)班子 · 9 人/.test(textOf(sheetBody)) &&
    !/民大班子|法院班子|检察院班子|监委班子/.test(textOf(sheetBody)),
    '镇级辖区只展示委员会/工委会班子');
  ok(/常住人口/.test(textOf(sheetBody)) &&
    /居民收入增速/.test(textOf(sheetBody)) &&
    /财政收入/.test(textOf(sheetBody)), '详情人口收入财政');
  const teamRows = findAll(sheetBody, 'org-person');
  eq(teamRows.length, 9, '委员会/工委会班子 9 人行');
  teamRows[0].listeners.click();
  ok(openedPerson && openedPerson.system === 'committee',
    '点人物进半屏（openOrgPerson）');
  /* 空缺辖区详情显空缺行（政府正职在同一套班子内） */
  const vacIdx = v.jurisdictions.findIndex(j => j.head.vacant);
  rows[vacIdx].listeners.click();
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

/* 中央人事权（2026-12-29 wang 定版）：五常委决定非常委调动；
 * 普通副国级（委员/列席）无人事发起权；部长本单位、副部长
 * 分管内设。临江书记省内按省委书记。 */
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
    eq(v.player.five, can || d.role === 'linjiang',
      '中央五常委口径（临江省内五人） ' + d.role);
    eq(v.player.centralInitiator, false,
      '普通副国级无人事发起权 ' + d.role);
    const acts = Object.values(v.peopleById)
      .reduce((n, p) => n + OR.actionsFor(v, p).length, 0);
    if (can || d.role === 'linjiang')
      ok(acts > 0, '五常委/临江省内可发起 ' + d.role);
    else eq(acts, 0, '普通副国级无按钮 ' + d.role);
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
    } else if (d.role === 'linjiang') {
      ok(v.player.three, '临江书记省内属三人小组');
      eq(OR.actionsFor(v, finUnit(v).chief).length, 3,
        '临江书记对正厅厅长三按钮');
      ok(v.player.showPlace, '临江书记看地方盘子');
    } else {
      const teamActs = Object.values(v.peopleById)
        .filter(p => p.slot === 'candidate')
        .reduce((n, p) => n + OR.actionsFor(v, p).length, 0);
      eq(teamActs, 0, '中央列席不动候选人 ' + d.role);
    }
  });
  /* 普通副国级发起被拒 */
  const vp = mkSeat({ line: 'dev', band: 'central', kind: 'chief',
      scope: 'committee', sys: 'party', title: '政议局委员兼副总理',
      teamRole: 'vp1' },
    { band: 'central', place: '', deptName: '政议局委员兼副总理',
      title: '政议局委员兼副总理', kind: 'chief' });
  eq(Object.values(vp.v.peopleById).reduce((n, p) =>
    n + OR.actionsFor(vp.v, p).length, 0), 0, '副总理无人事按钮');
  eq(MC.orgPowerFor(vp.s.core2.seatProfile).tier, 'local-deputy',
    '副总理事件层只有建议');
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
    eq(JSON.stringify(OR.actionsFor(other.v,
        finUnit(other.v).deputies.filter(pp=>!pp.vacant)[0])),
      '["transfer","dismiss"]',
      band + '其他常委对' + depRank + '只有调换/免职');
    eq(OR.actionsFor(other.v, teamPerson(other.v, 'united')).length, 0,
      band + '其他常委看常委无按钮');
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
  dismissTwice(mkSeat({ line: 'party-lead', band: 'central', kind: 'chief',
      scope: 'committee', sys: 'party', title: '中央委员会主席',
      teamRole: 'chairman', standing: true },
    { band: 'central', place: '', deptName: '中央委员会',
      title: '中央委员会主席', kind: 'chief', standing: true }), '中央');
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
    ok(movable.length > 0 && movable.every(pp =>
      (pp.townInnerUnit &&
        /(办公室|服务中心|中心)$/.test(pp.unit) &&
        ['正股', '副股'].indexOf(pp.rankLevel) >= 0) ||
      (pp.slot === 'team' && pp.standing)),
      band + '自主只决定几办几中心正副职，委员只推荐/调分工');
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

/* 一方座位关系类比（2026-12-29 wang）：分管上级+同级副职+下属，
 * 正职只看分管副职（科长不展示科员、处长看分管副司长和
 * 其他副处长、中央内设局长看分管副主任和其他副局长）。 */
{
  function seatTitles(v) {
    return (v.seatSections || []).flatMap(sec =>
      sec.people.map(p => p.title + '|' + p.relLabel));
  }
  const viceKe = mkSeat(
    { line: 'org', band: 'province', kind: 'inner', scope: 'department',
      sys: 'party', title: '副科长' },
    { band: 'province', place: '岳湾省', prov: '岳湾省',
      deptName: '岳湾省委组织部', title: '副科长', kind: 'inner',
      org: { top: '岳湾省委组织部', mid: '综合处', sec: '人事科' } }).v;
  const vk = seatTitles(viceKe);
  ok(vk[0] === '副处长|分管领导', '副科长看分管副处长');
  ok(vk.some(t => t === '科长|正职'), '副科长看科长');
  ok(vk.filter(t => t === '副科长|同级副职').length >= 1,
    '副科长看其他副科长');
  ok(vk.some(t => /\|分管下属$/.test(t)), '副科长看自己下属');
  const ke = mkSeat(
    { line: 'org', band: 'province', kind: 'inner', scope: 'department',
      sys: 'party', title: '科长' },
    { band: 'province', place: '岳湾省', prov: '岳湾省',
      deptName: '岳湾省委组织部', title: '科长', kind: 'inner',
      org: { top: '岳湾省委组织部', mid: '综合处', sec: '人事科' } }).v;
  const kt = seatTitles(ke);
  ok(kt[0] === '副处长|分管领导' &&
     kt.some(t => t === '副科长|同级副职'), '科长看分管副处长和其他副科长');
  ok(!kt.some(t => /科员/.test(t)), '科长不展示科员');
  const chu = mkSeat(
    { line: 'fin', band: 'central', kind: 'inner', scope: 'department',
      sys: 'gov', title: '处长' },
    { band: 'central', place: '中央', deptName: '财政部',
      title: '处长', kind: 'inner',
      org: { top: '财政部', mid: '预算司', sec: '中央预算处' } }).v;
  const ct = seatTitles(chu);
  ok(ct[0] === '副司长|分管领导' &&
     ct.some(t => t === '副处长|同级副职'), '处长看分管副司长和其他副处长');
  ok(!ct.some(t => /^司长\|/.test(t) || /科长\|分管下属/.test(t)),
    '处长不看司长和下属下属');
  const bureauChief = mkSeat(
    { line: 'dev', band: 'central', kind: 'inner', scope: 'department',
      sys: 'gov', title: '局长' },
    { band: 'central', place: '中央', deptName: '国家发展和改革委员会',
      title: '局长', kind: 'inner',
      org: { top: '国家发展和改革委员会', mid: '市场监督管理局' } }).v;
  const bt = seatTitles(bureauChief);
  ok(bt[0] === '副主任|分管领导' &&
     bt.some(t => t === '副局长|同级副职'),
    '中央内设局长看分管副主任和其他副局长');
  ok(!bt.some(t => /^主任\|/.test(t)), '内设局长不看发改委主任');
  const oldCadre = mkSeat(
    { line: 'org', band: 'county', kind: 'inner', scope: 'department',
      sys: 'party', title: '副局长' },
    countyPost('青山县委组织部', '副局长', 'inner',
      { org: { top: '青山县委组织部', mid: '老干部局' } })).v;
  const ot = seatTitles(oldCadre);
  ok(/常务副部长/.test(ot[0]), '老干部局副局长看常务副部长');
  ok(ot.filter(t => t === '副局长|同级副职').length >= 1,
    '老干部局副局长看其他副局长');
  const viceTing = mkSeat(
    { line: 'fin', band: 'province', kind: 'deputy', scope: 'department',
      sys: 'gov', title: '副厅长' },
    { band: 'province', place: '岳湾省', prov: '岳湾省',
      deptName: '岳湾省财政厅', title: '副厅长', kind: 'deputy' }).v;
  const vt = seatTitles(viceTing);
  ok(vt[0] === '副省长|分管领导' && vt.some(t => t === '厅长|正职') &&
     vt.some(t => t === '副厅长|同级副职'),
    '副厅长看分管副省长、厅长和其他副厅长');
  const viceCounty = mkSeat(
    { line: 'gov', band: 'county', kind: 'deputy', scope: 'government',
      sys: 'gov', title: '副县长' },
    countyPost('青山县人民政府', '副县长', 'deputy')).v;
  const vct = seatTitles(viceCounty);
  ok(vct.some(t => t === '县委书记|书记') &&
     vct.some(t => t === '县长|政府正职') &&
     vct.some(t => /\|分管部门$/.test(t)),
    '副县长看书记、县长、其他副县长和分管部门局长');
  ok(!vct.some(t => /宣传部部长|统战部部长/.test(t)),
    '副县长不看其他常委');
  const polaff = mkSeat(
    { line: 'polaff', band: 'central', kind: 'chief', scope: 'committee',
      sys: 'party', title: '政议局委员兼中央政法委书记',
      teamRole: 'polaff' },
    { band: 'central', place: '', deptName: '政议局委员兼中央政法委书记',
      title: '政议局委员兼中央政法委书记', kind: 'chief' }).v;
  const pt = seatTitles(polaff);
  ok(pt.some(t => /公安部/.test(t) || t === '部长|分管部门') &&
     pt.some(t => t === '院长|分管部门') &&
     pt.some(t => t === '检察长|分管部门'),
    '政法委书记看分管公安/法院/检察正职');
  ok(!pt.some(t => t === '书记|分管部门'),
    '政法委书记分管部门不含政法委员会自己');
}

/* 人事权限定版（2026-12-29 wang）：市五人自主正处及以下、
 * 推荐副厅/进常委/免副厅；三人调分工；乡镇街道同理。 */
{
  const cityPost = (dept, title) => ({ band: 'city', place: '临川市',
    city: '临川市', deptName: dept, title: title, kind: 'chief',
    standing: true });
  const sec = mkSeat({ line: 'party-lead', band: 'city', kind: 'chief',
      scope: 'committee', sys: 'party', title: '市委书记',
      teamRole: 'secretary', standing: true },
    cityPost('临川市委', '市委书记'), 77);
  ok(sec.v.player.five && sec.v.player.three, '市委书记属三人小组');
  eq(sec.v.player.authority.ceilRank, '正处', '市自主正处及以下');
  eq(sec.v.player.authority.aboveRank, '副厅', '市推荐副厅');
  eq(sec.v.player.authority.superior, '省委', '市推荐报省委');
  const countySec = sec.v.jurisdictions.filter(j => !j.secretary.vacant)[0].secretary;
  eq(OR.actionsFor(sec.v, countySec).length, 3, '县委书记三按钮');
  const promTargets = OR.targetsFor(sec.v, countySec, 'promote');
  ok(promTargets.some(t => t.slot === 'team' && t.recommend &&
     /推荐上报省委审批/.test(t.label)), '县委书记提拔进班子标推荐上报');
  const viceMayor = sec.v.systems[1].team.filter(pp =>
    pp.govMember && !pp.standing && !pp.isPlayer && !pp.vacant)[0];
  if (viceMayor) eq(JSON.stringify(OR.actionsFor(sec.v, viceMayor)),
    '["transfer","dismiss"]', '政府副职五人只有推荐调换/免职');
  /* 组织部长（五人非三人）看常委无按钮，自主范围仍三按钮 */
  const org = mkSeat({ line: 'org', band: 'city', kind: 'chief',
      scope: 'department', sys: 'party', title: '组织部部长',
      standing: true }, cityPost('临川市委组织部', '部长'), 78);
  ok(org.v.player.five && !org.v.player.three, '组织部长五人非三人');
  eq(OR.actionsFor(org.v, teamPerson(org.v, 'prop')).length, 0,
    '组织部长看常委无按钮');
  eq(OR.actionsFor(org.v, finUnit(org.v).chief).length, 3,
    '组织部长对正处局长三按钮');
  /* 推荐免副厅：表决通过不生效，上报后批复才生效 */
  const prop = teamPerson(sec.v, 'prop');
  const r = OR.initiate(sec.s, prop.id, 'dismiss', null);
  ok(r.ok && r.recommend && /推荐免职/.test(r.matter.title),
    '推荐免常委发起：' + (r.matter && r.matter.title));
  const res = resolveMeeting(sec.s, r.matter, 'robust');
  if (r.matter.org.outcome === 'recommended') {
    ok(!OR.build(sec.s).systems[0].team.filter(pp =>
      pp.id === prop.id)[0].vacant, '批复前常委不空缺');
    const cons = (sec.s.core2.consequences || []).filter(c =>
      c.payload && c.payload.orgRecommend)[0];
    ok(cons && cons.dueMonth > sec.s.core2.month, '推荐批复后果已排期');
    sec.s.core2.month = cons.dueMonth;
    MC.processConsequences(sec.s.core2);
    ok(['dismissed', 'recommend-rejected'].indexOf(
      r.matter.org.outcome) >= 0, '批复后落定：' + r.matter.org.outcome);
    if (r.matter.org.outcome === 'dismissed')
      ok(OR.build(sec.s).systems[0].team.filter(pp =>
        pp.id === prop.id)[0].vacant, '批复同意后常委空缺');
  } else {
    ok(['rejected', 'deferred'].indexOf(r.matter.org.outcome) >= 0,
      '推荐表决未过维持原状');
  }
  /* 调分工：三人发起、表决通过互换 portfolio */
  const sec2 = mkSeat({ line: 'party-lead', band: 'city', kind: 'chief',
      scope: 'committee', sys: 'party', title: '市委书记',
      teamRole: 'secretary', standing: true },
    cityPost('临川市委', '市委书记'), 79);
  const prop2 = teamPerson(sec2.v, 'prop');
  const divTargets = OR.targetsFor(sec2.v, prop2, 'division');
  ok(divTargets.length >= 2 && divTargets.every(t =>
    ['secretary', 'head', 'deputySec'].indexOf(t.role) < 0),
    '调分工落点只其他常委');
  const beforeA = sec2.s.core2.team.members.filter(m =>
    m.role === 'prop')[0].portfolio;
  const tgt = divTargets[0];
  const beforeB = sec2.s.core2.team.members.filter(m =>
    m.role === tgt.role)[0].portfolio;
  const rd = OR.initiate(sec2.s, prop2.id, 'division', tgt.id);
  ok(rd.ok && !rd.recommend && /调整常委分工/.test(rd.matter.title),
    '调分工发起不上报');
  resolveMeeting(sec2.s, rd.matter, 'robust');
  if (rd.matter.org.outcome === 'division-adjusted') {
    eq(sec2.s.core2.team.members.filter(m => m.role === 'prop')[0].portfolio,
      beforeB, '分工互换写回');
    eq(sec2.s.core2.team.members.filter(m => m.role === tgt.role)[0].portfolio,
      beforeA, '对方分工互换写回');
  }
  /* 乡镇街道：核心三人看委员调/免/调分工，其他委员看委员无按钮、
   * 对几办几中心副职只有调换/免职 */
  [['town', '河口镇', '镇委书记', '宣传委员'],
   ['street', '河口街道', '工委书记', '宣传委员']].forEach(
    ([band, place, secTitle, otherTitle]) => {
    const tp = (title) => ({ band: band, place: place, town: place,
      deptName: place + '委员会', title: title, kind: 'chief',
      standing: true });
    const tsec = mkSeat({ line: 'party-lead', band: band, kind: 'chief',
        scope: 'committee', sys: 'party', title: secTitle,
        teamRole: 'secretary', standing: true }, tp(secTitle), 80);
    ok(tsec.v.player.three && tsec.v.player.townCore,
      band + '书记属核心三人');
    eq(tsec.v.player.authority.ceilRank, '正股', band + '自主正股及以下');
    eq(tsec.v.player.authority.aboveRank, '副科', band + '推荐副科');
    eq(JSON.stringify(OR.actionsFor(tsec.v, teamPerson(tsec.v, 'org'))),
      '["transfer","dismiss","division"]', band + '三人看委员调/免/调分工');
    ok(OR.isRecommend(tsec.v, teamPerson(tsec.v, 'org'), 'dismiss', null),
      band + '免委员推荐县委');
    const other = mkSeat({ line: 'prop', band: band, kind: 'chief',
        scope: 'department', sys: 'party', title: otherTitle,
        standing: true }, tp(otherTitle), 81);
    eq(OR.actionsFor(other.v, teamPerson(other.v, 'org')).length, 0,
      band + '其他委员看委员无按钮');
    const movable = Object.values(other.v.peopleById).filter(pp =>
      OR.actionsFor(other.v, pp).length > 0);
    ok(movable.length > 0 && movable.every(pp =>
      JSON.stringify(OR.actionsFor(other.v, pp)) ===
        '["transfer","dismiss"]' && pp.rankLevel === '副股'),
      band + '其他委员对副股只有调换/免职');
  });
}


console.log(checks + '/' + checks +
  ' PASS：一方名册与主动组织（座位口径/配比/三指标/权限/分级月上限/表决写回/辖区班子）');
