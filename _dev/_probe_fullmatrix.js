'use strict';
/* ============================================================================
 * _dev/_probe_fullmatrix.js —— 三维适配「全矩阵穷举」审计（2026-11-16）
 * 用法：node _dev/_probe_fullmatrix.js [quick]
 * ----------------------------------------------------------------------------
 * 回答用户问题：「任意一个条线、任意一个等级、任何一个角色、任何一个职位
 * 处理的事件都符合本层级/本角色/本部门吗？」
 *
 * 矩阵：DP.LINES 全部条线（34 条，含 gov/dept 通用线）
 *      × 层级（county/city/province/national，town 因 lineOf 强制 gov 单独跑）
 *      × 角色（C[经办] / D / E / M / P；C 另抽中层座位）
 * 对每个可达 (岗位 × 模板) 实例全量断言（不抽样）：
 *   ① 专属性：great 选项前缀 = roleStance(s,uid)（姿态句逐实例命中）
 *   ② 语料校验：本辖区名剔除后零越级残留（LEAK 词表按 band）
 *   ③ 语料校验：金额 ≤ 辖区档上界×2.05（科员看不到几十亿）
 *   ④ 通用性：matrix=no 的 (模板×角色) 组合零泄漏（科员不议事、领导不经办琐事）
 * ========================================================================== */
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, F = ST.cfg.fitness, DP = ST.cfg.deptprofiles;
const ALL = ST.content.templates || [];
const GB = ST.cfg.scale.levelBase.govInvest;

const QUICK = process.argv[2] === 'quick';

const ROLES = [
  { r: 'C', kind: 'staff',  title: '科员' },
  { r: 'D', kind: 'deputy', title: '副局长' },
  { r: 'E', kind: 'exec',   title: '常务副局长' },
  { r: 'M', kind: 'chief',  title: '局长' },
  { r: 'P', kind: 'chair',  title: '县长' }
];
const BANDS = QUICK ? ['county'] : ['county', 'city', 'province', 'national'];
const PREF = { town: '澄江镇', county: '随云县', city: '临水市', province: '岳湾省', national: '' };
const GEO = {
  town:     { town: '澄江镇', county: '随云县', city: '临水市', prov: '岳湾省' },
  county:   { county: '随云县', city: '临水市', prov: '岳湾省' },
  city:     { city: '临水市', prov: '岳湾省' },
  province: { prov: '岳湾省' },
  national: {}
};
const NAT_FIX = { '人民法院': '最高人民法院', '人民检察院': '最高人民检察院' };
function deptOf(L, band) {
  const d0 = (L.depts && L.depts[0]) || '综合办公室';
  if (band === 'national') return NAT_FIX[d0] || d0;
  return PREF[band] + d0;
}
const LEAK = {
  town:     /(省委|省政府|省里|省厅|市委|市政府|市里|中央|部委|部里)/,
  county:   /(省委|省政府|省里|省厅|中央|部委|部里)/,
  city:     /(中央|部委|部里|政务院)/,
  /* province/national 不禁「省里」：bandFix 把下级词上移（县里→省里，2026-11-10
   * 方向铁律），juris 槽对省级玩家也合法返回「省里」（本级辖区通名）。 */
  province: /(省级|省政府|省督查)/,
  national: /(县里|县政府|县级|市里|市政府|市级|镇里|乡里)/
};
const HARDM = /(\d+(?:\.\d+)?)\s*(亿元|万元|元)/;
function toWan(v, u) { return u === '亿元' ? v * 10000 : (u === '万元' ? v : v / 10000); }

function mkPost(kind, title, deptName, band) {
  return { seed: 20261116, lv: 9, date: { y: 1, m: 1 },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {},
    post: Object.assign({ kind: kind, title: title, deptName: deptName, band: band,
      sys: 'gov', core: (kind === 'chief' || kind === 'chair') ? 1.0 : 0.7 }, GEO[band]) };
}

let cells = 0, postsN = 0, built = 0, pickSum = 0;
let nStance = 0, nLeak = 0, nMoney = 0, nMatrix = 0, nErr = 0, nNoGreat = 0;
const EX = { stance: [], leak: [], money: [], matrix: [], err: [], nogreat: [] };
function pushEx(arr, key, msg) { if (arr[key].length < 12) arr[key].push(msg); }

