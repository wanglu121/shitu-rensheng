/* ============================================================================
 * _dev/fitnesstest.js —— 事件准入静态体检（用户 2026-11-11 四条红线）
 * 用法：node _dev/fitnesstest.js            全池扫描（STRICT，违规 exit 1）
 *       node _dev/fitnesstest.js --list     列出全部违规明细
 * ----------------------------------------------------------------------------
 * ① 高职务做经办琐事（省委副书记处理报销单）
 * ② 会议层级不对等（县长出席省委常委会）
 * ③ 量级与格位失衡（西瓜大点的事都要市委书记）
 * ④ 选项越权／大材小用（科员拍板、主管逐笔核票据）
 *
 * 【2026-11-11 红线焊死】全池 1532 条模板、1582 个声明单元已补**显式 affair**：
 *   · 缺声明 / 值非法 / 与准入矩阵冲突 → 一律 exit 1
 *   · 注册层 L5-content/lines/index.js 的 addTemplates 也会 throw，
 *     新模板不写 affair 根本进不了池
 *   · 词表启发式降级为兜底；fallbackHits 必须为 0（有命中说明漏标了）
 *
 * 事务性质由 tpl.affair / v.affair 声明，取值见 L0-config/fitness.js。
 * S 只做提示：重大事故中经办人承办／核查／上报合法，硬闸是事务性质 × 格位。
 * 特殊通道 trap/crisis/derive/link 也要求声明，但量级口径另论，不计红线。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
/* 旧供给引擎退役（content.templates/cfg.fitness 已删，门禁断言其不存在）：
 * 本体检对象已不存在，保留文件作证据出处，不再扫描。现行座位适配由
 * event-adaptation-test / scene-local-test 覆盖。 */
if (!ST.content || !ST.content.templates || !ST.cfg.fitness) {
  console.log('fitnesstest 已退役：旧模板池不存在，现行覆盖见 event-adaptation-test');
  process.exit(0);
}
const F = ST.cfg.fitness;
const LIST = process.argv.indexOf('--list') >= 0;
const SKIP = ['trap', 'crisis', 'derive', 'link'];
const AFFAIRS = ['clerical', 'executive', 'deliberative', 'supervisory', 'service'];

let n = 0, fallbackHits = 0, declaredN = 0;
const bad = { missing: [], invalid: [], highClerical: [], clerkDecide: [],
              meetingParity: [], sizeSkew: [], optVerb: [] };
const byAffair = {}, byRole = {};

/* 显式声明优先；启发式只作兜底并计数（应为 0） */
function affairOf(v, tpl) {
  const a = (v && v.affair) || (tpl && tpl.affair);
  if (a) return a;
  fallbackHits++;
  const txt = String((v && v.title) || (tpl && tpl.title) || '');
  for (const k of F.affairOrder) if (F.affairWords[k].test(txt)) return k;
  return 'executive';
}
function variantsOf(t) {
  if (t.variants) return Object.keys(t.variants).map(k =>
    ({ key: k, role: k.split('@')[0], v: t.variants[k] }));
  return (t.roles || []).map(r => ({ key: r, role: r, v: t }));
}

ST.content.templates.forEach(t => {
  const skip = SKIP.indexOf(t.line) >= 0;

  /* ---- A. 声明完整性（全池，含特殊通道） ---- */
  if (!t.affair) bad.missing.push({ id: t.id, where: '顶层' });
  else declaredN++;
  if (t.affair && AFFAIRS.indexOf(t.affair) < 0)
    bad.invalid.push({ id: t.id, where: '顶层', value: t.affair });
  if (t.variants) Object.keys(t.variants).forEach(k => {
    const a = t.variants[k].affair;
    if (!a) bad.missing.push({ id: t.id + '@' + k, where: '变体' });
    else declaredN++;
    if (a && AFFAIRS.indexOf(a) < 0)
      bad.invalid.push({ id: t.id + '@' + k, where: '变体', value: a });
  });

  /* ---- B. 红线（日常池） ---- */
  if (skip) return;
  variantsOf(t).forEach(({ key, role, v }) => {
    n++;
    const id = t.id + '@' + key;
    const af = affairOf(v, t);
    const sz = (typeof v.size === 'number') ? v.size : (t.size || 1);
    const txt = [v.title, v.body].join(' ');
    const tier = (F.matrix[role] || {})[af];
    byAffair[af] = (byAffair[af] || 0) + 1;
    byRole[role] = (byRole[role] || 0) + 1;

    /* ① 高职务做经办琐事 / 低职务做议事决策 */
    if (tier === 'no') bad.highClerical.push({ id, role, af, sz,
      why: 'M/P 做经办琐事或 C 做议事决策', txt: (v.title || '').slice(0, 44) });
    if (role === 'C' && sz >= 1.5 && af === 'deliberative')
      bad.clerkDecide.push({ id, sz, txt: (v.title || '').slice(0, 44) });
    /* ② 会议层级不对等 */
    if (F.upperMeetingWords.test(txt) && F.attendDecision.test(txt) && !F.allowedUpper.test(txt))
      bad.meetingParity.push({ id, role, txt: txt.slice(0, 70) });
    /* ③ S 与格位失衡 */
    if (sz <= 0.5 && (af === 'clerical' || af === 'service') && (role === 'M' || role === 'P'))
      bad.sizeSkew.push({ id, role, af, sz, txt: (v.title || '').slice(0, 44) });
    if (sz >= 2 && role === 'C') bad.sizeSkew.push({ id, role, af, sz, txt: (v.title || '').slice(0, 44) });
    /* ④ 选项动词 */
    const banned = F.optBanned[role];
    if (banned) (v.opts || []).forEach(o => {
      if (o.tier !== 'good' && o.tier !== 'great') return;
      const otext = String(o.text || '');
      if (F.negation.test(otext)) return;   /* 「不替主官拍板」是守边界 */
      const m = otext.match(banned);
      if (m) bad.optVerb.push({ id, role, tier: o.tier, word: m[0], text: otext.slice(0, 50) });
    });
  });
});

const total = Object.keys(bad).reduce((s, k) => s + bad[k].length, 0);
console.log('准入体检：' + n + ' 个格位变体，显式声明 ' + declaredN + ' 条，启发式兜底命中 ' + fallbackHits);
console.log('事务分布 ' + JSON.stringify(byAffair) + '，格位 ' + JSON.stringify(byRole));
Object.keys(bad).forEach(k => {
  console.log('  ' + k + ': ' + bad[k].length);
  (LIST ? bad[k] : bad[k].slice(0, 6)).forEach(x => console.log('     ' + JSON.stringify(x)));
});
if (fallbackHits) console.log('  fallbackHits: ' + fallbackHits + '（有模板漏标 affair）');
console.log('违规合计：' + total + (fallbackHits ? ' + 漏标 ' + fallbackHits : ''));
/* STRICT：缺声明 / 非法值 / 兜底命中 / 任一红线违规，都让全量回归失败 */
const STRICT = true;
process.exit((STRICT && (total || fallbackHits)) ? 1 : 0);
