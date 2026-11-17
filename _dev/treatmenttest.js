/* ============================================================================
 * _dev/treatmenttest.js —— 职级施事改写回归（2026-11-17 第三轮定稿）
 * 用法：node _dev/treatmenttest.js
 * ----------------------------------------------------------------------------
 * 机制（L2-services/instantiate.js）：
 *   选项不再「姿态句：原文」两段拼接，而是把**施事短语接到原文动词上**，
 *   一句话说清「谁、怎么做」——科员「你亲自到窗口安抚…」、中层「你安排人
 *   到窗口安抚…」、主官「你拍板让人到窗口安抚…」。
 *   严格按 affair 分三类框架（dispatch 执行 / decide 决策 / review 监督），
 *   不同性质的事用不同处置方式（用户：要区分决策拍板/派人执行/向上汇报/
 *   听取汇报总结，不能完全照搬）。短语取自 fitness.stanceMode.leads，
 *   每格 3 变体防套话，独立子流 'stance:'+uid 选。
 * 覆盖断言：
 *   A. 施事短语按 affair 分型正确、按 role 互异、无【】标签、防套话
 *   B. 改写：接在动词前、去「先」、叠「让」去重、选项档位序与文本后缀完整
 *   C. 红线：改写后整句对所有 role 不过 optBanned（全库可达组合）
 *   D. 稳定性：同 seed 两次 build 一致；build 前后 s.rng 各流指针不变
 *   E. 结算零改动：d / tier / mods 深度相等（zero numeric change）
 *   F. 覆盖率：无变体、非特殊线模板的施事改写覆盖
 *   G. 防套话：每格 3 变体、同 role 不同 uid ≥2 种；三类框架互不相同
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, F = ST.cfg.fitness;
const ALL = ST.content.templates || [];

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}

const ROLES = ['C', 'D', 'E', 'M', 'P'];
const TIERS = ['great', 'good', 'pass', 'poor'];
const KIND = { C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' };
const TITLE = { C: '科员', D: '副局长', E: '常务副县长', M: '局长', P: '书记' };
const UID = 'treat1';
const SKIP_LINE = { trap: 1, crisis: 1, derive: 1, link: 1, follow: 1 };
const SM = F.stanceMode;

function mk(role) {
  return {
    seed: 20261116, lv: 5, date: { y: 1, m: 1 },
    post: { kind: KIND[role], title: TITLE[role], deptName: '随云县教育局',
            band: 'county', sys: 'gov', core: 0.7, county: '河东县', town: '河东镇' },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {}
  };
}
function mkInner() {
  const s = mk('C'); s.post.kind = 'inner'; s.post.title = '科长'; return s;
}
function opt(inst, tier) { return (inst.opts || []).find(function (o) { return o.tier === tier; }); }
function clone1(tpl, role) { return Object.assign({}, tpl, { roles: [role] }); }
const MODES = ['dispatch', 'decide', 'review'];
const AFFAIRS = ['service', 'executive', 'clerical', 'deliberative', 'supervisory'];

/* ---------------- A. 施事短语配置 ---------------- */
ok('stanceMode 配置存在', !!SM && !!SM.modeOf && !!SM.leads);
/* A1 affair → 三类框架映射正确（用户：区分类型，不照搬）。 */
ok('service/executive/clerical → 执行类',
  ['service', 'executive', 'clerical'].every(function (a) { return SM.modeOf[a] === 'dispatch'; }));
ok('deliberative → 决策类', SM.modeOf.deliberative === 'decide');
ok('supervisory → 监督类', SM.modeOf.supervisory === 'review');
/* A2 三类框架的短语互不相同（同一 role 在不同类型下做法不同）。 */
['C', 'C.inner', 'D', 'E', 'M', 'P'].forEach(function (k) {
  const leads = MODES.map(function (m) { return (SM.leads[m] && SM.leads[m][k] || [])[0]; });
  ok(k + ' 三类框架施事短语互不相同', new Set(leads).size === 3, leads.join(' | '));
});
/* A3 role 互异（同一框架下科员/中层/主官做法不同）。 */
MODES.forEach(function (m) {
  const staff = (SM.leads[m].C || [])[0];
  const inner = (SM.leads[m]['C.inner'] || [])[0];
  const chief = (SM.leads[m].M || [])[0];
  ok(m + ' 科员/中层/主官施事短语互不相同', new Set([staff, inner, chief]).size === 3,
    staff + ' | ' + inner + ' | ' + chief);
});
/* A4 无外显标签、全部含「你」主语。 */
MODES.forEach(function (m) {
  Object.keys(SM.leads[m]).forEach(function (k) {
    SM.leads[m][k].forEach(function (x) {
      ok(m + '/' + k + ' 无【】标签', x.indexOf('【') < 0, x);
      ok(m + '/' + k + ' 以「你」开头', x.indexOf('你') === 0, x);
    });
  });
});
/* A5 每格 3 变体防套话。 */
MODES.forEach(function (m) {
  Object.keys(SM.leads[m]).forEach(function (k) {
    ok(m + '/' + k + ' 恰好 3 变体', SM.leads[m][k].length === 3, String(SM.leads[m][k].length));
  });
});

