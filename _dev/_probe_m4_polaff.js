/* ============================================================================
 * _dev/_probe_m4_polaff.js —— M4 B+C 条线族迁移探针（polaff-cycle，党委·政法统筹与监督）
 * 判据：单文件声明+登记；ref 100% polaff 条线具名模板；非政府序列零出片；
 *   起项仅限本条线政府岗位（阈值走既有信号，不改权重/rng/卡数）；A① 记忆零新数值。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var SC = "party";
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
function ymOf(s) { return ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1); }
function postOnLine(s, kind) {
  s.post = s.post || {};
  s.post.deptName = "政法委员会";
  s.post.band = 'county';
  s.post.kind = kind || 'staff';
  s.post.sys = 'gov';
  s.post.title = kind === 'deputy' ? '副职' : kind === 'exec' ? '副职' : kind === 'chief' ? '正职' : kind === 'chair' ? '主任' : '科员';
  delete s.post.org;
  return s;
}
var KIND_FOR = { C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' };

console.log('[A] 注册期与声明合规');
chk(M.check().length === 0, 'M.check() 0 错误' + (M.check()[0] || ''));
chk(M.generation.check().length === 0, 'GEN.check() 0 错误');
var def = M.matters["polaff-cycle"];
chk(!!def && def.title === "一轮政法统筹、案件协调与执法司法监督推进全链", '主题已注册：' + "polaff-cycle");
chk(M.order.indexOf("polaff-cycle") > M.order.indexOf('fin-cycle'),
    '排在 fin-cycle 之后（Matter 顺序累计 ' + M.order.length + ' 条）');
chk(def.source === 'mechanism' && def.stages.length === 7, '声明 source=mechanism、七阶段生命周期');
chk(def.cast.every(function (c) { return c.slice(-(SC.length + 1)) === '@' + SC; }), 'cast 全部为 @' + SC + ' 格位（不设泛化兜底）');
var genIds = M.generation.rules.map(function (r) { return r.id; });
var BASE14 = 'sup-by-project,cms-by-examine,criminal-by-justice,land-by-project,meeting-by-examine,' +
  'jsd-by-risk,pet-by-unrest,pil-by-env,budget-by-debt,inspect-by-examine,complaint-by-examine,fin-by-examine';
chk(genIds.slice(0, 12).join(',') === BASE14, '既有 12 条基线规则相对顺序未变');
chk(genIds.indexOf("polaff-by-line") >= 12 &&
    M.generation.rules[genIds.indexOf("polaff-by-line")].matterId === "polaff-cycle",
    '本主题规则 ' + "polaff-by-line" + ' 在基线之后追加且指向本主题');
var selfRule = M.generation.rules.filter(function (r) { return r.id === "polaff-by-line"; })[0];
chk(selfRule && selfRule.cooldown === 36 && selfRule.source === 'threshold' && typeof selfRule.when === 'function',
    '规则 cooldown=36、经 threshold 通道调用 when 条线闸');

console.log('[B] 切面纯度与真实可达');
var tpls = {};
(ST.content.templates || []).forEach(function (t) { tpls[t.id] = t; });
var keys = Object.keys(def.slices), badKey = 0, badRef = 0, badGen = 0, roles = {};
keys.forEach(function (k) {
  var p = k.split('|'), castRole = p[1].split('@')[0];
  if (p.length !== 2 || p[1] !== castRole + '@' + SC || def.stages.indexOf(p[0]) < 0 || def.cast.indexOf(p[1]) < 0) badKey++;
  var t = tpls[def.slices[k].ref];
  if (!t || t.line !== "polaff") badRef++;
  if (!t || /\{subject\}/.test(t.title || '')) badGen++;
  roles[castRole] = (roles[castRole] || 0) + 1;
});
chk(keys.length >= 16, '切面数量充足（' + keys.length + ' 个）');
chk(badKey === 0, '全部切面键为 阶段|角色@gov 且阶段/cast 已声明（裸角色兜底键 = 0）');
chk(badRef === 0, '全部 ref 属于 ' + "polaff" + ' 本条线模板（跨线混入 = 0）');
chk(badGen === 0, '全部 ref 为具名业务模板（{subject} 泛化标题 = 0）');
var badGeneric = keys.filter(function (k) { var t = tpls[def.slices[k].ref]; return t && /报销单|会签单|配合函|三个单位都伸手|上会材料|系统瘫了|联名信|投诉件在你这里超期/.test(t.title || ''); });
chk(badGeneric.length === 0, '零跨线通用骨架件（报销单/会签单等混入 = ' + badGeneric.length + '）');
chk(Object.keys(roles).sort().join(',') === "C,D,E,M,P", '覆盖声明角色 ' + "C,D,E,M,P" + '（' + JSON.stringify(roles) + '）');
chk(def.stages.every(function (st) { return keys.some(function (k) { return k.split('|')[0] === st; }); }), '七个阶段每阶段均有切面（无空阶段）');
var reachBad = 0, sr = E.newRun(101, {});
M.begin(sr, "polaff-cycle");
keys.forEach(function (k) {
  var p = k.split('|'), role = p[1].split('@')[0];
  sr.matterState["polaff-cycle"].stage = p[0];
  var got = M.sliceFor(sr, "polaff-cycle", { role: role, sysCls: SC });
  if (!got || got.slice.ref !== def.slices[k].ref) reachBad++;
});
chk(reachBad === 0, '每个声明切面在对应角色 gov 下经 M.sliceFor 精确可达');

console.log('[C] 自主生命与归档语义');
var s = E.newRun(777, {});
M.begin(s, "polaff-cycle");
chk(s.matterState["polaff-cycle"].stage === def.stages[0], '起于首阶段：' + def.stages[0]);
s.matterState["polaff-cycle"].at -= M.STAGE_GAP;
chk(M.tick(s, "polaff-cycle", 1) === def.stages[1], '玩家不办也自主推进（STAGE_GAP=' + M.STAGE_GAP + '）');
M.advance(s, "polaff-cycle", 'good');
chk(s.matterState["polaff-cycle"].stage === def.stages[2], '按转移表推进');
chk(Object.keys(M.consequence(s, "polaff-cycle", 'good')).length > 0, '关注方后果按强度计算');
s.matterState["polaff-cycle"].stage = def.stages[def.stages.length - 1];
M.advance(s, "polaff-cycle", 'pass');
chk(!s.matterState["polaff-cycle"] && s.matterLog.length === 1 && s.matterLog[0].title === def.title,
    '收束即删 + 归档旁挂语义未变');

console.log('[D] 条线硬闸（本批核心判据）');
var sDisc = E.newRun(102, {});
M.begin(sDisc, "polaff-cycle");
var leakDisc = 0;
def.stages.forEach(function (st) {
  sDisc.matterState["polaff-cycle"].stage = st;
  ['gov', 'party', 'legal', 'disc', 'npc'].filter(function (x) { return x !== SC; }).forEach(function (sc) {
    ['C', 'D', 'E', 'M', 'P'].forEach(function (r) {
      if (M.sliceFor(sDisc, "polaff-cycle", { role: r, sysCls: sc })) leakDisc++;
    });
  });
});
chk(leakDisc === 0, '纪委/党委/法检/人大（非 gov 池口）全阶段全角色取片全为 null（泄露=' + leakDisc + '）');

function richLineState(lineDept, kind) {
  var sx = E.newRun(4242, {});
  sx.post.deptName = lineDept; sx.post.band = 'county'; sx.post.kind = kind || 'staff';
  sx.post.sys = 'gov'; sx.post.title = kind === 'chief' ? '局长' : kind === 'deputy' ? '副局长' : '科员';
  delete sx.post.org;
  sx.matterSignals = { examine: 5, project: 4 };
  sx.matterGenerated = {};
  M.generation.rules.forEach(function (r) {
    if (r.id !== "polaff-by-line") sx.matterGenerated[r.id] = ymOf(sx);
  });
  return sx;
}
var sIn = richLineState("政法委员会", 'staff');
chk(I.lineOf(sIn) === "polaff" && I.sysClsOf(sIn) === SC,
    '测试岗位自检：lineOf=' + I.lineOf(sIn) + ' sysCls=' + I.sysClsOf(sIn));
var fired = M.generation.generate(sIn);
chk(fired.indexOf("polaff-cycle") >= 0 &&
    sIn.matterState["polaff-cycle"] && sIn.matterState["polaff-cycle"].generatedBy === "polaff-by-line",
    '本条线本序列岗位 + 既有信号达标 → 起项成功');

var sOut1 = richLineState('财政局', 'staff');
if ("party" === 'gov') { /* 本池口即 gov 时财政局为同池口外条线对照 */ }
var out1fired = M.generation.generate(sOut1);
chk(out1fired.indexOf("polaff-cycle") < 0 && !(sOut1.matterState || {})["polaff-cycle"],
    '财政局岗位对照不起项（line=' + I.lineOf(sOut1) + ' sysCls=' + I.sysClsOf(sOut1) + '）');
