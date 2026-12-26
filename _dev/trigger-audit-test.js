'use strict';
/* ============================================================================
 * _dev/trigger-audit-test.js —— 功能触发审计回归（2026-12-22）
 * ----------------------------------------------------------------------------
 * 背景：wang 多次抓到功能丢失/入口没了/触发不对（突发被合并、主动申请
 * 入口丢失、处分有页无入口、补缺误做常驻按钮、年终述职崩溃、关系人落马
 * 卡死、必办堵门）。既有校验多为服务层/文案正则，抓不到「入口点开就崩」
 * （本审计实测：个人页口碑/风险/政绩格 openLedgerDetail 先用后声明 sh，
 * 点开必抛错，而全量回归全绿）。
 *
 * 本套件用最小 DOM 桩按 index.html 真实脚本顺序加载、真实 mount，
 * 以玩家点按路径验证：触发得到、点得开、办得完、关得掉、进得了下月。
 * 覆盖：开局选姓/学历/入职/指南、事件抽屉+选项+撤销、滑动交办、
 * 事件/会议子 tab、项目条、个人/家业/一方/设置全部入口、月度推进
 * 26 个月（必办/突发/审查/年终述职自然触发）、强制择岗全流程
 * （组织通知→考察结果→择岗→确认→任免文书）、审查、突发注入、
 * 阻断组合 CTA 文案、退场动画 inert、存档重开、相亲/休整/股票、
 * 退休结局。
 *
 * 边界（不假绿）：DOM 桩不是真机——布局/手势物理/动画观感/360×792
 * 与 400×869 一屏适配不在本套件口径内，仍须 wang 真机验收。
 * 跑：node _dev/trigger-audit-test.js
 * ========================================================================== */
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
let checks = 0;
function ok(cond, msg) {
  checks++;
  if (!cond) throw new Error('FAIL: ' + msg);
}
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

/* ---------------- 最小 DOM 桩（够 L4 视图真实 mount + 点按派发） ---------------- */
class El {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = tag === '#text' ? 3 : tag === '#document' ? 9 : 1;
    this.children = []; this.parentNode = null;
    this._attrs = {}; this._listeners = {}; this._text = ''; this._html = '';
    this.style = {}; this.dataset = {}; this.disabled = false; this.checked = false;
    this.value = ''; this.tabIndex = -1; this.scrollTop = 0; this.id = '';
    const self = this;
    this.classList = {
      _set() { return new Set(String(self._attrs.class || '').split(/\s+/).filter(Boolean)); },
      _save(s) { self._attrs.class = [...s].join(' '); },
      add(...c) { const s = this._set(); c.forEach(x => s.add(x)); this._save(s); },
      remove(...c) { const s = this._set(); c.forEach(x => s.delete(x)); this._save(s); },
      toggle(c, force) {
        const s = this._set();
        const on = force === undefined ? !s.has(c) : !!force;
        if (on) s.add(c); else s.delete(c); this._save(s); return on;
      },
      contains(c) { return this._set().has(c); }
    };
  }
  get className() { return this._attrs.class || ''; }
  set className(v) { this._attrs.class = String(v || ''); }
  get firstChild() { return this.children[0] || null; }
  get offsetWidth() { return 100; } get offsetHeight() { return 100; }
  get textContent() {
    if (this.children.length) return this.children.map(c => c.textContent).join('');
    return this._text;
  }
  set textContent(v) {
    this.children.forEach(c => { c.parentNode = null; }); this.children = []; this._html = '';
    const t = String(v == null ? '' : v); this._text = '';
    if (t) { const n = new El('#text'); n._text = t; n.parentNode = this; this.children.push(n); }
  }
  get innerHTML() { return this._html; }
  set innerHTML(v) {
    this.children.forEach(c => { c.parentNode = null; }); this.children = [];
    this._html = String(v || ''); this._text = this._html.replace(/<[^>]*>/g, '');
  }
  setAttribute(k, v) { this._attrs[k] = String(v); if (k === 'id') this.id = String(v); }
  getAttribute(k) { return k in this._attrs ? this._attrs[k] : null; }
  hasAttribute(k) { return k in this._attrs; }
  removeAttribute(k) { delete this._attrs[k]; }
  appendChild(c) {
    if (c.parentNode) c.parentNode.removeChild(c);
    c.parentNode = this; this.children.push(c); return c;
  }
  insertBefore(c, ref) {
    if (c.parentNode) c.parentNode.removeChild(c);
    c.parentNode = this;
    const i = ref ? this.children.indexOf(ref) : -1;
    if (i < 0) this.children.push(c); else this.children.splice(i, 0, c);
    return c;
  }
  removeChild(c) {
    const i = this.children.indexOf(c);
    if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; }
    return c;
  }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  addEventListener(t, fn) { (this._listeners[t] = this._listeners[t] || []).push(fn); }
  removeEventListener(t, fn) {
    const a = this._listeners[t] || [], i = a.indexOf(fn);
    if (i >= 0) a.splice(i, 1);
  }
  dispatchEvent(ev) {
    ev.target = ev.target || this; ev.currentTarget = this;
    ev.preventDefault = ev.preventDefault || function () {};
    ev.stopPropagation = ev.stopPropagation || function () { ev._stopped = true; };
    (this._listeners[ev.type] || []).slice().forEach(fn => fn.call(this, ev));
    if (!ev._stopped && ev.bubbles !== false && this.parentNode) {
      this.parentNode.dispatchEvent(ev);
    }
    return true;
  }
  click() { if (this.disabled) return; this.dispatchEvent({ type: 'click', bubbles: true }); }
  focus() { if (global.document) global.document.activeElement = this; }
  blur() {} scrollIntoView() {} select() {}
  getBoundingClientRect() {
    return { left: 0, right: 360, top: 0, bottom: 100, width: 360, height: 100 };
  }
  getClientRects() { return [this.getBoundingClientRect()]; }
  setPointerCapture() {} releasePointerCapture() {}
  contains(o) { let n = o; while (n) { if (n === this) return true; n = n.parentNode; } return false; }
  closest(sel) {
    let n = this;
    while (n && n.tagName) { if (matchCompound(n, sel)) return n; n = n.parentNode; }
    return null;
  }
  querySelector(sel) { return queryAll(this, sel)[0] || null; }
  querySelectorAll(sel) { return queryAll(this, sel); }
}
function matchCompound(el, comp) {
  if (!el.tagName || el.tagName === '#DOCUMENT') return false;
  const nots = [];
  comp = comp.replace(/:not\(([^)]+)\)/g, (m, inner) => { nots.push(inner); return ''; });
  const parts = comp.match(/(\*|[a-zA-Z][\w-]*)|(\.[\w-]+)|(#[\w-]+)|(\[[^\]]+\])/g) || [];
  for (const p of parts) {
    if (p === '*') continue;
    if (p[0] === '.') { if (!el.classList.contains(p.slice(1))) return false; }
    else if (p[0] === '#') {
      if (el.id !== p.slice(1) && el.getAttribute('id') !== p.slice(1)) return false;
    } else if (p[0] === '[') {
      const m = p.match(/^\[([\w-]+)(?:="([^"]*)")?\]$/); if (!m) return false;
      const v = el.getAttribute(m[1]); if (v === null) return false;
      if (m[2] !== undefined && v !== m[2]) return false;
    } else if (el.tagName !== p.toUpperCase()) return false;
  }
  for (const n of nots) if (matchCompound(el, n)) return false;
  return true;
}
function descendants(root, out) {
  (root.children || []).forEach(c => { out.push(c); descendants(c, out); });
  return out;
}
function queryAll(root, sel) {
  const results = [];
  String(sel).split(',').forEach(group => {
    const tokens = group.trim().split(/\s+/).filter(Boolean);
    let current = [root], childOnly = false;
    tokens.forEach(tok => {
      if (tok === '>') { childOnly = true; return; }
      const next = [];
      current.forEach(base => {
        const pool = childOnly ? (base.children || []) : descendants(base, []);
        pool.forEach(el => {
          if (matchCompound(el, tok) && !next.includes(el)) next.push(el);
        });
      });
      current = next; childOnly = false;
    });
    current.forEach(el => { if (!results.includes(el)) results.push(el); });
  });
  return results;
}
(function installDom() {
  const store = new Map();
  const ls = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); },
    clear: () => store.clear(),
    key: i => [...store.keys()][i] || null,
    get length() { return store.size; }
  };
  global.window = global;
  const doc = new El('#document');
  doc.documentElement = new El('html'); doc.head = new El('head'); doc.body = new El('body');
  doc.appendChild(doc.documentElement);
  doc.documentElement.appendChild(doc.head); doc.documentElement.appendChild(doc.body);
  const meta = new El('meta'); meta.setAttribute('name', 'theme-color'); doc.head.appendChild(meta);
  const app = new El('div'); app.id = 'app'; app.setAttribute('id', 'app'); doc.body.appendChild(app);
  doc.activeElement = doc.body; doc.readyState = 'complete'; doc.hidden = false;
  doc.createElement = tag => new El(tag);
  doc.createTextNode = t => { const e = new El('#text'); e._text = String(t); return e; };
  doc.getElementById = id =>
    descendants(doc, []).find(e => e.id === id || e.getAttribute('id') === id) || null;
  doc.querySelector = sel => queryAll(doc, sel)[0] || null;
  doc.querySelectorAll = sel => queryAll(doc, sel);
  global.document = doc;
  global.localStorage = ls;
  global.location = { search: '?seed=20261222', href: 'http://local/index.html?seed=20261222' };
  try {
    Object.defineProperty(global, 'navigator', {
      value: { userAgent: 'node-domstub', clipboard: null }, configurable: true
    });
  } catch (e) { /* Node 自带 navigator 时保留 */ }
  global.innerWidth = 360; global.innerHeight = 792;
  global.getComputedStyle = () => ({ getPropertyValue: () => '' });
  global.requestAnimationFrame = fn => setTimeout(() => fn(Date.now()), 0);
  global.cancelAnimationFrame = id => clearTimeout(id);
  global.scrollTo = () => {};
  global.addEventListener = () => {}; global.removeEventListener = () => {};
  global.MutationObserver = undefined;
})();

