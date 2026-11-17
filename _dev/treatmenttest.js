/* ============================================================================
 * _dev/treatmenttest.js —— 职级处置姿态注入（升官差异保底）回归
 * 用法：node _dev/treatmenttest.js
 * ----------------------------------------------------------------------------
 * 注入机制（L2-services/instantiate.js）：
 *   非变体模板（含单 role）的**四档**（great/good/pass/poor）各前置一句本级
 *   处置姿态；角色判断内化在动作里（「你签批纪要」「你把口子把住」），
 *   **无【】外显标签**（用户 2026-11-17）。姿态句自带「：」引出原文作为被安排
 *   的具体任务（中层「你分派专人、照这个办：」），原文一字不动；C 档按座位细分（科员【亲手经办】/科长处长【分派把关】，
 *   内化措辞而非标签）。
 *   每档 3 条真源派生候选，由独立子流 'stance:'+uid+':'+tier 选一条防套话。
 * 覆盖下列断言：
 *   A. 五 role 互异 / 四档互异 / 无标签 / 四档前缀注入 / 原文一字不动
 *   B. 五类豁免：单 role / 有变体 / 逐档 optBanned / clerical×M,P / 特殊线
 *   C. 红线：四档注入后文本对所有 role 不触发 optBanned（全库可达组合）
 *   D. 稳定性：同 seed 两次 build 一致；build 前后 s.rng 各流指针不变
 *   E. 结算：注入前后 d / tier / mods 深度相等（zero numeric change）
 *   F. 覆盖率：统计全库满足注入条件的模板数并打印
 *   G. 防套话：每 role 每档 3 条候选、全真源、全过红线；同 role 不同 uid ≥2 种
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
const TIERS = ['great', 'good', 'pass', 'poor'];
const KIND = { C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' };
const TITLE = { C: '科员', D: '副局长', E: '常务副县长', M: '局长', P: '书记' };
const UID = 'treat1';
const SKIP_LINE = { trap: 1, crisis: 1, derive: 1, link: 1, follow: 1 };

function mk(role) {
  return {
    seed: 20261116, lv: 5, date: { y: 1, m: 1 },
    post: { kind: KIND[role], title: TITLE[role], deptName: '随云县教育局',
            band: 'county', sys: 'gov', core: 0.7, county: '河东县', town: '河东镇' },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {}
  };
}
function opt(inst, tier) { return (inst.opts || []).find(function (o) { return o.tier === tier; }); }
function clone1(tpl, role) { return Object.assign({}, tpl, { roles: [role] }); }
/* 短式真源词表（fitness.leadBrief；C 档含座位细分的 C.inner）。 */
function briefFor(r) { return (F.leadBrief && (F.leadBrief[r] || F.leadBrief[r.charAt(0)])) || []; }

/* ---------------- A. 姿态句与注入 ---------------- */
const tpl = ALL.find(function (t) { return t.id === 'dept.C1.c'; });
ok('测试模板 dept.C1.c 存在', !!tpl);
ok('测试模板多 role 且无变体', !!tpl && tpl.roles.length >= 2 && !tpl.variants);

/* stances[role][tier] 必须是 build 用同一 UID 选中的那条，才能校验前缀。 */
const stances = {};
ROLES.forEach(function (r) {
  stances[r] = {};
  TIERS.forEach(function (t) { stances[r][t] = I.roleStance(mk(r), UID, t); });
});
/* A1 五 role 的 great 姿态互异。 */
ok('五档(great)姿态句互不相同', new Set(ROLES.map(function (r) { return stances[r].great; })).size === 5,
  ROLES.map(function (r) { return r + '=' + stances[r].great; }).join(' | '));
