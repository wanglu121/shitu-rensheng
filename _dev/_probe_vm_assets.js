/* ============================================================================
 * _dev/_probe_vm_assets.js —— M2 资产页 vm 投影探针（headless）
 * ----------------------------------------------------------------------------
 * 验 VM.vm.assets(S)：房产/车辆 · 收支台账 · 月度结余 + 资产净值。
 * 覆盖：空盘不炸 / 净值构成 / 持仓与贷款 / 违规资产如实呈现 /
 *       月度结余口径（常规月结余 vs 本月净额）/ 流水倒序与中文标签 / 纯读。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var VM = ST.view.vm;
var E = ST.rt.engine, A = ST.svc.asset, X = ST.svc.expense;

var bad = 0;
function chk(ok, msg) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + msg);
  if (!ok) bad++;
}
function yuan(v) { return Math.round(v); }

console.log('[A] 边界：空盘 / null');
chk(VM.assets(null) === null, 'assets(null) 返回 null 不抛错');
var s0 = E.newRun(2026, {});
var a0 = VM.assets(s0);
chk(!!a0, '开局投影不返回 null');
chk(a0.house === null && a0.car === null, '开局无房无车');
chk(a0.total === 0, '开局身家为 0：' + a0.total);
chk(a0.loans.length === 0 && a0.stocks.length === 0, '开局无贷款无持仓');
chk(a0.monthly.income > 0, '开局有月薪收入：' + a0.monthly.income);

console.log('[B] 资产净值构成：现金 + 市值 - 贷款');
var s1 = E.newRun(2026, {});
s1.money = 50000;
s1.asset = s1.asset || {};
s1.asset.income = 200000;
s1.asset.spent = 80000;
var a1 = VM.assets(s1);
chk(a1.cash === 50000, '现金如实：' + a1.cash);
chk(a1.incomeTotal === 200000, '累计收入如实：' + a1.incomeTotal);
chk(a1.spentTotal === 80000, '累计支出如实：' + a1.spentTotal);
chk(a1.total === a1.totalCash + a1.stockVal + a1.houseVal + a1.carVal
      + a1.illicitVal - a1.debt,
    '身家 = 现金 + 市值 + 违规估值 - 负债（口径自洽）：' + a1.total);

console.log('[C] 房产/车辆：名称与估值来自真源');
var s2 = E.newRun(2026, {});
var hDef = (ST.cfg.asset.house || [])[0], cDef = (ST.cfg.asset.car || [])[0];
s2.asset = s2.asset || {};
s2.asset.house = hDef.key;
s2.asset.car = cDef.key;
var a2 = VM.assets(s2);
chk(a2.house && a2.house.name === hDef.name, '房产名取自配置：' + (a2.house && a2.house.name));
chk(a2.car && a2.car.name === cDef.name, '车辆名取自配置：' + (a2.car && a2.car.name));
chk(a2.houseVal > 0, '房产估值 > 0：' + a2.houseVal);
chk(a2.carVal > 0, '车辆估值 > 0：' + a2.carVal);

console.log('[D] 贷款：结构化字段');
var s3 = E.newRun(2026, {});
s3.asset = s3.asset || {};
s3.asset.loans = [
  { name: '商品房贷款', principal: 300000, owed: 240000, rate: 0.042, pay: 3200,
    months: 120, paidSum: 60000, interestSum: 21000, overdue: 0, fromY: 1, fromM: 1 }
];
var a3 = VM.assets(s3);
chk(a3.loanCount === 1, '贷款条数：' + a3.loanCount);
chk(a3.loans[0].name === '商品房贷款', '贷款名如实');
chk(a3.loans[0].owed === 240000 && a3.loans[0].pay === 3200, '欠额与月供如实');
chk(a3.debt > 0, '负债合计 > 0：' + a3.debt);

console.log('[E] 违规资产：如实呈现不隐藏');
var s4 = E.newRun(2026, {});
s4.asset = s4.asset || {};
s4.asset.illegal = 80000;
s4.asset.illicitProps = [
  { kind: 'house', key: 'h1', name: '来路不明的宅', base: 500000, y: 1, m: 1 }
];
var a4 = VM.assets(s4);
chk(a4.illegal === 80000, '违法所得如实：' + a4.illegal);
chk(a4.totalCash === a4.cash + a4.illegal, '总现金含违法所得（口径与引擎一致）');
chk(a4.illicit.length === 1, '违规实物资产列出：' + a4.illicit.length);
chk(a4.illicit[0].name === '来路不明的宅', '违规资产名如实');
chk(a4.illicitVal > 0, '违规资产估值计入身家：' + a4.illicitVal);

console.log('[F] 月度结余口径：常规月结余 vs 本月净额');
var s5 = E.newRun(2026, {});
var a5 = VM.assets(s5);
var raw = X.summary(s5);
chk(a5.monthly.net === raw.net, 'net 取常规月结余（与引擎一致）：' + a5.monthly.net);
chk(a5.monthly.netThisMonth === raw.netThisMonth, '本月净额另存（不混用）');
chk(a5.parts.length > 0, '常规收支分项：' + a5.parts.length + ' 项');
chk(a5.parts.every(function (p) { return p.name && p.amount >= 0; }), '分项名与金额合法');
chk(a5.monthly.extra >= 0, '一次性支出单列金额：' + a5.monthly.extra);
/* 关键：net 不被一次性支出污染 —— net = income - due - (expense - extra) */
chk(a5.monthly.net === (a5.monthly.income - a5.monthly.due
      - (a5.monthly.expense - a5.monthly.extra)),
    'net 口径校验：收入 - 月供 - (支出 - 一次性)');

console.log('[G] 资产往来流水：倒序 + 中文标签');
var s6 = E.newRun(2026, {});
s6.assetLog = [
  { y: 1, m: 1, kind: 'loan', amount: 300000, note: '商品房：首付 30 万' },
  { y: 3, m: 2, kind: 'illegal', amount: 50000, note: '' },
  { y: 2, m: 5, kind: 'loan-overdue', amount: 3200, note: '月供逾期' }
];
var a6 = VM.assets(s6);
chk(a6.logCount === 3, '流水条数：' + a6.logCount);
chk(a6.logs[0].kind === 'illegal', '流水倒序（最近在前）：' + a6.logs[0].kind);
chk(a6.logs[0].kindLabel === '非法所得', '流水中文标签：' + a6.logs[0].kindLabel);
chk(a6.logs[2].kindLabel === '购置贷款', '贷款流水标签：' + a6.logs[2].kindLabel);
chk(a6.logs[1].kindLabel === '月供逾期', '逾期流水标签：' + a6.logs[1].kindLabel);
chk(a6.logs[0].amount === 50000, '流水金额如实');

console.log('[H] 纯读：投影不改 state');
var s7 = E.newRun(2026, {});
s7.money = 12345;
var snapMoney = s7.money;
VM.assets(s7);
chk(s7.money === snapMoney, '投影后现金未变：' + s7.money);

console.log('');
console.log(bad ? ('FAILED ' + bad) : 'ALL PASS');
process.exit(bad ? 1 : 0);
