'use strict';
/* _dev/eventyeartest.js —— 年度节奏回归（新架构口径）
 * ----------------------------------------------------------------------------
 * 测的是新核心的月度供给节奏：
 *   ① 连续 36 个月推进，每月都有可办事项（无空白月），月份确实逐月推进；
 *   ② 同一事项不重复上台：同月 uid 唯一；同一供给种子在冷却期
 *      （MC.COOLDOWN.seed 个月）内不复演；
 *   ③ 调动/晋级落点后，月清单随座位画像刷新（profileId 重打标、旧座位的事
 *      不进新清单、条线与亲办额度随新画像变）；
 *   ④ ST.svc.gen.monthly 幂等：连续两次调用不改变清单，也不推进随机流。
 *
 * 旧口径（P.COOL / G.TARGET / s.pool）随旧供给引擎整体退役，引用即崩。
 *
 * 用法：node _dev/eventyeartest.js
 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser.js')({ skipBoot: true });
const ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '加载器必须零坏脚本（skipBoot 才能跳过 boot.js）');
const E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore,
      OF = ST.svc.offers, PP = ST.svc.postpath, RNG = ST.svc.rng;

let checks = 0;
const errs = [];
function ok(cond, msg) { checks++; if (!cond) errs.push(msg); }

const MONTHS = 36;

/* 把当月能办的件都办掉（真实玩家路径：ST.svc.gen.resolve；含授权续办步） */
function clearMonth(s) {
  for (let pass = 0; pass < 60; pass++) {
    let acted = false;
    for (const ins of G.instances(s)) {
      if (ins.done) continue;
      const pi = ins.opts.findIndex(o => o.personal && o.available !== false);
      const di = ins.opts.findIndex(o => !o.personal && o.available !== false);
      const idx = pi >= 0 ? pi : di;
      if (idx < 0) continue;
      if (G.resolve(s, ins.uid, idx)) acted = true;
    }
    if (!acted) break;
  }
}

/* 落点候选（全部由引擎生成）：换到另一个 band/line 的岗位 */
const TARGETS = [
  { tag: '县民政局长', cand: { band: 'county', lv: 6, sys: 'gov', kind: 'chief', dept: '民政局', title: '局长' } },
  { tag: '部委司长', cand: { band: 'central', lv: 8, sys: 'gov', kind: 'inner', dept: '民政部', title: '司长' } },
  { tag: '县长', cand: { band: 'county', lv: 7, sys: 'gov', kind: 'chief', dept: '人民政府', title: '县长' } }
];

const SEEDS = [11, 22, 33];

