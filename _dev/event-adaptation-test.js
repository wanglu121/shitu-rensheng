'use strict';
/* _dev/event-adaptation-test.js —— 事项自适应回归（新架构口径）
 * ----------------------------------------------------------------------------
 * 测的是：同一套事项引擎（ST.svc.matterCore 供给 + ST.svc.gen 入口）在**不同
 * 座位画像**下产出的月清单按「条线 / 来源 / 分类」分化，且**同一画像跨月稳定**。
 *
 * 旧口径（模板目录 ST.content.templates + ST.svc.inst.roleOf）随旧供给引擎
 * 整体退役，引用即崩；这里改为测新架构真实存在的机制：
 *   · MC.profileForState(s).id —— 当月座位画像；
 *   · MC.seatProfileFor —— 画像决定条线、亲办额度、班子/属地口径；
 *   · MC.buildAgenda —— 画像变了，当月议程按新画像重建（换座即刷新清单）；
 *   · 实例字段 seedLine / inboxSourceKind / category / seatProfileId。
 *
 * 用法：node _dev/event-adaptation-test.js
 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser.js')({ skipBoot: true });
const ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '加载器必须零坏脚本（skipBoot 才能跳过 boot.js）');
const E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore,
      PP = ST.svc.postpath, RNG = ST.svc.rng, C = ST.cfg.posts;

let checks = 0;
const errs = [];
function ok(cond, msg) { checks++; if (!cond) errs.push(msg); }

/* ---------- 座位矩阵：全部由引擎生成（postpath.candidate / sysCandidate）---------- */
const SEATS = [
  { tag: '县民政局长', line: 'mca', cand: { band: 'county', lv: 6, sys: 'gov', kind: 'chief', dept: '民政局', title: '局长' } },
  { tag: '市民政局长', line: 'mca', cand: { band: 'city', lv: 8, sys: 'gov', kind: 'chief', dept: '民政局', title: '局长' } },
  { tag: '部委司长', line: 'mca', cand: { band: 'central', lv: 8, sys: 'gov', kind: 'inner', dept: '民政部', title: '司长' } },
  { tag: '县长', line: 'gov', cand: { band: 'county', lv: 7, sys: 'gov', kind: 'chief', dept: '人民政府', title: '县长' } },
  { tag: '镇长', line: 'gov', cand: { band: 'town', lv: 4, sys: 'gov', kind: 'chief', dept: '人民政府', title: '镇长' } },
  { tag: '市纪委副书记', line: 'superv', sys: { band: 'city', lv: 6, sys: 'disc' } }
];