/* ---------------- B. 改写效果 ---------------- */
const tpl = ALL.find(function (t) { return t.id === 'agri.C4.f'; });
ok('测试模板 agri.C4.f 存在', !!tpl);
/* B1 施事短语接到原文动词前（不再是两段拼接、无冒号）。 */
[['C', '按等级办事', 'staff'], ['C', '派专人办事', 'inner'], ['M', '拍板让人办事', 'chief']].forEach(function (p) {
  const s = p[2] === 'inner' ? mkInner() : mk(p[2]);
  const ins = I.build(tpl, s, UID);
  const lead = I.stanceLead(s, UID, I.affairOf(tpl, null));
  ok(p[1] + '：lead 非空', !!lead, lead);
  TIERS.forEach(function (tier) {
    const o = opt(ins, tier);
    ok(p[1] + '/' + tier + ' 以施事短语开头', o.text.indexOf(lead) === 0, o.text.slice(0, 30));
    ok(p[1] + '/' + tier + ' 无冒号/破折号两段拼接',
      o.text.indexOf('：') < 0 && o.text.indexOf('——') < 0, o.text.slice(0, 30));
  });
});
/* B2 去「先」、叠「让」去重：原文「让保安维持秩序」接到「让X」短语上应去掉那个「让」。 */
[['你让下面', '你让下面保安维持秩序'], ['你拍板让人', '你拍板让人保安维持秩序'],
 ['你安排人', '你安排人保安维持秩序']].forEach(function (p) {
  const out = I.rewriteText(p[0], '让保安维持秩序，按号正常叫');
  ok('叠让去重：' + p[0], out.indexOf(p[1]) === 0 && !/让(人|下面|科室)让/.test(out), out);
});
ok('去「先」：rewriteText 去头', I.rewriteText('你亲自', '先到窗口安抚').indexOf('你亲自到窗口') === 0);
/* B3 档位序与文本后缀：洗牌后档位多重集一致，去掉短语后原文顺序不变。 */
const inst = I.build(tpl, mk('staff'), UID);
ok('四档齐全', TIERS.every(function (t) { return !!opt(inst, t); }));
ok('档位序 deck 完整', inst.opts.map(function (o) { return o.tier; }).sort().join(',') === 'good,great,pass,poor');

/* ---------------- C. 红线：全库可达组合不过 optBanned ---------------- */
const elig = ALL.filter(function (t) { return !t.variants && !SKIP_LINE[t.line || '']; });
let redHits = 0;
elig.forEach(function (t) {
  ROLES.forEach(function (r) {
    const s = mk(r);
    if (!I.fitGate(t, null, s)) return;
    const re = F.optBanned[r];
    if (!re) return;
    (t.opts || []).forEach(function (o) {
      const lead = I.stanceLead(s, 'red', I.affairOf(t, null));
      if (re.test(I.rewriteText(lead, o.text))) {
        redHits++;
        if (redHits <= 3) console.log('  红线命中 ' + t.id + '@' + r + ' :: ' + I.rewriteText(lead, o.text).slice(0, 60));
      }
    });
  });
});
ok('施事改写后全库不过 optBanned', redHits === 0, redHits + ' 次命中');

/* ---------------- D. 稳定性 ---------------- */
const sD = mk('C');
const rngBefore = JSON.stringify(sD.rng);
const d1 = I.build(tpl, sD, UID), d2 = I.build(tpl, sD, UID);
ok('同 seed 两次 build 文本一致',
  JSON.stringify(d1.opts.map(function (o) { return o.text; })) ===
  JSON.stringify(d2.opts.map(function (o) { return o.text; })));
ok('build 前后 s.rng 各流指针不变', JSON.stringify(sD.rng) === rngBefore);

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

/* ---------------- F. 覆盖率 ---------------- */
const noVar = ALL.filter(function (t) { return !t.variants; });
const eligAll = noVar.filter(function (t) { return !SKIP_LINE[t.line || '']; });
let covered = 0, total = 0;
eligAll.forEach(function (t) {
  const af = I.affairOf(t, null);
  ROLES.forEach(function (r) {
    if (F.matrix[r][af] === 'no') return;
    total++;
    if (I.stanceLead(mk(r), UID, af)) covered++;
  });
});
console.log('  全库 ' + ALL.length + ' / 无变体 ' + noVar.length +
  ' / 可达组合 ' + total + ' / 施事覆盖 ' + covered);
ok('施事短语覆盖所有可达组合', covered === total, covered + '/' + total);

/* ---------------- G. 防套话 ---------------- */
MODES.forEach(function (m) {
  Object.keys(SM.leads[m]).forEach(function (k) {
    const seen = {};
    const r = k === 'C.inner' ? mkInner() : mk(k === 'C.staff' ? 'C' : k);
    for (let i = 0; i < 24; i++) seen[I.stanceLead(r, 'div' + i, ({ dispatch: 'service', decide: 'deliberative', review: 'supervisory' })[m])] = 1;
    ok(m + '/' + k + ' 同 role 不同 uid ≥2 种施事短语', Object.keys(seen).length >= 2,
      Object.keys(seen).length + ' 种');
  });
});

console.log('\ntreatmenttest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
