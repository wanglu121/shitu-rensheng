#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/scene-lib-test.js —— 民政场景库接线回归（2026-12-23）
 * ----------------------------------------------------------------------------
 * 1. 数据：27 原型 × 60 件、每件 4 选项带回执、占位符仅白名单（人名/地名/部门/数字/财政动态）；
 * 2. 座位映射：民政条线原型真实落岗（postpath.candidate）逐一命中；
 *    乡镇座位 2026-12-25 起由乡镇座位池接管（科员/各办中心主任
 *    副主任原型，不再按民政对口内设抽件），分管副县长由县班子
 *    政府副职原型接管；入常民政局长（非常委席位构造）不命中；
 * 3. 接管：乡镇科员/县民政局长/市民政局科长/省民政厅厅长/民政部处长
 *    各跑 12 个月，普通收件箱只出 scene-lib（+处置回报/项目节点等
 *    机制件），旧拼接供给（fresh-seed、state、nonline、team、
 *    territorial、grassroots-cadre、linkage-chain 类）零上屏；
 *    标题/正文/选项占位符零残留；亲自办一件回执=库内回执文本；
 * 4. 去重循环：县民政局长连续抽件前 60 件不重复，抽完后复用最久未抽；
 * 5. 填充：区间数字落在 [min,max]，同区间同值，裸数字按单位量级。
 * 用法：node _dev/scene-lib-test.js
 * ========================================================================== */
var assert = require('node:assert/strict');
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }

var loaded = require('./_loadbrowser.js')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, PP = ST.svc.postpath, MC = ST.svc.matterCore;

/* ---- 1. 数据 ---- */
var lib = ST.content.sceneMca;
ok(lib && lib.prototypes.length === 27, '场景库 27 原型');
var total = 0, strategyCount = {};
lib.prototypes.forEach(function (p) {
  eq(p.scenes.length, 60, p.name + ' 60 件');
  p.scenes.forEach(function (s, i) {
    total++;
    ok(s[0] && s[1] && s[2].length === 4, p.name + ' #' + (i + 1) + ' 结构完整');
    s[2].forEach(function (o, idx) {
      ok(o[0] && o[1], p.name + ' #' + (i + 1) + ' 选项/回执非空');
      var st = MC.sceneStrategyFor(o[0], idx);
      strategyCount[st] = (strategyCount[st] || 0) + 1;
    });
    var all = JSON.stringify(s);
    (all.match(/\{[^}]*\}/g) || []).forEach(function (ph) {
      ok(/^\{(人名|地名|部门|数字|数字:\d+-\d+|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}$/.test(ph),
        p.name + ' #' + (i + 1) + ' 占位符合法 ' + ph);
    });
    ok(!/国务院|残联|(?<![财民行])政协|教育部(?!门)|人大代表|中国|中共|党委|党组/.test(all),
      p.name + ' #' + (i + 1) + ' 无红线/设定冲突词');
  });
});
eq(total, 1620, '共 1620 件');
console.log('选项策略分布', JSON.stringify(strategyCount));
ok(strategyCount.delay > 30 && strategyCount.delay < 1000,
  'delay 只认明确拖延措辞（非位置先验批量误判）');
ok(strategyCount.robust > strategyCount.delay, 'robust 为主档');

/* ---- 落岗 helper：引擎生成岗位；乡镇内设机构不改字段，确定性重抽
 * 候选直到真实候选同时命中指定办公室、职务名与 kind。 ---- */
