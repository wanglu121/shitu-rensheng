/* ============================================================================
 * _dev/corpuscheck.js —— 「级别×位置×角色」三维适配回归（2026-11-16）
 * 用法：node _dev/corpuscheck.js
 * ----------------------------------------------------------------------------
 * 对应用户原话三点要求：
 *   ① 通用性：roleAllows 开放后各岗位可推池显著扩大；matrix=no 永不可达；
 *   ② 专属性：全库非变体模板注入本级姿态（C 档分科员/中层）；count 槽随层级缩放；
 *   ③ 语料校验：不越级（bandFix 残留=0）、金额不越档、自下发=0、
 *      派生档 great 不含该角色越权动词（fitGate 红线）。
 * 另附 60 月抽卡仿真：跨级档构成占比受 DERIVED_W 约束、月供给不饿死。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, F = ST.cfg.fitness, P = ST.svc.pool;
const ALL = ST.content.templates || [];
const GB = ST.cfg.scale.levelBase.govInvest, PT = ST.cfg.scale.levelBase.petty;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}

/* ---------- 代表岗位 ---------- */
function mkPost(p, lv) { return { seed: 20261116, lv: lv || 5, date: { y: 1, m: 1 },
  attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
  panels: { budget: 40 }, pay: { region: 'T2' }, rng: {}, post: p }; }
const POSTS = [
  ['乡镇科员', { kind:'staff', title:'科员',  deptName:'澄江镇党政办',   band:'town',     sys:'gov', core:0.7, county:'随云县', town:'澄江镇' }],
  ['县直科员', { kind:'staff', title:'科员',  deptName:'随云县教育局',   band:'county',   sys:'gov', core:0.7, county:'随云县', city:'临水市', prov:'岳湾省', town:'澄江镇' }],
  ['县直科长', { kind:'inner', title:'科长',  deptName:'随云县教育局',   band:'county',   sys:'gov', core:0.7, county:'随云县', city:'临水市', prov:'岳湾省', town:'澄江镇' }],
  ['县局长',   { kind:'chief', title:'局长',  deptName:'随云县教育局',   band:'county',   sys:'gov', core:0.7, county:'随云县', city:'临水市', prov:'岳湾省' }],
  ['副县长',   { kind:'deputy',title:'副县长',deptName:'随云县人民政府', band:'county',   sys:'gov', core:1.0, county:'随云县', city:'临水市', prov:'岳湾省' }],
  ['县长',     { kind:'chair', title:'县长',  deptName:'随云县人民政府', band:'county',   sys:'gov', core:1.0, county:'随云县', city:'临水市', prov:'岳湾省' }],
  ['市直科长', { kind:'inner', title:'科长',  deptName:'临水市教育局',   band:'city',     sys:'gov', core:0.7, city:'临水市', prov:'岳湾省', county:'随云县' }],
  ['市局长',   { kind:'chief', title:'局长',  deptName:'临水市教育局',   band:'city',     sys:'gov', core:0.7, city:'临水市', prov:'岳湾省' }],
  ['市长',     { kind:'chair', title:'市长',  deptName:'临水市人民政府', band:'city',     sys:'gov', core:1.0, city:'临水市', prov:'岳湾省' }],
  ['省厅处长', { kind:'inner', title:'处长',  deptName:'岳湾省教育厅',   band:'province', sys:'gov', core:0.7, prov:'岳湾省', city:'临水市', county:'随云县' }],
  ['省厅长',   { kind:'chief', title:'厅长',  deptName:'岳湾省教育厅',   band:'province', sys:'gov', core:0.7, prov:'岳湾省' }],
  ['省长',     { kind:'chair', title:'省长',  deptName:'岳湾省人民政府', band:'province', sys:'gov', core:1.0, prov:'岳湾省' }],
  ['部委司长', { kind:'inner', title:'司长',  deptName:'教育部',         band:'national', sys:'gov', core:0.7, prov:'岳湾省' }],
  ['部长',     { kind:'chair', title:'部长',  deptName:'教育部',         band:'national', sys:'gov', core:1.0, prov:'岳湾省' }]
].map(function (x) { return [x[0], mkPost(x[1])]; });

