/* 生活成本调控调平探针（用户 2026-11-25：「成本不能盲目增加，不能光靠工资活不下去」）
 * 验证：加了物价因子 + 职级体面系数 + 基数封顶后，
 *       各场景下工资仍能覆盖生活支出，玩家靠工资活得下去且能存下钱。
 * 跑：node _dev/_probe_livable.js
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'move',
  'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'family', 'asset', 'expense'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/names.js');
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, SAL = ST.svc.salary, X = ST.svc.expense;

function scene(opts) {
  var s = E.newRun(20261125);
  s.pay.unitBand = opts.band;
  s.pay.region = opts.region;
  s.pay.perfBonus = opts.perfB;
  s.pay.postBonus = opts.postB;
  s.pay.base = Math.min(SAL.baseCap(s), opts.base);   /* 模拟封顶后的基数 */
  s.lv = opts.lv;
  s.date.y = opts.y;
  ST.svc.family.init(s);
  if (opts.family) {
    s.family.married = true;
    s.family.spouse = { name: '测试', trait: {} };
    s.family.kids = opts.family;
    s.family.kidAt = [];
    for (var i = 0; i < opts.family; i++) s.family.kidAt.push({ y: s.date.y - 8, m: 9 }); /* 同龄小学生 */
  }
  return s;
}

var scenes = [
  /* 入职首年：科员起步，应轻松有余 */
  { name: '首年·县直·未婚', band: 'county', region: 'T2', base: 4500, lv: 0, y: 1, perfB: 0.05, postB: 0, family: 0 },
  { name: '首年·省直·T1·已婚1孩', band: 'province', region: 'T1', base: 6500, lv: 0, y: 1, perfB: 0.05, postB: 0, family: 1 },
  /* 十年：正科/副处，事业上升期 */
  { name: '第10年·县直·正科·一孩', band: 'county', region: 'T2', base: 7000, lv: 3, y: 10, perfB: 0.15, postB: 0.3, family: 1 },
  { name: '第10年·乡镇·T3·正科', band: 'town', region: 'T3', base: 5500, lv: 3, y: 10, perfB: 0.15, postB: 0.3, family: 0 },
  /* 二十年：副处/正处，基数已封顶，支出通胀明显 */
  { name: '第20年·县直·副处·二孩', band: 'county', region: 'T2', base: 11250, lv: 4, y: 20, perfB: 0.3, postB: 0.3, family: 2 },
  { name: '第20年·省直·T1·正处·一孩', band: 'province', region: 'T1', base: 16250, lv: 5, y: 20, perfB: 0.3, postB: 0.3, family: 1 },
  { name: '第20年·县直·副处·二孩·低绩效路线', band: 'county', region: 'T2', base: 11250, lv: 4, y: 20, perfB: 0.05, postB: 0, family: 2 },
  /* 三十年：副厅/正厅，支出通胀 1.6 倍 */
  { name: '第30年·县直·副厅·一孩', band: 'county', region: 'T2', base: 11250, lv: 6, y: 30, perfB: 0.3, postB: 0.3, family: 1 },
  { name: '第30年·市·T1·副厅·二孩·低绩效', band: 'city', region: 'T1', base: 13750, lv: 6, y: 30, perfB: 0.05, postB: 0, family: 2 },
  { name: '第30年·县直·副厅·一孩·合格路线', band: 'county', region: 'T2', base: 11250, lv: 6, y: 30, perfB: 0.05, postB: 0, family: 1 },
  /* 部长/部委端（不乘地区系数，但物价高） */
  { name: '第30年·部委·正厅·一孩', band: 'ministry', region: 'T2', base: 20000, lv: 7, y: 30, perfB: 0.3, postB: 0.3, family: 1 }
];

var bad = 0, rows = [];
scenes.forEach(function (sc) {
  var s = scene(sc);
  var inc = SAL.monthly(s);
  var exp = X.monthly(s);
  var net = inc - exp;
  var rate = Math.round(net / inc * 100);
  rows.push({ name: sc.name, inc: inc, exp: exp, net: net, rate: rate });
  var okLine = net >= 0 && net >= inc * 0.10;   /* 靠工资能活，且至少留 10% 储蓄余量（用户口径：结余率全≥10%） */
  if (!okLine) { bad++; }
  console.log((okLine ? '  ✓ ' : '  ✗ ') + sc.name +
    '  月薪 ' + inc + ' − 支出 ' + exp + ' = 结余 ' + net + '（' + rate + '%）');
});

/* 结余率下限统计 */
var minRate = Math.min.apply(null, rows.map(function (r) { return r.rate; }));
console.log('最紧结余率：' + minRate + '%');
if (bad > 0) {
  console.log('❌ ' + bad + ' 个场景靠工资活不下去，需下调物价因子/体面系数');
  process.exit(1);
}
console.log('✅ 调平通过：全部场景工资覆盖生活支出，靠工资能活且有余钱');
