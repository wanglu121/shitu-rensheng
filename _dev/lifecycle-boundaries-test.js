'use strict';
/* 使用真实服务验证年中任职、跨年处分、培训择岗及个人财务的组合边界。 */
const assert = require('assert');
const ST = require('./_loadbrowser')().ST;
const make = require('./_office-fixture')(ST);
const E = ST.rt.engine, { promote: PR, punish: PUN, offers: OF, office: O, perf: PF } = ST.svc;
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }
function eq(actual, expected, message) { assert.deepStrictEqual(actual, expected, message); checks++; }
function time(s, y, m) {
  s.date = { y, m }; s.stats.months = (y - 1) * 12 + m - 1;
  s.age = 22 + y - 1;
  return s;
}
function qualified() {
  const s = time(make('fin', 'C'), 11, 6);
  s.lastPromoMonth = s.lastMoveMonth = 0;
  s.lvYears = s.postYears = E.getTenure(s, 'rank');
  s.polLedger = [{ y: 1, amount: 100000, decayExempt: true }];
  s.perf = { year: 10, score: 100, band: 'excellent' };
  s.attrs.health = 90;
  return s;
}
/* 2026-12-23 对齐新核心：年度绩效来自 Matter 核心账 core2.perfYear，
 * 手工往 s.acc 塞档位会被 syncAttrs 覆盖，所以按核心口径设分数。
 * weighted/weight = 当年加权分/权重 → 平均分 ×10 = 年度绩效。 */
function setYearPerf(s, weighted, weight) {
  s.core2 = s.core2 || {};
  s.core2.perfYear = { weighted: weighted, weight: weight, items: [] };
  return s;
}
for (const kind of ['fail', 'training']) {
  const s = qualified();
  if (kind === 'fail') s.perf.band = 'fail';
  if (kind === 'training') s.perfPlan = { stage: 1, y: 11, sinceMonth: s.stats.months };
  const before = JSON.stringify(s.rng);
  eq(PR.canApply(s).ok, false, kind + ' 在界面条件清单中被拒绝');
  eq(PR.tryPromote(s).called, false, kind + ' 在实际晋升入口中同样拒绝');
  eq(JSON.stringify(s.rng), before, '不满足条件不消耗晋升随机流');
}
const unfitCandidate=qualified();unfitCandidate.post.idle=true;unfitCandidate.attrs.health=30;
ok(PR.canApply(unfitCandidate).ok,'闲职健康差仍可申请晋升');
eq(PR.tryPromote(unfitCandidate).called,true,'健康不提前冻结实际晋升考察');
ok(PR.canApply(qualified()).ok, '正常且条件充分的干部仍可申请');

/* 平级调动的两条现行规则（2026-12-22 调速后）：
 *   ① 层级年限临近达标（距达标不足 12 个月）一律原地等考察——组织平调
 *      会重置岗位年限，平调不应抹掉即将到点的晋升资格；
 *   ② 层级年限尚远时，岗位任职满 24 个月且绩效良好以上才可能平级重用。
 * 旧断言只按「岗位任职 24 个月」判定，已与新规则不符：现按两条规则分别验证。 */
const midyear = qualified();
midyear.post = make('fin', 'D').post; midyear.lv = 4;
midyear.lastMoveMonth = midyear.stats.months - 23;
const oldStream = ST.svc.rng.stream;
try {
  ST.svc.rng.stream = (s, key) => key === 'reuse' ? { next: () => 0 } : oldStream(s, key);
  /* ① 层级年限临近达标：23 个月与 24 个月都不安排平调 */
  eq(PR.flatRules(midyear).kind, 'stay', '层级年限临近达标时不安排平级调动');
  eq(PR.flatRules(midyear).reason, '晋升年限临近达标，暂不平级调动', '临近达标时给出明确理由');
  midyear.stats.months++;
  eq(PR.flatRules(midyear).kind, 'stay', '满 24 个月但晋升年限临近，仍原地等考察');
  /* ② 层级年限尚远（刚晋升现级，年限重新起算）才谈得上平级重用 */
  const far = qualified();
  far.post = make('fin', 'D').post; far.lv = 4;
  far.lastPromoMonth = far.stats.months;
  far.lastMoveMonth = far.stats.months - 23;
  eq(PR.flatRules(far).kind, 'stay', '岗位任职未满 24 个月不安排平级重用');
  far.stats.months++;
  eq(PR.flatRules(far).kind, 'reuse', '层级年限尚远、满 24 个月且绩效良好以上仍可重用');
} finally { ST.svc.rng.stream = oldStream; }