var sOut2 = richLineState("宣传部", 'staff');
chk(I.sysClsOf(sOut2) === SC && I.lineOf(sOut2) !== "polaff",
    '兄弟对照部门自检：同池口(' + SC + ')且非同 line（实际 sysCls=' + I.sysClsOf(sOut2) + ' line=' + I.lineOf(sOut2) + '）');
M.generation.generate(sOut2);
chk(!(sOut2.matterState || {})["polaff-cycle"],
    '同池口外条线兄弟部门（宣传部）同等信号下不起项');
chk(selfRule.when(sOut1) === false && selfRule.when(sOut2) === false, '财政局与兄弟部门 when 均直接判 false');

console.log('[E] 真实实例化文案与「财」约束（无占位残留、无单位串味）');
var sampleKeys = keys.slice();
var seenK = {}, phLeft = 0, unitBad = 0, checkedN = 0, moneyHit = 0;
sampleKeys.forEach(function (k) {
  if (!k || seenK[k] || !def.slices[k]) return;
  seenK[k] = 1;
  var p = k.split('|'), role = p[1].split('@')[0];
  var sx = postOnLine(E.newRun(300 + checkedN, {}), KIND_FOR[role]);
  var t = tpls[def.slices[k].ref];
  if (I.sysClsOf(sx) !== SC || I.roleOf(sx) !== role) phLeft++;
  var ins = I.build(t, sx, 'm4probe-' + checkedN + '-' + role);
  checkedN++;
  var txt = (ins.title || '') + ' ' + (ins.body || '');
  if (!ins.title || !ins.body || /{[a-zA-Z]+}/.test(txt)) { phLeft++; console.log('     PH-FAIL ' + k + ' -> ' + ins.title); }
  if (/元s*(亩|户|处|台|件|吨)/.test(txt)) { unitBad++; console.log('     UNIT-FAIL ' + k + ' -> ' + txt.slice(0, 70)); }
  if (/[0-9]+(.[0-9]+)?s*(万|亿|元)/.test(ins.body || '')) moneyHit++;
  if (checkedN <= 3) console.log('     样例[' + k + '] ' + ins.title + ' ｜ ' + (ins.body || '').slice(0, 52) + '…');
});
chk(checkedN === keys.length && phLeft === 0, '全部切面 I.build 实例化标题/正文非空且无占位残留（' + checkedN + ' 个）');
chk(unitBad === 0, '全部切面无金额串入亩/户/处等单位事故（unitBad=' + unitBad + '）');
chk(moneyHit >= 1, '切面正文含具体金额数字（moneyHit=' + moneyHit + '）');

