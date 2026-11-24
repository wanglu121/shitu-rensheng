/* ============================================================================
 * _dev/_probe_signal.js —— signal 四档判定验证（2026-11-25 #303）
 * signal 是目标岗位的「培养价值/变动信号」四档（重用/历练/平调/边缘），
 * 独立于 pv、不进 pv，按目标岗位的条线含金量 + 岗位核心度 + 变动性质判定。
 *
 * 本探针直接构造候选对象，覆盖 type × 含量（条线权重 × 核心度）全组合，
 * 验证 OF.signalOf 的四档输出符合拍板口径：
 *   闲职/降级 → 边缘（变动性质本身即搁置，不参含量）
 *   晋升：v≥0.70 重用，否则 历练
 *   平级重用：v≥0.70 重用，v≥0.45 历练，否则 平调
 *   轮岗：v≥0.70 重用，否则 平调
 * 其中 v = (条线权重 + 核心度) / 2，条线权重取 deptprofiles tier
 * （core 1.0 / major 0.7 / minor 0.45 / second 0.25）。
 *
 * 跑：node _dev/_probe_signal.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/appoint.js', 'L2-services/offers.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, DP = ST.cfg.deptprofiles;

var fails = 0, total = 0;
function check(name, got, want) {
  total++;
  if (got !== want) { fails++; console.log('  ✗ ' + name + '：got=' + got + ' want=' + want); }
}

/* 直接测 signalOf：构造候选对象，指定 type + line + core */
function sig(type, line, core) {
  return OF.signalOf({ type: type, line: line, core: core });
}

/* ---- 1. 闲职/降级 → 边缘（不参含量，即使高含金量也边缘）---- */
check('idle+核心线+核心度', sig('idle', 'org', 1.0), 'edge');
check('idle+二线+低核心', sig('idle', 'policy', 0.20), 'edge');
check('demote+核心线+核心度', sig('demote', 'fin', 1.0), 'edge');
check('demote+minor线', sig('demote', 'tax', 0.45), 'edge');

/* ---- 2. 晋升：v≥0.70 重用，否则 历练 ---- */
/* v=(1.0+1.0)/2=1.0 ≥0.70 → 重用 */
check('promote+core线+core1.0', sig('promote', 'org', 1.0), 'reuse');
/* v=(1.0+0.7)/2=0.85 ≥0.70 → 重用 */
check('promote+core线+0.7', sig('promote', 'org', 0.7), 'reuse');
/* v=(0.7+0.7)/2=0.70 ≥0.70 → 重用（边界） */
check('promote+major线+0.7', sig('promote', 'mca', 0.7), 'reuse');
/* v=(1.0+0.45)/2=0.725 ≥0.70 → 重用 */
check('promote+core线+0.45', sig('promote', 'org', 0.45), 'reuse');
/* v=(0.7+0.45)/2=0.575 <0.70 → 历练 */
check('promote+major线+0.45', sig('promote', 'mca', 0.45), 'train');
/* v=(0.45+0.45)/2=0.45 <0.70 → 历练 */
check('promote+minor线+0.45', sig('promote', 'tax', 0.45), 'train');
/* v=(0.45+0.25)/2=0.35 <0.70 → 历练 */
check('promote+minor线+0.25', sig('promote', 'tax', 0.25), 'train');
/* v=(0.25+0.25)/2=0.25 <0.70 → 历练 */
check('promote+second线+0.25', sig('promote', 'policy', 0.25), 'train');

/* ---- 3. 平级重用：v≥0.70 重用，v≥0.45 历练，否则 平调 ---- */
check('reuse+core线+core1.0', sig('reuse', 'org', 1.0), 'reuse');
check('reuse+major线+0.7', sig('reuse', 'mca', 0.7), 'reuse');
/* v=(0.7+0.45)/2=0.575 ≥0.45 → 历练 */
check('reuse+major线+0.45', sig('reuse', 'mca', 0.45), 'train');
/* v=(0.45+0.45)/2=0.45 ≥0.45 → 历练（边界） */
check('reuse+minor线+0.45', sig('reuse', 'tax', 0.45), 'train');
/* v=(0.45+0.25)/2=0.35 <0.45 → 平调 */
check('reuse+minor线+0.25', sig('reuse', 'tax', 0.25), 'level');
/* v=(0.25+0.25)/2=0.25 <0.45 → 平调 */
check('reuse+second线+0.25', sig('reuse', 'policy', 0.25), 'level');

/* ---- 4. 轮岗：v≥0.70 重用，否则 平调 ---- */
check('rotate+core线+core1.0', sig('rotate', 'org', 1.0), 'reuse');
check('rotate+major线+0.7', sig('rotate', 'mca', 0.7), 'reuse');
/* v=(0.7+0.45)/2=0.575 <0.70 → 平调 */
check('rotate+major线+0.45', sig('rotate', 'mca', 0.45), 'level');
check('rotate+minor线+0.45', sig('rotate', 'tax', 0.45), 'level');
check('rotate+second线+0.25', sig('rotate', 'policy', 0.25), 'level');

/* ---- 5. 无 type 兜底：按含量定 ---- */
check('无type+core线+core1.0', sig('', 'org', 1.0), 'reuse');
check('无type+major线+0.7', sig('', 'mca', 0.7), 'reuse');
check('无type+minor线+0.45', sig('', 'tax', 0.45), 'train');
check('无type+second线+0.25', sig('', 'policy', 0.25), 'level');

/* ---- 6. 空候选兜底 ---- */
check('null候选', OF.signalOf(null), 'edge');
/* 空对象：无 type/line，core 默认 0.70，line 回落 minor 0.45，
 * v=(0.45+0.70)/2=0.575，走兜底 v≥0.45 → 历练（真实候选总有完整字段，此为兜底验证） */
check('空对象', OF.signalOf({}), 'train');

/* ---- 7. signalName 映射 ---- */
check('signalName reuse', OF.signalName('reuse'), '重用');
check('signalName train', OF.signalName('train'), '历练');
check('signalName level', OF.signalName('level'), '平调');
check('signalName edge', OF.signalName('edge'), '边缘');
check('signalName 未知', OF.signalName('xxx'), '');

/* ---- 8. 真实条线 id 验证（deptprofiles 实际 id，确认 tierWeight 查得到）---- */
/* org=core(1.0), fin=core(1.0), pub=core(1.0), edu=core(1.0), dev=core(1.0) */
check('真实id org', sig('reuse', 'org', 1.0), 'reuse');
check('真实id fin', sig('reuse', 'fin', 1.0), 'reuse');
/* mca=major(0.7), health=major(0.7) */
check('真实id mca', sig('reuse', 'mca', 0.7), 'reuse');
/* tax=minor(0.45), tobacco=minor(0.45) */
check('真实id tax', sig('reuse', 'tax', 0.45), 'train');
/* policy=second(0.25) */
check('真实id policy', sig('reuse', 'policy', 0.25), 'level');
/* gov=core(1.0) */
check('真实id gov', sig('reuse', 'gov', 1.0), 'reuse');
/* superv=core(1.0)（事件路由重映射后 id，也在 LINES 里） */
check('真实id superv', sig('reuse', 'superv', 1.0), 'reuse');
/* 未知 id：tierWeight 回落 minor 0.45 */
check('未知id', sig('reuse', 'notexist', 0.45), 'train');

console.log('\nsignal 探针：' + (total - fails) + '/' + total + ' 通过' + (fails ? '，失败 ' + fails : '，全绿'));
process.exit(fails ? 1 : 0);
