#!/usr/bin/env node
'use strict';
/* 县级改造第1+2批面板结合回归（2027-01-01）：第1批 fin/fsr/dev/
 * natres/housing 1089件 + 第2批 agri/mee/transport/mem/water
 * 1260件（mee inner-deputy 60件按视角并股长/科员，role 记视角） sidecar 整件覆盖（四线各240+
 * fsr129，科员/股长/副职/正职四档），四问标准：归属跨线移池/
 * 超权限降拟报报批/弱冲突重构/面板结合（正文占位锚+cond禀赋
 * 标签+选项地方后果）。扣盘密度梯度科员低股长中正职高、全批
 * 约45%只留本质花钱件：科员1-5%扣股室盘子且选项含报批+摩擦、
 * 股长2-12%扣股室盘子、副职3-15%扣分管盘子、正职3-20%按事分
 * 分管/统筹盘子；禁党/人大、无写死数字、无所里/回所、无我是
 * 自报、高频锚句短语封顶。供给集成：标注键带线前缀不串池
 * （fsr county-staff 等 v2 同名原型）、moveTo 跨线移出/并入、
 * deduct 真扣算定。 */
var assert = require('node:assert/strict');
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }

var ST = require('./_loadbrowser.js')({ skipBoot: true }).ST;
var MC = ST.svc.matterCore;
var ann = ST.content.panelAnnotations;
var KEYS = {
  'county-fin-staff': 60, 'county-fin-inner': 60,
  'county-fin-deputy': 60, 'county-fin-chief': 60,
  'county-fsr-staff': 27, 'county-fsr-inner': 27,
  'county-fsr-deputy': 27, 'county-fsr-chief': 48,
  'county-dev-staff': 60, 'county-dev-inner': 60,
  'county-dev-deputy': 60, 'county-dev-chief': 60,
  'county-natres-staff': 60, 'county-natres-inner': 60,
  'county-natres-deputy': 60, 'county-natres-chief': 60,
  'county-housing-staff': 60, 'county-housing-inner': 60,
  'county-housing-deputy': 60, 'county-housing-chief': 60,
  'county-agri-staff': 60, 'county-agri-inner': 60,
  'county-agri-deputy': 60, 'county-agri-chief': 60,
  'county-mee-staff': 60, 'county-mee-inner': 60,
  'county-mee-deputy': 60, 'county-mee-chief': 60,
  'county-mee-inner-deputy': 60,
  'county-transport-staff': 60, 'county-transport-inner': 60,
  'county-transport-deputy': 60, 'county-transport-chief': 60,
  'county-mem-staff': 60, 'county-mem-inner': 60,
  'county-mem-deputy': 60, 'county-mem-chief': 60,
  'county-water-staff': 60, 'county-water-inner': 60,
  'county-water-deputy': 60, 'county-water-chief': 60
};
var MOVE_LINES = ['fin', 'fsr', 'dev', 'natres', 'housing', 'data', 'mem',
  'agri', 'mee', 'transport', 'mca', 'hrss', 'audit', 'govOffice', 'tech',
  'edu', 'health', 'culture', 'justice', 'pub', 'water'];
var FRICTION = /只批|批.{0,2}一半|压一压|压下|压了|压减|下季度|砍掉|砍了|没批|不批|缓一缓|先紧着|余量|打了折|折半|等盘子|盘子.{0,6}紧|被压|分期|分批拨|班子会|会议研究|常务会|县长办公会|审定后|先批|批得|批了.{0,4}成|额度.{0,4}紧|结余.{0,4}紧|先保刚性|只同意先/;
var SLOT = /^\{(人名|地名|部门|数字|(盘子|股室盘子|分管盘子)(:\d+(\.\d+)?%)?|财政:(余额|月收|月支|月结余|债务|债务率|年收入)|面板:(人口|环境|居民收入|地块|GDP))\}$/;
var PHRASES = ['盘子就这么大', '人手不足', '盘子余量紧', '先紧着别的事',
  '一年比一年', '摆在那儿', '说得过去'];
var phraseCount = {};
PHRASES.forEach(function (p) { phraseCount[p] = 0; });
var ROLE_LIM = { staff: [1, 5], inner: [2, 12], deputy: [3, 15], chief: [3, 20] };
var ROLE_BASE = { staff: ['股室盘子'], inner: ['股室盘子'],
  deputy: ['分管盘子'], chief: ['分管盘子', '盘子'] };

