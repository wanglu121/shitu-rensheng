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
check('白底黑字红点缀变量', /--paper: #ffffff/.test(css) && /--ink: #111111/.test(css) && /--red: #e60012/.test(css));
check('选姓96换一换+自定义', /换一换/.test(app) && /customSurname|surnameInput|自定义/.test(app));
check('档案一行三入口直达', /arch-row3/.test(app) && /openCvSheet/.test(app) && /openDocsSheet/.test(app) && /openPunishRecords\(S\)/.test(app));
check('事件底部抽屉', /function openEventDrawer/.test(ev) && /form: 'half', className: 'ev-drawer'/.test(ev));
check('滑动处置接真实选项', /function wrapSwipe/.test(ev) && /dispositionEntry\(ev, 'right'\)/.test(ev) && /defer-observe/.test(ev));
check('会议必办突发简报不滑', /ev\.isMeeting \|\| ev\.required/.test(ev) && /ev\.incident \|\| ev\.briefing/.test(ev));
check('撤销快照且违规不给', /JSON\.stringify\(s\)/.test(ev) && /opt\.decide !== 'improper'/.test(ev) && /pendingOffer/.test(ev));
check('项目置顶+事件会议子tab', /projectStrip\(s\)/.test(ev) && /\['events', '事件'/.test(ev) && /\['meetings', '会议'/.test(ev));
check('必办CTA明示', /有必办须先定案/.test(app));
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
check('季节底色不回奶油', !/#f3efe6/i.test(css) && /body\[data-season\]\{--paper:#ffffff\}/.test(css));
check('身份卡无旧绿渐变/倾斜印', !/#0b332c|linear-gradient\(150deg|rotate\(3deg\)/.test(css));
check('底栏子tab无旧橄榄灰', !/#9a967f|#6b6a5c|#e4c4bc/i.test(css));
check('A层标题卡距360/400档', /\.workspace-title\{font-size:23px\}/.test(css) &&
  /@media \(max-width:380px\)\{\.card,\.inline-panel\{padding:11px 12px\}/.test(css));
check('单页头齿轮同行', /\.app-brand,\.app-date,\.settings-label\{display:none\}/.test(css) &&
  /\.settings-btn\{position:fixed/.test(css));
check('事件页无额度头/待办重复', !/function slotsBar|wrap\.appendChild\(slotsBar/.test(ev) &&
  !/亲办还剩.*自动处置/.test(app));
check('可见旧词清零', !/精力有限|地方盘子、部门名册与关键人物|foldCard\('关键人物'|精力旺/.test(app));
check('原生壳白黑底', /PAPER_LIGHT = 0xFFFFFFFF/.test(mainJava) &&
  /PAPER_DARK = 0xFF111111/.test(mainJava) && !/0xFFF3EFE6|宣纸底色/.test(mainJava));
check('启动主题色白底', /theme-color" content="#ffffff"/.test(indexHtml) &&
  !/#F8F6F1|#FFF8E6|#E0C68A/i.test(bootSrc + app));
check('未定义钩子类补齐', ['.st-subtitle','.btn-note','.member-favor-n','.promo-ttl','.doc-to']
  .every(x => css.includes(x)));

console.log(fail ? 'FAILURES: ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
