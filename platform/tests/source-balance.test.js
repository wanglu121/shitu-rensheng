'use strict';
/* 事件来源配平（新核心口径，2026-12-20）
 * ----------------------------------------------------------------------------
 * 背景：旧口径按模板 source 分类，core2 事项不在模板库、全被误判为
 * bureau「上级下发」100%。现 _dev/sourcetest.js 按 core2 inboxSourceKind
 * 归大类（状态驱动/日常/项目/种子/非条线/属地/回箱/日历）断言配平。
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
      encoding: 'utf8', timeout: 300000, cwd: ROOT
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
  results.push({ name: '事件来源配平（' + passed + ' 项）', ok: failed === 0 && passed >= 4 });
  if (failed > 0) {
    out.split('\n').forEach(function (l) {
      if (l.indexOf('FAIL') >= 0) results.push({ name: l.trim(), ok: false });
    });
  }
  return results;
}

module.exports = { run };
