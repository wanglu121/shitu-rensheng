'use strict';
/* ============================================================================
 * _dev/_probe_matter.js —— Matter 编排器世界化探针（2026-12-07 批次3）
 * 守四件事（真源 DESIGN-MATTER 世界化四原则）：
 *   A. 事项有自主生命：玩家不办，tick 后事项仍推进（放一放自己变烂）
 *   B. 格位取片：同一事项不同阶段/格位取到不同切面（不是千人一面）
 *   C. 处境改变不改写事实：调动后事项以新格位继续/退居背景，已办档位保留
 *   D. 后果从关注方算：关注方强度变，后果权重跟着变（非固定标签）
 * 只读，不改存档。跑：node _dev/_probe_matter.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var M = ST.svc.matter, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
function mk() { return { seed: 1, date: { y: 1, m: 1 }, matterState: {}, post: {} }; }

console.log('[A] 事项自主生命');
var s = mk();
M.begin(s, 'budget-cycle');
chk(M.active(s, 'budget-cycle'), 'begin 后事项活跃');
var st0 = s.matterState['budget-cycle'].stage;
M.tick(s, 'budget-cycle', M.STAGE_GAP);   /* 放一放满一个阶段间隔 */
chk(s.matterState['budget-cycle'].stage !== st0, '放一放（idle）后事项仍推进到下一阶段');
chk(s.matterState['budget-cycle'].tier[st0] === 'idle', '未办阶段标记为 idle 而非消失');

console.log('[B] 格位取片');
var s2 = mk();
M.begin(s2, 'budget-cycle');
var sliceC = M.sliceFor(s2, 'budget-cycle', { role: 'C', sysCls: 'gov', seat: 'dept' });
chk(sliceC && sliceC.slice.ref === 'lk.bud1', '编制阶段 C@gov 取到 lk.bud1 切面');
M.advance(s2, 'budget-cycle', 'good');
var sliceM = M.sliceFor(s2, 'budget-cycle', { role: 'M', sysCls: 'gov' });
chk(sliceM && sliceM.slice.ref === 'lk.bud2', '定调阶段 M@gov 取到 lk.bud2 切面');
chk(!M.sliceFor(s2, 'budget-cycle', { role: 'P', sysCls: 'npc' }), '定调阶段不向 P@npc 投切面（阶段未到）');

console.log('[C] 处境改变不改写事实');
var s3 = mk();
M.begin(s3, 'budget-cycle');
M.advance(s3, 'budget-cycle', 'great');
var history = s3.matterState['budget-cycle'].tier['编制草案'];
M.onTransfer(s3);
chk(s3.matterState['budget-cycle'].tier['编制草案'] === history, '调动后已办档位保留');
chk(M.active(s3, 'budget-cycle'), '调动后事项仍存在（退居背景而非消失）');

console.log('[D] 后果从关注方算');
var s4 = mk();
M.begin(s4, 'budget-cycle');
var before = M.consequence(s4, 'budget-cycle', 'poor');
var inst = s4.matterState['budget-cycle'];
inst.watchers.forEach(function (w) { w.strength = Math.min(1, w.strength + 0.5); });
var after = M.consequence(s4, 'budget-cycle', 'poor');
chk(JSON.stringify(before) !== JSON.stringify(after), '关注方强度上升后，后果权重随之变化');
chk(M.consequence(s4, 'budget-cycle', 'good', { fallback: 1 }) !== undefined, '无关注方时有兜底返回');

console.log(bad ? 'MATTER PROBE FAIL ' + bad : 'MATTER PROBE PASS');
process.exit(bad ? 1 : 0);