function land(seed, spec) {
  var s = E.newRun(seed);
  ST.svc.entry.accept(s);
  var post = null;
  for (var attempt = 0; attempt < 1000; attempt++) {
    var candidate = PP.candidate(s,
      ST.svc.rng.at(seed * 100003 + attempt, 'scene-seat'), spec);
    if (!candidate) continue;
    if (!spec.inner || (candidate.org && candidate.org.mid === spec.inner &&
        candidate.title === spec.title && candidate.kind === spec.kind)) {
      post = candidate;
      break;
    }
  }
  ok(post, '真实候选落岗 ' + JSON.stringify(spec));
  if (spec.standing) post.standing = true;
  s.post = post; s.lv = spec.lv;
  if (ST.svc.office.recordPost) ST.svc.office.recordPost(s, true);
  /* 清开局座位残留，模拟干净落岗到目标座位 */
  s.core2.matters = []; s.core2.agenda = null; s.core2.supplyKey = null;
  s.core2.projects = [];
  return s;
}
function protoKeyOf(s) {
  var p = MC.profileForState(s);
  var proto = MC.scenePrototypeFor(p);
  return proto && proto.key;
}

/* ---- 2. 27 原型映射 ---- */
var SEATS = [
  ['staff', { band: 'town', lv: 0, sys: 'gov', kind: 'staff', dept: '人民政府', title: '科员', inner: '社会事务办公室' }],
  ['inner', { band: 'town', lv: 2, sys: 'gov', kind: 'inner', dept: '人民政府', title: '主任', inner: '社会事务办公室' }],
  ['county-mca-staff', { band: 'county', lv: 0, sys: 'gov', kind: 'staff', dept: '县民政局', title: '科员' }],
  ['county-mca-innerChief', { band: 'county', lv: 2, sys: 'gov', kind: 'inner', dept: '县民政局', title: '股长' }],
  ['county-mca-innerVice', { band: 'county', lv: 1, sys: 'gov', kind: 'inner', dept: '县民政局', title: '副股长' }],
  ['county-mca-deputy', { band: 'county', lv: 3, sys: 'gov', kind: 'deputy', dept: '县民政局', title: '副局长' }],
  ['county-mca-chief', { band: 'county', lv: 4, sys: 'gov', kind: 'chief', dept: '县民政局', title: '局长' }],
  ['city-mca-staff', { band: 'city', lv: 1, sys: 'gov', kind: 'staff', dept: '市民政局', title: '四级主任科员' }],
  ['city-mca-innerVice', { band: 'city', lv: 3, sys: 'gov', kind: 'inner', dept: '市民政局', title: '副科长' }],
  ['city-mca-innerChief', { band: 'city', lv: 4, sys: 'gov', kind: 'inner', dept: '市民政局', title: '科长' }],
  ['city-mca-deputy', { band: 'city', lv: 5, sys: 'gov', kind: 'deputy', dept: '市民政局', title: '副局长' }],
  ['city-mca-chief', { band: 'city', lv: 6, sys: 'gov', kind: 'chief', dept: '市民政局', title: '局长' }],
  ['province-mca-staff', { band: 'province', lv: 2, sys: 'gov', kind: 'staff', dept: '省民政厅', title: '二级主任科员' }],
  ['province-mca-innerVice', { band: 'province', lv: 3, sys: 'gov', kind: 'inner', dept: '省民政厅', title: '副科长' }],
  ['province-mca-innerChief', { band: 'province', lv: 4, sys: 'gov', kind: 'inner', dept: '省民政厅', title: '科长' }],
  ['province-mca-innerVice', { band: 'province', lv: 5, sys: 'gov', kind: 'inner', dept: '省民政厅', title: '副处长' }],
  ['province-mca-innerChief', { band: 'province', lv: 6, sys: 'gov', kind: 'inner', dept: '省民政厅', title: '处长' }],
  ['province-mca-deputy', { band: 'province', lv: 7, sys: 'gov', kind: 'deputy', dept: '省民政厅', title: '副厅长' }],
  ['province-mca-chief', { band: 'province', lv: 8, sys: 'gov', kind: 'chief', dept: '省民政厅', title: '厅长' }],
  ['central-mca-staff', { band: 'central', lv: 0, sys: 'gov', kind: 'staff', dept: '民政部', title: '科员' }],
  ['central-mca-innerVice', { band: 'central', lv: 3, sys: 'gov', kind: 'inner', dept: '民政部', title: '副科长' }],
  ['central-mca-innerChief', { band: 'central', lv: 4, sys: 'gov', kind: 'inner', dept: '民政部', title: '科长' }],
  ['central-mca-innerVice', { band: 'central', lv: 5, sys: 'gov', kind: 'inner', dept: '民政部', title: '副处长' }],
  ['central-mca-innerChief', { band: 'central', lv: 6, sys: 'gov', kind: 'inner', dept: '民政部', title: '处长' }],
  ['central-mca-innerVice', { band: 'central', lv: 7, sys: 'gov', kind: 'inner', dept: '民政部', title: '副司长' }],
  ['central-mca-innerChief', { band: 'central', lv: 8, sys: 'gov', kind: 'inner', dept: '民政部', title: '司长' }],
  ['central-mca-deputy', { band: 'central', lv: 9, sys: 'gov', kind: 'deputy', dept: '民政部', title: '副部长' }],
  ['central-mca-chief', { band: 'central', lv: 10, sys: 'gov', kind: 'chief', dept: '民政部', title: '部长' }]
];
SEATS.forEach(function (pair, i) {
  eq(protoKeyOf(land(1000 + i * 37, pair[1])), pair[0],
    '座位映射 ' + pair[0]);
});
/* 负例 */
eq(protoKeyOf(land(2001, { band: 'town', lv: 0, sys: 'gov', kind: 'staff',
  dept: '人民政府', title: '科员', inner: '经济发展办公室' })), 'staff',
  '乡镇经济发展办科员命中乡镇座位池科员原型');
