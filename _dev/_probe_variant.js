/* ============================================================================
 * _dev/_probe_variant.js —— 事件随职级/角色适配诊断探针
 * 用法：node _dev/_probe_variant.js
 * ----------------------------------------------------------------------------
 * 用户反馈（Android v0.64）：「官职升迁后，事情的处理方式和科员没区别」。
 * 本探针不改产品代码，只做三件事：
 *   ① 全库模板 variants 覆盖普查（多少支持变体、覆盖哪些 role、普通模板是否一套 opts 走天下）
 *   ② 同一模板 × 三状态（科员/局长/副省长）实例化，对比 title/body/opts，统计「处理方式完全相同」占比
 *   ③ 回退链与主题族权重核查（只给 C@gov 时 M/P 是否串味、T.variantFor 是否生效、主题族能否被碰到）
 * 加载顺序复刻 index.html（_loadbrowser.js），与玩家真实所见一致。
 * ========================================================================== */
'use strict';
const LB = require('./_loadbrowser.js');
const loaded = LB();
const ST = loaded.ST;
const I = ST.svc.inst, T = ST.svc.template, P = ST.svc.pool, C = ST.content;

if (loaded.bad.length) {
  console.log('⚠ 脚本加载异常：', loaded.bad);
}

const tpls = C.templates || [];
const ROLES = ['C', 'D', 'E', 'M', 'P'];

/* ---------- 画像：三个状态（含真实 roleOf 解析） ---------- */
function st(title, deptName, kind, band, lv) {
  return {
    lv, seed: 20261116, date: { y: 1, m: 6 },
    post: { title, deptName, kind, band, sys: 'gov', core: 0.7, base: title,
            org: { band, top: deptName } },
    panels: { budget: 40 }, pay: { region: 'T2' }, attrs: { health: 80, rep: 50, sub: 50, net: 50 }
  };
}
const STATES = [
  { name: 'lv1 科员',  s: st('科员', '随云县教育局', 'staff',  'county',   1) },
  { name: 'lv5 局长',  s: st('局长', '随云县教育局', 'chief',  'county',   5) },
  { name: 'lv8 副省长', s: st('副省长', '岳湾省人民政府', 'deputy', 'province', 8) }
];
console.log('===== 0. 画像角色解析（roleOf 按 post.kind，非 s.lv —— 与简报假设不同）=====');
STATES.forEach(x => console.log(`  ${x.name}: role=${I.roleOf(x.s)} sys=${I.sysClsOf(x.s)} seat=${I.seatOf(x.s)} gate=[${I.gateOf(x.s.lv)}]`));

/* =========================================================================
 * ① 全库普查
 * ======================================================================= */
console.log('\n===== ① 全库模板 variants 覆盖普查 =====');
const withV = tpls.filter(t => t.variants && Object.keys(t.variants).length);
const plain = tpls.filter(t => !(t.variants && Object.keys(t.variants).length));
console.log(`  全库模板总数：${tpls.length}`);
console.log(`  支持 variants：${withV.length} (${(withV.length / tpls.length * 100).toFixed(1)}%)`);
console.log(`  普通模板(无 variants)：${plain.length} (${(plain.length / tpls.length * 100).toFixed(1)}%)`);

