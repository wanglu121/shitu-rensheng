/* ============================================================================
 * _dev/_probe_m4_fin.js —— M4 B+C 条线族迁移探针（fin-cycle，「财」具体化）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（+ index.html 登记一行），不改内核与校验闸；
 *   B 存量模板 ref 复用；「财」具体化＝所有切面 ref 含 {amount}(kind:'money') 槽，
 *   金额由 I.money 按辖区财力/职级现算进正文；A① 文本记忆零新数值。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
function ymOf(s) { return ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1); }
function stageForRole(def, role) {
  var keys = Object.keys(def.slices).filter(function (k) { return k.split('|')[1] === role; });
  return keys.length ? keys[0].split('|')[0] : null;
}

console.log('[A] 注册期校验');
chk(M.check().length === 0, 'M.check() 0 错误');
chk(M.generation.check().length === 0, 'GEN.check() 0 错误');
var def = M.matters['fin-cycle'];
chk(!!def && def.title === '一笔财政资金的编报、评审、拨付与决算', 'fin-cycle 已注册');
chk(M.order.length >= 13 && M.order.indexOf('fin-cycle') >= 12,
    'fin-cycle 排在既有 12 条之后（当前 ' + M.order.length + ' 条）');
chk(def.source === 'mechanism' && def.initiator === 'upper', '三源与发起方：mechanism / upper');

console.log('[B] 切片与「财」具体化（所有切面 ref 既有含金额模板）');
var tpls = {};
(ST.content.templates || []).forEach(function (t) { tpls[t.id] = t; });
var keys = Object.keys(def.slices), badKeys = 0, badAmt = 0, roles = {};
keys.forEach(function (k) {
  var p = k.split('|'), sl = def.slices[k], t = tpls[sl.ref];
  if (def.stages.indexOf(p[0]) < 0 || def.cast.indexOf(p[1]) < 0) badKeys++;
  var txt = t ? ((t.title || '') + (t.body || '') + (t.opts || []).map(function (o) { return o.text || ''; }).join('')) : '';
  var hasAmt = /\{(amount|money)\}/.test(txt) && t && t.slots &&
    Object.keys(t.slots).some(function (sk) { return /(amount|money)/.test(sk) && t.slots[sk].kind === 'money'; });
  if (!hasAmt) badAmt++;
  roles[p[1]] = 1;
});
chk(badKeys === 0, '所有 slice 键的阶段与 cast 合法（' + keys.length + ' 个切面）');
chk(badAmt === 0, '所有切面 ref 既有模板且含 {amount}(kind:money) 槽（财进文本）');
chk(Object.keys(roles).sort().join(',') === 'C,D,E,M,P', '覆盖 C/D/E/M/P 五角色');
chk(def.stages.join('|') === '编报需求|对账评审|定盘子|拨付执行|追加调度|决算报告|绩效问效',
    '七阶段为编报→评审→定盘→拨付→调度→决算→问效');

console.log('[C] 既有生成规则顺序与自主生命未漂移');
var genIds = M.generation.rules.map(function (r) { return r.id; });
chk(genIds.slice(0, 11).join(',') ===
    'sup-by-project,cms-by-examine,criminal-by-justice,land-by-project,meeting-by-examine,' +
    'jsd-by-risk,pet-by-unrest,pil-by-env,budget-by-debt,inspect-by-examine,complaint-by-examine' &&
    genIds.indexOf('fin-by-examine') === 11,
    '既有 11 条规则顺序不变，fin-by-examine 追加其后');
var s = E.newRun(777, {});
M.begin(s, 'fin-cycle');
chk(s.matterState['fin-cycle'].stage === '编报需求', '起于首阶段');
s.matterState['fin-cycle'].at -= M.STAGE_GAP;
chk(M.tick(s, 'fin-cycle', 1) === '对账评审', '玩家不办也自主推进（STAGE_GAP=' + M.STAGE_GAP + '）');
M.advance(s, 'fin-cycle', 'good');
chk(s.matterState['fin-cycle'].stage === '定盘子', '按转移表推进');
chk(!!M.consequence(s, 'fin-cycle', 'good').rep, '关注方后果按强度算');
s.matterState['fin-cycle'].stage = def.stages[def.stages.length - 1];
M.advance(s, 'fin-cycle', 'pass');
chk(!s.matterState['fin-cycle'] && s.matterLog.length === 1 &&
    s.matterLog[0].title === '一笔财政资金的编报、评审、拨付与决算',
    '收束即删 + 归档旁挂语义未变');

console.log('[D] A① 文本层记忆对新条线生效且零新数值');
var s2 = E.newRun(888, {});
M.begin(s2, 'budget-cycle');
s2.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
M.advance(s2, 'budget-cycle', 'good');
M.begin(s2, 'fin-cycle');
var snap = JSON.stringify({ people: s2.people, attrs: s2.attrs });
var line = M.memoryLine(s2, 'fin-cycle');
chk(!!line && s2.people.some(function (p) { return line.indexOf(p.name) >= 0; }),
    '新条线正文补句含具名 NPC');
chk(line.indexOf('一宗年度预算的编制、审议与决算') >= 0, '引用既往事项');
chk(snap === JSON.stringify({ people: s2.people, attrs: s2.attrs }), '零新数值');

console.log('[E] 真实机制信号生成 + 金额具体化进正文');
var s3 = E.newRun(4242, {});
s3.matterSignals = { examine: 4 };
s3.matterGenerated = {
  'cms-by-examine': ymOf(s3), 'meeting-by-examine': ymOf(s3),
  'inspect-by-examine': ymOf(s3), 'complaint-by-examine': ymOf(s3)
};
chk(M.generation.generate(s3).indexOf('fin-cycle') >= 0,
    '前序 examine 规则冷却时由 fin-by-examine 接力');
var cards = null;
for (var seed = 1; seed <= 40 && !cards; seed++) {
  function setupS() {
    var sx = E.newRun(seed * 137 + 11, {});
    sx.matterSignals = { examine: 4 };
    sx.matterGenerated = {
      'cms-by-examine': ymOf(sx), 'meeting-by-examine': ymOf(sx),
      'inspect-by-examine': ymOf(sx), 'complaint-by-examine': ymOf(sx)
    };
    M.generation.generate(sx);
    var st = stageForRole(def, I.roleOf(sx));
    if (st) sx.matterState['fin-cycle'].stage = st;
    return sx;
  }
  var s4 = setupS();
  G.monthly(s4);
  var cs = G.instances(s4);
  var card = cs.filter(function (c) { return c && c.matter && c.matter.matterId === 'fin-cycle'; })[0];
  if (card) {
    cards = cs;
    var s5 = setupS(), saved = M.memoryLine;
    M.memoryLine = function () { return ''; };
    try { G.monthly(s5); } finally { M.memoryLine = saved; }
    chk(JSON.stringify(s4.people) === JSON.stringify(s5.people) &&
        JSON.stringify(s4.attrs) === JSON.stringify(s5.attrs),
        '正文注入零数值副作用（与关闭记忆对照一致）');
    chk(!!card.body && /[0-9]+(\.[0-9]+)?\s*(万|亿|元)/.test(card.body),
        '切面正文含具体金额（钱是硬约束）：' + ((card.body.match(/[0-9]+(\.[0-9]+)?\s*(万|亿|元)/) || [])[0] || '无'));
    chk(s4.people.some(function (p) { return card.body.indexOf(p.name) >= 0; }),
        '正文含具名 NPC 记忆补句');
    var nonMt = cs.filter(function (c) { return c && !c.matter; });
    chk(nonMt.length > 0 && nonMt.every(function (c) { return (c.body || '').indexOf('这回仍盯着') < 0; }),
        '非 Matter 卡零注入（' + nonMt.length + ' 张）');
    chk(cs.filter(function (c) { return c && !c.incident; }).length === G.SLOTS,
        '卡数仍为 G.SLOTS=' + G.SLOTS + '（不增卡）');
  }
}
chk(!!cards, '多种子真实月度生成命中 fin-cycle 切面');

console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
