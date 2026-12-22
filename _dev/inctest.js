'use strict';
/* _dev/inctest.js —— 突发事件通道回归（新架构口径）
 * ----------------------------------------------------------------------------
 * 测的是新核心的突发层（MC.createInterrupt / MC.maybeGenerateSudden 与
 * ST.svc.gen 的突发通道）：
 *   ① 突发事项独立成立：自带 uid 与亲办选项，不混进普通收件箱；
 *   ② 突发不进普通议程（core.agenda.matterIds），只挂 incidentIds；
 *   ③ 办完突发不占亲办名额（attentionRemaining / attentionUsed 不变）；
 *   ④ ST.svc.gen.deferIncidents 顺延后，下月重新入选；
 *   ⑤ 非突发事项 incident 全为 false；
 *   ⑥ 突发排期：一年内最多 3 次、月份不重复且落在年内（MC.suddenScheduleMonths）。
 *
 * 旧口径（G.INCIDENT_MAX / ST.svc.inst.incidentPool / 模板 source==='incident'）
 * 随旧供给引擎整体退役，引用即崩。
 *
 * 用法：node _dev/inctest.js
 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser.js')({ skipBoot: true });
const ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '加载器必须零坏脚本（skipBoot 才能跳过 boot.js）');
const E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore;

let checks = 0;
const errs = [];
function ok(cond, msg) { checks++; if (!cond) errs.push(msg); }

/* 把当月能办的件都办掉（真实玩家路径：ST.svc.gen.resolve），突发件不在内 */
function clearMonth(s) {
  for (let pass = 0; pass < 60; pass++) {
    let acted = false;
    for (const ins of G.instances(s)) {
      if (ins.done || ins.incident) continue;
      const pi = ins.opts.findIndex(o => o.personal && o.available !== false);
      const di = ins.opts.findIndex(o => !o.personal && o.available !== false);
      const idx = pi >= 0 ? pi : di;
      if (idx < 0) continue;
      if (G.resolve(s, ins.uid, idx)) acted = true;
    }
    if (!acted) break;
  }
}

/* 突发排期：按引擎自己的排期函数找第一个有突发的绝对月 */
function firstSuddenMonth(core) {
  for (let year = 1; year <= 4; year++) {
    const months = MC.suddenScheduleMonths(core, year);
    for (const m of months) {
      const abs = (year - 1) * 12 + m;
      if (abs >= 2) return abs;
    }
  }
  return null;
}

const SEEDS = [5, 77, 2026];

