'use strict';
/* 岗位含金量进政绩产出 + 中央法检参与供给验证（2026-12-20）。
 * 同线同种子只换 signal 对照一任政绩；36 线同 signal=level
 * 对照跨线差；中央法检 staff 座位项目办结后接参与轮次；
 * 框架词扫描覆盖法检参与项目节点与主官收件箱样本。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, MC = ST.svc.matterCore;
const FRAME = /本级主官|本线|本座位|决策门槛|候选人\d/;
const r1 = x => +x.toFixed(1);

/* 1. 同线一任：核心岗高一截、闲职低一截 */
const term = {};
for (const sig of ['reuse', 'train', 'level', 'edge']) {
  const r = MC.runLineTerm('mca', 'robust', 20261218, 36, sig);
  term[sig] = r1(r.ledgers.achievement);
  console.log('mca-term', sig, 'factor', r.postValueFactor, 'achievement', term[sig]);
  assert.strictEqual(r.postValueSignal, sig);
}
assert(term.reuse > term.train && term.train > term.level && term.level > term.edge);
assert(term.reuse / term.level > 1.15, '核心岗优势不明显 ' + term.reuse / term.level);
assert(term.edge / term.level < 0.8, '闲职劣势不明显 ' + term.edge / term.level);

/* 2. 36 线同含金量（level）跨线差不被含金量破坏 */
const LINES = ['mca','justice','fin','org','prop','polaff','superv','office','gov','govOffice','dev','tech','fsr','tax','tobacco','health','hrss','pub','culture','mem','housing','transport','agri','court','proc','cyber','edu','audit','water','united','policy','power','data','natres','mee','npc'];
const rows = LINES.map(line => {
  const r = MC.runLineTerm(line, 'robust', 20261218, 36, 'level');
  return { line, achievement: r1(r.ledgers.achievement) };
}).sort((a, b) => a.achievement - b.achievement);
const spread = rows[rows.length - 1].achievement / rows[0].achievement;
console.log('36-line same-signal level:', JSON.stringify(rows));
console.log('36-line spread', spread.toFixed(2),
  'min', rows[0].line, rows[0].achievement,
  'max', rows[rows.length - 1].line, rows[rows.length - 1].achievement,
  'median', rows[Math.floor(rows.length / 2)].achievement);
assert(spread < 2.1, '同含金量跨线差被破坏 ' + spread);

/* 3. 中央法检 staff：首轮项目全办结后接程序性参与轮次 */
let frameHits = 0;
for (const line of ['court', 'proc']) {
  const s = {}; MC.init(s); const core = s.core2; core.seed = 20261218;
  const profile = MC.seatProfileFor({ line, band: 'central', kind: 'clerk',
    scope: 'staff', sys: line === 'court' ? 'court' : 'procuratorate',
    title: '非领导干部', signal: 'reuse', core: 1 });
  core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
  MC.ensureLineProjects(core, profile);
  const first = core.projects.filter(p => p.line === line && p.band === 'central');
  assert.strictEqual(first.length, 3, line + ' 首轮项目数');
  assert(!first.some(p => p.participation), line + ' 首轮不应提前接参与轮');
  first.forEach(p => { p.status = 'operating'; p.completedMonth = 60; });
  core.month = 61;
  MC.ensureLineProjects(core, profile);
  const part = core.projects.filter(p => p.participation && p.line === line);
  assert.strictEqual(part.length, 2, line + ' 参与轮项目数 ' + part.length);
  assert(part.every(p => p.status === 'active' && p.responsibility <= 0.2));
  assert(part.every(p => /不干预个案|不替代/.test(p.nodeActions.join(''))),
    line + ' 参与项目未守程序边界');
  console.log(line, 'participation', part.map(p => p.name + '@' + p.responsibility).join('；'));
  part.forEach(p => { p.status = 'operating'; p.completedMonth = 120; });
  core.month = 121;
  MC.ensureLineProjects(core, profile);
  const part2 = core.projects.filter(p => p.participation && p.line === line);
  assert.strictEqual(part2.length, 4, line + ' 第二参与轮未接续');
  assert(part2.some(p => p.participationGeneration === 3 && p.status === 'active'));
  console.log(line, 'participation generations',
    [...new Set(part2.map(p => p.participationGeneration))].join(','));
  /* 参与项目节点事项文本框架词扫描 */
  const active = part2.filter(p => p.status === 'active')[0];
  MC.ensureProjectMatters(core);
  const node = MC.createProjectNode(core, active, 'milestone-25', '到达25%关键节点');
  const text = node.title + node.body + MC.optionsForMatter(node).map(o => o.label).join('');
  frameHits += FRAME.test(text) ? 1 : 0;
  console.log(line, 'node sample:', node.title);
}

/* 4. signal 落地与身份透传 */
assert.strictEqual(MC.postValueSignal({ signal: 'reuse' }), 'reuse');
assert.strictEqual(MC.postValueSignal({ idle: true, signal: 'reuse' }), 'edge');
assert.strictEqual(MC.postValueSignal({ line: 'dev', core: 1 }), 'reuse');
assert.strictEqual(MC.postValueSignal({ line: 'policy', core: 0.25 }), 'level');
assert.strictEqual(MC.postValueSignal({ line: 'party-lead', scope: 'committee' }), 'reuse');
console.log('frameHits', frameHits);
assert.strictEqual(frameHits, 0);
console.log('ALL OK');
