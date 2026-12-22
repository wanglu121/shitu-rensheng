'use strict';
/* UI 呈现层验收（2026-12-20）：组件 DOM 结构断言（抽取真实函数 +
 * DOM 桩渲染）+ 静态接线检查。用法：node _dev/ui-presentation-validation.js */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'L4-view/app.js'), 'utf8');
const ev = fs.readFileSync(path.join(ROOT, 'L4-view/view-events.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'app.css'), 'utf8') +
  fs.readFileSync(path.join(ROOT, 'ui.css'), 'utf8');
let failures = [];
function check(cond, label) { if (!cond) failures.push(label); return cond; }

/* ---- DOM 桩 ---- */
function El(tag) {
  this.tagName = String(tag).toUpperCase(); this.children = [];
  this.className = ''; this.textContent = ''; this.style = {};
  this.attrs = {}; this.listeners = {};
}
El.prototype.appendChild = function (c) { this.children.push(c); return c; };
El.prototype.setAttribute = function (k, v) { this.attrs[k] = v; };
El.prototype.addEventListener = function (k, fn) { this.listeners[k] = fn; };
function h(tag, cls, text) {
  const e = new El(tag);
  if (cls) e.className = cls;
  if (text !== undefined && text !== null) e.textContent = text;
  return e;
}
function textOf(e) {
  return (e.textContent || '') + e.children.map(textOf).join(' ');
}
function findAll(e, cls, out) {
  out = out || [];
  if ((e.className || '').split(' ').includes(cls)) out.push(e);
  e.children.forEach(c => findAll(c, cls, out));
  return out;
}
function extract(src, name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let depth = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}' && --depth === 0) return src.slice(i, k + 1);
  }
  throw new Error('unbalanced ' + name);
}

/* ---- app.js 组件渲染 ---- */
const LEDGER_DEFS = [['trust', '上级信任'], ['team', '班子'], ['rep', '口碑'],
  ['risk', '风险账'], ['achievement', '政绩']];
const ledgers = { trust: 72, team: 58, rep: 44, risk: 66, achievement: 123.4 };
const sandbox = {
  h, LEDGER_DEFS,
  ledgerVal: k => ledgers[k],
  netVerdict: () => '上级信任较稳', subVerdict: () => '班子基本团结',
  repVerdict: () => '口碑尚可', riskVerdict: () => '风险偏高',
  relationText: v => (v > 0 ? '+' : '') + Math.round(v),
  projectStatusText: pr => ({ active: '在建 ' + Math.round(pr.progress) + '%',
    operating: '已建成运营', completed: '已完成', failed: '已烂尾' })[pr.status],
  ymText: o => (o.y || 2030) + '年' + (o.m || 1) + '月', calYear: y => y,
  ST: (() => { global.ST = { cfg: { _check: {} } };
    eval(fs.readFileSync(path.join(ROOT, 'L0-config/powers.js'), 'utf8'));
    return global.ST; })(),
  S: { date: { y: 2030, m: 3 } },
  core2: () => ({ ledgerEntries: [] }),
  sheet: () => ({ body: new El('div') })
};
const names = ['cleanVisible', 'clampPct', 'meterEl', 'ledgerTone', 'ledgerVerdict',
  'openLedgerDetail', 'ledgerDashboard', 'memberCardEl', 'memberListEl',
  'handoverText', 'projectCardEl', 'contestCardEl', 'punishImpactList', 'punishPeriodInfo', 'punishDocEl', 'settlementEl'];
const code = names.map(n => extract(app, n)).join('\n') +
  '\n;return {ledgerDashboard, memberListEl, projectCardEl, contestCardEl, punishDocEl, settlementEl};';
const C = new Function(...Object.keys(sandbox), code)(...Object.values(sandbox));

const dash = C.ledgerDashboard();
check(findAll(dash, 'ledger-cell').length === 5, '五本账仪表盘五格');
check(/上级信任/.test(textOf(dash)) && /72/.test(textOf(dash)) &&
  /政绩/.test(textOf(dash)), '仪表盘数值与判语');
check(findAll(dash, 'ledger-cell').every(c => c.listeners.click), '仪表盘可点看流水');

const members = C.memberListEl([
  { name: '张明', title: '县委副书记', portfolio: '党群', standing: true, trait: '稳重', relation: 18 },
  { name: '李强', title: '常务副县长', portfolio: '财政', govMember: true, relation: -6 }
], 'team');
check(findAll(members, 'member-card').length === 2, '班子成员卡');
check(/分管/.test(textOf(members)) && !/关系 \+18/.test(textOf(members)), '成员分管与关系档位(不露精确值)');

const proj = C.projectCardEl({ name: '县域医共体', status: 'active', progress: 62,
  quality: 71, support: 58, debt: 44, risk: 30, responsibility: 0.55,
  achievementCredited: 12.3,
  handover: { fromRole: 'secretary', toRole: 'head', month: 1,
    shareBefore: 0.45, shareAfter: 0.55 } });
