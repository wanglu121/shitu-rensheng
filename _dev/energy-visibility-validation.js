'use strict';
/* 精力可感知验证（2026-12-21 wang 茫然感）：
 * 1 科员/内设精力下限 3：大事耗 2 后还剩 1 格、普通事仍可亲自办；
 * 2 事件页顶部人话+精力格、卡面代价、精力不足置灰去向、禁用横幅出路、
 *   首月页内一句——静态文案/类名断言（无真机像素验证）；
 * 3 玩家可见文案不再出现「注意力」框架词（注释除外）。
 * 用法：node _dev/energy-visibility-validation.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const ST = require('./_loadall')();
const MC = ST.svc.matterCore;
let failures = [];
function check(cond, label, detail) {
  console.log((cond ? 'OK  ' : 'FAIL') + ' ' + label + (detail ? ' :: ' + detail : ''));
  if (!cond) failures.push(label);
}
function fresh(month) {
  const s = { seed: 20261218, date: { y: 2027, m: month || 1 }, attrs: {}, cvLog: [] };
  MC.init(s); s.core2.month = month || 1; return s;
}

/* 1 精力下限：各座位 >=3，科员/内设 =3，大事后剩 1 格可办普通事 */
const seats = [
  ['市人社科员', { line: 'hrss', band: 'city', kind: 'clerk', scope: 'staff', sys: 'gov' }],
  ['县民政内设', { line: 'mca', band: 'county', kind: 'inner', scope: 'inner', sys: 'gov' }],
  ['部委处长', { line: 'mca', band: 'central', kind: 'inner', scope: 'inner', sys: 'gov' }],
  ['镇科员', { line: 'gov', band: 'town', kind: 'staff', scope: 'staff', sys: 'gov' }],
  ['县民政局长', { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }],
  ['县长', { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov' }]
];
seats.forEach(([label, input]) => {
  const p = MC.seatProfileFor(input);
  check(p.attention >= 3, label + '精力>=3', 'attention=' + p.attention + ' inbox=' + p.inboxSize);
});
/* 科员实跑：找大事亲自办，剩余 1 格且普通事 personalAvailable */
let clerkOk = false, clerkDetail = '';
for (let m = 2; m <= 8 && !clerkOk; m++) {
  const s = fresh(m);
  const profile = MC.seatProfileFor(seats[0][1]);
  MC.buildAgenda(s.core2, profile);
  s.post = { deptName: '市人力资源和社会保障局' };
  const ins = ST.svc.gen.instances(s).filter(i => !i.briefing);
  const major = ins.find(i => i.attentionCost === 2);
  if (!major) continue;
  const rec = MC.resolveInstance(s, major.uid, 0);
  const after = ST.svc.gen.instances(s).filter(i => !i.briefing && !i.done);
  const normal = after.find(i => i.attentionCost === 1);
  clerkDetail = 'month=' + m + ' remaining=' + (rec && rec.attentionRemaining) +
    ' normalAvailable=' + (normal && normal.personalAvailable);
  clerkOk = !!rec && rec.attentionRemaining === 1 && !!normal && normal.personalAvailable === true;
}
check(clerkOk, '科员大事耗2后剩1格且普通事可亲自办', clerkDetail);

/* 2 静态文案/类名 */
const ev = fs.readFileSync(path.join(root, 'L4-view/view-events.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'L4-view/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'app.css'), 'utf8');
[
  ['本月还能亲自办', '顶部人话件数'],
  ['本月精力已用完', '精力用完明示'],
  ['ev-energy', '精力格子'],
  ['大事 · 亲自办耗精力', '大事卡面代价'],
  ['亲自办耗精力', '普通卡面代价'],
  ['精力不足 · 将自动交办/暂缓', '精力不足卡面去向'],
  ['evc-noenergy', '精力不足置灰类'],
  ['ev-energy-banner', '禁用横幅'],
  ['直接进入下月，余下的会自动交办或暂缓', '禁用出路'],
  ['ev-firstmonth', '首月页内提示'],
  ['挑要紧的亲自办', '首月大白话']
].forEach(([t, label]) => check(ev.includes(t), label + ' :: ' + t));
['.ev-energy i.on', '.evc-cost.major', '.evc-noenergy', '.ev-energy-banner']
  .forEach(t => check(css.includes(t), 'CSS ' + t));
/* 玩家可见「注意力」清零：去掉注释行后检查 */
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}
check(!stripComments(ev).replace(/（注意力不足）/g, '').includes('注意力'), 'view-events 玩家文案无「注意力」');
check(!stripComments(app).includes('注意力'), 'app 玩家文案无「注意力」');

console.log(failures.length ? 'FAILURES: ' + failures.join('; ') : 'ALL OK');
process.exit(failures.length ? 1 : 0);