SEEDS.forEach(seed => {
  const s = E.newRun(seed, { education: 'master' });
  ST.svc.entry.accept(s);

  /* ⑥ 排期口径：一年内最多 3 次、月份唯一、落在 1~12 月 */
  for (let year = 1; year <= 3; year++) {
    const months = MC.suddenScheduleMonths(s.core2, year);
    ok(months.length <= 3, 'seed ' + seed + '：第 ' + year + ' 年突发月份不得超过 3（' + months.length + '）');
    ok(new Set(months).size === months.length, 'seed ' + seed + '：第 ' + year + ' 年突发月份不得重复');
    ok(months.every(m => m >= 1 && m <= 12), 'seed ' + seed + '：第 ' + year + ' 年突发月份必须落在年内');
    ok(months.every((m, i) => i === 0 || m - months[i - 1] >= 2),
      'seed ' + seed + '：第 ' + year + ' 年两次突发间隔不得少于 2 个月');
  }

  const target = firstSuddenMonth(s.core2);
  ok(target != null, 'seed ' + seed + '：引擎必须排得出突发月份');

  /* 跑到第一个突发月 */
  let guard = 0;
  while (s.core2.month < target && guard++ < 60) {
    G.monthly(s);
    clearMonth(s);
    const r = E.nextMonth(s);
    if (r && r.over) break;
  }
  G.monthly(s);
  ok(s.core2.month === target, 'seed ' + seed + '：应推进到第一个突发月（第 ' + target + ' 月）');

  const all = G.instances(s);
  const incs = all.filter(i => i.incident);          /* 弹窗通道事项（突发层） */
  const suddenList = incs.filter(i => i.suddenCategory);  /* 突发层排期生成的那条 */
  const inc = suddenList[0];

  /* ⑤ 非突发事项 incident 全为 false */
  const nonInc = all.filter(i => !i.incident && !i.briefing);
  ok(nonInc.length > 0, 'seed ' + seed + '：当月必须有普通事项');
  ok(nonInc.every(i => i.incident === false),
    'seed ' + seed + '：非突发事项的 incident 必须全为 false');
  ok((s.monthEvents.items || []).filter(it => !it.incident).every(it => it.incident === false),
    'seed ' + seed + '：清单条目里非突发的 incident 必须全为 false');

  /* ① 突发事项独立成立 */
  ok(incs.length >= 1, 'seed ' + seed + '：突发月必须有弹窗通道事项');
  ok(suddenList.length === 1, 'seed ' + seed + '：同月只应有一条突发层事项（' + suddenList.length + '）');
  ok(!!inc, 'seed ' + seed + '：突发月必须出突发事项');
  if (inc) {
    ok(!!inc.uid && String(inc.uid).indexOf('core2:') === 0, 'seed ' + seed + '：突发必须有独立 uid');
    ok(new Set(all.map(i => i.uid)).size === all.length, 'seed ' + seed + '：突发不得与普通事项撞 uid');
    ok(inc.opts.length > 0 && inc.opts.every(o => o.personal),
      'seed ' + seed + '：突发必须自带亲办选项');
    ok(inc.attentionCost === 0, 'seed ' + seed + '：突发的亲办成本必须是 0（不占名额）');
    ok(inc.inboxSourceKind === 'emergency', 'seed ' + seed + '：突发来源必须标 emergency');
    ok(!!inc.suddenCategory, 'seed ' + seed + '：突发必须带突发类别（围猎/说情/危机）');
    ok(inc.source === 'incident', 'seed ' + seed + '：突发事项的来源必须是 incident');
    ok((s.monthEvents.items || []).some(it => it.uid === inc.uid && it.incident === true),
      'seed ' + seed + '：突发必须在当月清单里单列');
    ok((s.monthEvents.incidentQueue || []).indexOf(inc.uid) >= 0,
      'seed ' + seed + '：突发必须进当月突发队列');

    /* ② 突发不进普通议程 */
    const agenda = s.core2.agenda;
    ok(agenda.matterIds.indexOf(inc.matterId) < 0,
      'seed ' + seed + '：突发不得进 agenda.matterIds');
    ok(agenda.incidentIds.indexOf(inc.matterId) >= 0,
      'seed ' + seed + '：突发必须挂 agenda.incidentIds');
    const ordinary = all.filter(i => !i.incident && !i.briefing);
    ok(ordinary.length === agenda.matterIds.length,
      'seed ' + seed + '：普通事项数（' + ordinary.length + '）必须等于议程件数（' + agenda.matterIds.length + '）');

    /* ④ 顺延：撤下未办突发 → 下月重新入选 */
    const deferred = G.deferIncidents(s);
    ok(deferred >= 1 && deferred === incs.length,
      'seed ' + seed + '：deferIncidents 应顺延全部未办弹窗件（' + deferred + '/' + incs.length + '）');
    ok(!(s.monthEvents.items || []).some(it => it.uid === inc.uid),
      'seed ' + seed + '：顺延后当月清单不得再留突发条目');
    ok((s._deferredIncidents || []).indexOf(inc.uid) >= 0,
      'seed ' + seed + '：顺延的突发必须入暂存清单');
    ok(s.core2.agenda.incidentIds.indexOf(inc.matterId) < 0,
      'seed ' + seed + '：顺延后突发必须撤出 incidentIds');

    clearMonth(s);
    E.nextMonth(s);
    G.monthly(s);
    const back = G.instances(s).filter(i => i.incident);
    ok(back.some(i => i.uid === inc.uid),
      'seed ' + seed + '：顺延的突发必须在下月重新入选（' + back.map(i => i.uid).join(',') + '）');
    ok((s.monthEvents.items || []).some(it => it.uid === inc.uid && it.incident === true),
      'seed ' + seed + '：重新入选的突发必须在清单里标 incident');

    /* ③ 办完突发不占亲办名额 */
    const beforeRemain = s.monthEvents.attentionRemaining;
    const beforeUsed = s.monthEvents.attentionUsed;
    const idx = back[0].opts.findIndex(o => o.personal && o.available !== false);
    const rec = G.resolve(s, back[0].uid, idx);
    ok(!!rec, 'seed ' + seed + '：突发必须能亲自定案');
    ok(s.monthEvents.attentionRemaining === beforeRemain,
      'seed ' + seed + '：办完突发不得消耗亲办名额（' + beforeRemain + ' → ' + s.monthEvents.attentionRemaining + '）');
    ok(s.monthEvents.attentionUsed === beforeUsed,
      'seed ' + seed + '：办完突发不得计入亲办用量');
    ok(rec && rec.noSlot === true, 'seed ' + seed + '：突发办结凭据必须标 noSlot');
    ok(rec && rec.attentionCost === 0, 'seed ' + seed + '：突发办结凭据的亲办成本必须是 0');
    ok((s.monthEvents.done || []).some(d => d.uid === back[0].uid),
      'seed ' + seed + '：突发办结凭据必须入当月已办账');
  }
});

if (errs.length) {
  console.log('❌ ' + errs.length + ' 项不合格');
  errs.slice(0, 12).forEach(e => console.log('   - ' + e));
  process.exit(1);
}
console.log(checks + '/' + checks + ' PASS：' + SEEDS.length +
  ' 局的突发独立成立、不进普通议程、办完不占亲办名额、顺延后下月重新入选，非突发 incident 全为 false');
process.exit(0);
