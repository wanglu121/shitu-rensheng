/* ============================================================================
 * _dev/varianttest.js —— 「等级 × 系统口 × 座位」三维变体机制回归
 * 用法：node _dev/varianttest.js
 * ----------------------------------------------------------------------------
 * 用户 2026-11-10：「既要考虑等级还要考虑具体角色」「纵横交叉」。
 * 同一件事（卖地 / 部门预算）在不同格位必须做不同的内容，且
 * 政府主官 / 部门主官 / 委员会主管 / 法检监主官 / 常务副 / 分管副 /
 * 委员会专职副 / 民大常委会专职副 各自取得到自己的那一段。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, T = ST.svc.template, P = ST.cfg.posts;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
function state(title, deptName, kind, lv) {
  return { lv: lv === undefined ? 6 : lv, seed: 12345, post: { title, deptName, kind, band: 'county' } };
}

/* ---- 1. 键解析 ---- */
ok('拆键 M@gov.head', JSON.stringify(T.splitVariantKey('M@gov.head')) ===
  JSON.stringify({ role: 'M', sys: 'gov', seat: 'head', key: 'M@gov.head' }));
ok('拆键 M@gov', T.splitVariantKey('M@gov').sys === 'gov' && T.splitVariantKey('M@gov').seat === null);
ok('拆键 C 无系统口', T.splitVariantKey('C').sys === null && T.splitVariantKey('C').role === 'C');

/* ---- 2. 系统口分类（单一真源 = posts.sysOf + poolClassOf）---- */
const sysCases = [
  ['县长', '随云县人民政府', 'chief', 'M', 'gov', 'head'],
  ['局长', '随云县教育局', 'chief', 'M', 'gov', 'dept'],
  ['书记', '随云县委', 'chair', 'P', 'party', 'head'],
  ['副书记', '随云县委', 'deputy', 'D', 'party', 'head'],
  ['主任', '随云县民众代表大会常务委员会', 'chief', 'M', 'npc', 'head'],
  ['副主任', '随云县民众代表大会常务委员会', 'deputy', 'D', 'npc', 'head'],
  ['院长', '随云县人民法院', 'chief', 'M', 'legal', 'head'],
  ['检察长', '随云县人民检察院', 'chief', 'M', 'legal', 'head'],
  ['副县长', '随云县人民政府', 'deputy', 'D', 'gov', 'head'],
  ['常务副县长', '随云县人民政府', 'exec', 'E', 'gov', 'head'],
  ['副局长', '随云县教育局', 'deputy', 'D', 'gov', 'dept'],
  ['科员', '随云县教育局', 'staff', 'C', 'gov', 'staff'],
  ['主任科员', '随云县教育局', 'staff', 'C', 'gov', 'staff'],
  ['科长', '随云县教育局', 'inner', 'C', 'gov', 'inner'],
  ['副科长', '随云县教育局', 'deputy', 'D', 'gov', 'inner'],
  ['处长', '随云县教育局', 'inner', 'C', 'gov', 'inner']
];
sysCases.forEach(([t, d, k, role, sys, seat]) => {
  const s = state(t, d, k);
  ok('分类 ' + t, I.roleOf(s) === role && I.sysClsOf(s) === sys && I.seatOf(s) === seat,
    I.roleOf(s) + '/' + I.sysClsOf(s) + '/' + I.seatOf(s));
});

/* ---- 3. 逐级退回：精确 → 系统口 → 通用 ---- */
const VO = (title, phase) => ({
  phase: phase || 3, size: 1.0, title, body: '正文 ' + title,
  slots: {}, opts: [
    { tier: 'great', mods: {}, decide: 'accomplish', text: '核清合法条件后完成本期办理' },
    { tier: 'good', mods: {}, decide: 'tradeoff', text: '先办已核清部分，其余另列补证期限' },
    { tier: 'poor', mods: {}, decide: 'improper', text: '隐去未核条件，虚报整体完成' }
  ]
});
const demo = {
  id: 'demo.M3.a', line: 'xsys', cluster: 'office_affairs', source: 'own',
  phase: 3, size: 1.0, scope: 'external',
  variants: {
    'M@gov.head': VO('政府主官拍板'),
    'M@gov': VO('部门主官提需求'),
    'M@legal': VO('法检监主官'),
    'M@npc': VO('民大主官'),
    'M': VO('通用正职'),
    'P@party': VO('委员会主管'),
    'E@gov.head': VO('政府常务副', 5),
    'D@gov.head': VO('政府分管副', 4),
    'D@party': VO('委员会专职副', 4),
    'D@npc': VO('民大专职副', 4),
    'C': VO('下属成员', 1)
  }
};
const expect = [
  ['县长', '随云县人民政府', 'chief', '政府主官拍板'],
  ['局长', '随云县教育局', 'chief', '部门主官提需求'],
  ['院长', '随云县人民法院', 'chief', '法检监主官'],
  ['主任', '随云县民众代表大会常务委员会', 'chief', '民大主官'],
  ['书记', '随云县委', 'chair', '委员会主管'],
  ['副书记', '随云县委', 'deputy', '委员会专职副'],
  ['副主任', '随云县民众代表大会常务委员会', 'deputy', '民大专职副'],
  ['常务副县长', '随云县人民政府', 'exec', '政府常务副'],
  ['副县长', '随云县人民政府', 'deputy', '政府分管副'],
  ['副局长', '随云县教育局', 'deputy', '通用正职'],  /* D@gov.dept 未给 → 退回 D? 见下 */
  ['科员', '随云县教育局', 'staff', '下属成员']
];
/* 注意：D 没有通用键，D@gov.dept 未定义 → variantFor 返回 null（该玩家看不到），
 * 这正是「缺池静默」要被 check 抓住的情形。这里改用带 D 通用键的第二个模板验回落。 */
