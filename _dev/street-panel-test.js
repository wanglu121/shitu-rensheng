#!/usr/bin/env node
'use strict';
/* 街道座位池面板结合回归（2027-01-01 wang 批准同乡镇标准）：
 * street-staff/inner/team 624件 sidecar 整件覆盖（科员120/主任120/
 * 班子384），四问标准：归属移池/超权限降权限内/弱冲突强化/
 * 面板结合（正文占位锚+cond禀赋标签+选项地方后果）。
 * 扣盘密度40-50%只留本质花钱件：科员1-5%选项含报批+摩擦、
 * 主任1-20%扣股室盘子、班子1-20%按事分盘子（分管类扣分管盘子、
 * 书记/主任主导与工委会议集体拍板扣统筹盘子）；禁党/人大、
 * 无写死数字（占位比例除外）、无所里/回所（派出所件除外）、
 * 无我是自报、高频模板短语封顶。供给集成：标注键属地前缀
 * 不串乡镇座位池，moveTo 移出/并入，deduct 真扣算定。 */
var assert = require('node:assert/strict');
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }

var ST = require('./_loadbrowser.js')({ skipBoot: true }).ST;
var MC = ST.svc.matterCore;
var ann = ST.content.panelAnnotations;
var KEYS = { 'street-staff': 120, 'street-inner': 120, 'street-team': 384 };
var UNITS = ['综合治理办公室', '社会事务办公室', '平安建设办公室',
  '城市管理办公室', '综合行政执法队'];
var FRICTION = /只批|批.{0,2}一半|压一压|压下|压了|下季度|砍掉|砍了|没批|不批|缓一缓|先紧着|余量|打了折|折半|等盘子|盘子.{0,6}紧|被压|分期|分批拨|班子会|会议研究|区里核定|核定后|审定后|先批|批得|批了.{0,4}成|额度.{0,4}紧|结余.{0,4}紧/;
var SLOT = /^\{(人名|地名|部门|数字|(盘子|股室盘子|分管盘子)(:\d+(\.\d+)?%)?|财政:(余额|月收|月支|月结余|债务|债务率|年收入)|面板:(人口|环境|居民收入|地块|GDP))\}$/;
var PHRASES = ['老龄占比一年比一年', '住的多是老人', '的多是老人',
  '老楼成片', '人手不足', '盘子余量紧', '先紧着别的事'];
var phraseCount = {};
PHRASES.forEach(function (p) { phraseCount[p] = 0; });

