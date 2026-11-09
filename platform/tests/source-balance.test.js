'use strict';
/* 事件来源配平（用户 2026-11-10：「上级下发的会不会太多了」）
 * ----------------------------------------------------------------------------
 * 背景：内容库 bureau 737 / people 139 / cross 81 / key 62，抽取侧原先没有来源
 * 配额，实测 20% 的月份六张卡清一色「上级下发」。
 * 现在三处配平：P.draw 的 1/sqrt(条数) 权重、G.refill 预留 40% 非 bureau、
 * G.monthly 末尾 rebalanceFinalItems（单来源 ≤ 半数，可从通用线借 people/cross）。
 *
 * 为什么单独成文件、且用子进程：本组抽样要跑 12 局 × 24 月，
 * 若和 effecttest 同进程，前序用例推进过的引擎状态会让结果偏移（实测多 21 次
 * 「六月同源」）。独立进程 + 干净加载才有可比性。
 *
 * 用法：由 platform/scripts/run-tests.js 调用 run()，返回 [{name, ok, error}]。
 */
const cp = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

function run() {
  const results = [];
  let out = '';
  try {
    out = cp.execFileSync(process.execPath, [path.join(ROOT, '_dev', 'sourcetest.js')], {
      encoding: 'utf8', timeout: 180000, cwd: ROOT
    });
  } catch (e) {
    out = (e.stdout || '') + (e.stderr || ('\n[exception] ' + e.message));
  }
  const m = out.match(/(\d+)\s+passed,\s*(\d+)\s+failed/);
  if (!m) {
    results.push({ name: 'sourcetest 未能运行（无结果行）', ok: false, error: out.slice(-600) });
    return results;
  }
  const passed = parseInt(m[1], 10), failed = parseInt(m[2], 10);
  results.push({ name: '事件来源配平（' + passed + ' 项）', ok: failed === 0 && passed >= 2 });
  if (failed > 0) {
    out.split('\n').forEach(function (l) {
      if (l.indexOf('FAIL') >= 0) results.push({ name: l.trim(), ok: false });
    });
  }
  return results;
}

module.exports = { run };
