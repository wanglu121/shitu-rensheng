'use strict';
/* P0 回归校验（2026-12-21 新增，独立文件，未并入 a-interaction-validation.js）：
 * 1) 开局选姓：96 姓 12/批「换一换」轮换、自定义姓校验、学历卡、入职按钮真实可达。
 * 2) 年终述职：待述职时主 CTA 状态函数不崩、不弹窗副作用；点 CTA 开述职弹窗，
 *    点选项归档；择岗优先于述职；述职后可正常进下月。
 * 方法：从 L4-view/app.js 原样抽取相关真实函数（openStart / primaryActionState /
 * nextButton / syncNextButton / step / openAnnualSelfEval 等），配最小 DOM 垫片，
 * 对真实生成的按钮/输入框派发 click/input 事件。sheet 工厂用契约桩
 * （{body, close}），姓氏池用真实 entitygen+names 数据。
 * 运行：node _dev/p0-openstart-annual-click-validation.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'L4-view/app.js'), 'utf8');
let fail = 0;
function check(name, ok, extra) {
  console.log((ok ? 'OK  ' : 'FAIL') + ' ' + name + (extra ? ' :: ' + extra : ''));
  if (!ok) fail++;
}

/* ---- 真实姓氏池 ---- */
global.ST = { cfg: {}, svc: {}, content: {} };
eval(fs.readFileSync(path.join(root, 'L2-services/entitygen.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'L5-content/names.js'), 'utf8'));
const NAMES = global.ST.content.names;
delete global.ST;
check('真实姓氏池单姓>=84复姓>=12',
  NAMES.surnames.filter(x => x.length === 1).length >= 84 &&
  NAMES.surnames.filter(x => x.length > 1).length >= 12,
  'pool=' + NAMES.surnames.length);

/* ---- 最小 DOM 垫片（只补被测代码真正用到的面） ---- */
class FakeEl {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.parentNode = null;
    this.style = {};
    this._attrs = {};
    this._listeners = {};
    this._classes = new Set();
    const self = this;
    this.classList = {
      add(...cs) { cs.forEach(c => self._classes.add(c)); },
      remove(...cs) { cs.forEach(c => self._classes.delete(c)); },
      toggle(c, on) { if (on === undefined) on = !self._classes.has(c);
        if (on) self._classes.add(c); else self._classes.delete(c); return on; },
      contains(c) { return self._classes.has(c); }
    };
  }
  get className() { return [...this._classes].join(' '); }
  set className(v) { this._classes = new Set(String(v || '').split(/\s+/).filter(Boolean)); }
  get firstChild() { return this.children[0] || null; }
  get textContent() {
    return this.children.map(c => c.nodeType === 3 ? c.textContent : c.textContent).join('');
  }
  set textContent(v) {
    this.children = (v === '' || v == null) ? []
      : [{ nodeType: 3, textContent: String(v), parentNode: this }];
  }
  set innerHTML(v) { this._html = String(v || ''); this.children = []; }
  get innerHTML() { return this._html || ''; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) {
    const i = ref ? this.children.indexOf(ref) : -1;
    c.parentNode = this;
    if (i < 0) this.children.push(c); else this.children.splice(i, 0, c);
    return c;
  }
  removeChild(c) {
    const i = this.children.indexOf(c);
    if (i < 0) throw new Error('removeChild: not a child');
    this.children.splice(i, 1); c.parentNode = null; return c;
  }
  setAttribute(k, v) { this._attrs[k] = String(v); }
  getAttribute(k) { return k in this._attrs ? this._attrs[k] : null; }
  hasAttribute(k) { return k in this._attrs; }
  removeAttribute(k) { delete this._attrs[k]; }
  addEventListener(type, fn) { (this._listeners[type] = this._listeners[type] || []).push(fn); }
  dispatch(type) {
    (this._listeners[type] || []).slice().forEach(fn => fn({ type, target: this }));
  }
  click() { if (!this.disabled) this.dispatch('click'); }
  querySelector(sel) { const cls = sel.replace(/^\./, '');
    return walk(this).find(e => e.classList.contains(cls)) || null; }
}
function walk(el, out) {
  out = out || [];
  (el.children || []).forEach(c => { if (c.nodeType === 1) { out.push(c); walk(c, out); } });
  return out;
}
const byClass = (el, cls) => walk(el).filter(e => e.classList.contains(cls));

/* ---- 从 app.js 原样抽取真实函数 ---- */
function extract(src, name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('extract miss: ' + name);
  let depth = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}' && --depth === 0) return src.slice(i, k + 1);
  }
  throw new Error('extract unbalanced: ' + name);
}
const REAL_FNS = ['h', 'clear', 'mkBtn', 'cal', 'calYear', 'core2', 'muted',
  'bandTxt', 'perfRowEl', 'pendingAnnualSelfEval', 'openAnnualSelfEval',
  'primaryActionState', 'primaryClick', 'confirmSheet', 'nextButton', 'syncNextButton', 'step', 'openStart']
  .map(n => extract(app, n)).join('\n');