SEEDS.forEach(seed => {
  const s = E.newRun(seed, { education: 'master' });
  ST.svc.entry.accept(s);

  const seenSeed = {};        /* 供给种子 → 最近一次投放的绝对月序 */
  let months = 0, blanks = 0, uidDups = 0, coolViol = [], over = false;

  for (let i = 0; i < MONTHS; i++) {
    G.monthly(s);

    /* ④ 幂等：连续两次 monthly 不改清单、不动随机流 */
    const meBefore = JSON.stringify(s.monthEvents);
    const rngBefore = JSON.stringify(s.rng);
    G.monthly(s);
    ok(JSON.stringify(s.monthEvents) === meBefore,
      'seed ' + seed + '：G.monthly 必须幂等（第 ' + (i + 1) + ' 月清单不该变）');
    ok(JSON.stringify(s.rng) === rngBefore,
      'seed ' + seed + '：G.monthly 不得推进随机流（第 ' + (i + 1) + ' 月）');

    /* 月序推进 */
    ok(s.core2.month === i + 1,
      'seed ' + seed + '：月份必须逐月推进（第 ' + (i + 1) + ' 月应为 ' + (i + 1) + '，实为 ' + s.core2.month + '）');

    const items = s.monthEvents.items || [];
    const uids = items.map(x => x.uid);
    if (new Set(uids).size !== uids.length) uidDups++;

    const doneSet = new Set((s.monthEvents.done || []).map(d => d.uid));
    const open = items.filter(it => !doneSet.has(it.uid));
    const openReal = open.filter(it => it.tplId !== 'core2.briefing');
    if (openReal.length === 0) blanks++;

    /* ② 同一供给种子在冷却期内不复演 */
    const cur = s.core2.month;
    (s.core2.supplyLog || []).filter(x => x.month === cur).forEach(x => {
      const last = seenSeed[x.seedId];
      if (last != null && cur - last < MC.COOLDOWN.seed) {
        coolViol.push(x.seedId + ' 间隔 ' + (cur - last) + ' 个月复演');
      }
      seenSeed[x.seedId] = cur;
    });

    months++;
    clearMonth(s);
    const r = E.nextMonth(s);
    if (r && r.over) { over = true; break; }
    ok(!(r && r.blocked), 'seed ' + seed + '：第 ' + (i + 1) + ' 月推进不得被必办堵门卡住');
  }

  ok(months === MONTHS || over, 'seed ' + seed + '：应推进满 ' + MONTHS + ' 个月（实际 ' + months + '）');
  ok(blanks === 0, 'seed ' + seed + '：不得出现空白月（无空白月）');
  ok(uidDups === 0, 'seed ' + seed + '：同月事项 uid 不得重复');
  ok(coolViol.length === 0,
    'seed ' + seed + '：同一供给种子在 ' + MC.COOLDOWN.seed + ' 个月冷却期内不得复演（' + coolViol.slice(0, 3).join('；') + '）');

  /* ③ 调动/晋级落点后，月清单随座位画像刷新 */
  const oldProfile = MC.profileForState(s).id;
  let target = null;
  for (const t of TARGETS) {
    const cand = PP.candidate(s, RNG.at(seed, 'target-' + t.tag), t.cand);
    if (!cand) continue;
    const candProfile = MC.seatProfileFor({ post: cand }).id;
    if (candProfile !== oldProfile) { target = { tag: t.tag, post: cand, profile: candProfile }; break; }
  }
  ok(!!target, 'seed ' + seed + '：引擎必须生成得出与当前画像不同的落点岗位');
  if (target) {
    s.post = target.post;
    s.lv = target.post.lv;             /* 与任命落地同口径：职级随岗位走 */
    E.nextMonth(s);
    const profile = MC.profileForState(s);
    ok(profile.id === target.profile, 'seed ' + seed + '：落岗后画像应为 ' + target.profile);
    ok(profile.id !== oldProfile, 'seed ' + seed + '：落岗后画像必须换掉旧的（' + oldProfile + '）');
    ok(s.monthEvents.profileId === profile.id,
      'seed ' + seed + '：月清单必须按新画像重打标（' + s.monthEvents.profileId + ' ≠ ' + profile.id + '）');
    const items = G.instances(s).filter(i => !i.briefing);
    ok(items.every(i => i.seatProfileId === profile.id),
      'seed ' + seed + '：新清单事项必须全属新画像（' + profile.id + '）');
    ok(items.length > 0, 'seed ' + seed + '：落岗当月清单不能空');
    ok(s.monthEvents.attentionBudget === profile.attention,
      'seed ' + seed + '：亲办额度必须随新画像变（' + s.monthEvents.attentionBudget + ' vs ' + profile.attention + '）');
    const lines = {};
    items.forEach(i => { if (i.seedLine) lines[i.seedLine] = (lines[i.seedLine] || 0) + 1; });
    const dom = Object.keys(lines).sort((a, b) => lines[b] - lines[a])[0];
    ok(dom === profile.line,
      'seed ' + seed + '：落岗后清单主导条线必须是新画像条线（' + profile.line + '，实为 ' + dom + '）');

    /* 真实调动流程（ST.svc.offers）：调动落地后清单仍按当前画像刷新 */
    const before = MC.profileForState(s).id;
    const pend = OF.makePending(s, 'rotate');
    if (pend && pend.list && pend.list.length) {
      let landed = false;
      for (let i = 0; i < pend.list.length; i++) {
        if (OF.apply(s, i)) { landed = true; break; }
      }
      ok(landed, 'seed ' + seed + '：真实调动必须能落地');
      if (landed) {
        G.monthly(s);
        const now = MC.profileForState(s).id;
        ok(s.monthEvents.profileId === now,
          'seed ' + seed + '：调动落地后月清单必须按当前画像打标（' + s.monthEvents.profileId + ' ≠ ' + now + '）');
        if (now !== before) {
          ok(s.monthEvents.profileId !== before,
            'seed ' + seed + '：换了画像就必须换清单打标');
        }
        clearMonth(s);
        E.nextMonth(s);
        /* 下月：旧座位事项移交继任者，整份清单归新画像 */
        const after = G.instances(s).filter(i => !i.briefing);
        ok(after.length > 0, 'seed ' + seed + '：调动后的下月清单不能空');
        ok(after.every(i => i.seatProfileId === now),
          'seed ' + seed + '：调动后的下月清单事项必须全属当前画像（' + now + '）');
      }
    }
  }
});

if (errs.length) {
  console.log('❌ ' + errs.length + ' 项不合格');
  errs.slice(0, 12).forEach(e => console.log('   - ' + e));
  process.exit(1);
}
console.log(checks + '/' + checks + ' PASS：' + SEEDS.length + ' 局各推进 ' + MONTHS +
  ' 个月无空白月、同月 uid 唯一、供给种子冷却期内不复演，落岗后清单随画像刷新，gen.monthly 幂等');
process.exit(0);