/* 把当月能办的件都办掉（真实玩家路径：ST.svc.gen.resolve） */
function clearMonth(s) {
  for (let pass = 0; pass < 40; pass++) {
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

/* 引擎生成一个落在指定座位上的玩家：入职就位 → 办结入职月 → 换到目标座位 */
function playerAtSeat(seed, seat) {
  const s = E.newRun(seed, { education: 'master' });
  ST.svc.entry.accept(s);
  const oldProfile = MC.profileForState(s).id;   /* 入职就位那一档的画像 */
  clearMonth(s);                       /* 入职月的旧座位事项先办结，避免占住当月箱位 */
  let post = null;
  if (seat.sys) {
    const row = C.sysPosts(seat.sys.band, seat.sys.lv).filter(r => r.sys === seat.sys.sys)[0];
    post = PP.sysCandidate(s, RNG.at(seed, 'seat-' + seat.tag),
      { band: seat.sys.band, lv: seat.sys.lv, entry: row });
  } else {
    post = PP.candidate(s, RNG.at(seed, 'seat-' + seat.tag), seat.cand);
  }
  ok(!!post, seat.tag + '：引擎必须生成得出候选岗位');
  s.post = post;
  s.lv = post.lv;                     /* 与任命落地同口径：职级随岗位走 */
  return { s: s, oldProfile: oldProfile };
}

function agendaItems(s) { return G.instances(s).filter(i => !i.briefing); }
function seedLineSet(s) {
  const out = {};
  agendaItems(s).forEach(i => { if (i.seedLine) out[i.seedLine] = (out[i.seedLine] || 0) + 1; });
  return out;
}
function dominantLine(s) {
  const c = seedLineSet(s);
  return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || null;
}
function uniq(a) { return [...new Set(a)].sort(); }

const SEEDS = [101, 202, 303, 404, 505];

SEEDS.forEach(seed => {
  const profiles = {};   /* 座位 → 画像 id */
  const lineSets = {};   /* 座位 → 清单条线集合 */
  const kinds = {};      /* 座位 → 来源集合 */
  const pools = {};      /* 座位 → 场景库池集合（seedId 前缀） */
  const cats = {};       /* 座位 → 分类集合 */
  const budgets = {};    /* 座位 → 亲办额度 */

  SEATS.forEach(seat => {
    const seatRun = playerAtSeat(seed, seat);
    const s = seatRun.s;
    const oldProfile = seatRun.oldProfile;
    E.nextMonth(s);                            /* 换座后的第一个月：议程按新画像重建 */

    const profile = MC.profileForState(s);
    profiles[seat.tag] = profile.id;
    lineSets[seat.tag] = uniq(agendaItems(s).map(i => i.seedLine).filter(Boolean));
    kinds[seat.tag] = uniq(agendaItems(s).map(i => i.inboxSourceKind));
    pools[seat.tag] = uniq(agendaItems(s).map(i => {
      const m = /^scene-(teams-county|teams-city|teams-province|teams-central|township|street|[a-z]+)-/.exec(i.seedId || '');
      return m ? m[1] : null;
    }).filter(Boolean));
    cats[seat.tag] = uniq(agendaItems(s).map(i => i.category));
    budgets[seat.tag] = s.monthEvents.attentionBudget;

    /* A（局部）：换座确实换了画像 */
    ok(profile.id !== oldProfile,
      seat.tag + '：换到新座位后画像必须变（仍是 ' + profile.id + '）');
    /* B：月清单按座位画像打标 */
    ok(s.monthEvents.profileId === profile.id,
      seat.tag + '：月清单 profileId（' + s.monthEvents.profileId + '）必须等于当月座位画像（' + profile.id + '）');
    /* C：主导条线随画像走 */
    ok(dominantLine(s) === seat.line,
      seat.tag + '：月清单主导条线应为 ' + seat.line + '，实为 ' + dominantLine(s));
    /* H：清单随座位画像刷新 —— 每件事项都属于当月画像，旧座位的事不进新清单 */
    ok(agendaItems(s).every(i => i.seatProfileId === profile.id),
      seat.tag + '：清单事项必须全属当月画像（' + profile.id + '）');
    /* H（续）：换座触发离任交接回访（旧座位事项移交继任者） */
    ok(cats[seat.tag].indexOf('handover') >= 0,
      seat.tag + '：换座当月应出现离任交接回访件（handover 类）');
    /* G：亲办额度随画像分化，且与画像额度同口径 */
    ok(budgets[seat.tag] === profile.attention,
      seat.tag + '：亲办额度（' + budgets[seat.tag] + '）必须等于画像额度（' + profile.attention + '）');
    ok(agendaItems(s).length > 0, seat.tag + '：当月清单不能空');

    /* I：同一画像跨月稳定 */
    for (let m = 0; m < 4; m++) {
      if (m > 0) E.nextMonth(s);
      const p = MC.profileForState(s);
      const dom = dominantLine(s);
      const budget = s.monthEvents.attentionBudget;
      ok(p.id === profile.id, seat.tag + '：第 ' + (m + 2) + ' 月画像不得漂移（' + p.id + ' ≠ ' + profile.id + '）');
      ok(dom === seat.line, seat.tag + '：第 ' + (m + 2) + ' 月主导条线不得漂移（' + dom + '）');
      ok(budget === profile.attention, seat.tag + '：第 ' + (m + 2) + ' 月亲办额度不得漂移');
      ok(agendaItems(s).length > 0, seat.tag + '：第 ' + (m + 2) + ' 月清单不能空');
      clearMonth(s);
    }
  });

  /* A：不同 band/line 的座位 → 画像 id 两两不同 */
  const ids = SEATS.map(x => profiles[x.tag]);
  ok(new Set(ids).size === ids.length,
    '不同座位必须产出不同画像（' + ids.join(' / ') + '）');

  /* D：条线分化 —— 不同画像的清单条线集合不同 */
  const mcaSeats = SEATS.filter(x => x.line === 'mca').map(x => x.tag);
  const govSeats = SEATS.filter(x => x.line === 'gov').map(x => x.tag);
  const supSeats = SEATS.filter(x => x.line === 'superv').map(x => x.tag);
  ok(mcaSeats.every(t => lineSets[t].every(l => l === 'mca')),
    '民政条线画像的清单只出 mca 条线：' + mcaSeats.map(t => t + '=[' + lineSets[t].join(',') + ']').join(' '));
  ok(govSeats.every(t => lineSets[t].every(l =>
      l === 'gov' || /^teams-|^township$|^street$/.test(l))),
    '政府班子画像只出 gov 与班子/属地联动条线：' + govSeats.map(t => t + '=[' + lineSets[t].join(',') + ']').join(' '));
  ok(supSeats.every(t => lineSets[t].every(l => l === 'superv')),
    '纪检条线画像的清单只出 superv 条线：' + supSeats.map(t => t + '=[' + lineSets[t].join(',') + ']').join(' '));
  ok(new Set(mcaSeats.concat(govSeats, supSeats).map(t => lineSets[t].join('+'))).size >= 3,
    '三类画像的清单条线集合必须互不相同');

  /* E：来源分化 —— 座位池接管（2026-12-25）：县长/镇长普通供给
   * 只出各自座位池场景件，会议走定额会议，旧班子/村社拼接停供；
   * 分化看池与原型，不再看旧来源名。 */
  ok(pools['县长'].join() === 'teams-county' && pools['镇长'].join() === 'township',
    '县长/镇长场景件只出各自座位池（县长=' + pools['县长'] + ' 镇长=' + pools['镇长'] + '）');
  ok(kinds['县长'].indexOf('quota-meeting') >= 0 &&
     kinds['镇长'].indexOf('quota-meeting') >= 0 &&
     kinds['县长'].indexOf('team-meeting') < 0 &&
     kinds['镇长'].indexOf('team-meeting') < 0,
    '班子会议走定额会议，旧 team-meeting 停供');
  /* 民政场景库接管（2026-12-23）：民政部司长与县民政局长普通供给
   * 都只出 scene-lib，旧状态驱动（含 state-central-state）停供。 */
  ok(kinds['部委司长'].indexOf('scene-lib') >= 0 &&
     kinds['县民政局长'].indexOf('scene-lib') >= 0 &&
     !kinds['部委司长'].some(k => /^(state-(?!slot)|fresh-seed|nonline-)/.test(k)) &&
     !kinds['县民政局长'].some(k => /^(state-(?!slot)|fresh-seed|nonline-)/.test(k)),
    '民政座位普通供给由场景库接管，旧状态/种子/非条线停供');
  ok(kinds['镇长'].indexOf('grassroots-cadre') < 0 &&
     kinds['县民政局长'].indexOf('grassroots-cadre') < 0 &&
     !kinds['镇长'].some(k => /^(state-(?!slot)|fresh-seed|nonline-)/.test(k)) &&
     !kinds['县长'].some(k => /^(state-(?!slot)|fresh-seed|nonline-)/.test(k)),
    '座位池接管后旧村社/状态/种子/非条线拼接对镇长县长停供');
  ok(new Set(SEATS.map(x => pools[x.tag].join('+') + '|' + kinds[x.tag].join('+'))).size >= 3,
    '不同画像的清单池/来源集合必须分化（当前 ' + SEATS.map(x => x.tag + '=[' + pools[x.tag].join(',') + '|' + kinds[x.tag].join(',') + ']').join(' | ') + '）');

  /* F：分类分化 —— 会议类只出现在班子/属地画像 */
  ok(cats['县长'].indexOf('meeting') >= 0, '县长画像的清单应有会议类事项');
  ok(cats['镇长'].indexOf('meeting') >= 0, '镇长画像的清单应有会议类事项');
  /* 定额（2026-12-25 wang）：部门负责人每月1次会议，班子2次。 */
  ok(cats['县民政局长'].indexOf('meeting') >= 0, '县民政局长每月有会议');
  ok(cats['市民政局长'].indexOf('meeting') >= 0, '市民政局长每月有会议');
  ok(cats['市纪委副书记'].indexOf('meeting') >= 0, '市纪委副书记每月有会议');
  /* 定额全办后各负责人座位都有会议+条线+状态+交接，分类集合
   * 不再分化（2026-12-28 词表化后纪委全称座位也正确接管）；
   * 分化由上方池/来源集合断言覆盖，此处只核分类齐全。 */
  ok(SEATS.every(x => cats[x.tag].indexOf('meeting') >= 0 &&
      cats[x.tag].indexOf('line') >= 0),
    '各画像清单分类应含会议与条线（当前 ' + SEATS.map(x => x.tag + '=[' + cats[x.tag].join(',') + ']').join(' | ') + '）');

  /* G：定额（2026-12-25 wang 纠正）：4+4只副国及以上，部委
   * 司长老规矩6+1总格7，与县局主官同。 */
  ok(budgets['部委司长'] === 7 && budgets['县民政局长'] === 7,
    '部委司长6+1总格7、县局主官6+1总格7（' + budgets['部委司长'] +
    ' vs ' + budgets['县民政局长'] + '）');
});

if (errs.length) {
  console.log('❌ ' + errs.length + ' 项不合格');
  errs.slice(0, 12).forEach(e => console.log('   - ' + e));
  process.exit(1);
}
console.log(checks + '/' + checks + ' PASS：' + SEEDS.length + ' 局 × ' + SEATS.length +
  ' 个引擎生成座位画像的月清单按条线/来源/分类分化，同一画像跨 4 个月稳定');
process.exit(0);
