/* 交互形态三档静态审计：每个 sheet/openSheet 调用点必须显式 form，
 * 且关键场景形态与人因分档一致（弹窗打断/半屏详情/整页仪式流程）。
 * 运行：node _dev/interaction-forms-validation.js */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let fail = 0;
function check(name, ok) { console.log((ok ? 'OK  ' : 'FAIL') + ' ' + name); if (!ok) fail++; }

const files = ['L4-view/app.js', 'L4-view/view-events.js'];
let calls = 0;
for (const f of files) {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  src.split('\n').forEach((line, i) => {
    if (!/\b(sheet|openSheet)\s*\(/.test(line)) return;
    if (/function\s+(sheet|openSheet)/.test(line) || /^\s*(\*|\/\*)/.test(line)) return;
    calls++;
    /* form 可在同行或紧随的 opts 行（openSheet 多行对象） */
    const window = src.split('\n').slice(i, i + 3).join('\n');
    check(f + ':' + (i + 1) + ' 显式 form', /form:\s*'(popup|half|full)'/.test(window));
  });
}
check('调用点总数 >= 40（实际 ' + calls + ')', calls >= 40);

const app = fs.readFileSync(path.join(root, 'L4-view/app.js'), 'utf8');
const ev = fs.readFileSync(path.join(root, 'L4-view/view-events.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'app.css'), 'utf8');
const expect = [
  ['突发弹窗', ev, /openIncident[\s\S]{0,4000}?form: 'popup'/],
  ['审查弹窗', ev, /title: '组织审查'/],
  ['事项/会议详情半屏', ev, /form: 'half',\s*\n\s*className: 'ev-decision-sheet'/],
  ['回执弹窗', ev, /form: 'popup', title: cleanVisible\(ev\.title\)/],
  ['结局整页', ev, /form: 'full',\s*\n\s*title: cleanVisible\('本局结束/],
  ['确认/提示/输入弹窗', app, /function confirmSheet[\s\S]{0,200}?form: 'popup'/],
  ['休整弹窗', app, /sheet\('休整', \{ form: 'popup'/],
  ['存档半屏', app, /sheet\('存档', \{ form: 'half' \}\)/],
  ['选存档格弹窗', app, /sheet\('选择存档格', \{ form: 'popup' \}\)/],
  ['购房/购车弹窗', app, /'购车', \{ form: 'popup' \}\)/],
  ['家业子屏半屏', app, /sheet\('股票', \{ form: 'half' \}\)/],
  ['归档列表半屏', app, /sheet\('归档文书', \{ form: 'half' \}\)/],
  ['文书原件整页切换', app, /function renderDoc\(d\) \{\s*\n\s*sh\.setForm\('full'\)/],
  ['处分文书整页切换', app, /function renderPunish\(p\) \{\s*\n\s*sh\.setForm\('full'\)/],
  ['处分列表半屏切换', app, /function renderList\(\) \{\s*\n\s*sh\.setForm\('half'\)/],
  ['择岗整页', app, /选 1）' : ''\), \{ form: 'full' \}\)/],
  ['设置整页', app, /sheet\('设置', \{ form: 'full' \}\)/],
  ['无原生下拉', app, /annual-years/],
];
for (const [name, src, re] of expect) check(name, re.test(src));
check('app.js 无 <select> 创建', !/h\('select'/.test(app));
for (const form of ['popup', 'half', 'full'])
  check('CSS .form-' + form, css.includes('.cfg-panel.form-' + form));
console.log(fail ? ('FAILURES: ' + fail) : 'ALL OK');
process.exit(fail ? 1 : 0);
