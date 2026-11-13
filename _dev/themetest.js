/* ============================================================================
 * _dev/themetest.js —— 纵横交叉主题族端到端回归
 * 用法：node _dev/themetest.js
 * ----------------------------------------------------------------------------
 * 验证用户 2026-11-10 的核心诉求：
 *  ① 同一件事（卖地 / 部门预算）在不同格位做**不同内容**，不是一张卡复制多份；
 *  ② 科员／副科长／科长／分管副／局长／政府主官／委员会主管／
 *     法检监主官／民大主官／专职副 各自取得到自己那一段；
 *  ③ 内部事务／上级下发／民生诉求／跨部门是同一链条的不同环节（source 随变体变）；
 *  ④ 结算与显示读同一份生效模板（不出现「显示民生、结算上级」）；
 *  ⑤ 内容红线：无现实专名、无英文残留、无未声明占位符。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, T = ST.svc.template;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
function st(title, dept, kind, lv) {
  return { lv: lv === undefined ? 6 : lv, seed: 20261110,
    post: { title, deptName: dept, kind, band: 'county', org: { top: dept } } };
}

const THEMES = ['xsys.L3.a', 'xsys.B3.a'];
const tpls = THEMES.map(id => ST.content.templates.filter(t => t.id === id)[0]);

/* ---- ① 主题族确实加载、且是「一条模板多格位」而非多张卡 ---- */
tpls.forEach((t, idx) => {
  ok('主题族加载 ' + THEMES[idx], !!t && !!t.variants);
  ok('主题族变体 >= 10 ' + THEMES[idx], Object.keys(t.variants).length >= 10,
    Object.keys(t.variants).length);
  ok('主题族 check 无错 ' + THEMES[idx], T.check(t).length === 0, T.check(t).join('|'));
  ok('主题族标了 theme 元数据 ' + THEMES[idx], !!t.theme && !!t.theme.key);
});
/* 主题族是「一条主题 × 多格位变体」，不是按格位扩模板：
 * 5 条主题（卖地／部门预算／专题议事／督查检查／群众投诉）共只占 5 个 id。 */
ok('五条主题一共只占 5 个 id', ST.content.templates.filter(t => t.theme).length === 5,
   String(ST.content.templates.filter(t => t.theme).length));

/* ---- ② 用户点名的角色逐一对号入座 ---- */
const ROLES = [
  ['科员',       '随云县自然资源局', 'staff',  0, 'C@gov.staff'],
  ['主任科员',   '随云县自然资源局', 'staff',  1, 'C@gov.staff'],
  ['副科长',     '随云县自然资源局', 'deputy', 2, 'D@gov.inner'],
  ['科长',       '随云县自然资源局', 'inner',  3, 'C@gov.inner'],
  ['副局长',     '随云县自然资源局', 'deputy', 4, 'D@gov.dept'],
  ['局长',       '随云县自然资源局', 'chief',  5, 'M@gov.dept'],
  ['副县长',     '随云县人民政府',   'deputy', 6, 'D@gov.head'],
  ['常务副县长', '随云县人民政府',   'exec',   6, 'E'],
  ['县长',       '随云县人民政府',   'chief',  6, 'M@gov.head'],
  ['书记',       '随云县委',         'chair',  7, 'P@party'],
  ['副书记',     '随云县委',         'deputy', 7, 'D@party'],
  ['主任',       '随云县民众代表大会常务委员会', 'chief', 6, 'M@npc'],
  ['副主任',     '随云县民众代表大会常务委员会', 'deputy', 6, 'D@npc'],
  ['院长',       '随云县人民法院',   'chief',  6, 'M@legal'],
  ['副院长',     '随云县人民法院',   'deputy', 6, 'D']
];
const budget = tpls[1];
const wantBudget = {
  'C@gov.staff': '科员', 'D@gov.inner': '副科长', 'C@gov.inner': '科长',
  'D@gov.dept': '分管副局长', 'M@gov.dept': '局长', 'M@gov.head': '政府主官',
  'P@party': '委员会主管', 'M@npc': '民大主官', 'D@npc': '民大专职副',
  'M@legal': '法检监主官'
};
const titles = {};
ROLES.forEach(([title, dept, kind, lv, wantKey]) => {
  const s = st(title, dept, kind, lv);
  const v = I.variantOf(budget, s);
  const key = v ? (v.key || Object.keys(budget.variants).filter(k => budget.variants[k] === v)[0]) : 'null';
  ok('预算·' + title + ' → ' + wantKey, key === wantKey, key);
  if (v) titles[title] = v.title;
});

/* ---- ③ 同主题不同格位内容确实不同（纵横交叉，不是复制） ---- */
const uniq = new Set(Object.values(titles));
ok('预算主题至少 10 种不同事件文本', uniq.size >= 10, uniq.size + '/' + Object.keys(titles).length);
ok('科员与科长文本不同', titles['科员'] !== titles['科长'],
  titles['科员'] + ' vs ' + titles['科长']);
ok('副科长与局长文本不同', titles['副科长'] !== titles['局长']);
ok('政府主官与委员会主管文本不同', titles['县长'] !== titles['书记']);
ok('委员会主管与专职副文本不同', titles['书记'] !== titles['副书记']);