/* ---- 世界搭建：真实函数 + 契约桩（sheet/render/存档/引擎） ---- */
function makeWorld(fixture) {
  const rec = { sheets: [], renders: 0, saves: 0, ledger: [], nextMonths: 0,
    newRuns: [], offersOpened: 0, entriesOpened: 0, toasts: [] };
  const ST = {
    cfg: {},
    view: { events: { pendingCount: () => 0, incidentPending: () => false,
        requiredLeft: () => 0 },
      toast: t => rec.toasts.push(t) },
    content: { names: NAMES },
    svc: {
      rng: { stream: () => ({ pick: a => a[0], chance: () => false }) },
      matterCore: { applyLedger: (c, x) => rec.ledger.push(x) },
      perf: { bandName: { good: '良好' } },
      offers: {}
    },
    rt: {
      save: { write: () => { rec.saves++; } },
      engine: {
        newRun: (seed, opts) => { rec.newRuns.push(opts);
          return Object.assign({}, fixture, { education: opts.education }); },
        nextMonth: () => { rec.nextMonths++; return { log: [] }; }
      }
    }
  };
  const sheet = (title, opts) => {
    const sh = { title, opts: opts || {}, body: new FakeEl('div'),
      sheet: new FakeEl('div'), closed: false,
      close() { this.closed = true; } };
    rec.sheets.push(sh); return sh;
  };
  const document = { createElement: tag => new FakeEl(tag),
    createTextNode: t => ({ nodeType: 3, textContent: String(t) }) };
  const factory = new Function('ST', 'document', 'sheet', 'render', 'ico', 'flushSave',
    'openEntry', 'openOffer', 'setTab', 'pushLog', 'nowLabel', 'maybePopIncident',
    'var S = ST.__fixture; var V = ST.view; var stepBusy = false;' +
    ' var cachedFab = null; function curTab() { return "events"; }\n' + REAL_FNS +
    '\nreturn { openStart, primaryActionState, nextButton, syncNextButton, step,' +
    ' openAnnualSelfEval, pendingAnnualSelfEval, getS: function () { return S; } };');
  ST.__fixture = fixture;
  const api = factory(ST, document, sheet, () => { rec.renders++; }, () => '', () => {},
    () => { rec.entriesOpened++; }, () => { rec.offersOpened++; },
    () => {}, () => {}, () => '', () => false);
  return { api, rec, ST };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  /* ============ 1) 开局选姓 ============ */
  {
    const fixture = { name: '', seed: 1, baseYear: 2026, education: 'bachelor',
      stats: { months: 0 }, entry: { accepted: false } };
    const { api, rec } = makeWorld(fixture);
    let done = 0, err = null;
    try { api.openStart(() => { done++; }); } catch (e) { err = e; }
    check('选姓 openStart 不崩', !err, err && (err.name + ': ' + err.message));
    if (!err) {
      const sh = rec.sheets[0];
      check('选姓锁定全屏弹窗', sh && sh.title === '你叫什么名字？' &&
        sh.opts.locked === true && sh.opts.form === 'full');
      const swap = byClass(sh.body, 'swap-btn')[0];
      const chipsBox = byClass(sh.body, 'name-chips')[0];
      const eduCards = byClass(sh.body, 'edu-card');
      const go = walk(sh.sheet).concat(walk(sh.body)).filter(e => e.tagName === 'BUTTON' &&
        e.classList.contains('btn') && e.textContent.includes('入职'))[0];
      check('换一换/学历卡/入职按钮已生成', !!swap && eduCards.length === 3 && !!go,
        'swap=' + (swap && swap.textContent) + ' edu=' + eduCards.length);
      check('首批12姓且计数1/8', chipsBox.children.length === 12 &&
        swap.textContent === '换一换 ↻ 1/8', swap.textContent);
      const seen = [];
      for (let b = 0; b < 8; b++) {
        check('第' + (b + 1) + '批12姓', chipsBox.children.length === 12 &&
          swap.textContent === '换一换 ↻ ' + (b + 1) + '/8', swap.textContent);
        chipsBox.children.forEach(c => seen.push(c.textContent));
        swap.click();
      }
      check('8批共96姓不重复', seen.length === 96 && new Set(seen).size === 96,
        'n=' + seen.length + ' uniq=' + new Set(seen).size);
      check('含12个复姓', seen.filter(x => x.length === 2).length === 12,
        seen.filter(x => x.length === 2).join(' '));
      check('换一换第8批后回绕1/8', swap.textContent === '换一换 ↻ 1/8' &&
        chipsBox.children[0].textContent === seen[0], swap.textContent);
      /* 点选一个姓 chip */
      const chip = chipsBox.children[1];
      chip.click();
      const inputs = walk(sh.body).filter(e => e.tagName === 'INPUT');
      const surInp = inputs[0], givenInp = inputs[1];
      check('点chip同步姓输入框', surInp.value === chip.textContent &&
        chip.classList.contains('on'), surInp.value);
      /* 学历卡真实点选 */
      eduCards[1].click();
      check('学历卡点选硕士', eduCards[1].classList.contains('on') &&
        eduCards[1].getAttribute('aria-checked') === 'true' &&
        !eduCards[0].classList.contains('on'));
      check('学历卡副文案随卡展示', eduCards[1].textContent.includes('县级、市级或省级机关'));
      /* 自定义姓非法校验 */
      const errBox = byClass(sh.body, 'form-feedback')[0];
      surInp.value = 'A1'; surInp.dispatch('input'); go.click();
      check('自定义姓非法被拦', !sh.closed && done === 0 &&
        errBox.style.display !== 'none' && errBox.textContent.includes('姓须为'),
        errBox.textContent);
      /* 自定义姓合法（池外复姓）+ 名字非法先拦、改对后入职 */
      surInp.value = '西门'; surInp.dispatch('input');
      givenInp.value = 'ab'; go.click();
      check('名字非法被拦', !sh.closed && done === 0 &&
        errBox.textContent.includes('名字须为'), errBox.textContent);
      givenInp.value = '明'; go.click();
      const S = api.getS();
      check('自定义姓入职成功', sh.closed && done === 1 && S.name === '西门明' &&
        S._named === true, 'name=' + S.name);
      check('学历变更走newRun且存档', rec.newRuns.length === 1 &&
        rec.newRuns[0].education === 'master' && rec.saves >= 1);
    }
  }
  /* 名字留空随机 + 随机取名按钮 */
  {
    const fixture = { name: '', seed: 2, baseYear: 2026, education: 'bachelor',
      stats: { months: 0 }, entry: { accepted: false } };
    const { api, rec } = makeWorld(fixture);
    let err = null;
    try { api.openStart(() => {}); } catch (e) { err = e; }
    check('选姓(留空名)不崩', !err, err && err.message);
    if (!err) {
      const sh = rec.sheets[0];
      const dice = byClass(sh.body, 'name-dice')[0];
      const givenInp = walk(sh.body).filter(e => e.tagName === 'INPUT')[1];
      dice.click();
      check('随机取名填入名字', /^[一-龥]{1,2}$/.test(givenInp.value), givenInp.value);
      givenInp.value = '';
      walk(sh.sheet).concat(walk(sh.body)).filter(e => e.tagName === 'BUTTON' &&
        e.classList.contains('btn') && e.textContent.includes('入职'))[0].click();
      check('名字留空随机入职', sh.closed &&
        /^[一-龥]{2,3}$/.test(api.getS().name), api.getS().name);
    }
  }

  /* ============ 2) 年终述职 ============ */
  const annualFixture = () => ({ name: '王明', date: { y: 5, m: 1 }, over: null,
    pendingOffer: null, pendingReview: null, _named: true,
    entry: { accepted: true }, core2: {},
    annualReports: [{ year: 4, perf: { score: 82, band: 'good' },
      duties: { count: 30, personal: 12 }, selfEval: null }] });
  {
    const fixture = annualFixture();
    const { api, rec } = makeWorld(fixture);
    let state = null, err = null;
    try { state = api.primaryActionState(); } catch (e) { err = e; }
    check('待述职 primaryActionState 不崩且有返回值', !err && !!state,
      err ? err.message : JSON.stringify(state));
    check('状态函数无弹窗副作用', rec.sheets.length === 0,
      'sheets=' + rec.sheets.length);
    check('CTA文案指向述职', !!state && state.text === '完成年度述职' &&
      state.waiting === true, state && state.text);
    let btn = null; err = null;
    try { btn = api.nextButton(); api.syncNextButton(btn); } catch (e) { err = e; }
    check('待述职 nextButton/syncNextButton 不崩', !err && !!btn,
      err && (err.name + ': ' + err.message));
    if (btn) {
      check('CTA按钮文案同步', btn.textContent.includes('完成年度述职') &&
        btn.getAttribute('data-kind') === 'tonal', btn.textContent);
      btn.click();   /* 真实点按 -> step() */
      check('点CTA开述职弹窗且不进月', rec.sheets.length === 1 &&
        /年度述职/.test(rec.sheets[0].title) &&
        rec.sheets[0].opts.locked === true && rec.nextMonths === 0,
        rec.sheets.map(s => s.title).join(','));
      const opts = walk(rec.sheets[0].body)
        .filter(e => e.tagName === 'BUTTON' && e.classList.contains('btn'));
      check('述职三选项齐全', opts.length === 3,
        opts.map(o => o.textContent).join(' / '));
      opts[1].click();
      const r = fixture.annualReports[0];
      check('点选项归档述职', rec.sheets[0].closed && !!r.selfEval &&
        r.selfEval.key === 'balanced' && rec.saves >= 1 &&
        rec.ledger.length === 1 && rec.ledger[0].source === 'annual-self-eval',
        JSON.stringify(r.selfEval));
      check('述职后CTA回进入下月',
        /^进入.月$/.test(api.primaryActionState().text));
      await sleep(400);   /* step 的 350ms 防连点 */
      api.nextButton().click();
      check('述职后点CTA正常进下月', rec.nextMonths === 1 &&
        rec.sheets.length === 1, 'nextMonths=' + rec.nextMonths);
    }
  }
  /* 优先级：待择岗时先择岗，述职不抢、不崩 */
  {
    const fixture = annualFixture();
    fixture.pendingOffer = { type: 'promote', flowStage: 'review' };
    const { api, rec } = makeWorld(fixture);
    const state = api.primaryActionState() || {};
    check('待择岗优先于述职文案', state.text === '查看考察结果' &&
      rec.sheets.length === 0, state.text);
    let btn = null; try { btn = api.nextButton(); } catch (e) { /* 已在上段报 */ }
    if (btn) btn.click();
    check('待择岗点CTA先开择岗', rec.offersOpened === 1 &&
      rec.sheets.length === 0 && rec.nextMonths === 0);
  }
  /* 无待述职：CTA 正常进月，不误弹 */
  {
    const fixture = annualFixture();
    fixture.annualReports[0].selfEval = { key: 'full', label: 'x' };
    const { api, rec } = makeWorld(fixture);
    check('已述职CTA进入下月',
      /^进入.月$/.test((api.primaryActionState() || {}).text || ''));
    let btn = null; try { btn = api.nextButton(); } catch (e) { /* 已在上段报 */ }
    if (btn) btn.click();
    check('已述职点CTA进月无弹窗', rec.nextMonths === 1 && rec.sheets.length === 0);
  }

  console.log(fail ? 'FAILURES: ' + fail : 'ALL OK');
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error('HARNESS ERROR', e); process.exit(2); });
