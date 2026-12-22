'use strict';
/* 平台验收：测试套件 + 资源同步同源校验 + 内容红线扫描。
 * 用法：node platform/scripts/run-tests.js
 *       node platform/scripts/run-tests.js --skip=effect,source-balance   迭代期快跑
 *       node platform/scripts/run-tests.js --only=storage-bridge,version-consistency
 *
 * 未知参数只提示、不改退出码（`--fast` 是 ci.js 的参数，不是本脚本的）。
 *
 * 全量约 2 分钟，其中 effect 与 source-balance 两个游戏规则大套件占掉绝大多数时间
 * （各自子进程超时上限 300s，串行跑、注意内存）；
 * 迭代期用 --skip 跳过它们，其余套件 10 秒内跑完。
 */
const suites = [
  { name: 'storage-bridge', mod: require('../tests/storage-bridge.test.js') },
  { name: 'entry-pool', mod: require('../tests/entry-pool.test.js') },
  { name: 'file-storage-backend', mod: require('../tests/file-storage-backend.test.js') },
  { name: 'effect', mod: require('../tests/effect.test.js') },
  { name: 'source-balance', mod: require('../tests/source-balance.test.js') },
  { name: 'ui-hooks', mod: require('../tests/ui-hooks.test.js') },
  { name: 'matter-core', mod: require('../tests/matter-core.test.js') },
  { name: 'asset-integrity', mod: require('../tests/sync-assets.test.js') },
  { name: 'version-consistency', mod: require('../tests/version-consistency.test.js') },
  { name: 'bump-version', mod: require('../tests/bump-version.test.js') },
  { name: 'independent-probe', mod: require('../tests/independent-probe.js') },
  { name: 'lifecycle-boundaries', mod: require('../tests/lifecycle-boundaries.test.js') },
  /* event-order-lock 已退役（方案A删 event-type-map，顺序锁整体失效）。 */
  { name: 'sync-assets', mod: require('./sync-assets.js') },
  { name: 'content-scan', mod: require('./content-scan.js') }
];

const RUN_LIST = ['storage-bridge', 'entry-pool', 'file-storage-backend', 'effect', 'source-balance',
  'ui-hooks', 'matter-core', 'asset-integrity', 'version-consistency', 'bump-version', 'independent-probe',
  'lifecycle-boundaries'];

/* --skip=a,b 跳过指定套件；--only=a,b 只跑指定套件 */
function argList(name) {
  const hit = process.argv.find(a => a.indexOf(name + '=') === 0);
  return hit ? hit.slice(name.length + 1).split(',').map(s => s.trim()).filter(Boolean) : [];
}
const SKIP = argList('--skip');
const ONLY = argList('--only');
const ACTIVE = RUN_LIST.filter(n => (ONLY.length ? ONLY.indexOf(n) >= 0 : true) && SKIP.indexOf(n) < 0);

/* 未知参数兜底：本脚本只认 --skip= 与 --only=。此前误传 --fast 会静默跑全量
 * （effect / source-balance 都要跑），这里明确提示；只提示不改退出码，
 * 现有调用方（regression.js / ci.js）不受影响。 */
const KNOWN_ARG_PREFIX = ['--skip=', '--only='];
const unknownArgs = process.argv.slice(2).filter(a => a.indexOf('--') === 0 &&
  !KNOWN_ARG_PREFIX.some(k => a.indexOf(k) === 0));
if (unknownArgs.length) {
  console.error('提示：未识别的参数 ' + unknownArgs.join(' ') +
    '（本脚本只支持 --skip=a,b 与 --only=a,b）。');
  console.error('      迭代期快跑请用 node platform/scripts/ci.js --fast。\n');
}

const byName = n => suites.find(s => s.name === n).mod;
let failed = 0;
let passed = 0;

function report(suite, name, ok, error) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + suite + ' / ' + name + (error ? ' :: ' + error : ''));
  ok ? passed++ : failed++;
}

console.log('== 全量验收 ==\n');
if (SKIP.length || ONLY.length) {
  console.log('套件筛选：' + (ONLY.length ? 'only=' + ONLY.join(',') : '') +
    (SKIP.length ? ' skip=' + SKIP.join(',') : '') +
    ' → 实际跑 ' + ACTIVE.length + '/' + RUN_LIST.length + '\n');
}

ACTIVE.forEach(name => {
  const t0 = Date.now();
  byName(name).run().forEach(r => report(name, r.name, r.ok, r.error));
  console.log('  (' + name + ' 用时 ' + ((Date.now() - t0) / 1000).toFixed(1) + 's)\n');
});

const syncResult = byName('sync-assets').sync();
[
  { name: 'Android 实际资源 SHA-256 与源文件、清单一致', ok: syncResult.identical },
  { name: 'index.html 引用的资源均存在', ok: syncResult.missing.length === 0 },
  { name: '同步覆盖完整运行清单', ok: syncResult.count === byName('sync-assets').collect().length }
].forEach(c => report('sync-assets', c.name, c.ok));
if (syncResult.missing.length) console.log('         missing: ' + syncResult.missing.join(', '));

const scanResult = byName('content-scan').scan();
[
  { name: '机械红线扫描无命中', ok: scanResult.hits.length === 0 },
  { name: '语义类已输出人工复核清单', ok: scanResult.contentFilesForManualReview > 0 }
].forEach(c => report('content-scan', c.name, c.ok));

console.log('\n' + passed + '/' + (passed + failed) + ' checks passed');
console.log('  synced assets : ' + syncResult.count);
console.log('  scanned files : ' + scanResult.scannedFiles);
console.log('  manual review : ' + scanResult.contentFilesForManualReview + ' content files (Q16 第 2/3 类)');
process.exit(failed ? 1 : 0);