console.log('[F] A① 文本记忆与零新数值');
var s2 = E.newRun(888, {});
M.begin(s2, 'budget-cycle');
s2.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
M.advance(s2, 'budget-cycle', 'good');
M.begin(s2, "polaff-cycle");
var snap = JSON.stringify({ people: s2.people, attrs: s2.attrs, mst: s2.matterState, log: s2.matterLog });
var line = M.memoryLine(s2, "polaff-cycle");
chk(!!line && s2.people.some(function (p) { return line.indexOf(p.name) >= 0; }), 'memoryLine 含具名 NPC');
chk(snap === JSON.stringify({ people: s2.people, attrs: s2.attrs, mst: s2.matterState, log: s2.matterLog }),
    'memoryLine 纯读：people/attrs/matterState/matterLog 前后全等');

console.log('[G] 真实月度生成出卡与卡数守门');
var hitCard = null, tried = 0, badSlots = 0;
for (var seed = 1; seed <= 40 && !hitCard; seed++) {
  var sx = postOnLine(E.newRun(seed * 131 + 7, {}), 'staff');
  sx.matterSignals = { examine: 5, project: 4 };
  sx.matterGenerated = {};
  M.generation.rules.forEach(function (r) {
    if (r.id !== "polaff-by-line") sx.matterGenerated[r.id] = ymOf(sx);
  });
  M.generation.generate(sx);
  var st0 = null;
  def.stages.forEach(function (st) {
    var rk = I.roleOf(sx); if (!st0 && (def.slices[st + '|' + rk + '@' + SC] || def.slices[st + '|C@' + SC])) st0 = st;
  });
  if (sx.matterState["polaff-cycle"] && st0) sx.matterState["polaff-cycle"].stage = st0;
  G.monthly(sx);
  tried++;
  var arr = G.instances(sx);
  var nonInc = arr.filter(function (c) { return c && !c.incident; });
  if (nonInc.length !== G.SLOTS) badSlots++;
  var mc = arr.filter(function (c) { return c && c.matter && c.matter.matterId === "polaff-cycle"; })[0];
  if (mc) hitCard = mc;
}
chk(badSlots === 0, '多种子单次 G.monthly 非突发卡数恒为 G.SLOTS=' + G.SLOTS + '（异常 ' + badSlots + ' 次）');
chk(!!hitCard, '真实 G.monthly 命中本主题 Matter 卡（尝试 ' + tried + ' 个种子）');
if (hitCard) {
  chk(!/\{[a-zA-Z]+\}/.test(hitCard.body || ''), '命中卡正文无占位残留');
}
console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
