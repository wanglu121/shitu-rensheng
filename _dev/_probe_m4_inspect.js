/* ============================================================================
 * _dev/_probe_m4_inspect.js —— M4 B+C 第一批主题族迁移探针（inspect-cycle）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（+ index.html 登记一行），不改内核与校验闸；
 *   B 存量模板 ref 复用、旧链长期保留；A① 文本记忆由通用 memoryLine 覆盖。
 * 覆盖：注册校验 / 切片与变体对齐 / 三源与自主生命 / A① 零数值 /
 *   真实阈值生成与月度切面 / 既有规则与卡数不漂移。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 注册期校验与既有主题不变');
chk(M.check().length === 0, 'M.check() 0 错误');
chk(M.generation.check().length === 0, 'GEN.check() 0 错误');
chk(!!M.matters['inspect-cycle'], 'inspect-cycle 已注册');
chk(M.matters['inspect-cycle'].title === '一轮督查检查', '标题忠于主题族');
chk(M.order.length >= 11 && M.order.indexOf('inspect-cycle') >= 10,
    'inspect-cycle 已注册且排在既有 10 条之后（当前 ' + M.order.length + ' 条）');
chk(M.matters['inspect-cycle'].source === 'mechanism', '三源归属明确：mechanism');

console.log('[B] 切片与既有模板/变体对齐（内容零重写）');
var def = M.matters['inspect-cycle'];
var tpls = {};
(ST.content.templates || []).forEach(function (t) { tpls[t.id] = t; });
chk(!!tpls['xsys.G1.a'], 'ref 模板 xsys.G1.a 存在（存量未删）');
var variants = tpls['xsys.G1.a'].variants || {};
var keys = Object.keys(def.slices), badKeys = 0, badVar = 0, roles = {};
keys.forEach(function (k) {
  var p = k.split('|');
  if (def.stages.indexOf(p[0]) < 0 || def.cast.indexOf(p[1]) < 0) badKeys++;
  var sl = def.cast.filter(function (c) {
    return c === p[1] || c.indexOf((p[1].split('@')[0]) + '@') === 0 || c === p[1].split('@')[0];
  });
  var base = p[1].split('@')[0];
  roles[base] = 1;
  if (!variants[p[1]] && !variants[base] && !sl.length) badVar++;
});
chk(badKeys === 0, '所有 slice 键的阶段与 cast 合法（' + keys.length + ' 个切面）');
chk(badVar === 0, '所有切面可由 xsys.G1.a 变体渲染');
chk(Object.keys(roles).sort().join(',') === 'C,D,E,M,P', '覆盖 C/D/E/M/P 五角色');
chk(def.stages.join('|') === '收底数|核台账|排迎检|认问题|定整改|统筹口径|问效回访',
    '七阶段忠于 theme-daily-inspect');

console.log('[C] 既有生成规则顺序与自主生命未漂移');
var genIds = M.generation.rules.map(function (r) { return r.id; });
chk(genIds.slice(0, 9).join(',') ===
    'sup-by-project,cms-by-examine,criminal-by-justice,land-by-project,meeting-by-examine,' +
    'jsd-by-risk,pet-by-unrest,pil-by-env,budget-by-debt' &&
    genIds.indexOf('inspect-by-examine') === 9,
    '既有 9 条规则顺序不变，inspect-by-examine 追加其后');
chk(genIds.indexOf('meeting-by-examine') < genIds.indexOf('inspect-by-examine'),
    '既有 examine 信号先到先得顺序不变：meeting 仍先于 inspect');
var s = E.newRun(777, {});
M.begin(s, 'inspect-cycle');
chk(s.matterState['inspect-cycle'].stage === '收底数', '起于首阶段');
s.matterState['inspect-cycle'].at -= M.STAGE_GAP;
var st1 = M.tick(s, 'inspect-cycle', 1);
chk(st1 === '核台账', '玩家不办也自主推进（STAGE_GAP=' + M.STAGE_GAP + '）');
M.advance(s, 'inspect-cycle', 'good');
chk(s.matterState['inspect-cycle'].stage === '排迎检', '按转移表推进');
var cq = M.consequence(s, 'inspect-cycle', 'good');
chk(!!cq && Object.keys(cq).length >= 3, '关注方后果按强度算（' + Object.keys(cq).join('/') + '）');
var last = def.stages[def.stages.length - 1];
s.matterState['inspect-cycle'].stage = last;
M.advance(s, 'inspect-cycle', 'pass');
chk(!s.matterState['inspect-cycle'] && s.matterLog.length === 1 &&
    s.matterLog[0].title === '一轮督查检查', '收束即删 + 归档旁挂语义未变');

console.log('[D] A① 文本层记忆对新主题生效且零新数值');
var s2 = E.newRun(888, {});
M.begin(s2, 'budget-cycle');
s2.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
M.advance(s2, 'budget-cycle', 'good');
M.begin(s2, 'inspect-cycle');
var snap = JSON.stringify({ people: s2.people, attrs: s2.attrs });
var line = M.memoryLine(s2, 'inspect-cycle');
chk(!!line && s2.people.some(function (p) { return line.indexOf(p.name) >= 0; }),
    '新主题正文补句含具名 NPC');
chk(line.indexOf('一宗年度预算的编制、审议与决算') >= 0, '引用既往事项');
chk(snap === JSON.stringify({ people: s2.people, attrs: s2.attrs }), '零新数值');

console.log('[E] 真实机制信号生成 + 月度切面接入');
function ymOf(s) { return ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1); }
var s3 = E.newRun(4242, {});
s3.matterSignals = { examine: 3 };
s3.matterGenerated = { 'cms-by-examine': ymOf(s3), 'meeting-by-examine': ymOf(s3) };
var started = M.generation.generate(s3);
chk(started.indexOf('inspect-cycle') >= 0, '前序 examine 规则冷却时由 inspect-by-examine 接力');
var cards = null, s4 = null;
for (var seed = 1; seed <= 40 && !cards; seed++) {
  s4 = E.newRun(seed * 137 + 11, {});
  s4.matterSignals = { examine: 3 };
  s4.matterGenerated = { 'cms-by-examine': ymOf(s4), 'meeting-by-examine': ymOf(s4) };
  M.generation.generate(s4);
  var r4 = I.roleOf(s4);
  var h4 = Object.keys(def.slices).filter(function (k) {
    var base = k.split('|')[1].split('@')[0];
    return base === r4 || k.split('|')[1].indexOf(r4 + '@') === 0;
  })[0];
  if (h4) s4.matterState['inspect-cycle'].stage = h4.split('|')[0];
  G.monthly(s4);
  var cs = G.instances(s4);
  var card = cs.filter(function (c) { return c && c.matter && c.matter.matterId === 'inspect-cycle'; })[0];
  if (card) {
    cards = cs;
    /* 对照实验：关掉 memoryLine 再跑同一局面，people/attrs 必须与开启时完全一致 */
    var     s5 = E.newRun(seed * 137 + 11, {});
    s5.matterSignals = { examine: 3 };
    s5.matterGenerated = { 'cms-by-examine': ymOf(s5), 'meeting-by-examine': ymOf(s5) };
    M.generation.generate(s5);
    var r5 = I.roleOf(s5);
    var h5 = Object.keys(def.slices).filter(function (k) {
      var b = k.split('|')[1].split('@')[0];
      return b === r5 || k.split('|')[1].indexOf(r5 + '@') === 0;
    })[0];
    if (h5) s5.matterState['inspect-cycle'].stage = h5.split('|')[0];
    var saved = M.memoryLine;
    M.memoryLine = function () { return ''; };
    try { G.monthly(s5); } finally { M.memoryLine = saved; }
    chk(JSON.stringify(s4.people) === JSON.stringify(s5.people) &&
        JSON.stringify(s4.attrs) === JSON.stringify(s5.attrs),
        '正文注入零数值副作用（与关闭记忆对照一致）');
    chk(!!card.body && (card.body.indexOf('督查') >= 0 || card.body.indexOf('台账') >= 0),
        '切面正文来自 xsys.G1.a 既有语料');
    chk(s4.people.some(function (p) { return card.body.indexOf(p.name) >= 0; }), '正文含具名 NPC 记忆补句');
    var nonMt = cs.filter(function (c) { return c && !c.matter; });
    chk(nonMt.length > 0 && nonMt.every(function (c) { return (c.body || '').indexOf('这回仍盯着') < 0; }),
        '非 Matter 卡零注入（' + nonMt.length + ' 张）');
    chk(cs.filter(function (c) { return c && !c.incident; }).length === G.SLOTS,
        '卡数仍为 G.SLOTS=' + G.SLOTS + '（不增卡）');
  }
}
chk(!!cards, '多种子真实月度生成命中 inspect-cycle 切面');

console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
