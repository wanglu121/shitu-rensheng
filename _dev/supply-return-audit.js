'use strict';
/* 供给与回报真实展示审计：9岗位×6个月。
 * 策略与第8步后审计同口径：能亲自办选稳健项，注意力不足交办；
 * 科员/内设无副职时用座位成立的等价处置（交承办人/请主管定口径）。
 * 用法：node _dev/supply-return-audit.js [--json] */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;

const POSTS = [
  ['乡镇科员', { band: 'town', kind: 'staff', title: '科员', deptName: '青山镇人民政府', sys: 'gov', org: { top: '青山镇人民政府', band: 'town' } }],
  ['街道办主任', { band: 'county', kind: 'chief', title: '主任', deptName: '望岳街道办事处', sys: 'gov', platformType: 'street', org: { top: '望岳街道办事处', band: 'county' } }],
  ['县民政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县民政局', sys: 'gov', org: { top: '临湖县民政局', band: 'county' } }],
  ['县财政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县财政局', sys: 'gov', org: { top: '临湖县财政局', band: 'county' } }],
  ['县司法局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县司法局', sys: 'gov', org: { top: '临湖县司法局', band: 'county' } }],
  ['县长', { band: 'county', kind: 'chief', title: '县长', deptName: '临湖县人民政府', sys: 'gov', org: { top: '临湖县人民政府', band: 'county' } }],
  ['市财政局长', { band: 'city', kind: 'chief', title: '局长', deptName: '安平市财政局', sys: 'gov', org: { top: '安平市财政局', band: 'city' } }],
  ['省财政厅处长', { band: 'province', kind: 'inner', title: '处长', deptName: '河东省财政厅', sys: 'gov', org: { top: '河东省财政厅', mid: '预算处', band: 'province' } }],
  ['财政部处长', { band: 'central', kind: 'inner', title: '处长', deptName: '财政部', sys: 'gov', org: { top: '财政部', mid: '预算司', band: 'central' } }]
];
const MONTHS = Number(process.env.AUDIT_MONTHS || 6);
const DEPT_POSTS = new Set(['县民政局长', '县财政局长', '县司法局长', '市财政局长', '省财政厅处长', '财政部处长']);
const TERR_POSTS = new Set(['乡镇科员', '街道办主任', '县长']);
const DISPOSITION_PREFERENCE = ['delegate-deputy', 'assign-handler', 'escalate-supervisor', 'transfer-handler', 'delegate-community'];

function runPost(name, post) {
  const s = { seed: 20261218, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [], post: JSON.parse(JSON.stringify(post)) };
  MC.init(s); s.core2.month = 1;
  const rows = [], briefings = [];
  for (let month = 1; month <= MONTHS; month++) {
    ST.svc.gen.monthly(s);
    const initial = ST.svc.gen.instances(s);
    initial.filter(i => !i.briefing).forEach(i => rows.push({
      post: name, month, title: i.title, body: i.body, seedId: i.seedId, seedLine: i.seedLine,
      matterId: i.matterId, inboxSourceKind: i.inboxSourceKind, returnCount: i.returnCount || 0,
      crossLineRole: i.adapter && i.adapter.crossLineRole || null,
      coordinationRole: i.adapter && i.adapter.coordinationRole || null,
      personalOpts: i.personalOpts.map(o => o.text),
      dispositionOpts: i.dispositionOpts.map(o => o.text)
    }));
    const briefing = initial.find(i => i.briefing);
    if (briefing) briefings.push({ post: name, month, title: briefing.title, body: briefing.body });
    /* 逐件重取 instances，注意力余额与 done 状态随办理更新。 */
    for (let guard = 0; guard < 30; guard++) {
      const open = ST.svc.gen.instances(s).filter(i => !i.done);
      if (!open.length) break;
      const ins = open[0];
      let idx = -1;
      if (ins.briefing) idx = 0;
      else if (ins.personalAvailable) idx = ins.opts.findIndex(o => o.personal && o.decide === 'robust');
      if (idx < 0) {
        for (const action of DISPOSITION_PREFERENCE) {
          idx = ins.opts.findIndex(o => o.core2Disposition === action);
          if (idx >= 0) break;
        }
      }
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition);
      const rec = ST.svc.gen.resolve(s, ins.uid, idx);
      if (!rec) throw new Error(name + ' month ' + month + ' resolve failed: ' + ins.title);
    }
    if (month < MONTHS) {
      MC.advanceMonth(s.core2, s.seed);
      s.date.m += 1; if (s.date.m > 12) { s.date.m = 1; s.date.y += 1; }
    }
  }
  return { name, profile: MC.profileForState(s), rows, briefings, ledgers: Object.assign({}, s.core2.ledgers) };
}

