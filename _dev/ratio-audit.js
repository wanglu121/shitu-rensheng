/* ============================================================================
 * _dev/ratio-audit.js —— 条线来源配比审计（4:1:1:2）
 * ----------------------------------------------------------------------------
 * 口径（用户 2026-11-14 裁定）：
 *   · 每条事务线内 4 来源模板数最终比例 = 本部门:上级下发:跨部门:民生 = 4:1:1:2；
 *   · 严格按总数稀释：存量全保留、全部留在抽卡池，目标取最小的 8 倍数 T，
 *     使 own≤T/2、bureau≤T/8、cross≤T/8、people≤T/4，缺口即需补张数；
 *   · 特殊线不参与配比：xsys（主题族）/ trap、crisis（突发，全 incident）/
 *     derive（派生后果）/ link（联动链，不进日常池）。
 * 用法：node _dev/ratio-audit.js
 * ========================================================================== */
const ST = require('./_loadbrowser.js')().ST;
const SKIP = { xsys: 1, trap: 1, crisis: 1, derive: 1, link: 1 };
const by = {};
ST.content.templates.forEach(function (t) {
  const L = t.line || '(none)';
  by[L] = by[L] || { own: 0, bureau: 0, cross: 0, people: 0, other: 0 };
  if (by[L][t.source] === undefined) by[L].other++;
  else by[L][t.source]++;
});
let totNeed = 0, done = 0;
const rows = [];
for (const [L, s] of Object.entries(by)) {
  if (SKIP[L]) continue;
  let T = Math.max(s.own * 2, s.bureau * 8, s.cross * 8, s.people * 4);
  T = Math.ceil(T / 8) * 8;
  const need = {
    own: T / 2 - s.own, bureau: T / 8 - s.bureau,
    cross: T / 8 - s.cross, people: T / 4 - s.people
  };
  const n = need.own + need.bureau + need.cross + need.people;
  totNeed += n; if (n === 0) done++;
  rows.push({ L: L, s: s, T: T, need: need, n: n });
}
rows.sort(function (a, b) { return b.n - a.n; });
console.log('线            own  bur  crs  ppl |  T  | 需补 own/bur/crs/ppl | 合计');
for (const r of rows) {
  console.log(r.L.padEnd(12),
    String(r.s.own).padStart(4), String(r.s.bureau).padStart(4),
    String(r.s.cross).padStart(4), String(r.s.people).padStart(4),
    ' |', String(r.T).padStart(4), ' |',
    [r.need.own, r.need.bureau, r.need.cross, r.need.people].map(function (x) { return String(x).padStart(3); }).join('/'),
    ' |', String(r.n).padStart(3), r.n === 0 ? ' ✅' : '');
}
console.log('\n需补合计 ' + totNeed + ' 张；已达标 ' + done + ' 线；特殊线（不参与）：' + Object.keys(SKIP).join('/'));
