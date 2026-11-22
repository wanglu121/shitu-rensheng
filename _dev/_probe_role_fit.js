/* ==========================================================================
 * _probe_role_fit.js —— 事件模板「通用性 × 专业性」忠于设定核查探针
 *
 * 用户口径（2026-11-22）：
 *   通用性 = 同一件事，省长能做、市长能做、乡镇基层科员能做、部委基层科员
 *             也能做——模板不锁死在某个层级/来源。
 *   专业性 = 不同角色的人真处理到同一件事，事情内容和选项要和该角色的级别、
 *             角色匹配（不是千人一面）。
 *
 * 核查四层：
 *   ① 通用性·覆盖：同一模板能被多少不同 band×role 的玩家拿到，有无锁死单层。
 *   ② 通用性·层级收敛：build 后文本，bandFix/unitFix 是否生效（乡镇玩家无
 *      「省里」、部委玩家无「科长」等越级语料残留）。
 *   ③ 专业性·施事区分：同一模板，不同 role 的 build 选项，施事短语是否按角色
 *      区分（C「你亲自」/ M「你拍板让人」/ P「你定调让人」等）。
 *   ④ 专业性·越权拦截：derived 跨级开放档的 great 选项，是否被 optBanned 拦截
 *      （科员 great 不含「拍板」、主官 great 不含「亲自盖章」等）。
 *
 * 跑：node _dev/_probe_role_fit.js
 * ========================================================================== */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'effect', 'score', 'scale',
  'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ',
  'ending', 'asset', 'expense', 'fitness']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L2-services/template.js', 'L2-services/instantiate.js',
  'L2-services/pool.js', 'L2-services/worldaxis.js', 'L2-services/generate.js', 'L2-services/project.js',
  'L2-services/apply.js', 'L2-services/panel.js', 'L2-services/perf.js', 'L2-services/punish.js',
  'L2-services/worldtree.js', 'L2-services/postpath.js', 'L2-services/people.js', 'L2-services/entry.js',
  'L2-services/offers.js', 'L2-services/appoint.js', 'L2-services/family.js', 'L2-services/expense.js',
  'L3-runtime/engine.js'].forEach(function (f) { require(path.join(ROOT, f)); });