const ROLES = ['C', 'D', 'E', 'M', 'P'];
const KIND = { C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' };
const SKIP_LINE = { trap: 1, crisis: 1, derive: 1, link: 1, follow: 1 };

/* ---------- ① 通用性：可用性开放 ---------- */
console.log('[1] roleAllows 契约与可推池扩大');
POSTS.forEach(function (pr) {
  const s = pr[1], role = I.roleOf(s);
  const now = I.pickable(s, ALL).length;
  const old = ALL.filter(function (t) {
    if (t.variants) return !!I.variantOf(t, s);
    return (t.roles || []).indexOf(role) >= 0 && I.fitGate(t, null, s);
  }).filter(function (t) { return (t.line || 'gov') === I.lineOf(s) || (t.line || '') === 'xsys'; }).length;
  ok(pr[0] + ' 可推池不缩水', now >= old, 'now=' + now + ' old=' + old);
});
/* matrix=no 的 (模板×角色) 永不出现在 pickable（变体模板按生效变体的 affair 判） */
let noLeak = 0;
ROLES.forEach(function (r) {
  const s = mkPost({ kind: KIND[r], title: { C:'科员',D:'副县长',E:'常务副县长',M:'局长',P:'县长' }[r],
    deptName: '随云县教育局', band: 'county', sys: 'gov', core: 0.7, county: '随云县' });
  I.pickable(s, ALL).forEach(function (t) {
    const vv = t.variants ? I.variantOf(t, s) : null;
    if (F.matrix[r][I.affairOf(t, vv)] === 'no') noLeak++;
  });
});
ok('matrix=no 组合不可达（pickable 无泄漏）', noLeak === 0, noLeak + ' 例');

/* ---------- ② 专属性：姿态全库注入 + C 档座位细分 ---------- */
console.log('[2] 姿态注入覆盖与座位细分');
const sStaff = mkPost({ kind:'staff', title:'科员', deptName:'随云县教育局', band:'county', sys:'gov', core:0.7, county:'随云县' });
const sInner = mkPost({ kind:'inner', title:'科长', deptName:'随云县教育局', band:'county', sys:'gov', core:0.7, county:'随云县' });
const TIERS_C = ['great','good','pass','poor'];
TIERS_C.forEach(function (tier) {
  ok('C.staff/C.inner 姿态不同（' + tier + '）',
    I.roleStance(sStaff, 'cc', tier) !== I.roleStance(sInner, 'cc', tier));
  /* 无外显标签：该档全部候选句都不含【】；内化语义由 treatmenttest 详测。 */
  ok('C.staff 四档候选无外显标签（' + tier + '）',
    I.roleStanceSet('C.staff', tier).every(function (x) { return x.indexOf('【') < 0; }));
  ok('C.inner 四档候选无外显标签（' + tier + '）',
    I.roleStanceSet('C.inner', tier).every(function (x) { return x.indexOf('【') < 0; }));
});
/* 抽样：可达 (模板×角色) 的 great 前缀 = 该角色姿态句 */
let stanceMiss = 0, stanceChecked = 0;
ALL.forEach(function (t, i) {
  if (t.variants || SKIP_LINE[t.line || '']) return;
  if (i % 4) return;
  ROLES.forEach(function (r) {
    const s = mkPost({ kind: KIND[r], title: { C:'科员',D:'副县长',E:'常务副县长',M:'局长',P:'县长' }[r],
      deptName: '随云县教育局', band: 'county', sys: 'gov', core: 0.7, county: '随云县' });
    const af = I.affairOf(t, null);
    if ((t.roles || []).indexOf(r) < 0) return; /* runtime 不可达的 (模板×角色) 不在断言口径内 */
    if (F.matrix[r][af] === 'no') return;
    if (af === 'clerical' && (r === 'M' || r === 'P')) return;
    stanceChecked++;
    const uid = 'sc' + i + r;
    const g = (I.build(t, s, uid).opts || []).find(function (o) { return o.tier === 'great'; });
    const want = I.roleStance(s, uid);
    if (!g || g.text.indexOf(want) !== 0) stanceMiss++;
  });
});
ok('抽样姿态前缀全部命中（' + stanceChecked + ' 对）', stanceMiss === 0, stanceMiss + ' 例缺失');

/* ---------- ③ 语料校验：越级残留 ---------- */
console.log('[3] 越级残留（本辖区名剔除后）');
const LEAK = {
  town:     /(省委|省政府|省里|省厅|市委|市政府|市里|中央|部委|部里)/,
  county:   /(省委|省政府|省里|省厅|中央|部委|部里)/,
  city:     /(中央|部委|部里|政务院)/,
  /* province/national 不禁「省里」：bandFix 下级词上移（县里→省里）与 juris 槽
   * 本级辖区通名（省级玩家 {juris}=省里）都是设计行为（2026-11-10/11-14）。 */
  province: /(省级|省政府|省督查)/,
  national: /(县里|县政府|县级|市里|市政府|市级|镇里|乡里)/
};
let leakHits = 0; const leakEx = [];
POSTS.forEach(function (pr, pi) {
  const s = pr[1], band = I.bandOf(s), re = LEAK[band];
  const own = [s.post.town, s.post.county, s.post.city, s.post.prov].filter(Boolean);
  I.pickable(s, ALL).forEach(function (t, i) {
    const inst = I.build(t, s, 'lk' + pi + '_' + i);
    let txt = inst.title + inst.body + inst.opts.map(function (o) { return o.text; }).join('');
    own.forEach(function (n) { txt = txt.split(n).join(''); });
    const m = txt.match(re);
    if (m) { leakHits++; if (leakEx.length < 6) leakEx.push(pr[0] + '/' + t.id + '→"' + m[1] + '"'); }
  });
});
ok('全岗位构建文本零越级残留', leakHits === 0, leakHits + ' 例: ' + leakEx.join(' ; '));

/* ---------- ③b 金额量级 ---------- */
console.log('[4] 金额量级（不越辖区档）');
const HARDM = /(\d+(?:\.\d+)?)\s*(亿元|万元|元)/;
function toWan(v, u) { return u === '亿元' ? v * 10000 : (u === '万元' ? v : v / 10000); }
let moneyOver = 0; const moneyEx = [];
POSTS.forEach(function (pr, pi) {
  const s = pr[1], band = I.bandOf(s);
  /* money() 的 size 放大器（S=2 事件金额最高 ×2）是既有设计；这里拦的是
   * 用户红线「科员不可能审批几十亿」——即金额不得突破辖区档上界 ×2 放大量级。 */
  const ceil = GB[band][1] * 2.05;
  I.pickable(s, ALL).forEach(function (t, i) {
    const inst = I.build(t, s, 'mn' + pi + '_' + i);
    const txt = inst.title + inst.body + inst.opts.map(function (o) { return o.text; }).join('');
    const m = txt.match(HARDM);
    if (!m) return;
    const wan = toWan(parseFloat(m[1]), m[2]);
    if (wan > ceil) { moneyOver++; if (moneyEx.length < 6) moneyEx.push(pr[0] + '/' + t.id + '→' + m[0]); }
  });
});
ok('构建金额全部落在辖区档内', moneyOver === 0, moneyOver + ' 例: ' + moneyEx.join(' ; '));

/* ---------- ③c 自下发：external/dept 槽不抽本机关 ---------- */
console.log('[5] 自下发（pickExternal 排除本机关）');
let selfHits = 0, tries = 0;
POSTS.forEach(function (pr) {
  for (let i = 0; i < 400; i++) {
    const d = ST.content.pickExternal(ST.svc.rng.at(20261116, 'px' + i), I.bandOf(pr[1]), pr[1].post.deptName, null);
    tries++;
    if (d && d.name === pr[1].post.deptName) selfHits++;
  }
});
ok(tries + ' 次外部部门抽取零自下发', selfHits === 0, selfHits + ' 次');

/* ---------- ③d 派生档文本红线经 fitGate 拦截 ---------- */
console.log('[6] 派生档 fitGate 文本红线');
let derBan = 0;
ALL.forEach(function (t) {
  if (t.variants || SKIP_LINE[t.line || '']) return;
  ROLES.forEach(function (r) {
    const s = mkPost({ kind: KIND[r], title: { C:'科员',D:'副县长',E:'常务副县长',M:'局长',P:'县长' }[r],
      deptName: '随云县教育局', band: 'county', sys: 'gov', core: 0.7, county: '随云县' });
    if (I.roleAllows(s, t) !== 'derived') return;
    const g = (t.opts || []).find(function (o) { return o.tier === 'great'; });
    const re = F.optBanned[r];
    if (g && re && re.test(I.bandFix(String(g.text || ''), 'county')) && I.fitGate(t, null, s)) derBan++;
  });
});
ok('派生档越权 great 均被 fitGate 拦截', derBan === 0, derBan + ' 例漏网');

/* ---------- ④ 60 月抽卡仿真：构成与供给 ---------- */
console.log('[7] 60 月仿真（跨级档占比 / 月供给）');
function sim(name, postCfg, months) {
  const s = mkPost(postCfg, 9);
  s.evPlayed = {}; s.evLast = {}; s.evShow = {}; s.fpShow = {}; s.evSkip = {};
  let der = 0, tot = 0, minMonth = 99;
  const stances = {};
  for (let m = 0; m < months; m++) {
    P.initMonthSrc(s);
    /* 与游戏同口径：全库进 draw，本线∩xsys 过滤在 pickable 内部做 */
    const picks = P.draw(s, 8, ALL);
    minMonth = Math.min(minMonth, picks.length);
    picks.forEach(function (t, i) {
      tot++;
      if (P.isDerived(s, t)) der++;
      const uid = 'sim' + m + '_' + t.id;
      const g = (I.build(t, s, uid).opts || []).find(function (o) { return o.tier === 'great'; });
      if (g) stances[g.text.slice(0, 6)] = 1;
      /* 玩家约办一半、放一半（全办会人为耗尽 maxPlays，造成失真饥饿） */
      if (i % 2 === 0) P.markPlayed(s, t.id); else P.markShown(s, t.id);
    });
    s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
  }
  const share = tot ? der / tot : 0;
  console.log('  ' + name + ': ' + months + ' 月 ' + tot + ' 件，跨级档占比 ' + (share * 100).toFixed(1) +
    '%，最薄月 ' + minMonth + ' 件，姿态句 variety ' + Object.keys(stances).length);
  return { share: share, minMonth: minMonth, tot: tot };
}
const rC = sim('县直科员', POSTS[1][1].post, 60);
const rM = sim('县局长', POSTS[3][1].post, 60);
const rP = sim('县长', POSTS[5][1].post, 60);
/* 月供给口径说明（2026-11-16）：本仿真是 P.draw 单轮直调，与真实管线的
 * 「池内实例循环 + pickFromPool + 名额兜底」不同——单轮遇冷却/配额挤兑会
 * 少抽几张（最薄月 2~5 件的伪影）。每月 8 件的硬保障由 eventsupplytest
 * （真实 G.monthly 管线，511/511）负责；这里只断言 60 月总供给充足。 */
ok('科员 60 月总供给充足（月均≥6.5）', rC.tot >= 60 * 6.5, 'tot=' + rC.tot);
ok('局长 60 月总供给充足（月均≥6.5）', rM.tot >= 60 * 6.5, 'tot=' + rM.tot);
ok('县长 60 月总供给充足（月均≥6.5）', rP.tot >= 60 * 6.5, 'tot=' + rP.tot);
ok('科员跨级档占比受控（≤30%）', rC.share <= 0.30, (rC.share * 100).toFixed(1) + '%');
ok('局长跨级档占比受控（≤30%）', rM.share <= 0.30, (rM.share * 100).toFixed(1) + '%');
ok('县长跨级档占比可见且受控（3%~30%）', rP.share >= 0.03 && rP.share <= 0.30, (rP.share * 100).toFixed(1) + '%');

console.log('\ncorpuscheck: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