/* ---- ④ 来源随链条环节变化 ---- */
const srcOf = title => {
  const r = ROLES.filter(x => x[0] === title)[0];
  const s = st(r[0], r[1], r[2], r[3]);
  return I.build(budget, s, 'u1').source;
};
ok('科员环节 = 本线事务', srcOf('科员') === 'own', srcOf('科员'));
ok('科长环节 = 上级下发', srcOf('科长') === 'bureau', srcOf('科长'));
ok('民大专职副 = 民生诉求', srcOf('副主任') === 'people', srcOf('副主任'));
ok('分管副局长 = 跨部门', srcOf('副局长') === 'cross', srcOf('副局长'));
ok('局长环节 = 上级下发', srcOf('局长') === 'bureau', srcOf('局长'));
const srcSet = new Set(ROLES.map(r => {
  const s = st(r[0], r[1], r[2], r[3]);
  return I.build(budget, s, 'u2').source;
}));
ok('一条主题覆盖 4 类来源', srcSet.size === 4, [...srcSet].join(','));

/* ---- ⑤ 结算与显示同源（effectiveTpl）---- */
const sNpc = st('副主任', '随云县民众代表大会常务委员会', 'deputy', 6);
const inst = I.build(budget, sNpc, 'u3');
ok('实例 source = 民生诉求', inst.source === 'people', inst.source);
ok('实例标题来自 D@npc 变体', inst.title.indexOf('预算执行跟踪') >= 0, inst.title);
const eff = I.effectiveTpl(budget, sNpc);
ok('生效模板 source 与实例一致', eff.source === inst.source);
ok('生效模板 priority 与实例一致', eff.priority === inst.priority);
ok('slotVals 与 build 一致',
  JSON.stringify(I.slotVals(budget, sNpc, 'u3')) === JSON.stringify(inst.values));

/* ---- ⑥ 卖地主题同样逐格位有别 ---- */
const land = tpls[0];
const landSeen = {};
ROLES.forEach(([title, dept, kind, lv]) => {
  const s = st(title, dept, kind, lv);
  const v = I.variantOf(land, s);
  ok('卖地·' + title + ' 有专属段落', !!v, 'null');
  if (v) landSeen[title] = v.title;
});
ok('卖地主题至少 10 种不同文本', new Set(Object.values(landSeen)).size >= 10,
  new Set(Object.values(landSeen)).size);
ok('卖地：委员会主管不批钱批项', /不插手|不替|不直接批/.test(
  land.variants['P@party'].opts[0].text));
ok('卖地：法检监不介入个案', /个案不表态|不调处/.test(
  land.variants['M@legal'].opts[0].text));

/* ---- ⑦ 内容红线：英文残留 / 占位符 / 现实专名 ---- */
const FORBID = /人大|人大常委会|政协|国务院|省委|市委|县委|中共中央|习近平|中华人民共和国|工作组|派出所所长/;
tpls.forEach(t => {
  Object.keys(t.variants).forEach(k => {
    const v = t.variants[k];
    const all = [v.title, v.body].concat((v.opts || []).map(o => o.text)).join(' ');
    const eng = all.replace(/\{\w+\}/g, ' ').match(/[A-Za-z]{3,}/g);
    ok(t.id + '@' + k + ' 无英文', !eng, eng && eng.join(','));
    ok(t.id + '@' + k + ' 无红线专名', !FORBID.test(all), (all.match(FORBID) || [])[0]);
    const ph = [...all.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
    const miss = ph.filter(p => !Object.prototype.hasOwnProperty.call(v.slots || {}, p));
    ok(t.id + '@' + k + ' 占位符已声明', miss.length === 0, miss.join(','));
  });
});

/* ---- ⑧ 专题议事主题族：委员会系统领导 + 会议层级对等 + 四维组合 ---- */
const mt = ST.content.templates.filter(t => t.id === 'xsys.M3.a')[0];
ok('⑧ 议事主题族已加载且标了 affair', !!mt && mt.affair === 'deliberative');
const mtKeys = mt ? Object.keys(mt.variants) : [];
ok('⑧ 议事主题族覆盖 >=15 个格位', mtKeys.length >= 15, String(mtKeys.length));
['P@party', 'M@gov.head', 'E@gov.head', 'D@gov.dept', 'C@gov.staff'].forEach(k => {
  ok('⑧ 议事主题族含 ' + k, mtKeys.indexOf(k) >= 0);
});
/* 会议槽只生成本级会议名；文本不得写死省委/市委常委会 */
const mtText = mt ? JSON.stringify(mt.variants) : '';
ok('⑧ 议事主题族不写死上级会议', !/省委常委会|市委常委会|中央委员会/.test(mtText));
ok('⑧ 议事主题族用 meeting 槽', /"kind":"meeting"|kind: 'meeting'/.test(mtText));
ok('⑧ 委员会主管变体不批钱批项',
  /不插手|不批|不指定|不核定|不干预/.test(mt && mt.variants['P@party'].opts[0].text));
ok('⑧ 科员变体是备材料不是议事',
  mt && mt.variants['C@gov.staff'].affair === 'clerical' && /材料|附表/.test(mt.variants['C@gov.staff'].title));
/* 地方 × 会议 × 角色 端到端 */
const mtParty = { lv: 6, seed: 777, date: { y: 1, m: 1 }, worldAxis: { flavor: 'coastal' },
  post: { title: '书记', kind: 'chair', band: 'county', deptName: '河东县委', county: '河东县' } };
const mtGov = { lv: 6, seed: 777, date: { y: 1, m: 1 }, worldAxis: { flavor: 'plains' },
  post: { title: '县长', kind: 'chief', band: 'county', deptName: '河东县人民政府', county: '河东县' } };
ok('⑧ 委员会主管拿到本级常委会', /县委常委会/.test(I.build(mt, mtParty, 'm1').title));
ok('⑧ 政府主官拿到本级政府常务会', /政府常务会议/.test(I.build(mt, mtGov, 'm2').title));
ok('⑧ 两者不是同一段文字', I.build(mt, mtParty, 'm3').title !== I.build(mt, mtGov, 'm4').title);

console.log('\nthemetest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
