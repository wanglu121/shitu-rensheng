/* 资产操作窗口测试（用户 m08530⑫ / 规格 3.1 · 3.5.2）
 * 覆盖：现金流、黑钱单列、买房买车、股票买卖与洗白、递话的票、年终财产来源说明。
 * 跑：node _dev/assettest.js
 */
var path = require('path');
var FILES = ['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score', 'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move', 'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ', 'L0-config/ending', 'L0-config/asset', 'L2-services/rng', 'L2-services/template', 'L2-services/instantiate', 'L2-services/pool', 'L2-services/generate', 'L2-services/project', 'L2-services/apply', 'L2-services/panel', 'L1-model/state', 'L5-content/names', 'L5-content/lines/index', 'L5-content/lines/gov', 'L2-services/perf', 'L2-services/promote', 'L2-services/punish', 'L2-services/salary', 'L3-runtime/engine', 'L2-services/family', 'L2-services/asset'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var A = ST.svc.asset;

var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra ? '  (' + extra + ')' : ''));
}
function W(yuan) { return Math.round((yuan || 0) / 100) / 100; }

var s = ST.rt.engine.newRun(20261101);
s.money = 0;
s.reviewRisk = 0;

console.log('—— 一、初始状态 ——');
var a = A.init(s);
ok('现金 0 / 非法所得 0', A.cash(s) === 0 && a.illegal === 0);
ok('没有房没有车', !a.house && !a.car);
var d0 = A.detail(s);
ok('身家 0', d0.total === 0, 'total=' + W(d0.total) + '万');
ok('股票行情四只', A.market(s).length === 4, A.market(s).map(function (m) { return m.name + m.price.toFixed(2); }).join(' '));

console.log('—— 二、收入与黑钱 ——');
A.income(s, 120000);
A.income(s, 80000);
ok('累计合法收入 20 万', W(a.income) === 20, 'income=' + W(a.income) + '万');
A.addIllegal(s, 300000, '一个项目的答谢');
ok('非法所得单独入账 30 万', W(a.illegal) === 30, 'illegal=' + W(a.illegal) + '万');
ok('现金没被动到', A.cash(s) === 0);
ok('记了一笔资产流水', (s.assetLog || []).length === 1, (s.assetLog[0] || {}).note);

console.log('—— 三、职级越高，涉案金额越大 ——');
/* m02086：接 econ.bribeByRank 四职级档（科员至科级/处级/厅级/更高，各分 T1/T2/T3）。
 * 同档内（lv0~3）金额只随地区档与随机点变化，不再逐级递增——跨档比较。 */
s.lv = 0; var cw0 = A.corruptWan(s, 1.0);
s.lv = 4; var cw4 = A.corruptWan(s, 1.0);
s.lv = 6; var cw6 = A.corruptWan(s, 1.0);
var cw6b = A.corruptWan(s, 2.0);   /* 必须紧跟 cw6：同一 lv 只变 size，才验得出 ×2 */
s.lv = 9; var cw9 = A.corruptWan(s, 1.0);
ok('科员 < 处级 < 厅级 < 更高层（bribeByRank 四档）', cw0 < cw4 && cw4 < cw6 && cw6 < cw9,
  W(cw0) + ' / ' + W(cw4) + ' / ' + W(cw6) + ' / ' + W(cw9) + ' 万');
ok('事件越大金额越大（×2）', Math.abs(cw6b - cw6 * 2) <= 1, W(cw6b) + ' vs ' + W(cw6 * 2) + ' 万');

console.log('—— 四、买房：钱不够 → 买下 → 不能再买 ——');
s.lv = 5;
/* 「买不起」用最贵一档验：此时账上 0 现金 + 30 万黑钱，30 万的 flat_old 恰好够不着门槛了 */
var chk = A.canBuy(s, 'house', 'villa');
ok('钱不够时给理由', !chk.ok && /全款不够/.test(chk.msg), chk.msg);
var b0 = A.buy(s, 'house', 'villa');
ok('钱不够买不成', !b0.ok);

