#!/usr/bin/env node
/* _dev/linktest.js —— 联动链路自检（3.5.16/3.5.17，用户 m2071/m2086/m2564）
 * 联动 = 事件设计的长链路思维（预算/刑事/信访这类事本身跨部门跨时间），不是社交。
 * 断言：
 *   ① 结构自检：8 条链、每链 4 环，lk.* 专属模板与触发串全部真实（L.check 空）
 *   ② 座位门槛：新开档候选全是链首，且玩家坐得下（roles/phase 与角色位/闸门相符）
 *   ③ 档位与间隔门：前驱以指定档办结 → 隔 GAP_MONTHS 放行下一环；
 *      档不中不放（pet3 要 pass|poor）；链开过后链首不再端出；后继优先于链首
 *   ④ 端到端：G.monthly 注入带 link 标记的一件（占 6 件之一、不占突发通道），
 *      markDone 之后 linkState 记账
 *   ⑤ chainΔ 结算：链环按模板四档Δ表结算（pol 不乘日常折算；health 只降；pan 透传）
 *   ⑥ link 卡永不进日常池：跑 12 个月月度生成后 s.pool 里没有任何 lk.*
 *   ⑦ 同种子重放：投放决策一致（不写回 state 的确定性骰）
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel', 'linkage'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines'))
  .filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f.replace(/\.js$/, '')); } catch (e) { } });
load('L5-content/orgs.js');
['worldtree', 'postpath', 'entry', 'family', 'asset'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, LK = ST.svc.linkage, I = ST.svc.inst;
var pass = 0, fails = [];
function ok(c, m) { if (c) pass++; else fails.push(m); }
function tplById(id) {
  var a = ST.content.templates;
  for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
  return null;
}
function fresh(seed) {
  var s = E.newRun(seed || 2026);
  if (ST.svc.entry) ST.svc.entry.accept(s);
  if (ST.svc.asset) ST.svc.asset.init(s);
  return s;
}
function elig(s, id) {
  return LK.getEligibleNodes(s).filter(function (n) { return n.nodeId === id; }).length > 0;
}

/* ---- ① 结构自检：8 链 × 4 环，L.check 干净 ---- */
var chainIds = Object.keys(LK.LINKAGE_MAP);
ok(chainIds.length === 8, '链数应为 8，实际 ' + chainIds.length);
ok(chainIds.every(function (k) { return (LK.LINKAGE_MAP[k].nodes || []).length === 4; }),
  '有链不是 4 环：' + chainIds.filter(function (k) { return (LK.LINKAGE_MAP[k].nodes || []).length !== 4; }).join(','));
var errs = LK.check();
ok(errs.length === 0, '联动链结构问题：' + errs.join('；'));

/* ---- ② 座位门槛：新开档候选全是链首、且坐得下 ---- */
var s2 = fresh(2026);
var cand = LK.getEligibleNodes(s2);
ok(cand.length > 0, '新开档一个链首都不可用（检查链首 roles/phase 是否覆盖低职级）');
ok(cand.every(function (n) { return n.start; }), '新开档出现了非链首候选：' +
  cand.filter(function (n) { return !n.start; }).map(function (n) { return n.nodeId; }).join(','));
var role2 = I.roleOf(s2), gate2 = I.gateOf(s2.lv || 0);
ok(cand.every(function (n) {
  var t = tplById(n.tplId);
  return !!t && (t.roles || []).indexOf(role2) >= 0 && gate2.indexOf(t.phase) >= 0;
}), '给玩家端出了坐不下的链首（座位门槛失守）');

/* ---- ③ 档位与间隔门（把玩家临时"扶"到领导座位：seatOk 走 I.roleOf/gateOf，打桩） ---- */
var realRole = I.roleOf, realGate = I.gateOf;
function sitAs(role, gate) { I.roleOf = function () { return role; }; I.gateOf = function () { return gate; }; }
function unsit() { I.roleOf = realRole; I.gateOf = realGate; }
var ALLG = [1, 2, 3, 4, 5, 6, 7];
var s3 = fresh(2026);
sitAs('M', ALLG);                            // bud2 是 M 座位
LK.note(s3, 'bud1', 'lk_budget', { tier: 'pass' });   // bud2 触发 bud1:any
ok(!elig(s3, 'bud2'), '前驱刚办完当月就放行第二环（应隔 GAP）');
s3.date.m += 1;
ok(!elig(s3, 'bud2'), '只隔 1 个月就放行第二环（GAP=' + LK.GAP_MONTHS + '）');
s3.date.m += 1;
ok(elig(s3, 'bud2'), '隔够 ' + LK.GAP_MONTHS + ' 个月仍未放行第二环');
var nx = LK.nextFor(s3);
ok(nx && nx.nodeId === 'bud2' && !nx.start, '有后继可放时没有优先放后继（拿到 ' + (nx && nx.nodeId) + '）');
ok(!elig(s3, 'bud1'), '链已开过断档，链首却被重新端出');
/* 座位门槛的反面：不下打桩，bud2（roles M）不该放行给科员 */
unsit();
ok(!elig(s3, 'bud2'), '科员座位却放行了 M 角色的 bud2（座位门槛失守）');
sitAs('M', ALLG);
/* 档位不中不放：pet3 触发 pet2:pass|poor，great 不放（pet3 也是 D 座位） */
sitAs('D', ALLG);
var s4 = fresh(2026);
LK.note(s4, 'pet2', 'lk_pet', { tier: 'great' });
s4.date.m += 6;
ok(!elig(s4, 'pet3'), '前驱档位不中（great∉pass|poor）却放行 pet3');
LK.note(s4, 'pet2', 'lk_pet', { tier: 'pass' });
s4.date.m += 2;
ok(elig(s4, 'pet3'), 'pet2:pass 且隔够月仍未放行 pet3');
unsit();