// 变体键覆盖的 role
const roleKeyCount = {}, keyRole = {}, allVariantKeys = {};
withV.forEach(t => {
  Object.keys(t.variants).forEach(k => {
    const kp = T.splitVariantKey(k);
    allVariantKeys[k] = (allVariantKeys[k] || 0) + 1;
  });
});
ROLES.forEach(r => {
  const n = withV.filter(t => Object.keys(t.variants).some(k => T.splitVariantKey(k).role === r)).length;
  roleKeyCount[r] = n;
});
console.log('  变体按 role 覆盖模板数：' + ROLES.map(r => `${r}=${roleKeyCount[r]}`).join('  '));
const keyList = Object.keys(allVariantKeys).sort((a, b) => allVariantKeys[b] - allVariantKeys[a]);
console.log('  变体键 Top15：' + keyList.slice(0, 15).map(k => `${k}×${allVariantKeys[k]}`).join('  '));
// 每个变体族多少个变体
const vSize = withV.map(t => Object.keys(t.variants).length);
console.log(`  变体族数量分布：<3键=${vSize.filter(n=>n<3).length}  3-5键=${vSize.filter(n=>n>=3&&n<=5).length}  6-10键=${vSize.filter(n=>n>5&&n<=10).length}  >10键=${vSize.filter(n=>n>10).length}`);
// 普通模板的 opts 套数（是否一套走天下）
const plainOneOpts = plain.filter(t => (t.opts || []).length && new Set((t.opts || []).map(o => o.text)).size === (t.opts || []).length);
const plainRoles = {};
ROLES.forEach(r => plainRoles[r] = plain.filter(t => (t.roles || []).indexOf(r) >= 0).length);
const plainMultiRole = plain.filter(t => (t.roles || []).length >= 2).length;
console.log(`  普通模板 opts 文本互不相同(即单一套 opts)：${plainOneOpts.length}/${plain.length}`);
console.log(`  普通模板声明 roles 的分布：${ROLES.map(r => `${r}=${plainRoles[r]}`).join('  ')}`);
console.log(`  普通模板声明 ≥2 个 role(会被多职级共用同一 opts)：${plainMultiRole}/${plain.length} (${(plainMultiRole/plain.length*100).toFixed(1)}%)`);

/* =========================================================================
 * ② 同模板 × 三状态实例化，对比处理方式
 * ======================================================================= */
console.log('\n===== ② 同模板 × 三状态：处理方式(opts)对比 =====');
function normOptsText(tpl, s) {
  // 取「生效 opts 模板文本」（未渲染槽位），隔离地名/金额等自然差异，只看处理方式本身
  const eff = I.effectiveTpl(tpl, s);
  return (eff.opts || []).map(o => String(o.text).trim()).join('||');
}
function renderedOpts(tpl, s, uid) {
  try { const ins = I.build(tpl, s, uid); return ins.opts.map(o => o.text).join('||'); }
  catch (e) { return null; }
}
function visibleTo(tpl, s) {
  // 该模板是否对该状态可投（pickable）——决定「同一件事」是否真的都能看到
  try { return I.pickable(s, [tpl]).length > 0; } catch (e) { return false; }
}

let cmpTotal = 0, optsAllSame = 0, optsAnyDiff = 0;
let visibleTriple = 0, visibleTripleAllSame = 0; // 三状态都可见的模板里，处理方式全同的数量
let bodyAllSame = 0, titleAllSame = 0;
let buildFail = 0;
const sampleAllSame = [];

tpls.forEach((t, idx) => {
  const texts = STATES.map(x => normOptsText(t, x.s));
  if (texts.some(x => !x)) return;           // 无 opts 跳过
  cmpTotal++;
  const allSame = texts.every(x => x === texts[0]);
  if (allSame) { optsAllSame++; if (sampleAllSame.length < 6) sampleAllSame.push(t.id); }
  else optsAnyDiff++;

  // 渲染后 opts（含槽位值）
  const r0 = STATES.map((x, i) => renderedOpts(t, x.s, 'probe:' + t.id));
  if (r0.some(x => x == null)) buildFail++;

  // 三状态都可见（pickable）的模板
  const vis = STATES.map(x => visibleTo(t, x.s));
  if (vis.every(Boolean)) {
    visibleTriple++;
    if (allSame) visibleTripleAllSame++;
  }
  // title/body 原生文本（模板/变体定义层，未渲染）
  const effs = STATES.map(x => I.effectiveTpl(t, x.s));
  const titles = effs.map(e => String(e.title || '').trim());
  const bodies = effs.map(e => String(e.body || '').trim());
  if (titles.every(x => x === titles[0])) titleAllSame++;
  if (bodies.every(x => x === bodies[0])) bodyAllSame++;
});

console.log(`  可对比模板(均有 opts)：${cmpTotal}/${tpls.length}`);
console.log(`  三状态处理方式(opts)【完全相同】：${optsAllSame} (${(optsAllSame/cmpTotal*100).toFixed(1)}%)`);
console.log(`  三状态处理方式【有差异】：${optsAnyDiff} (${(optsAnyDiff/cmpTotal*100).toFixed(1)}%)`);
console.log(`  三状态都可见(pickable)的模板：${visibleTriple}，其中处理方式全同：${visibleTripleAllSame} (${visibleTriple?(visibleTripleAllSame/visibleTriple*100).toFixed(1):'0'}%)`);
console.log(`  title 定义文本全同：${titleAllSame} (${(titleAllSame/cmpTotal*100).toFixed(1)}%)；body 定义文本全同：${bodyAllSame} (${(bodyAllSame/cmpTotal*100).toFixed(1)}%)`);
console.log(`  构建失败模板数：${buildFail}`);
console.log('  处理方式全同样例：' + sampleAllSame.join(', '));

