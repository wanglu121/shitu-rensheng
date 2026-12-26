/* ============================================================================
 * _dev/_probe_m4_memory.js —— M4 A① 文本层记忆样板探针（land-cycle）
 * ----------------------------------------------------------------------------
 * 口径：零新数值（不新增态度值/好感度/记忆条目，不改 s.people 与 attrs）；
 *   事项切面正文只引用既有具名人物（s.people）与既往事项（s.matterLog）。
 * 覆盖：纯读性 / 具名人物与旧事引用 / 档位措辞如实 / 无历史不虚构 /
 *   老档兼容 / 真实 G.monthly 接入与零副作用。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

function setup(seed) {
  var s = E.newRun(seed || 777, {});
  /* 真实收束一条 budget-cycle，按既有语义产生一条归档 */
  M.begin(s, 'budget-cycle');
  var bs = M.matters['budget-cycle'].stages;
  s.matterState['budget-cycle'].stage = bs[bs.length - 1];
  M.advance(s, 'budget-cycle', 'good');
  /* 起一条 land-cycle，并把阶段设在玩家当前角色有切面的阶段 */
  M.begin(s, 'land-cycle');
  var role = I.roleOf(s);
  var hit = Object.keys(M.matters['land-cycle'].slices).filter(function (k) {
    return k.split('|')[1].indexOf(role) === 0;
  })[0];
  if (hit) s.matterState['land-cycle'].stage = hit.split('|')[0];
  return s;
}

console.log('[A] 纯读性与文本层记忆内容');
var s = setup(777);
chk(s.people && s.people.length > 0, '真实开局有具名关系人 ' + (s.people || []).length + ' 位');
chk(s.matterLog && s.matterLog.length === 1, '真实收束产生 1 条归档');
var snap = JSON.stringify({ people: s.people, attrs: s.attrs, matterState: s.matterState, matterLog: s.matterLog });
var line = M.memoryLine(s, 'land-cycle');
chk(!!line, 'memoryLine 产出补句');
chk(snap === JSON.stringify({ people: s.people, attrs: s.attrs, matterState: s.matterState, matterLog: s.matterLog }),
    '零新数值：people/attrs/matterState/matterLog 完全不变');
chk(line === M.memoryLine(s, 'land-cycle'), '确定性：同局面同句');
var who = s.people.filter(function (p) { return line.indexOf(p.name) >= 0; })[0];
chk(!!who, '引用具名 NPC：' + (who ? who.name : '无'));
chk(line.indexOf('一宗年度预算的编制、审议与决算') >= 0, '引用既往事项标题');
chk(line.indexOf('办得稳妥') >= 0, '如实引用归档档位 good');
chk(!/[{}]/.test(line), '无占位符/内部标记外泄');

console.log('[B] 边界：无历史/无具名人物/无归档字段不虚构、不崩');
var s2 = E.newRun(888, {});
M.begin(s2, 'land-cycle');
delete s2.matterLog;
var l2 = M.memoryLine(s2, 'land-cycle');
chk(!!l2 && l2.indexOf('还记得') < 0, '无既往事项时不虚构旧事');
chk(s2.people.some(function (p) { return l2.indexOf(p.name) >= 0; }), '无既往事项时仍写具名人物在场');
var s3 = E.newRun(999, {});
delete s3.people;
M.begin(s3, 'land-cycle');
chk(M.memoryLine(s3, 'land-cycle') === '', '老档/无具名人物时返回空串');

console.log('[C] 真实月度生成：Matter 卡正文接入且非 Matter 卡零注入');
var cards = null, s4 = null;
for (var seed = 1; seed <= 40 && !cards; seed++) {
  s4 = setup(seed * 137 + 11);
  var pb = JSON.stringify(s4.people), ab = JSON.stringify(s4.attrs);
  G.monthly(s4);
  var cs = G.instances(s4);
  var hitCard = cs.filter(function (c) { return c && c.matter && c.matter.matterId === 'land-cycle'; })[0];
  if (hitCard) {
    cards = cs;
    chk(JSON.stringify(s4.people) === pb && JSON.stringify(s4.attrs) === ab, '真实生成后 people 与 attrs 不变');
    chk(!!hitCard.body && s4.people.some(function (p) { return hitCard.body.indexOf(p.name) >= 0; }),
        '事件正文含具名 NPC');
    chk(hitCard.body.indexOf('一宗年度预算的编制、审议与决算') >= 0, '事件正文引用既往事项（NPC 记忆显形）');
    var nonMt = cs.filter(function (c) { return c && !c.matter; });
    chk(nonMt.length > 0 && nonMt.every(function (c) { return (c.body || '').indexOf('这回仍盯着') < 0; }),
        '非 Matter 卡正文零注入（' + nonMt.length + ' 张）');
  }
}
chk(!!cards, '多种子真实月度生成命中 land-cycle 切面');

console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