/* 外部分析 R1 回归：副国级（lv11）任期届满 + 绩效不合格 → marginal，
 * applyOutcome 曾引用未定义 pr 抛 ReferenceError，且抛在日期已推进、
 * core 未推进之间。真实落岗状态改到副国级座位走完整人事窗。 */
const seniorMarginal = qualified();
seniorMarginal.lv = 11;
seniorMarginal.post.band = 'central'; seniorMarginal.post.kind = 'deputy';
seniorMarginal.post.title = '副总理'; seniorMarginal.post.sys = 'gov';
seniorMarginal.post.idle = false;
seniorMarginal.age = 52; seniorMarginal.attrs.health = 90; seniorMarginal.attrs.sub = 70;
seniorMarginal.lastMoveMonth = seniorMarginal.stats.months - 72;
seniorMarginal.lastPromoMonth = seniorMarginal.stats.months;
seniorMarginal.perf = { year: 10, score: 30, band: 'fail' };
seniorMarginal.pendingOffer = null; seniorMarginal._pwAttempts = 0;
eq(PR.flatRules(seniorMarginal).kind, 'marginal', 'lv11 任期届满绩效不合格判边缘化平调');
const seniorWindow = E.personnelWindow(seniorMarginal);
eq(seniorWindow.promoted, false, 'lv11 marginal 人事窗不抛错且未晋升');
ok(seniorMarginal.pendingOffer && seniorMarginal.pendingOffer.type === 'rotate' &&
  seniorMarginal.pendingOffer.list.length > 0,
  'lv11 marginal 落平级轮岗待择岗');
ok(seniorWindow.log.some(line => line.includes('同级分工调整')),
  'lv11 marginal 月报留同级分工调整日志');
/* nextMonth 同成功兜底：人事窗抛错时日期与 core 仍同月推进。 */
const guardState = qualified();
guardState.date = { y: 11, m: 5 };
guardState.pendingOffer = null; guardState._pwAttempts = 0;
const coreMonthBefore = guardState.core2.month;
const realWindow = E.personnelWindow, realChance = PR.windowChance;
try {
  PR.windowChance = () => ({ p: 1 });
  E.personnelWindow = () => { throw new Error('模拟人事窗异常'); };
  const guardRes = E.nextMonth(guardState);
  eq(guardState.date.m, 6, '人事窗异常时日期照常推进');
  eq(guardState.core2.month, coreMonthBefore + 1, '人事窗异常时 core 同步推进不脱节');
  ok(guardRes.log.some(line => line.includes('人事调整本月未完成')),
    '人事窗异常进月报留痕');
  ok(guardState.monthEvents && guardState.monthEvents.coreMonth === guardState.core2.month,
    '人事窗异常时新月供给照常投放');
} finally { E.personnelWindow = realWindow; PR.windowChance = realChance; }

/* 跨年绩效结算 + 被考核年度的处分封顶（2026-12-23 对齐新核心）：
 * 新架构的年度绩效来自 Matter 核心账 core2.perfYear，不再由 s.acc 手填，
 * 因此这里按核心口径造出「无处分 96 分（优秀档）」的对照，再验证当年处分的封顶。 */
