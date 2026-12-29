'use strict';
/* _dev/seat-seed-gate-test.js —— 事件问题子集C回归（2026-12-29）
 * 1. 座位错配：同月换座位（科员→县长）旧座位股级件/回报件/必办
 *    不进班子议程（purge 豁免限本座位 + buildAgenda 座位门）。
 * 2. 简报命名：同月换座位简报按新座位机关改名，已阅知重开。
 * 3. 跨局复读：core.seed 必须与 s.seed 同源（此前恒 undefined，
 *    供给派生全走固定兜底，三 seed 同月同件同人名同数字）。
 * 用法：node _dev/seat-seed-gate-test.js
 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser.js')({ skipBoot: true });
const ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '加载器必须零坏脚本');
const E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore,
      PP = ST.svc.postpath, RNG = ST.svc.rng;

let checks = 0;
function ok(cond, msg) { checks++; assert.ok(cond, msg); }

function toCountyChief(s, seed) {
  const post = PP.candidate(s, RNG.at(seed, 'seat-县长'),
    { band: 'county', lv: 7, sys: 'gov', kind: 'chief', dept: '人民政府', title: '县长' });
  assert.ok(post, '县长岗位须生成得出');
  s.post = post; s.lv = post.lv;
  return post;
}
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

/* ---- 1+2: 同月换座位 ---- */
for (const seed of [111, 222, 333]) {
  const s = E.newRun(seed, { education: 'master' });
  ST.svc.entry.accept(s);
  ok(s.core2.seed === (seed >>> 0),
    'core.seed 须与 s.seed 同源，实际 ' + s.core2.seed);
  const staffProfileId = MC.profileForState(s).id;
  clearMonth(s); /* 入职月科员件办结（回报/必办残留同月生成） */
  /* 合成旧座位回报件+必办件：purge 豁免类型，同月换座位不得漏进 */
  const core = s.core2;
  const fakeReturn = MC.createMatter(core, {
    seedId: 'fake-staff-return-' + seed, title: '财务股的活回报',
    body: '拟方案报股长审定。', source: 'disposition-return',
    channel: 'scene-lib', kind: 'matter', status: 'inbox',
    seatProfileId: staffProfileId, returnCount: 1,
    options: [{ label: '阅知', strategy: 'robust', effects: { perf: 80 } }]
  });
  fakeReturn.inboxSourceKind = 'disposition-return';
  fakeReturn.handling = { action: 'delegate', returnMonth: core.month };
  const fakeRequired = MC.createMatter(core, {
    seedId: 'fake-staff-required-' + seed, title: '股级必办件',
    body: '报股长定。', source: 'scene-lib', channel: 'scene-lib',
    kind: 'matter', status: 'inbox', seatProfileId: staffProfileId,
    required: true,
    options: [{ label: '定案', strategy: 'robust', effects: { perf: 80 } }]
  });
  toCountyChief(s, seed);
  const items = G.instances(s);
  const profile = MC.profileForState(s);
  const briefing = items.filter(i => i.briefing)[0];
  ok(briefing && /人民政府运行简报$/.test(briefing.title),
    '县长第1月简报须按县政府命名，实际 ' + (briefing && briefing.title));
  ok(!items.some(i => i.matterId === fakeReturn.id),
    '旧座位股级回报件不得进县长议程');
  ok(!items.some(i => i.matterId === fakeRequired.id),
    '旧座位必办件不得进县长议程');
  ok(fakeReturn.status === 'closed' && fakeRequired.status === 'closed',
    '旧座位残留件须移交继任者结案');
  for (const ins of items) {
    if (ins.briefing || !ins.matterId) continue;
    const m = MC.findMatter(core, ins.matterId);
    ok(!m.seatProfileId || m.seatProfileId === profile.id ||
       m.channel === 'handover',
      '议程件座位须对口：' + ins.title + ' seat=' + m.seatProfileId +
      ' profile=' + profile.id);
    ok(!/报股长|我在财务股|财务股的活/.test(ins.title + ins.body),
      '县长议程不得出现股级科员视角：' + ins.title);
  }
}

/* ---- 2b: 简报已阅知后同月换座位 ---- */
{
  const s = E.newRun(444, { education: 'master' });
  ST.svc.entry.accept(s);
  const b0 = G.instances(s).filter(i => i.briefing)[0];
  const optIdx = b0.opts.findIndex(o => o.personal);
  G.resolve(s, b0.uid, optIdx); /* 阅知旧座位简报 */
  toCountyChief(s, 444);
  const b1 = G.instances(s).filter(i => i.briefing)[0];
  ok(/人民政府运行简报$/.test(b1.title),
    '阅知后换座位简报仍须改名，实际 ' + b1.title);
  ok(!b1.done, '新座位简报须重开未阅');
}

/* ---- 3: 跨局派生不同 ---- */
{
  const titleSets = [1001, 2002, 3003].map(seed => {
    const s = E.newRun(seed, { education: 'master' });
    ST.svc.entry.accept(s);
    toCountyChief(s, seed);
    return G.instances(s).filter(i => !i.briefing)
      .map(i => i.title).sort().join('|');
  });
  ok(new Set(titleSets).size > 1,
    '三 seed 同座位第1月议程不得逐字相同');
  /* fillScene 人名/数字派生随局种子变 */
  const scene = ['窗口办件回访', '{人名}等了{数字}个小时，风险账{数字}。',
    [['扩窗口', '办结。'], ['预约分流', '办结。'],
     ['延时服务', '办结。'], ['暂缓', '拖延。']],
    '触发', '效应'];
  const fills = [1001, 2002, 3003].map(seed => {
    const s = E.newRun(seed, { education: 'master' });
    ST.svc.entry.accept(s);
    toCountyChief(s, seed);
    const profile = MC.profileForState(s);
    return MC.fillScene(s.core2, profile, { line: 'gov', key: 'gov-chief' },
      scene, 'state-revisit-team-1', s).body;
  });
  ok(new Set(fills).size > 1,
    'fillScene 人名/数字须随局种子不同：' + fills.join(' / '));
}

console.log('seat-seed-gate-test: ' + checks + ' checks passed');
