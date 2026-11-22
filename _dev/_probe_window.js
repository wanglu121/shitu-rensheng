/* ============================================================================
 * _probe_window.js —— 验证 2026-11-22 修：随机年度窗口
 *
 * 用法：node _dev/_probe_window.js
 * 结论：验证随机窗口生成的两个月份、可复现性、countYears 语义、条件硬闸。
 * ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');

/* ---- 按 index.html 顺序加载（L0+L1+L2+L5 数据+L3） ---- */
function load(file) {
  const p = path.join(ROOT, file);
  const code = fs.readFileSync(p, 'utf8');
  eval(code);
}
load('L5-content/names.js');
load('L5-content/orgs.js');
[
  'L0-config/index.js',
  'L0-config/ranks.js',
  'L0-config/deptprofiles.js',
  'L0-config/panel.js',
  'L0-config/settle.js',
  'L0-config/effect.js',
  'L0-config/score.js',
  'L0-config/scale.js',
  'L0-config/slot.js',
  'L0-config/matrix.js',
  'L0-config/chain.js',
  'L0-config/posts.js',
  'L0-config/move.js',
  'L0-config/powers.js',
  'L0-config/perf.js',
  'L0-config/salary.js',
  'L0-config/doc.js',
  'L0-config/econ.js',
  'L0-config/ending.js',
  'L0-config/asset.js',
  'L0-config/expense.js',
  'L0-config/fitness.js',
  'L1-model/state.js',
  'L2-services/rng.js',
  'L2-services/postpath.js',
  'L2-services/perf.js',
  'L2-services/salary.js',
  'L2-services/asset.js',
  'L2-services/expense.js',
  'L2-services/family.js',
  'L2-services/people.js',
  'L2-services/panel.js',
  'L2-services/worldaxis.js',
  'L2-services/worldtree.js',
  'L2-services/pool.js',
  'L2-services/offers.js',
  'L2-services/promote.js',
  'L2-services/punish.js',
  'L2-services/rest.js',
  'L2-services/entry.js',
  'L2-services/apply.js',
  'L2-services/instantiate.js',
  'L2-services/linkage.js',
  'L2-services/generate.js',
  'L2-services/template.js',
  'L3-runtime/engine.js',
  'L3-runtime/save.js',
].forEach(load);

/* ---- ST.content.personName 桩（newRun 里调） ---- */
if (!ST.content) ST.content = {};
ST.content.personName = function (rng) { return '测试员'; };
ST.content.pickDept = function (rng, band, old) { return old || '测试局'; };

const E = ST.rt.engine;

console.log('=== _probe_window.js：验证随机年度窗口 ===\n');

/* ---- 辅助：推 N 个月 ---- */
function pushMonths(s, n) {
  for (let i = 0; i < n && !s.over; i++) E.nextMonth(s);
}

/* ---- 探针 1：_windowMonths 每年随机生成两个不同月份 ---- */
console.log('【探针 1】_windowMonths 每年随机生成两个不同月份（1~12）');
{
  const seeds = [1, 42, 12345, 999999, 2026, 7, 100, 31415926];
  let allPass = true;
  for (const seed of seeds) {
    const s = E.newRun(seed);
    pushMonths(s, 12);
    const wm = s._windowMonths;
    if (!wm || wm.length !== 2) {
      console.log(`  seed=${seed}：FAIL —— _windowMonths 长度=${wm ? wm.length : 'undefined'}（期望 2）`);
      allPass = false;
      continue;
    }
    const [a, b] = wm;
    const distinct = a !== b;
    const inRange = a >= 1 && a <= 12 && b >= 1 && b <= 12;
    const ok = distinct && inRange;
    console.log(`  seed=${seed}：wm=[${a}, ${b}] ${ok ? 'PASS' : 'FAIL'}（distinct=${distinct}, inRange=${inRange}）`);
    if (!ok) allPass = false;
  }
  console.log(`  → 结论：${allPass ? '全部 PASS' : '存在 FAIL'}\n`);
}

/* ---- 探针 2：可复现性（同 seed 多次开局窗口一致） ---- */
console.log('【探针 2】可复现性（同 seed 多次开局窗口一致）');
{
  const wmList = [];
  for (let i = 0; i < 5; i++) {
    const s = E.newRun(2026);
    pushMonths(s, 12);
    wmList.push([...(s._windowMonths || [])]);
  }
  const allSame = wmList.every(wm => wm[0] === wmList[0][0] && wm[1] === wmList[0][1]);
  console.log(`  5 局 seed=2026 第 1 年窗口：[${wmList.map(wm => `[${wm}]`).join(', ')}]`);
  console.log(`  → 结论：${allSame ? '可复现 PASS' : 'FAIL'}\n`);
}

