'use strict';
/* 治理页分组展开态复测（外部AI遗留项）：科员档锁定够不到展开态，
 * 本探针以副科级(lv3)状态抽取真实 stripRow/localDeptCard 渲染，
 * 模拟点击展开/收起，断言 pane 显示、aria-expanded、内容填充。
 * 控制台错误预挂捕获（onerror+console.error/warn），不再事后回溯。
 * 用法：node _dev/_explore_governance_expand.cjs */
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'L4-view/app.js'), 'utf8');
const errs = [];
const _ce = console.error, _cw = console.warn;
console.error = (...a) => { errs.push('console.error: ' + a.join(' ')); };
console.warn = (...a) => { errs.push('console.warn: ' + a.join(' ')); };
process.on('uncaughtException', e => { _ce('uncaught: ' + (e.stack||e.message)); process.exit(1); });

function El(tag) {
  this.tagName = String(tag).toUpperCase(); this.children = []; this.childNodes = this.children;
  this.className = ''; this.textContent = ''; this.style = {}; this.attrs = {}; this.listeners = {};
  const self = this;
  this.classList = { add: c => { self.className += ' ' + c; },
    toggle: (c, on) => { self.className = on ? self.className + ' ' + c : self.className.replace(c, ''); },
    contains: c => self.className.split(' ').includes(c) };
}
El.prototype.appendChild = function (c) { this.children.push(c); return c; };
El.prototype.setAttribute = function (k, v) { this.attrs[k] = v; };
El.prototype.addEventListener = function (k, fn) { this.listeners[k] = fn; };
El.prototype.click = function () { if (this.listeners.click) this.listeners.click(); };
function h(tag, cls, text) { const e = new El(tag); if (cls) e.className = cls;
  if (text !== undefined && text !== null) e.textContent = text; return e; }
function textOf(e) { return (e.textContent || '') + ' ' + e.children.map(textOf).join(' '); }
function findAll(e, cls, out) { out = out || [];
  if ((e.className || '').split(' ').includes(cls)) out.push(e);
  e.children.forEach(c => findAll(c, cls, out)); return out; }
function extract(src, name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let depth = 0; const j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}' && --depth === 0) return src.slice(i, k + 1);
  } throw new Error('unbalanced ' + name);
}

let failures = [];
function check(c, label) { console.log((c ? '  OK ' : '  FAIL ') + label); if (!c) failures.push(label); }

const sandbox = {
  h,
  S: { lv: 3, post: { place: '临川市青山县', deptName: '县民政局', title: '副局长' },
       money: 5000, attrs: {} },
  ST: { cfg: { posts: { GOV_DEPUTY: /副(县|市|省)长/ } }, svc: { postpath: { placeFlavor: () => '山区县', placePath: () => '临川市青山县' } } },
  V: { ui: { notice: t => { sandbox.__notice = t; } } },
  coreProjects: () => [{ name: '养老服务中心建设', status: 'active', progress: 40 }],
  projectStatusText: p => '在建 ' + p.progress + '%',
  sumLine: (label, tip) => { const b = h('button', 'sum-line', label + ' ' + tip); return b; },
  infoBox: (k, v) => h('div', 'info-box', k + ':' + v),
  muted: t => h('p', 'muted', t),
  fmtMoney: v => String(v),
  isPartyOrganPost: () => false,
  deptLineName: () => '民政',
  dutyStatsCore: () => ({ budget: 1200, staff: 86, projects: 1, subsidy: 300, yearHandled: 30, yearPersonal: 12, closedTotal: 90 }),
  staffOf: () => 86,
  h32: v => String(v),
  mkBtn: (kind, t) => h('button', 'btn', t), openBoardAuto: () => {},
  openAmbientSheet: () => {}, openProjects: () => {},
  projectCardEl: pr => h('div', 'project-card', pr.name),
  sheet: () => ({ body: new El('div') }),
};
const names = ['truncTxt', 'cell4', 'stripRow', 'localDeptCard'];
let code;
try { code = names.map(n => extract(app, n)).join('\n') + '\n;return {localDeptCard, stripRow};'; }
catch (e) { console.log('抽取失败: ' + e.message); process.exit(1); }
const C = new Function(...Object.keys(sandbox), code)(...Object.values(sandbox));

const card = C.localDeptCard();
const rows = findAll(card, 'ld-sec');
check(rows.length >= 2, '治理分组行数=' + rows.length);
let expanded = 0;
rows.forEach((row, i) => {
  const btn = row.children[0], pane = row.children[1];
  if (!btn || !pane) { check(false, '行' + i + ' 结构'); return; }
  const canOpen = btn.attrs['aria-disabled'] === 'false';
  console.log('  行' + i + ' [' + textOf(btn).trim().slice(0, 40) + '] canOpen=' + canOpen);
  if (!canOpen) return;
  btn.click();
  check(pane.style.display === '' && btn.attrs['aria-expanded'] === 'true',
    '行' + i + ' 点击展开 pane可见+aria-expanded');
  check(textOf(pane).trim().length > 0, '行' + i + ' 展开内容非空: ' + textOf(pane).trim().slice(0, 60));
  expanded++;
  btn.click();
  check(pane.style.display === 'none' && btn.attrs['aria-expanded'] === 'false',
    '行' + i + ' 再次点击收起');
});
check(expanded > 0, 'lv3 至少一行可展开（展开行数=' + expanded + '）');
console.log('控制台/页面错误捕获: 共 ' + errs.length + ' 条');
errs.forEach(e => console.log('  ' + e));
console.log(failures.length ? 'FAIL ' + failures.length : 'ALL OK');
process.exit(failures.length ? 1 : 0);
