'use strict';
/* _dev/eventlookup-test.js —— 单项查询回归（新架构口径）
 * ----------------------------------------------------------------------------
 * 测的是新核心的查询入口 ST.svc.gen.byUid（垫片 → ST.svc.matterCore.byUid）：
 *   ① 当月每条事项都能按 uid 查到，且与当月清单（G.instances）里的实例一致；
 *   ② 查询不推进持久随机流（s.rng），也不改动当月清单（s.monthEvents）；
 *   ③ 未知 uid 返回 null；
 *   ④ 已办事项仍能查到：办过的当月事项保留已办凭据；旧档里模板已退役的
 *      已办记录按 done 回放（retiredReplay，只能查阅不能重办）。
 *
 * 旧口径（P.start / P.makeInstance / I.build 逐张构建）随旧供给引擎整体退役。
 *
 * 用法：node _dev/eventlookup-test.js
 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser.js')({ skipBoot: true });
const ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '加载器必须零坏脚本（skipBoot 才能跳过 boot.js）');
const E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore;

let checks = 0;
const errs = [];
function ok(cond, msg) { checks++; if (!cond) errs.push(msg); }

/* 清单实例的可比字段：查出来的实例必须与清单里的那一条同源同值 */
function fingerprint(inst) {
  return JSON.stringify({
    uid: inst.uid, tplId: inst.tplId, title: inst.title, body: inst.body,
    matterId: inst.matterId, seedId: inst.seedId, seedLine: inst.seedLine,
    category: inst.category, categoryLabel: inst.categoryLabel, incident: inst.incident,
    required: inst.required, inbox: inst.inbox, inboxSourceKind: inst.inboxSourceKind,
    attentionCost: inst.attentionCost, seatProfileId: inst.seatProfileId,
    status: inst.status, deadlineMonth: inst.deadlineMonth,
    opts: inst.opts.map(o => o.decide), core2: inst.core2
  });
}

const SEEDS = [73116, 90210, 40113];

SEEDS.forEach(seed => {
  const s = E.newRun(seed, { education: 'master' });
  ST.svc.entry.accept(s);
  G.monthly(s);

  const items = G.instances(s);
  ok(items.length > 0, 'seed ' + seed + '：当月清单不能为空');
  const uids = items.map(i => i.uid);
  ok(new Set(uids).size === uids.length, 'seed ' + seed + '：当月 uid 必须唯一');

  /* ① 每条事项按 uid 查得到，且与清单里的实例一致 */
  items.forEach(ins => {
    const got = G.byUid(s, ins.uid);
    ok(!!got, 'seed ' + seed + '：事项 ' + ins.uid + ' 必须查得到');
    if (!got) return;
    ok(fingerprint(got) === fingerprint(ins),
      'seed ' + seed + '：查到的实例必须与当月清单里的实例一致（' + ins.uid + '）');
    ok(got.core2 === true, 'seed ' + seed + '：新核心事项必须带 core2 标记（' + ins.uid + '）');
    ok(got.matterId === ins.matterId && String(got.uid).indexOf('core2:') === 0,
      'seed ' + seed + '：uid 与 matterId 必须是新核心口径（' + ins.uid + '）');
  });

  /* ③ 未知 uid 返回 null */
  ok(G.byUid(s, 'core2:matter-does-not-exist') === null,
    'seed ' + seed + '：未知 uid 必须返回 null');
  ok(G.byUid(s, 'lookup-missing') === null,
    'seed ' + seed + '：非 core2 的旧 uid 也必须返回 null（不得复活旧卡）');

  /* ② 查询不推进随机流、不改当月清单 */
  const rngBefore = JSON.stringify(s.rng);
  const meBefore = JSON.stringify(s.monthEvents);
  for (let i = 0; i < 200; i++) items.forEach(ins => { G.byUid(s, ins.uid); });
  ok(JSON.stringify(s.rng) === rngBefore,
    'seed ' + seed + '：查询不得推进持久随机流（s.rng）');
  ok(JSON.stringify(s.monthEvents) === meBefore,
    'seed ' + seed + '：查询不得改动当月清单（s.monthEvents）');
  ok(G.instances(s).length === items.length,
    'seed ' + seed + '：查询不得改变当月事项件数');

  /* ④ 甲：办过的当月事项仍能查到，且带已办凭据 */
  const target = items.filter(i => !i.briefing && !i.incident && !i.done &&
    i.opts.some(o => o.personal && o.available !== false))[0];
  ok(!!target, 'seed ' + seed + '：当月应有可亲自定案的事项');
  if (target) {
    const idx = target.opts.findIndex(o => o.personal && o.available !== false);
    const rec = G.resolve(s, target.uid, idx);
    ok(!!rec, 'seed ' + seed + '：亲自定案必须返回办结凭据（' + target.uid + '）');
    const after = G.byUid(s, target.uid);
    ok(!!after, 'seed ' + seed + '：已办事项仍要查得到（' + target.uid + '）');
    const doneRec = (s.monthEvents.done || []).filter(d => d.uid === target.uid)[0];
    ok(!!doneRec, 'seed ' + seed + '：办结凭据必须入当月已办账（' + target.uid + '）');
    ok(doneRec && doneRec.decide === target.opts[idx].decide,
      'seed ' + seed + '：已办凭据必须记下所选策略');
    ok(doneRec && doneRec.tplId === target.tplId,
      'seed ' + seed + '：已办凭据必须挂在同一事项上');
    if (after) {
      /* 大事定案后进授权程序：实例上的已办凭据暂挂空（续办步未完），但事项仍可查。 */
      ok(!!after.done || after.status === 'awaiting_authorization',
        'seed ' + seed + '：已办事项要么带已办凭据，要么停在授权续办步（状态 ' + after.status + '）');
      ok(after.title === target.title,
        'seed ' + seed + '：已办事项仍按原标题查阅');
      ok(after.matterId === target.matterId,
        'seed ' + seed + '：已办事项仍指向同一 Matter');
    }
  }

  /* ④ 乙：旧档里模板已退役的已办记录，按 done 回放（retiredReplay） */
  const legacyDone = { uid: 'legacy-uid-1', tplId: 'gov.C4.b', title: '旧档已办事项',
    text: '旧档里的正文', tier: 'good', decide: 'tradeoff' };
  s.monthEvents.done = (s.monthEvents.done || []).concat([legacyDone]);
  const replay = G.byUid(s, legacyDone.uid);
  ok(!!replay, 'seed ' + seed + '：退役模板的旧档已办记录必须查得到');
  if (replay) {
    ok(replay.retiredReplay === true,
      'seed ' + seed + '：退役模板回放必须标记 retiredReplay');
    ok(replay.opts.length === 0 && replay.personalOpts.length === 0,
      'seed ' + seed + '：退役模板回放只能查阅、不能重办（无选项）');
    ok(replay.title === legacyDone.title && replay.body === legacyDone.text,
      'seed ' + seed + '：退役模板回放必须回放原标题与正文');
    ok(replay.tplId === legacyDone.tplId,
      'seed ' + seed + '：退役模板回放必须保留原模板号');
    ok(replay.matterId === undefined || replay.matterId === null,
      'seed ' + seed + '：退役模板回放不得挂到当月新事项上');
  }
});

if (errs.length) {
  console.log('❌ ' + errs.length + ' 项不合格');
  errs.slice(0, 12).forEach(e => console.log('   - ' + e));
  process.exit(1);
}
console.log(checks + '/' + checks + ' PASS：' + SEEDS.length +
  ' 局的单项查询与当月清单一致，查询不动随机流与清单，未知 uid 返回 null，已办与退役模板均可查');
process.exit(0);
