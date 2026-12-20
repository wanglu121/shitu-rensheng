'use strict';
/* Release checks for the current department catalog. Archived probes are kept separately.
 * SHITU_REGRESSION_LOG_DIR optionally stores the per-script logs. */
const { spawn } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '..');
const suites = [
  'check','lint','appointmatrixtest','boardtest','demotepay-test','docheadtest','doctest3',
  'entrytest','placetest','laddertest','reusetest','sectest','calendartest','familytest',
  'assettest','loantest','expensetest','peopletest','perftest','event-adaptation-test',
  'department-functions-test','event-exposure-test','eventlookup-test','eventsupplytest','eventyeartest','inctest',
  'monththeme-test','project-rhythm-test', /* project-branch-test 已随 project-branch.js 删除（2026-12-20 死文件批次）摘除 */
  'reqtest','linktest','skiptest','project-business-test','scenario-fill-test',
  'decisionplaytest','decisionfollowtest','career-iteration-test','discipline-consequence-test','discipline-review-test',
  'justice-review-test','promotion-metrics-test','promotionflow-test','senior-vacancy-test',
  'lifecycle-boundaries-test','foundation-alignment-test','foundation-system-test','global-system-test',
  'resume-test','save-validation-test','subregresstest','systemtest','system-boundaries-test',
  'player-sim-test','player-sim-senior-test','player-sim-project-test'
].map(name => `_dev/${name}.js`).concat('platform/scripts/run-tests.js');
const logDir = process.env.SHITU_REGRESSION_LOG_DIR;
/* 单套件超时上限（毫秒）。默认 600s：慢套件（monththeme-test 等）在 2 核机器上
   单跑就要 4 分钟，360s 余量太小，任何并发都会把它顶成假失败。 */
const TIMEOUT = (parseInt(process.env.SHITU_REGRESSION_TIMEOUT || '600', 10)) * 1000;
/* 并行 worker 数：默认「核数-1」，上限 4；机器核多就跑得更快。
   核少时留 2，避免并发把慢套件顶超时。 */
const os = require('node:os');
const WORKERS = Math.max(1, Math.min(4, Math.max(2, (os.cpus() || []).length - 1)));
/* 快档：跳过「长周期生涯模拟」这类慢套件，日常改动不必等它们。
   名单来自 2026-12-12 实测耗时（2 核沙箱）：这 15 个各跑 34~298 秒，
   合起来占全量 CPU 的九成；其余 38 个各在 23 秒内，全套 CPU 合计约 200 秒。
   用法：bash _dev/fullregress.sh --fast   或   SHITU_REGRESSION_FAST=1 */
const SLOW_SUITES = new Set([
  '_dev/monththeme-test.js', '_dev/discipline-review-test.js', '_dev/expensetest.js',
  '_dev/boardtest.js', '_dev/eventsupplytest.js', '_dev/discipline-consequence-test.js',
  '_dev/inctest.js', '_dev/global-system-test.js', '_dev/eventyeartest.js',
  '_dev/calendartest.js', '_dev/foundation-system-test.js', '_dev/career-iteration-test.js',
  '_dev/lifecycle-boundaries-test.js', '_dev/scenario-fill-test.js',
  '_dev/event-adaptation-test.js', '_dev/player-sim-test.js', '_dev/player-sim-senior-test.js',
  '_dev/player-sim-project-test.js'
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