/* boot.js 会 console.log 整份 state，测试输出只留结论 */
const realLog = console.log; console.log = () => {};
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
[...html.matchAll(/<script\s+src="([^"]+)"><\/script>/g)]
  .forEach(m => require(path.join(ROOT, m[1])));
console.log = realLog;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const ST = global.ST, S = () => ST.view.app.state();
/* 退场动画中的层已不可交互，点按台只认未 closing 的层 */
const panels = () =>
  document.querySelectorAll('.cfg-panel').filter(p => !p.classList.contains('closing'));
const top = () => panels()[panels().length - 1] || null;
const title = p => { const t = p && p.querySelector('.st-title'); return t ? t.textContent : ''; };
function btns(scope) {
  return (scope || document).querySelectorAll('button').filter(b => !b.disabled);
}
function findBtn(t, scope) {
  return btns(scope).find(b => b.textContent.trim().startsWith(t));
}
function clickBtn(t, scope) {
  const b = findBtn(t, scope);
  ok(b, '按钮存在：' + t + '（当前层 ' + title(top()) + '）');
  b.click(); return b;
}
async function settle() { await sleep(300); } /* 退场动画 180/220ms */
async function closeAll() {
  for (let i = 0; i < 6 && panels().length; i++) {
    const x = top().querySelector('.st-x');
    if (!x) break;
    x.click(); await settle();
  }
  eq(panels().length, 0, '浮层全部关得掉');
}
async function tab(n) {
  const t = document.querySelectorAll('.tab[data-tab]')
    .find(b => b.getAttribute('data-tab') === n);
  ok(t, '底栏页签存在：' + n);
  t.click(); await sleep(30);
  eq(document.body.getAttribute('data-tab'), n, '切到页签 ' + n + ' panels=' + panels().map(p=>title(p)).join(',') + ' tabDisabled=' + t.disabled + ' listeners=' + ((t._listeners.click||[]).length) + ' parent=' + (t.parentNode&&t.parentNode.className));
}
const cta = () => document.querySelector('[data-focus-key="primary-action"]');
/* 胶囊显隐口径（wang 2026-12-22）：只在事件页常驻，个人/家业/一方隐藏，
 * 阻断态任意页出现。fab-hidden 是唯一隐藏开关（app.css display:none）。 */
const fabShown = () => {
  const fab = document.querySelector('.fab-main');
  return !!fab && !fab.classList.contains('fab-hidden');
};