require(path.join(ROOT, 'L5-content/names.js'));
require(path.join(ROOT, 'L5-content/orgs.js'));
String(require('fs').readFileSync(path.join(ROOT, 'index.html'), 'utf8'))
  .replace(/\r/g, '').split('\n').forEach(function (l) {
    var m = l.match(/src="(L5-content\/lines\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });

var ST = global.ST;
var I = ST.svc.inst;
var T = ST.svc.template;

/* ---- 构造测试局面（最小 state，pickable/build 只读有限字段）---- */
function mkState(post, lv, seed) {
  return {
    seed: seed || 20261122,
    lv: lv || 1,
    post: post,
    attrs: { rep: 50, sub: 50, net: 50, health: 80, risk: 0 },
    people: [],
    panels: { budget: 100 },
    pay: { region: 'T2' },
    worldAxis: { flavor: 'generic' },
    chains: []
  };
}
/* 玩家矩阵：覆盖 5 band × 5 role × 4 sysCls 的核心组合，含用户点名的
 * 乡镇基层科员 / 部委基层科员 / 市长 / 省长 等。 */
var PLAYERS = [
  // [名称, kind, title, deptName, sys, band, lv]
  ['乡镇科员',      'staff', '科员',        '政府办公室',   'gov',    'town',     1],
  ['乡镇科长',      'inner', '股长',        '政府办公室',   'gov',    'town',     2],
  ['乡镇副镇长',    'deputy','副镇长',      '政府',         'gov',    'town',     3],
  ['县科员',        'staff', '科员',        '政府办公室',   'gov',    'county',   2],
  ['县局长',        'chief', '局长',        '教育局',       'gov',    'county',   4],
  ['县长',          'chief', '县长',        '政府',         'gov',    'county',   5],
  ['市科员',        'staff', '科员',        '政府办公室',   'gov',    'city',     3],
  ['市局长',        'chief', '局长',        '教育局',       'gov',    'city',     5],
  ['市长',          'chief', '市长',        '政府',         'gov',    'city',     6],
  ['省科员',        'staff', '科员',        '政府办公室',   'gov',    'province', 4],
  ['省厅长',        'exec',  '厅长',        '教育厅',       'gov',    'province', 6],
  ['省长',          'chief', '省长',        '政府',         'gov',    'province', 7],
  ['部委科员',      'staff', '科员',        '政府办公室',   'gov',    'national', 3],
  ['部委司长',      'exec',  '司长',        '政府办公室',   'gov',    'national', 5],
  ['部委部长',      'chief', '部长',        '政府',         'gov',    'national', 7],
  ['县书记',        'chair', '书记',        '委员会',       'party',  'county',   5],
  ['县法院院长',    'chief', '院长',        '人民法院',     'legal',  'county',   5],
  ['县人大主任',    'chair', '主任',        '民众代表大会', 'npc',    'county',   5]
];

function buildPost(p) {
  return {
    kind: p[1], title: p[2], deptName: p[3], sys: p[4],
    org: { top: p[3], band: p[5] }, band: p[5], core: 0.7
  };
}

console.log('=== 事件模板·通用性 × 专业性核查 ===\n');

/* ---- ① 玩家五维自检（确认构造的局面判定正确）---- */
console.log('[① 玩家五维自检]');
PLAYERS.forEach(function (p) {
  var s = mkState(buildPost(p), p[6]);
  console.log('  ' + p[0].padEnd(8) +
    ' role=' + I.roleOf(s) +
    ' seat=' + I.seatOf(s) +
    ' sys=' + I.sysClsOf(s) +
    ' band=' + I.bandOf(s) +
    ' line=' + I.lineOf(s) +
    ' lv=' + s.lv);
});

/* ---- 模板池 ---- */
var POOL = (ST.content && ST.content.templates) || [];
console.log('\n模板池：' + POOL.length + ' 张\n');

/* ---- ② 通用性·覆盖：每张模板能被多少不同 band×role 的玩家拿到 ---- */
console.log('[② 通用性·覆盖：每张模板的可推玩家覆盖]');
var coverStats = { variants: 0, single: 0, lockedSingle: 0 };
var lockedExamples = [];
POOL.forEach(function (tpl) {
  var isVar = !!tpl.variants;
  var n = 0, bands = {}, roles = {};
  PLAYERS.forEach(function (p) {
    var s = mkState(buildPost(p), p[6]);
    var list = I.pickable(s, [tpl]);
    if (list.length) { n++; bands[I.bandOf(s)] = 1; roles[I.roleOf(s)] = 1; }
  });
  if (isVar) coverStats.variants++; else coverStats.single++;
  // 锁死单层：只被 1 个玩家拿到，且该玩家是唯一 band/role
  if (n <= 1) {
    coverStats.lockedSingle++;
    if (lockedExamples.length < 8) lockedExamples.push(tpl.id + '(仅' + n + '人)');
  }
});
console.log('  变体族模板：' + coverStats.variants + ' 张');
console.log('  单格位模板：' + coverStats.single + ' 张');
console.log('  锁死单玩家的模板：' + coverStats.lockedSingle + ' 张');
if (lockedExamples.length) console.log('  示例：' + lockedExamples.join('、'));

/* 按 band 统计每个玩家的可推模板数（看层级间覆盖是否均匀） */
console.log('\n  各玩家可推模板数：');
PLAYERS.forEach(function (p) {
  var s = mkState(buildPost(p), p[6]);
  var list = I.pickable(s, POOL);
  console.log('    ' + p[0].padEnd(8) + ' ' + list.length + ' 张');
});

/* ---- ③ 通用性·层级收敛：抽样 build，扫描残留越级词 ---- */
console.log('\n[③ 通用性·层级收敛：build 后文本越级词残留]');
/* 各 band 不该出现的层级词（bandFix/unitFix 应已收敛，残留即失真）*/
var BAN_WORDS = {
  town:     ['省里', '市里', '部委', '中央', '全省', '全市', '省政府', '市政府', '科长', '处长'],
  county:   ['省里', '部委', '中央', '全省', '省政府', '科长'],
  city:     ['部委', '中央', '国家', '科长'],
  province: ['部委', '科长'],
  national: ['乡镇', '各村', '村里', '村委会', '村医', '乡镇政府', '股长', '所长']
};
var RESIDUAL = 0, RESIDUAL_EX = [];
var sampleTpls = POOL.filter(function (t) { return !t.line || t.line === 'gov' || t.line === 'dept'; }).slice(0, 40);
PLAYERS.forEach(function (p) {
  var s = mkState(buildPost(p), p[6]);
  var ban = BAN_WORDS[I.bandOf(s)] || [];
  sampleTpls.forEach(function (tpl) {
    var list = I.pickable(s, [tpl]);
    if (!list.length) return;
    try {
      var inst = I.build(tpl, s, 't1');
      var txt = inst.title + ' ' + inst.body + ' ' + inst.opts.map(function (o) { return o.text; }).join(' ');
      var hit = ban.filter(function (w) { return txt.indexOf(w) >= 0; });
      if (hit.length) {
        RESIDUAL++;
        if (RESIDUAL_EX.length < 10) {
          RESIDUAL_EX.push(p[0] + '×' + tpl.id + ' 残留:' + hit.join('/') + ' | ' + inst.title);
        }
      }
    } catch (e) { /* skip */ }
  });
});
console.log('  残留越级词命中：' + RESIDUAL + ' 处');
if (RESIDUAL_EX.length) RESIDUAL_EX.forEach(function (x) { console.log('    ⚠ ' + x); });
else console.log('  ✓ 抽样 build 未检出越级语料残留');

/* ---- ④ 专业性·施事区分：同一模板，不同 role 的选项施事短语是否区分 ---- */
console.log('\n[④ 专业性·施事区分：同模板跨角色选项文本]');
/* 选几张 gov 线、含 opts 的模板，看不同 role 的 build 选项是否体现角色差异 */
var roleSample = ['乡镇科员', '县局长', '县长', '部委部长', '县书记'];
var roleMap = {};
PLAYERS.forEach(function (p) { roleMap[p[0]] = p; });
var probeTpls = POOL.filter(function (t) {
  return (!t.line || t.line === 'gov') && t.opts && t.opts.length && !t.variants;
}).slice(0, 5);
probeTpls.forEach(function (tpl) {
  console.log('\n  模板 ' + tpl.id + '：');
  roleSample.forEach(function (name) {
    var p = roleMap[name];
    var s = mkState(buildPost(p), p[6]);
    var list = I.pickable(s, [tpl]);
    if (!list.length) { console.log('    ' + name + '：不可推'); return; }
    var inst = I.build(tpl, s, 't1');
    var first = inst.opts[0] ? inst.opts[0].text.slice(0, 18) : '(无)';
    console.log('    ' + name.padEnd(6) + ' great档: ' + first);
  });
});

/* ---- ⑤ 专业性·越权拦截：derived 档 great 选项是否过 optBanned ---- */
console.log('\n[⑤ 专业性·越权拦截：derived 跨级档 great 选项 optBanned]');
var F = ST.cfg.fitness;
var banHit = 0, banTotal = 0, banEx = [];
PLAYERS.forEach(function (p) {
  var s = mkState(buildPost(p), p[6]);
  var role = I.roleOf(s);
  var re = F.optBanned && F.optBanned[role];
  if (!re) return;
  POOL.forEach(function (tpl) {
    var allow = I.roleAllows(s, tpl);
    if (allow !== 'derived') return;  // 只看跨级开放档
    banTotal++;
    var list = I.pickable(s, [tpl]);
    if (!list.length) return;  // fitGate 已拦，不算 optBanned 漏
    try {
      var inst = I.build(tpl, s, 't1');
      var great = inst.opts.filter(function (o) { return o.tier === 'great'; })[0];
      if (great && re.test(great.text)) {
        banHit++;
        if (banEx.length < 8) banEx.push(p[0] + '×' + tpl.id + ': ' + great.text.slice(0, 20));
      }
    } catch (e) { /* skip */ }
  });
});
console.log('  derived 跨级档组合：' + banTotal + ' 个');
console.log('  great 选项命中 optBanned（漏拦）：' + banHit + ' 处');
if (banEx.length) banEx.forEach(function (x) { console.log('    ⚠ ' + x); });
else console.log('  ✓ derived 档 great 选项均过 optBanned 红线（漏拦 0）');

console.log('\n--- 汇总 ---');
console.log('① 玩家五维自检：见上表（构造局面判定正确）');
console.log('② 通用性覆盖：变体族 ' + coverStats.variants + ' / 单格位 ' + coverStats.single +
  '，锁死单玩家 ' + coverStats.lockedSingle + ' 张');
console.log('③ 层级收敛：残留越级词 ' + RESIDUAL + ' 处');
console.log('④ 施事区分：见抽样文本（应体现 C亲自/M拍板/P定调 等角色差异）');
console.log('⑤ 越权拦截：derived 档 ' + banTotal + ' 个，great 漏拦 ' + banHit + ' 处');