var total = 0, tagged = 0, deducts = 0, moves = 0, friction = 0;
var byRole = {};
Object.keys(KEYS).forEach(function (key) {
  ok(ann[key], key + ' 标注已加载');
  var idxs = Object.keys(ann[key]);
  ok(idxs.length === KEYS[key], key + ' 件数 ' + idxs.length);
  var line = key.split('-')[1];
  idxs.forEach(function (i) {
    var a = ann[key][i];
    var role = /inner-deputy$/.test(key) ? a.role : key.split('-').pop();
    ok(['staff', 'inner', 'deputy', 'chief'].indexOf(role) >= 0,
      key + '#' + i + ' 视角role合法 ' + role);
    byRole[role] = byRole[role] || { n: 0, deducts: 0 };
    total++; byRole[role].n++;
    ok(a.title && a.body && a.options && a.options.length === 4,
      key + '#' + i + ' 整件覆盖');
    ok(a.effect != null, key + '#' + i + ' effect覆盖防双扣');
    ok(!/[A-D]\s*(扣|入)(股室盘子|分管盘子|盘子)?\s*\d+(\.\d+)?%/
      .test(a.effect || ''), key + '#' + i + ' effect无旧扣盘标注');
    if (MC.sceneTagsFor(a.cond).length) tagged++;
    ok(!/\{/.test(a.cond || ''), key + '#' + i + ' cond无占位');
    var text = [a.title, a.body, a.cond].concat(
      a.options.map(function (o) { return o[0] + '\n' + o[1]; })).join('\n');
    ok(/\{(面板:|盘子|股室盘子|分管盘子|财政:)/.test(a.body),
      key + '#' + i + ' 正文面板占位锚');
    ok(!/党|人大|副股长/.test(text), '禁词 ' + key + '#' + i);
    if (role === 'staff' || role === 'inner')
      ok(!/我分管/.test(text), '科员股长无我分管 ' + key + '#' + i);
    ok(!/立案|留置|责令|强制执行|拘留|处罚决定|没收/.test(text),
      '超权限词 ' + key + '#' + i);
    ok(!/我是|我桌上|我案头/.test(text), '自报残留 ' + key + '#' + i);
    ok(!/(?<!场)所里/.test(text) && !/回所(?!在)/.test(
      text.replace(/避难场所/g, '')), '所里/回所 ' + key + '#' + i);
    ok(!/\{\{/.test(text), '双花括号 ' + key + '#' + i);
    (text.match(/\{[^{}]*\}/g) || []).forEach(function (slot) {
      ok(SLOT.test(slot), '槽位合法 ' + key + '#' + i + ' ' + slot);
      var m = /^\{(股室盘子|分管盘子|盘子):(\d+(?:\.\d+)?)%\}$/.exec(slot);
      if (m) {
        var cap = { '股室盘子': 10, '分管盘子': 20, '盘子': 30 }[m[1]];
        ok(parseFloat(m[2]) <= cap, '盘子占位比例相称 ' + key + '#' + i + ' ' + slot);
      }
    });
    var bare = (a.title + a.body +
      a.options.map(function (o) { return o[0] + o[1]; }).join(''))
      .replace(/\{[^{}]*\}/g, '');
    ok(!/\d/.test(bare), '无写死数字 ' + key + '#' + i);
    if (a.moveTo) {
      moves++;
      ok(MOVE_LINES.indexOf(a.moveTo) >= 0 && a.moveTo !== line,
        'moveTo线合法 ' + key + '#' + i + ' ' + a.moveTo);
      ok(!/登记转交|转交协办/.test(text),
        '移池件无转交写法 ' + key + '#' + i);
    }
    if (a.deduct) {
      deducts++; byRole[role].deducts++;
      if (FRICTION.test(text)) friction++;
      ok(ROLE_BASE[role].indexOf(a.deductBase) >= 0,
        '扣盘基数 ' + key + '#' + i + ' ' + a.deductBase);
      Object.keys(a.deduct).forEach(function (k) {
        ok(a.deduct[k] >= ROLE_LIM[role][0] && a.deduct[k] <= ROLE_LIM[role][1],
          '扣盘比例 ' + key + '#' + i + ' ' + a.deduct[k]);
        if (role === 'staff') {
          var opt = a.options['ABCD'.indexOf(k)];
          ok(/报批|签批|股长点头|领导批准|分管领导|请示/.test(opt[0] + opt[1]),
            '科员扣盘含报批 ' + key + '#' + i);
        }
      });
      if (role === 'chief' && a.deductBase === '盘子')
        ok(/统筹|常务会|县长办公会|班子会|全县盘子|县政府审定/.test(text),
          '统筹盘子件带统筹语境 ' + key + '#' + i);
    }
    PHRASES.forEach(function (p) {
      if (a.body.indexOf(p) >= 0) phraseCount[p]++;
    });
  });
});
ok(total === 2349, '县级第1+2批标注2349件，实际 ' + total);
ok(tagged === total, 'cond标签全命中 ' + tagged + '/' + total);
var density = deducts / total;
ok(density >= 0.40 && density <= 0.50,
  '扣盘密度40-50%，实际 ' + density.toFixed(3));
/* 密度梯度：科员低、股长中、副职中高、正职高 */
var dStaff = byRole.staff.deducts / byRole.staff.n;
var dInner = byRole.inner.deducts / byRole.inner.n;
var dDeputy = byRole.deputy.deducts / byRole.deputy.n;
var dChief = byRole.chief.deducts / byRole.chief.n;
ok(dStaff < dInner && dInner <= dDeputy && dDeputy < dChief,
  '密度梯度 科员' + dStaff.toFixed(2) + '<股长' + dInner.toFixed(2) +
  '≤副职' + dDeputy.toFixed(2) + '<正职' + dChief.toFixed(2));
ok(friction === deducts, '扣盘件全含摩擦 ' + friction + '/' + deducts);
PHRASES.forEach(function (p) {
  ok(phraseCount[p] <= 30,
    '模板短语「' + p + '」频次<=30，实际 ' + phraseCount[p]);
});
console.log('县级第1+2批标注', total, '标签', tagged, '扣盘', deducts,
  '密度', density.toFixed(3), '移池', moves,
  '梯度', JSON.stringify(byRole), '短语', JSON.stringify(phraseCount));

/* 供给集成：五线四档座位出件、占位零残留、标注生效；
 * fsr v2 同名原型不串池；moveTo 移出源池/并入目标池。 */
function supply(line, deptName, title, kind) {
  var profile = MC.seatProfileFor({ line: line, band: 'county',
    kind: kind, scope: 'department', sys: 'gov', title: title,
    deptName: deptName });
  var core = MC.init({});
  core.seed = 42; core.month = 3;
  var proto = MC.scenePrototypeFor(profile);
  ok(proto, '原型命中 ' + deptName + title);
  var s = { seed: 42, date: { y: 1, m: 6 },
    post: { band: 'county', deptName: deptName, title: title,
      kind: kind, line: line },
    core2: core,
    panels: { gdp: 220, budget: 18, pop: 62, env: 72, debt: 60,
      land: 30000, income: 3.2, landPrice: 10, finCost: 6 },
    attrs: {} };
  return MC.ensureSceneSupply(core, profile, proto, s);
}
[['fin', '县财政局', '科员', 'staff'], ['fin', '县财政局', '股长', 'inner'],
 ['fin', '县财政局', '副局长', 'deputy'], ['fin', '县财政局', '局长', 'chief'],
 ['fsr', '县金融资产监督管理局', '科员', 'staff'],
 ['fsr', '县金融资产监督管理局', '局长', 'chief'],
 ['dev', '县发改委', '副主任', 'deputy'], ['dev', '县发改委', '主任', 'chief'],
 ['natres', '县自然资源局', '股长', 'inner'],
 ['housing', '县住建局', '局长', 'chief'],
 ['agri', '县农业农村局', '科员', 'staff'],
 ['agri', '县农业农村局', '局长', 'chief'],
 ['mee', '县生态环境局', '股长', 'inner'],
 ['mee', '县生态环境局', '副局长', 'deputy'],
 ['transport', '县交通运输局', '股长', 'inner'],
 ['transport', '县交通运输局', '局长', 'chief'],
 ['mem', '县应急管理局', '科员', 'staff'],
 ['mem', '县应急管理局', '局长', 'chief'],
 ['water', '县水利局', '副局长', 'deputy'],
 ['water', '县水利局', '局长', 'chief']
].forEach(function (x) {
  var created = supply(x[0], x[1], x[2], x[3]);
  ok(created.length >= 1, x[1] + x[2] + ' 供给出件 ' + created.length);
  created.forEach(function (m) {
    ok(!/\{[^}]*\}/.test(m.title + m.body +
      m.options.map(function (o) { return o.label; }).join('')),
      x[1] + x[2] + ' 占位零残留 ' + m.title);
    ok(!/党|人大/.test(m.title + m.body), x[1] + x[2] + ' 禁词 ' + m.title);
  });
});
/* moveTo 跨线移池供给：dev 副职移出件不进发改候选、并入数统候选
 * （多 seed 抽件，确定性哈希下移入件应出现）。 */
function collectTitles(line, deptName, title, kind, seeds) {
  var titles = {};
  for (var seed = 1; seed <= seeds; seed++) {
    var profile = MC.seatProfileFor({ line: line, band: 'county',
      kind: kind, scope: 'department', sys: 'gov', title: title,
      deptName: deptName });
    var core = MC.init({});
    core.seed = seed; core.month = 3;
    var proto = MC.scenePrototypeFor(profile);
    var s = { seed: seed, date: { y: 1, m: 6 },
      post: { band: 'county', deptName: deptName, title: title,
        kind: kind, line: line },
      core2: core,
      panels: { gdp: 220, budget: 18, pop: 62, env: 72, debt: 60,
        land: 30000, income: 3.2, landPrice: 10, finCost: 6 },
      attrs: {} };
    MC.ensureSceneSupply(core, profile, proto, s).forEach(function (m) {
      titles[m.title] = true;
    });
  }
  return titles;
}
var movedDeputy = Object.keys(ann['county-dev-deputy'])
  .filter(function (i) { return ann['county-dev-deputy'][i].moveTo; })
  .map(function (i) { return ann['county-dev-deputy'][i]; });
ok(movedDeputy.length >= 1, 'dev副职有移池件');
var devTitles = collectTitles('dev', '县发改委', '副主任', 'deputy', 60);
var dataTitles = collectTitles('data', '县数统局', '副局长', 'deputy', 60);
movedDeputy.forEach(function (a) {
  ok(!devTitles[a.title], '移出件不进源池 ' + a.title);
  if (a.moveTo === 'data')
    ok(dataTitles[a.title], '移入件进目标池 ' + a.title);
});
console.log(checks + '/' + checks + ' PASS：县级第1+2批面板结合2349件');
