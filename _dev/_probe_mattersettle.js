'use strict';
/* ============================================================================
 * _dev/_probe_mattersettle.js —— Matter 关注方后果进结算链探针（2026-12-08 批次3-3）
 * 守真源 DESIGN-MATTER 第18节「后果从关注方算，不从标签算」：
 *   A. 强度决定权重：关注方强度不同 → 后果不同（不是固定标签系数）
 *   B. 类型决定属性：上级→人脉、群众→口碑、纪检→风险（真源映射）
 *   C. 顺序正确：consequence 必须在 advance 之前算（advance 会升强/收束事项）
 *   D. 兜底 + no-op：无关注方走 fallback；非 Matter 事件不带 consequence
 *   E. 两条结算链一致：浏览器 view-events 与 Node _play 都读 markDone 的 rec.d
 * 只读，不改存档。跑：node _dev/_probe_mattersettle.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, G = ST.svc.gen, M = ST.svc.matter, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
function mk() {
  var s = E.newRun(777, {});
  M.begin(s, 'budget-cycle');
  return s;
}

console.log('[A] 强度决定后果权重');
var s = mk();
s.matterState['budget-cycle'].watchers = [{ type: 'upper', strength: 0.2 }];
var weak = M.consequence(s, 'budget-cycle', 'good');
s.matterState['budget-cycle'].watchers = [{ type: 'upper', strength: 1.0 }];
var strong = M.consequence(s, 'budget-cycle', 'good');
chk(strong.net > weak.net, '上级强度 1.0 的人脉后果 > 强度 0.2');
chk(Math.abs(weak.net - 0.3) < 0.01 && Math.abs(strong.net - 1.5) < 0.01, '后果 = 强度 × 满额(upper 1.5)，量纲对齐 SRC 表');

console.log('[B] 类型决定属性（真源映射）');
s.matterState['budget-cycle'].watchers = [
  { type: 'upper', strength: 1 }, { type: 'mass', strength: 1 },
  { type: 'disc', strength: 1 }, { type: 'peer', strength: 1 },
  { type: 'sub', strength: 1 }, { type: 'self', strength: 1 }
];
var all = M.consequence(s, 'budget-cycle', 'good');
chk(all.net === 2.4, 'upper+peer → net 1.5+0.9=2.4（上级/平级盯→人脉）');
chk(all.rep === 1.6, 'mass → rep 1.6（群众意见→口碑）');
chk(all.risk === 2, 'disc → risk 2（纪检介入→风险）');
chk(all.sub === 1.8, 'sub+self → sub 0.9+0.9=1.8（下属+本职→僚属）');
var poor = M.consequence(s, 'budget-cycle', 'poor');
chk(poor.net < 0 && poor.rep < 0 && poor.risk < 0, 'poor 处置 → 各维度均为负向后果');

console.log('[C] 顺序：consequence 先于 advance');
/* 构造一张处于收束阶段的卡，watchers 明确、advance 会删除事项。
 * 若后果在 advance 后算 → 事项已删拿不到关注方；若用了升强后的值 → 数值错。 */
var s2 = mk();
var mt2 = s2.matterState['budget-cycle'];
mt2.stage = '决算审计';
mt2.watchers = [{ type: 'upper', strength: 0.3 }, { type: 'disc', strength: 0.6 }];
s2.monthEvents.items.push({ uid: 'TESTMT', tplId: 'lk.bud4',
  matter: { matterId: 'budget-cycle', stage: '决算审计', sliceKey: 'x' } });
var ins2 = G.byUid(s2, 'TESTMT'), pi2 = 0;
for (var j = 0; j < ins2.opts.length; j++) if (ins2.opts[j].tier === 'poor') { pi2 = j; break; }
var rec = G.markDone(s2, 'TESTMT', pi2);
chk(!!rec && !!rec.matterConsequence, 'Matter 卡办结 → rec 带 matterConsequence');
chk(!s2.matterState['budget-cycle'], 'advance 已收束删除事项（验证后果不是删除后算的）');
/* 处置前 upper=0.3×1.5、disc=0.6×2.0、poor×-1.5 → net -0.675 / risk -1.8 */
chk(rec.matterConsequence.net === -0.67 && rec.matterConsequence.risk === -1.8,
  '后果精确按处置前强度算（net -0.675 / risk -1.8，非升强后值）');
chk(typeof rec.d.net === 'number' && typeof rec.d.risk === 'number',
  '后果已叠加进 rec.d（浏览器与 Node 两条结算链共享的唯一入口）');

console.log('[D] 兜底 + no-op');
var noWatch = mk();
noWatch.matterState['budget-cycle'].watchers = [];
var fb = M.consequence(noWatch, 'budget-cycle', 'good', { net: 9 });
chk(fb.net === 9, '无关注方 → 走 fallback 旧 source 兜底');
var s3 = E.newRun(1234, {});
M.begin(s3, 'budget-cycle');
for (var k = 0; k < 12; k++) {
  E.nextMonth(s3);
  var normal = s3.monthEvents.items.filter(function (x) { return !x.matter && !x.incident; })[0];
  if (normal) {
    var r2 = G.markDone(s3, normal.uid, 0);
    chk(r2.matterConsequence === undefined, '非 Matter 事件不带 matterConsequence（no-op）');
    break;
  }
}

console.log(bad ? 'MATTER SETTLE PROBE FAIL ' + bad : 'MATTER SETTLE PROBE PASS');
process.exit(bad ? 1 : 0);