const results = POSTS.map(([name, post]) => runPost(name, post));
const rows = results.flatMap(r => r.rows);
const briefings = results.flatMap(r => r.briefings);
const count = (list, fn) => list.filter(fn).length;
const pct = (n, d) => d ? Math.round(n / d * 1000) / 10 : 0;
const isReturn = r => r.returnCount > 0 || ['disposition-return', 'consequence'].includes(r.inboxSourceKind);

const optionGroups = {};
rows.forEach(r => { const k = r.personalOpts.join('|'); optionGroups[k] = (optionGroups[k] || 0) + 1; });
const groupCounts = Object.values(optionGroups);
const matterAppearances = {};
rows.forEach(r => { const k = r.post + '|' + r.matterId; matterAppearances[k] = (matterAppearances[k] || 0) + 1; });
const appearanceCounts = Object.values(matterAppearances);

const byPost = {};
results.forEach(r => {
  const list = r.rows;
  byPost[r.name] = {
    profile: r.profile.id, seat: r.profile.seat, line: r.profile.line,
    inbox: list.length,
    fresh: count(list, x => x.inboxSourceKind === 'fresh-seed'),
    returns: count(list, isReturn),
    returnPct: pct(count(list, isReturn), list.length),
    crossLineRole: count(list, x => !!x.crossLineRole),
    crossLinePct: pct(count(list, x => !!x.crossLineRole), list.length),
    coordination: count(list, x => !!x.coordinationRole),
    distinctMatters: new Set(list.map(x => x.matterId)).size,
    maxSameMatter: Math.max(0, ...list.map(x => matterAppearances[r.name + '|' + x.matterId])),
    titles: list.map(x => x.month + ':' + x.title), ledgers: r.ledgers
  };
});
const byMonth = {};
for (let m = 1; m <= MONTHS; m++) {
  const list = rows.filter(r => r.month === m);
  byMonth[m] = { inbox: list.length, fresh: count(list, r => r.inboxSourceKind === 'fresh-seed'),
    returns: count(list, isReturn), returnPct: pct(count(list, isReturn), list.length) };
}
const deptRows = rows.filter(r => DEPT_POSTS.has(r.post));
const terrRows = rows.filter(r => TERR_POSTS.has(r.post));
const finRows = rows.filter(r => ['县财政局长', '市财政局长', '省财政厅处长', '财政部处长'].includes(r.post));
const sharedFinSeeds = [...new Set(finRows.map(r => r.seedId))]
  .filter(id => new Set(finRows.filter(r => r.seedId === id).map(r => r.post)).size >= 2)
  .map(id => ({ seedId: id, displays: finRows.filter(r => r.seedId === id)
    .map(r => ({ post: r.post, title: r.title, body: r.body })) }));

