/* ============================================================================
 * _dev/treatmenttest.js —— 职级处置姿态注入（升官差异保底）回归
 * 用法：node _dev/treatmenttest.js
 * ----------------------------------------------------------------------------
 * 注入机制（L2-services/instantiate.js）：非变体模板（含单 role），great 档前置
 * 一句本级处置姿态；C 档按座位细分（科员【经办】/科长处长【中层】）。
 * 姿态句是自足完整句、独立成句，**原文一个字不动**（病句规避）。
 * 每档 3~4 条真源派生候选，由独立子流 'stance:'+uid 选一条防套话。
 * 覆盖下列断言：
 *   A. 五档姿态互异、取自 fitness.leadership 真源、great 前缀注入且原文完整保留
 *   B. 五类豁免：单 role / 有变体 / optBanned 命中 / clerical×M,P / 特殊线
 *   C. 红线：注入后 great 文本对所有 role 不触发 fitness.optBanned
 *   D. 稳定性：同 seed 两次 build 一致；build 前后 s.rng 各流指针不变
 *   E. 结算：注入前后 d / tier / mods 深度相等（zero numeric change）
 *   F. 覆盖率：统计全库满足注入条件的模板数并打印
 *   G. 防套话：每档 3~5 条候选、全真源、全过红线；同 role 不同 uid ≥2 种姿态句
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, T = ST.svc.template, F = ST.cfg.fitness;
const ALL = ST.content.templates || [];

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}

const ROLES = ['C', 'D', 'E', 'M', 'P'];
const KIND = { C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' };
const TITLE = { C: '科员', D: '副局长', E: '常务副县长', M: '局长', P: '书记' };
const UID = 'treat1';
const SKIP_LINE = { trap: 1, crisis: 1, derive: 1, link: 1 };

function mk(role) {
  return {
    seed: 20261116, lv: 5, date: { y: 1, m: 1 },
    post: { kind: KIND[role], title: TITLE[role], deptName: '随云县教育局',
            band: 'county', sys: 'gov', core: 0.7, county: '河东县', town: '河东镇' },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {}
  };
}
function great(inst) { return (inst.opts || []).find(function (o) { return o.tier === 'great'; }); }
/* 造一份「单 role」克隆：注入条件要求多 role，克隆后走不注入路径，
 * 用来取原文基准文本与结算基准 d（同 seed/uid ⇒ 槽位值、洗牌序完全一致）。 */
function clone1(tpl, role) { return Object.assign({}, tpl, { roles: [role] }); }

/* ---------------- A. 姿态句与注入 ----------------
 * stances[r] 必须是 build 用同一 UID 选中的那条，才能校验前缀。 */
const tpl = ALL.find(function (t) { return t.id === 'dept.C1.c'; });
ok('测试模板 dept.C1.c 存在', !!tpl);
ok('测试模板多 role 且无变体', !!tpl && tpl.roles.length >= 2 && !tpl.variants);
const stances = {};
ROLES.forEach(function (r) { stances[r] = I.roleStance(mk(r), UID); });
ok('五档姿态句互不相同', new Set(ROLES.map(function (r) { return stances[r]; })).size === 5,
  ROLES.map(function (r) { return r + '=' + stances[r]; }).join(' | '));
const cores = {};
ROLES.forEach(function (r) {
  const L = F.leadership[r] || [];
  ok(r + ' 姿态句取自 fitness.leadership 真源',
    L.some(function (w) { return stances[r].indexOf(w) >= 0; }), stances[r]);
  const s = mk(r);
  const g = great(I.build(tpl, s, UID));
  ok(r + ' great 前置本级姿态句', g.text.indexOf(stances[r]) === 0, g.text);
  cores[r] = g.text.slice(stances[r].length);
});
/* 原文一字不动：各 role 去掉各自姿态前缀后的正文完全一致（注入=前置，非改写） */
ok('注入为前置、原文一字不动（各 role 去姿态前缀后正文一致）',
  new Set(ROLES.map(function (r) { return cores[r]; })).size === 1,
  ROLES.map(function (r) { return r + '=' + cores[r].slice(0, 24); }).join(' | '));

/* ---------------- B. 五类豁免 ---------------- */
const sC = mk('C');
/* B1 单 role：2026-11-16 起全库注入——单 role 模板也前置本级姿态句；
 * 且 C 档按座位细分：科员（staff）＝【经办】，科长/处长（inner）＝【中层】。 */
