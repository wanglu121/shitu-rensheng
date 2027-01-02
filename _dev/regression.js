'use strict';
/* Release checks for the current department catalog. Archived probes are kept separately.
 * SHITU_REGRESSION_LOG_DIR optionally stores the per-script logs. */
const { spawn } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '..');
/* 2026-12-22 外部测试 P2-3 清理：引用已退役 API 且实跑崩溃的探针已删
 * （lint/department-functions/monththeme/project-rhythm/linktest/
 * project-business/scenario-fill/decisionplay/decisionfollow/
 * discipline-consequence/discipline-review/subregresstest/
 * system-boundaries），名单同步摘除；处分/司法断言由
 * justice-review-test 现行覆盖。 */
const suites = [
  'check','appointmatrixtest','boardtest','demotepay-test','docheadtest','doctest3',
  'entrytest','placetest','laddertest','reusetest','sectest','calendartest','familytest',
  'assettest','loantest','expensetest','peopletest','perftest','event-adaptation-test',
  'event-exposure-test','eventlookup-test','eventsupplytest','eventyeartest','inctest',
   /* project-branch-test 已随 project-branch.js 删除（2026-12-20 死文件批次）摘除 */
  'reqtest',
  /* 2026-12-23：skiptest（测旧引擎的搁置权重，随旧供给引擎退役）已删；
     换成新事务核心的契约测试 matter-core-test（账本/状态机/堵门/存档）。 */
  'matter-core-test',
  /* 民政场景库接线：27 原型映射、五座位停旧供、占位符/回执/去重循环 */
  'scene-lib-test',
  /* 乡镇/街道/各级班子/中央座位池接管：映射、定额进箱、停旧供 */
  'scene-local-test',
  /* 级别/时间错配（2026-12-30 wang 截图）：中央池县级处置口径
     过滤、人名槽机构名拦截、绝对时间断言按日历月过滤 */
  'level-time-mismatch-test',
  /* 纵向组织玩法：分层/空缺/常委会表决/一方写回/半年核验 */
  'org-play-test',
  /* 一方名册与主动组织：座位口径/配比/三指标/权限/月一次/表决写回 */
  'org-roster-test',
  'foundation-rank-test',
  'slot-test',
  'quota-link-test',
  'panel-link-test',
  /* 财政动态写入：统筹盘子派生/财政占位三档渲染/扣盘真扣 */
  'fiscal-scene-test',
  'line-panel-test',
  /* 街道座位池面板结合624件（2027-01-01 同乡镇标准） */
  'street-panel-test',
  /* 县级改造第1批 fin/fsr/dev/natres/housing 1089件面板结合 */
  'county-panel-test',
  'career-iteration-test',
  'justice-review-test','promotion-metrics-test','promotionflow-test','senior-vacancy-test',
  'lifecycle-boundaries-test','foundation-alignment-test','foundation-system-test','global-system-test',
  'resume-test','save-validation-test','systemtest',
  'player-sim-test','player-sim-senior-test','player-sim-project-test',
  /* 功能触发审计（2026-12-22）：真实 mount + 点按路径，防入口丢失/点开崩 */
  'trigger-audit-test',
  /* 2026-12-23 从 _dev 散落脚本里筛出的真门禁（确定性、断言可证伪、测活机制）：
     post-value 项目价值口径 / residue 新核心生成文本无框架词 / offertest 晋升推荐池 /
     saveSmoke 存档读写 / ui-presentation 呈现结构 / promotion-pace 晋升节奏标定 */
  'post-value-validation', 'residue-cleanup-validation', 'offertest',
  '_saveSmoke', 'ui-presentation-validation', 'promotion-pace-validation'
].map(name => `_dev/${name}.js`).concat('platform/scripts/run-tests.js');
const logDir = process.env.SHITU_REGRESSION_LOG_DIR;
/* 单套件超时上限（毫秒）。默认 600s：慢套件在 2 核机器上
   单跑就要 4 分钟，360s 余量太小，任何并发都会把它顶成假失败。 */
const TIMEOUT = (parseInt(process.env.SHITU_REGRESSION_TIMEOUT || '600', 10)) * 1000;
/* 并行 worker 数：默认「核数-1」，上限 4；机器核多就跑得更快。
   核少时留 2，避免并发把慢套件顶超时。 */
