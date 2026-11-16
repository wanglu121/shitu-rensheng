/* 验证选项级 attr 正负双向生效（2026-11-16 用户裁定：僚属/人脉按事件性质增减，不由档位一刀切）
 * sub：体恤排班/替兄弟部门争取 → 正；卡压/推诿/不公/执纪 → 负
 * net：牵头解套/促成合作/逐家对口径 → 正；压文不签/推诿/空头表态 → 负；
 *      卖人情（灰色）→ 小幅正，风险由 poor/corrupt 基线承担
 * 期望值：+1 必须为正 / -1 必须为负 / 0 不检查 */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, I = ST.svc.inst;
const ALL = ST.content.templates || [];
const s = E.newRun(20261116, {});
s.lv = 5; s.date = { y: 1, m: 1 };
s.post = { band: 'county', kind: 'chief', title: '局长', deptName: '随云县教育局', sys: 'gov', core: 0.7, base: '局长', org: { band: 'county', top: '随云县教育局' } };

const CASES = [
  /* —— sub 正向 6 处 —— */
  ['gov.C1.c', 'good', '体恤排班', 1, 0], ['prop.E5.a', 'great', '合理排班', 1, 0],
  ['pub.D5.c', 'great', '体恤一线', 1, 0], ['gov.D1.b', 'great', '替三方拆卡', 1, 1],
  ['gov.E5.b', 'great', '替三部门协调', 1, 1], ['gov.E2.b', 'great', '促成两家合成', 1, 1],
  /* —— sub 负向 4 处（其中 4 处同标 net）—— */
  ['gov.E2.b', 'poor', '压下另一家方案', -1, -1], ['dev.D4.a', 'poor', '谁也不批推诿', -1, -1],
  ['gov.D1.b', 'poor', '转出去了事', -1, -1], ['gov.D5.a', 'poor', '看招呼分配(灰)', -1, 1],
  /* —— 上轮对照：对内执纪 6 处 —— */
  ['fin.P6.b', 'great', '清退津补贴', -1, 0], ['fin.M6.b', 'great', '债务问责', -1, 0],
  ['dept.P6.a', 'great', '处分', -1, 0], ['power.M6.a', 'great', '问责经办', -1, 0],
  ['polaff.M6.g', 'great', '停职调查', -1, 0], ['superv.P6.a', 'great', '政务处分', -1, 0],
  /* —— 本轮 net 新增 15 处 —— */
  ['office.M3.a', 'great', '定分止争', 0, 1], ['office.M3.a', 'poor', '不拍板两家怨', 0, -1],
  ['xsys.X1.c', 'great', '主动牵头', 0, 1], ['xsys.X1.c', 'poor', '压表不签', 0, -1],
  ['xsys.J2.c', 'great', '逐家对口径', 0, 1], ['xsys.J2.c', 'poor', '空头支持', 0, -1],
  ['dept.E3.a', 'poor', '压着不签', 0, -1],
  ['housing.E2.a', 'great', '联签共享', 0, 1], ['housing.E2.a', 'poor', '各干各的', 0, -1],
  ['commerce.M5.g', 'great', '专班联动', 0, 1], ['commerce.M5.g', 'poor', '推给企业', 0, -1],
  ['transport.M5.b', 'great', '拍板分责', 0, 1], ['transport.M5.b', 'pass', '能推多远推多远', 0, -1],
  ['polaff.C1.a', 'poor', '压着三家的事', 0, -1],
  ['hrss.E5.a', 'poor', '打招呼多分(灰)', 0, 1], ['samr.M6.a', 'poor', '改轻卖人情(灰)', 0, 1],
  /* —— 第五轮：僚属情节扩面（其他条线）—— */
  ['pub.P3.b', 'great', '合并先顾两套人马', 1, 0], ['pub.P3.b', 'poor', '挂牌了事不管排班', -1, 0],
  ['pub.D5.c', 'good', 'good档也保一线', 1, 0],
  ['pub.D6.c', 'great', '为连班民警调排班', 1, 0], ['pub.D6.c', 'poor', '让民警顶包糊督察', -1, 0],
  ['dev.P3.b', 'great', '替条线向上争取', 1, 0], ['proc.D2.a', 'great', '为办案组申请经费', 1, 0],
  ['org.C5.c', 'good', '名额轮流公示', 1, 0], ['org.C5.c', 'poor', '看打招呼分配', -1, 0],
  ['gov.E5.a', 'great', '先保工资与民生', 1, 0], ['transport.C5.b', 'great', '拒挪款申专项', 1, 0],
  ['drv2.D3.a', 'great', '报实情请协调', 1, 0], ['drv2.D3.a', 'poor', '逼科室编结论', -1, 0],
  ['edu.M6.a', 'poor', '免校长平舆情', -1, 0], ['prop.M3.a', 'poor', '甩锅给下面', -1, 0],
  ['fin.D6.c', 'poor', '压科里意见护脸面', -1, 0],
];

let bad = 0;
CASES.forEach(([id, tier, note, eSub, eNet]) => {
  const t = ALL.find(x => x.id === id);
  if (!t) { console.log('!! 找不到模板 ' + id); bad++; return; }
  const o = (t.opts || []).find(x => x.tier === tier);
  if (!o) { console.log('!! ' + id + ' 无 ' + tier + ' 档'); bad++; return; }
  const size = t.size || 1.0;
  const d = I.optDelta(s, tier, size, o.mods || {}, t, o.attr || null);
  const sub = d ? d.sub : NaN, net = d ? d.net : NaN;
  const fmt = v => isFinite(v) ? v.toFixed(2) : 'NaN';
  const tags = [];
  if (o.attr && o.attr.sub) tags.push('sub:' + o.attr.sub);
  if (o.attr && o.attr.net) tags.push('net:' + o.attr.net);
  console.log('[' + (tags.join(',') || '基线') + '] ' + id + '.' + tier.padEnd(5) + ' (' + note + ')'
    + '  size=' + size + '  →  sub=' + fmt(sub) + '  net=' + fmt(net));
  if (eSub > 0 && !(sub > 0)) { console.log('   ✗ 期望 sub>0'); bad++; }
  if (eSub < 0 && !(sub < 0)) { console.log('   ✗ 期望 sub<0'); bad++; }
  if (eNet > 0 && !(net > 0)) { console.log('   ✗ 期望 net>0'); bad++; }
  if (eNet < 0 && !(net < 0)) { console.log('   ✗ 期望 net<0'); bad++; }
});
/* edu.M6.b 变体族静态检查：5 个变体的 good/poor 都必须带同向 attr */
const eduM6b = ALL.find(x => x.id === 'edu.M6.b');
if (!eduM6b || !eduM6b.variants) { console.log('!! edu.M6.b 或其 variants 缺失'); bad++; }
else Object.keys(eduM6b.variants).forEach(k => {
  const opts = eduM6b.variants[k].opts || [];
  const g = opts.find(o => o.tier === 'good'), p = opts.find(o => o.tier === 'poor');
  const gOk = g && g.attr && g.attr.sub > 0, pOk = p && p.attr && p.attr.sub < 0;
  console.log('[变体' + k + '] edu.M6.b@' + k + '  good.attr=' + JSON.stringify(g && g.attr) + '  poor.attr=' + JSON.stringify(p && p.attr) + (gOk && pOk ? '  ✓' : '  ✗'));
  if (!gOk || !pOk) bad++;
});

console.log(bad ? '\nFAIL: ' + bad + ' 处不符合预期' : '\n全部符合预期 ✓');
process.exit(bad ? 1 : 0);
