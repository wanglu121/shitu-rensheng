'use strict';
/* 档案履历 O.resume(s)：教育条、任职区间、真实晋升落地后新增一段、读取是纯读。
 * ----------------------------------------------------------------------------
 * 测的是新架构真实存在的机制：
 *   - office.resume 由「任职快照 careerPosts」渲染：教育条 + 任职区间 + 现任标记；
 *   - office.resume 的区间交接以实际任命月份为界（结束月 = 下一段的开始月）；
 *   - offers.makePending/apply 真实任命落地后履历新增一段，旧段保留原职务；
 *   - office.resume 只读：不改写游戏状态，重复读结果一致。
 * 玩家一律由引擎生成：E.newRun(seed,{education}) + entry.accept(s)，不手造岗位。
 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST;
const { office: O, offers: OF, entry: EN } = ST.svc;
const E = ST.rt.engine;

let checks = 0;
function eq(a, b, message) { assert.deepStrictEqual(a, b, message); checks++; }
function ok(a, message) { assert.ok(a, message); checks++; }

/* 学历档位 → 履历上的毕业称谓（office.resume 按 s.education 取档位） */
const EDU_TITLE = { bachelor: '本科毕业', master: '硕士研究生毕业', doctor: '博士研究生毕业' };
/* 学历档位 → 开局起始职级（入口规则：本科 0 / 硕士 1 / 博士 2） */
const EDU_LV = { bachelor: 0, master: 1, doctor: 2 };
const SEEDS = [61120, 90211, 33107, 77003];

function midx(y, m) { return (y - 1) * 12 + (m - 1); }

/* 用真实引擎推进月份；遇「必办堵门」用视图层批量办件放行后继续 */
function advance(s, months) {
  let guard = 0;
  while (s.stats.months < months && guard < 300) {
    guard++;
    const before = s.stats.months;
    const r = E.nextMonth(s);
    if (r && r.blocked) ST.view.events.autoPlay(s, 'good');
    else if (s.stats.months === before) break;
  }
  return s.stats.months;
}

