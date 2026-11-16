/* 贷款买房买车测试（用户 m13901）
 * 覆盖：试算（等额本息）、首付门槛、贷款入账、月供按月扣、还清、逾期被收走、
 *       身家恒等式（total = 现金 + 非法所得 + 资产市值 − 贷款余额）、年终财产来源说明、
 *       engine.nextMonth 接线。
 * 跑：node _dev/loantest.js
 */
var path = require('path');
var FILES = ['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score', 'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move', 'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ', 'L0-config/ending', 'L0-config/asset', 'L2-services/rng', 'L2-services/template', 'L2-services/instantiate', 'L2-services/pool', 'L2-services/generate', 'L2-services/project', 'L2-services/apply', 'L2-services/panel', 'L1-model/state', 'L5-content/names', 'L5-content/lines/index', 'L5-content/lines/gov', 'L2-services/perf', 'L2-services/promote', 'L2-services/punish', 'L2-services/salary', 'L3-runtime/engine', 'L2-services/family', 'L2-services/asset'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var A = ST.svc.asset;
var E = ST.rt.engine;

var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra ? '  (' + extra + ')' : ''));
}
function W(yuan) { return Math.round((yuan || 0) / 1000) / 10 + ' 万'; }

function fresh() {
  var s = E.newRun(20261101);
  s.money = 0;
  s.reviewRisk = 0;
  return s;
}

console.log('—— 一、没有贷款时：负债为 0 ——');
var s = fresh();
var a = A.init(s);
A.income(s, 500000);
s.money = 1000000;
ok('没有贷款', (a.loans || []).length === 0);
ok('负债 0', A.debt(s) === 0);
ok('月供 0', A.monthlyDue(s) === 0);
var d0 = A.detail(s);
ok('身家不含负债项', d0.debt === 0 && d0.total === A.cash(s) + a.illegal + d0.stockVal, W(d0.total));

console.log('—— 二、试算：首付三成、等额本息 ——');
var HP = Math.round(A.priceWanOf(s, 'house', A.defOf('house', 'flat_old')) * 10000); /* v0.25 房价按 band×tier */
var q10 = A.quote(s, 'house', 'flat_old', 15);
var q5 = A.quote(s, 'house', 'flat_old', 5);
ok('年限可选：房 5/10/15 年、车 3/5/10 年（用户 2026-11-12 三档）',
  A.loanYears('house').join(',') === '5,10,15' && A.loanYears('car').join(',') === '3,5,10',
  '房 ' + A.loanYears('house').join('/') + ' · 车 ' + A.loanYears('car').join('/'));
ok('首付＝三成', q10.down === Math.round(HP * 0.3), W(q10.down));
ok('贷款额＝价－首付', q10.principal === HP - q10.down, W(q10.principal));
ok('月数＝年限×12', q10.months === 180 && q5.months === 60, q5.months + ' / ' + q10.months);
ok('年限越长月供越低', q5.monthly > q10.monthly, q5.monthly + ' vs ' + q10.monthly + ' 元');

/* 等额本息公式校验：monthly = P*i / (1-(1+i)^-n) */
var iRate = 0.042 / 12, nMon = 180, P = q10.principal;
var expect = P * iRate / (1 - Math.pow(1 + iRate, -nMon));
ok('月供符合等额本息公式', Math.abs(q10.monthly - expect) <= 2,
  '算得 ' + q10.monthly + ' / 公式 ' + expect.toFixed(2));
ok('还款总额＝月供×月数', q10.payTotal === q10.monthly * q10.months, W(q10.payTotal));
ok('利息＝总额－本金', q10.interest === q10.payTotal - q10.principal, W(q10.interest));
ok('车贷利率高于房贷', A.quote(s, 'car', 'car_a', 3).rate > q10.rate,
  A.quote(s, 'car', 'car_a', 3).rate + ' > ' + q10.rate);

console.log('—— 三、年限不在白名单：不给贷 ——');
ok('房 7 年不在白名单', A.quote(s, 'house', 'flat_old', 7) === null);
/* 用户 2026-11-12 把车扩到 3/5/10 三档，10 年已合法；改测真正不在白名单的 7 年 */
ok('车 7 年不给贷', A.canBuy(s, 'car', 'car_a', 7).ok === false);
ok('车 10 年已开放（新三档）', A.quote(s, 'car', 'car_a', 10) !== null);
ok('房 10 年已开放（新三档）', A.quote(s, 'house', 'flat_old', 10) !== null);
ok('年限非法不给贷', A.quote(s, 'house', 'flat_old', 'x') === null);

