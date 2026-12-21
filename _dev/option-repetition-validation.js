'use strict';
/* 选项重复根治 + 重复入口/关键人物验收（2026-12-21 wang 截图/视频）：
 * 1 适应事项整删：首月 0 件、全真实事项；旧档残留适应事项+旧 agenda
 *   缓存被清并重建（真机 3 件适应选项全同的根因回归）；
 * 2 同月选项组全同 = 0；跨月同座位选项原文重复率量化（唯一事项口径）；
 * 3 通用四件套（逐项听完/当场指出/先听最急/先看不表态）全供给 0；
 * 4 交办/暂缓按事项分化：同月不同事项处置标签互不相同；
 * 5 关键人物数据：科员有直属领导+僚属真实名单；UI 重复入口已删。
 * 6 多座位首 3 月随机原文打印（种子固定，不精选）供报告引用。
 * 用法：node _dev/option-repetition-validation.js */
const fs = require('fs');
const path = require('path');
const ST = require('./_loadall')();
const MC = ST.svc.matterCore;
const failures = [];
function check(cond, label, detail) {
  if (!cond) failures.push(label + (detail ? ' :: ' + detail : ''));
  return cond;
}
function fresh() {
  const s = { seed: 20261218, date: { y: 2027, m: 1 }, attrs: {}, cvLog: [] };
  MC.init(s); s.core2.month = 1; return s;
}
const SEATS = [
  ['县委书记', { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' }],
  ['县民政局长', { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }],
  ['市人社科员', { line: 'hrss', band: 'city', kind: 'clerk', scope: 'staff', sys: 'gov' }],
  ['县应急局科员', { line: 'mem', band: 'county', kind: 'clerk', scope: 'staff', sys: 'gov' }],
  ['镇委书记', { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' }],
  ['省财政厅长', { line: 'fin', band: 'province', kind: 'chief', scope: 'department', sys: 'gov' }],
  ['市公安局副局长', { line: 'pub', band: 'city', kind: 'deputy', scope: 'department', sys: 'police' }],
  ['部委处长', { line: 'mca', band: 'central', kind: 'inner', scope: 'department', sys: 'gov' }]
];
const GENERIC = /逐项听完记下卡点|当场指出积压问题|先听最急的几件|先看不表态/;

const stats = [];
const samples = {};
SEATS.forEach(([label, input], seatIdx) => {
  const s = fresh();
  const profile = MC.seatProfileFor(input);
  s.core2.seatProfileId = profile.id; s.core2.seatProfile = profile;
  const seenMatters = new Set();
  const labelCount = new Map();
  let totalLabels = 0, sameMonthDup = 0, adaptation = 0, generic = 0;
  let dispTotal = 0, dispDup = 0;
  const dispSeen = new Map();
  for (let m = 1; m <= 12; m++) {
    const agenda = MC.buildAgenda(s.core2, profile);
    if (m === 1) {
      check(agenda.length === (profile.inboxSize || 6),
        label + '首月满箱', agenda.length + '/' + profile.inboxSize);
    }
    const groups = agenda.map(x =>
      MC.optionsForMatter(x).map(o => o.label).join('|'));
    sameMonthDup += groups.length - new Set(groups).size;
    agenda.forEach(x => {
      const labels = MC.optionsForMatter(x).map(o => o.label);
      check(new Set(labels).size === labels.length,
        label + '同件选项互不相同', x.title + ' :: ' + labels.join(' / '));
    });
    adaptation += agenda.filter(x => x.channel === 'adaptation' ||
      /^adaptation-/.test(x.seedId || '')).length;
    if (seatIdx < 4 && m <= 3) {
      (samples[label] = samples[label] || []).push({
        month: m,
        matters: agenda.map(x => ({
          title: x.title,
          options: MC.optionsForMatter(x).map(o => o.label),
          dispositions: MC.dispositionsForProfile(profile, x)
            .map(d => d.label)
        }))
      });
    }
    /* 交办/暂缓分化：同月不同事项，同一动作标签不得全同 */
    const actions = MC.dispositionsForProfile(profile).map(d => d.action);
    actions.forEach((action, ai) => {
      const labels = agenda.map(x =>
        MC.dispositionsForProfile(profile, x)[ai].label);
      check(new Set(labels).size === labels.length,
        label + '第' + m + '月处置分化 ' + action, labels.join(' / '));
    });
    agenda.forEach(x => {
      if (seenMatters.has(x.id)) return;
      seenMatters.add(x.id);
      MC.optionsForMatter(x).forEach(o => {
        totalLabels++;
        if (GENERIC.test(o.label)) generic++;
        labelCount.set(o.label, (labelCount.get(o.label) || 0) + 1);
      });
      MC.dispositionsForProfile(profile, x).forEach(d => {
        dispTotal++;
        if (dispSeen.has(d.label)) dispDup++;
        dispSeen.set(d.label, 1);
      });
    });
    MC.handleInboxMonth(s.core2, 'robust', null);
    MC.advanceMonth(s.core2, 20261218);
  }
  let dupOcc = 0;
  labelCount.forEach(n => { if (n > 1) dupOcc += n - 1; });
  const top = [...labelCount.entries()].sort((a, b) => b[1] - a[1])
    .slice(0, 3).map(([l, n]) => l + ' ×' + n);
  stats.push({ seat: label, matters: seenMatters.size,
    sameMonthDupGroups: sameMonthDup, adaptation, generic,
    crossMonthDupRate: +(dupOcc / totalLabels * 100).toFixed(1) + '%',
    dispositionDupRate: +(dispDup / dispTotal * 100).toFixed(1) + '%',
    top });
  check(sameMonthDup === 0, label + '同月选项组全同=0', String(sameMonthDup));
  check(adaptation === 0, label + '适应事项=0', String(adaptation));
  check(generic === 0, label + '通用四件套=0', String(generic));
});

/* 旧档回归：注入旧适应事项 + 无版本 agenda 缓存，buildAgenda 必须清掉重建 */
(function oldSave() {
  const s = fresh();
  const profile = MC.seatProfileFor(SEATS[3][1]);
  s.core2.seatProfileId = profile.id; s.core2.seatProfile = profile;
  const agenda = MC.buildAgenda(s.core2, profile);
  const fake = JSON.parse(JSON.stringify(agenda[0]));
  fake.id = 'matter-old-adapt'; fake.seedId = 'adaptation-1';
  fake.channel = 'adaptation'; fake.status = 'active';
  fake.title = '看安全生产治本攻坚进度，只核不拍新盘子';
  fake.options = ['逐项听完记下卡点，排序后再定',
    '当场指出积压问题，限期整改汇报', '先听最急的几件，其余排进下月',
    '先看不表态，材料齐了再议']
    .map((label, i) => ({ label, strategy: ['robust', 'aggressive',
      'harmonious', 'delay'][i], effects: {} }));
  s.core2.matters.push(fake);
  s.core2.agenda = { month: 1, profileId: profile.id,
    matterIds: [fake.id].concat(agenda.slice(0, 3).map(x => x.id)),
    handledMatterIds: [], attentionUsed: 0,
    attentionRemaining: profile.attention };
  delete s.core2.supplyKey;
  const rebuilt = MC.buildAgenda(s.core2, profile);
  check(!rebuilt.some(x => x.channel === 'adaptation' ||
    /^adaptation-/.test(x.seedId || '')), '旧档适应事项被清');
  check(rebuilt.length === (profile.inboxSize || 6),
    '旧档重建后满箱', String(rebuilt.length));
  const groups = rebuilt.map(x =>
    MC.optionsForMatter(x).map(o => o.label).join('|'));
  check(new Set(groups).size === groups.length, '旧档重建选项组互不相同');
})();

/* 关键人物数据：科员也有直属领导与僚属（people.js 真实名单） */
(function keyPeople() {
  const PE = ST.svc.people;
  const s = { seed: 20261218, lv: 1, date: { y: 2027, m: 1 },
    post: { band: 'city', deptName: '随云市人力资源和社会保障局',
      title: '科员', kind: 'staff', prov: '岳湾省', city: '随云市',
      county: '随云县', town: '澄江镇', place: '随云市',
      clusters: ['livelihood'] },
    attrs: {} };
  PE.init(s);
  const desc = PE.describe(s);
  const peers = PE.peers(s);
  check(desc.some(p => p.relKey === 'leader' && p.name && p.post),
    '科员有直属领导', JSON.stringify(desc));
  check(peers.length >= 2 && peers.every(p => p.name && p.post),
    '科员有僚属名单', JSON.stringify(peers));
  return { superiors: desc, peers };
})();

/* UI 重复入口静态验收 */
const app = fs.readFileSync(path.join(__dirname, '..', 'L4-view/app.js'), 'utf8');
['全部档案 ›', 'function openArchive', 'function openBoard',
 'function openPunishSheet', '当前岗位暂无班子'].forEach(t =>
  check(!app.includes(t), '重复入口/空占位已删 ' + t));
['keyPeopleGroups', '上级与人脉', '班子成员', '僚属', '基层干部']
  .forEach(t => check(app.includes(t), '关键人物分组 ' + t));

console.log(JSON.stringify({ stats, samples, failures }, null, 1));
if (failures.length) {
  console.log('FAILURES:\n' + failures.join('\n'));
  process.exit(1);
}
console.log('ALL OK');
