/* 探针：项目链模板改造（第一波·第 3 步）——玩家视角黑盒断言，不入库
 * 断言面：
 *   1. 语料层模板 opts 全有 act、无 tier（四族 tpl + 竞争链；变体只改 title/body）。
 *   2. makeInstance 的 tier 由 act 推导，与旧四档映射一致（verify→great 等）。
 *   3. P.start 掷实情：三维在 0..1，同种子同项目可复现，不同项目有差异。
 *   4. 卡面带【线索】；实情全好/全差时线索文案不同；p.truth 缺失不炸无线索。
 *   5. 重考卡四选项带动作标签，瞒报项 divert:'abort'。
 *   6. 专项场景四动作映射 projectCatalogActs。
 * 用法：node _dev/_probe_projecttypes.cjs（加载走 _loadbrowser，与真机同 RNG 流） */
'use strict';
const ST = require('./_loadbrowser')().ST;
const P = ST.svc.project;
const makeOffice = require('./_office-fixture')(ST);
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; } else { fail++; console.log('FAIL: ' + msg); } }

function state(seed) { const s = makeOffice('gov', 'M', seed || 71001); ST.rt.engine.reinitPanels(s, true); return s; }

/* ---- 1. 语料层模板形状 ---- */
const T = ST.content.projectTypes;
ok(T && T.ind && T.eng && T.liv && T.gen, '语料层应有四族类型定义');
['ind', 'eng', 'liv', 'gen'].forEach(function (fam) {
  const def = T[fam];
  ok(def.nodes && def.nodes.length === 4, fam + ' 应有四节点序列');
  def.nodes.forEach(function (n) {
    ok(n.dims && n.dims.length > 0, fam + '.' + n.id + ' 应声明实情维度');
    ok(n.clues && Object.keys(n.clues).length > 0, fam + '.' + n.id + ' 应有线索词汇');
    n.dims.forEach(function (d) {
      ['good', 'mid', 'bad'].forEach(function (b) {
        ok(n.clues[d] && typeof n.clues[d][b] === 'string' && n.clues[d][b].length > 0,
          fam + '.' + n.id + ' 线索 ' + d + '/' + b + ' 应有文案');
      });
    });
  });
  Object.keys(def.tpl).forEach(function (stId) {
    const tpl = def.tpl[stId];
    ok(typeof tpl.title === 'string' && typeof tpl.body === 'string', fam + '.' + stId + ' 应有标题正文');
    if (tpl.opts) tpl.opts.forEach(function (o, i) {
      ok(!('tier' in o), fam + '.' + stId + ' opt' + i + ' 不应再带档位标签');
      ok(['verify', 'condition', 'defer', 'push'].indexOf(o.act) >= 0,
        fam + '.' + stId + ' opt' + i + ' 应声明动作（got ' + o.act + '）');
    });
  });
});
const V = ST.content.projectVariants;
ok(V && V.ind && V.ind.build_good && V.ind.build_bad, '变体语料应就位');
Object.keys(V).forEach(function (fam) {
  Object.keys(V[fam]).forEach(function (k) {
    ok(!('opts' in V[fam][k]), '变体 ' + fam + '.' + k + ' 只改标题正文，不应带 opts');
  });
});
const CP = ST.content.projectComp;
ok(CP && CP.init && CP.init.opts, '竞争链语料应就位');
Object.keys(CP).forEach(function (k) {
  if (CP[k].opts) CP[k].opts.forEach(function (o, i) {
    ok(!('tier' in o), '竞争链 ' + k + ' opt' + i + ' 不应再带档位标签');
    ok(['verify', 'condition', 'defer', 'push'].indexOf(o.act) >= 0, '竞争链 ' + k + ' opt' + i + ' 应声明动作');
  });
});
ok(JSON.stringify(ST.content.projectCatalogActs) === JSON.stringify(['verify', 'condition', 'defer', 'conceal']),
  '专项目录四动作映射应为 verify/condition/defer/conceal');

/* ---- 2+3. P.start 实情掷点 + makeInstance 档位推导 ---- */
const s1 = state(71001);
const p1 = P.start(s1, { size: 2.0, cluster: 'transport' });   /* eng 族，4 段 */
ok(p1.truth && typeof p1.truth === 'object', 'P.start 后项目应带实情');
['calc', 'fund', 'build'].forEach(function (d) {
  ok(typeof p1.truth[d] === 'number' && p1.truth[d] >= 0 && p1.truth[d] <= 1, '实情 ' + d + ' 应在 0..1 内');
});
const s1b = state(71001);
const p1b = P.start(s1b, { size: 2.0, cluster: 'transport' });
ok(JSON.stringify(p1.truth) === JSON.stringify(p1b.truth), '同种子同参数实情应可复现');
const s1c = state(71002);
const p1c = P.start(s1c, { size: 2.0, cluster: 'transport' });
/* 实情种子取项目编号（非局种子）：同编号同实情——跨局同月首个项目实情一致
 * 是第 2 步定稿的「重开均复现」设计。这里验证编号敏感性：换编号换实情。 */