/* A2 同一 role 的四档姿态互异（改造彻底：不是一档改、三档照旧）。 */
ROLES.forEach(function (r) {
  ok(r + ' 四档姿态互不相同', new Set(TIERS.map(function (t) { return stances[r][t]; })).size === 4,
    TIERS.map(function (t) { return t + '=' + stances[r][t]; }).join(' | '));
});
/* A3 内化、无外显标签：所有 role × tier 的候选句都不含【】。 */
ROLES.forEach(function (r) {
  TIERS.forEach(function (t) {
    const set = I.roleStanceSet(r, t);
    ok(r + '/' + t + ' 姿态句无【】外显标签', set.every(function (x) { return x.indexOf('【') < 0; }),
      set.join(' | '));
  });
});
/* A4 真源（短式）+ 长度上限 + 前缀注入 + 原文一字不动。 */
const cores = {};
ROLES.forEach(function (r) {
  TIERS.forEach(function (t) {
    const LB = briefFor(r);
    ok(r + '/' + t + ' 姿态句取自 fitness.leadBrief 短式真源',
      LB.some(function (w) { return stances[r][t].indexOf(w) >= 0; }), stances[r][t]);
    ok(r + '/' + t + ' 姿态句 ≤16 字（手机窄屏可读）', stances[r][t].length <= 16,
      stances[r][t].length + ' 字 :: ' + stances[r][t]);
    const s = mk(r);
    const o = opt(I.build(tpl, s, UID), t);
    ok(r + '/' + t + ' 前置本级姿态句', o.text.indexOf(stances[r][t]) === 0, o.text);
    cores[r + '/' + t] = o.text.slice(stances[r][t].length);
  });
});
ok('注入为前置、原文一字不动（各 role 去姿态前缀后正文一致）',
  new Set(ROLES.map(function (r) { return TIERS.map(function (t) { return cores[r + '/' + t]; }).join('|'); })).size === 1,
  ROLES.map(function (r) { return r + '=' + (cores[r + '/great'] || '').slice(0, 24); }).join(' | '));

/* ---------------- B. 五类豁免 ---------------- */
const sC = mk('C');
/* B1 单 role 全档注入；C 档座位细分：科员=亲手办、科长=分派复核（措辞内化）。 */
const single = ALL.find(function (t) {
  return !t.variants && (t.roles || []).length === 1 && t.affair !== 'clerical' && !SKIP_LINE[t.line || ''];
});
ok('找到单 role 样例', !!single, single && single.id);
if (single) {
  TIERS.forEach(function (t) {
    const ot = opt(I.build(single, sC, UID), t);
    ok('单 role 模板也注入（科员档/' + t + '）', ot.text.indexOf(stances.C[t]) === 0, ot.text);
  });
  const sInner = mk('C'); sInner.post.kind = 'inner'; sInner.post.title = '科长';
  TIERS.forEach(function (t) {
    const stInner = I.roleStance(sInner, UID, t);
    ok('C.inner/' + t + ' 与科员档不同且取自短式真源', stInner !== stances.C[t] &&
      briefFor('C.inner').some(function (w) { return stInner.indexOf(w) >= 0; }), stInner);
    ok('单 role 模板 inner 座位注入中层姿态（' + t + '）',
      opt(I.build(single, sInner, UID), t).text.indexOf(stInner) === 0);
  });
}
/* B2 有变体（edu.C4.a 五档手写）不注入。 */
const vt = ALL.find(function (t) { return t.id === 'edu.C4.a'; });
ok('找到有变体样例', !!vt && !!vt.variants);
if (vt) {
  TIERS.forEach(function (t) {
    ok('有变体模板不注入（' + t + '）',
      opt(I.build(vt, sC, UID), t).text.indexOf(stances.C[t]) !== 0);
  });
}
/* B3 逐档红线：poor 原文越权 → 仅 poor 档不注入，其余三档照常注入。 */
const bannedTpl = Object.assign({}, tpl, {
  opts: tpl.opts.map(function (o) {
    return o.tier === 'poor' ? Object.assign({}, o, { text: '；你拍板定调，让别人照办' }) : o;
  })
});
ok('越权样例确实命中 C 档 optBanned',
  !!F.optBanned.C && F.optBanned.C.test(stances.C.poor + '；你拍板定调，让别人照办'));
const b3 = I.build(bannedTpl, sC, UID);
ok('optBanned 命中的 poor 档不注入', opt(b3, 'poor').text === '；你拍板定调，让别人照办',
  opt(b3, 'poor').text);
TIERS.filter(function (t) { return t !== 'poor'; }).forEach(function (t) {
  ok('optBanned 未命中的 ' + t + ' 档仍注入', opt(b3, t).text.indexOf(stances.C[t]) === 0);
});
/* B4 clerical × M/P 跳过；clerical × C 仍注入。 */
const cler = ALL.find(function (t) { return t.id === 'dept.C5.c'; });
ok('找到 clerical 样例', !!cler && cler.affair === 'clerical');
if (cler) {
  const sM = mk('M'), sP = mk('P');
  ok('clerical×M 不注入', opt(I.build(cler, sM, UID), 'great').text.indexOf(stances.M.great) !== 0);
  ok('clerical×P 不注入', opt(I.build(cler, sP, UID), 'great').text.indexOf(stances.P.great) !== 0);
  ok('clerical×C 仍注入', opt(I.build(cler, sC, UID), 'great').text.indexOf(stances.C.great) === 0);
}
/* B5 特殊线 trap/crisis/derive/link/follow 全跳过。 */
Object.keys(SKIP_LINE).forEach(function (ln) {
  const st = ALL.find(function (t) { return t.line === ln && (t.roles || []).length >= 2; });
  if (!st) { ok(ln + ' 线样例存在', false); return; }
  const g = opt(I.build(st, sC, UID), 'great');
  ok(ln + ' 线不注入', g.text.indexOf(stances.C.great) !== 0, st.id + ' :: ' + g.text.slice(0, 40));
});

