#!/usr/bin/env node
'use strict';
/* 条线池面板结合全量深度档回归（2027-01-01）：便民中心 hrss 乡镇120件
 * sidecar 标注（cond 标签/anchor 占位/deduct 扣盘）+ {面板:} 占位填充。 */
var assert = require('node:assert/strict');
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }

var ST = require('./_loadbrowser.js')({ skipBoot: true }).ST;
var MC = ST.svc.matterCore;
var ann = ST.content.panelAnnotations;
ok(ann && ann['town-hrss-staff'] && ann['town-hrss-chief'], '标注 sidecar 已加载');

/* 全量深度档（2027-01-01 wang口径）：正文选项整件覆盖、科员小额
 * 扣盘1-5%且文本含报批、主任1-20%。覆盖所有已标注原型。 */
var total = 0, tagged = 0, anchored = 0, deducts = 0, staffDeducts = 0;
/* 街道座位池键 street-* 由 street-panel-test 专测、县级键 county-* 由
 * county-panel-test 专测，此处只算乡镇条线键 town-* */
Object.keys(ann).filter(function (k) { return /^town-/.test(k); }).forEach(function (key) {
  var chief = /chief$/.test(key);
  Object.keys(ann[key]).forEach(function (i) {
    var a = ann[key][i];
    total++;
    ok(a.body && a.options && a.options.length === 4,
      key + '#' + i + ' 正文选项整件覆盖');
    if (MC.sceneTagsFor(a.cond).length) tagged++;
    var text = a.title + a.body + a.cond +
      a.options.map(function (o) { return o[0] + o[1]; }).join('');
    if (/\{(面板:|股室盘子|盘子|财政:)/.test(a.body)) anchored++;
    ok(!/党|人大/.test(text), '禁词 ' + key + '#' + i);
    ok(!/立案|留置|责令|强制执行|拘留|处罚决定/.test(text),
      '超权限词 ' + key + '#' + i);
    (text.match(/\{[^{}]*\}/g) || []).forEach(function (slot) {
      ok(/^\{(人名|地名|部门|数字|盘子(:\d+(\.\d+)?%?)?|股室盘子|分管盘子|财政:(余额|月收|月支|月结余|债务|债务率|年收入)|面板:(人口|环境|居民收入|地块|GDP))\}$/.test(slot),
        '槽位合法 ' + key + '#' + i + ' ' + slot);
    });
    if (a.deduct) {
      deducts++;
      if (!chief) staffDeducts++;
      Object.keys(a.deduct).forEach(function (k) {
        ok(a.deduct[k] >= 1 && a.deduct[k] <= (chief ? 20 : 5),
          '扣盘比例 ' + key + '#' + i);
        if (!chief) {
          var opt = a.options['ABCD'.indexOf(k)];
          ok(/报批|签批|主任点头|队长点头|领导批准|分管领导|请示/.test(opt[0] + opt[1]),
            '科员扣盘须报批 ' + key + '#' + i);
        }
      });
    }
  });
});
ok(total >= 360, '标注件数>=360，实际 ' + total);
ok(tagged === total, '条件标签全命中 ' + tagged + '/' + total);
console.log('标注', total, '标签命中', tagged, '正文锚占位', anchored,
  '扣盘', deducts, '其中科员', staffDeducts);

/* 扣盘密度下调+归属移池+去写死（2027-01-01 wang口径）：
 * 密度40-50%只留本质花钱件，保留件报批有摩擦（压批/只批一半/
 * 等下季度）；归属73件移池moveTo机构合法；写死阿拉伯数字清零；
 * 所里/回所清零；高频模板短语频次封顶防句式重复。 */
var density = deducts / total;
ok(density >= 0.40 && density <= 0.50,
  '扣盘密度40-50%，实际 ' + density.toFixed(3));
var TOWN_UNITS = ['经济发展办公室', '社会事务办公室', '综合治理办公室',
  '平安建设办公室', '便民服务中心', '综合行政执法队', '农业农村服务中心'];
var moves = 0, friction = 0, phraseCount = {};
['的多是老人', '留下的多是', '青壮年多半', '是六七十岁'].forEach(function (p) {
  phraseCount[p] = 0;
});
/* 街道座位池键 street-* 由 street-panel-test 专测、县级键 county-* 由
 * county-panel-test 专测，此处只算乡镇条线键 town-* */
Object.keys(ann).filter(function (k) { return /^town-/.test(k); }).forEach(function (key) {
  Object.keys(ann[key]).forEach(function (i) {
    var a = ann[key][i];
    var text = a.title + a.body +
      a.options.map(function (o) { return o[0] + o[1]; }).join('');
    ok(!/\d/.test(text), '无写死数字 ' + key + '#' + i);
    ok(!/(?<!场)所里/.test(text) && !/回所(?!在)/.test(text.replace(/避难场所/g, '')),
      '无所里/回所 ' + key + '#' + i);
    if (a.moveTo) {
      moves++;
      ok(TOWN_UNITS.indexOf(a.moveTo) >= 0,
        'moveTo机构合法 ' + key + '#' + i + ' ' + a.moveTo);
      ok(!/登记转交|转交协办/.test(text),
        '移池件无转交写法 ' + key + '#' + i);
    }
    if (a.deduct &&
        /只批|批.{0,2}一半|压一压|压下|下季度|砍掉|砍了|没批|不批|缓一缓|先紧着|余量|打了折|折半|等盘子|盘子.{0,6}紧|只准.{0,4}一半|被压/.test(text)) {
      friction++;
    }
    Object.keys(phraseCount).forEach(function (p) {
      if (a.body.indexOf(p) >= 0) phraseCount[p]++;
    });
  });
});
ok(moves === 73, '移池73件，实际 ' + moves);
ok(friction === deducts,
  '保留扣盘件全含报批摩擦 ' + friction + '/' + deducts);
Object.keys(phraseCount).forEach(function (p) {
  ok(phraseCount[p] <= 20,
    '模板短语「' + p + '」频次<=20，实际 ' + phraseCount[p]);
});
console.log('密度', density.toFixed(3), '移池', moves,
  '报批摩擦', friction, '模板短语', JSON.stringify(phraseCount));

/* {面板:} 占位按 state 真值填充、无残留；无 state 兜底不残留 */
function mkCtx(pop) {
  var core = MC.init({});
  core.seed = 42; core.month = 3;
  var profile = MC.seatProfileFor({ line: 'hrss', band: 'town',
    kind: 'staff', scope: 'department', sys: 'gov', title: '科员',
    deptName: '青山镇便民服务中心' });
  var s = { seed: 42, date: { y: 1, m: 6 },
    post: { band: 'town', deptName: '青山镇便民服务中心',
      title: '科员', kind: 'staff', line: 'hrss' },
    core2: core,
    panels: { gdp: 20, budget: 1.5, pop: pop, env: 72, debt: 1,
      land: 3000, income: 1.9, landPrice: 10, finCost: 6 },
    attrs: {} };
  return { core: core, profile: profile, s: s };
}
var SCENE = ['窗口排队',
  '全镇常住{面板:人口}，居民收入{面板:居民收入}，环境{面板:环境}。{人名}在窗口等。',
  [['先办急件', '办了'], ['登记排队', '记了'], ['请村协理员分流', '分了'],
   ['午后错峰', '约了']],
  '人口外流', ''];
[3.2, 8.6].forEach(function (pop) {
  var ctx = mkCtx(pop);
  var filled = MC.fillScene(ctx.core, ctx.profile, null, SCENE,
    'line-panel-' + pop, ctx.s);
  ok(filled.body.indexOf(pop + '万人') >= 0,
    '人口真值上屏 ' + pop + '，实际 ' + filled.body);
  ok(!/\{[^}]+\}/.test(filled.body), '占位零残留');
});
var ctx0 = mkCtx(5);
var fb = MC.fillScene(ctx0.core, ctx0.profile, null, SCENE,
  'line-panel-fallback', null);
ok(!/\{面板:/.test(fb.body), '无 state 兜底不残留');

/* 扣盘标注解析：主任件 deduct 转效应行后 fiscalDeductionFor 可算定 */
var ded = MC.fiscalDeductionFor('处置写回台账。A扣股室盘子5%', 0,
  { poolWan: 2000, sectionWan: 500, portfolioWan: 4800 });
ok(ded && ded.amountWan === 25, '扣股室盘子5%=25万，实际 ' +
  (ded && ded.amountWan));

console.log(checks + '/' + checks + ' PASS：条线池面板结合全量深度档');
