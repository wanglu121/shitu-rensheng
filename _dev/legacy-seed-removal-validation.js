'use strict';
/* 方案A验收：全删旧种子系统后供给满箱、重复率、fallen/defer 两 bug。
 * 用法：node _dev/legacy-seed-removal-validation.js */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
let fail = 0;
function check(name, ok, extra) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + name + (extra ? ' :: ' + extra : ''));
  if (!ok) fail++;
}

const r = require('./_loadbrowser')({ skipBoot: true });
check('全部脚本加载无错', r.bad.length === 0, r.bad.join('; '));
const ST = r.ST, MC = ST.svc.matterCore;
check('旧模板目录已空', (ST.content.templates || []).length === 0);
check('bundle/harvest 目录已删',
  !fs.existsSync(path.join(ROOT, 'L5-content/bundle')) &&
  !fs.existsSync(path.join(ROOT, 'L5-content/harvest')));
const rescued = ST.content.rescuedConflicts || [];
check('抢救冲突文本 57 张', rescued.length === 57, 'gov/org/superv=' +
  ['gov', 'org', 'superv'].map(l => rescued.filter(c => c.line === l).length).join('/'));
check('三线 curated 含抢救件',
  ['gov', 'org', 'superv'].every(l =>
    MC.lineMatters(l).some(m => /^rescued-/.test(m.id))));

/* 36 线县主官 60 月：满箱（事项量）、无 legacy 来源、标题重复率 */
const lines = Object.keys(MC.LINE_PROFILES);
let worst = null, totalTitles = 0, dupTitles = 0, legacyCount = 0;
for (const line of lines) {
  const s = {}; MC.init(s); const core = s.core2;
  const sys = line === 'superv' ? 'disc' : line === 'court' ? 'court' :
    line === 'proc' ? 'procuratorate' : line === 'npc' ? 'peoplecongress' :
    ['org', 'prop', 'polaff', 'office', 'cyber', 'united', 'policy'].includes(line) ? 'party' : 'gov';
  const profile = MC.seatProfileFor({ line, band: 'county', kind: 'chief',
    scope: line === 'gov' ? 'government' : 'department', sys });
  core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
  MC.ensureLineProjects(core, profile);
  const titles = [];
  let shortMonths = 0;
  for (let m = 1; m <= 60; m++) {
    const agenda = MC.buildAgenda(core, profile);
    if (m > 1 && agenda.length < (profile.inboxSize || 6)) shortMonths++;
    agenda.forEach(x => titles.push(x.title));
    MC.handleInboxMonth(core, 'robust', null);
    if (m < 60) MC.advanceMonth(core, 20261218);
  }
  const seen = new Set(); let dup = 0;
  titles.forEach(t => { if (seen.has(t)) dup++; seen.add(t); });
  totalTitles += titles.length; dupTitles += dup;
  legacyCount += core.matters.filter(x => x.source === 'legacy-seed-supply').length;
  const row = { line, matters: core.matters.length, shortMonths,
    dupRate: titles.length ? dup / titles.length : 0 };
  if (!worst || row.shortMonths > worst.shortMonths ||
      (row.shortMonths === worst.shortMonths && row.dupRate > worst.dupRate)) worst = row;
  console.log('  ' + line + ' matters=' + row.matters + ' shortMonths=' +
    row.shortMonths + ' titleDup=' + (row.dupRate * 100).toFixed(1) + '%');
}
check('36线60月无短箱月', worst.shortMonths === 0, JSON.stringify(worst));
check('无 legacy-seed-supply 来源', legacyCount === 0);
console.log('  标题重复率总计 ' + (dupTitles / totalTitles * 100).toFixed(1) +
  '%（' + dupTitles + '/' + totalTitles + '）');