function perfYearState(punishKey) {
  const s = time(make('fin', 'C'), 4, 12);
  s.core2 = s.core2 || {};
  s.core2.perfYear = { weighted: 960, weight: 10, items: [] };  // 平均 96 分 → 优秀档
  if (punishKey) PUN.add(s, punishKey);
  return s;
}
const cleanYear = perfYearState(null);
E.nextMonth(cleanYear);
eq(cleanYear.perf.year, 4, '结算的是旧年度');
eq(cleanYear.perf.score, 96, '无处分时按被考核年度的实际绩效计分');
eq(cleanYear.perf.band, 'excellent', '96 分落优秀档');
for (const [key, expected] of [['warn', 89], ['demerit', 69]]) {
  const s = perfYearState(key);
  const oldBase = s.pay.base;
  E.nextMonth(s);
  eq(s.perf.year, 4, key + '：结算的是旧年度');
  eq(s.perf.score, expected, key + '：跨年仍执行被考核年度的处分封顶');
  ok(s.perf.score < 96, key + '：封顶确实压低了年度绩效');
  eq(s.pay.base > oldBase, key === 'warn', '警告按良好调薪，记过年度不涨薪');
  if (key === 'warn') ok(s.punish[0].released, '新年警告期满解除');
  else {
    eq(PUN.perfCapScore(s), 89, '次年处分仍未解除，不能评优但不再封顶合格');
    eq(PUN.payFrozen(s), false, '记过次年恢复薪资资格');
  }
}

const pending = qualified();
ok(OF.makePending(pending, 'promote'), '处分前可生成提拔去向');
const oldOffer = JSON.parse(JSON.stringify(pending.pendingOffer));
PUN.add(pending, 'warn');
eq(pending.pendingOffer, null, '处分下达后取消未生效的提拔安排');
pending.pendingOffer = oldOffer;
const refused = JSON.stringify(pending);
eq(OF.apply(pending, 0), null, '旧存档里的提拔安排也必须服从当前处分');
eq(JSON.stringify(pending), refused, '拒绝任命不修改岗位、薪酬、档案或随机流');

const inner = time(make('fin', 'I'), 2, 12);
setYearPerf(inner, 0, 10);            // 平均 0 分 → 不合格档
E.nextMonth(inner);
eq(inner.pendingOffer && inner.pendingOffer.type, 'demote', '内设负责人按领导职务处理不合格考核');
eq(inner.perfPlan, null, '内设负责人不混入科员培训通道');

const training = time(make('fin', 'C'), 2, 1);
training.perfPlan = { stage: 1, y: 2, sinceMonth: training.stats.months };
time(training, 2, 12);
setYearPerf(training, 0, 10);         // 平均 0 分 → 不合格档
E.nextMonth(training);
eq(training.perfPlan.stage, 2, '完整第一期培训不合格，进入转岗培训安排');
eq(training.pendingOffer.type, 'rotate', '培训转岗也交由玩家择岗');
eq(training.pendingOffer.list.length, 4, '培训转岗有四个合法岗位');
ok(training.perfPlan.waitingOffer, '未选岗不计算新岗位培训时间');
time(training, 3, 6);
const oldOffice = O.describe(training).key;
ok(OF.apply(training, 0), '玩家选定后实际就任');
ok(O.describe(training).key !== oldOffice, '新岗位有真实机关或任职地区变化');
eq(training.post.lineOrg, training.post.org.top, '任命更新真实机关路径');
eq(training.perfPlan.sinceMonth, training.stats.months, '第二期培训从实际就任月份起算');
eq(training.perfPlan.waitingOffer, false, '就任后结束待择岗状态');
/* 新架构是「座位画像 + attention 名额」制，没有固定八件：
 * 只断言换岗后当月清单立即可用且 uid 唯一。 */
const seatItems = ST.svc.gen.instances(training).filter(x => !x.incident);
ok(seatItems.length > 0, '新岗位立即有待办事务');
eq(new Set(seatItems.map(x => x.uid)).size, seatItems.length, '待办事务 uid 不重复');
ok(seatItems.every(x => String(x.tplId).indexOf('core2.') === 0), '待办事务来自新核心事项');
time(training, 3, 12);
setYearPerf(training, 0, 10);
E.nextMonth(training);
ok(!training.over, '第二期任职不足一年，跨年不能提前劝退');
eq(training.perfPlan.stage, 2, '保留第二期培训安排');
time(training, 4, 12);
setYearPerf(training, 0, 10);
E.nextMonth(training);
eq(training.over.reason, 'dismiss', '完整第二期培训仍不合格，执行劝退');

