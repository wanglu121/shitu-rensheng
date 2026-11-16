/* ============================================================================
 * _dev/corpusaudit.js —— 「级别×位置×角色」三维适配现状审计（只读，不改游戏文件）
 * 用法：node _dev/corpusaudit.js
 * ----------------------------------------------------------------------------
 * 对照用户原话三点要求量化：
 *   ① 通用性：同一事务能否跨级别（科员→部长）跨位置（县直/市直/省厅/部委）出现
 *   ② 专属性：同事务在不同级别/位置/角色下，方式/内容/含量是否不同
 *   ③ 语料校验：越级 / 颠倒 / 自下发 / 金额与区域角色失配
 * 产出数字清单，作为改造依据。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, F = ST.cfg.fitness;
const ALL = ST.content.templates || [];
const GB = ST.cfg.scale.levelBase.govInvest, PT = ST.cfg.scale.levelBase.petty;

/* ---------- 代表岗位（band × seat × role 组合） ---------- */
function mkPost(p) { return { seed: 20261116, lv: 5, date: { y: 1, m: 1 },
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
const AFFAIRS = ['clerical', 'executive', 'deliberative', 'supervisory', 'service'];
function roleOfS(s) { return I.roleOf(s); }
function bandOfS(s) { return I.bandOf(s); }
function affairOf(t) { return I.affairOf ? I.affairOf(t) : (t.affair || 'executive'); }

console.log('=== 三维适配审计 === 全库模板 ' + ALL.length + ' 张');

/* ---------- ① 通用性：现状可推数 vs 矩阵开放潜力 ---------- */
console.log('\n[1] 可推池规模（现状 pickable，角色硬锁）');
POSTS.forEach(function (pr) {
  const n = I.pickable(pr[1], ALL).length;
  console.log('  ' + pr[0] + '（' + roleOfS(pr[1]) + '/' + bandOfS(pr[1]) + '）: ' + n + ' 张');
});
console.log('\n[2] 矩阵开放潜力：matrix[role][affair]!=="no" 时的可推数');
POSTS.forEach(function (pr) {
  const r = roleOfS(pr[1]);
  const n = ALL.filter(function (t) {
    const tier = F.matrix[r] && F.matrix[r][affairOf(t)];
    return tier && tier !== 'no';
  }).length;
  console.log('  ' + pr[0] + '（' + r + '）: ' + n + ' 张');
});
console.log('\n[3] 各角色原生声明模板数 vs 矩阵潜力');
ROLES.forEach(function (r) {
  const native = ALL.filter(function (t) { return (t.roles || []).indexOf(r) >= 0; }).length;
  const poten = ALL.filter(function (t) {
    const tier = F.matrix[r] && F.matrix[r][affairOf(t)];
    return tier && tier !== 'no';
  }).length;
  console.log('  ' + r + ': 原生 ' + native + ' / 矩阵潜力 ' + poten);
});

/* ---------- ② 专属性：位置差异率 / 角色差异率 ---------- */
console.log('\n[4] 位置差异率：同一模板在 县直科长/市直科长/省厅处长/部委司长 下构建');
const SEATS = POSTS.filter(function (x) {
  return ['县直科长', '市直科长', '省厅处长', '部委司长'].indexOf(x[0]) >= 0;
});
let sameAll = 0, sampled = 0;
const sameEx = [];
ALL.forEach(function (t, i) {
  if (i % 3) return; /* 抽 1/3 控制耗时 */
  sampled++;
  const texts = SEATS.map(function (pr) {
    const inst = I.build(t, pr[1], 'aud' + i);
    return inst.title + '|' + inst.body;
  });
  const uniq = {};
  texts.forEach(function (x) { uniq[x] = 1; });
  if (Object.keys(uniq).length === 1) { sameAll++; if (sameEx.length < 8) sameEx.push(t.id); }
});
console.log('  抽样 ' + sampled + ' 张，四位置 title+body 完全相同: ' + sameAll +
  '（' + (100 * sameAll / sampled).toFixed(1) + '%）');
console.log('  零差异样例: ' + sameEx.join(', '));

console.log('\n[5] 角色差异率：单 role 模板对其他角色不可见（硬锁），跨角色文本差异仅');
const nVar = ALL.filter(function (t) { return t.variants && Object.keys(t.variants).length; }).length;
const nMulti = ALL.filter(function (t) { return (t.roles || []).length >= 2; }).length;
console.log('  variants 模板 ' + nVar + ' 张 + 多 role 模板 ' + nMulti +
  ' 张（姿态注入候选）；其余 ' + (ALL.length - nVar) + ' 张跨角色零差异或不可见');

/* ---------- ③ 语料校验：越级残留 / 金额量级 / 自下发 ---------- */
console.log('\n[6] 越级残留词扫描（构建后文本，bandFix 收敛缺口）');
const LEAK = {
  town:     /(省委|省政府|省里|省厅|市委|市政府|市里|中央|部委)/,
  county:   /(省委|省政府|省里|省厅|中央|部委|部里)/,
  city:     /(中央|部委|部里|政务院)/,
  province: /(省里|省政府)/,
  national: /(县里|县政府|市里|市政府)/
};
POSTS.forEach(function (pr) {
  const band = bandOfS(pr[1]), re = LEAK[band];
  const pool = I.pickable(pr[1], ALL);
  let hits = 0; const ex = [];
  pool.forEach(function (t, i) {
    const inst = I.build(t, pr[1], 'lk' + i);
    const txt = inst.title + inst.body + inst.opts.map(function (o) { return o.text; }).join('');
    const m = txt.match(re);
    if (m) { hits++; if (ex.length < 3) ex.push(t.id + '→"' + m[1] + '"'); }
  });
  console.log('  ' + pr[0] + '（' + band + '）: 可推 ' + pool.length + ' 中越级残留 ' + hits +
    (ex.length ? '  例: ' + ex.join(' ; ') : ''));
});

console.log('\n[7] 金额量级：模板硬编码金额（绕过 band 缩放）+ 构建后越档金额');
const HARDM = /(\d+(?:\.\d+)?)\s*(亿元|万元|元)/;
const hard = [];
ALL.forEach(function (t) {
  const raw = t.title + t.body + (t.opts || []).map(function (o) { return o.text; }).join('');
  const m = raw.match(HARDM);
  if (m) hard.push(t.id + '→' + m[0]);
});
console.log('  硬编码金额模板: ' + hard.length + (hard.length ? '  例: ' + hard.slice(0, 6).join(' ; ') : ''));
function toWan(v, u) { return u === '亿元' ? v * 10000 : (u === '万元' ? v : v / 10000); }
let over = 0; const overEx = [];
POSTS.forEach(function (pr) {
  const band = bandOfS(pr[1]), line = I.lineOf(pr[1]);
  const deptF = (line === 'gov' || line === 'party') ? 1 : 0.12;
  const ceil = GB[band][1] * deptF, floor = PT[band][0] * deptF * 0.5;
  I.pickable(pr[1], ALL).forEach(function (t, i) {
    const inst = I.build(t, pr[1], 'mn' + i);
    const txt = inst.title + inst.body + inst.opts.map(function (o) { return o.text; }).join('');
    const m = txt.match(HARDM);
    if (!m) return;
    const wan = toWan(parseFloat(m[1]), m[2]);
    if (wan > ceil || wan < floor) {
      over++;
      if (overEx.length < 6) overEx.push(pr[0] + '/' + t.id + '→' + m[0] +
        '（档 ' + floor.toFixed(1) + '~' + ceil.toFixed(1) + ' 万）');
    }
  });
});
console.log('  构建后越档金额实例: ' + over + (overEx.length ? '\n    ' + overEx.join('\n    ') : ''));

console.log('\n[8] 自下发：pickExternal 是否会抽到玩家本部门');
let selfHits = 0, tries = 0;
POSTS.forEach(function (pr) {
  for (let i = 0; i < 300; i++) {
    const d = I.pickExternal(pr[1], 'sx' + i);
    tries++;
    if (d && pr[1].post.deptName && d.name === pr[1].post.deptName) selfHits++;
  }
});
console.log('  ' + tries + ' 次抽取中命中本部门: ' + selfHits);

console.log('\n=== 审计结束 ===');