eq(protoKeyOf(land(2002, { band: 'county', lv: 4, sys: 'gov', kind: 'chief',
  dept: '县财政局', title: '局长', line: 'fin' })), 'county-fin-chief',
  '县财政局长命中财政库（2026-12-24 第一批接线）');
eq(protoKeyOf(land(2003, { band: 'county', lv: 5, sys: 'gov', kind: 'deputy',
  dept: '人民政府', title: '副县长' })), 'gov-deputy+county-edu-chief',
  '分管副县长双池：政府副职主池+分管首线兼职池');
eq(protoKeyOf(land(2004, { band: 'county', lv: 4, sys: 'gov', kind: 'chief',
  dept: '县民政局', title: '局长', standing: true })), null,
  '入常民政局长（双重身份）不命中');

/* ---- 3. 五座位接管跑 12 个月 ---- */
var OLD_KINDS = /^(fresh-seed|state-(?!slot-)|nonline-|team-|territorial-|grassroots-cadre|linkage-chain|dual-line|central-dual-line|carryover)/;
var RUN_SEATS = [SEATS[0], SEATS[5], SEATS[8], SEATS[17], SEATS[22]];
RUN_SEATS.forEach(function (pair, si) {
  var s = land(4242 + si * 101, pair[1]);
  ST.svc.gen.monthly(s);
  var tally = {}, sceneSeen = 0;
  for (var m = 0; m < 12; m++) {
    var items = MC.monthlyInstances(s).filter(function (x) {
      return x.inboxSourceKind !== 'briefing' && !x.incident;
    });
    ok(items.length >= 4, pair[0] + ' 第' + (m + 1) + '月收件箱不空（' +
      items.length + ' 件）');
    items.forEach(function (x) {
      tally[x.inboxSourceKind] = (tally[x.inboxSourceKind] || 0) + 1;
      ok(!OLD_KINDS.test(x.inboxSourceKind || ''),
        pair[0] + ' 旧拼接供给零上屏，实见 ' + x.inboxSourceKind +
        '「' + x.title + '」');
      var text = x.title + x.body +
        (x.personalOpts || []).map(function (o) { return o.text; }).join('');
      ok(!/\{(?:人名|地名|部门|数字(?::\d+-\d+)?|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}/.test(text),
        pair[0] + ' 占位符零残留「' + x.title + '」');
      if (x.inboxSourceKind === 'scene-lib') {
        sceneSeen++;
        eq((x.personalOpts || []).length, 4, pair[0] + ' 场景件 4 选项');
      }
    });
    if (m === 0) {
      /* 亲自办第一件：回执必须是库内成品回执，不是通用句 */
      var first = items.filter(function (x) {
        return x.inboxSourceKind === 'scene-lib'; })[0];
      var matter = MC.findMatter(s.core2, first.matterId);
      var rec = MC.resolveInstance(s, first.uid, 0);
      /* outcome 以库内回执开头，其后可接滞后后果伏笔句 */
      ok(rec && rec.outcome.indexOf(matter.options[0].receipt) === 0,
        pair[0] + ' 回执上屏为库内回执文本');
      ok(!/\{(?:人名|地名|部门|数字(?::\d+-\d+)?|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}/.test(rec.outcome),
        pair[0] + ' 回执占位符零残留');
    }
    ST.view.events.autoPlay(s, 'good');
    if (s.over) break;
    E.nextMonth(s);
  }
  /* 状态件占槽后科员场景月耗3、负责人4：12个月场景件≥36；
   * 中央部委老规矩同此（4+4只副国及以上），下限留20容必办挤占。 */
  var sceneFloor = /central/.test(pair[0]) ? 20 : 36;
  ok(sceneSeen >= sceneFloor, pair[0] + ' 12 个月场景件上屏 ' +
    sceneSeen + ' 件次');
  console.log(pair[0], '构成', JSON.stringify(tally));
});

/* 未命中座位旧供给不变；同镇内设办公室同月互调不串供给。 */
(function () {
  var fin = land(5150, { band: 'county', lv: 4, sys: 'gov', kind: 'chief',
    dept: '县财政局', title: '局长' });
  ST.svc.gen.monthly(fin);
  var finTally = {};
  for (var m = 0; m < 6; m++) {
    MC.monthlyInstances(fin).filter(function (x) {
      return x.inboxSourceKind !== 'briefing' && !x.incident;
    }).forEach(function (x) {
      finTally[x.inboxSourceKind] = (finTally[x.inboxSourceKind] || 0) + 1;
    });
    ST.view.events.autoPlay(fin, 'good');
    if (fin.over) break;
    E.nextMonth(fin);
  }
  ok(finTally['scene-lib'] > 0, '县财政局长抽财政场景库（第一批接线）');
  ok(!Object.keys(finTally).some(function (k) { return OLD_KINDS.test(k); }),
    '县财政局长旧拼接供给停供 ' + JSON.stringify(finTally));
  console.log('unmatched county-finance-chief 构成', JSON.stringify(finTally));

  var town = land(4242, SEATS[0][1]);
  ST.svc.gen.monthly(town);
  function ordinaryKinds() {
    return MC.monthlyInstances(town).filter(function (x) {
      return x.inboxSourceKind !== 'briefing' && !x.incident;
    }).map(function (x) { return x.inboxSourceKind; });
  }
  ok(ordinaryKinds().indexOf('scene-lib') >= 0,
    '乡镇科员同月初始供给为座位池场景库');
  town.post.org.mid = '经济发展办公室';
  ST.svc.gen.monthly(town);
  var econKinds = ordinaryKinds();
  ok(econKinds.filter(function (k) { return k === 'scene-lib'; }).length >= 3 &&
     !econKinds.some(function (k) { return OLD_KINDS.test(k); }),
    '同镇调经济发展办后仍由乡镇座位池供给 ' + econKinds.join(','));
  town.post.org.mid = '社会事务办公室';
  ST.svc.gen.monthly(town);
  var socialKinds = ordinaryKinds();
  ok(socialKinds.filter(function (k) { return k === 'scene-lib'; }).length >= 3 &&
     !socialKinds.some(function (k) { return OLD_KINDS.test(k); }),
    '同镇调回社会事务办后座位池继续供给 ' + socialKinds.join(','));
})();

/* ---- 4. 去重与循环 ---- */
(function () {
  var s = land(777, SEATS.filter(function(x){return x[0]==='county-mca-chief';})[0][1]);
  ST.svc.gen.monthly(s);
  for (var m = 0; m < 24 && !s.over; m++) {
    ST.view.events.autoPlay(s, 'good');
    E.nextMonth(s);
  }
  var drawn = (s.core2.supplyLog || [])
    .filter(function (r) { return r.supplyClass === 'scene-lib'; })
    .map(function (r) { return r.seedId; });
  /* supplyLog 有归档窗口，只断言生涯账：60 件全抽过且次数差 ≤1 */
  var used = s.core2.careerUsed.seed;
  var counts = lib.prototypes[5].scenes.map(function (_, i) {
    var e = used['scene-mca-county-mca-chief-' + (i + 1)];
    return e ? e.count : 0;
  });
  var drawnKinds = counts.filter(function (c) { return c > 0; }).length;
  console.log('县民政局长 24 月抽件记录', drawn.length,
    '生涯账覆盖', drawnKinds + '/60',
    '次数 min/max', Math.min.apply(null, counts),
    Math.max.apply(null, counts));
  ok(drawnKinds >= 55, '24 个月内基本抽遍 60 件（覆盖 ' + drawnKinds + '）');
  ok(Math.max.apply(null, counts) - Math.min.apply(null, counts) <= 1,
    '抽完循环按次数均衡复用，不反复抽同一批');
})();

/* ---- 5. 填充量级 ---- */
(function () {
  var s = land(31337, SEATS[22][1]);
  var profile = MC.profileForState(s);
  var proto = MC.scenePrototypeFor(profile);
  var filled = MC.fillScene(s.core2, profile, proto,
    ['{地名}省{数字:18-36}张床位', '{人名}报来{数字:18-36}张清单，涉及{数字}个省份、{数字}万元、{数字}%',
     [['把{数字:18-36}张逐项核对', '核完了'], ['报副司长', '报了'],
      ['协调', '协调了'], ['暂缓', '缓了']]],
    'scene-test-fill');
  var nums = (filled.title + filled.body + filled.options[0].label)
    .match(/\d+/g).map(Number);
  ok(nums[0] >= 18 && nums[0] <= 36, '区间数字落在 [18,36]：' + nums[0]);
  eq(nums[0], nums[1], '同区间同值（标题=正文）');
  eq(nums[0], nums[nums.length - 1], '同区间同值（正文=选项）');
  ok(nums[2] >= 3 && nums[2] <= 12, '个省份量级 3-12：' + nums[2]);
  ok(nums[3] >= 300 && nums[3] <= 3000, '部委万元量级：' + nums[3]);
  ok(nums[4] >= 15 && nums[4] <= 45, '百分比量级：' + nums[4]);
  ok(!/\{(?:人名|地名|部门|数字(?::\d+-\d+)?|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}/.test(JSON.stringify(filled)),
    '填充后无占位符');
  /* 称呼只填姓：老{人名}/小{人名} 不得上屏成老+全名，且老小不同人 */
  var named = MC.fillScene(s.core2, profile, proto,
    ['称呼核对', '科长老{人名}说材料齐了，运营公司小{人名}在楼下等，{人名}本人也到了。',
     [['请老{人名}复核', '老{人名}复核完了'], ['报副司长', '报了'],
      ['协调', '协调了'], ['暂缓', '缓了']]],
    'scene-test-names');
  var lao = named.body.match(/老(\S{1,2}?)说/)[1];
  var xiao = named.body.match(/小(\S{1,2}?)在/)[1];
  ok(named.body.indexOf('老' + lao + '说') >= 0 &&
     named.body.indexOf(lao) === named.body.indexOf('老') + 1 &&
     !/老\S{3}说/.test(named.body),
    '老称呼只填姓：' + named.body);
  ok(lao !== xiao, '老与小是不同的人：老' + lao + '/小' + xiao);
  ok(named.options[0].label === '请老' + lao + '复核',
    '选项里老称呼与正文同姓');
})();

console.log('scene-lib-test PASS（' + checks + ' 项断言）');