var HP = Math.round(A.priceWanOf(s, 'house', A.defOf('house', 'flat_old')) * 10000); /* v0.25 起房价按 band×tier，动态取价 */
s.money = 700000;                   /* 70 万现金 */
var chk2 = A.canBuy(s, 'house', 'flat_old');
ok('70 万能买老城区小两居（' + W(HP) + ' 万）', chk2.ok, 'need=' + W(chk2.need) + '万');
var b1 = A.buy(s, 'house', 'flat_old');
ok('买成了', b1.ok && a.house === 'flat_old', b1.msg);
ok('现金扣掉 ' + W(HP) + ' 万', A.cash(s) === 700000 - HP, '剩 ' + W(A.cash(s)) + '万');
ok('价差全走现金（没动黑钱）', b1.fromIllegal === 0 && b1.fromCash === HP);
var d1 = A.detail(s);
ok('身家把房子算进去', d1.houseVal === HP && d1.total === (700000 - HP) + 300000 + HP, 'total=' + W(d1.total) + '万');
var b1b = A.buy(s, 'house', 'flat_new');
ok('已经有房了，不能再买', !b1b.ok && /已经有房/.test(b1b.msg), b1b.msg);

console.log('—— 五、现金不够时动用黑钱 ——');
s.money = 30000;                    /* 3 万现金 + 30 万黑钱 */
var CP = Math.round(A.priceWanOf(s, 'car', A.defOf('car', 'car_b')) * 10000); /* 车价动态取 */
var chk3 = A.canBuy(s, 'car', 'car_b');
ok('现金不够但加上黑钱够', chk3.ok);
var b2 = A.buy(s, 'car', 'car_b');
ok('买成了车', b2.ok && a.car === 'car_b', b2.msg);
ok('先花干净的钱（3 万）', b2.fromCash === 30000 && b2.fromIllegal === CP - 30000,
  '干净 ' + W(b2.fromCash) + '万 / 黑 ' + W(b2.fromIllegal) + '万');
ok('黑钱余额 ' + W(300000 - CP + 30000) + ' 万', W(a.illegal) === W(300000 - (CP - 30000)), W(a.illegal) + '万');
ok('动过的黑钱进未申报池 ' + W(CP - 30000) + ' 万', W(a.laundered) === W(CP - 30000), W(a.laundered) + '万');

console.log('—— 六、股价是时间的确定性函数 ——');
var p1 = A.priceOf(s, 'JW');
s.date.m++; var p2 = A.priceOf(s, 'JW');
s.date.m--; var p3 = A.priceOf(s, 'JW');
ok('同一个月同一只票同一价格', p1 === p3, p1.toFixed(2));
ok('换月价格会变', p1 !== p2, p1.toFixed(2) + ' → ' + p2.toFixed(2));
var mk = A.market(s);
ok('四只票都有价、涨跌是数字', mk.every(function (m) { return m.price > 0 && typeof m.chg === 'number'; }),
  mk.map(function (m) { return m.name + m.price.toFixed(2) + (m.chg > 0 ? '↑' : m.chg < 0 ? '↓' : '·'); }).join(' '));

console.log('—— 七、买股票 / 卖股票 ——');
s.money = 500000;                   /* 50 万现金 */
var m0 = A.market(s)[0];
var bs = A.buyStock(s, m0.code, 5);
ok('买五手成功', bs.ok, bs.msg);
ok('持有 5000 股', a.stocks[m0.code].qty === 5000, a.stocks[m0.code].qty + ' 股');
ok('成本＝价格×5000', a.stocks[m0.code].cost === bs.cost, W(bs.cost) + '万');
ok('现金扣了同样的数', A.cash(s) === 500000 - bs.cost);
ok('这次全用干净钱', bs.fromIllegal === 0 && a.stocks[m0.code].dirty === 0);
var m1 = A.market(s)[0];
ok('行情里能看见持仓', m1.qty === 5000 && m1.value === 5000 * m1.price, W(m1.value) + '万');
var ss = A.sellStock(s, m0.code, 5);
ok('全卖成功', ss.ok, ss.msg);
ok('卖得款进现金', ss.gross > 0 && A.cash(s) === 500000 - bs.cost + ss.gross);
ok('盈亏＝得款−成本', ss.profit === ss.gross - bs.cost, (ss.profit >= 0 ? '赚 ' : '亏 ') + W(Math.abs(ss.profit)) + '万');
ok('清仓后没这只票了', !a.stocks[m0.code]);

