'use strict';
/* 真实服务与真实模板的边界：办理名额、面板量纲、政绩保存、家庭收支和重复操作。 */
const assert = require('assert');
const ST = require('./_loadbrowser.js')().ST, E = ST.rt.engine;
const G = ST.svc.gen, AP = ST.svc.apply, F = ST.svc.family, A = ST.svc.asset;
let checks = 0;
function eq(a, b, message) { assert.deepStrictEqual(a, b, message); checks++; }
function ok(value, message) { assert.ok(value, message); checks++; }
function state(seed = 73116) { const s = E.newRun(seed); ST.svc.entry.accept(s); return s; }
function marry(s, cand) {
  F.startCourt(s, cand);
  while (!F.canMarry(s)) {
    F.act(s, 'walk');
    s.date = ST.model.nextDate(s);
  }
  F.marry(s);
}
const s = state();
eq(ST.view.events.autoPlay(s, 'good'), 4, '自动办理应办满四件');
eq(G.slotsLeft(s), 0, '四件名额全部使用');
eq(s.cvLog.length, s.monthEvents.done.length, '每个真实办理都有档案');
eq(ST.view.events.autoPlay(s, 'good'), 0, '重复自动办理不重复结算');

// 专属面板 Δ 是千分比，不得随现值被重复乘第二次。
for (const gdp of [300, 1000, 20000]) {
  const p = state(); p.panels.gdp = gdp; p.panels.budget = 500; p.panels.debt = 750;
  AP.delta(p, { pan: { gdp: 1, fin: 1, debt: 1 } });
  ok(Math.abs(p.panels.gdp / gdp - 1.001) < 1e-10, 'GDP 只换算一次千分比');
  eq(p.panels.budget, 500.5, '财政别名同样只换算一次');
  eq(p.panels.debt, 750.75, '债务只换算一次');
}

const pol = state(); pol.polLedger = []; pol.attrs.pol = 0;
ST.model.addPol(pol, 10, '启动者贡献', { decayExempt: true });
ST.model.addPol(pol, 10, '普通政绩');
eq(pol.polLedger[0].decayExempt, true, '永久政绩标记进入真实台账');
pol.date.y += 20;
eq(ST.svc.promote.norms(pol).detail.polPts, 20, '沿用现行政绩永久有效规则');
const decay = ST.cfg.score.decay;
try {
  ST.cfg.score.decay = [{ maxYears: 999, coef: 0.1 }];
  eq(ST.svc.promote.norms(pol).detail.polPts, 11, '永久贡献标记与折权配置独立，旧档语义可保持');
} finally { ST.cfg.score.decay = decay; }

const chain = state(); chain.lv = 4; chain.post.kind = 'chief';
const p = ST.svc.project.start(chain, { name: '真实阶段结算', size: 1.5, cluster: 'transport', approved: true });
p.truth = { calc: 1, fund: 1, build: 1 };   /* 实情全好：结果由动作决定，不受实情干扰 */
const ci = ST.svc.project.makeInstance(chain, p);
chain.monthEvents = { items: [{ uid: ci.uid, chain: true }], done: [] };
const before = ST.model.polTotal(chain);
ST.view.events.autoDone(chain, 1);   /* 自动办理固定选第 0 档：核验（白核） */
eq(ST.model.polTotal(chain) - before, 0, '白核结算不记政绩（矩阵 idle 无政绩档）');
/* 推进档选项：折中推进落好档政绩，且只记一笔 */
const ci2 = ST.svc.project.makeInstance(chain, p);
const idx = ci2.opts.findIndex(o => o.act === 'condition');
ok(idx >= 0, '推进档选项存在');
chain.monthEvents = { items: [{ uid: ci2.uid, chain: true }], done: [] };   /* 打回后 attempt 变更，重建月事件 */
const before2 = ST.model.polTotal(chain);
ST.svc.gen.resolve(chain, ci2.uid, idx);
eq(ST.model.polTotal(chain) - before2, ST.svc.project.polOf(chain, p, ci2.opts[idx].tier), '折中推进只记一笔政绩');

const home = state(); home.age = 30; home.money = 50000;
const cand = F.offers(home, 4)[0];
marry(home, cand);
const prior = { net: home.attrs.net, rep: home.attrs.rep, meets: home.family.meetCount, spouse: home.family.spouse };
F.marry(home, F.offers(home, 4)[1]);
eq({ net: home.attrs.net, rep: home.attrs.rep, meets: home.family.meetCount, spouse: home.family.spouse },
  prior, '重复婚嫁不叠属性、不替换配偶');
const money = home.money, spent = A.init(home).spent;
const act = F.act(home, 'feast');
ok(act.ok, '真实家庭聚餐成功');
eq(home.money, money - act.cost, '家庭支出扣现金');
eq(home.asset.spent, spent + act.cost, '家庭支出进入累计账');
home.family.love = 90;
const rng = JSON.stringify(home.rng), preview = F.childPreview(home);
eq(F.childPreview(home), preview, '新生儿与费用预览稳定');
eq(JSON.stringify(home.rng), rng, '预览不消耗推进随机流');
const birth = F.haveChild(home);
ok(!!birth, '首次添丁成功');
eq(home.asset.spent, spent + act.cost + birth.cost, '添丁费用进入支出账');
eq(F.haveChild(home), null, '同月重复添丁无效');
home.date.m++;
eq(F.canChild(home), false, '下个月仍在间隔期');
home.date.y++;
ok(F.canChild(home), '一年后条件满足可考虑下一孩');

const poor = state(); poor.age = 30; marry(poor, F.offers(poor, 4)[0]); poor.family.love = 90;
poor.money = 3999; const poorBefore = JSON.stringify(poor);
eq(F.haveChild(poor), null, '资金不足不能扣成负现金');
eq(JSON.stringify(poor), poorBefore, '失败不写出生记录、不消耗随机流');

const bribe = state(); bribe.age = 30; marry(bribe, F.offers(bribe, 4)[0]);
bribe.family.spouse.risk = 100; // 保证走收礼分支，实际入账逻辑仍用真实服务。
const cleanCash = bribe.money, illegal = A.init(bribe).illegal;
F.yearEnd(bribe, []);
eq(bribe.money, cleanCash, '家人收礼不能变成干净工资现金');
ok(bribe.asset.illegal > illegal, '收礼记入可追缴的非法所得');
ok(bribe.riskLedger.integrity > 0, '收礼留下廉政线索');
console.log(checks + '/' + checks + ' PASS：系统边界与家庭收支');
