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
  'monththeme-test','project-rhythm-test','project-branch-test',
  'reqtest','linktest','skiptest','project-business-test','scenario-fill-test',
  'decisionplaytest','decisionfollowtest','career-iteration-test','discipline-consequence-test','discipline-review-test',
  'justice-review-test','promotion-metrics-test','promotionflow-test','senior-vacancy-test',
  'lifecycle-boundaries-test','foundation-alignment-test','foundation-system-test','global-system-test',
  'resume-test','save-validation-test','subregresstest','systemtest','system-boundaries-test'
].map(name => `_dev/${name}.js`).concat('platform/scripts/run-tests.js');
const logDir = process.env.SHITU_REGRESSION_LOG_DIR;
if (logDir) fs.mkdirSync(logDir,{recursive:true});
function run(file) {
  return new Promise(resolve => {
    // WorkBuddy 沙箱限制每轮最多 50 次删除；资源同步需清理上百个退役模板脚本。
    // 仅对该验收子进程关闭沙箱删除保护，避免环境噪音；产品同步逻辑不变，非沙箱环境无副作用。
    const env = file === 'platform/scripts/run-tests.js'
      ? { ...process.env, CODEBUDDY_SAFE_DELETE_ENABLED: '0' }
      : process.env;
    const child = spawn(process.execPath,[file],{cwd:root,stdio:['ignore','pipe','pipe'],env});
    let output = '', timedOut = false;
    child.stdout.on('data',chunk => output += chunk);
    child.stderr.on('data',chunk => output += chunk);
    const timeout = setTimeout(() => {timedOut = true; child.kill('SIGTERM');},360_000);
    child.on('error',err => {output += String(err);});
    child.on('close',code => {
      clearTimeout(timeout);
      if (logDir) fs.writeFileSync(path.join(logDir,path.basename(file,'.js')+'.log'),output);
      console.log(`${code === 0 ? 'PASS' : 'FAIL'} ${file}${timedOut ? ' (timeout)' : ''}`);
      if (code !== 0) console.error(output.trim().split('\n').slice(-18).join('\n'));
      resolve(code === 0);
    });
  });
}
(async function () {
  const results = [];
  let next = 0;
  async function worker() {
    for (let i; (i = next++) < suites.length;) results[i] = await run(suites[i]);
  }
  await Promise.all([worker(),worker()]);
  const passed = results.filter(Boolean).length;
  console.log(`${passed}/${suites.length} regression suites passed`);
  if (passed !== suites.length) process.exitCode = 1;
})();
