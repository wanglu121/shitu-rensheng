'use strict';
/* 效应层（五本账/搁置代价/上级信任概率/项目核验政绩/条线区分）回归：
 * 规则层改动最容易把这批机制改坏而测试全绿 —— 因为旧断言不认识它们。
 * 这里以子进程跑 _dev/effecttest.js（全量加载 L0~L5 + L3，用真实规则层），
 * 把「N passed, M failed」折算成平台验收的 pass/fail 条目。 */
var cp = require('child_process');
var path = require('path');

var ROOT = path.resolve(__dirname, '..', '..');
var SCRIPT = path.join(ROOT, '_dev', 'effecttest.js');

function run() {
  var results = [];
  var out;
  try {
    out = cp.execFileSync(process.execPath, [SCRIPT], { encoding: 'utf8', timeout: 300000, cwd: ROOT });
  } catch (e) {
    out = (e.stdout || '') + (e.stderr || ('\n[exception] ' + e.message));
  }
  var m = out.match(/(\d+)\s+passed,\s*(\d+)\s+failed/);
  if (!m) {
    results.push({ name: 'effecttest 未能运行（无结果行）', ok: false, error: out.slice(-600) });
    return results;
  }
  var passed = parseInt(m[1], 10), failed = parseInt(m[2], 10);
  results.push({ name: '效应层机制断言（' + passed + ' 项）', ok: failed === 0 && passed >= 25 });
  if (failed > 0) {
    out.split('\n').forEach(function (l) {
      if (l.indexOf('FAIL') >= 0) results.push({ name: l.trim(), ok: false });
    });
  }
  return results;
}

module.exports = { run: run };