const demo2 = Object.assign({}, demo, {
  id: 'demo.M3.b',
  variants: Object.assign({}, demo.variants, { 'D': VO('通用分管副', 4) })
});
expect.forEach(([t, d, k, want]) => {
  const s = state(t, d, k);
  const v = I.variantOf(demo2, s);
  const got = v ? v.title : 'null';
  const real = (t === '副局长') ? '通用分管副' : want;
  ok('变体 ' + t + ' → ' + real, got === real, got);
});

/* ---- 4. 未覆盖的格位必须返回 null（不串味），且 check 能报出来 ---- */
const sChief = state('书记', '随云县委', 'chair');
ok('缺 P@party 时委员会主管看不到',
  I.variantOf(Object.assign({}, demo, { variants: { 'M@gov.head': VO('仅政府主官') } }), sChief) === null);
ok('校验：非法系统口', T.check(Object.assign({}, demo, {
  variants: { 'M@unknown': VO('x') }
})).some(x => /系统口非法/.test(x)));
ok('校验：非法座位', T.check(Object.assign({}, demo, {
  variants: { 'M@gov.noseat': VO('x') }
})).some(x => /座位非法/.test(x)));
ok('校验：座位缺系统口', T.check(Object.assign({}, demo, {
  variants: { 'M@.head': VO('x') }
})).some(x => /写了座位却没写系统口/.test(x)));
ok('校验：C 变体 S>=1.5', T.check(Object.assign({}, demo, {
  variants: { 'C': { phase: 1, size: 1.5, title: 'x', body: 'y', slots: {}, opts: [{ tier: 'great', text: 'a' }, { tier: 'poor', text: 'b' }, { tier: 'pass', text: 'c' }] } }
})).some(x => /S≥1.5 挂在科员格/.test(x)));
ok('校验：全局合法模板无错误', T.check(demo2).length === 0, T.check(demo2).join('|'));

/* ---- 5. build / slotVals 按生效变体渲染，且两者一致 ---- */
const sHead = state('县长', '随云县人民政府', 'chief');
const sDept = state('局长', '随云县教育局', 'chief');
const b1 = I.build(demo2, sHead, 'u1'), b2 = I.build(demo2, sDept, 'u1');
ok('build 政府主官拿到自己的标题', b1.title === '政府主官拍板', b1.title);
ok('build 部门主官拿到自己的标题', b2.title === '部门主官提需求', b2.title);
ok('build 相位取变体自己的值', I.build(demo2, state('副县长', '随云县人民政府', 'deputy'), 'u2').phase === 4);
ok('slotVals 与 build 一致', JSON.stringify(I.slotVals(demo2, sHead, 'u1')) === JSON.stringify(b1.values));

/* ---- 6. pickable 按三维过闸 ---- */
const pool = [demo2];
ok('pickable 政府主官可见', I.pickable(sHead, pool).length === 1);
ok('pickable 部门主官可见', I.pickable(sDept, pool).length === 1);
ok('pickable 科员因 lv 闸门可能不可见（C 相位 1 在 lv6 允许）', I.pickable(state('科员', '随云县教育局', 'staff', 6), pool).length === 1);
const onlyHead = Object.assign({}, demo, { variants: { 'M@gov.head': VO('仅主官') } });
ok('pickable 部门主官看不到只给 head 的卡', I.pickable(sDept, [onlyHead]).length === 0);

/* ---- 7. 统计按变体实际服务格位计 ---- */
const st = T.stats([demo2]);
ok('stats 计入 P 格', st.byRole.P === 1, JSON.stringify(st.byRole));
ok('stats 计入系统口细分', st.bySysCls.gov >= 3, JSON.stringify(st.bySysCls));

console.log('\nvarianttest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
