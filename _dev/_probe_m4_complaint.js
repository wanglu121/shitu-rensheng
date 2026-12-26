/* ============================================================================
 * _dev/_probe_m4_complaint.js —— M4 B+C 第二批主题族迁移探针（complaint-cycle）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（+ index.html 登记一行），不改内核与校验闸；
 *   B 存量模板 ref 复用、旧链长期保留；A① 文本记忆由通用 memoryLine 覆盖。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
function ymOf(s) { return ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1); }
function stageForRole(def, role) {
  var keys = Object.keys(def.slices).filter(function (k) {
    var b = k.split('|')[1].split('@')[0];
    return b === role || k.split('|')[1].indexOf(role + '@') === 0;
  });
  return keys.length ? keys[0].split('|')[0] : null;
}

console.log('[A] 注册期校验与既有主题不变');
chk(M.check().length === 0, 'M.check() 0 错误');
chk(M.generation.check().length === 0, 'GEN.check() 0 错误');
var def = M.matters['complaint-cycle'];
chk(!!def && def.title === '一件群众投诉', 'complaint-cycle 已注册');
chk(M.order.length >= 12 && M.order.indexOf('complaint-cycle') >= 11,
    'complaint-cycle 已注册且排在既有 11 条之后（当前 ' + M.order.length + ' 条）');
chk(def.source === 'mechanism' && def.initiator === 'mass', '三源与发起方：mechanism / mass');
chk(def.domain.indexOf('livelihood') >= 0 && M.matters['pet-cycle'].title !== def.title,
    '与 pet-cycle「重复访」分界清晰');

console.log('[B] 切片与既有模板/变体对齐（内容零重写）');
var tpls = {};
(ST.content.templates || []).forEach(function (t) { tpls[t.id] = t; });
chk(!!tpls['xsys.R1.a'], 'ref 模板 xsys.R1.a 存在（存量未删）');
var variants = tpls['xsys.R1.a'].variants || {};
var keys = Object.keys(def.slices), badKeys = 0, badVar = 0, roles = {};
keys.forEach(function (k) {
  var p = k.split('|'), base = p[1].split('@')[0];
  if (def.stages.indexOf(p[0]) < 0 || def.cast.indexOf(p[1]) < 0) badKeys++;
  var inCast = def.cast.some(function (c) { return c === p[1] || c === base || c.indexOf(base + '@') === 0; });
  if (!variants[p[1]] && !variants[base] && !inCast) badVar++;
  roles[base] = 1;
});
chk(badKeys === 0, '所有 slice 键的阶段与 cast 合法（' + keys.length + ' 个切面）');
chk(badVar === 0, '所有切面可由 xsys.R1.a 变体渲染');
chk(Object.keys(roles).sort().join(',') === 'C,D,E,M,P', '覆盖 C/D/E/M/P 五角色');
chk(def.stages.join('|') === '接件核实|核答复稿|排办理|断推诿|定答复|签重点件|回访问效',
    '七阶段忠于 theme-daily-complaint');

console.log('[C] 既有生成规则顺序与自主生命未漂移');
var genIds = M.generation.rules.map(function (r) { return r.id; });
chk(genIds.slice(0, 10).join(',') ===
    'sup-by-project,cms-by-examine,criminal-by-justice,land-by-project,meeting-by-examine,' +
    'jsd-by-risk,pet-by-unrest,pil-by-env,budget-by-debt,inspect-by-examine' &&
    genIds.indexOf('complaint-by-examine') === 10,
    '既有 10 条规则顺序不变，complaint-by-examine 追加其后');
chk(genIds.indexOf('inspect-by-examine') < genIds.indexOf('complaint-by-examine'),
    '既有 examine 接力顺序不变：inspect 仍先于 complaint');
var s = E.newRun(777, {});
M.begin(s, 'complaint-cycle');
chk(s.matterState['complaint-cycle'].stage === '接件核实', '起于首阶段');
s.matterState['complaint-cycle'].at -= M.STAGE_GAP;
chk(M.tick(s, 'complaint-cycle', 1) === '核答复稿', '玩家不办也自主推进（STAGE_GAP=' + M.STAGE_GAP + '）');
M.advance(s, 'complaint-cycle', 'good');
chk(s.matterState['complaint-cycle'].stage === '排办理', '按转移表推进');
var cq = M.consequence(s, 'complaint-cycle', 'good');
chk(!!cq && cq.rep > 0, '关注方后果含群众口碑（rep=' + cq.rep + '）');
s.matterState['complaint-cycle'].stage = def.stages[def.stages.length - 1];
M.advance(s, 'complaint-cycle', 'pass');
chk(!s.matterState['complaint-cycle'] && s.matterLog.length === 1 &&
    s.matterLog[0].title === '一件群众投诉', '收束即删 + 归档旁挂语义未变');

console.log('[D] A① 文本层记忆对新主题生效且零新数值');
var s2 = E.newRun(888, {});
M.begin(s2, 'budget-cycle');
s2.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
M.advance(s2, 'budget-cycle', 'good');
M.begin(s2, 'complaint-cycle');
var snap = JSON.stringify({ people: s2.people, attrs: s2.attrs });
var line = M.memoryLine(s2, 'complaint-cycle');
chk(!!line && s2.people.some(function (p) { return line.indexOf(p.name) >= 0; }),
    '新主题正文补句含具名 NPC');
chk(line.indexOf('一宗年度预算的编制、审议与决算') >= 0, '引用既往事项');
chk(snap === JSON.stringify({ people: s2.people, attrs: s2.attrs }), '零新数值');

console.log('[E] 真实机制信号生成 + 月度切面接入');
var s3 = E.newRun(4242, {});
s3.matterSignals = { examine: 3 };
s3.matterGenerated = {
  'cms-by-examine': ymOf(s3), 'meeting-by-examine': ymOf(s3),
  'inspect-by-examine': ymOf(s3)
};
chk(M.generation.generate(s3).indexOf('complaint-cycle') >= 0,
    '前序 examine 规则冷却时由 complaint-by-examine 接力');
var cards = null;
for (var seed = 1; seed <= 40 && !cards; seed++) {
  function setupS() {
    var sx = E.newRun(seed * 137 + 11, {});
    sx.matterSignals = { examine: 3 };
    sx.matterGenerated = {
      'cms-by-examine': ymOf(sx), 'meeting-by-examine': ymOf(sx),
      'inspect-by-examine': ymOf(sx)
    };
    M.generation.generate(sx);
    var st = stageForRole(def, I.roleOf(sx));
    if (st) sx.matterState['complaint-cycle'].stage = st;
    return sx;
  }
  var s4 = setupS();
  G.monthly(s4);
  var cs = G.instances(s4);
  var card = cs.filter(function (c) { return c && c.matter && c.matter.matterId === 'complaint-cycle'; })[0];
  if (card) {
    cards = cs;
    var s5 = setupS(), saved = M.memoryLine;
    M.memoryLine = function () { return ''; };
    try { G.monthly(s5); } finally { M.memoryLine = saved; }
    chk(JSON.stringify(s4.people) === JSON.stringify(s5.people) &&
        JSON.stringify(s4.attrs) === JSON.stringify(s5.attrs),
        '正文注入零数值副作用（与关闭记忆对照一致）');
    chk(!!card.body && (card.body.indexOf('投诉') >= 0 || card.body.indexOf('诉求') >= 0),
        '切面正文来自 xsys.R1.a 既有语料');
    chk(s4.people.some(function (p) { return card.body.indexOf(p.name) >= 0; }),
        '正文含具名 NPC 记忆补句');
    var nonMt = cs.filter(function (c) { return c && !c.matter; });
    chk(nonMt.length > 0 && nonMt.every(function (c) { return (c.body || '').indexOf('这回仍盯着') < 0; }),
        '非 Matter 卡零注入（' + nonMt.length + ' 张）');
    chk(cs.filter(function (c) { return c && !c.incident; }).length === G.SLOTS,
        '卡数仍为 G.SLOTS=' + G.SLOTS + '（不增卡）');
  }
}
chk(!!cards, '多种子真实月度生成命中 complaint-cycle 切面');

console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