const summary = {
  posts: results.length, months: MONTHS, inbox: rows.length, briefings: briefings.length,
  fresh: count(rows, r => r.inboxSourceKind === 'fresh-seed'),
  freshPct: pct(count(rows, r => r.inboxSourceKind === 'fresh-seed'), rows.length),
  dispositionReturns: count(rows, r => r.inboxSourceKind === 'disposition-return'),
  consequenceReturns: count(rows, r => r.inboxSourceKind === 'consequence'),
  returns: count(rows, isReturn), returnPct: pct(count(rows, isReturn), rows.length),
  months2to6: (() => { const l = rows.filter(r => r.month >= 2);
    return { inbox: l.length, fresh: count(l, r => r.inboxSourceKind === 'fresh-seed'),
      returns: count(l, isReturn), returnPct: pct(count(l, isReturn), l.length) }; })(),
  carryover: count(rows, r => r.inboxSourceKind === 'carryover'),
  projectNodes: count(rows, r => r.inboxSourceKind === 'project-node'),
  authorization: count(rows, r => r.inboxSourceKind === 'authorization'),
  distinctOptionGroups: groupCounts.length,
  repeatedOptionGroupDisplays: groupCounts.filter(n => n >= 3).reduce((a, b) => a + b, 0),
  repeatedOptionGroupPct: pct(groupCounts.filter(n => n >= 3).reduce((a, b) => a + b, 0), rows.length),
  maxOptionGroup: Math.max(0, ...groupCounts),
  sameMatterAtLeast4: appearanceCounts.filter(n => n >= 4).length,
  sameMatterAtLeast3: appearanceCounts.filter(n => n >= 3).length,
  maxSameMatter: Math.max(0, ...appearanceCounts),
  deptCrossLine: count(deptRows, r => !!r.crossLineRole),
  deptCrossLinePct: pct(count(deptRows, r => !!r.crossLineRole), deptRows.length),
  terrOtherLineNoFrame: count(terrRows, r => r.seedLine && r.seedLine !== 'gov' && !r.coordinationRole && !r.crossLineRole),
  terrCoordinationFramed: count(terrRows, r => !!r.coordinationRole),
  briefingMcaContamination: count(briefings, b => b.post !== '县民政局长' &&
    /本线项目：[^。]*(养老照护体系|救助精准化|社区治理规则)/.test(b.body)),
  briefingInternalWords: count(briefings, b => /auto-settled|anomaly-escalated|disposition-return|fresh-seed/.test(b.body)),
  invalidDispositionLabels: count(rows, r => ['乡镇科员', '省财政厅处长', '财政部处长'].includes(r.post) &&
    r.dispositionOpts.some(t => /交办副职|压给下级|压下级/.test(t))),
  completionArchetype: count(rows, r => /现在能算办完吗/.test(r.title + r.body)),
  abstractSubjects: count(rows, r => /有人|有关方面|承办环节|承办机构|合作双方/.test(r.body)),
  systemLanguage: count(rows, r => /他线事项进入|本座位只办|冲突：/.test(r.title + r.body)),
  byMonth, byPost, sharedFinSeeds,
  samples: {
    month1: rows.filter(r => r.month === 1).slice(0, 12),
    month6: rows.filter(r => r.month === 6).slice(0, 12),
    returns: rows.filter(isReturn).slice(0, 8),
    briefings: briefings.filter(b => [1, 6].includes(b.month)),
    carryover: rows.filter(r => r.inboxSourceKind === 'carryover').slice(0, 20),
    abstract: rows.filter(r => /有人|有关方面|承办环节|承办机构|合作双方/.test(r.body)).slice(0, 8),
    system: rows.filter(r => /他线事项进入|本座位只办|冲突：/.test(r.title + r.body)).slice(0, 8)
  }
};

if (process.argv.includes('--json')) console.log(JSON.stringify(summary, null, 2));
else {
  console.log(JSON.stringify(Object.assign({}, summary, { samples: undefined, sharedFinSeeds: undefined }), null, 2));
  console.log('\n共享财政seed:', JSON.stringify(sharedFinSeeds, null, 2));
  console.log('\n回报样本:', JSON.stringify(summary.samples.returns, null, 2));
  console.log('\n简报样本:', JSON.stringify(summary.samples.briefings, null, 2));
}