const resting = qualified(); resting.attrs.health = 50; resting.money = 10000;
const spent = ST.svc.asset.init(resting).spent;
ok(ST.svc.rest.apply(resting, 'rest').ok, '付费修养成功');
eq(resting.money, 7000, '实际扣除修养费用');
eq(resting.asset.spent - spent, 3000, '修养费用进入累计支出');
ok((resting.assetLog || []).some(x => x.kind === 'rest' && x.amount === -3000),
  '休整费用记入资产流水');
const afterRest = JSON.stringify(resting);
eq(ST.svc.rest.apply(resting, 'sanatorium').ok, false, '同月不能重复付费休整');
eq(JSON.stringify(resting), afterRest, '重复休整不重复扣款或记账');
resting.over = { reason: 'retire' };
eq(ST.svc.rest.apply(resting, 'sportFree').ok, false, '终局后不继续改写健康');
eq(PR.tryPromote(resting).called, false, '终局后不再发起晋升');
const ended = JSON.stringify(resting);
E.personnelWindow(resting);
eq(JSON.stringify(resting), ended, '终局后人事窗口不再任命或改写随机流');
console.log(checks + '/' + checks + ' PASS：真实任职月数、处分年度、培训择岗与财务边界');

const F = ST.svc.family, A = ST.svc.asset;
const young = E.newRun(631101); F.init(young);
F.startCourt(young, F.offers(young, 4)[0]);
eq(young.family.courting, null, '未满24岁不能从服务接口直接进入接触期');
young.age = 30; young.money = 100000;
const candidate = F.offers(young, 4)[0];
F.marry(young, candidate);
eq(young.family.married, false, '不经接触期不能直接登记');
F.startCourt(young, candidate);
const original = young.family.courting, since = young.family.courtSince;
F.startCourt(young, F.offers(young, 4)[1]);
eq(young.family.courting, original, '已有接触对象时不能换人');
eq(young.family.courtSince, since, '重复接触不重置期限');
young.family.love = 100; F.marry(young);
eq(young.family.married, false, '感情达标但未满三个月仍不能登记');

const court = E.newRun(631102); court.age = 26; court.money = 100000;
time(court, 2, 10); court.age = 26;
const crossCandidate = F.offers(court, 4)[0];
F.startCourt(court, crossCandidate);
for (let k = 0; k < 4; k++) { F.act(court, 'trip'); E.nextMonth(court); }
ok(F.canMarry(court), '真实推进跨年接触、每月维护后可登记');
F.marry(court);
eq(court.family.spouseBornY, 2 - crossCandidate.age, '出生年按相亲年度确定');
eq(court.date.y - court.family.spouseBornY, crossCandidate.age + 1, '跨年接触期间配偶也长大一岁');
const marriedBefore = JSON.stringify(court);
F.marry(court, candidate);
eq(JSON.stringify(court), marriedBefore, '重复登记不增加属性或更换配偶');

const cashflow = E.newRun(631103); const salary = ST.svc.salary.monthly(cashflow);
const net0 = A.total(cashflow), income0 = cashflow.asset.income;
ST.svc.salary.payMonth(cashflow);
const credited = salary + Math.round(salary * 0.12) + Math.round(salary * 0.04);
eq(A.total(cashflow) - net0, credited, '工资和福利都进入真实净资产');
eq(cashflow.asset.income - income0, credited, '福利账户同时有合法收入来源');
for (const invalid of [-1, NaN, Infinity]) {
  const fundBefore = cashflow.asset.providentFund;
  eq(A.extractProvidentFund(cashflow, invalid), 0, '无效公积金提取金额被拒绝');
  eq(cashflow.asset.providentFund, fundBefore, '拒绝提取不增加或污染公积金');
}
delete cashflow.asset.providentFund; delete cashflow.asset.annuity;
ST.svc.salary.payMonth(cashflow);
ok(Number.isFinite(cashflow.asset.providentFund) && Number.isFinite(cashflow.asset.annuity),
  '旧档缺少福利字段时正常补齐并发放');

