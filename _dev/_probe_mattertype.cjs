/* 探针：类型定义层 schema（第一波·第 2 步）——玩家视角黑盒断言，不入库 */
'use strict';
const ST = require('./_loadall.js')();
const M = ST.svc.mattertype;
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; } else { fail++; console.log('FAIL: ' + msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + '（got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b) + '）'); }
function throws(fn, msg) { try { fn(); ok(false, msg + '（未抛错）'); } catch (e) { ok(String(e.message).indexOf('mattertype:') === 0, msg + '（抛了但信息不对: ' + e.message + '）'); } }

/* 1. 确定性：同项目编号同类型 → 同实情；换编号 → 分布变化 */
const t1 = M.rollTruth('', '1-202612', { family: 'ind', band: 'county', size: 1.5 });
const t2 = M.rollTruth('', '1-202612', { family: 'ind', band: 'county', size: 1.5 });
eq(t1, t2, '同种子两次掷点应完全一致');
const t3 = M.rollTruth('', '2-202612', { family: 'ind', band: 'county', size: 1.5 });
ok(JSON.stringify(t1) !== JSON.stringify(t3), '不同项目编号实情应有差异');
['calc', 'fund', 'build'].forEach(d => {
  ok(typeof t1[d] === 'number' && t1[d] >= 0 && t1[d] <= 1, '实情 ' + d + ' 应在 0..1 内');
});

/* 2. 联动先验：虚测算常伴虚资金 */
M.define({ key: 'T_LINK', family: 'gen',
  priors: { calc: { base: 0, spread: 0 }, fund: { base: 0.8, spread: 0 },
    linkage: [{ from: 'calc', to: 'fund', below: 0.4, shift: -0.5 }] } });
const tl = M.rollTruth('T_LINK', '9-202601', {});
ok(tl.calc === 0, '联动用例 calc 应为 0');
ok(Math.abs(tl.fund - 0.3) < 1e-9, '联动后 fund 应为 0.3（got ' + tl.fund + '）');

/* 3. 成色档阈值 */
eq(M.bandOf(0.6), 'good', '0.6 应为 good');
eq(M.bandOf(0.4), 'bad', '0.4 应为 bad');
eq(M.bandOf(0.5), 'mid', '0.5 应为 mid');

/* 3b. 结算矩阵落列：mid 档按动作分流 */
eq(M.matrixColumn('push', 'mid'), 'bad', 'push 对 mid 应按实情差处理');
eq(M.matrixColumn('push', 'bad'), 'bad', 'push 对 bad 落差列');
eq(M.matrixColumn('verify', 'mid'), 'good', 'verify 对 mid 走好侧');
eq(M.matrixColumn('condition', 'mid'), 'good', 'condition 对 mid 走好侧');
eq(M.matrixColumn('defer', 'bad'), 'bad', 'defer 对 bad 落差列');

/* 4. 族级默认继承：未注册类型回落族默认；注册类型只写差异继承其余 */
const famEng = M.get('未注册类型', 'eng');
ok(famEng.inherited === true, '未注册类型应标记 inherited');
ok(Math.abs(famEng.priors.build.spread - 0.26) < 1e-9, 'eng 族 build spread 应为 0.26');
M.define({ key: 'T_PART', family: 'liv', priors: { calc: { base: 0.5, spread: 0.1 } } });
const tp = M.get('T_PART');
ok(Math.abs(tp.priors.calc.base - 0.5) < 1e-9, '类型自写 calc.base 应生效');
ok(Math.abs(tp.priors.fund.base - 0.56) < 1e-9, '未写的 fund 应继承 liv 族默认 0.56');
ok(tp.nodes.length === 4 && tp.nodes[0].id === 'init', '未写节点序列应继承项目链四节点');

/* 5. 校验：重复注册、未知动作、未知维度、未知族都当场报错 */
M.define({ key: 'T_DUP' });
throws(() => M.define({ key: 'T_DUP' }), '重复注册应报错');
throws(() => M.define({ key: 'T_BADACT', nodes: [{ id: 'x', acts: ['fire'] }] }), '未知动作应报错');
throws(() => M.define({ key: 'T_BADDIM', nodes: [{ id: 'x', dims: ['luck'] }] }), '未知维度应报错');
throws(() => M.define({ key: 'T_BADFAM', family: 'nope' }), '未知族应报错');
throws(() => M.define({ key: 'T_DUPNODE', nodes: [{ id: 'x' }, { id: 'x' }] }), '节点重复应报错');

/* 6. 结算矩阵完整性：设计稿第三节定稿表逐格核对 */
['verify', 'condition', 'defer', 'push', 'conceal'].forEach(a => {
  ok(M.MATRIX[a] && M.MATRIX[a].good && M.MATRIX[a].bad, '矩阵动作 ' + a + ' 应有 good/bad 两格');
});
eq(M.MATRIX.push.good.gapDelta, -1, 'push 实情好应提前一月');
eq(M.MATRIX.push.bad.exposure, 2, 'push 实情差暴露+2');
ok(M.MATRIX.push.bad.riskyEvent === true, 'push 实情差应排冒进事件');
eq(M.MATRIX.condition.bad.exposure, 1, 'condition 实情差暴露+1');
eq(M.MATRIX.condition.bad.advance, 'partial', 'condition 实情差应部分推进');
ok(M.MATRIX.verify.good.idle === true, 'verify 实情好应白核');
ok(M.MATRIX.verify.bad.defused === true && M.MATRIX.verify.bad.tier === 'good', 'verify 实情差应排雷且政绩良好');
ok(M.MATRIX.defer.good.baseline === true && M.MATRIX.defer.bad.baseline === true, 'defer 两档都走基准');
eq(M.MATRIX.conceal.good.exposure, 3, 'conceal 实情好暴露+3');
ok(M.MATRIX.conceal.good.auditRisk === true, 'conceal 实情好审计风险挂着');
ok(M.MATRIX.conceal.bad.collapse === true, 'conceal 实情差应进烂尾管道');

/* 7. 动作集：常规四动作；重考卡追加 conceal；类型可收窄 */
const acts = M.actsOf(M.get('T_PART'), 'init', false);
eq(acts.sort(), ['condition', 'defer', 'push', 'verify'], '常规节点应为四动作');
const actsBlocked = M.actsOf(M.get('T_PART'), 'init', true);
ok(actsBlocked.indexOf('conceal') >= 0, '重考卡应追加 conceal');
M.define({ key: 'T_NARROW', nodes: [{ id: 'init', acts: ['verify', 'defer'] }] });
eq(M.actsOf(M.get('T_NARROW'), 'init', false).sort(), ['defer', 'verify'], '类型收窄动作集应生效');

/* 8. 节点实情档：取相关维度最差档 */
const defW = M.get('T_PART');
eq(M.truthBandAt(defW, 'init', { calc: 0.9, fund: 0.1, build: 0.9 }), 'bad', 'init 看 calc/fund，fund 差则节点差');
eq(M.truthBandAt(defW, 'done', { calc: 0.1, fund: 0.1, build: 0.9 }), 'good', 'done 只看 build');

/* 9. 暴露度与事件钩子 */
const fakeP = {};
eq(M.exposureOf(fakeP), 0, '暴露度从零起');
M.addExposure(fakeP, 2); M.addExposure(fakeP, 3);
eq(M.exposureOf(fakeP), 5, '暴露度累加');
eq(M.hooksOf(M.get('T_PART')).exposureGate, { risky: 4, audit: 6 }, '未声明钩子应用默认阈值');
M.define({ key: 'T_HOOK', hooks: { exposureGate: { risky: 2, audit: 9 } } });
eq(M.hooksOf(M.get('T_HOOK')).exposureGate, { risky: 2, audit: 9 }, '类型钩子覆盖应生效');

/* 10. 真实项目链冒烟：P.start 建项后按项目编号掷实情，两个同种子状态结果一致 */
function mkState(seed) {
  return { seed: seed, date: { y: 2026, m: 12 }, name: '测试',
    post: { band: 'county', prov: '某省', city: '某市', county: '某县', deptKey: 'water', deptName: '水利局', place: '某县' },
    projects: [] };
}
const sA = mkState(777), sB = mkState(777);
const pA = ST.svc.project.start(sA, { name: '供水管网', size: 1.5, cluster: 'urban', line: 'water' });
const pB = ST.svc.project.start(sB, { name: '供水管网', size: 1.5, cluster: 'urban', line: 'water' });
ok(pA.id === pB.id, '同种子项目编号应一致（' + pA.id + '）');
const fam = ST.svc.project.familyOf(pA.cluster);
const trA = M.rollTruth(pA.typeKey || '', pA.id, { family: fam, band: pA.band, size: pA.size });
const trB = M.rollTruth(pB.typeKey || '', pB.id, { family: fam, band: pB.band, size: pB.size });
eq(trA, trB, '真实项目链上实情掷点应可复现');

/* 11. 线索槽位：空槽返回空数组，不炸 */
eq(M.cluesFor(defW, 'init', 'calc', 'good'), [], '未填线索槽位应返回空数组');

console.log('mattertype probe: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
