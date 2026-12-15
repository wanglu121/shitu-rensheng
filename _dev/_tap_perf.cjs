/* 触控流畅度测量（CDP 版）：真实时钟，量点击同步耗时
 * 用法：node _dev/_tap_perf.cjs   （内部调 /usr/bin/python3 跑 CDP） */
var cp = require('child_process');
var path = require('path');
var py = path.join(__dirname, '_tap_perf_cdp.py');
var r = cp.spawnSync('/usr/bin/python3', [py], { timeout: 180000, encoding: 'utf8' });
process.stdout.write(r.stdout || '');
if (r.stderr) process.stderr.write(r.stderr);
process.exit(r.status || 0);