const house = E.newRun(631104); house.post.band = 'county'; house.pay.region = 'T2';
const quote = A.quote(house, 'house', 'flat_old', A.loanYears('house')[0]);
house.asset.providentFund = quote.down; house.money = 0;
ok(A.canBuy(house, 'house', 'flat_old', quote.years).ok, '只有公积金也能付购房首付');
const beforeHouse = A.total(house), purchase = A.buy(house, 'house', 'flat_old', quote.years);
eq(purchase.fromFund, quote.down, '首付优先从公积金真实扣款');
eq(purchase.fromCash, 0, '公积金足额时不扣现金');
eq(A.total(house), beforeHouse, '购房只是资金转资产，净资产守恒');
house.post.band = 'province'; house.pay.region = 'T1';
eq(A.detail(house).houseVal, quote.price, '异地调动不让原房自动变成新地区高价房');
eq(A.sellProp(house, 'house').ok, false, '有贷款时仍不能卖房');
const owed = A.debt(house), totalBeforePayment = A.total(house);
house.money = quote.monthly;
const interest = Math.round(owed * quote.rate / 12), paid = A.payMonth(house, []);
eq(paid.paid, quote.monthly, '真实月供足额支付');
eq(house.asset.spent, interest, '月供只把利息计入生活支出');
eq(A.total(house), totalBeforePayment + quote.monthly - interest, '还款后净资产只减少利息');
house.asset.loans = []; const beforeSell = A.total(house), sale = A.sellProp(house, 'house');
eq(sale.gross, quote.price, '跨地区卖房仍按原资产价格变现');
eq(A.total(house), beforeSell, '出售不会凭空增加净资产');
house.asset.providentFund = 1000000; house.money = 0;
eq(A.canBuy(house, 'car', 'car_a').ok, false, '购车不能挪用公积金');
for (const amount of [99999, 100000, 200000]) {
  const dirty = E.newRun(631105); dirty.asset.laundered = amount;
  eq(A.yearEnd(dirty, []).risk, Math.floor(amount / 100000) * ST.cfg.asset.stock.launderRisk,
    '洗钱风险以10万元为一档：' + amount);
}
for (const lots of [-1, 0, Infinity, NaN, 0.5]) {
  eq(A.buyStock(house, A.market(house)[0].code, lots).ok, false, '股票无效手数不能变更持仓');
}
for (const role of ['C', 'I', 'D', 'E', 'M']) {
  const identity = make('fin', role);
  eq(PR.pv(identity), OF.pvOf(identity.post), '任命前后岗位含量采用同一算法：' + role);
}
const clerk = make('fin', 'C');
const falseDeputy = Object.assign({}, clerk.post, { lv: 1, kind: 'deputy', title: '副书记',
  band: 'town', sys: 'disc', org: { top: '纪律检查委员会', mid: '' }, deptName: '纪律检查委员会' });
eq(O.assess(clerk, falseDeputy, 'rotate').ok, false, '主任科员不能平调为乡镇纪委领导副职');
eq(ST.cfg.posts.sysPosts('town', 1).filter(p => p.kind === 'deputy' && p.sys === 'disc').length, 0,
  '乡镇系统池不再生成主任科员职级的纪委副书记');
const townChief = Object.assign({}, falseDeputy, { lv: 2, kind: 'chief', title: '书记' });
const townState = Object.assign({}, clerk, { lv: 2, post: townChief });
const townRoles = ST.svc.postpath.roles(townState);
ok(!JSON.stringify(townRoles).includes('监察委员会'), '乡镇纪委不虚构不存在的监察委员会兼任职务');
for (const n of [2, 4, 6, 8]) {
  const quota = OF.quota(n, ST.svc.rng.at(61012, 'pity-quota:' + n), ST.cfg.posts.POOL_W,
    { gov: 1, party: 3, npc: 3, legal: 3 });
  eq(Object.values(quota).reduce((sum, v) => sum + v, 0), n, '久缺权重抬升不能增加候选总席数：' + n);
}
for (const [system, pool] of [['police', 'gov'], ['supervisory', 'disc'], ['disc', 'disc'], ['court', 'legal']]) {
  eq(OF.poolKeyOf(system), pool, '久缺计数与入职五口采用相同分类：' + system);
}
/* 2026-12-23：原「跨部门变体 / 搁置挂账 / 恶化责任线」整段测的是旧供给引擎的
 * 搁置机制（skipCost / skipLedger / pickDerive / escPath / pool / 模板目录），
 * 随旧引擎一并退役，新架构无对应物，整段删除。
 * 保留下面的职责路由与月清单断言，并按新核心口径改写（不再有固定八件）。 */
