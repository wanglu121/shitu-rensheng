'use strict';
/* 班子层一期验收：县委书记/县长60个月、常委与副县长36个月、
 * 四策略分叉、会前沟通vs硬推、市级抽样。用法：
 * node _dev/leadership-layer-validation.js > /tmp/leadership.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const INPUTS = {
  secretary: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' },
  head: { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长' },
  deputySec: { line: 'party-lead', band: 'county', kind: 'deputy', scope: 'committee', sys: 'party', title: '县委副书记' },
  org: { line: 'org', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '县委组织部部长', standing: true },
  exec: { line: 'gov', band: 'county', kind: 'exec', scope: 'government', sys: 'gov', title: '常务副县长', standing: true },
  superv: { line: 'superv', band: 'county', kind: 'chief', scope: 'department', sys: 'disc', title: '县纪委书记', standing: true },
  vice: { line: 'gov', band: 'county', kind: 'deputy', scope: 'government', sys: 'gov', title: '副县长' },
  citySecretary: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委书记' },
  cityHead: { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov', title: '市长' },
  townSecretary: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' },
  townHead: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'gov', title: '镇长', territorial: true, platformType: 'township' },
  townVice: { line: 'gov', band: 'town', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '副镇长', territorial: true, platformType: 'township' },
  streetSecretary: { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial', sys: 'party', title: '街道工委书记', territorial: true, platformType: 'street' },
  streetHead: 'street-director',
  streetVice: { line: 'gov', band: 'county', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '街道副主任', territorial: true, platformType: 'street' }
};
function run(input, strategy, months) {
  const r = MC.runLeadershipTerm(input, strategy, SEED, months);
  const core = r.core;
  const shown = core.matters.filter(m => m.inboxMonth);
  const framework = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
  let frameworkHits = 0, bodyLen = [], optLen = [], skeletons = {};
  shown.forEach(m => {
    const text = m.title + m.body + (m.options || []).map(o => o.label).join('');
    if (framework.test(text)) frameworkHits += 1;
    bodyLen.push((m.body || '').length);
    (m.options || []).forEach(o => optLen.push(o.label.length));
    const key = (m.options || []).map(o => o.label.replace(/[0-9一二三四五六七八九十]+/g, '#')).join('|');
    skeletons[key] = (skeletons[key] || 0) + 1;
  });
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0;
  const topSkeleton = Math.max(0, ...Object.values(skeletons));
  delete r.core;
  return Object.assign(r, {
    frameworkHits, bodyAvg: avg(bodyLen), optionAvg: avg(optLen),
    skeletonKinds: Object.keys(skeletons).length,
    topSkeletonShare: shown.length ? Math.round(topSkeleton / shown.length * 1000) / 10 : 0,
    returnShare: r.inboxTotal ? Math.round(r.returns / r.inboxTotal * 1000) / 10 : 0,
    achievement: Math.round(r.ledgers.achievement * 10) / 10
  });
}
const out = { seed: SEED, seats: {}, strategies: {}, meetingExperiment: null, city: {}, town: {}, street: {}, townStrategies: {}, streetStrategies: {} };
['secretary', 'head'].forEach(k => { out.seats[k] = run(INPUTS[k], 'robust', 60); });
['deputySec', 'org', 'exec', 'superv', 'vice'].forEach(k => { out.seats[k] = run(INPUTS[k], 'robust', 36); });
['secretary', 'head'].forEach(k => {
  out.strategies[k] = {};
  ['robust', 'harmonious', 'aggressive', 'delay'].forEach(s => {
    const r = run(INPUTS[k], s, 60);
    out.strategies[k][s] = { achievement: r.achievement, ledgers: r.ledgers,
      meetings: r.meetings, meetingOutcomes: r.meetingOutcomes, inboxTotal: r.inboxTotal,
      projects: r.projects, relations: r.members.filter(m => !m.isPlayer)
        .map(m => m.title + ':' + m.relation + '/' + m.stance) };
  });
});
/* 会前沟通 vs 硬推：同一议题、同一班子、关系清零后对比。 */
(function () {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
  const profile = MC.seatProfileFor(INPUTS.secretary);
  core.seatProfileId = profile.id; core.seatProfile = profile;
  MC.ensureTeam(core, profile);
  core.team.members.forEach(m => { m.relation = -6; });
  const topic = { key: 'exp-park', title: '产业园二期上马', domain: 'project',
    meeting: 'party', risk: 70, quality: -0.3, proposerRole: 'head' };
  out.meetingExperiment = {};
  ['robust', 'harmonious', 'aggressive', 'delay'].forEach(neg => {
    const v = MC.teamVote(core, profile, topic, neg);
    out.meetingExperiment[neg] = { outcome: v.outcome, counts: v.counts,
      votes: v.votes.map(x => x.title + x.name + ':' + x.position + '(' + x.score + ')') };
  });
})();
['citySecretary', 'cityHead'].forEach(k => { out.city[k] = run(INPUTS[k], 'robust', 12); });
['townSecretary', 'townHead'].forEach(k => { out.town[k] = run(INPUTS[k], 'robust', 60); });
out.town.townVice = run(INPUTS.townVice, 'robust', 36);
['streetSecretary', 'streetHead'].forEach(k => { out.street[k] = run(INPUTS[k], 'robust', 60); });
out.street.streetVice = run(INPUTS.streetVice, 'robust', 36);
[['townSecretary', 'townStrategies'], ['townHead', 'townStrategies'],
 ['streetSecretary', 'streetStrategies'], ['streetHead', 'streetStrategies']].forEach(([k, bucket]) => {
  out[bucket][k] = {};
  ['robust', 'harmonious', 'aggressive', 'delay'].forEach(st => {
    const r = run(INPUTS[k], st, 60);
    out[bucket][k][st] = { achievement: r.achievement, ledgers: r.ledgers,
      meetings: r.meetings, meetingOutcomes: r.meetingOutcomes, inboxTotal: r.inboxTotal,
      projects: r.projects };
  });
});
console.log(JSON.stringify(out, null, 1));