/* ---- ④ 端到端：注入 → 办结 → 记账 ---- */
var s5 = fresh(2026);
sitAs('M', ALLG);
LK.note(s5, 'bud1', 'lk_budget', { tier: 'pass' });
s5.date.m += 3;
var me = G.monthly(s5);
var lkIt = (me.items || []).filter(function (x) { return x.link; })[0];
ok(!!lkIt, 'G.monthly 没有注入联动环节（bud2 应放行）');
if (lkIt) {
  ok(lkIt.tplId === 'lk.bud2' && lkIt.link.nodeId === 'bud2', '注入的环节不对：' + lkIt.tplId);
  ok(!lkIt.incident && !lkIt.required, '联动环节不该是突发/必办：' + JSON.stringify(lkIt));
  var nonInc = me.items.filter(function (x) { return !x.incident; }).length;
  ok(nonInc <= G.SLOTS, '联动注入后日常件超名额：' + nonInc + ' > ' + G.SLOTS);
  var rec = G.markDone(s5, lkIt.uid, 0);
  ok(!!rec, 'markDone 没结算联动环节');
  ok(s5.linkState.bud2 && s5.linkState.bud2.tier === rec.tier, '办结后 linkState.bud2 没记账');
}
unsit();

/* ---- ⑤ chainΔ 结算 ---- */
var cdTpl = null, allT = ST.content.templates;
for (var ci = 0; ci < allT.length; ci++) {
  if (/^lk\./.test(allT[ci].id) && allT[ci].chainDelta && allT[ci].chainDelta.great) { cdTpl = allT[ci]; break; }
}
ok(!!cdTpl, '没有任何 lk.* 模板带 chainDelta（3.5.17 数值表没进卡）');
if (cdTpl) {
  var gOpt = null;
  for (var oi = 0; oi < cdTpl.opts.length; oi++) if (cdTpl.opts[oi].tier === 'great') gOpt = cdTpl.opts[oi];
  var cd = cdTpl.chainDelta.great;
  /* 真签名：I.optDelta(s, tier, size, mods, tpl) */
  var d5 = I.optDelta(fresh(4101), 'great', cdTpl.size, gOpt.mods, cdTpl);
  var wantPol = Math.round((cd.pol || 0) * cdTpl.size * 100) / 100;
  ok(Math.abs(d5.pol - wantPol) <= 0.011, 'chainΔ.pol 未生效（' + d5.pol + ' vs ' + wantPol + '，模板 ' + cdTpl.id + '）');
  ok(d5.health <= 0, 'chainΔ.health 应只降不升：' + d5.health);
  if (cd.pan) ok(d5.pan && typeof d5.pan === 'object', 'chainΔ.pan 没有透传进结算');
}

/* ---- ⑥ link 卡不进日常池：12 个月月度生成后池内无 lk.* ---- */
var s6 = fresh(5201);
for (var mi = 0; mi < 12; mi++) { G.monthly(s6); s6.date.m += 1; }
var lkInPool = (s6.pool || []).filter(function (it) { return String(it.tplId).indexOf('lk.') === 0; });
ok(lkInPool.length === 0, 'lk.* 卡混进日常池：' + lkInPool.map(function (x) { return x.tplId; }).join(','));

/* ---- ⑦ 同种子重放一致 ---- */
var a = fresh(3001), b = fresh(3001);
var na = LK.nextFor(a), nb = LK.nextFor(b);
ok((na && na.nodeId) === (nb && nb.nodeId), '同种子同月份重放，链首投放不一致');
if (na) {
  var ma = G.monthly(a), mb = G.monthly(b);
  var la = (ma.items || []).filter(function (x) { return x.link; })[0];
  var lb = (mb.items || []).filter(function (x) { return x.link; })[0];
  ok(!!la === !!lb && (!la || la.tplId === lb.tplId), '同种子重放注入的联动环节不一致');
}

console.log('linktest：' + pass + ' 通过 / ' + fails.length + ' 失败');
fails.forEach(function (f) { console.log('  ✗ ' + f); });
process.exit(fails.length ? 1 : 0);