const partyOffice = make('org', 'D');
partyOffice.post.org = { top: '县委办公室', mid: '' }; partyOffice.post.deptName = '河东县委办公室';
partyOffice.post.kind = 'chief'; partyOffice.post.title = '主任'; partyOffice.post.line = 'gov';
partyOffice.post.band = 'county'; partyOffice.post.county = '河东县'; partyOffice.post.lv = partyOffice.lv = 3;
eq(ST.svc.inst.lineOf(partyOffice), 'office', '党委办公室旧gov字段按真实机关纠正职责路由');
ST.svc.gen.monthly(partyOffice); /* 旧 ensureYear 别名已删 */
for (let k = 0; k < 18; k++) {
  ST.svc.gen.monthly(partyOffice);
  const items = ST.svc.gen.instances(partyOffice).filter(x => !x.incident);
  ok(items.length > 0, '党委办公室主任逐月都有职责相符的事务：' + k);
  eq(new Set(items.map(x => x.uid)).size, items.length, '逐月事务 uid 不重复：' + k);
  partyOffice.date = ST.model.nextDate(partyOffice);
}
console.log(checks + '/' + checks + ' PASS：完整边界验证（含家庭、福利、资产守恒及洗钱量纲）');

const PP = ST.svc.postpath, G = ST.svc.gen;
for (let lv = 0; lv < ST.cfg.ranks.count; lv++) {
  for (const up of [false, true]) {
    const s = qualified(); s.lv = s.post.lv = lv;
    s._idleLvUp = up;
    const offers = OF.build(s, 'idle'), target = Math.min(12, lv + Number(up));
    if (target <= 2) {
      /* 2026-12-30 wang 裁定：股级及以下到龄退休无安置，idle 返回空池。 */
      eq(offers.length,0,'股级及以下不存在闲职安置，idle 触发返回空池');
      continue;
    }
    if (target >= 11) {
      /* 2026-12-15 用户裁定：副国级（lv11）及以上不存在闲职——明升暗降与
       * 平级闲职均无落点，返回空池，到龄正常退休。 */
      eq(offers.length,0,'副国级及以上不存在闲职，idle 触发返回空池');
      continue;
    }
    eq(offers.length, 2, '闲职保留两席真实去向：' + lv + '/' + up);
    eq(new Set(offers.map(c => O.describe(s, c).key)).size, 2, '两席有不同机关或真实岗位');
    for (const c of offers) {
      eq(c.lv, target, '闲职候选不为匹配领导岗而改动职级');
      ok(O.assess(s, c, 'idle').ok, '闲职候选通过最终任命资格');
      ok(!ST.cfg.posts.GOV_CHIEF.test(c.title) && !ST.cfg.posts.GOV_DEPUTY.test(c.title),
        '研究室和民大机关不使用政府本级职称');
      if (O.describe(s, c).leader) {
        eq(ST.cfg.posts.gradeOf(c).careerLv, target, '闲职领导岗有真实机关建制');
      } else eq(c.circle, 0, '保留职级的非领导干部不获得领导席位');
    }
  }
}
const policy = qualified();
policy.lv = policy.post.lv = 7; policy.post.band = 'city'; policy._idleLvUp = true;
const policyRows=PP.sysPostsOfDept('province',8,ST.cfg.posts.partyDeptLabel('province','政策研究室'));
const policyOffer=PP.sysCandidate(policy,ST.svc.rng.at(policy.seed,'policy-boundary'),
  {band:'province',lv:8,entry:policyRows[0]});
policyOffer.type='idle';
ok(policyOffer && policyOffer.band === 'province' && policyOffer.title === '主任',
  '正厅级政策研领导岗落省委政策研究室，不能编造市委政策研究室市长');