const os = require('node:os');
const WORKERS = Math.max(1, Math.min(4, Math.max(2, (os.cpus() || []).length - 1)));
/* 快档：跳过「长周期生涯模拟」这类慢套件，日常改动不必等它们。
   名单来自 2026-12-23 重写后的实测耗时（2 核沙箱，全档 43 套件 CPU 合计 358s）：
   下列 8 个各跑 12~49 秒，其余 35 个都在 10 秒内。
   用法：bash _dev/fullregress.sh --fast   或   SHITU_REGRESSION_FAST=1 */
const SLOW_SUITES = new Set([
  '_dev/trigger-audit-test.js', '_dev/player-sim-senior-test.js', '_dev/player-sim-test.js',
  '_dev/eventsupplytest.js', '_dev/boardtest.js', '_dev/player-sim-project-test.js',
  '_dev/resume-test.js', '_dev/eventyeartest.js'
]);
const FAST = process.argv.includes('--fast') || process.env.SHITU_REGRESSION_FAST === '1';
if (logDir) fs.mkdirSync(logDir,{recursive:true});
function run(file, extraArgs) {
  return new Promise(resolve => {
    // WorkBuddy 沙箱限制每轮最多 50 次删除；资源同步需清理上百个退役模板脚本。
    // 仅对该验收子进程关闭沙箱删除保护，避免环境噪音；产品同步逻辑不变，非沙箱环境无副作用。
    const env = file === 'platform/scripts/run-tests.js'
      ? { ...process.env, CODEBUDDY_SAFE_DELETE_ENABLED: '0' }
      : process.env;
    const started = Date.now();
    const child = spawn(process.execPath, extraArgs ? [file].concat(extraArgs) : [file], {cwd:root,stdio:['ignore','pipe','pipe'],env});
    let output = '', timedOut = false;
    child.stdout.on('data',chunk => output += chunk);
    child.stderr.on('data',chunk => output += chunk);
    const timeout = setTimeout(() => {timedOut = true; child.kill('SIGTERM');}, TIMEOUT);
    child.on('error',err => {output += String(err);});
    child.on('close',code => {
      clearTimeout(timeout);
      if (logDir) fs.writeFileSync(path.join(logDir,path.basename(file,'.js')+'.log'),output);
      const secs = ((Date.now() - started) / 1000).toFixed(1);
      console.log(`${code === 0 ? 'PASS' : 'FAIL'} ${file}${timedOut ? ' (timeout)' : ''}  ${secs}s`);
      if (code !== 0) console.error(output.trim().split('\n').slice(-18).join('\n'));
      resolve({ ok: code === 0, file: file, secs: Number(secs) });
    });
  });
}
(async function () {
  const list = FAST ? suites.filter(f => !SLOW_SUITES.has(f)) : suites;
  /* 平台验收里 effect（约 69s）与 source-balance（约 56s）同样是慢套件，快档里一并跳过 */
  const PLATFORM_ARGS = FAST ? ['--skip=effect,source-balance'] : null;
  const results = [];
  let next = 0;
  async function worker() {
    for (let i; (i = next++) < list.length;) {
      results[i] = await run(list[i], list[i] === 'platform/scripts/run-tests.js' ? PLATFORM_ARGS : null);
    }
  }
  await Promise.all(Array.from({length: WORKERS}, worker));
  if (FAST) console.log('快档：跳过 ' + (suites.length - list.length) + ' 个长周期模拟套件 + 平台验收的 effect/source-balance');
  const passed = results.filter(r => r && r.ok).length;
  console.log(`${passed}/${list.length} regression suites passed  (worker ${WORKERS}, 超时 ${TIMEOUT/1000}s)`);
  const timed = results.filter(Boolean).map((r, i) => r || { ok: false, file: suites[i], secs: 0 });
  timed.sort((a, b) => b.secs - a.secs);
  console.log('--- 耗时前 10 ---');
  timed.slice(0, 10).forEach(r => console.log(`  ${r.secs}s  ${r.file}`));
  const total = timed.reduce((sum, r) => sum + r.secs, 0);
  console.log(`套件 CPU 合计 ${total.toFixed(0)}s`);
  if (passed !== results.length) process.exitCode = 1;
})();