function main() {
  eq(loaded.bad, [], '真实脚本全部加载');

  for (const edu of Object.keys(EDU_TITLE)) {
    for (const seed of SEEDS) {
      const tag = edu + '/' + seed;
      const s = E.newRun(seed, { education: edu });
      EN.accept(s);
      eq(s.education, edu, '开局学历档位由 newRun 写入：' + tag);
      eq(s.lv, EDU_LV[edu], '学历档位决定开局起始职级：' + tag);
      ok(!!s.post && !!s.post.title, '岗位由引擎入职流程生成：' + tag);

      /* ① 教育条：存在、排在任职区间之前、标题按学历档位显示 */
      let rows = O.resume(s);
      eq(rows.filter(r => r.kind === '教育').length, 1, '履历有且只有一条教育记录：' + tag);
      eq(rows[0].kind, '教育', '教育记录排在全部任职区间之前：' + tag);
      eq(rows[0].title, EDU_TITLE[edu], '教育记录标题按开局学历档位显示：' + tag);
      eq({ y: rows[0].y, m: rows[0].m }, { y: 1, m: 1 }, '教育记录落在开局首月：' + tag);

      /* ② 入职履历：恰好一个现任区间，现任不设结束日期 */
      const jobs0 = rows.filter(r => r.kind === '任职');
      eq(jobs0.length, 1, '入职只有一段任职区间：' + tag);
      eq(jobs0[0].active, true, '入职区间标记为现任：' + tag);
      eq(jobs0[0].end, null, '现任区间不虚构结束日期：' + tag);
      eq({ y: jobs0[0].y, m: jobs0[0].m }, { y: 1, m: 1 }, '初始任职区间从入职月起算：' + tag);
      const cp0 = s.careerPosts[0];
      eq(jobs0[0].title, '在' + cp0.location + '担任' + cp0.title,
        '任职区间标题按任职快照渲染：' + tag);

      /* ③ 推进到任命月（真实引擎推进，不手改日期） */
      advance(s, 14);
      ok(s.stats.months >= 14, '引擎真实推进了月份：' + tag);
      ok(!s.over, '推进期间未提前终局：' + tag);
      ok(s.date.y > 1 || s.date.m > 1, '任命月与入职月不在同月：' + tag);

      /* ④ 真实晋升落地 */
      const before = O.resume(s).filter(r => r.kind === '任职').length;
      const pend = OF.makePending(s, 'promote');
      ok(pend && pend.list.length > 0, '真实晋升候选可生成：' + tag);
      const applied = OF.apply(s, 0);
      ok(applied, '真实任命能够落地：' + tag);
      ok(s.lv > EDU_LV[edu], '任命后职级真实提升：' + tag);

      /* ⑤ 履历新增一段，且以实际任命月份交接 */
      rows = O.resume(s);
      const jobs = rows.filter(r => r.kind === '任职');
      eq(jobs.length, before + 1, '任命后履历新增一段任职区间：' + tag);
      eq(rows.filter(r => r.kind === '教育').length, 1, '任命后教育记录仍只有一条：' + tag);
      eq(rows[0].kind, '教育', '任命后教育记录仍排在任职区间之前：' + tag);
      const active = jobs.filter(r => r.active === true);
      eq(active.length, 1, '任命后恰好一个现任区间：' + tag);
      eq(active[0].end, null, '新任现任区间不设结束日期：' + tag);
      const oldSeg = jobs[jobs.length - 2], newSeg = jobs[jobs.length - 1];
      eq(oldSeg.active, false, '旧任区间不再是现任：' + tag);
      eq(oldSeg.end, { y: s.date.y, m: s.date.m }, '旧任以实际任命月份为交接边界：' + tag);
      eq({ y: newSeg.y, m: newSeg.m }, { y: s.date.y, m: s.date.m },
        '新任从实际任命月份起算：' + tag);
      ok(midx(newSeg.y, newSeg.m) >= midx(oldSeg.end.y, oldSeg.end.m),
        '两段任职时间不重叠（交接点落在任命月）：' + tag);
      ok(midx(oldSeg.end.y, oldSeg.end.m) > midx(oldSeg.y, oldSeg.m),
        '旧任不是零时长区间：' + tag);
      eq(s.careerPosts.length, jobs.length, '履历区间数与任职快照条数一致：' + tag);
      const cpLast = s.careerPosts[s.careerPosts.length - 1];
      eq(newSeg.title, '在' + cpLast.location + '担任' + cpLast.title,
        '新任区间标题按最新任职快照渲染：' + tag);
      const titles = jobs.map(r => r.title);
      eq(new Set(titles).size, titles.length, '各段任职标题互不重复：' + tag);
      ok(newSeg.title !== oldSeg.title, '新任与旧任确属不同职务：' + tag);
      ok(oldSeg.title.indexOf(cp0.title) >= 0, '旧任区间保留入职时的职务：' + tag);

      /* ⑥ 读取履历是纯读：不改状态、可重复 */
      const snap = JSON.stringify(s);
      const cpSnap = JSON.stringify(s.careerPosts);
      const first = O.resume(s);
      eq(JSON.stringify(s), snap, '读取履历不改写游戏状态：' + tag);
      const second = O.resume(s);
      eq(second, first, '重复读取履历结果一致：' + tag);
      eq(JSON.stringify(s), snap, '重复读取后游戏状态仍未被改写：' + tag);
      eq(JSON.stringify(s.careerPosts), cpSnap, '读取履历不改动任职快照：' + tag);
    }
  }
}

try { main(); }
catch (err) { console.error('FAIL：' + ((err && err.message) || err)); process.exit(1); }
console.log(checks + '/' + checks + ' PASS：档案履历的教育条、任职区间与真实晋升落地后的交接边界、纯读');
process.exit(0);
