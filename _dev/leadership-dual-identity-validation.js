'use strict';
/* 双重身份验收：县双重座位36月、乡镇/街道36月、书记县长镇书记镇长60月、
 * 身份切换、36线与9岗位不回退。用法：
 * node _dev/leadership-dual-identity-validation.js > /tmp/dual.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const INPUTS = {
  org: { line: 'org', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '县委组织部部长', standing: true },
  prop: { line: 'prop', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '县委宣传部部长', standing: true },
  superv: { line: 'superv', band: 'county', kind: 'chief', scope: 'department', sys: 'disc', title: '县纪委书记', standing: true },
  exec: { line: 'gov', band: 'county', kind: 'exec', scope: 'government', sys: 'gov', title: '常务副县长', standing: true },
  govOffice: { line: 'govOffice', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '县政府办公室主任' },
  office: { line: 'office', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '县委办公室主任' },
  deputySec: { line: 'party-lead', band: 'county', kind: 'deputy', scope: 'committee', sys: 'party', title: '县委副书记', standing: true },
  united: { line: 'united', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '县委统战部部长', standing: true },
  policeVice: { line: 'pub', band: 'county', kind: 'chief', scope: 'department', sys: 'police', title: '副县长兼县公安局局长', hats: ['副县长'] },
  viceAgri: { line: 'gov', band: 'county', kind: 'deputy', scope: 'government', sys: 'gov', title: '副县长', areas: ['农业农村', '水利'] },
  townOrg: { line: 'gov', band: 'town', kind: 'deputy', scope: 'territorial', sys: 'party', title: '组织委员兼宣传委员', territorial: true, platformType: 'township' },
  townVice: { line: 'gov', band: 'town', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '副镇长', territorial: true, platformType: 'township', areas: ['经济发展办公室', '农业农村服务中心'] },
  streetVice: { line: 'gov', band: 'county', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '街道副主任', territorial: true, platformType: 'street', areas: ['民政救助初审', '社区与网格'] },
  secretary: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' },
  head: { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长' },
  townSecretary: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' },
  townHead: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'gov', title: '镇长', territorial: true, platformType: 'township' }
};
function summarize(r) {
  const core = r.core;
  const shown = core.matters.filter(m => m.inboxMonth);
  const framework = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
  let frameworkHits = 0;
  const bodyLen = [], optLen = [];
  shown.forEach(m => {
    const text = m.title + m.body + (m.options || []).map(o => o.label).join('');
    if (framework.test(text)) frameworkHits += 1;
    bodyLen.push((m.body || '').length);
    (m.options || []).forEach(o => optLen.push(o.label.length));
  });
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0;
  const pct = n => r.inboxTotal ? Math.round(n / r.inboxTotal * 1000) / 10 : 0;
  delete r.core;
  return Object.assign(r, {
    frameworkHits, bodyAvg: avg(bodyLen), optionAvg: avg(optLen),
    identityShare: { line: pct(r.identityCounts.line), team: pct(r.identityCounts.team), cross: pct(r.identityCounts.cross) },
    returnShare: pct(r.returns),
    achievement: Math.round(r.ledgers.achievement * 10) / 10
  });
}
function run(input, strategy, months) {
  return summarize(MC.runLeadershipTerm(input, strategy, SEED, months));
}
const out = { seed: SEED, countyDual: {}, grassrootsDual: {}, chiefs: {}, strategies: {}, switchScenario: null, lines: null, ninePosts: null };
['org', 'prop', 'superv', 'exec', 'govOffice', 'office', 'deputySec', 'united', 'policeVice', 'viceAgri']
  .forEach(k => { out.countyDual[k] = run(INPUTS[k], 'robust', 36); });
['townOrg', 'townVice', 'streetVice'].forEach(k => { out.grassrootsDual[k] = run(INPUTS[k], 'robust', 36); });
['secretary', 'head', 'townSecretary', 'townHead'].forEach(k => { out.chiefs[k] = run(INPUTS[k], 'robust', 60); });
['robust', 'harmonious', 'aggressive', 'delay'].forEach(s => {
  const r = run(INPUTS.org, s, 36);
  out.strategies[s] = { achievement: r.achievement, achievementByAccount: r.achievementByAccount,
    identityCounts: r.identityCounts, ledgers: r.ledgers, meetingOutcomes: r.meetingOutcomes };
});
/* 身份切换：组织部部长未入常18月 -> 入常兼部长18月。 */
(function () {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
  const plain = MC.seatProfileFor(Object.assign({}, INPUTS.org, { standing: false }));
  const standing = MC.seatProfileFor(INPUTS.org);
  const phases = { plain: { line: 0, team: 0, cross: 0, total: 0 }, standing: { line: 0, team: 0, cross: 0, total: 0 } };
  for (let m = 1; m <= 36; m++) {
    const profile = m <= 18 ? plain : standing;
    const agenda = MC.buildAgenda(core, profile);
    const bucket = m <= 18 ? phases.plain : phases.standing;
    agenda.forEach(x => { bucket[MC.identityClassOf(core, x)] += 1; bucket.total += 1; });
    MC.handleInboxMonth(core, 'robust', null);
    if (m < 36) MC.advanceMonth(core, SEED);
  }
  out.switchScenario = { phases, playerRole: core.team && core.team.playerRole,
    achievement: Math.round(core.ledgers.achievement * 10) / 10 };
})();
/* 36线与9岗位不回退：真实岗位路径（gen.monthly）县主官36月、9岗位6月。
 * 注意口径：组织/宣传/纪检/统战/政法/两办/公安县主官本身是双重身份座位，
 * 收件箱按3/2/1混合，条线专属占比与纯条线主官不可直接比；政府综合线
 * 主官即县长，同样单独标注。 */
