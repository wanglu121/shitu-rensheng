'use strict';
/* ============================================================================
 * _dev/_probe_generation.js —— 两源生成探针（2026-12-09 批次3）
 * 守真源 DESIGN-MATTER「事件从世界状态长出来」的三源之两源：
 *   A. 规则自检：生成规则合法、指向已注册 Matter（不锚定条数，随规则增删保持有效）
 *   B. 机制源：玩家做事（信号累积）达阈值 → 起事项；信号清零；不是随机抽卡
 *   C. 阈值源：世界状态越线（风险/家庭/环境/债务）→ 起事项
 *   D. 去重与冷却：活跃不重起、冷却内不重起、冷却过期可重起
 *   E. 发生学标签：实例记录实际来源（generatedBy/source），不是声明的 stage 兜底
 *   F. 真实流程：不手动 begin，跑长局两源自然产生事项；卡数恒 8/9；存档往返
 * 只读，不改存档。跑：node _dev/_probe_generation.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, G = ST.svc.gen, M = ST.svc.matter, GEN = M.generation, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 规则自检');
/* 断言口径（2026-12-19 修）：原探针硬编码「7 条 = 3 机制 + 4 阈值」，
 * M1 #5 新增 land-by-project / meeting-by-examine 两条机制规则后失效——
 * 内核逻辑正确、探针数字过期。改为不锚定条数、只锚定结构性事实：
 * 规则非空、两源都有人、校验全绿、机制规则必带 kind+minGap。
 * 以后再加规则不会误报，真出结构问题仍会红。 */
chk(GEN.rules.length > 0, '有生成规则（' + GEN.rules.length + ' 条）');
chk(GEN.check().length === 0, '规则校验全绿');
var mechRules = GEN.rules.filter(function (r) { return r.source === 'mechanism'; });
var thrRules = GEN.rules.filter(function (r) { return r.source === 'threshold'; });
chk(mechRules.length > 0, '机制源有规则（' + mechRules.length + ' 条）');
chk(thrRules.length > 0, '阈值源有规则（' + thrRules.length + ' 条）');
chk(GEN.rules.every(function (r) {
  return r.source !== 'mechanism' || (r.kind && typeof r.minGap === 'number');
}), '机制规则均带 kind 与 minGap（结构性约束，非条数锚定）');

console.log('[B] 机制源：信号累积达阈值');
var s = E.newRun(777, {});
GEN.signal(s, 'project');
chk(GEN.generate(s).length === 0, '单次项目信号不触发（需累积 2 次）');
GEN.signal(s, 'project');
var g1 = GEN.generate(s);
chk(g1.indexOf('sup-cycle') >= 0, '2 次项目信号 → 起 sup-cycle（机制互动后果）');
chk(s.matterSignals.project === 0, '触发后信号清零，避免反复触发');
chk(s.matterState['sup-cycle'].source === 'mechanism', '机制源事项 source 标 mechanism');
chk(s.matterState['sup-cycle'].generatedBy === 'sup-by-project', '记录具体生成规则 generatedBy');

console.log('[C] 阈值源：状态越线');
var s2 = E.newRun(1234, {});
chk(GEN.generate(s2).indexOf('jsd-cycle') < 0, '常态（risk 12）不触发 jsd');
s2.attrs.risk = 27;
var g2 = GEN.generate(s2);
chk(g2.indexOf('jsd-cycle') >= 0, '风险越线（27≥26）→ 起 jsd-cycle（状态阈值爆发）');
chk(s2.matterState['jsd-cycle'].source === 'threshold', '阈值源事项 source 标 threshold');
/* 家庭阈值：真字段 quarrel/love（非 tension/members） */
var s3 = E.newRun(42, {});
s3.family = s3.family || {};
s3.family.spouse = '测试配偶'; s3.family.love = 20;
chk(GEN.generate(s3).indexOf('pet-cycle') >= 0, '家庭不睦（love 20≤30）→ 起 pet-cycle');

console.log('[D] 去重与冷却');
var g3 = GEN.generate(s2);
chk(g3.indexOf('jsd-cycle') < 0, '事项活跃时不重起');
delete s2.matterState['jsd-cycle'];  /* 模拟收束 */
chk(GEN.generate(s2).indexOf('jsd-cycle') < 0, '冷却期内不重起');
s2.matterGenerated['jsd-by-risk'] -= 24;
chk(GEN.generate(s2).indexOf('jsd-cycle') >= 0, '冷却过期后可重起');

console.log('[E] 真实流程：不手动 begin，两源自然生成');
var seen = { mechanism: 0, threshold: 0 }, badCard = 0;
[777, 1234, 42].forEach(function (seed) {
  var sx = E.newRun(seed, {});
  for (var i = 0; i < 120; i++) {
    E.nextMonth(sx);
    var n = G.instances(sx).length;
    if (n !== 8 && n !== 9) badCard++;   /* 9 = 突发独立通道 */
    Object.keys(sx.matterState || {}).forEach(function (id) {
      var inst = sx.matterState[id];
      if (inst.generatedBy) {
        if (inst.source === 'mechanism') seen.mechanism++;
        if (inst.source === 'threshold') seen.threshold++;
      }
    });
    sx.monthEvents.items.filter(function (x) { return !x.incident; }).slice(0, 4)
      .forEach(function (it) { if (G.byUid(sx, it.uid)) G.markDone(sx, it.uid, 0); });
  }
  var snap = JSON.parse(JSON.stringify(sx));
  chk(!!snap.matterSignals && !!snap.matterGenerated, 'seed ' + seed + ' 存档往返保留生成状态');
});
chk(badCard === 0, '360 月真实流程卡数始终 8/9（生成不改卡数）');
chk(seen.mechanism > 0, '机制源在真实流程中自然触发（' + seen.mechanism + ' 次观测）');
chk(seen.threshold > 0, '阈值源在真实流程中自然触发（' + seen.threshold + ' 次观测）');

console.log(bad ? 'GENERATION PROBE FAIL ' + bad : 'GENERATION PROBE PASS');
process.exit(bad ? 1 : 0);