// 分普通 / 变体族统计
function groupStat(list, label) {
  let tot = 0, same = 0;
  list.forEach(t => {
    const texts = STATES.map(x => normOptsText(t, x.s));
    if (texts.some(x => !x)) return;
    tot++;
    if (texts.every(x => x === texts[0])) same++;
  });
  console.log(`  [${label}] 处理方式全同 ${same}/${tot} (${tot?(same/tot*100).toFixed(1):'0'}%)`);
}
groupStat(plain, '普通模板');
groupStat(withV, '变体族模板');

/* =========================================================================
 * ③ 回退链与主题族权重核查
 * ======================================================================= */
console.log('\n===== ③ 回退链设计核查 =====');
// 只给 C@gov 变体，M/P 会不会错误拿到 C？
const onlyC = { id: 'demo.C1.x', variants: { 'C@gov': {
  phase: 1, size: 0.5, title: 'C的标题', body: 'C的正文', slots: {},
  opts: [{ tier:'great', text:'C做法1' },{ tier:'good', text:'C做法2' },{ tier:'poor', text:'C做法3' }]
} } };
ROLES.forEach(r => {
  const s = STATES[0].s;
  // 构造该 role 的 state
  const probe = Object.assign({}, s, { post: Object.assign({}, s.post) });
  const KIND = { C:'staff', D:'deputy', E:'exec', M:'chief', P:'chair' };
  probe.post.kind = KIND[r];
  probe.post.title = r === 'P' ? '书记' : (r === 'M' ? '局长' : (r === 'E' ? '常务副县长' : (r === 'D' ? '副县长' : '科员')));
  probe.post.deptName = (r === 'P') ? '随云县委' : '随云县教育局';
  const v = T.variantFor(onlyC, r, I.sysClsOf(probe), I.seatOf(probe));
  console.log(`  只给 C@gov 变体，role=${r} → variantFor=${v ? v.title : 'null(看不到/回退顶层opts)'}`);
});
// T.variantFor 是否生效（I.variantOf 是否真的委托给它）
let called = 0;
const origVF = T.variantFor;
T.variantFor = function () { called++; return origVF.apply(this, arguments); };
const demoV = withV[0];
if (demoV) I.variantOf(demoV, STATES[0].s);
T.variantFor = origVF;
console.log(`  I.variantOf 是否委托 T.variantFor：${called > 0 ? '是(调用' + called + '次)' : '否(走内联回退，T.variantFor 被绕过)'}`);

console.log('\n===== ④ 主题族权重/曝光核查 =====');
const themeIds = ['xsys.G1.a']; // inspect
const themeFiles = withV.filter(t => (t.theme && /inspect|complaint/.test(t.theme.key || '')) ||
                                     /theme-daily/.test(t.id || ''));
console.log(`  全库变体族模板 ${withV.length} 张；其中 theme-daily-inspect/complaint 族：` +
  withV.filter(t => t.theme && t.theme.key).map(t => `${t.id}(${t.theme.key},${Object.keys(t.variants).length}变体)`).join(', '));
// 它们在 xsys 线里占比
const xsys = tpls.filter(t => t.line === 'xsys');
console.log(`  xsys 线模板总数：${xsys.length}；其中变体族：${xsys.filter(t=>t.variants).length}`);
// draw 是否有针对主题族的加权
console.log('  pool.js draw 加权口径：rarity=1/(1+played) × (0.85+0.3rng)，无主题族专属权重；来源配额 own4:cross1:bureau1:people2');
// 对三个画像各跑一次 pickable，看主题族是否在池中
STATES.forEach(x => {
  const pool = I.pickable(x.s);
  const themes = pool.filter(t => t.variants && t.theme);
  console.log(`  ${x.name}：可投池 ${pool.length} 张，其中主题族 ${themes.length} 张（${themes.map(t=>t.id).join(',')}）`);
});

console.log('\n完成。');
