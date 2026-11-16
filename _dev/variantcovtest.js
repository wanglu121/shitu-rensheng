/* ============================================================================
 * _dev/variantcovtest.js —— 「升官后处理方式与科员没区别」修复回归
 * 用法：node _dev/variantcovtest.js
 * ----------------------------------------------------------------------------
 * 用户反馈（Android v0.64）：官职升迁后，事件处理方式跟科员没区别。
 * 修复分两层（都在内容/权重层，结算机制未动）：
 *   ① 高频普通模板补 role variants —— 同一件事按 C/D/E/M/P 给不同 great 文案；
 *   ② pool.js draw 给变体族加权提升 + 保底席位 —— 让变体族真正被玩家碰到。
 *
 * 本测试断言：
 *   A. variants 模板数 ≥ 15（原 5 张主题族 + 新补 10 张高频模板）；
 *   B. C/D/E/M/P 五档均有变体族模板覆盖；
 *   C. 每张变体族的 great 文案随 role 变形（科员≠主官），tier/mods 合法；
 *      新补模板 size/source/priority 不随变体漂移（结算零改动）；
 *   D. 60 月仿真：科员/局长/副省长三画像的变体族事件均 ≥12 件（证明高层不再
 *      「几乎碰不到随职级变形的事」），并报告露面月份。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, T = ST.svc.template;
const POOL = ST.svc.pool;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}

const ALL = ST.content.templates || [];
const withV = ALL.filter(t => t.variants && Object.keys(t.variants).length);
const VIDS = new Set(withV.map(t => t.id));

/* ---------- A. 数量 ---------- */
ok('变体族模板数 ≥ 15', withV.length >= 15, String(withV.length));

/* ---------- B. 五档覆盖 ---------- */
const ROLES = ['C', 'D', 'E', 'M', 'P'];
const cover = { C: 0, D: 0, E: 0, M: 0, P: 0 };
withV.forEach(t => Object.keys(t.variants).forEach(k => {
  const r = T.splitVariantKey(k).role;
  if (cover[r] !== undefined) cover[r]++;
}));
ROLES.forEach(r => ok('五档覆盖 ' + r + ' ≥1', cover[r] >= 1, String(cover[r])));
console.log('  变体族清单(' + withV.length + ')：' + withV.map(t => t.id).join(', '));
console.log('  五档覆盖(变体键数)：' + ROLES.map(r => r + '=' + cover[r]).join(' '));

/* ---------- C. 变体确实按 role 变形、结构合法、结算字段稳定 ---------- */
withV.forEach(t => {
  const errs = T.check(t);
  ok(t.id + ' 结构校验无错', errs.length === 0, errs.join('|'));
  const greatOf = role => {
    const key = Object.keys(t.variants).find(k => T.splitVariantKey(k).role === role);
    if (!key) return null;
    const g = (t.variants[key].opts || []).find(o => o.tier === 'great');
    return g ? String(g.text) : null;
  };
  const gC = greatOf('C'), gM = greatOf('M');
  if (gC && gM) ok(t.id + ' great 文案随职级变形', gC !== gM, 'C=' + gC + ' / M=' + gM);
  /* 新补模板（无 theme 元数据）：size 不随变体漂移 = 结算零改动。
   * 原 5 张主题族本就按 role 分档 size（C 小 / M 大），跳过。 */
  if (!t.theme) {
    Object.keys(t.variants).forEach(k => {
      const v = t.variants[k];
      if (typeof t.size === 'number' && typeof v.size === 'number')
        ok(t.id + '@' + k + ' size 与顶层一致', v.size === t.size, v.size + ' vs ' + t.size);
    });
  }
});

/* ---------- D. 60 月曝光仿真 ---------- */
const BUDGET = { town: 1, county: 40, city: 400, province: 20000, national: 200000 };
function mk(band, kind, title, dept, lv) {
  const s = E.newRun(20261116, {});
  s.lv = lv; s.date = { y: 1, m: 1 };
  s.post = { band, kind, title, deptName: dept, sys: 'gov', core: 0.7, base: title,
             org: { band, top: dept } };
  s.panels = s.panels || {}; s.panels.budget = BUDGET[band];
  s.pay = s.pay || {}; s.pay.region = 'T2';
  return s;
}
const PROF = [
  ['科员',   () => mk('county', 'staff',  '科员',   '随云县教育局',   1)],
  ['局长',   () => mk('county', 'chief',  '局长',   '随云县教育局',   5)],
  ['副省长', () => mk('province', 'deputy', '副省长', '岳湾省人民政府', 8)]
];
const MONTHS = 60, MIN_EVENTS = 12;
PROF.forEach(([name, mkState]) => {
  const s = mkState();
  let total = 0, vcnt = 0, monthsHit = 0;
  for (let m = 0; m < MONTHS; m++) {
    s.date = { y: Math.floor(m / 12) + 1, m: (m % 12) + 1 };
    let me;
    try { me = G.monthly(s); } catch (e) { console.log('  monthly 异常 ' + name + ': ' + e.message); break; }
    if (!me || !me.items) continue;
    let hit = 0;
    me.items.forEach(it => {
      const tid = it.tplId || (it.tpl && it.tpl.id);
      total++;
      if (VIDS.has(tid)) { vcnt++; hit++; }
    });
    if (hit > 0) monthsHit++;
  }
  ok(name + ' 60 月变体族事件 ≥ ' + MIN_EVENTS, vcnt >= MIN_EVENTS,
    vcnt + ' 件 / 共 ' + total + ' 件');
  /* 硬保底（2026-11-16）：抽取末端「同来源 1 换 1」保证每月至少 1 件变体族，
   * 高层（副省长）此前只有 17/60 月命中——正是「升官后处理方式没变」的抱怨场景。 */
  ok(name + ' 每月至少 1 件变体族（露面 ' + monthsHit + '/60）', monthsHit === MONTHS,
    monthsHit + '/' + MONTHS);
  console.log('  ' + name + '：60 月 ' + total + ' 件，变体族 ' + vcnt +
    ' 件，露面 ' + monthsHit + '/' + MONTHS + ' 月');
});

/* ---------- E. pool.draw 保底机制存在、来源配额与冷却未被绕过 ---------- */
ok('pool.draw 暴露变体族识别', typeof POOL.isVariant === 'function');
ok('pool.draw 变体族加权系数 ≥ 1', (POOL.VARIANT_BOOST || 1) >= 1, String(POOL.VARIANT_BOOST));
ok('来源配额仍为 4:1:1:2', POOL.SRC_QUOTA.own === 4 && POOL.SRC_QUOTA.cross === 1 &&
  POOL.SRC_QUOTA.bureau === 1 && POOL.SRC_QUOTA.people === 2);
ok('冷却常量仍为 2 月', POOL.COOL === 2);

console.log('\nvariantcovtest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