var total = 0, tagged = 0, deducts = 0, moves = 0, friction = 0;
var byKey = {};
Object.keys(KEYS).forEach(function (key) {
  ok(ann[key], key + ' 标注已加载');
  var idxs = Object.keys(ann[key]);
  ok(idxs.length === KEYS[key], key + ' 件数 ' + idxs.length);
  byKey[key] = { n: idxs.length, deducts: 0, moves: 0 };
  idxs.forEach(function (i) {
    var a = ann[key][i];
    total++;
    ok(a.title && a.body && a.options && a.options.length === 4,
      key + '#' + i + ' 整件覆盖');
    ok(a.effect != null, key + '#' + i + ' effect覆盖防双扣');
    ok(!/[A-D]\s*(扣|入)(股室盘子|分管盘子|盘子)?\s*\d+(\.\d+)?%/
      .test(a.effect || ''), key + '#' + i + ' effect无旧扣盘标注');
    if (MC.sceneTagsFor(a.cond).length) tagged++;
    var text = a.title + a.body + a.cond +
      a.options.map(function (o) { return o[0] + o[1]; }).join('');
    ok(/\{(面板:|盘子|股室盘子|分管盘子|财政:)/.test(a.body),
      key + '#' + i + ' 正文面板占位锚');
    ok(!/党|人大/.test(text), '禁词 ' + key + '#' + i);
    ok(!/立案|留置|责令|强制执行|拘留|处罚决定|没收/.test(text),
      '超权限词 ' + key + '#' + i);
    ok(!/我是|我桌上|我案头/.test(text), '自报残留 ' + key + '#' + i);
    if (!/^派出所所长/.test(a.title)) {
      ok(!/(?<!场)所里/.test(text) && !/回所(?!在)/
        .test(text.replace(/避难场所/g, '')),
        '所里/回所 ' + key + '#' + i);
    }
    (text.match(/\{[^{}]*\}/g) || []).forEach(function (slot) {
      ok(SLOT.test(slot), '槽位合法 ' + key + '#' + i + ' ' + slot);
    });
    var bare = (a.title + a.body +
      a.options.map(function (o) { return o[0] + o[1]; }).join(''))
      .replace(/\{[^{}]*\}/g, '');
    ok(!/\d/.test(bare), '无写死数字 ' + key + '#' + i);
    if (a.moveTo) {
      moves++; byKey[key].moves++;
      ok(UNITS.indexOf(a.moveTo) >= 0,
        'moveTo机构合法 ' + key + '#' + i + ' ' + a.moveTo);
      ok(key !== 'street-team', '班子不移池 ' + key + '#' + i);
      ok(!/登记转交|转交协办/.test(text),
        '移池件无转交写法 ' + key + '#' + i);
    }
    if (a.deduct) {
      deducts++; byKey[key].deducts++;
      if (FRICTION.test(text)) friction++;
      var lim = key === 'street-staff' ? 5 : 20;
      Object.keys(a.deduct).forEach(function (k) {
        ok(a.deduct[k] >= 1 && a.deduct[k] <= lim,
          '扣盘比例 ' + key + '#' + i);
        if (key === 'street-staff') {
          var opt = a.options['ABCD'.indexOf(k)];
          ok(/报批|签批|主任点头|队长点头|领导批准|分管领导|请示/
            .test(opt[0]), '科员扣盘选项含报批 ' + key + '#' + i);
        }
      });
      if (key === 'street-team') {
        /* 班子按事分盘子（2027-01-01 wang 批准）：书记/主任主导
         * 与工委会议集体拍板扣统筹盘子，分管类扣分管盘子。 */
        var collective = /^(工委书记|街道书记|书记|街道主任|工委会议)/
          .test(a.title);
        ok(a.deductBase === (collective ? '盘子' : '分管盘子'),
          '班子按事分盘子 ' + key + '#' + i + ' ' + a.deductBase);
        if (collective)
          ok(!/分管盘子/.test(text), '统筹件无分管盘子字样 ' + key + '#' + i);
      }
    }
    PHRASES.forEach(function (p) {
      if (a.body.indexOf(p) >= 0) phraseCount[p]++;
    });
  });
});
ok(total === 624, '街道标注624件，实际 ' + total);
ok(tagged === total, 'cond标签全命中 ' + tagged + '/' + total);
var density = deducts / total;
ok(density >= 0.40 && density <= 0.50,
  '扣盘密度40-50%，实际 ' + density.toFixed(3));
ok(friction === deducts, '扣盘件全含摩擦 ' + friction + '/' + deducts);
PHRASES.forEach(function (p) {
  ok(phraseCount[p] <= 20,
    '模板短语「' + p + '」频次<=20，实际 ' + phraseCount[p]);
});
console.log('街道标注', total, '标签', tagged, '扣盘', deducts,
  '密度', density.toFixed(3), '移池', moves,
  '分层', JSON.stringify(byKey), '短语', JSON.stringify(phraseCount));

function prof(o) {
  return MC.seatProfileFor(Object.assign({ line: 'gov', band: 'street',
    platformType: 'street', territorial: true, scope: 'territorial' }, o));
}
function supply(profile) {
  var core = MC.init({});
  core.seed = 42; core.month = 3;
  var proto = MC.sceneLocalPrototypeFor(profile);
  ok(proto, '座位池原型命中 ' + profile.title);
  var s = { seed: 42, date: { y: 1, m: 6 },
    post: { band: 'street', deptName: '临湖街道', title: profile.title,
      kind: profile.kind, line: 'gov' },
    core2: core,
    panels: { gdp: 20, budget: 1.5, pop: 5.2, env: 72, debt: 1,
      land: 3000, income: 1.9, landPrice: 10, finCost: 6 },
    attrs: {} };
  return MC.ensureSceneSupply(core, profile, proto, s);
}
[['科员社会事务', { kind: 'staff', title: '科员', inner: '社会事务办公室' }],
 ['主任城管', { kind: 'inner', title: '主任', inner: '城市管理办公室' }],
 ['队长', { kind: 'inner', title: '队长', inner: '综合行政执法队' }],
 ['街道主任', { kind: 'chief', title: '街道主任' }],
 ['组织委员', { kind: 'deputy', title: '组织委员', teamRole: 'org' }],
 ['派出所所长', { kind: 'deputy', title: '派出所所长', teamRole: 'police' }]
].forEach(function (x) {
  var created = supply(prof(x[1]));
  ok(created.length >= 1, x[0] + ' 供给出件 ' + created.length);
  created.forEach(function (m) {
    ok(!/\{[^}]*\}/.test(m.title + m.body +
      m.options.map(function (o) { return o.label; }).join('')),
      x[0] + ' 占位零残留 ' + m.title);
    ok(!/党|人大/.test(m.title + m.body), x[0] + ' 禁词 ' + m.title);
  });
});
var townProf = MC.seatProfileFor({ line: 'gov', band: 'town',
  platformType: 'township', territorial: true, scope: 'territorial',
  kind: 'staff', title: '科员', inner: '社会事务办公室' });
var townProto = MC.sceneLocalPrototypeFor(townProf);
ok(townProto && townProto.line === 'township', '乡镇科员原型');
var streetTitles = {};
Object.keys(ann['street-staff']).forEach(function (i) {
  streetTitles[ann['street-staff'][i].title] = true;
});
var core2 = MC.init({}); core2.seed = 7; core2.month = 3;
var townCreated = MC.ensureSceneSupply(core2, townProf, townProto, null);
townCreated.forEach(function (m) {
  ok(!streetTitles[m.title], '乡镇不串街道件 ' + m.title);
});
console.log(checks + '/' + checks + ' PASS：街道座位池面板结合624件');