console.log('—— 四、首付门槛与提示语 ——');
s.money = 50000;                     /* 5 万，不够三成首付（30 万房首付 9 万） */
var chkPoor = A.canBuy(s, 'house', 'flat_old', 15);
ok('首付不够就不让贷', !chkPoor.ok && /首付不够/.test(chkPoor.msg), chkPoor.msg);
var chkCash = A.canBuy(s, 'house', 'flat_old');
/* 提示语只讲现金口径（总价 / 账上 / 首付缺口）；月供压力由界面另一行单独说明，避免两处口径打架 */
ok('全款不够时告知首付门槛', !chkCash.ok && /首付/.test(chkCash.msg) && /还差/.test(chkCash.msg), chkCash.msg);
ok('提示语里不再夹月供', !/月供/.test(chkCash.msg), chkCash.msg);

s.money = 250000;                    /* 25 万：全款不够，三成首付够 */
ok('全款买不起', !A.canBuy(s, 'house', 'flat_old').ok);
ok('贷款买得起', A.canBuy(s, 'house', 'flat_old', 15).ok);

console.log('—— 五、贷款买下：只付首付，贷款入账 ——');
var b = A.buy(s, 'house', 'flat_old', 15);
ok('买成了', b.ok && a.house === 'flat_old', b.msg);
ok('只付首付', b.cost === q10.down && b.price === HP, '付 ' + W(b.cost) + ' · 总价 ' + W(b.price));
ok('现金扣掉首付', A.cash(s) === 250000 - q10.down, '剩 ' + W(A.cash(s)));
ok('名下记了一笔贷款', (a.loans || []).length === 1 && a.loans[0].owed === q10.principal, W(a.loans[0].owed));
ok('负债＝未还本金', A.debt(s) === q10.principal, W(A.debt(s)));
ok('月供＝试算值', A.monthlyDue(s) === q10.monthly, q10.monthly + ' 元');
ok('资产流水记了「贷款」', (s.assetLog || []).some(function (r) { return r.kind === 'loan'; }));

var d1 = A.detail(s);
ok('身家＝现金＋市值−负债', d1.total === A.cash(s) + d1.illegal + HP - A.debt(s), W(d1.total));
ok('首付不蒸发：身家仍是 25 万', d1.total === 250000, W(d1.total));

console.log('—— 六、月供按月扣：本金递减，身家自洽 ——');
s.money += 400000;                   /* 备足两年月供 */
var net0 = A.detail(s).total;
var owe0 = A.debt(s);
var L = a.loans[0];
var badMonth = 0, badDiff = 0;
for (var m = 1; m <= 24; m++) {
  A.payMonth(s, []);
  /* 每月本金按「月供 − 当月利息」递减，所以身家恰好少掉累计已付利息（利息是真成本） */
  if (A.detail(s).total !== net0 - L.interestSum) {
    badMonth = m;
    badDiff = A.detail(s).total - (net0 - L.interestSum);
    break;
  }
}
ok('24 期每期身家＝原身家−累计已付利息', badMonth === 0,
  badMonth ? '第 ' + badMonth + ' 个月对不上，差 ' + badDiff : '24 / 24');
ok('身家确实只因利息下降', L.interestSum > 0 && A.detail(s).total === net0 - L.interestSum,
  '少了 ' + W(L.interestSum));
ok('本金在减少', A.debt(s) < owe0, W(owe0) + ' → ' + W(A.debt(s)));
ok('已付合计＝已还本金＋已付利息',
  L.paidSum === (owe0 - L.owed) + L.interestSum,
  '已付 ' + W(L.paidSum) + ' / 本金 ' + W(owe0 - L.owed) + ' + 息 ' + W(L.interestSum));
ok('利息按月从余额里算（不是一开始就算死）', L.interestSum > 0 && L.interestSum < q10.interest, W(L.interestSum));