policy.pendingOffer = { type: 'idle', list: [policyOffer], payOnAppointment: true };
ok(OF.apply(policy, 0), '真实政策研究室任命能够落定');
for (let k = 0; k < 18; k++) {
  G.monthly(policy);
  const items = G.instances(policy).filter(x => !x.incident);
  ok(items.length > 0, '政策研究室主任逐月都有待办事务：' + k);
  eq(new Set(items.map(x => x.uid)).size, items.length, '逐月事务 uid 不重复：' + k);
  policy.date = ST.model.nextDate(policy);
}
const oldIdle = qualified();
oldIdle.lv = oldIdle.post.lv = 8; oldIdle.post.band = 'city';
Object.assign(oldIdle.post, { sys: 'party', kind: 'chair', title: '市长', base: '市长',
  idle: true, line: 'gov', org: { top: '市委政策研究室', mid: '' }, deptName: '东岭市委政策研究室' });
const oldDocs = JSON.stringify(oldIdle.docs), oldMoney = oldIdle.money;
const stale = JSON.parse(JSON.stringify(oldIdle.post));
eq(O.assess(oldIdle, stale, 'idle').ok, false, '旧待选的市长@政策研究室不能生效');
ok(!O.describe(oldIdle).govHead, '非法旧头衔不获得政府行政权限');
ok(ST.rt.save.slotWrite(oldIdle, 0), '非法旧闲职通过真实存档入口写入');
const restoredIdle = ST.rt.save.slotRead(0);
eq(restoredIdle.lv, 8, '修复旧闲职不改变职级');
eq(restoredIdle.post.org.top, oldIdle.post.org.top, '修复旧闲职不暗中调换机关和辖区');
eq(restoredIdle.post.kind, 'staff', '该机关无正厅级领导建制，恢复保留职级的非领导身份');
eq(restoredIdle.post.title, '非领导干部', '旧市长头衔被纠正');
eq(restoredIdle.post.line, 'policy', '旧闲职从政府综合改为政策研究职责');
eq(JSON.stringify(restoredIdle.docs), oldDocs, '修复只针对当前身份，保留历史文书');
eq(restoredIdle.money, oldMoney, '修复旧档不产生任命工资或额外收支');
/* 新架构是「座位画像 + attention 名额」制，没有固定八件：
 * 断言旧档修复后当月事务按真实岗位补齐且不重复。 */
const healedItems = G.instances(restoredIdle).filter(x => !x.incident);
ok(healedItems.length > 0, '旧档修复后当月事务按真实岗位补齐');
eq(new Set(healedItems.map(x => x.uid)).size, healedItems.length, '旧档修复后事务 uid 不重复');
const healed = JSON.stringify(restoredIdle);
PP.refresh(restoredIdle, false);
eq(JSON.stringify(restoredIdle), healed, '旧岗位修复幂等');

const direct = qualified();
Object.assign(direct.post, { band: 'city', sys: 'party', kind: 'chief', title: '主任', base: '主任',
  idle: true, line: 'policy', org: { top: '市委政策研究室', mid: '' }, deptName: '东岭市委政策研究室' });
direct.lv = direct.post.lv = 6;
const fromDirect = direct.lv;
ok(E.directPromote(direct, false, false), '闲职恢复实职的空池兜底能够晋升');
eq(direct.lv, fromDirect + 1, '空池兜底保留通过的晋升级数');
ok(O.assess(Object.assign({}, direct, { lv: fromDirect, post: oldIdle.post }), direct.post, 'promote').ok,
  '空池兜底最终岗位也服从建制资格');
ok(!PP.invalidGovOffice(direct.post), '空池兜底不能把政府职称挂在旧研究室');
const directItems = G.instances(direct).filter(x => !x.incident);
ok(directItems.length > 0, '空池兜底有新岗事务');
eq(new Set(directItems.map(x => x.uid)).size, directItems.length, '空池兜底事务 uid 不重复');
const blockedDirect = qualified(); PUN.add(blockedDirect, 'warn');
const beforeDirect = JSON.stringify(blockedDirect);
eq(E.directPromote(blockedDirect, true, false), false, '受处分者不能绕空池兜底提拔');
eq(JSON.stringify(blockedDirect), beforeDirect, '兜底资格拒绝不改岗位、薪酬或随机流');
console.log(checks + '/' + checks + ' PASS：闲职建制、旧档修复和统一空池任命边界');