function auditCell(lineId, band, rc, deptName) {
  const s = mkPost(rc.kind, rc.title, deptName, band);
  postsN++;
  const role = I.roleOf(s);
  let pick;
  try { pick = I.pickable(s, ALL); } catch (e) { nErr++; pushEx(EX, 'err', lineId + '/' + band + '/' + rc.r + ' pickable: ' + e.message); return; }
  pickSum += pick.length;
  const own = [s.post.town, s.post.county, s.post.city, s.post.prov].filter(Boolean);
  const re = LEAK[band], ceil = GB[band][1] * 2.05;
  pick.forEach(function (t, i) {
    /* ④ matrix=no 硬闸（变体按生效变体的 affair 判） */
    let vv = null;
    try { vv = t.variants ? I.variantOf(t, s) : null; } catch (e2) { vv = null; }
    const af = I.affairOf(t, vv);
    if ((F.matrix[role] || {})[af] === 'no') { nMatrix++; pushEx(EX, 'matrix', lineId + '/' + band + '/' + rc.r + '/' + t.id + '(' + af + ')'); return; }
    const uid = 'fm_' + lineId + '_' + band + '_' + rc.r + '_' + i;
    let inst;
    try { inst = I.build(t, s, uid); } catch (e) { nErr++; pushEx(EX, 'err', uid + '/' + t.id + ': ' + e.message); return; }
    built++;
    /* ① 姿态句前缀——仅非变体模板（变体族 15 张为手写五档差异，engine 不注入姿态，
     *    与 corpuscheck [2] 口径一致） */
    if (!t.variants) {
      const g = (inst.opts || []).find(function (o) { return o.tier === 'great'; });
      if (!g) { nNoGreat++; pushEx(EX, 'nogreat', uid + '/' + t.id); }
      else {
        const want = I.roleStance(s, uid);
        if (g.text.indexOf(want) !== 0) { nStance++; pushEx(EX, 'stance', uid + '/' + t.id + ' want[' + want.slice(0, 8) + '] got[' + g.text.slice(0, 8) + ']'); }
      }
    }
    /* ② 越级残留 */
    let txt = inst.title + inst.body + inst.opts.map(function (o) { return o.text; }).join('');
    own.forEach(function (n) { txt = txt.split(n).join(''); });
    const m = txt.match(re);
    if (m) { nLeak++; pushEx(EX, 'leak', uid + '/' + t.id + '→"' + m[1] + '"'); }
    /* ③ 金额上界 */
    const mm = txt.match(HARDM);
    if (mm && toWan(parseFloat(mm[1]), mm[2]) > ceil) { nMoney++; pushEx(EX, 'money', uid + '/' + t.id + '→' + mm[0] + ' (档上界' + ceil + '万)'); }
  });
  cells++;
}

const t0 = Date.now();
const LINES = QUICK ? [DP.byId('gov')] : DP.LINES.slice();
LINES.forEach(function (L) {
  BANDS.forEach(function (band) {
    const dn = deptOf(L, band);
    ROLES.forEach(function (rc) { auditCell(L.id, band, rc, dn); });
  });
});
/* town：lineOf 强制 gov，只跑 gov 线 5 角色 */
ROLES.forEach(function (rc) { auditCell('gov', 'town', rc, '澄江镇人民政府办公室'); });

/* C 中层座位（inner）姿态抽查：每 band × 代表线 */
if (!QUICK) {
  ['gov', 'edu', 'court', 'fin'].forEach(function (lid) {
    BANDS.forEach(function (band) {
      const L = DP.byId(lid);
      const s = mkPost('inner', '科长', deptOf(L, band), band);
      const pick = I.pickable(s, ALL);
      const t = pick.find(function (x) { return !x.variants; });
      if (!t) return;
      const uid = 'fmi_' + lid + '_' + band;
      const inst = I.build(t, s, uid);
      const g = (inst.opts || []).find(function (o) { return o.tier === 'great'; });
      const want = I.roleStance(s, uid);
      built++;
      if (!g || g.text.indexOf(want) !== 0) { nStance++; pushEx(EX, 'stance', 'inner ' + uid + '/' + t.id); }
    });
  });
}

console.log('矩阵规模：' + cells + ' 格（' + LINES.length + ' 线 × ' + BANDS.length + ' 层级 × 5 角色 + town gov' +
  '），岗位 ' + postsN + '，可达模板实例 build ' + built + '（平均每岗池 ' + Math.round(pickSum / Math.max(1, postsN)) + ' 张）');
console.log('耗时 ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
console.log('');
console.log('① 姿态句前缀违规：' + nStance + (nNoGreat ? '（另：无 great 选项 ' + nNoGreat + '）' : ''));
EX.stance.forEach(function (x) { console.log('   ' + x); });
console.log('② 越级残留：' + nLeak);
EX.leak.forEach(function (x) { console.log('   ' + x); });
console.log('③ 金额越档：' + nMoney);
EX.money.forEach(function (x) { console.log('   ' + x); });
console.log('④ matrix=no 泄漏：' + nMatrix);
EX.matrix.forEach(function (x) { console.log('   ' + x); });
console.log('⑤ build 异常：' + nErr);
EX.err.forEach(function (x) { console.log('   ' + x); });
const bad = nStance + nLeak + nMoney + nMatrix + nErr;
console.log('\n全矩阵审计：' + (bad === 0 ? 'PASS（' + built + ' 实例零违规）' : 'FAIL（' + bad + ' 违规）'));
process.exit(bad ? 1 : 0);