console.log('—— 八、「递话」的票：市价八折、只动黑钱 ——');
a.illegal = 0;
ok('没有黑钱就没有递话', A.offer(s) === null);
A.addIllegal(s, 400000, '来路不明');
s.date.y = 2030; s.date.m = 6;
var off = A.offer(s);
ok('有黑钱就有人递话', !!off, off && (off.name + ' 五手 ' + W(off.cost) + '万'));
var full = A.priceOf(s, off.code);
ok('价是市价八折', Math.abs(off.price - Math.round(full * 0.8 * 100) / 100) < 0.011,
  off.price.toFixed(2) + ' / 市价 ' + full.toFixed(2));
ok('五手 5000 股', off.qty === 5000);
var risk0 = s.reviewRisk;
var tof = A.takeOffer(s);
ok('收下了', tof.ok, tof.msg);
ok('黑钱被扣掉票价', Math.round(a.illegal) === 400000 - off.cost, W(a.illegal) + '万');
ok('票记成持有、且全额算黑的', a.stocks[off.code].qty === 5000 && a.stocks[off.code].dirty === off.cost);
ok('欠下一份人情', a.favors === 1);
ok('利益股票的审查风险 +12', s.reviewRisk === risk0 + 12, risk0 + ' → ' + s.reviewRisk);
ok('同年不再递话', A.offer(s) === null);
var tof2 = A.takeOffer(s);
ok('再收就没事了', !tof2.ok, tof2.msg);

console.log('—— 九、卖黑票 = 洗白，年终要解释 ——');
var saleOff = A.sellStock(s, off.code, 5);
ok('八折票卖掉有得款', saleOff.ok && saleOff.gross > 0, saleOff.msg);
ok('卖出时把黑钱记进未申报池', a.laundered > 0, W(a.laundered) + '万');
s.reviewRisk = 0;
var r1 = (a.laundered || 0);
var log1 = [];
var y1 = A.yearEnd(s, log1);
ok('洗白部分加了审查风险', y1.risk > 0 && s.reviewRisk > 0, 'risk=' + y1.risk);
ok('有洗白的解释文案', log1.some(function (t) { return /做了几笔买卖/.test(t); }), (log1[0] || '').slice(0, 30));
ok('解释完清零', a.laundered === 0);

console.log('—— 十、财产来源说明：身家超过收入线 ——');
s.reviewRisk = 0;
a.income = 500000;                 /* 累计合法收入 50 万 */
a.illegal = 0;
s.money = 50000;
var tot0 = A.total(s);
var y2 = A.yearEnd(s, []);
ok('收入线＝收入×1.6＋5 万', y2.line === Math.round(500000 * 1.6 + 50000), W(y2.line) + '万');
ok('身家超线就加风险', tot0 > y2.line ? y2.risk >= 3 : y2.risk === 0,
  '身家 ' + W(tot0) + '万 / 线 ' + W(y2.line) + '万 / risk ' + y2.risk);
if (tot0 > y2.line) {
  ok('日志里有「财产来源说明」', y2.notes.some(function (t) { return /财产来源说明/.test(t); }));
  ok('风险夹在 3~15 之间', y2.risk >= 3 && y2.risk <= 15, 'risk=' + y2.risk);
}

console.log('—— 十一、钱还压在手里会被问起 ——');
a.illegal = 800000;
var log3 = [];
var y3 = A.yearEnd(s, log3);
ok('有黑钱就有一句提醒', log3.some(function (t) { return /还压在手里/.test(t); }), (log3[log3.length - 1] || '').slice(0, 26));
ok('黑钱不动就不额外加风险（只受身家线影响）', y3.risk < 40, 'risk=' + y3.risk);

console.log('—— 十二、summary 给一句话 ——');
a.house = 'flat_new'; a.car = 'car_d';
A.income(s, 1000000);
var sum = A.summary(s);
ok('summary 含现金/房/车', /现金/.test(sum) && /新区三居/.test(sum) && /进口好车/.test(sum), sum);

console.log('');
if (bad) { console.log('✗ 资产测试失败 ' + bad + ' / ' + total); process.exit(1); }
console.log('✓ 资产测试全部通过 ' + total + ' 项');
process.exit(0);