/* 真实座位供给：县委书记/县长/组织部长/纪委书记/部委处长 12 月满箱 */
const POSTS = [
  ['县委书记', { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县委', sys: 'party', org: { top: '临湖县委', band: 'county' } }],
  ['县长', { band: 'county', kind: 'chief', title: '县长', deptName: '临湖县人民政府', sys: 'gov', org: { top: '临湖县人民政府', band: 'county' } }],
  ['县财政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县财政局', sys: 'gov', org: { top: '临湖县财政局', band: 'county' } }],
  ['财政部处长', { band: 'central', kind: 'inner', title: '处长', deptName: '财政部', sys: 'gov', org: { top: '财政部', mid: '预算司', band: 'central' } }]
];
for (const [name, post] of POSTS) {
  const s = { seed: 20261218, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [],
    post: JSON.parse(JSON.stringify(post)) };
  MC.init(s); s.core2.month = 1;
  let short = 0, framework = 0;
  for (let m = 1; m <= 12; m++) {
    ST.svc.gen.monthly(s);
    const items = ST.svc.gen.instances(s).filter(i => !i.briefing);
    if (m > 1 && items.length < 4) short++;
    items.forEach(i => { if (/本级主官|本线|本座位|决策门槛/.test(i.title + i.body)) framework++; });
    for (let guard = 0; guard < 30; guard++) {
      const open = ST.svc.gen.instances(s).filter(i => !i.done);
      if (!open.length) break;
      const ins = open[0];
      let idx = ins.briefing ? 0 : ins.opts.findIndex(o => o.personal && o.decide === 'robust');
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition);
      if (!ST.svc.gen.resolve(s, ins.uid, idx)) break;
    }
    if (m < 12) { MC.advanceMonth(s.core2, s.seed); s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; } }
  }
  check(name + ' 12月供给', short === 0 && framework === 0,
    'short=' + short + ' framework=' + framework);
}

/* fallenHook：落马关联事项真进收件箱且只注一次 */
{
  const s = { seed: 7, date: { y: 2028, m: 5 }, attrs: {}, cvLog: [],
    post: { band: 'county', kind: 'chief', title: '县长', deptName: '临湖县人民政府', sys: 'gov', org: { top: '临湖县人民政府', band: 'county' } } };
  MC.init(s); s.core2.month = 3;
  const n1 = ST.svc.gen.fallenHook(s, { name: '王某' });
  const n2 = ST.svc.gen.fallenHook(s, { name: '王某' });
  const found = s.core2.matters.filter(m => m.source === 'fallen-association');
  check('fallenHook 生成 core2 事项且只注一次',
    n1 === 1 && n2 === 0 && found.length === 1 && /王某落马/.test(found[0].title));
}

/* deferIncidents：突发顺延不丢，下月仍在议程候选 */
{
  const s = { seed: 7, date: { y: 2028, m: 5 }, attrs: {}, cvLog: [],
    post: { band: 'county', kind: 'chief', title: '县长', deptName: '临湖县人民政府', sys: 'gov', org: { top: '临湖县人民政府', band: 'county' } } };
  MC.init(s); s.core2.month = 2;
  ST.svc.gen.fallenHook(s, { name: '李某' }); /* interrupt 事项充当突发 */
  ST.svc.gen.monthly(s);
  const q = (s.monthEvents.incidentQueue || []).slice();
  const deferred = ST.svc.gen.deferIncidents(s);
  const matter = s.core2.matters.find(m => m.source === 'fallen-association');
  const stillOpen = matter && ['closed', 'failed'].indexOf(matter.status) < 0;
  MC.advanceMonth(s.core2, s.seed);
  MC.buildAgenda(s.core2, MC.profileForState(s));
  /* 突发不进普通议程 selected，挂 agenda.incidentIds 强制弹窗；
   * 旧断言查 selected 能过，恰因落马事项漏激活停在 inbox 被
   * 当普通件装箱——那正是落马卡死的根源（2026-12-22）。 */
  const backInIncident = (s.core2.agenda.incidentIds || []).indexOf(matter.id) >= 0;
  const resolved = MC.resolveMatter(s.core2, matter, MC.optionsForMatter(matter)[0]);
  check('deferIncidents 顺延不丢、下月回突发通道且可处置',
    q.length >= 1 && deferred >= 1 && stillOpen && backInIncident &&
    resolved.ok,
    'queue=' + q.length + ' deferred=' + deferred + ' status=' + matter.status);
}

console.log(fail ? 'FAIL ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