const tDiff = ST.svc.mattertype.rollTruth('', '999-202601', { family: 'eng', band: 'county', size: 2.0 });
ok(JSON.stringify(tDiff) !== JSON.stringify(p1.truth), '不同项目编号实情应有差异');

const ins1 = P.makeInstance(s1, p1);
ok(ins1.body.indexOf('【线索】') >= 0, '卡面应带【线索】段');
ok(ins1.opts.length === 4, '常规节点应四选项');
const ACT_TIER = { verify: 'great', condition: 'good', defer: 'pass', push: 'poor', conceal: 'poor' };
/* 第 4 步起 tier 由动作×实情查矩阵得出（卡面预演=结算结果），不再静态推导 */
const MTp = ST.svc.mattertype;
function projTier(p, stage, act) {
  const def = MTp.get(p.typeKey || '', ST.svc.project.familyOf(p.cluster));
  const band = MTp.truthBandAt(def, stage, p.truth || { calc: 0.5, fund: 0.5, build: 0.5 });
  const col = MTp.matrixColumn(act, band);
  let res = MTp.MATRIX[act][col] || {};
  if (act === 'conceal' && res.advance === true && !res.tier) res = Object.assign({}, res, { tier: 'poor' });
  return res.tier || ACT_TIER[act] || 'pass';
}
ins1.opts.forEach(function (o, i) {
  ok(projTier(p1, 'init', o.act) === o.tier, 'opt' + i + ' tier 应与矩阵投影一致（act=' + o.act + ' tier=' + o.tier + '）');
});
ok(ins1.opts[3].act === 'push', '第四档动作应为 push');

/* ---- 4. 线索随实情变化；truth 缺失不炸 ---- */
const s2 = state(71001);
const p2 = P.start(s2, { size: 2.0, cluster: 'transport' });
p2.truth = { calc: 0.95, fund: 0.95, build: 0.95 };
const insGood = P.makeInstance(s2, p2);
p2.truth = { calc: 0.05, fund: 0.05, build: 0.05 };
const insBad = P.makeInstance(s2, p2);
ok(insGood.body.indexOf('【线索】') >= 0 && insBad.body.indexOf('【线索】') >= 0, '强制实情后仍应有线索');
ok(insGood.body.split('【线索】')[1] !== insBad.body.split('【线索】')[1], '实情全好与全差的线索文案应不同');
delete p2.truth;
const insNoTruth = P.makeInstance(s2, p2);
ok(insNoTruth.body.indexOf('【线索】') < 0, 'p.truth 缺失（老档）应无线索且不炸');
ok(insNoTruth.opts.length === 4 && insNoTruth.opts[0].tier === 'great', '老档路径选项推导不受影响');

/* ---- 5. 重考卡动作标签 ---- */
const s3 = state(71001);
const p3 = P.start(s3, { size: 2.0, cluster: 'transport' });
p3.blocked = 'conditions';
const insBlk = P.makeInstance(s3, p3);
ok(insBlk.opts.length === 4, '重考卡应四选项');
ok(insBlk.opts[0].act === 'verify' && insBlk.opts[1].act === 'condition' &&
   insBlk.opts[2].act === 'defer' && insBlk.opts[3].act === 'conceal', '重考卡动作应为 verify/condition/defer/conceal');
/* 第 4 步起烂尾由矩阵 collapse 决定（瞒报×实情差），选项不再自带 divert 标记 */
ok(!('divert' in insBlk.opts[3] && insBlk.opts[3].divert === 'abort'), '瞒报项不再自带烂尾 divert（触发改由结算结果）');
insBlk.opts.forEach(function (o, i) {
  ok(projTier(p3, 'init', o.act) === o.tier, '重考卡 opt' + i + ' tier 应与矩阵投影一致');
});

/* ---- 6. 专项场景动作映射 ---- */
const s4 = state(71001);
const p4 = P.start(s4, { size: 1.5, cluster: 'commerce_soe', typeKey: 'library' });
ok(!!p4.typeKey, '专项项目应带 typeKey');
const ins4 = P.makeInstance(s4, p4);
if (ins4.coreKey.indexOf('project.') === 0 && ins4.opts.length === 4) {
  const acts = ins4.opts.map(function (o) { return o.act; });
  ok(JSON.stringify(acts) === JSON.stringify(ST.content.projectCatalogActs),
    '专项场景动作应按目录顺序映射（got ' + acts.join(',') + '）');
} else {
  ok(ST.content.projectScene === undefined, '无专项场景时不应强行断言（coreKey=' + ins4.coreKey + '）');
}

console.log('probe projecttypes: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