check(findAll(proj, 'ui-meter').length === 5, '项目卡五维量表');
check(/在建 62%/.test(textOf(proj)) && /责任份额 55%/.test(textOf(proj)), '项目状态与责任份额');
check(/交接：书记 → 行政主官/.test(textOf(proj)) &&
  /责任份额 45% → 55%/.test(textOf(proj)) &&
  !/\[object Object\]/.test(textOf(proj)), '项目交接对象格式化');

const contest = C.contestCardEl({ seat: '市委常委席位', playerWon: true,
  winnerName: '王小明', outcome: '考察排序第一。', comfort: null,
  lines: ['考察按程序进行，公示后下发任命。'],
  candidates: [
    { name: '赵刚', title: '副市长', score: 0.643, player: false },
    { name: '王小明', title: '县委书记', score: 0.738, player: true }] });
check(findAll(contest, 'contest-row').length === 2, '对决卡候选行');
check(findAll(contest, 'is-player').length === 1 &&
  findAll(contest, 'is-winner').length === 1, '对决卡本人/胜者高亮');
check(!/0\.74/.test(textOf(contest)) && /胜出|排序/.test(textOf(contest)), '对决卡不露精确分');

const punish = C.punishDocEl({ key: 'major', name: '记大过', y: 2030, m: 3, periodYears: 3,
  endY: 2033, note: '违规决策造成损失。' });
check(/处分决定/.test(textOf(punish)) && /处分期内/.test(textOf(punish)) &&
  /2030年3月 – 2033年1月/.test(textOf(punish)) && /还剩 34 个月/.test(textOf(punish)) &&
  /晋升冻结至 2033年1月/.test(textOf(punish)), '处分文书版式+起止/剩余/冻结');

const settle = C.settlementEl({ achievementTotal: 100,
  achievementByAccount: { line: 60, leadership: 30, other: 10 },
  perfHistory: [82, 88], projects: [{ name: '产业园', status: 'operating',
    progress: 100, quality: 70, support: 65, debt: 20, risk: 15,
    responsibility: 0.5, achievementCredited: 40 }] });
check(/条线政绩/.test(textOf(settle)) && findAll(settle, 'project-card').length === 1,
  '结算卡分账与项目交接');

/* ---- view-events 票型组件 ---- */
const vcode = extract(ev, 'voteRowEl') + '\n' + extract(ev, 'voteListEl') +
  '\n;return voteListEl;';
const VOTE_POS = { support: '赞成', modify: '附条件赞成', defer: '主张缓议', reject: '反对' };
const voteListEl = new Function('h', 'VOTE_POS', vcode)(h, VOTE_POS);
const votes = voteListEl([
  { name: '张明', title: '县长', position: 'support', reason: '资金已落实' },
  { name: '李强', title: '纪委书记', position: 'reject', reason: '程序未完' },
  { name: '王小明', title: '县委书记', position: 'support', isPlayer: true, reason: '' }
], { foldSupport: true });
check(findAll(votes, 'vote-row').length === 3, '票型逐人行');
check(!/反对 1/.test(textOf(votes)), '票型只倾向不汇总精确票数');
check(findAll(votes, 'vote-badge')[0].className.includes('pos-reject') &&
  !findAll(votes, 'vote-row')[0].className.includes('pos-'), '异议在前且整行不染色');

/* ---- 静态接线 ---- */
[['ledgerDashboard()', '状态卡接仪表盘'], ['contestCardEl(item)', '择岗接对决卡'],
 ['punishDocEl(p)', '处分屏接文书'], ['projectCardEl(pr)', '项目屏接状态卡'],
 ['memberListEl(g.members', '关键人物接成员卡'], ['settlementEl(S.over.settlement)', '结局接结算卡'],
 ['keyPeopleGroups()', '关键人物真实分组']]
  .forEach(([needle, label]) => check(app.includes(needle), label));
check((ev.match(/voteListEl\(/g) || []).length >= 2, '票型组件接入');
['.ledger-dash', '.contest-row', '.vote-row', '.member-card', '.project-card',
 '.punish-doc', '.ending-kpis', 'min-height: 44px', 'orientation: landscape']
  .forEach(sel => check(css.includes(sel), 'CSS ' + sel));
check(!/票向：' \+ MC\.meetingVoteText/.test(app), '回执不再拼票向文字');

if (failures.length) {
  console.error('FAIL\n' + failures.join('\n'));
  process.exit(1);
}
console.log('ui-presentation-validation ALL OK');
console.log('样本·仪表盘:', textOf(dash).replace(/\s+/g, ' ').slice(0, 120));
console.log('样本·对决卡:', textOf(contest).replace(/\s+/g, ' ').slice(0, 140));
console.log('样本·票型:', textOf(votes).replace(/\s+/g, ' ').slice(0, 140));