const LINES = {
  mca:{name:'民政',chief:'局长',sys:'gov',county:'临湖县民政局'},
  justice:{name:'司法',chief:'局长',sys:'gov',county:'临湖县司法局'},
  fin:{name:'财政',chief:'局长',sys:'gov',county:'临湖县财政局'},
  org:{name:'组织部',chief:'部长',sys:'party',county:'临湖县委组织部'},
  prop:{name:'宣传部',chief:'部长',sys:'party',county:'临湖县委宣传部'},
  polaff:{name:'政法委员会',chief:'书记',sys:'party',county:'临湖县委政法委员会'},
  superv:{name:'纪律委员会/监察院',chief:'书记',sys:'disc',county:'临湖县纪律检查委员会'},
  office:{name:'委员会办公厅（室）',chief:'主任',sys:'party',county:'临湖县委员会办公室'},
  gov:{name:'政府综合',chief:'县长',sys:'gov',county:'临湖县人民政府'},
  govOffice:{name:'政府办公厅（室）',chief:'主任',sys:'gov',county:'临湖县人民政府办公室'},
  dev:{name:'发展改革',chief:'主任',sys:'gov',county:'临湖县发展改革委员会'},
  tech:{name:'技术发展',chief:'局长',sys:'gov',county:'临湖县技术发展局'},
  fsr:{name:'金融资产监督管理',chief:'局长',sys:'gov',county:'临湖县金融资产监督管理局'},
  tax:{name:'税务',chief:'局长',sys:'gov',county:'临湖县税务局'},
  tobacco:{name:'烟草专卖',chief:'局长',sys:'gov',county:'临湖县烟草专卖局'},
  health:{name:'卫生健康',chief:'主任',sys:'gov',county:'临湖县卫生健康委员会'},
  hrss:{name:'人力资源和社会保障',chief:'局长',sys:'gov',county:'临湖县人力资源和社会保障局'},
  pub:{name:'公安',chief:'局长',sys:'police',county:'临湖县公安局'},
  culture:{name:'文化和旅游',chief:'局长',sys:'gov',county:'临湖县文化和旅游局'},
  mem:{name:'应急管理',chief:'局长',sys:'gov',county:'临湖县应急管理局'},
  housing:{name:'住房和城乡建设',chief:'局长',sys:'gov',county:'临湖县住房和城乡建设局'},
  transport:{name:'交通运输',chief:'局长',sys:'gov',county:'临湖县交通运输局'},
  agri:{name:'农业农村',chief:'局长',sys:'gov',county:'临湖县农业农村局'},
  court:{name:'法院',chief:'院长',sys:'court',county:'临湖县人民法院'},
  proc:{name:'检察院',chief:'检察长',sys:'procuratorate',county:'临湖县人民检察院'},
  cyber:{name:'网信',chief:'主任',sys:'party',county:'临湖县委网信办'},
  edu:{name:'教育和体育',chief:'局长',sys:'gov',county:'临湖县教育和体育局'},
  audit:{name:'审计',chief:'局长',sys:'gov',county:'临湖县审计局'},
  water:{name:'水利',chief:'局长',sys:'gov',county:'临湖县水利局'},
  united:{name:'统一战线工作部',chief:'部长',sys:'party',county:'临湖县委统一战线工作部'},
  policy:{name:'政策研究室',chief:'主任',sys:'party',county:'临湖县委政策研究室'},
  power:{name:'电网',chief:'经理',sys:'gov',county:'临湖县供电公司'},
  data:{name:'数据统计',chief:'局长',sys:'gov',county:'临湖县数据统计局'},
  natres:{name:'自然资源',chief:'局长',sys:'gov',county:'临湖县自然资源局'},
  mee:{name:'生态环境',chief:'局长',sys:'gov',county:'临湖县生态环境局'},
  npc:{name:'民众代表大会',chief:'主任',sys:'peoplecongress',county:'临湖县民众代表大会常务委员会'}
};
const NINE = [
  ['乡镇科员',{band:'town',kind:'staff',title:'科员',deptName:'青山镇人民政府',sys:'gov',org:{top:'青山镇人民政府',band:'town'}}],
  ['街道办主任',{band:'county',kind:'chief',title:'主任',deptName:'望岳街道办事处',sys:'gov',platformType:'street',org:{top:'望岳街道办事处',band:'county'}}],
  ['县民政局长',{band:'county',kind:'chief',title:'局长',deptName:'临湖县民政局',sys:'gov',org:{top:'临湖县民政局',band:'county'}}],
  ['县财政局长',{band:'county',kind:'chief',title:'局长',deptName:'临湖县财政局',sys:'gov',org:{top:'临湖县财政局',band:'county'}}],
  ['县司法局长',{band:'county',kind:'chief',title:'局长',deptName:'临湖县司法局',sys:'gov',org:{top:'临湖县司法局',band:'county'}}],
  ['县长',{band:'county',kind:'chief',title:'县长',deptName:'临湖县人民政府',sys:'gov',org:{top:'临湖县人民政府',band:'county'}}],
  ['市财政局长',{band:'city',kind:'chief',title:'局长',deptName:'安平市财政局',sys:'gov',org:{top:'安平市财政局',band:'city'}}],
  ['省财政厅处长',{band:'province',kind:'inner',title:'处长',deptName:'河东省财政厅',sys:'gov',org:{top:'河东省财政厅',mid:'预算处',band:'province'}}],
  ['财政部处长',{band:'central',kind:'inner',title:'处长',deptName:'财政部',sys:'gov',org:{top:'财政部',mid:'预算司',band:'central'}}]
];
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function runPost(name, post, months) {
  const s = { seed: SEED, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [], post: JSON.parse(JSON.stringify(post)) };
  MC.init(s); s.core2.month = 1;
  const rows = [], briefings = [];
  for (let month = 1; month <= months; month++) {
    ST.svc.gen.monthly(s);
    const initial = ST.svc.gen.instances(s);
    initial.filter(i => !i.briefing).forEach(i => rows.push({ post: name, month, title: i.title,
      seedId: i.seedId, seedLine: i.seedLine, inboxSourceKind: i.inboxSourceKind,
      returnCount: i.returnCount || 0,
      crossLineRole: i.adapter && i.adapter.crossLineRole || null,
      coordinationRole: i.adapter && i.adapter.coordinationRole || null }));
    const briefing = initial.find(i => i.briefing);
    if (briefing) briefings.push({ post: name, month, title: briefing.title, body: briefing.body });
    for (let guard = 0; guard < 30; guard++) {
      const open = ST.svc.gen.instances(s).filter(i => !i.done);
      if (!open.length) break;
      const ins = open[0]; let idx = -1;
      if (ins.briefing) idx = 0;
      else if (ins.personalAvailable) idx = ins.opts.findIndex(o => o.personal && o.decide === 'robust');
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition === 'delegate-deputy');
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition);
      if (idx < 0) idx = ins.opts.findIndex(o => o.available !== false);
      const rec = ST.svc.gen.resolve(s, ins.uid, idx);
      if (!rec) throw new Error(name + ' month ' + month + ' resolve failed ' + ins.title);
    }
    if (month < months) { MC.advanceMonth(s.core2, s.seed); s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; } }
  }
  return { name, profile: MC.profileForState(s), rows, briefings,
    ledgers: Object.assign({}, s.core2.ledgers) };
}
const isReturn = x => x.returnCount > 0 || ['disposition-return', 'consequence'].includes(x.inboxSourceKind);
(function () {
  const rows = Object.keys(LINES).map(line => {
    const c = LINES[line];
    const post = { band: 'county', kind: 'chief', title: c.chief, deptName: c.county, sys: c.sys, org: { top: c.county, band: 'county' } };
    const r = runPost('县' + c.name + c.chief, post, 36);
    const curatedIds = new Set(MC.lineMatters(line).map(m => m.id));
    const dual = MC.dualIdentityFor(r.profile);
    return { line, name: c.name, dualRole: dual ? dual.role : null,
      inbox: r.rows.length, emptyMonths: 36 - new Set(r.rows.map(x => x.month)).size,
      returns: r.rows.filter(isReturn).length,
      returnShare: pct(r.rows.filter(isReturn).length, r.rows.length),
      curatedShare: pct(r.rows.filter(x => curatedIds.has(x.seedId)).length, r.rows.length),
      noFrame: r.rows.filter(x => x.seedLine && x.seedLine !== line &&
        !(dual && dual.lines.includes(x.seedLine)) &&
        !x.crossLineRole && !x.coordinationRole &&
        !/^team-/.test(x.inboxSourceKind || '')).length,
      achievement: Math.round(r.ledgers.achievement * 10) / 10 };
  });
  const sorted = rows.map(r => r.returnShare).sort((a, b) => a - b);
  out.lines = { count: rows.length, rows,
    emptyMonthsTotal: rows.reduce((a, r) => a + r.emptyMonths, 0),
    returnShareMedian: sorted[Math.floor(sorted.length / 2)],
    noFrameTotal: rows.reduce((a, r) => a + r.noFrame, 0) };
})();
(function () {
  const runs = NINE.map(([name, post]) => runPost(name, post, 6));
  const rows = runs.flatMap(r => r.rows);
  out.ninePosts = { total: rows.length, returns: rows.filter(isReturn).length,
    returnShare: pct(rows.filter(isReturn).length, rows.length),
    byPost: Object.fromEntries(runs.map(r => [r.name, { inbox: r.rows.length,
      returns: r.rows.filter(isReturn).length }])) };
})();
console.log(JSON.stringify(out, null, 1));