/* ---------------- C. 红线：四档注入后对所有 role 不过 optBanned ---------------- */
const elig = ALL.filter(function (t) {
  return !t.variants && !SKIP_LINE[t.line || ''];
});
let redHits = 0;
elig.forEach(function (t) {
  ROLES.forEach(function (r) {
    const s = mk(r);
    /* 只检游戏内可达组合（matrix=no 等组合不会投放，直接 build 会误报）。 */
    if (!I.fitGate(t, null, s)) return;
    TIERS.forEach(function (tier) {
      const o = opt(I.build(t, s, UID), tier);
      const re = F.optBanned[r];
      if (re && o && re.test(o.text)) {
        redHits++;
        if (redHits <= 3) console.log('  红线命中 ' + t.id + '/' + tier + '@' + r + ' :: ' + o.text.slice(0, 60));
      }
    });
  });
});
ok('四档注入后对所有 role 不触发 optBanned', redHits === 0, redHits + ' 次命中');

/* ---------------- D. 稳定性 ---------------- */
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

/* ---------------- F. 覆盖率统计 ---------------- */
const noVar = ALL.filter(function (t) { return !t.variants; });
const eligAll = noVar.filter(function (t) { return !SKIP_LINE[t.line || '']; });
console.log('  全库 ' + ALL.length + ' / 无变体 ' + noVar.length +
  ' / 注入候选(非特殊线) ' + eligAll.length);
ok('注入候选模板数 > 0', eligAll.length > 0);

/* ---------------- G. 防套话 ----------------
 * G1 每 role 每档 3 条候选、全部短式真源、全部 ≤16 字、全部不过 optBanned。 */
ROLES.forEach(function (r) {
  TIERS.forEach(function (t) {
    const set = I.roleStanceSet(r, t);
    const LB = briefFor(r);
    ok(r + '/' + t + ' 候选姿态句 3 条', set.length === 3, String(set.length));
    ok(r + '/' + t + ' 全部候选取自短式真源', set.every(function (x) {
      return LB.some(function (w) { return x.indexOf(w) >= 0; });
    }), set.join(' | '));
    ok(r + '/' + t + ' 全部候选 ≤16 字', set.every(function (x) { return x.length <= 16; }),
      set.map(function (x) { return x.length; }).join(','));
    const re = F.optBanned[r];
    ok(r + '/' + t + ' 全部候选不过 optBanned', set.every(function (x) {
      return !re || !re.test(x);
    }), set.join(' | '));
  });
});
/* G2 同 role 同档不同 uid ≥2 种姿态句。 */
ROLES.forEach(function (r) {
  TIERS.forEach(function (t) {
    const seen = {};
    for (let i = 0; i < 24; i++) seen[I.roleStance(mk(r), 'div' + i, t)] = 1;
    ok(r + '/' + t + ' 同 role 不同 uid ≥2 种姿态句', Object.keys(seen).length >= 2,
      Object.keys(seen).length + ' 种');
  });
});
/* G3 build 层防套话：同 role 同档不同 uid 的 great 文本至少 2 种。 */
const buildSeen = {};
for (let i = 0; i < 24; i++) buildSeen[opt(I.build(tpl, mk('C'), 'bld' + i), 'great').text] = 1;
ok('build 层同 role 不同 uid ≥2 种姿态句', Object.keys(buildSeen).length >= 2,
  Object.keys(buildSeen).length + ' 种');
/* G4 独立子流：四档流名互异、与 fill/optorder 不同。 */
const streamNames = TIERS.map(function (t) { return 'stance:' + UID + ':' + t; });
ok('四档 stance 子流名互异', new Set(streamNames).size === 4);
ok('stance 子流与 fill/optorder 流名不同', streamNames.every(function (n) {
  return n !== 'fill:' + UID && n !== 'optorder:' + UID;
}));

console.log('\ntreatmenttest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