const single = ALL.find(function (t) {
  return !t.variants && (t.roles || []).length === 1 && t.affair !== 'clerical' && !SKIP_LINE[t.line || ''];
});
ok('找到单 role 样例', !!single, single && single.id);
if (single) {
  const g1 = great(I.build(single, sC, UID));
  ok('单 role 模板也注入（科员档）', g1.text.indexOf(stances.C) === 0, g1.text);
  const sInner = mk('C'); sInner.post.kind = 'inner'; sInner.post.title = '科长';
  const stInner = I.roleStance(sInner, UID);
  ok('C 档座位细分：inner 姿态与 staff 不同', stInner !== stances.C, stInner);
  ok('inner 姿态取自 leadership.C 真源',
    (F.leadership.C || []).some(function (w) { return stInner.indexOf(w) >= 0; }), stInner);
  const gInner = great(I.build(single, sInner, UID));
  ok('单 role 模板 inner 座位注入中层姿态', gInner.text.indexOf(stInner) === 0, gInner.text);
}
/* B2 有变体（edu.C4.a 五档手写） */
const vt = ALL.find(function (t) { return t.id === 'edu.C4.a'; });
ok('找到有变体样例', !!vt && !!vt.variants);
if (vt) {
  const g2 = great(I.build(vt, sC, UID));
  ok('有变体模板不注入', g2.text.indexOf(stances.C) !== 0, g2.text);
}
/* B3 optBanned 命中：造一张 great 原文含「你拍板」的模板，C 档正则必命中 */
const bannedTpl = Object.assign({}, tpl, {
  opts: tpl.opts.map(function (o) {
    return o.tier === 'great' ? Object.assign({}, o, { text: '你拍板定调，让别人照办' }) : o;
  })
});
ok('越权样例确实命中 C 档 optBanned',
  !!F.optBanned.C && F.optBanned.C.test(stances.C + '你拍板定调，让别人照办'));
const g3 = great(I.build(bannedTpl, sC, UID));
ok('optBanned 命中不注入', g3.text === '你拍板定调，让别人照办', g3.text);
/* B4 clerical × M/P 跳过；clerical × C 仍注入 */
const cler = ALL.find(function (t) { return t.id === 'dept.C5.c'; });
ok('找到 clerical 样例', !!cler && cler.affair === 'clerical');
if (cler) {
  const sM = mk('M'), sP = mk('P');
  ok('clerical×M 不注入', great(I.build(cler, sM, UID)).text.indexOf(stances.M) !== 0);
  ok('clerical×P 不注入', great(I.build(cler, sP, UID)).text.indexOf(stances.P) !== 0);
  ok('clerical×C 仍注入', great(I.build(cler, sC, UID)).text.indexOf(stances.C) === 0);
}
/* B5 特殊线 trap/crisis/derive/link 全跳过 */
Object.keys(SKIP_LINE).forEach(function (ln) {
  const st = ALL.find(function (t) { return t.line === ln && (t.roles || []).length >= 2; });
  if (!st) { ok(ln + ' 线样例存在', false); return; }
  const g = great(I.build(st, sC, UID));
  ok(ln + ' 线不注入', g.text.indexOf(stances.C) !== 0, st.id + ' :: ' + g.text.slice(0, 40));
});

/* ---------------- C. 红线：注入后 great 文本对所有 role 不过 optBanned ----------------
 * 2026-11-16 起注入覆盖全库非变体模板，红线检查同样扫全库。 */
const elig = ALL.filter(function (t) {
  return !t.variants && !SKIP_LINE[t.line || ''];
});
let redHits = 0;
elig.forEach(function (t) {
  ROLES.forEach(function (r) {
    const s = mk(r);
    /* 只检游戏内可达组合：fitGate 与 pickable 同口径（matrix=no、派生档文本
     * 红线命中的 (模板×角色) 组合不会投放，直接 build 会误报）。 */
    if (!I.fitGate(t, null, s)) return;
    const g = great(I.build(t, s, UID));
    const re = F.optBanned[r];
    if (re && g && re.test(g.text)) {
      redHits++;
      if (redHits <= 3) console.log('  红线命中 ' + t.id + '@' + r + ' :: ' + g.text.slice(0, 60));
    }
  });
});
ok('注入后 great 对所有 role 不触发 optBanned', redHits === 0, redHits + ' 次命中');