async function handlePanel(seen) {
  const p = top(); if (!p) return false;
  const t = title(p); seen[t] = (seen[t] || 0) + 1;
  const bs = btns(p).filter(b => !b.classList.contains('st-x'));
  let b = null;
  if (/组织通知/.test(t)) b = findBtn('知悉', p) || bs[0];
  else if (/竞争结果|考察结果/.test(t)) {
    b = bs.find(x => /择岗|知道了|确认/.test(x.textContent)) || bs[0];
  } else if (/择岗|选 1/.test(t)) {
    b = bs.find(x => x.classList.contains('offer-row')) || bs[0];
  } else if (/任免通知|入职分配/.test(t)) {
    b = bs.find(x => /确认|就位/.test(x.textContent)) || bs[0];
  } else if (/组织审查/.test(t)) {
    b = bs.find(x => /全部交代/.test(x.textContent)) || bs[0];
  } else if (/审查结论/.test(t)) { await closeAll(); return true; }
  else if (/确认|提示|这个月就到这里/.test(t)) {
    b = bs.find(x => /确定|提交|知道了|确认/.test(x.textContent)) || bs[0];
  } else {
    b = bs.find(x => x.classList.contains('opt-btn')) || bs[0];
  }
  ok(b, '浮层有可点按钮：' + t);
  b.click(); await sleep(60);
  return true;
}

