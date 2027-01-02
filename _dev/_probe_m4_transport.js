/* ============================================================================
 * _dev/_probe_m4_transport.js —— M4 B+C 条线族迁移探针（transport-cycle，交通）
 * 判据：单文件声明+登记；ref 100% transport 条线具名模板；非政府序列零出片；
 *   起项仅限本条线政府岗位（阈值走既有信号，不改权重/rng/卡数）；A① 记忆零新数值。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, M = ST.svc.matter, G = ST.svc.gen, I = ST.svc.inst;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
function ymOf(s) { return ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1); }
function postOnLine(s, kind) {
  s.post = s.post || {};
  s.post.deptName = "交通局";
  s.post.band = 'county';
  s.post.kind = kind || 'staff';
  s.post.sys = 'gov';
  s.post.title = kind === 'deputy' ? '副局长' : kind === 'exec' ? '副局长' : kind === 'chief' ? '局长' : kind === 'chair' ? '局长' : '科员';
  delete s.post.org;
  return s;
}
var KIND_FOR = { C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' };

console.log('[A] 注册期与声明合规');
chk(M.check().length === 0, 'M.check() 0 错误' + (M.check()[0] || ''));
chk(M.generation.check().length === 0, 'GEN.check() 0 错误');
var def = M.matters["transport-cycle"];
chk(!!def && def.title === "一段农村公路与沿线运输的建设、资金与监管", '主题已注册：' + "transport-cycle");
chk(M.order.indexOf("transport-cycle") > M.order.indexOf('fin-cycle'),
    '排在 fin-cycle 之后（Matter 顺序累计 ' + M.order.length + ' 条）');
chk(def.source === 'mechanism' && def.stages.length === 7, '声明 source=mechanism、七阶段生命周期');
chk(def.cast.every(function (c) { return /@gov$/.test(c); }), 'cast 全部为 @gov 格位（不设泛化兜底）');
var genIds = M.generation.rules.map(function (r) { return r.id; });
var BASE14 = 'sup-by-project,cms-by-examine,criminal-by-justice,land-by-project,meeting-by-examine,' +
  'jsd-by-risk,pet-by-unrest,pil-by-env,budget-by-debt,inspect-by-examine,complaint-by-examine,fin-by-examine';
chk(genIds.slice(0, 12).join(',') === BASE14, '既有 12 条基线规则相对顺序未变');
chk(genIds.indexOf("transport-by-line") >= 12 &&
    M.generation.rules[genIds.indexOf("transport-by-line")].matterId === "transport-cycle",
    '本主题规则 ' + "transport-by-line" + ' 在基线之后追加且指向本主题');
var selfRule = M.generation.rules.filter(function (r) { return r.id === "transport-by-line"; })[0];
chk(selfRule && selfRule.cooldown === 36 && selfRule.source === 'threshold' && typeof selfRule.when === 'function',
    '规则 cooldown=36、经 threshold 通道调用 when 条线闸');

console.log('[B] 切面纯度与真实可达');
var tpls = {};
(ST.content.templates || []).forEach(function (t) { tpls[t.id] = t; });
var keys = Object.keys(def.slices), badKey = 0, badRef = 0, badGen = 0, roles = {};
keys.forEach(function (k) {
  var p = k.split('|'), castRole = p[1].split('@')[0];
  if (p.length !== 2 || k.slice(-4) !== '@gov' || def.stages.indexOf(p[0]) < 0 || def.cast.indexOf(p[1]) < 0) badKey++;
  var t = tpls[def.slices[k].ref];
  if (!t || t.line !== "transport") badRef++;
  if (!t || /\{subject\}/.test(t.title || '')) badGen++;
  roles[castRole] = (roles[castRole] || 0) + 1;
});
chk(keys.length >= 16, '切面数量充足（' + keys.length + ' 个）');
chk(badKey === 0, '全部切面键为 阶段|角色@gov 且阶段/cast 已声明（裸角色兜底键 = 0）');
chk(badRef === 0, '全部 ref 属于 ' + "transport" + ' 本条线模板（跨线混入 = 0）');
chk(badGen === 0, '全部 ref 为具名业务模板（{subject} 泛化标题 = 0）');
chk(Object.keys(roles).sort().join(',') === 'C,D,E,M,P', '覆盖 C/D/E/M/P 五角色（' + JSON.stringify(roles) + '）');
var reachBad = 0, sr = E.newRun(101, {});
M.begin(sr, "transport-cycle");
keys.forEach(function (k) {
  var p = k.split('|'), role = p[1].split('@')[0];
  sr.matterState["transport-cycle"].stage = p[0];
  var got = M.sliceFor(sr, "transport-cycle", { role: role, sysCls: 'gov' });
  if (!got || got.slice.ref !== def.slices[k].ref) reachBad++;
});
chk(reachBad === 0, '每个声明切面在对应角色 gov 下经 M.sliceFor 精确可达');

console.log('[C] 自主生命与归档语义');
var s = E.newRun(777, {});
M.begin(s, "transport-cycle");
chk(s.matterState["transport-cycle"].stage === def.stages[0], '起于首阶段：' + def.stages[0]);
s.matterState["transport-cycle"].at -= M.STAGE_GAP;
chk(M.tick(s, "transport-cycle", 1) === def.stages[1], '玩家不办也自主推进（STAGE_GAP=' + M.STAGE_GAP + '）');
M.advance(s, "transport-cycle", 'good');
chk(s.matterState["transport-cycle"].stage === def.stages[2], '按转移表推进');
chk(Object.keys(M.consequence(s, "transport-cycle", 'good')).length > 0, '关注方后果按强度计算');
s.matterState["transport-cycle"].stage = def.stages[def.stages.length - 1];
M.advance(s, "transport-cycle", 'pass');
chk(!s.matterState["transport-cycle"] && s.matterLog.length === 1 && s.matterLog[0].title === def.title,
    '收束即删 + 归档旁挂语义未变');

console.log('[D] 条线硬闸（本批核心判据）');
var sDisc = E.newRun(102, {});
M.begin(sDisc, "transport-cycle");
var leakDisc = 0;
def.stages.forEach(function (st) {
  sDisc.matterState["transport-cycle"].stage = st;
  ['party', 'disc', 'legal', 'npc'].forEach(function (sc) {
    ['C', 'D', 'E', 'M', 'P'].forEach(function (r) {
      if (M.sliceFor(sDisc, "transport-cycle", { role: r, sysCls: sc })) leakDisc++;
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
    if (r.id !== "transport-by-line") sx.matterGenerated[r.id] = ymOf(sx);
  });
  return sx;
}
var sIn = richLineState("交通局", 'staff');
chk(I.lineOf(sIn) === "transport" && I.sysClsOf(sIn) === 'gov',
    '测试岗位自检：lineOf=' + I.lineOf(sIn) + ' sysCls=' + I.sysClsOf(sIn));
var fired = M.generation.generate(sIn);
chk(fired.indexOf("transport-cycle") >= 0 &&
    sIn.matterState["transport-cycle"] && sIn.matterState["transport-cycle"].generatedBy === "transport-by-line",
    '本条线 gov 岗位 + 既有信号达标 → 起项成功');

var sOut1 = richLineState('财政局', 'staff');
var out1fired = M.generation.generate(sOut1);
chk(out1fired.indexOf("transport-cycle") < 0 && !(sOut1.matterState || {})["transport-cycle"],
    '外条线 gov 岗位（财政局，line=' + I.lineOf(sOut1) + '）同等信号下不起项');
var sOut2 = richLineState('教育局', 'staff');
M.generation.generate(sOut2);
chk(!(sOut2.matterState || {})["transport-cycle"],
    '外条线 gov 岗位（教育局，line=' + I.lineOf(sOut2) + '）不起项');
var sDisc2 = E.newRun(909, {});
sDisc2.post.deptName = '纪委'; sDisc2.post.band = 'county'; sDisc2.post.kind = 'staff';
sDisc2.post.title = '科员'; sDisc2.post.sys = 'committee'; delete sDisc2.post.org;
sDisc2.matterSignals = { examine: 5, project: 4 };
chk(selfRule.when(sDisc2) === false, '纪委（非 gov 池口）when 直接判 false');

console.log('[E] 真实实例化文案与「财」约束（无占位残留、无单位串味）');
var sampleKeys = keys.slice(0, 8).concat(["方案筹资|D@gov","施工推进|D@gov"]);
var seenK = {}, phLeft = 0, unitBad = 0, checkedN = 0, moneyHit = 0;
sampleKeys.forEach(function (k) {
  if (!k || seenK[k] || !def.slices[k]) return;
  seenK[k] = 1;
  var p = k.split('|'), role = p[1].split('@')[0];
  var sx = postOnLine(E.newRun(300 + checkedN, {}), KIND_FOR[role]);
  var t = tpls[def.slices[k].ref];
  var ins = I.build(t, sx, 'm4probe-' + checkedN + '-' + role);
  checkedN++;
  var txt = (ins.title || '') + ' ' + (ins.body || '');
  if (!ins.title || !ins.body || /\{[a-zA-Z]+\}/.test(txt)) phLeft++;
  if (/元\s*(亩|户|处|台|件|吨)/.test(txt)) unitBad++;
  if (/[0-9]+(\.[0-9]+)?\s*(万|亿|元)/.test(ins.body || '')) moneyHit++;
  if (checkedN <= 3) console.log('     样例[' + k + '] ' + ins.title + ' ｜ ' + (ins.body || '').slice(0, 52) + '…');
});
chk(checkedN >= 6 && phLeft === 0, '真实 I.build 实例化无未填占位符（抽检 ' + checkedN + ' 个切面）');
chk(unitBad === 0, '无金额串入亩/户/处等单位事故（unitBad=' + unitBad + '）');
chk(moneyHit >= 1, '抽检切面正文含具体金额数字（moneyHit=' + moneyHit + '）');

console.log('[F] A① 文本记忆与零新数值');
var s2 = E.newRun(888, {});
M.begin(s2, 'budget-cycle');
s2.matterState['budget-cycle'].stage = M.matters['budget-cycle'].stages.slice(-1)[0];
M.advance(s2, 'budget-cycle', 'good');
M.begin(s2, "transport-cycle");
var snap = JSON.stringify({ people: s2.people, attrs: s2.attrs, mst: s2.matterState, log: s2.matterLog });
var line = M.memoryLine(s2, "transport-cycle");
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
    if (r.id !== "transport-by-line") sx.matterGenerated[r.id] = ymOf(sx);
  });
  M.generation.generate(sx);
  var st0 = null;
  def.stages.forEach(function (st) {
    if (!st0 && def.slices[st + '|C@gov']) st0 = st;
  });
  if (sx.matterState["transport-cycle"] && st0) sx.matterState["transport-cycle"].stage = st0;
  G.monthly(sx);
  tried++;
  var arr = G.instances(sx);
  var nonInc = arr.filter(function (c) { return c && !c.incident; });
  if (nonInc.length !== G.SLOTS) badSlots++;
  var mc = arr.filter(function (c) { return c && c.matter && c.matter.matterId === "transport-cycle"; })[0];
  if (mc) hitCard = mc;
}
chk(badSlots === 0, '多种子单次 G.monthly 非突发卡数恒为 G.SLOTS=' + G.SLOTS + '（异常 ' + badSlots + ' 次）');
chk(!!hitCard, '真实 G.monthly 命中本主题 Matter 卡（尝试 ' + tried + ' 个种子）');
if (hitCard) {
  chk(!/\{[a-zA-Z]+\}/.test(hitCard.body || ''), '命中卡正文无占位残留');
}
console.log(bad ? 'FAIL: ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