console.log('—— 七、还清：贷款注销、写一句日志 ——');
s.money = 8000000;                   /* 一次给足 */
var log = [], guard = 0;
while ((a.loans || []).length && guard < 200) { A.payMonth(s, log); guard++; }
ok('十五年内还清', (a.loans || []).length === 0, '累计 ' + (24 + guard) + ' 个月');
ok('不再有月供', A.monthlyDue(s) === 0 && A.debt(s) === 0);
ok('日志说还清了', log.some(function (t) { return /还清了/.test(t); }), (log[0] || '').slice(0, 34));
ok('房还在名下', a.house === 'flat_old');
ok('实付总额与试算相差不到 1%', Math.abs(L.paidSum - q10.payTotal) / q10.payTotal < 0.01,
  '实付 ' + W(L.paidSum) + ' / 试算 ' + W(q10.payTotal));
ok('利息总额与试算相差不到 1%', Math.abs(L.interestSum - q10.interest) / q10.interest < 0.01,
  '实付息 ' + W(L.interestSum) + ' / 试算 ' + W(q10.interest));

console.log('—— 八、逾期：连拖三次东西被收走 ——');
var s2 = fresh();
s2.money = 100000;                   /* 10 万，够车首付 */
var qCar = A.quote(s2, 'car', 'car_a', 3);
ok('车贷试算有月供', !!qCar && qCar.monthly > 0, qCar && (W(qCar.down) + ' 首付 · ' + qCar.monthly + ' 元月供'));
var bc = A.buy(s2, 'car', 'car_a', 3);
ok('贷款买了车', bc.ok && A.init(s2).car === 'car_a', bc.msg);
s2.money = 0;
var rep0 = (s2.attrs && s2.attrs.rep) || 0, risk0 = s2.reviewRisk || 0;
var log2 = [], r1 = A.payMonth(s2, log2);
ok('第一次逾期', r1.overdue === 1 && A.init(s2).loans[0].overdue === 1, log2[0]);
ok('车子还在', A.init(s2).car === 'car_a');
ok('逾期掉了口碑', (s2.attrs.rep || 0) === (rep0 - 2), 'rep ' + rep0 + ' → ' + (s2.attrs.rep || 0));
ok('逾期涨了审查风险', (s2.reviewRisk || 0) === risk0 + 1, 'reviewRisk ' + risk0 + ' → ' + (s2.reviewRisk || 0));
A.payMonth(s2, log2);
var r3 = A.payMonth(s2, log2);
ok('第三次逾期被收走', r3.repossessed === 1, 'repossessed=' + r3.repossessed);
ok('车没了', A.init(s2).car === null);
ok('贷款注销', (A.init(s2).loans || []).length === 0 && A.debt(s2) === 0);
ok('日志说被开走了', log2.some(function (t) { return /被开走/.test(t); }), (log2[log2.length - 1] || '').slice(0, 30));

console.log('—— 九、年终财产来源说明：算的是净资产 ——');
var s3 = fresh();
A.init(s3).income = 200000;
s3.money = 0;
var y0 = A.yearEnd(s3, []);
ok('没贷款、身家 0：不报财产来源', y0.line > 0 && A.total(s3) <= y0.line, W(A.total(s3)) + ' / 线 ' + W(y0.line));

var s4 = fresh();
A.init(s4).income = 200000;
s4.money = 210000;                   /* 够三成首付 */
var b4 = A.buy(s4, 'house', 'flat_old', 15);
ok('贷款买房成功', b4.ok, b4.msg);
var y4 = A.yearEnd(s4, []);
ok('身家按净资产算（不把贷款当收入）', A.total(s4) === 210000, W(A.total(s4)));

console.log('—— 十、engine.nextMonth 真的在扣 ——');
var s5 = fresh();
s5.money = 300000;
var b5 = A.buy(s5, 'house', 'flat_old', 5);
ok('先贷一笔五年期', b5.ok);
var owe5 = A.debt(s5), pay5 = A.monthlyDue(s5);
var int1 = Math.round(owe5 * 0.042 / 12), prin1 = pay5 - int1;
s5.money = 3000000;
E.nextMonth(s5);
ok('过一个月，本金少了', A.debt(s5) < owe5, W(owe5) + ' → ' + W(A.debt(s5)));
ok('减少额＝月供−当月利息', Math.abs((owe5 - A.debt(s5)) - prin1) <= 1,
  '少了 ' + (owe5 - A.debt(s5)) + ' / 应为 ' + prin1);

console.log('');
if (bad) { console.log('✗ 贷款测试失败 ' + bad + ' / ' + total); process.exit(1); }
console.log('✓ 贷款测试全部通过 ' + total + ' 项');
process.exit(0);
