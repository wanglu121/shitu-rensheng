'use strict';
/* A版现代交互落地验收：信息流/抽屉/滑动/撤销/一方三段/触发弹窗。
 * 运行：node _dev/a-interaction-validation.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'L4-view/app.js'), 'utf8');
const ev = fs.readFileSync(path.join(root, 'L4-view/view-events.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'app.css'), 'utf8');
const panelSrc = fs.readFileSync(path.join(root, 'L2-services/panel.js'), 'utf8');
let fail = 0;
function check(name, ok) { console.log((ok ? 'OK  ' : 'FAIL') + ' ' + name); if (!ok) fail++; }

/* 静态接线 */
check('奶油焦糖浅一档令牌', /--paper: #FDF8EE/.test(css) && /--accent: #9A6B42/.test(css) && /--accent-deep: #7C5230/.test(css));
check('选姓96换一换+自定义', /换一换/.test(app) && /customSurname|surnameInput|自定义/.test(app));
check('档案一行三入口直达', /arch-row3/.test(app) && /openCvSheet/.test(app) && /openDocsSheet/.test(app) && /openPunishRecords\(S\)/.test(app));
check('事件底部抽屉', /function openEventDrawer/.test(ev) && /form: 'half', className: 'ev-drawer'/.test(ev));
check('滑动处置接真实选项', /function wrapSwipe/.test(ev) && /dispositionEntry\(ev, 'right'\)/.test(ev) && /defer-observe/.test(ev));
check('会议必办突发简报不滑', /ev\.isMeeting \|\| ev\.required/.test(ev) && /ev\.incident \|\| ev\.briefing/.test(ev));
check('撤销快照且违规不给', /JSON\.stringify\(s\)/.test(ev) && /opt\.decide !== 'improper'/.test(ev) && /pendingOffer/.test(ev));
check('项目置顶+事件会议子tab', /projectStrip\(s\)/.test(ev) && /\['events', '事件'/.test(ev) && /\['meetings', '会议'/.test(ev));
check('必办胶囊明示', /先定必办/.test(app) && /blocking/.test(app));
check('补缺组织通知弹窗无拒绝', /sheet\('组织通知', \{ form: 'popup' \}\)/.test(app) && /知悉，进入竞争/.test(app) && !/拒绝参加|放弃竞争/.test(app));
check('竞争考察结果锁定', /locked: true/.test(app) && /竞争结果/.test(app));
check('年终述职自评', /pendingAnnualSelfEval/.test(app) && /annual-self-eval/.test(app));
check('人物关系四档', /'信任'/.test(app) && /'平和'/.test(app) && !/'往来正常'/.test(app));
check('风土死代码已删', !/function flavorCard/.test(app));
check('婚恋阶段互斥', /if \(!f\.married && f\.courting\)/.test(app) && /if \(!f\.married\)/.test(app));
check('房车股票直达入口', /assetBox\('房产'/.test(app) && /assetBox\('汽车'/.test(app) && /assetBox\('股票'/.test(app));
check('一方地区人物部门顺序', /\[\['place', '地区'\], \['people', '人物'\], \['dept', '部门'\]\]/.test(app));
check('常委全员+兼主官副手', /isStanding/.test(app) && /常委会/.test(app) && /isOwnChief \|\| isCourtChief/.test(app));
check('部门按22:54规则', /function localDeptLeadersCard/.test(app) && /入常=所在系统领导全员/.test(app) && /法\/检正副职=政法委书记\+系统正职/.test(app));
check('地区六系统名册', /systemRoster/.test(panelSrc) && /COMMITTEE_LINES/.test(panelSrc) && /GOV_LINES/.test(panelSrc));

/* dispositionEntry 功能抽取 */
function extract(src, name) {
  const i = src.indexOf('function ' + name + '(');
  let depth = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}' && --depth === 0) return src.slice(i, k + 1);
  }
  throw new Error(name);
}
const dispositionEntry = new Function(extract(ev, 'dispositionEntry') + ';return dispositionEntry;')();
const sample = { opts: [
  { text: '亲自办', personal: true },
  { text: '交副手', core2Disposition: 'delegate-deputy' },
  { text: '退回', core2Disposition: 'return' },
  { text: '暂缓', core2Disposition: 'defer-observe' }] };
check('右滑取首个交办处置', dispositionEntry(sample, 'right').i === 1);
check('左滑取暂缓处置', dispositionEntry(sample, 'left').i === 3);
const authOnly = { opts: [
  { text: '交办', core2Disposition: 'delegate-deputy', available: false },
  { text: '暂缓', core2Disposition: 'defer-observe' }] };
check('授权中右滑禁用左滑可用', !dispositionEntry(authOnly, 'right') && dispositionEntry(authOnly, 'left').i === 1);

/* panel 六系统功能 */
global.ST = { cfg: {}, svc: { entity: {
  nameAt: (seed, tag) => '名' + Math.abs([...tag].reduce((a, c) => a * 31 + c.charCodeAt(0), seed) % 997)
} } };
eval(fs.readFileSync(path.join(root, 'L0-config/deptprofiles.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'L0-config/institution-data.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'L0-config/institutions.js'), 'utf8'));
eval(panelSrc);
const PN = global.ST.svc.panel;
const s = { seed: 7, name: '王小明', date: { y: 2030, m: 3 },
  panels: { gdp: 100, budget: 10, pop: 50, debt: 5 },
  post: { band: 'city', city: '青禾市', place: '青禾市',
    deptName: '青禾市人民政府', title: '副市长', kind: 'deputy', sys: 'gov' },
  core2: { seatProfile: { seat: 'gov-deputy', line: 'gov' },
    team: { members: [
      { role: 'secretary', name: '江海平', title: '市委书记', standing: true },
      { role: 'mayor', name: '唐国强', title: '市长', standing: true, govMember: true },
      { role: 'vice', name: '王小明', title: '副市长', govMember: true, isPlayer: true },
      { role: 'org', name: '李组织', title: '市委常委兼组织部部长', standing: true, lines: ['org'] }
    ] } } };
const roster = PN.systemRoster(s);
check('六系统齐全顺序', roster.systems.map(x => x.key).join(',') === 'committee,gov,npc,court,proc,superv');
check('委员会书记取班子', roster.systems[0].head.name === '江海平');
check('政府市长取班子', roster.systems[1].head.name === '唐国强');
check('民大主任书记兼', roster.systems[2].head.name === '江海平');
check('政府部门正职成册', roster.systems[1].depts.length >= 20 && roster.systems[1].depts.every(d => d.chief.name));
check('组织部长取常委', roster.systems[0].depts[0].chief.name === '李组织');
/* 民大/法/检/监内设按设定 F6.3（wang 2026-12-22 截图问民大
 * 只有这几个部门）：民大三工委会+六专委会共 9、不设办公室；
 * 法院民生/审判监督庭+办公室，检察院三局+办公室，监察院
 * 7 室组（监督检察室非检查）。名单单源 institutions.I.units。 */
check('民大内设三工委六专委无办公室',
  roster.systems[2].depts.map(d => d.dept).join(',') ===
  '代表工作委员会,法制工作委员会,预算工作委员会,宪法和法律委员会,' +
  '监察和司法委员会,财政经济委员会,环境与资源保护委员会,' +
  '农业与农村委员会,社会建设委员会' &&
  roster.systems[2].depts.every(d => d.chief.title === '主任'));
check('法院内设按F6.3',
  roster.systems[3].depts.map(d => d.dept + '·' + d.chief.title).join(',') ===
  '立案庭·庭长,刑事审判庭·庭长,民生审判庭·庭长,审判监督庭·庭长,' +
  '执行局·局长,办公室·主任');
check('检察院内设地方称局',
  roster.systems[4].depts.map(d => d.dept + '·' + d.chief.title).join(',') ===
  '民事检察局·局长,刑事检察局·局长,侦察局·局长,办公室·主任');
check('监察院内设七室组',
  roster.systems[5].depts.map(d => d.dept + '·' + d.chief.title).join(',') ===
  '综合办公室·主任,案件监督管理室·主任,信访室·主任,监督检察室·主任,' +
  '案件审理室·主任,审查调查室·主任,派驻纪检监察组·组长');
const dept = PN.deptRoster(s);
check('部门分管科室与科内骨干', dept.sections.length === 3 && dept.innerStaff.length === 3);

/* 人物规则功能抽取（wang 2026-12-21 22:50）：多座位实跑分组 */
eval(fs.readFileSync(path.join(root, 'L0-config/posts.js'), 'utf8'));
const peopleFn = new Function('S', 'core2', 'ledgerVal', 'cleanVisible', 'ST',
  extract(app, 'seatPeopleGroups') + ';return seatPeopleGroups;');
function peopleGroups(state) {
  return peopleFn(state, () => state.core2, () => 50, x => String(x || ''), global.ST)();
}
function teamFixture(playerRole) {
  return [
    { role: 'secretary', name: '江海平', title: '市委书记', standing: true, party: true, lines: ['*'] },
    { role: 'head', name: '唐国强', title: '市长', standing: true, party: true, govMember: true, lines: ['gov', 'fin', 'dev'] },
    { role: 'deputySec', name: '周副书', title: '市委副书记兼政法委书记', standing: true, party: true, lines: ['polaff', 'pub', 'justice'] },
    { role: 'org', name: '李组织', title: '市委常委兼组织部部长', standing: true, party: true, lines: ['org', 'hrss'] },
    { role: 'exec', name: '赵常务', title: '市委常委兼常务副市长', standing: true, party: true, govMember: true, lines: ['fin', 'dev'] },
    { role: 'vice', name: '钱副市', title: '副市长', govMember: true, lines: ['tech', 'housing'] },
    { role: 'policeVice', name: '孙公安', title: '副市长兼市公安局局长', govMember: true, lines: ['pub', 'justice'] }
  ].map(m => Object.assign({}, m,
    m.role === playerRole ? { isPlayer: true, name: '王小明' } : {}));
}
function peopleState(post, profile, playerRole) {
  return { seed: 7, name: '王小明', date: { y: 2030, m: 3 },
    panels: { gdp: 100, budget: 10, pop: 50, debt: 5 },
    post: Object.assign({ band: 'city', city: '青禾市', place: '青禾市', sys: 'gov' }, post),
    core2: { seatProfile: profile, team: { members: teamFixture(playerRole) } } };
}
const titles = g => g.map(x => x.title).join(',');
let g = peopleGroups(peopleState(
  { deptName: '青禾市财政局', title: '一级科员', kind: 'staff' },
  { seat: 'staff', line: 'fin' }));
check('科员只直系领导+同事', titles(g) === '领导,同科室同事' && g[0].members.length === 1);
g = peopleGroups(peopleState(
  { deptName: '青禾市财政局', title: '副局长', kind: 'deputy' },
  { seat: 'department-deputy', line: 'fin' }));
check('部门副手一把手+分管科室', titles(g) === '领导,分管科室负责人' &&
  g[0].members.length === 1 && /科长$/.test(g[1].members[0].title));
g = peopleGroups(peopleState(
  { deptName: '青禾市财政局', title: '局长', kind: 'chief' },
  { seat: 'department-chief', line: 'fin' }));
check('部门一把手系统一把手+副手', titles(g) === '领导,部门副手' &&
  g[0].members[0].name === '唐国强');
g = peopleGroups(peopleState(
  { deptName: '青禾市人民政府', title: '副市长', kind: 'deputy' },
  { seat: 'gov-deputy', line: 'gov' }, 'vice'));
check('未入常系统副手班子+分管单位', titles(g) === '政府班子,分管单位正职' &&
  g[1].members.length === 2);
g = peopleGroups(peopleState(
  { deptName: '青禾市人民政府', title: '市委常委兼常务副市长', kind: 'exec', standing: true },
  { seat: 'gov-exec', line: 'gov', standing: true }, 'exec'));
check('入常显常委+系统班子', titles(g) === '常委会,政府班子');
g = peopleGroups(peopleState(
  { deptName: '青禾市委组织部', title: '市委常委兼组织部部长', kind: 'chief', standing: true },
  { seat: 'party-dept-chief', line: 'org', standing: true }, 'org'));
check('常委兼主官常委+副手', titles(g) === '常委会,部门副手');
g = peopleGroups(peopleState(
  { deptName: '青禾市中级人民法院', title: '院长', kind: 'chief' },
  { seat: 'court-chief', line: 'court' }));
check('法检一把手书记+政法委书记+副手', titles(g) === '领导,部门副手' &&
  g[0].members.length === 2 && /政法委书记/.test(g[0].members[1].title));
g = peopleGroups(peopleState(
  { deptName: '青禾市监察院', title: '院长', kind: 'chief' },
  { seat: 'superv-chief', line: 'superv' }));
check('其他系统一把手显系统班子', titles(g) === '监察院班子' &&
  g[0].members[0].isPlayer);
g = peopleGroups(peopleState(
  { band: 'central', place: '', deptName: '财政部', title: '副部长', kind: 'deputy' },
  { seat: 'department-deputy', line: 'fin' }));
check('部委副手分管司正职', /司长$/.test(g[1].members[0].title));
g = peopleGroups(peopleState(
  { band: 'town', town: '青山镇', place: '青山镇',
    deptName: '青山镇农业农村服务中心', title: '一级科员', kind: 'staff' },
  { seat: 'staff', line: 'agri' }));
check('乡镇中心科员直系中心主任', titles(g) === '领导,同科室同事' &&
  /服务中心主任$/.test(g[0].members[0].title));
g = peopleGroups(peopleState(
  { deptName: '青禾市委员会', title: '市委书记', kind: 'chief', standing: true },
  { seat: 'party-chief', line: 'party-lead', standing: true }, 'secretary'));
check('书记只显常委班子', titles(g) === '常委会');
g = peopleGroups(peopleState(
  { deptName: '青禾市委政法委员会', title: '市委常委兼政法委书记', kind: 'chief', standing: true },
  { seat: 'party-dept-chief', line: 'polaff', standing: true }));
check('政法委副手单位不重叠', titles(g) === '常委会,部门副手' &&
  /^青禾市委政法委员会副书记$/.test(g[1].members[0].title));
g = peopleGroups(peopleState(
  { deptName: '青禾市委员会', title: '市委常委兼秘书长', kind: 'chief', standing: true },
  { seat: 'party-dept-chief', line: 'office', standing: true }));
check('市委秘书长副手办公室副主任', /市委办公室副主任$/.test(g[1].members[0].title));
g = peopleGroups(peopleState(
  { deptName: '青禾市中级人民法院', title: '副院长', kind: 'deputy' },
  { seat: 'court-deputy', line: 'court' }));
check('法院副院长班子+分管庭长子集', titles(g) === '法院班子,分管单位正职' &&
  g[1].members.length === 2 && /庭长$/.test(g[1].members[0].title));
g = peopleGroups(peopleState(
  { band: 'county', county: '青山县', place: '青山县',
    deptName: '青山县人民政府', title: '副县长兼县公安局局长', kind: 'deputy' },
  { seat: 'police-deputy', line: 'pub' }, 'policeVice'));
check('副县长兼公安局长班子+副手', titles(g) === '政府班子,部门副手');

/* 部门规则功能抽取（wang 2026-12-21 22:54）：部门内最高+直系、
 * 副手系统领导+正职、正职系统领导+自己、入常系统领导全员、
 * 法检政法委书记+系统正职。 */
function fakeH(tag, cls, text) {
  return { tag, cls, text: text || '', children: [],
    classList: { add() {} },
    appendChild(c) { this.children.push(c); return c; } };
}
function nodeText(n) {
  return [n.text, ...n.children.map(nodeText)].filter(Boolean).join(' | ');
}
const deptCardFn = new Function('S', 'h', 'core2', 'cleanVisible', 'ST',
  extract(app, 'localDeptLeadersCard') + ';return localDeptLeadersCard;');
function deptCard(post, profile, playerRole) {
  const state = peopleState(post, profile, playerRole);
  return nodeText(deptCardFn(state, fakeH, () => state.core2,
    x => String(x || ''), global.ST)());
}
let dc = deptCard({ deptName: '青禾市人民政府', title: '副市长', kind: 'deputy' },
  { seat: 'gov-deputy', line: 'gov' }, 'vice');
check('部门副市长只市政府+市长', dc === '青禾市人民政府 | 唐国强 | 市长 · 你的直系上级');
dc = deptCard({ deptName: '青禾市人民政府', title: '市委常委兼常务副市长', kind: 'exec', standing: true },
  { seat: 'gov-exec', line: 'gov', standing: true }, 'exec');
check('部门入常显政府系统领导全员', dc.includes('唐国强 | 市长 · 系统领导') &&
  dc.includes('王小明（你）') && dc.includes('钱副市'));
dc = deptCard({ deptName: '青禾市委员会', title: '市委副书记兼政法委书记', kind: 'deputy', standing: true },
  { seat: 'party-deputy', line: 'polaff', standing: true }, 'deputySec');
check('部门入常显常委会领导全员', dc.includes('江海平 | 市委书记 · 系统领导') &&
  dc.includes('王小明（你）') && dc.includes('李组织'));
dc = deptCard({ deptName: '青禾市人民政府', title: '副市长兼市公安局局长', kind: 'deputy' },
  { seat: 'gov-deputy', line: 'pub' }, 'policeVice');
check('部门正职系统领导+自己', dc.startsWith('青禾市人民政府 | 唐国强 | 市长 · 系统领导') &&
  dc.includes('青禾市公安局 | 王小明（你）'));
dc = deptCard({ deptName: '青禾市委员会', title: '市委常委兼青山县委书记', kind: 'deputy', standing: true },
  { seat: 'party-chief', line: 'party-lead', standing: true, highConfig: true });
check('部门高配常委县委书记', dc.includes('青禾市委员会 | 江海平 | 市委书记 · 系统领导') &&
  dc.includes('李组织') && dc.includes('青山县委员会 | 王小明（你）'));
dc = deptCard({ deptName: '青山县委员会', title: '书记', kind: 'chief',
    highConfig: { localBand: 'county', seat: 'standing' } },
  { seat: 'party-chief', line: 'party-lead', standing: true,
    highConfig: { localBand: 'county', seat: 'standing' } });
check('部门高配裸标题补全', dc.includes('青山县委员会 | 王小明（你） | 市委常委兼青山县委书记') &&
  dc.includes('江海平 | 市委书记 · 系统领导'));
dc = deptCard({ deptName: '青禾市民大常委会', title: '副主任', kind: 'deputy' },
  { seat: 'npc-deputy', line: 'npc' });
check('部门民大副主任显书记兼主任', dc.includes('江海平 | 主任 · 你的直系上级'));
dc = deptCard({ band: 'province', prov: '青禾省', place: '青禾省',
    deptName: '青禾省财政厅', title: '处长', kind: 'inner' },
  { seat: 'inner-chief', line: 'fin' });
check('部门内最高领导+直系领导', dc.includes('厅长 · 部门最高领导') &&
  dc.includes('副厅长 · 直系领导'));
dc = deptCard({ deptName: '青禾市人民政府', title: '市政府秘书长兼办公室主任', kind: 'chief' },
  { seat: 'department-chief', line: 'govOffice' });
check('部门秘书长系统领导+办公室自己', dc.startsWith('青禾市人民政府 | 唐国强') &&
  dc.includes('青禾市人民政府办公室 | 王小明（你）'));
dc = deptCard({ deptName: '青禾市财政局', title: '副局长', kind: 'deputy' },
  { seat: 'department-deputy', line: 'fin' });
check('部门副手系统领导+部门正职', dc.startsWith('青禾市人民政府 | 唐国强 | 市长 · 系统领导') &&
  dc.includes('青禾市财政局') && dc.includes('局长 · 部门正职'));
dc = deptCard({ deptName: '青禾市财政局', title: '一级科员', kind: 'staff' },
  { seat: 'staff', line: 'fin' });
check('部门科员最高领导+直系领导', dc.includes('局长 · 部门最高领导') &&
  dc.includes('科长 · 直系领导'));
dc = deptCard({ deptName: '青禾市中级人民法院', title: '副院长', kind: 'deputy' },
  { seat: 'court-deputy', line: 'court' });
check('部门法检副职政法委书记+系统正职', dc.includes('政法委书记') &&
  dc.includes('院长 · 系统正职'));
dc = deptCard({ deptName: '青禾市中级人民法院', title: '院长', kind: 'chief' },
  { seat: 'court-chief', line: 'court' });
check('部门法检正职政法委书记+自己', dc.includes('政法委书记') &&
  dc.includes('王小明（你）'));
const finState = peopleState(
  { deptName: '青禾市财政局', title: '副局长', kind: 'deputy' },
  { seat: 'department-deputy', line: 'fin' });
check('部门正职三页同一人',
  PN.deptRoster(finState).chief.name ===
  PN.systemRoster(finState).systems[1].depts
    .filter(d => d.lineId === 'fin')[0].chief.name);

/* 36 线正副职名称矩阵（wang 2026-12-21 核名）：县/市/省/中央四档 */
const LINE36 = ['org','prop','united','polaff','office','policy','cyber',
  'govOffice','dev','fin','tech','fsr','tax','tobacco','pub','mca','justice',
  'hrss','health','edu','culture','mem','housing','transport','agri','water',
  'natres','mee','audit','data','power','npc','court','proc','superv'];
const expectTitle = {
  county: { dev:'主任', health:'主任', edu:'局长', fsr:'局长', office:'主任',
    govOffice:'主任', audit:'局长', power:'负责人', polaff:'书记', united:'部长' },
  city: { dev:'主任', health:'主任', edu:'局长', fsr:'主任', office:'主任',
    govOffice:'主任', audit:'局长', power:'负责人', tax:'局长' },
  province: { dev:'主任', health:'主任', edu:'主任', fsr:'主任', office:'主任',
    govOffice:'主任', audit:'厅长', power:'负责人', fin:'厅长', pub:'厅长' },
  central: { dev:'主任', health:'主任', edu:'主任', fsr:'主任', office:'主任',
    govOffice:'主任', audit:'审计长', power:'负责人', tax:'局长',
    culture:'部长', polaff:'书记' }
};
for (const band of ['county','city','province','central']) {
  const prefix = { county:'望江县', city:'青禾市', province:'临江省', central:'' }[band];
  const rows = LINE36.map(id => PN.lineDept(id, band, prefix));
  check('36线' + band + '部门名齐全', rows.every(d => d && d.dept && d.chief && d.deputy));
  check('36线' + band + '特殊称谓', Object.entries(expectTitle[band])
    .every(([id, title]) => PN.lineDept(id, band, prefix).chief === title));
  check('36线' + band + '副职称谓', rows.every(d =>
    d.deputy === (d.chief === '负责人' ? '副总经理' : '副' + d.chief)));
}
check('县委组织部全称', PN.lineDept('org','county','望江县').dept === '望江县委组织部');
check('省教工委全称', PN.lineDept('edu','province','临江省').dept === '临江省教育和体育工作委员会');
check('教体四级口径', PN.lineDept('edu','county','望江县').dept === '望江县教体局' &&
  PN.lineDept('edu','city','青禾市').dept === '青禾市教体局' &&
  PN.lineDept('edu','central','').dept === '教育和体育工作委员会' &&
  PN.lineDept('edu','county','望江县').chief === '局长' &&
  PN.lineDept('edu','province','临江省').chief === '主任' &&
  PN.lineDept('edu','central','').chief === '主任');
check('中央审计署全称', PN.lineDept('audit','central','').dept === '审计署');
check('市中级法院全称', PN.lineDept('court','city','青禾市').dept === '青禾市中级人民法院');
/* 旧档名册纠名不换人：政府办局长→主任、发改局→发改委主任 */
const oldState = peopleState(
  { band:'county', county:'望江县', place:'望江县',
    deptName:'望江县人民政府办公室', title:'一级科员', kind:'staff' },
  { seat:'staff', line:'govOffice' });
oldState.deptRoster = { key:'望江县|望江县人民政府办公室|county',
  dept:'望江县人民政府办公室',
  chief:{ name:'庄新宿', title:'局长', duty:'主持全面工作' },
  deputies:[{ name:'武谦铜', title:'副局长', duty:'分管' },
            { name:'某副手', title:'副局长', duty:'分管' }],
  others:[{ dept:'发展和改革局', lineId:'dev', line:'发展改革',
    chief:{ name:'田齐', title:'局长' }, deputy:{ name:'曲山', title:'副局长' } },
    { dept:'工业和信息化局', lineId:'miit', line:'工业与信息化',
      chief:{ name:'桂翰', title:'局长' }, deputy:{ name:'邵振春', title:'副局长' } },
    { dept:'望江县教育和体育局', lineId:'edu', line:'教育和体育',
      chief:{ name:'沈教体', title:'局长' }, deputy:{ name:'陆副手', title:'副局长' } }],
  sections:[], innerStaff:[] };
oldState.systemRoster = { key:'望江县|county', place:'望江县', band:'county',
  systems: PN.systemRoster(peopleState(
    { band:'county', county:'望江县', place:'望江县',
      deptName:'望江县财政局', title:'一级科员', kind:'staff' },
    { seat:'staff', line:'fin' })).systems };
oldState.systemRoster.systems[1].depts[0] =
  { dept:'望江县人民政府办公室', lineId:'govOffice',
    chief:{ name:'庄新宿', title:'局长' } };
const fixedDept = PN.deptRoster(oldState);
check('旧档政府办正副职纠名', fixedDept.chief.name === '庄新宿' &&
  fixedDept.chief.title === '主任' && fixedDept.deputies[0].title === '副主任');
check('旧档发改纠名保留人名', fixedDept.others.some(o =>
  o.lineId === 'dev' && o.dept === '望江县发展改革委员会' &&
  o.chief.name === '田齐' && o.chief.title === '主任' &&
  o.deputy.title === '副主任'));
check('旧档教体纠名保留人名', fixedDept.others.some(o =>
  o.lineId === 'edu' && o.dept === '望江县教体局' &&
  o.chief.name === '沈教体' && o.chief.title === '局长'));
check('旧档已合并旧线清除', !fixedDept.others.some(o =>
  ['miit','samr','commerce','medins','disc'].includes(o.lineId)));
const fixedSys = PN.systemRoster(oldState);
check('旧档地区名册纠名', fixedSys.systems[1].depts[0].chief.name === '庄新宿' &&
  fixedSys.systems[1].depts[0].chief.title === '主任');


check('岗位称谓闸门政府办主任', global.ST.cfg.posts.postTitleOf(
  { deptName:'望江县人民政府办公室', title:'局长', kind:'chief', sys:'gov' }) === '主任');
check('岗位称谓闸门审计长', global.ST.cfg.posts.postTitleOf(
  { deptName:'审计署', title:'副部长', kind:'deputy', sys:'gov' }) === '副审计长');
check('岗位称谓闸门电网负责人', global.ST.cfg.posts.postTitleOf(
  { deptName:'国家电网', title:'部长', kind:'chief', sys:'gov' }) === '负责人' &&
  global.ST.cfg.posts.postTitleOf(
  { deptName:'望江县供电公司', title:'副局长', kind:'deputy', sys:'gov' }) === '副总经理');



/* 合并名全仓清防回归：旧部门只许在 institutions 识别映射/旧档纠名测试出现，
 * 不得再作为独立条线、入职池、机构池或玩家可见文本生成。 */
const DP = global.ST.cfg.deptprofiles;
check('已合并旧线ID清除', !DP.ids().some(id =>
  ['miit','samr','commerce','medins'].includes(id)) && DP.check().length === 0);
check('旧合并名识别归 canonical 线',
  DP.byDept('县商务局外贸科') === 'dev' &&
  DP.byDept('县市场监督管理局财务股') === 'dev' &&
  DP.byDept('县医疗保障局基金监管股') === 'health' &&
  DP.byDept('省工业和信息化厅产业处') === 'tech' &&
  DP.byDept('县统计局综合股') === 'data' &&
  DP.byDept('县信访局') === 'govOffice' &&
  DP.byDept('县退役军人事务局') === 'mca');
const mergedGenSrc = ['L0-config/econ.js','L0-config/panel.js','L0-config/salary.js',
  'L2-services/entry.js','L2-services/office.js','L2-services/postpath.js',
  'L2-services/matter-core.js','L5-content/names.js','L5-content/orgs.js',
  'L5-content/lines/foundation-lines.js']
  .map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
check('生成源无旧合并部门名', !/工业和信息化[局厅部]|工信[局厅部]|市场监督管理局|市场监督管理总局|商务[局厅部]|医疗保障局|医保局|教育[局厅]|教育部(?!门)|教育和体育局|教育和体育工作部|(?<!和)体育[局厅]|(?<!数据)统计[局厅]|国家统计局|数据局|科学技术[局厅部]|知识产权局|信访局|机关事务管理局|退役军人事务[局厅部]|林业局|林草局|自然资源和规划局|发展和改革局|卫生健康局|金融监督管理局|国有资产监督管理委员会/.test(mergedGenSrc));
check('机构真源教体口径', (() => { const src = fs.readFileSync(
  path.join(root, 'L0-config/institutions.js'), 'utf8');
  return src.includes("edu: row('教体局','教育和体育工作委员会','教育和体育工作委员会')") &&
    !src.includes('教育和体育局'); })());
check('生成源无旧合并线ID', !/['"](miit|samr|commerce|medins)['"]/.test(mergedGenSrc));

/* 全屏新UI漏改防回归：旧级联层/原生壳/重复页头不得复活 */
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const bootSrc = fs.readFileSync(path.join(root, 'boot.js'), 'utf8');
const mainJava = fs.readFileSync(path.join(root,
  'platform/android/app/src/main/java/com/wanglu/shitu/MainActivity.java'), 'utf8');
check('季节底色奶油焦糖', /body\[data-season\]\s*\{\s*--paper:\s*#FDF8EE;?\s*\}/.test(css));
check('身份卡无旧绿渐变/倾斜印', !/#0b332c|linear-gradient\(150deg|rotate\(3deg\)/.test(css));
check('底栏子tab无旧橄榄灰', !/#9a967f|#6b6a5c|#e4c4bc/i.test(css));
check('A层标题卡距360/400档', /\.workspace-title\s*\{\s*font-size:\s*23px;?\s*\}/.test(css) &&
  /@media \(max-width:380px\)\s*\{\s*\.card\s*\{\s*padding:\s*11px 12px;?\s*\}/.test(css));
check('单页头齿轮同行', /\.app-brand,\s*\.app-date,\s*\.settings-label\s*\{\s*display:\s*none;?\s*\}/.test(css) &&
  /\.settings-btn\s*\{\s*position:\s*fixed/.test(css));
check('事件页无额度头/待办重复', !/function slotsBar|wrap\.appendChild\(slotsBar/.test(ev) &&
  !/亲办还剩.*自动处置/.test(app));
check('可见旧词清零', !/精力有限|地方盘子、部门名册与关键人物|foldCard\('关键人物'|精力旺/.test(app));
check('原生壳白黑底', /PAPER_LIGHT = 0xFFFFFFFF/.test(mainJava) &&
  /PAPER_DARK = 0xFF111111/.test(mainJava) && !/0xFFF3EFE6|宣纸底色/.test(mainJava));
check('启动主题色白底', /theme-color" content="#ffffff"/.test(indexHtml) &&
  !/#F8F6F1|#FFF8E6|#E0C68A/i.test(bootSrc + app));
check('未定义钩子类补齐', ['.st-subtitle','.btn-note','.member-favor-n','.promo-ttl','.doc-to']
  .every(x => css.includes(x)));


/* ---- 一方错人级真实落岗矩阵（2026-12-21）：
 * 候选只走 PP.sysCandidate / PP.candidate 生成，落岗只走
 * OF.apply，落岗后跑月度供给建座位档案/班子，再抽取视图
 * seatPeopleGroups / localDeptLeadersCard 与 panel 名册核三页。
 * 不注入 s.post、不造合成班子。主席席位（lv13）与总理同为
 * 正国级：先落总理，再等主席空缺轮次进同级调动池落岗。 */
(function realLandingMatrix() {
  const ST2 = require(path.join(root, '_dev/_loadall'))();
  const E = ST2.rt.engine, PP = ST2.svc.postpath, OF = ST2.svc.offers,
    PN2 = ST2.svc.panel;
  function groupsOf(s) {
    return new Function('S', 'core2', 'ledgerVal', 'cleanVisible', 'ST',
      extract(app, 'seatPeopleGroups') + ';return seatPeopleGroups;')(
      s, () => s.core2, () => 50, x => String(x || ''), ST2)();
  }
  function deptCardOf(s) {
    const n = new Function('S', 'h', 'core2', 'cleanVisible', 'ST',
      extract(app, 'localDeptLeadersCard') +
      ';return localDeptLeadersCard;')(
      s, fakeH, () => s.core2, x => String(x || ''), ST2)();
    return nodeText(n);
  }
  function base() {
    const s = E.newRun(61120); ST2.svc.entry.accept(s);
    s.name = '王小明'; return s;
  }
  function sysC(band, lv, pred) {
    const e = ST2.cfg.posts.sysPosts(band, lv).filter(pred)[0];
    return e && PP.sysCandidate(base(),
      ST2.svc.rng.at(123, 'x' + band + lv + e.dept + e.title),
      { band, lv, entry: e });
  }
  function cand(o) {
    return PP.candidate(base(), ST2.svc.rng.at(456, JSON.stringify(o)), o);
  }
  const SEATS = [];
  function S(label, c, promote) { SEATS.push({ label, c, promote }); }
  S('镇书记', sysC('town', 4, e => /委员会/.test(e.dept) && e.kind === 'chief'));
  S('镇长', sysC('town', 4, e => /人民政府/.test(e.dept) && e.kind === 'chief'));
  S('镇副书记', sysC('town', 3, e => /副书记/.test(e.title)));
  S('镇纪委书记', sysC('town', 3, e => /纪律检查/.test(e.dept)));
  S('镇组织委员', sysC('town', 3, e => /组织委员/.test(e.title)));
  S('镇统战委员', sysC('town', 3, e => /统战委员/.test(e.title)));
  S('镇派出所所长', sysC('town', 3, e => /派出所/.test(e.dept)));
  S('镇中心科员', cand({ band: 'town', lv: 1, kind: 'staff', title: '科员', sys: 'gov', dept: '镇农业农村服务中心' }));
  S('镇政府科员', cand({ band: 'town', lv: 1, kind: 'staff', title: '科员', sys: 'gov', dept: '镇人民政府' }));
  S('街道工委书记', cand({ band: 'county', lv: 4, kind: 'chief', title: '工委书记', sys: 'party', dept: '望岳街道工委会' }));
  S('街道办事处主任', cand({ band: 'county', lv: 4, kind: 'chief', title: '办事处主任', sys: 'gov', dept: '望岳街道办事处' }));
  S('街道工委副书记', cand({ band: 'county', lv: 3, kind: 'deputy', title: '工委副书记', sys: 'party', dept: '望岳街道工委会' }));
  S('街道纪工委书记', cand({ band: 'county', lv: 3, kind: 'chief', title: '纪工委书记', sys: 'disc', dept: '望岳街道工委会纪工委' }));
  S('街道民大工委主任', cand({ band: 'county', lv: 3, kind: 'chief', title: '民大工委主任', sys: 'peoplecongress', dept: '望岳街道民大工委' }));
  S('街道副主任', cand({ band: 'county', lv: 3, kind: 'deputy', title: '副主任', sys: 'gov', dept: '望岳街道办事处' }));
  S('街道科员', cand({ band: 'county', lv: 1, kind: 'staff', title: '科员', sys: 'gov', dept: '望岳街道办事处' }));
  S('街道工委科员', cand({ band: 'county', lv: 1, kind: 'staff', title: '科员', sys: 'party', dept: '望岳街道工委会' }));
  S('县委书记', sysC('county', 6, e => /县委员会|县委$/.test(e.dept) && e.kind === 'chief'));
  S('县长', cand({ band: 'county', lv: 6, kind: 'chief', title: '县长', sys: 'gov', dept: '县人民政府' }));
  S('县委副书记兼政法委书记', sysC('county', 5, e => /政法/.test(e.dept + e.title)));
  S('县组织部长', sysC('county', 5, e => /组织部/.test(e.dept) && e.kind === 'chief'));
  S('县宣传部长', sysC('county', 5, e => /宣传部/.test(e.dept) && e.kind === 'chief'));
  S('县统战部长', sysC('county', 5, e => /统一战线/.test(e.dept) && e.kind === 'chief'));
  S('县纪委书记', sysC('county', 5, e => /纪律检查/.test(e.dept) && e.kind === 'chief'));
  S('常务副县长', cand({ band: 'county', lv: 5, kind: 'exec', title: '常务副县长', sys: 'gov', dept: '县人民政府', standing: true }));
  S('常委副县长', cand({ band: 'county', lv: 5, kind: 'deputy', title: '副县长', sys: 'gov', dept: '县人民政府', cmtKeep: true }));
  S('副县长兼公安局长', cand({ band: 'county', lv: 5, kind: 'chief', title: '副县长', sys: 'police', dept: '县公安局' }));
  S('副县长', cand({ band: 'county', lv: 5, kind: 'deputy', title: '副县长', sys: 'gov', dept: '县人民政府' }));
  S('县委办公室主任', sysC('county', 4, e => /县委办公室/.test(e.dept) && e.kind === 'chief'));
  S('县政府办公室主任', cand({ band: 'county', lv: 4, kind: 'chief', title: '主任', sys: 'gov', dept: '县政府办公室' }));
  S('县财政局长', cand({ band: 'county', lv: 4, kind: 'chief', title: '局长', sys: 'gov', dept: '县财政局' }));
  S('县财政副局长', cand({ band: 'county', lv: 3, kind: 'deputy', title: '副局长', sys: 'gov', dept: '县财政局' }));
  S('县财政科员', cand({ band: 'county', lv: 1, kind: 'staff', title: '科员', sys: 'gov', dept: '县财政局' }));
  S('县教体局长', cand({ band: 'county', lv: 4, kind: 'chief', title: '局长', sys: 'gov', dept: '县教育体育局' }));
  S('县法院院长', sysC('county', 5, e => /人民法院/.test(e.dept) && e.kind === 'chief'));
  S('县法院副院长', cand({ band: 'county', lv: 4, kind: 'deputy', title: '副院长', sys: 'court', dept: '县人民法院' }));
  S('县检察长', sysC('county', 5, e => /人民检察院/.test(e.dept) && e.kind === 'chief'));
  S('县民大副主任', cand({ band: 'county', lv: 5, kind: 'deputy', title: '副主任', sys: 'peoplecongress', dept: '县民大常委会' }));
  S('市委书记', sysC('city', 8, e => /市委员会|市委$/.test(e.dept) && e.kind === 'chief'));
  S('市长', cand({ band: 'city', lv: 8, kind: 'chief', title: '市长', sys: 'gov', dept: '市人民政府' }));
  S('市组织部长', sysC('city', 7, e => /组织部/.test(e.dept) && e.kind === 'chief'));
  S('市委秘书长', sysC('city', 7, e => /秘书长/.test(e.title) && /市委/.test(e.dept)));
  S('市委副秘书长兼办公室主任', sysC('city', 6, e => /市委办公室/.test(e.dept) && e.kind === 'chief'));
  S('市政府秘书长兼办公室主任', cand({ band: 'city', lv: 6, kind: 'chief', title: '秘书长兼办公室主任', sys: 'gov', dept: '市人民政府' }));
  S('常务副市长', cand({ band: 'city', lv: 7, kind: 'exec', title: '常务副市长', sys: 'gov', dept: '市人民政府', standing: true }));
  S('副市长', cand({ band: 'city', lv: 7, kind: 'deputy', title: '副市长', sys: 'gov', dept: '市人民政府' }));
  S('副市长兼公安局长', cand({ band: 'city', lv: 7, kind: 'chief', title: '副市长', sys: 'police', dept: '市公安局' }));
  S('市法院院长', sysC('city', 7, e => /人民法院/.test(e.dept) && e.kind === 'chief'));
  S('市财政局长', cand({ band: 'city', lv: 6, kind: 'chief', title: '局长', sys: 'gov', dept: '市财政局' }));
  S('高配常委县委书记', sysC('city', 7, e => e.highConfig && e.highConfig.seat === 'standing'));
  S('高配副市长县委书记', sysC('city', 7, e => e.highConfig && e.highConfig.seat === 'deputy'));
  S('省委书记', sysC('province', 10, e => /省委员会|省委$/.test(e.dept) && e.kind === 'chief'));
  S('省长', cand({ band: 'province', lv: 10, kind: 'chief', title: '省长', sys: 'gov', dept: '省人民政府' }));
  S('省委秘书长', sysC('province', 9, e => /秘书长/.test(e.title) && /省委/.test(e.dept)));
  S('省政府秘书长', cand({ band: 'province', lv: 9, kind: 'chief', title: '秘书长', sys: 'gov', dept: '省人民政府' }));
  S('省政府副秘书长兼办公厅主任', cand({ band: 'province', lv: 8, kind: 'chief', title: '副秘书长兼办公厅主任', sys: 'gov', dept: '省政府办公厅' }));
  S('省财政厅长', cand({ band: 'province', lv: 8, kind: 'chief', title: '厅长', sys: 'gov', dept: '省财政厅' }));
  S('省教工委主任', cand({ band: 'province', lv: 8, kind: 'chief', title: '主任', sys: 'gov', dept: '省教育和体育工作委员会' }));
  S('高配常委市委书记', sysC('province', 9, e => e.highConfig && e.highConfig.seat === 'standing'));
  S('总理', sysC('central', 12, e => /政务院/.test(e.dept) && /总理/.test(e.title) && !/副/.test(e.title)), true);
  S('副总理1', sysC('central', 11, e => /副总理/.test(e.title) && e.seatNo === 1), true);
  S('副总理4', sysC('central', 11, e => /副总理/.test(e.title) && e.seatNo === 4), true);
  S('中央组织部长', sysC('central', 11, e => /组织部/.test(e.dept) && e.kind === 'chief'), true);
  S('中央政法委书记', sysC('central', 11, e => /政法/.test(e.dept)), true);
  S('民大主任', sysC('central', 12, e => /民众代表大会|民大常委会/.test(e.dept) && e.kind === 'chief'), true);
  S('民大副主任', sysC('central', 11, e => /民众代表大会|民大常委会/.test(e.dept) && e.kind === 'deputy'), true);
  S('中央纪委书记', sysC('central', 12, e => /纪律检查/.test(e.dept) && e.kind === 'chief'), true);
  S('监察院院长', sysC('central', 11, e => /监察院/.test(e.dept) && e.kind === 'chief'), true);
  S('公安部长', sysC('central', 11, e => /公安部/.test(e.dept)), true);
  S('政务院秘书长', sysC('central', 11, e => /政务院办公厅/.test(e.dept)), true);
  S('最高法院院长', sysC('central', 11, e => /人民法院/.test(e.dept) && e.kind === 'chief'), true);
  S('财政部长', cand({ band: 'central', lv: 10, kind: 'chief', title: '部长', sys: 'gov', dept: '财政部' }));
  S('中央教工委主任', cand({ band: 'central', lv: 10, kind: 'chief', title: '主任', sys: 'gov', dept: '教育和体育工作委员会' }));
  S('财政部司长', cand({ band: 'central', lv: 8, kind: 'inner', title: '司长', sys: 'gov', dept: '财政部' }));
  S('财政部科员', cand({ band: 'central', lv: 1, kind: 'staff', title: '科员', sys: 'gov', dept: '财政部' }));
  S('主席', 'chairman-vacancy');

  const byLabel = {};
  let landed = 0, bad = [];
  function landInto(s, c, promote, type) {
    s.lv = type === 'demote' ? c.lv + 1 : promote ? c.lv - 1 : c.lv;
    s.pendingOffer = { type: type || (promote ? 'promote' : 'rotate'),
      list: [JSON.parse(JSON.stringify(c))] };
    const r = OF.apply(s, 0);
    if (r) ST2.svc.gen.monthly(s);
    return r;
  }
  SEATS.forEach(seat => {
    if (!seat.c) { bad.push(seat.label + '无候选'); return; }
    const s = base();
    if (seat.c === 'chairman-vacancy') {
      /* 主席真实路径：总理（lv12）任上等主席空缺轮次（约15%），
       * 主席进同级调动池后择岗落岗，不绕空缺门、不注入岗位。 */
      const prem = sysC('central', 12, e => /政务院/.test(e.dept) &&
        /总理/.test(e.title) && !/副/.test(e.title));
      if (!landInto(s, prem, true)) {
        bad.push(seat.label + '前置总理落岗失败:' + OF.lastError); return;
      }
      let list = null, idx = -1;
      for (let y = s.date.y; y < s.date.y + 40 && idx < 0; y++) {
        s.date.y = y;
        list = OF.centralTransfer(s, 'rotate');
        idx = list.findIndex(c => c.lv === 13);
      }
      if (idx < 0) { bad.push(seat.label + '40年无空缺轮次'); return; }
      s.pendingOffer = { type: 'rotate', list };
      if (!OF.apply(s, idx)) {
        bad.push(seat.label + '落岗失败:' + OF.lastError); return;
      }
      ST2.svc.gen.monthly(s);
    } else if (!landInto(s, seat.c, seat.promote)) {
      bad.push(seat.label + '落岗失败:' + OF.lastError); return;
    }
    landed++;
    const g = groupsOf(s), dc = deptCardOf(s), sys = PN2.systemRoster(s);
    const peopleText = g.map(x => x.title + ':' + x.members.map(m =>
      m.name + '/' + m.title + '/' + (m.portfolio || '')).join(',')).join(' || ');
    const regionText = sys.systems.map(x => x.name + '=' + x.head.name +
      '·' + x.head.title + '[' + x.depts.map(d =>
        d.dept + ':' + d.chief.name + '·' + d.chief.title).join(',') + ']')
      .join(' ; ');
    const all = peopleText + ' || ' + dc + ' || ' + regionText;
    const reds = [];
    sys.systems.forEach(x => {
      if (x.head.isPlayer) reds.push(x.name + '头');
      x.depts.forEach(d => { if (d.chief.isPlayer) reds.push(d.dept); });
    });
    byLabel[seat.label] = { s, g, dc, sys, all, reds, peopleText, regionText };
    /* 通用不变量：本人名三页一致、无旧合并部门名、无分管分管、
     * 人物组内不重卡、地区红标不超过书记兼民大主任两处。 */
    g.forEach(x => {
      const seen = {};
      x.members.forEach(m => {
        if (m.isPlayer && m.name !== '王小明')
          bad.push(seat.label + '人物玩家名' + m.name);
        if (!m.isPlayer && m.name === '王小明')
          bad.push(seat.label + '人物非玩家同名' + m.title);
        const k = m.name + '|' + m.title;
        if (seen[k]) bad.push(seat.label + '人物重卡' + k);
        seen[k] = 1;
      });
    });
    sys.systems.forEach(x => {
      if (x.head.isPlayer && x.head.name !== '王小明')
        bad.push(seat.label + '地区头玩家名' + x.head.name);
      if (!x.head.isPlayer && x.head.name === '王小明')
        bad.push(seat.label + '地区头非玩家同名' + x.name);
      x.depts.forEach(d => {
        if (d.chief.isPlayer && d.chief.name !== '王小明')
          bad.push(seat.label + '地区部门玩家名' + d.dept + d.chief.name);
        if (!d.chief.isPlayer && d.chief.name === '王小明')
          bad.push(seat.label + '地区部门非玩家同名' + d.dept);
      });
    });
    if ((dc.match(/王小明/g) || []).length > 1)
      bad.push(seat.label + '部门玩家名多处');
    if (/（你）/.test(dc) && !dc.includes('王小明（你）'))
      bad.push(seat.label + '部门玩家名');
    if ((dc.match(/（你）/g) || []).length > 1)
      bad.push(seat.label + '部门两个你');
    if (/工信|商务局|商务厅|商务部|市监(?!察)|医保局|教育局|教育厅|教育部|教育和体育局/.test(all))
      bad.push(seat.label + '旧合并名');
    if (/分管分管/.test(all)) bad.push(seat.label + '分管分管');
    if (reds.length > 3) bad.push(seat.label + '红标过多' + reds.join(','));
    if (!g.length) bad.push(seat.label + '人物为空');
  });
  check('真实落岗矩阵' + SEATS.length + '座位全落岗', landed === SEATS.length);
  check('真实落岗三页不变量', bad.length === 0);
  if (bad.length) console.log('  矩阵问题: ' + bad.join('；'));

  function deptChiefOf(label, lineId) {
    const seat = byLabel[label]; if (!seat) return null;
    for (const sys of seat.sys.systems)
      for (const d of sys.depts) if (d.lineId === lineId) return d.chief;
    return null;
  }
  function headOf(label, key) {
    const seat = byLabel[label];
    const sys = seat && seat.sys.systems.filter(x => x.key === key)[0];
    return sys && sys.head;
  }
  /* 分管领导不冒充部门正职 */
  const countyHeadName = headOf('县委书记', 'gov').name;
  check('县长不兼发改财政', deptChiefOf('县委书记', 'dev').name !== countyHeadName &&
    deptChiefOf('县委书记', 'fin').name !== countyHeadName);
  const standingVice = byLabel['县委书记'].g[0].members
    .filter(m => /常委副职/.test(m.portfolio || ''))[0];
  check('常委副县长不兼五局长', ['tech', 'housing', 'transport', 'natres', 'mee']
    .every(id => deptChiefOf('县委书记', id).name !== standingVice.name));
  const orgName = deptChiefOf('县委书记', 'org').name;
  const propName = deptChiefOf('县委书记', 'prop').name;
  const polaffName = deptChiefOf('县委书记', 'polaff').name;
  check('组织宣传政法不冒充局长',
    deptChiefOf('县委书记', 'hrss').name !== orgName &&
    deptChiefOf('县委书记', 'culture').name !== propName &&
    deptChiefOf('县委书记', 'pub').name !== polaffName &&
    deptChiefOf('县委书记', 'justice').name !== polaffName);
  /* 法检民大监察内设不全红 */
  check('法院院长只红法院头', byLabel['县法院院长'].reds.length === 1);
  check('检察长只红检察院头', byLabel['县检察长'].reds.length === 1);
  check('民大主任只红民大头', byLabel['民大主任'].reds.length === 1);
  check('监察院院长只红监察院头', byLabel['监察院院长'].reds.length === 1);
  /* 地方委员会部门列表含纪委行（wang 2026-12-22 截图），
   * 书记兼监察院院长同一人；玩家任纪委书记两处同标。 */
  check('县委员会部门含纪委行同监察院头',
    /纪律检查委员会:([^·|]+)·书记兼监察院院长/.test(
      byLabel['县财政局长'].regionText) &&
    byLabel['县财政局长'].regionText.match(
      /纪律检查委员会:([^·|]+)·/)[1] ===
      headOf('县财政局长', 'superv').name);
  check('县纪委书记纪委行与监察院头同标',
    byLabel['县纪委书记'].reds.length === 2 &&
    byLabel['县纪委书记'].reds.some(r => /纪律检查委员会/.test(r)) &&
    byLabel['县纪委书记'].reds.some(r => /监察院头/.test(r)));
  /* 无班子座位书记兼民大主任同人 */
  check('无班子书记兼民大主任同人',
    headOf('县财政局长', 'committee').name ===
    headOf('县财政局长', 'npc').name);
  /* 市委书记部门页是委员会系统 */
  check('市委书记部门页委员会系统',
    /市委员会 \| 王小明（你）/.test(byLabel['市委书记'].dc) &&
    !/人民政府/.test(byLabel['市委书记'].dc));
  /* 街道不错位 */
  check('街道主任红标办事处头', byLabel['街道办事处主任'].reds.length === 1 &&
    /办事处头/.test(byLabel['街道办事处主任'].reds[0]));
  check('街道部门不挂县政府', !/县人民政府/.test(byLabel['街道办事处主任'].dc) &&
    !/县人民政府/.test(byLabel['街道副主任'].dc));
  check('街道科员最高领导非县长', !/县长/.test(byLabel['街道科员'].dc) &&
    /办事处 \| .+ \| 主任 · 部门最高领导/.test(byLabel['街道科员'].dc));
  check('街道地区无县级系统', byLabel['街道办事处主任'].sys.systems.length === 3 &&
    !/县委员会|县人民政府|人民法院/.test(byLabel['街道办事处主任'].regionText));
  /* 公安兼任人物有政府班子 */
  check('副县长兼公安局长政府班子+副手',
    byLabel['副县长兼公安局长'].g.map(x => x.title).join(',') ===
    '政府班子,部门副手');
  check('公安部长政府班子+副手',
    byLabel['公安部长'].g.map(x => x.title).join(',') ===
    '政府班子,部门副手');
  /* 乡镇地区不是县级换皮 */
  check('乡镇地区三系统无县级局院', byLabel['镇书记'].sys.systems.length === 3 &&
    !/财政局|公安局|人民法院|人民检察院|监察院/.test(byLabel['镇书记'].regionText) &&
    !/镇镇/.test(byLabel['镇书记'].regionText));
  check('乡镇人物组名镇委员会', byLabel['镇书记'].g[0].title === '镇委员会');
  /* 乡镇地区构成按 F5/F7（wang 2026-12-22 定） */
  const townRegion = byLabel['镇书记'].regionText;
  check('乡镇委员会兼任席位一人一行',
    /副书记兼政法委员/.test(townRegion) &&
    (townRegion.match(/组织委员兼宣传委员/g) || []).length === 1 &&
    !/·组织委员,|·宣传委员,/.test(townRegion) &&
    /统战委员兼武装部长/.test(townRegion) &&
    /纪委:.+·书记兼监察室主任/.test(townRegion));
  check('乡镇政府四办两中心执法队派出所',
    ['经济发展办公室', '社会事务办公室', '综合事务办公室',
     '平安建设办公室', '便民服务中心', '农业农村服务中心',
     '综合行政执法队'].every(u => townRegion.includes(u)) &&
    /派出所:.+·所长（派出）/.test(townRegion) &&
    !/综合办公室|财政所|社会事务服务中心|人民法庭|检察室/.test(townRegion));
  check('乡镇副镇长带分管民代会主席团只显头',
    /副镇长（分管经济发展、农业农村）/.test(townRegion) &&
    /副镇长（分管社会事务、便民服务）/.test(townRegion) &&
    /民代会主席团=王小明·主席\[\]/.test(townRegion) &&
    !/主席团办公室/.test(townRegion));
  /* 街道维持代码现状（wang 2026-12-22 定）：三内设行+副主任3名 */
  const streetRegion = byLabel['街道办事处主任'].regionText;
  check('街道维持代码构成',
    ['综合办公室', '社区服务中心', '综合行政执法队']
      .every(u => streetRegion.includes(u)) &&
    (streetRegion.match(/·副主任/g) || []).length === 3);
  /* 高配 */
  check('高配常委地区红标+部门县委员会+副手县长',
    byLabel['高配常委县委书记'].reds.length === 1 &&
    /县委员会 \| 王小明（你）/.test(byLabel['高配常委县委书记'].dc) &&
    /县长/.test(byLabel['高配常委县委书记'].peopleText));
  check('高配副市长政府班子+副手县长',
    byLabel['高配副市长县委书记'].g[0].title === '政府班子' &&
    /县长/.test(byLabel['高配副市长县委书记'].peopleText) &&
    byLabel['高配副市长县委书记'].reds.length === 1);
  /* 秘书长副手称谓 */
  check('市委秘书长副手办公室副主任',
    /市委办公室副主任/.test(byLabel['市委秘书长'].peopleText));
  check('省委秘书长副手办公厅副主任',
    /省委办公厅副主任/.test(byLabel['省委秘书长'].peopleText));
  check('省政府秘书长副手副秘书长',
    /部门副手:[^|]*副秘书长/.test(byLabel['省政府秘书长'].peopleText));
  check('政务院秘书长副手副秘书长且办公室不红',
    /部门副手:[^|]*副秘书长/.test(byLabel['政务院秘书长'].peopleText) &&
    byLabel['政务院秘书长'].reds.length === 0);
  /* 中央 */
  check('中央委员会正职称主席', headOf('总理', 'committee').title === '主席');
  /* 主席本人三页（总理→主席同班子换座位，旧席须换继任者） */
  const chair = byLabel['主席'];
  const chairPremier = chair.g[0].members[1];
  check('主席人物政议局15人本人居首总理继任者',
    chair.g.length === 1 && chair.g[0].title === '政议局成员' &&
    chair.g[0].members.length === 15 &&
    chair.g[0].members[0].isPlayer &&
    chair.g[0].members[0].title === '中央委员会主席' &&
    chairPremier.title === '政议局常委兼总理' &&
    chairPremier.name !== '王小明' && !chairPremier.isPlayer &&
    chair.g[0].members.filter(m => m.name === '王小明').length === 1);
  check('主席人物常委委员标签分开',
    chair.g[0].members.slice(1, 5).every(m => m.relLabel === '常委') &&
    chair.g[0].members.slice(5).every(m => m.relLabel === '委员'));
  check('主席部门系统领导全员含总理继任者',
    chair.dc.includes('中央委员会 | 王小明（你） | 中央委员会主席') &&
    chair.dc.includes(chairPremier.name + ' | 政议局常委兼总理 · 系统领导') &&
    (chair.dc.match(/中央委员会 \|/g) || []).length === 15);
  check('主席地区只红委员会头政务院头继任者',
    chair.reds.length === 1 && chair.reds[0] === '中央委员会头' &&
    headOf('主席', 'gov').name === chairPremier.name &&
    headOf('主席', 'gov').title === '总理' &&
    !headOf('主席', 'gov').isPlayer);
  check('中央监察院头院长非纪委书记纪委行单列',
    headOf('主席', 'superv').name !==
      chair.sys.systems[0].depts.filter(d =>
        d.dept === '中央纪律检查委员会')[0].chief.name &&
    /中央纪律检查委员会:.+·书记/.test(chair.regionText));
  check('中央纪委书记地区红标纪委行',
    byLabel['中央纪委书记'].reds.length === 1 &&
    byLabel['中央纪委书记'].reds[0] === '中央纪律检查委员会');
  const vp4Gov = byLabel['副总理4'].g.filter(x => x.title === '政府班子')[0];
  check('副总理部门排序不挪玩家',
    vp4Gov.members.findIndex(m => m.isPlayer) === 4 &&
    byLabel['副总理4'].dc.indexOf('王小明（你）') >
    byLabel['副总理4'].dc.indexOf('副总理 · 系统领导'));
  const finLeader = byLabel['财政部长'].g[0].members[0];
  check('财政部长领导分管副总理', finLeader.title === '副总理' &&
    finLeader.name === PN2.centralViceFor(byLabel['财政部长'].s, 'fin').name &&
    byLabel['财政部长'].dc.includes(finLeader.name + ' | 副总理 · 分管领导'));
  /* 副总理分管映射（wang 2026-12-22 定）：24 政府部门显式落口，
   * 公安直系总理、办公厅直系秘书长、烟草归农业口 vp3。 */
  const centralS = byLabel['财政部长'].s;
  const viceRole = line => PN2.centralViceFor(centralS, line).role;
  check('中央24部门分管落口',
    ['dev', 'fin', 'fsr', 'tax', 'mem', 'audit']
      .every(l => viceRole(l) === 'vp1') &&
    ['tech', 'power', 'data', 'housing', 'transport']
      .every(l => viceRole(l) === 'vp2') &&
    ['agri', 'water', 'natres', 'mee', 'tobacco']
      .every(l => viceRole(l) === 'vp3') &&
    ['edu', 'culture', 'health', 'hrss', 'mca', 'justice']
      .every(l => viceRole(l) === 'vp4'));
  check('公安直系总理办公厅直系秘书长',
    PN2.centralViceFor(centralS, 'pub').title === '总理' &&
    viceRole('pub') === 'premier' &&
    PN2.centralViceFor(centralS, 'govOffice').title === '政务院秘书长' &&
    viceRole('govOffice') === 'govSecGen' &&
    PN2.centralViceFor(byLabel['公安部长'].s, 'pub').name !== '王小明');
  /* 乡镇中心科员同一人一卡 */
  const centerDc = byLabel['镇中心科员'].dc;
  const centerChief = centerDc.match(/服务中心 \| ([^ |]+) \|/)[1];
  check('乡镇中心科员主任一卡',
    centerDc.split(centerChief).length - 1 === 1);
  /* 教体口径 */
  check('县教体局长地区教体局',
    /教体局:王小明·局长/.test(byLabel['县教体局长'].regionText));
  check('省教工委主任地区称谓',
    /教育和体育工作委员会:王小明·主任/.test(byLabel['省教工委主任'].regionText));

  /* 调动后旧班子/旧正职不残留 */
  (function transfer() {
    const s = base();
    const sec = SEATS.filter(x => x.label === '县委书记')[0].c;
    landInto(s, sec, false);
    const court = SEATS.filter(x => x.label === '县法院院长')[0].c;
    const ok = landInto(s, court, false, 'demote');
    const sys = PN2.systemRoster(s);
    const reds = [];
    sys.systems.forEach(x => {
      if (x.head.isPlayer) reds.push(x.name);
      x.depts.forEach(d => { if (d.chief.isPlayer) reds.push(d.dept); });
    });
    check('调动书记转法院旧红标清零', !!ok && reds.length === 1 &&
      /人民法院/.test(reds[0]) &&
      sys.systems[0].head.name === sys.systems[2].head.name &&
      !sys.systems[0].head.isPlayer);
    const s2 = base();
    landInto(s2, SEATS.filter(x => x.label === '县财政局长')[0].c, false);
    landInto(s2, SEATS.filter(x => x.label === '县财政副局长')[0].c, false);
    const roster = PN2.deptRoster(s2);
    check('调离正职旧名册你换继任者', !roster.chief.isPlayer &&
      roster.chief.name !== '王小明');
  })();
  /* 旧存档纠名按身份不按下标 */
  (function oldSave() {
    const seat = byLabel['县财政局长'];
    const s = seat.s;
    const gov = s.systemRoster.systems.filter(x => x.key === 'gov')[0];
    gov.depts.forEach(d => { d.chief = { name: '旧' + d.lineId, title: '旧称' }; });
    gov.depts.reverse();
    gov.depts.splice(0, 3);
    const after = PN2.systemRoster(s).systems
      .filter(x => x.key === 'gov')[0];
    const fin = after.depts.filter(d => d.lineId === 'fin')[0];
    const dev = after.depts.filter(d => d.lineId === 'dev')[0];
    check('旧档地区名册按条线纠名不串人',
      fin.chief.name === '王小明' && dev.chief.name === '旧dev' &&
      /局长$/.test(fin.chief.title));
  })();
})();

console.log(fail ? 'FAILURES: ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