/* ---- 探针 3：wm[0] 触发 personnelWindow（countYears=true，计数年限） ---- */
console.log('【探针 3】wm[0] 触发 personnelWindow（countYears=true，计数年限）');
{
  const s = E.newRun(42);
  pushMonths(s, 12);
  if (!s._windowMonths) {
    console.log('  FAIL —— 无法生成 _windowMonths');
  } else {
    const wm = [...s._windowMonths];
    const prePostYears = s.postYears || 0;
    const preLvYears = s.lvYears || 0;
    const targetM = wm[0];
    let guard = 0;
    while (s.date.m !== targetM && !s.over && guard < 15) {
      E.nextMonth(s);
      guard++;
    }
    if (s.over) {
      console.log('  FAIL —— 模拟中 s.over');
    } else {
      const postPostYears = s.postYears || 0;
      const postLvYears = s.lvYears || 0;
      const counted = (postPostYears - prePostYears >= 1) && (postLvYears - preLvYears >= 1);
      console.log(`  wm=[${wm}] 推到 ${targetM}月：postYears:${prePostYears}→${postPostYears} lvYears:${preLvYears}→${postLvYears} ${counted ? '计数 ✓' : '未计数 ✗'}`);
      console.log(`  → 结论：${counted ? 'wm[0] 计数 PASS' : 'FAIL'}\n`);
    }
  }
}

/* ---- 探针 4：wm[1] 触发 personnelWindow（countYears=false，不计数） ---- */
console.log('【探针 4】wm[1] 触发 personnelWindow（countYears=false，不计数）');
{
  const s = E.newRun(42);
  pushMonths(s, 12);
  if (!s._windowMonths) {
    console.log('  FAIL —— 无法生成 _windowMonths');
  } else {
    const wm = [...s._windowMonths];
    // 先推进到 wm[0] 之后（避免 wm[0] 还没跑）
    const wm0 = wm[0];
    let guard = 0;
    while (s.date.m !== wm0 && !s.over && guard < 15) {
      E.nextMonth(s);
      guard++;
    }
    // 已过 wm[0]，记录当前 postYears/lvYears
    const prePostYears = s.postYears || 0;
    const preLvYears = s.lvYears || 0;
    // 推到 wm[1]
    const wm1 = wm[1];
    guard = 0;
    while (s.date.m !== wm1 && !s.over && guard < 15) {
      E.nextMonth(s);
      guard++;
    }
    if (s.over) {
      console.log('  FAIL —— 模拟中 s.over');
    } else {
      const postPostYears = s.postYears || 0;
      const postLvYears = s.lvYears || 0;
      // wm[1] 不计数：postYears/lvYears 不应因 wm[1] 触发而 +1
      const counted = (postPostYears - prePostYears === 0) && (postLvYears - preLvYears === 0);
      console.log(`  wm=[${wm}] 推到 ${wm1}月：postYears:${prePostYears}→${postPostYears} lvYears:${preLvYears}→${postLvYears} ${counted ? '不计数 ✓' : '计数了 ✗'}`);
      console.log(`  → 结论：${counted ? 'wm[1] 不计数 PASS' : 'FAIL'}\n`);
    }
  }
}

/* ---- 探针 5：条件硬闸——postTenure ≥ 1 ---- */
console.log('【探针 5】条件硬闸：postTenure ≥ 1（岗位未满 1 年不触发晋升/重用）');
{
  const s = E.newRun(42);
  pushMonths(s, 12);
  if (!s._windowMonths) {
    console.log('  FAIL —— 无法生成 _windowMonths');
  } else {
    // 强制归零 lastMoveMonth，让 postTenure=0
    s.lastMoveMonth = s.stats.months;
    s.postYears = 0;
    s.lvYears = 0;
    s.perf.band = 'good';
    const targetM = s._windowMonths[0];
    let guard = 0;
    while (s.date.m !== targetM && !s.over && guard < 15) {
      E.nextMonth(s);
      guard++;
    }
    const noPending = !s.pendingOffer;
    console.log(`  postTenure=0 时触发 wm[0]（${targetM}月）：pendingOffer=${s.pendingOffer ? '存在' : '无'} ${noPending ? 'PASS（未发起）' : 'FAIL（不应发起）'}`);
    console.log(`  → 结论：${noPending ? '硬闸生效 PASS' : 'FAIL'}\n`);
  }
}

/* ---- 探针 6：多年窗口随机性（不同年份窗口不同） ---- */
console.log('【探针 6】多年窗口随机性（同 seed 不同年份窗口不同）');
{
  const s = E.newRun(42);
  pushMonths(s, 12);
  const wmY1 = [...(s._windowMonths || [])];
  pushMonths(s, 12);
  const wmY2 = [...(s._windowMonths || [])];
  pushMonths(s, 12);
  const wmY3 = [...(s._windowMonths || [])];
  const distinct = (wmY1[0] !== wmY2[0] || wmY1[1] !== wmY2[1]) &&
                   (wmY2[0] !== wmY3[0] || wmY2[1] !== wmY3[1]);
  console.log(`  seed=42 第1年：[${wmY1}], 第2年：[${wmY2}], 第3年：[${wmY3}]`);
  console.log(`  → 结论：${distinct ? '多年窗口随机 PASS' : 'FAIL'}\n`);
}

console.log('=== 验证完成 ===');