(async () => {
  /* ---- ① 开局：选姓 / 学历 / 入职 / 指南 ---- */
  /* 首帧（mount 同步渲染、选姓屏未弹）：落在个人页且无阻断，胶囊不得显示。
   * 回归 wang 2026-12-22 真机视频：首帧个人页带胶囊、切页后才消失——
   * ensureBodyParts 首次创建分支未同步显隐。 */
  eq(document.body.getAttribute('data-tab') || 'home', 'home', '首帧落个人页');
  ok(!fabShown(), '首帧个人页无胶囊（非阻断）');
  await sleep(150);
  eq(title(top()), '你叫什么名字？', '开局选姓屏触发');
  ok(top().getAttribute('data-locked'), '选姓屏锁定（不可误关）');
  clickBtn('换一换', top()); await sleep(20);
  ok(btns(top()).length > 12, '换一换后姓氏批次重渲染');
  clickBtn('就这样，入职', top()); await settle();
  eq(title(top()), '入职分配', '入职分配屏触发');
  ok(top().getAttribute('data-locked'), '入职屏锁定');
  clickBtn('重新分配', top()); await settle();
  eq(title(top()), '入职分配', '重新分配后仍在入职屏');
  clickBtn('就位', top()); await settle();
  eq(title(top()), '怎么当这个官', '就位后玩法指南触发');
  clickBtn('开始履职', top()); await settle();
  eq(panels().length, 0, '指南关得掉');
  eq(document.body.getAttribute('data-tab'), 'events', '指南后落事件页');
  ok(fabShown(), '事件页胶囊常驻');
  ok(document.querySelector('.ev-month-big'), '事件页月份大字');
  ok(document.querySelectorAll('.quota-dots i').length >= 3, '亲办额度圆点');
  ok(/进入.月/.test(cta().textContent), '胶囊文案进入下月');
  /* 胶囊显隐逐页真实点按：非事件页隐藏、切回事件页恢复、再切回个人页隐藏 */
  await tab('home'); ok(!fabShown(), '切个人页胶囊隐藏');
  eq(document.querySelectorAll('.narr-row').length, 4, '个人页叙事四行');
  ok(document.querySelector('.hero-sky'), '个人页头图城市剪影');
  ok(document.querySelector('.life-scale'), '人生刻度');
  await tab('estate'); ok(!fabShown(), '切家业页胶囊隐藏');
  await tab('local'); ok(!fabShown(), '切一方页胶囊隐藏');
  await tab('events'); ok(fabShown(), '切回事件页胶囊恢复');
  await tab('home'); ok(!fabShown(), '再切回个人页胶囊隐藏');
  await tab('events');
  ok(ST.view.events.pendingCount(S()) > 0, '首月事项已投放');
  ok(ST.view.events.slotsLeft(S()) > 0, '首月亲办名额 > 0');

  /* ---- ①b 独立复核回归：切页滚动记忆 / 胶囊双击与 stale 确认 /
   * 必办抽屉无处置假入口 / 必办+审查叠加角标不张冠李戴 ---- */
  await tab('home');
  document.querySelector('.workspace-content').scrollTop = 321;
  await tab('events');
  document.querySelector('.workspace-content').scrollTop = 123;
  await tab('home');
  eq(document.querySelector('.workspace-content').scrollTop, 321,
    '切页滚动：个人页恢复自己的偏移（不继承事件页）');
  await tab('events');
  eq(document.querySelector('.workspace-content').scrollTop, 123,
    '切页滚动：事件页恢复自己的偏移（不继承个人页）');
  document.querySelector('.workspace-content').scrollTop = 0;
  if (ST.view.events.pendingCount(S()) > 0 && !panels().length) {
    const date0 = S().date.y * 12 + S().date.m;
    cta().click(); cta().click(); await sleep(60);
    eq(panels().length, 1, '胶囊快速双击只叠一层确认');
    eq(title(top()), '这个月就到这里？', '胶囊确认弹窗触发');
    /* stale：开窗后状态已变，点确定不得再进一月 */
    S().stats.months += 1;
    clickBtn('确定', top()); await settle();
    eq(S().date.y * 12 + S().date.m, date0, 'stale 确认不进月');
    S().stats.months -= 1;
    await closeAll();
  }
  {
    const inst = ST.svc.gen.instances(S())
      .find(e => !e.done && !e.briefing && !e.incident && !e.isMeeting);
    ok(inst, '有事项可注入必办');
    /* 定额全办后处置组已取消；注入假处置组验证必办抽屉仍过滤。 */
    inst.opts = (inst.opts || []).concat([{ tier: 'pass',
      text: '交办下属办理', decide: 'delegate', d: {},
      core2Disposition: 'delegate', personal: false,
      attentionCost: 0, available: true }]);
    const item = S().monthEvents.items.find(i => i.uid === inst.uid);
    const wasRequired = item.required;
    item.required = true;
    /* 实例缓存里这件仍带着生成时的处置组（必办晋升后抽屉假入口的真实形态）：
     * 直接置实例 required，渲染层必须过滤 disposition 组。 */
    inst.required = true;
    await tab('home'); await tab('events');
    const card = document.querySelectorAll('.evc')
      .find(c => c.getAttribute('data-event') === inst.uid);
    ok(card, '必办卡在事件列表');
    card.querySelector('.evc-head').click(); await sleep(60);
    ok(top(), '必办抽屉点得开');
    eq(btns(top()).filter(b =>
      b.getAttribute('data-opt-group') === 'disposition').length, 0,
      '必办抽屉无交办/暂缓/退回假入口');
    ok(!top().textContent.includes('交办/暂缓/退回'),
      '必办抽屉无处置折叠行');
    await closeAll();
    /* 必办 + 审查叠加：CTA 是审查文案，角标不得挂必办件数 */
    S().pendingReview = ST.svc.punish.makeReview(S());
    await tab('home');
    eq(cta().textContent.trim(), '处理组织审查', '必办+审查叠加 CTA 指向审查');
    const badge = cta().querySelector('.fab-badge');
    ok(!badge || badge.hidden || !badge.textContent.trim(),
      '必办+审查叠加角标不张冠李戴');
    ok(document.body.classList.contains('primary-visible'),
      '阻断态个人页 body.primary-visible（底部留白同源）');
    S().pendingReview = null;
    item.required = wasRequired;
    inst.required = wasRequired;
    await tab('events'); await tab('home');
    ok(!document.body.classList.contains('primary-visible'),
      '非阻断个人页胶囊隐藏且不留大底白');
    await tab('events');
  }

  /* ---- ② 事件页：子 tab / 项目条 / 抽屉选项 / 撤销 / 滑动交办 ---- */
  const subs = document.querySelectorAll('.ev-subtab');
  eq(subs.length, 2, '事件/会议子 tab 齐全');
  subs[1].click(); await sleep(30);
  ok(document.body.textContent.includes('会议'), '会议子 tab 可切');
  document.querySelectorAll('.ev-subtab')[0].click(); await sleep(30);
  const projBtn = btns(document.getElementById('app'))
    .find(b => b.textContent.includes('参与的项目'));
  if (projBtn) {
    projBtn.click(); await sleep(60);
    eq(title(top()), '重点项目', '项目条点开重点项目');
    await closeAll();
  }
  const head = document.querySelector('.evc:not(.evc-done) .evc-head[aria-disabled="false"]');
  ok(head, '事件卡可点');
  head.click(); await sleep(60);
  ok(top() && top().classList.contains('form-half'), '事件详情半屏抽屉');
  const opts = btns(top()).filter(b => b.classList.contains('opt-btn'));
  ok(opts.length >= 2, '事件选项齐全');
  const done0 = ST.view.events.doneCount(S());
  opts[0].click(); await sleep(120);
  eq(ST.view.events.doneCount(S()), done0 + 1, '选项办结入账');
  const undo = btns(document).find(b => b.textContent.trim() === '撤销');
  if (undo) {
    undo.click(); await sleep(60);
    eq(ST.view.events.doneCount(S()), done0, '撤销还原待办');
  }
  await closeAll();
  /* 滑动交办：右滑普通事项 */
  const swipeCard = document.querySelector('.swipe-wrap .evc');
  if (swipeCard) {
    const before = ST.view.events.doneCount(S());
    swipeCard.dispatchEvent({ type: 'pointerdown', clientX: 100, clientY: 100, pointerId: 1, bubbles: true });
    swipeCard.dispatchEvent({ type: 'pointermove', clientX: 190, clientY: 102, pointerId: 1, bubbles: true });
    swipeCard.dispatchEvent({ type: 'pointerup', clientX: 190, clientY: 102, pointerId: 1, bubbles: true });
    await sleep(320);
    ok(ST.view.events.doneCount(S()) > before, '右滑交办办结');
  }

  /* ---- ③ 四页入口扫掠：点得开、关得掉、无死入口 ---- */
  await tab('home');
  for (const name of ['历年考核', '健康', '口碑', '风险', '政绩', '履历', '文书', '处分']) {
    await tab('home');
    const b = btns(document.getElementById('app')).find(x => x.textContent.includes(name));
    ok(b, '个人页入口存在：' + name);
    b.click(); await sleep(60);
    ok(panels().length > 0, '个人页入口点得开：' + name + ' -> ' + title(top()));
    await closeAll();
  }
  await tab('home');
  const promo = document.querySelector('[data-focus-key="promotion"]');
  ok(promo, '主动申请晋升入口常驻个人页');
  promo.click(); await sleep(60);
  ok(/仕途进度/.test(title(top())), '晋升进度屏点得开');
  await closeAll();
  await tab('estate');
  for (const name of ['成员', '现金', '福利', '房产', '汽车', '股票']) {
    await tab('estate');
    const b = btns(document.getElementById('app'))
      .find(x => x.textContent.includes(name));
    ok(b, '家业入口存在：' + name);
    b.click(); await sleep(60);
    ok(panels().length > 0, '家业入口点得开：' + name + ' -> ' + title(top()));
    await closeAll();
  }
  await tab('local');
  /* 一方按座位分段（2026-12-25 定稿）：开局科员只有所在股一段，
   * 无地方盘子/全地区名册/候选人池入口；人物行带三指标可点开。 */
  const localText = document.getElementById('app').textContent;
  ok(/能力\d+好感\d+(本土派|改革派)/.test(localText),
    '一方科员段人物三指标上屏');
  ok(!/地方盘子|全地区名册|候选人池/.test(localText),
    '科员一方无够不着的段');
  const personBtn = btns(document.getElementById('app'))
    .find(x => /能力\d+/.test(x.textContent));
  ok(personBtn, '一方人物行可点');
  personBtn.click(); await sleep(60);
  ok(panels().length > 0, '人物半屏点得开：' + title(top()));
  ok(!/调换|免职|提拔/.test(top().textContent),
    '科员点人物无主动人事按钮');
  await closeAll();
  /* 设置：存档/最近动态/环境音/外观/重开取消 */
  document.querySelector('[data-focus-key="settings"]').click(); await sleep(60);
  eq(title(top()), '设置', '设置屏点得开');
  clickBtn('最近动态', top()); await sleep(60);
  ok(/最近动态/.test(title(top())), '最近动态点得开');
  await closeAll();
  document.querySelector('[data-focus-key="settings"]').click(); await sleep(60);
  clickBtn('环境音', top()); await sleep(60);
  eq(title(top()), '环境音', '环境音点得开');
  await closeAll();
  document.querySelector('[data-focus-key="settings"]').click(); await sleep(60);
  clickBtn('重开一局', top()); await sleep(60);
  eq(title(top()), '重开一局', '重开确认触发');
  clickBtn('取消', top()); await settle();
  await closeAll();

  /* ---- ④ 月度推进 26 个月：必办/突发/审查/述职自然触发不卡死 ---- */
  await tab('events');
  const seen = {};
  let stuck = 0;
  for (let iter = 0; iter < 220 && S().stats.months < 26 && !S().over; iter++) {
    if (panels().length) { await handlePanel(seen); continue; }
    const before = S().date.y * 12 + S().date.m;
    cta().click(); await sleep(380);
    const after = S().date.y * 12 + S().date.m;
    if (after === before && !panels().length) {
      if (ST.view.events.requiredLeft(S()) > 0) {
        /* 必办堵门：跳事件页，点必办卡定案 */
        eq(document.body.getAttribute('data-tab'), 'events', '必办堵门跳事件页');
        const heads = document.querySelectorAll('.evc-head');
        let handled = false;
        for (const h of heads) {
          h.click(); await sleep(60);
          if (panels().length) { await handlePanel(seen); handled = true; break; }
        }
        ok(handled, '必办卡点得开并可定案');
      } else if (++stuck > 3) {
        throw new Error('FAIL: 进月卡死，CTA=' + cta().textContent +
          ' date=' + S().date.y + '-' + S().date.m +
          ' panels=' + document.querySelectorAll('.cfg-panel')
            .map(p => p.className + ':' + title(p)).join(',') +
          ' req=' + ST.view.events.requiredLeft(S()) +
          ' pend=' + ST.view.events.pendingCount(S()));
      }
    }
  }
  ok(S().stats.months >= 26 || S().over, '推进满 26 个月未卡死');
  const annualSeen = Object.keys(seen).filter(t => /年度述职/.test(t))
    .reduce((a, t) => a + seen[t], 0);
  ok(annualSeen >= 2, '年终述职逐年触发（' + annualSeen + ' 次）');
  ok((S().annualReports || []).every(r => r.selfEval),
    '每份年度述职都已归档自评（无重复/漏办）');

  /* ---- ⑤ 强制择岗全流程：通知→考察→择岗→确认→任免文书 ---- */
  if (!S().over && !S().pendingOffer) {
    await sleep(500); await closeAll();
    ok(ST.svc.offers.makePending(S(), 'promote'), '晋升待择岗可生成');
    await tab('home');
    /* 阻断序审查>择岗：26个月自然触发的审查先处理，再验择岗 CTA。 */
    if (S().pendingReview) {
      eq(cta().textContent.trim(), '处理组织审查', '审查在场 CTA 先指向审查');
      cta().click(); await sleep(80);
      const seenR = {};
      for (let i = 0; i < 4 && S().pendingReview; i++)
        await handlePanel(seenR);
      await closeAll(); await tab('home');
    }
    ok(fabShown(), '择岗阻断态个人页胶囊出现');
    ok(/查看考察结果|去择岗/.test(cta().textContent), 'CTA 指向择岗流程');
    const lv0 = S().lv;
    cta().click(); await sleep(80);
    eq(title(top()), '组织通知', '补缺/考察先弹组织通知（非常驻按钮）');
    /* P1 回归（外部报告 2026-12-22）：连点「知悉」不得叠多层锁定考察结果。
     * dispatchEvent 模拟退场 inert 前已排队的连点（绕过 disabled/inert，
     * 只验处理函数自身的防重入，不靠指针层拦截假绿）。 */
    const knowBtn = findBtn('知悉', top());
    ok(knowBtn, '知悉按钮存在');
    knowBtn.click();
    knowBtn.dispatchEvent({ type: 'click', bubbles: true });
    knowBtn.dispatchEvent({ type: 'click', bubbles: true });
    await sleep(80);
    ok(/考察结果|竞争结果/.test(title(top())), '知悉后看考察结果');
    ok(top().getAttribute('data-locked'), '考察结果屏锁定，须去择岗');
    eq(panels().filter(p => /考察结果|竞争结果/.test(title(p))).length, 1,
      '连点知悉只出一层考察结果（单例）');
    /* P2-1 回归：连点「去择岗」不得叠多层择岗弹窗，任命后残留层不清场。 */
    const goBtn = findBtn('去择岗', top());
    ok(goBtn, '去择岗按钮存在');
    goBtn.click();
    goBtn.dispatchEvent({ type: 'click', bubbles: true });
    goBtn.dispatchEvent({ type: 'click', bubbles: true });
    goBtn.dispatchEvent({ type: 'click', bubbles: true });
    await sleep(80);
    ok(/择岗/.test(title(top())), '考察后进择岗屏');
    eq(panels().filter(p => /择岗|选 1/.test(title(p))).length, 1,
      '连点去择岗只出一层择岗弹窗（单例）');
    const row = btns(top()).find(b => b.classList.contains('offer-row'));
    ok(row, '择岗候选行存在');
    row.click();
    row.dispatchEvent({ type: 'click', bubbles: true });
    row.dispatchEvent({ type: 'click', bubbles: true });
    await sleep(80);
    eq(title(top()), '确认去向', '选岗二次确认');
    eq(panels().filter(p => title(p) === '确认去向').length, 1,
      '连点候选行只出一层确认弹窗（单例）');
    const yesBtn = findBtn('确定', top());
    ok(yesBtn, '确认去向确定按钮存在');
    yesBtn.click();
    yesBtn.dispatchEvent({ type: 'click', bubbles: true });
    await sleep(120);
    eq(title(top()), '任免通知', '择岗后下发任免文书');
    ok(!S().pendingOffer, '任命后待择岗清除');
    ok(S().lv > lv0, '晋升职级落地');
    const lv1 = S().lv;
    clickBtn('确认·就任', top()); await settle();
    eq(panels().length, 0, '任命流程结束清残留层（无择岗/考察残层）');
    /* P1 残留层重武装回归：任命生效后，旧知悉/去择岗/候选行/确定的
     * 排队连点不得重新武装候选池白拿第二次晋升（绕年限）。 */
    knowBtn.dispatchEvent({ type: 'click', bubbles: true });
    goBtn.dispatchEvent({ type: 'click', bubbles: true });
    row.dispatchEvent({ type: 'click', bubbles: true });
    yesBtn.dispatchEvent({ type: 'click', bubbles: true });
    await sleep(150);
    eq(panels().length, 0, '残留层连点不再弹择岗/确认');
    ok(!S().pendingOffer, '残留层连点不重新武装候选池');
    eq(S().lv, lv1, '残留层连点不白拿第二次晋升');
  }

  /* ---- ⑥ 审查 / 突发强制触发 ---- */
  if (!S().over) {
    S().pendingReview = ST.svc.punish.makeReview(S());
    /* 注入后须经真实切页渲染同步（同页 setTab 不重渲染；真实审查经进月
     * render 落地，同步在那一帧完成）。 */
    await tab('events'); await tab('home');
    ok(fabShown(), '审查阻断态个人页胶囊出现');
    await tab('events');
    ok(document.body.textContent.includes('组织审查待处理'), '审查横幅入口在');
    eq(cta().textContent.trim(), '处理组织审查', 'CTA 指向审查');
    cta().click(); await sleep(80);
    eq(title(top()), '组织审查', '审查弹窗触发');
    const att = btns(top()).find(b => b.textContent.includes('全部交代'));
    ok(att, '审查态度选项齐全');
    att.click(); await sleep(120);
    ok(/审查结论/.test(title(top())), '审查结论当场出');
    ok(!S().pendingReview, '审查处置后清除');
    await closeAll();
  }
  if (!S().over) {
    const inst = ST.svc.gen.instances(S()).filter(e => !e.briefing && !e.incident)[0];
    ok(inst, '有可注入突发的事例');
    const item = S().monthEvents.items.find(i => i.uid === inst.uid);
    item.incident = true; item.required = true;
    S().monthEvents.incidentQueue = [inst.uid];
    S().monthEvents.incidentShown = false;
    await tab('home');
    ok(fabShown(), '突发阻断态个人页胶囊出现');
    await tab('events');
    ok(ST.view.events.incidentPending(S()), '突发待处置成立');
    eq(cta().textContent.trim(), '处置突发事件', 'CTA 指向突发');
    cta().click(); await sleep(80);
    ok(btns(top()).some(b => b.classList.contains('opt-btn')), '突发处置选项齐全');
    btns(top()).find(b => b.classList.contains('opt-btn')).click();
    await sleep(120);
    ok(!ST.view.events.incidentPending(S()), '突发处置后阻断解除');
    await closeAll();
  }

  /* ---- ⑦ 阻断组合：轮岗 CTA 文案与去向一致 ---- */
  if (!S().over && ST.svc.offers.makePending(S(), 'rotate')) {
    await tab('home');
    eq(cta().textContent.trim(), '去择岗', '轮岗直达择岗，CTA 不误写考察结果');
    cta().click(); await sleep(80);
    ok(/择岗|选 1/.test(title(top())), '轮岗点 CTA 直达择岗屏');
    await closeAll();
    /* 清理：选定去向，避免污染后续 */
    cta().click(); await sleep(80);
    const row = btns(top()).find(b => b.classList.contains('offer-row'));
    if (row) {
      row.click(); await sleep(80);
      clickBtn('确定', top()); await sleep(120);
      if (/任免通知/.test(title(top()))) clickBtn('确认·就任', top());
      await settle();
    }
    await closeAll();
  }

  /* ---- ⑦b 阻断优先级单一真源 + 落岗必办移交（2026-12-22 wang 裁定）----
   * 局终 > 审查 > 突发 > 择岗 > 必办 > 述职（择岗高于必办，调走不管
   * 旧事）。矩阵逐项剥离断言真源顺序；叠加态走真实 CTA 点按；带未办
   * 必办择岗落新座位后旧必办随交接移交继任者、不再阻断。 */
  {
    const EV = ST.view.events, MC = ST.svc.matterCore;
    eq(EV.BLOCKING_ORDER.join('>'),
      'over>review>incident>offer>required>annual', '阻断优先级真源顺序');
    const flags = { over: true, review: true, incident: true,
      offer: true, required: true, annual: true };
    for (const key of EV.BLOCKING_ORDER) {
      eq(EV.blockingPriority({}, { flags }), key, '叠加阻断最高项：' + key);
      flags[key] = false;
    }
    eq(EV.blockingPriority({}, { flags }), null, '无阻断返回 null');
    eq(EV.blockingPriority({}, { flags: { over: true, review: true,
      incident: true, offer: true, required: true, annual: true },
      only: ['review', 'incident', 'offer'],
      exempt: ['incident', 'offer'] }), 'review',
      '必办卡豁免突发/择岗、不豁免审查');
  }
  if (!S().over && !S().pendingOffer && !S().pendingReview &&
      !ST.view.events.incidentPending(S())) {
    const MC = ST.svc.matterCore, core = S().core2;
    /* 隔离新必办派生：清候选标记，只验旧必办移交本身。 */
    core.matters.forEach(m => { m.requiredCandidate = false; });
    const handled = (core.agenda && core.agenda.handledMatterIds) || [];
    const reqMatter = (core.agenda.matterIds || [])
      .map(id => MC.findMatter(core, id))
      .find(m => m && !m.interrupt && !m.required &&
        handled.indexOf(m.id) < 0 && !MC.isMeetingMatter(m) &&
        ['inbox', 'active', 'escalated'].indexOf(m.status) >= 0);
    ok(reqMatter, '有可注入必办的当月事项');
    reqMatter.required = true;
    reqMatter.requiredReason = '审计注入：旧座位必办';
    const reqItem = S().monthEvents.items.find(i => i.matterId === reqMatter.id);
    if (reqItem) reqItem.required = true;
    const reqInst = ST.svc.gen.instances(S())
      .find(e => e.matterId === reqMatter.id);
    if (reqInst) reqInst.required = true;
    await tab('events'); await tab('home');
    eq(ST.view.events.blockingPriority(S()), 'required', '仅必办时最高阻断为必办');
    ok(cta().textContent.trim().startsWith('先定必办'), '仅必办时 CTA 先定必办（带件数角标）');
    ok(ST.svc.offers.makePending(S(), 'rotate'), '带必办可生成待择岗');
    await tab('events'); await tab('home');
    eq(ST.view.events.blockingPriority(S()), 'offer', '择岗高于必办');
    eq(cta().textContent.trim(), '去择岗', '必办+择岗叠加 CTA 指向择岗');
    S().pendingReview = ST.svc.punish.makeReview(S());
    await tab('events'); await tab('home');
    eq(ST.view.events.blockingPriority(S()), 'review', '审查高于择岗/必办');
    eq(cta().textContent.trim(), '处理组织审查', '审查+择岗+必办叠加 CTA 指向审查');
    S().pendingReview = null;
    await tab('events'); await tab('home');
    eq(cta().textContent.trim(), '去择岗', '审查清除后 CTA 回到择岗');
    /* 真实点按落岗：CTA → 择岗屏 → 选岗 → 确认 → 任免文书 */
    cta().click(); await sleep(80);
    ok(/择岗|选 1/.test(title(top())), '带必办点 CTA 直达择岗屏');
    const row = btns(top()).find(b => b.classList.contains('offer-row'));
    ok(row, '择岗候选行存在（带必办）');
    row.click(); await sleep(80);
    eq(title(top()), '确认去向', '带必办选岗二次确认');
    clickBtn('确定', top()); await sleep(120);
    eq(title(top()), '任免通知', '带必办落岗下发任免文书');
    ok(!S().pendingOffer, '落岗后待择岗清除');
    clickBtn('确认·就任', top()); await settle();
    eq(panels().length, 0, '任免文书关得掉（带必办落岗）');
    eq(reqMatter.status, 'closed', '旧必办落岗时已移交关闭');
    ok(reqMatter.handedOverRequired &&
      reqMatter.handedOverRequired.toTitle === S().post.title,
      '旧必办记移交去向（新座位）');
    eq(ST.view.events.requiredLeft(S()), 0, '落新座位后必办不再阻断');
    ok(MC.requiredBlocking(core).every(m => m.id !== reqMatter.id),
      '旧必办不在堵门清单');
    ok(ST.view.events.blockingPriority(S()) !== 'required',
      '落岗后最高阻断不是旧必办');
    ok((core.ledgerEntries || []).some(e =>
      e.source === 'handover-required' &&
      (e.matterIds || []).indexOf(reqMatter.id) >= 0),
      '旧必办移交记交接账（ledger）');
    const handover = (core.handoverRecords || [])
      .filter(r => r.requiredHandover);
    if (handover.length) {
      ok(handover[handover.length - 1].requiredHandover
        .some(x => x.id === reqMatter.id), '交接记录含必办移交清单');
    }
    await tab('home');
    ok(!cta().textContent.trim().startsWith('先定必办'), '落岗后 CTA 不再先定必办');
  }

  /* ---- ⑧ 退场动画 inert + 存档重开 ---- */
  /* 读档是部件缓存清空后重建的首帧路径：存入审查阻断态，读回落个人页
   * 胶囊必须出现（不能把阻断入口修没），与首帧非阻断隐藏成对回归。 */
  if (!S().over) S().pendingReview = ST.svc.punish.makeReview(S());
  document.querySelector('[data-focus-key="settings"]').click(); await sleep(60);
  clickBtn('存档 / 读档', top()); await sleep(80);
  eq(title(top()), '存档', '存档屏点得开');
  const empty = btns(top()).find(b => b.textContent.includes('空位'));
  if (empty) {
    empty.click(); await sleep(80);
    eq(title(top()), '存档', '空位存入后存档屏立即重开（不被退场层吞）');
  }
  const x = top().querySelector('.st-x');
  x.click(); await sleep(30);
  const closing = document.querySelectorAll('.cfg-panel')
    .filter(p => p.classList.contains('closing'));
  if (closing.length) {
    ok(closing[0].hasAttribute('inert'), '退场层立即 inert（键盘不可重触发）');
  }
  await settle(); await closeAll();
  if (!S().over && S().pendingReview) {
    document.querySelector('[data-focus-key="settings"]').click(); await sleep(60);
    clickBtn('存档 / 读档', top()); await sleep(80);
    const loads = btns(top()).filter(b => b.textContent.trim() === '读取这一局');
    ok(loads.length >= 2, '自动档与手动档读取入口齐全');
    loads[loads.length - 1].click(); await sleep(60);
    clickBtn('确定', top()); /* 读档确认：同步换局+清缓存+render 首帧 */
    eq(document.body.getAttribute('data-tab'), 'home', '读档首帧落个人页');
    ok(fabShown(), '读档首帧审查阻断态胶囊出现');
    eq(cta().textContent.trim(), '处理组织审查', '读档首帧 CTA 指向审查');
    await sleep(420); /* 读档后审查弹窗自动重拉 */
    eq(title(top()), '组织审查', '读档后审查弹窗触发');
    btns(top()).find(b => b.textContent.includes('全部交代')).click();
    await sleep(120);
    ok(!S().pendingReview, '读档审查处置后清除');
    await closeAll();
  }

  /* ---- ⑧b 入口链自动弹窗：重开/mount 与读档同一入口 ----
   * 审查/突发/述职进游戏即按 blockingPriority 弹最高阻断（此前 mount
   * 只弹择岗、读档只弹审查/择岗）。突发 incidentShown=true（杀进程时
   * 弹窗未处置）重开必须重弹。 */
  if (!S().over && !S().pendingOffer) {
    const inst2 = ST.svc.gen.instances(S()).filter(e => !e.briefing && !e.incident)[0];
    const item2 = S().monthEvents.items.find(i => i.uid === inst2.uid);
    item2.incident = true; item2.required = true;
    S().monthEvents.incidentQueue = [inst2.uid];
    S().monthEvents.incidentShown = true; /* 模拟上次已弹未处置就杀进程 */
    S().pendingReview = ST.svc.punish.makeReview(S());
    ok(ST.view.app.popTopBlockingOnEntry(0), '入口链审查+突发叠加有弹窗');
    await sleep(80);
    eq(title(top()), '组织审查', '入口链只弹最高阻断（审查高于突发）');
    btns(top()).find(b => b.textContent.includes('全部交代')).click();
    await sleep(120); await closeAll();
    /* 审查处置已把当月突发顺延下月（队列清空，正确行为）；重新注入
     * 未处置突发验入口链重弹。 */
    S().monthEvents.incidentQueue = [inst2.uid];
    S().monthEvents.incidentShown = true;
    ok(ST.view.app.popTopBlockingOnEntry(0), '入口链审查清除后突发弹窗');
    await sleep(80);
    ok(btns(top()).some(b => b.classList.contains('opt-btn')),
      '突发已弹未处置重开重弹（incidentShown 不挡入口链）');
    btns(top()).find(b => b.classList.contains('opt-btn')).click();
    await sleep(120); await closeAll();
    ok(!ST.view.events.incidentPending(S()), '入口链突发处置后阻断解除');
    /* 述职：1 月 + 上年报告未自评 → 入口链弹述职 */
    const date0 = { y: S().date.y, m: S().date.m };
    const reports0 = S().annualReports;
    S().date.m = 1;
    S().annualReports = [{ year: S().date.y - 1,
      perf: { score: 80, band: 'good' }, duties: { count: 40, personal: 20 } }];
    ok(ST.view.app.popTopBlockingOnEntry(0), '入口链述职待办有弹窗');
    await sleep(80);
    ok(/年度述职/.test(title(top())), '入口链述职弹窗触发');
    btns(top()).find(b => b.textContent.includes('成绩问题都摆上台面')).click();
    await sleep(120); await closeAll();
    ok(!!S().annualReports[0].selfEval, '入口链述职处置后归档');
    S().date.y = date0.y; S().date.m = date0.m; S().annualReports = reports0;
    item2.incident = false; item2.required = false;
    S().monthEvents.incidentQueue = [];
    await settle(); await tab('home'); await settle();
  }

  /* ---- ⑨ 家业：相亲 / 休整 / 股票 ---- */
  if (!S().over) {
    S().age = Math.max(S().age, 26);
    S().money = (S().money || 0) + 500000;
    await tab('estate');
    const fam = ST.svc.family.init(S());
    if (!fam.married && !fam.courting) {
      const go = btns(document.getElementById('app'))
        .find(b => b.textContent.includes('认识人'));
      if (go) {
        go.click(); await sleep(80);
        const meet = btns(top()).find(b => /见面|认识|安排/.test(b.textContent));
        ok(meet, '相亲安排入口在');
        meet.click(); await sleep(80);
        eq(title(top()), '相亲 · 见 4 位', '相亲四人屏触发');
        const cand = btns(top()).find(b => b.classList.contains('offer-row'));
        ok(cand, '相亲候选行存在');
        cand.click(); await sleep(120);
        ok(ST.svc.family.init(S()).courting, '选定后进入接触期');
        await closeAll();
      }
    }
    await tab('home');
    btns(document.getElementById('app')).find(b=>b.textContent.includes('健康')).click(); await sleep(80);
    eq(title(top()), '休整', '健康格进休整');
    const sport = btns(top()).find(b => b.textContent.includes('去运动'));
    if (sport && !sport.disabled) {
      const h0 = S().attrs.health;
      sport.click(); await sleep(120);
      ok(S().attrs.health > h0, '运动恢复健康');
    }
    await closeAll();
    await tab('estate');
    btns(document.getElementById('app'))
      .find(b => b.textContent.includes('股票')).click();
    await sleep(80);
    eq(title(top()), '股票', '股票屏点得开');
    const buy = btns(top()).find(b => b.textContent.startsWith('买入'));
    if (buy) {
      const m0 = S().money;
      buy.click(); await sleep(120);
      ok(S().money < m0, '买入扣款落地');
    }
    await closeAll();
  }

  /* ---- ⑨b 独立复核回归：lv11 刻度尾巴 / lv12·13 终点态刻度与冻结行 /
   * 叙事危险态红 / hero 入职年不重复 ---- */
  if (!S().over) {
    const lv0 = S().lv, pun0 = (S().punish || []).slice();
    S().punish = pun0.concat([{ key: 'demerit', name: '记过',
      y: S().date.y, m: 1, periodYears: 2, endY: S().date.y + 2,
      released: false }]);
    S().lv = 11;
    await tab('estate'); await tab('home');
    let scale = document.querySelector('.life-scale');
    ok(scale, 'lv11 人生刻度在');
    ok(scale.textContent.includes('副国家级') &&
      scale.textContent.includes('正国家级'), 'lv11 刻度两端职级');
    ok(!scale.textContent.includes('…… 正国级'),
      'lv11 刻度无重复「…… 正国级」尾巴');
    for (const topLv of [12, 13]) {
      S().lv = topLv;
      await tab('estate'); await tab('home');
      scale = document.querySelector('.life-scale');
      ok(scale && scale.textContent.includes('已到顶'),
        'lv' + topLv + ' 终点态刻度保留（已到顶）');
      ok(document.querySelector('[data-focus-key="promotion"]'),
        'lv' + topLv + ' 晋升卡保留');
      ok(document.body.textContent.includes('晋升冻结至'),
        'lv' + topLv + ' 处分冻结行保留');
    }
    S().lv = lv0; S().punish = pun0;
    const hp0 = S().attrs.health;
    S().attrs.health = 30;
    await tab('estate'); await tab('home');
    const dangerVals = document.querySelectorAll('.narr-val.danger');
    ok(dangerVals.length >= 1 &&
      [...dangerVals].some(v => v.textContent.trim() === '30'),
      '健康亮红灯数值语义红（.narr-val.danger）');
    S().attrs.health = hp0;
    const heroAge = document.querySelector('.hero-age');
    ok(heroAge && !heroAge.textContent.includes('入职'),
      'hero 年龄行不重复入职年');
    ok(document.querySelector('.tenure-labels').textContent.includes('距退休'),
      'tenure 行保留距退休');
    await tab('events');
  }

  /* ---- ⑩ 退休结局 ---- */
  if (!S().over) {
    S().age = ST.rt.engine.retireAge(S());
    await tab('home');
    for (let i = 0; i < 8 && !S().over; i++) {
      if (panels().length) { await handlePanel({}); continue; }
      cta().click(); await sleep(400);
    }
    ok(S().over, '到龄退休触发结局');
    await tab('home');
    ok(document.body.textContent.includes('重新开局'), '结局卡有重新开局入口');
    eq(cta().textContent.trim(), '重新开局', '终局 CTA 指向重开');
  }

  /* ---- ⑪ 独立复核回归：结局结算项目交接对象格式化 ---- */
  if (S().over) {
    S().over.settlement = { achievementTotal: 0, achievementByAccount: {},
      perfHistory: [], projects: [{ name: '回归项目', status: 'active',
        progress: 50, responsibility: 0.55, achievementCredited: 3,
        handover: { fromRole: 'secretary', toRole: 'head', month: 1,
          shareBefore: 0.45, shareAfter: 0.55 } }] };
    await settle(); /* 终局退场层清完、页签 disabled 还原后再切页重渲染 */
    await tab('estate'); await tab('home');
    ok(document.body.textContent.includes('交接：书记 → 行政主官'),
      '项目交接格式化 fromRole→toRole');
    ok(document.body.textContent.includes('责任份额 45% → 55%'),
      '项目交接责任份额变化');
    ok(!document.body.textContent.includes('[object Object]'),
      '结局页无 [object Object]');
  }

  console.log('trigger-audit-test: ' + checks + ' checks passed');
})().catch(e => {
  console.error(e.stack || e);
  process.exit(1);
});