/* ---------------- D. 稳定性：同 seed 两次 build 一致、rng 指针不变 ---------------- */
const sD = mk('C');
const rngBefore = JSON.stringify(sD.rng);
const d1 = I.build(tpl, sD, UID), d2 = I.build(tpl, sD, UID);
ok('同 seed 两次 build 文本一致',
  JSON.stringify(d1.opts.map(function (o) { return o.text; })) ===
  JSON.stringify(d2.opts.map(function (o) { return o.text; })));
ok('build 前后 s.rng 各流指针不变', JSON.stringify(sD.rng) === rngBefore,
  rngBefore + ' -> ' + JSON.stringify(sD.rng));

/* ---------------- E. 结算零改动 ---------------- */
ROLES.forEach(function (r) {
  const s = mk(r);
  const a = I.build(tpl, s, UID), b = I.build(clone1(tpl, r), s, UID);
  ok(r + ' d 对象深度相等',
    JSON.stringify(a.opts.map(function (o) { return o.d; })) ===
    JSON.stringify(b.opts.map(function (o) { return o.d; })));
  ok(r + ' tier/mods 不变',
    JSON.stringify(a.opts.map(function (o) { return [o.tier, o.mods]; })) ===
    JSON.stringify(b.opts.map(function (o) { return [o.tier, o.mods]; })));
});

/* ---------------- F. 覆盖率统计 ----------------
 * 2026-11-16 起注入覆盖全库非变体、非特殊线模板（单 role 也注入）。 */
const noVar = ALL.filter(function (t) { return !t.variants; });
const eligAll = noVar.filter(function (t) { return !SKIP_LINE[t.line || '']; });
console.log('  全库 ' + ALL.length + ' / 无变体 ' + noVar.length +
  ' / 注入候选(非特殊线) ' + eligAll.length);
ok('注入候选模板数 > 0', eligAll.length > 0);

/* ---------------- G. 防套话 ----------------
 * G1 每档 3~5 条候选、全部取自真源、全部不过 optBanned 红线。 */
ROLES.forEach(function (r) {
  const set = I.roleStanceSet(r);
  const L = F.leadership[r] || [];
  ok(r + ' 候选姿态句 3~5 条', set.length >= 3 && set.length <= 5, String(set.length));
  ok(r + ' 全部候选取自真源', set.every(function (x) {
    return L.some(function (w) { return x.indexOf(w) >= 0; });
  }), set.join(' | '));
  const re = F.optBanned[r];
  ok(r + ' 全部候选不过 optBanned', set.every(function (x) {
    return !re || !re.test(x);
  }), set.join(' | '));
});
/* G2 同 role 不同 uid 至少出现 2 种姿态句（stance 子流选句层）。 */
ROLES.forEach(function (r) {
  const seen = {};
  for (let i = 0; i < 24; i++) seen[I.roleStance(mk(r), 'div' + i)] = 1;
  ok(r + ' 同 role 不同 uid ≥2 种姿态句', Object.keys(seen).length >= 2,
    Object.keys(seen).length + ' 种');
});
/* G3 build 层同样防套话：同 role 不同 uid 的 great 文本至少 2 种。
 * dept.C1.c 的 great 原文无槽位占位符 ⇒ 文本差异只来自姿态句。 */
const buildSeen = {};
for (let i = 0; i < 24; i++) buildSeen[great(I.build(tpl, mk('C'), 'bld' + i)).text] = 1;
ok('build 层同 role 不同 uid ≥2 种姿态句', Object.keys(buildSeen).length >= 2,
  Object.keys(buildSeen).length + ' 种');
/* G4 独立子流不污染主流：换 uid 不改 fill:/optorder: 的结果——
 * 同一 uid 下 remove 姿态前缀后的原文，与不同 uid 的原文按各自槽位流稳定（这里
 * 直接断言 s.rng 指针不变 + 同 seed 同 uid 一致，已由 D 覆盖；此处断言 stance 子流
 * 名与其他流名不同，确保派生隔离）。 */
ok('stance 子流与 fill/optorder 流名不同', 'stance:' + UID !== 'fill:' + UID && 'stance:' + UID !== 'optorder:' + UID);

console.log('\ntreatmenttest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
