'use strict';
/* 残留清理验证（2026-12-20）：会议选项尾巴/NPC行动形态/生成锚点/
 * aggressive量级/框架词/30件原文。seed 20261218，robust 为主。 */
const assert = require('assert');
const loaded = require('./_loadall')();
const MC = loaded.svc.matterCore;
const SEED = 20261218;
const FRAME = /本级主官|本线|本座位|决策门槛|候选人\d/;
function capture(input, months, strategy) {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED;
  const profile = MC.seatProfileFor(input);
  core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
  const rows = [];
  for (let i = 0; i < months; i++) {
    MC.buildAgenda(core, profile).forEach(m => rows.push({
      month: core.month, title: m.title, body: m.body,
      options: MC.optionsForMatter(m).map(o => o.label),
      npc: m.stateDriven && m.stateDriven.npc ? m.stateDriven.npc.action : null,
      trigger: m.stateDriven ? m.stateDriven.trigger : null,
      five: m.stateDriven ? {
        actor: (m.actors[0] && m.actors[0].name) || '',
        object: (m.context && m.context.object) || '',
        sticking: (m.context && m.context.sticking) || '',
        whyNow: m.stateDriven.whyNow || '',
        consequence: m.stateDriven.consequence || '',
        options: MC.optionsForMatter(m).length } : null }));
    MC.handleInboxMonth(core, strategy || 'robust', null);
    MC.advanceMonth(core, core.seed);
  }
  return { core, rows };
}
const CHIEFS = {
  countySec: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' },
  chairman: { line: 'party-lead', band: 'central', kind: 'chief', scope: 'committee', sys: 'party', title: '中央委员会主席' },
  premier: { line: 'gov', band: 'central', kind: 'chief', scope: 'government', sys: 'gov', title: '政议局常委兼总理' },
  townSec: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' },
  citySec: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委书记' },
  provSec: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委书记' }
};
const npcAll = {}, samples30 = [];
let frameHits = 0;
for (const [k, input] of Object.entries(CHIEFS)) {
  const { rows } = capture(input, 60);
  const meet = rows.filter(r => /会议：/.test(r.title));
  const optCount = {};
  meet.forEach(r => r.options.forEach(o => optCount[o] = (optCount[o] || 0) + 1));
  const top = Object.entries(optCount).sort((a, b) => b[1] - a[1])[0];
  const npc = {};
  rows.forEach(r => { if (r.npc) { npc[r.npc] = (npc[r.npc] || 0) + 1; npcAll[r.npc] = (npcAll[r.npc] || 0) + 1; } });
  frameHits += rows.filter(r => FRAME.test(r.title + r.body + r.options.join(''))).length;
  console.log(k, 'meetings', meet.length, 'topMeetingOpt', JSON.stringify(top), 'npc', JSON.stringify(npc));
  assert(top[1] <= 25, k + ' 会议选项最高频仍过高 ' + top[1]);
}
/* 座位池接管（2026-12-25）后班子主官与高配普通供给只出
 * 场景件（高配下级主官主池+上级班子兼职池），状态驱动 NPC
 * 行动形态在保留旧供给的中央非四原型席位上验。 */
for (const input of [
  { line: 'org', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '中央组织部长' },
  { line: 'prop', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '中央宣传部长' },
  { line: 'united', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '中央统战部长' },
  { line: 'court', band: 'central', kind: 'chief', scope: 'department', sys: 'court', title: '最高人民法院院长' },
  { line: 'npc', band: 'central', kind: 'deputy', scope: 'department', sys: 'peoplecongress', title: '全国民大常委会副主任' }
]) {
  /* 不同处置策略改变班子关系账，NPC 形态随关系分化（放风/串联/
   * 撂挑子只在关系恶化时出现），四策略都跑才验得全形态。 */
  for (const strat of ['robust', 'aggressive', 'harmonious', 'delay']) {
    capture(input, 60, strat).rows.forEach(r => {
      if (r.npc) npcAll[r.npc] = (npcAll[r.npc] || 0) + 1;
    });
  }
}
console.log('NPC forms total', JSON.stringify(npcAll), 'kinds', Object.keys(npcAll).length);
assert(Object.keys(npcAll).length >= 8, 'NPC行动形态不足8种');
// aggressive 量级
for (const strat of ['robust', 'aggressive', 'harmonious', 'delay']) {
  const { core } = capture({ line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '县民政局长' }, 36, strat);
  console.log('mca', strat, 'achievement', core.ledgers.achievement.toFixed(1));
  if (strat === 'aggressive') {
    assert(core.ledgers.achievement > -25 && core.ledgers.achievement < 0,
      'aggressive量级不在目标区间 ' + core.ledgers.achievement);
  }
}
// 语法锚点：8线抽样标题后缀频次 + 30件原文
const suffix = {}; let gram = 0;
for (const line of ['mca', 'fin', 'org', 'health', 'transport', 'natres', 'edu', 'court']) {
  const { rows } = capture({ line, band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '局长' }, 36);
  rows.filter(r => r.trigger === 'grammar').forEach(r => {
    gram++; const suf = r.title.split('：').pop();
    suffix[suf] = (suffix[suf] || 0) + 1;
    if (samples30.length < 30 && r.five && samples30.every(x => x.title !== r.title))
      samples30.push(r);
  });
  frameHits += rows.filter(r => FRAME.test(r.title + r.body + r.options.join(''))).length;
}
const topSuffix = Object.entries(suffix).sort((a, b) => b[1] - a[1]).slice(0, 5);
console.log('grammar total', gram, 'topSuffix', JSON.stringify(topSuffix));
assert(topSuffix[0][1] < 45, '锚点后缀最高频仍过高 ' + topSuffix[0][1]);
const fiveOk = samples30.filter(r => r.five && r.five.actor && r.five.object &&
  r.five.sticking && r.five.whyNow && r.five.consequence && r.five.options >= 4).length;
console.log('samples30', samples30.length, 'fiveOk', fiveOk, 'frameHits', frameHits);
samples30.forEach((r, i) => console.log((i + 1) + '. ' + r.title + '\n   ' + r.body +
  '\n   选项：' + r.options.join('；')));
assert(samples30.length === 30 && fiveOk === 30);
assert(frameHits === 0);
console.log('ALL OK');
