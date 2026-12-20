/* ============================================================================
 * _dev/_explore_coverage.cjs —— 灵光探索第四轮：全链路覆盖探查（2026-12-21）
 * ----------------------------------------------------------------------------
 * 用户要求：多测测，链路、功能最好都能触发到。
 * 做法：运行时包装计数（不改核心代码文件），多种子×三种经营策略（robust/harmonious/aggressive，按选项strategy选、择岗选含金量最高）跑满整个仕途
 * （至结局/退休/600 月），统计各系统链路触发情况：
 *   调动（promote/reuse/rotate/demote/idle）、处分、审查、突发、会议、项目、
 *   授权、后果链、年结、破格、降级队列、退休、结局。
 * 同时盯异常值、红线词、卡死。只读不改核心代码。
 * 用法：node _dev/_explore_coverage.cjs
 * ========================================================================== */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var ROOT = path.resolve(__dirname, '..');
function mkEl(t) {
  return { tagName: String(t || 'div').toUpperCase(), style: {}, dataset: {}, children: [], className: '', textContent: '', innerHTML: '', value: '',
    appendChild: function (c) { this.children.push(c); return c; }, insertBefore: function (c) { this.children.push(c); return c; },
    removeChild: function (c) { return c; }, setAttribute: function (k, v) { this[k] = v; }, getAttribute: function (k) { return this[k]; },
    addEventListener: function () {}, removeEventListener: function () {}, querySelector: function () { return null; },
    querySelectorAll: function () { return []; }, focus: function () {}, blur: function () {}, click: function () {}, scrollIntoView: function () {},
    classList: { add: function () {}, remove: function () {}, contains: function () { return false; }, toggle: function () {} } };
}
function mkLS() { var m = Object.create(null); return {
  getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
  setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; },
  key: function (i) { var ks = Object.keys(m); return i < ks.length ? ks[i] : null; },
  get length() { return Object.keys(m).length; },
  clear: function () { Object.keys(m).forEach(function (k) { delete m[k]; }); } }; }
function mkDoc() { return { readyState: 'loading', addEventListener: function () {}, removeEventListener: function () {},
  createElement: mkEl, createTextNode: function (t) { return { textContent: t }; },
  createEvent: function () { return { initEvent: function () {} }; },
  getElementById: function () { return mkEl('div'); }, querySelector: function () { return null; },
  querySelectorAll: function () { return []; }, body: mkEl('body'), documentElement: mkEl('html') }; }
function loadGame() {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var srcs = [], re = /<script[^>]*\ssrc\s*=\s*"([^"]+)"/g, m;
  while ((m = re.exec(html))) srcs.push(m[1]);
  var errs = [];
  var probeConsole = Object.create(console);
  probeConsole.error = function () { errs.push('console.error: ' + Array.prototype.join.call(arguments, ' ')); };
  probeConsole.warn = function () { errs.push('console.warn: ' + Array.prototype.join.call(arguments, ' ')); };
  var ctx = { console: probeConsole, __probeErrors: errs,
    onerror: function (m) { errs.push('window.onerror: ' + m); },
    addEventListener: function (t, fn) { if (t === 'error') ctx.__errHandler = fn; },
    setTimeout: function () { return 0; }, clearTimeout: function () {},
    setInterval: function () { return 0; }, clearInterval: function () {},
    document: mkDoc(), localStorage: mkLS(), navigator: { userAgent: 'probe' } };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (var i = 0; i < srcs.length; i++)
    vm.runInContext(fs.readFileSync(path.join(ROOT, srcs[i]), 'utf8'), ctx, { filename: srcs[i] });
  var chunks = (ctx.ST && ctx.ST.lazyCorpus) || [];
  for (var j = 0; j < chunks.length; j++)
    vm.runInContext(fs.readFileSync(path.join(ROOT, chunks[j]), 'utf8'), ctx, { filename: chunks[j] });
  if (ctx.ST) ctx.ST._lazyCorpusDone = true;
  return ctx;
}

/* 运行时包装：只计数，不改行为 */
function wrap(obj, fn, counter) {
  var orig = obj[fn];
  if (typeof orig !== 'function') return false;
  obj[fn] = function () { counter[fn] = (counter[fn] || 0) + 1; return orig.apply(this, arguments); };
  return true;
}

function scanAnomaly(s, label, out) {
  function chk(v, name) { if (typeof v === 'number' && !isFinite(v)) out.push(label + ' ' + name + '=' + v); }
  chk(s.lv, 'lv'); chk(s.age, 'age');
  var attrs = s.attrs || {};
  Object.keys(attrs).forEach(function (k) { chk(attrs[k], 'attrs.' + k); });
}

var PROBE_CTX = null;
function run() {
  PROBE_CTX = loadGame(); var APP = PROBE_CTX.ST;
  var MC = APP.svc.matterCore, OF = APP.svc.offers, PUN = APP.svc.punish, E = APP.rt.engine, PR = APP.svc.promote;
  var C = {}; /* 全局覆盖计数 */
  /* 调动类型 */
  var makePendingTypes = {};
  var _mk = OF.makePending;
  OF.makePending = function (s, type) { makePendingTypes[type] = (makePendingTypes[type] || 0) + 1; return _mk.apply(this, arguments); };
  /* 处分与审查 */
  ['add', 'makeReview', 'resolveReview', 'releaseDue'].forEach(function (f) { wrap(PUN, f, C); });
  /* 事务链路 */
  ['createInterrupt', 'createTeamMeetingMatter', 'resolveTeamMeeting', 'newProject', 'createProjectNode',
   'prepareAuthorization', 'decideAuthorization', 'scheduleConsequence', 'processConsequences', 'transition',
   'advanceProjects', 'teamAuthorization'].forEach(function (f) { wrap(MC, f, C); });
  /* 引擎链路 */
  ['yearEnd', 'trapScan', 'beginPromotion', 'directPromote', 'queueDemote', 'finalizeOver', 'chairTermDue', 'rollFame'].forEach(function (f) { wrap(E, f, C); });
  /* 事务状态覆盖 */
  var statusSeen = {};
  var _tr = MC.transition;
  MC.transition = function (core, m, next, reason) {
    statusSeen[next] = (statusSeen[next] || 0) + 1;
    return _tr.apply(this, arguments);
  };

  var SEEDS = (process.env.SEEDS || '11,22,33,44,55,66').split(',').map(Number);
  var STRATS = (process.env.STRATS || 'robust,harmonious,aggressive').split(',');
  var DISP = { robust: 'delegate-deputy', harmonious: 'delegate-deputy', aggressive: 'push-downward' };
  var findings = [], runSummaries = [];
  var MAXM = 600;

  SEEDS.forEach(function (seed) {
    STRATS.forEach(function (strat, si) {
      var s = E.newRun(seed * 1000 + si + 1, { education: 'bachelor' });
      if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
      if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
      var redline = 0, resolved = 0, maxLv = s.lv, pick = 0, stuck = 0;
      for (var i = 0; i < MAXM; i++) {
        try {
          if (s.pendingReview && !s.over) PUN.resolveReview(s, 'full');
          var F = APP.svc.family, R = APP.svc.rest;
          if (F && R) { var fam = F.init(s);
            if (F.canMeet(s)) F.startCourt(s, F.offers(s, 4).sort(function (a, b) { return a.risk - b.risk; })[0]);
            if ((fam.married || fam.courting) && F.actLeft(fam, s))
              F.act(s, fam.married ? (s.money >= 1000 ? 'feast' : 'cold') : (s.money >= 800 ? 'date' : 'walk'));
            if (F.canMarry(s)) F.marry(s);
            R.apply(s, 'sportFree');
            if (s.attrs.health < 65) R.apply(s, s.money >= 15000 ? 'sanatorium' : 'rest');
          }
          if (s.date.m === 6 && s.promoAskY !== s.date.y && PR.canApply(s).ok) {
            s.promoAskY = s.date.y;
            var pr = PR.tryPromote(s);
            if (pr.ok) E.beginPromotion(s, pr); else if (pr.called) PR.bumpStay(s, false);
          }
          var G = APP.svc.gen, guard2 = 0;
          while (!s.over && guard2++ < 16) {
            var list = G.instances(s).filter(function (e) { return !e.done; });
            if (!list.length) break;
            var ev = list[0], pick = -1;
            if (ev.briefing) pick = 0;
            else if (ev.personalAvailable) {
              pick = ev.opts.findIndex(function (o) { return o.personal && o.core2Option && o.core2Option.strategy === strat; });
              if (pick < 0) pick = ev.opts.findIndex(function (o) { return o.personal && o.core2Authorization === (strat === 'harmonious' ? 'modified' : 'adopted'); });
            }
            if (pick < 0) pick = ev.opts.findIndex(function (o) { return o.core2Disposition === DISP[strat]; });
            if (pick < 0) pick = ev.opts.findIndex(function (o) { return o.available !== false; });
            if (pick < 0) break;
            var r = G.resolve(s, ev.uid, pick);
            if (!r) break;
            resolved++;
            if (/党|中共/.test(JSON.stringify(r).slice(0, 600))) redline++;
          }
          scanAnomaly(s, 's' + seed + '/' + strat + ' M' + i, findings);
          if (s.over) break;
          var guard = 0;
          while (s.pendingOffer && !s.over && guard++ < 4) {
            var list = s.pendingOffer.list || [];
            var pi = list.reduce(function (best, c2, ix) { return OF.pvOf(c2).pv > OF.pvOf(list[best]).pv ? ix : best; }, 0);
            if (!OF.apply(s, pi)) { findings.push('s' + seed + '/' + strat + ' 第' + i + '月择岗失败 type=' + s.pendingOffer.type); break; }
            if (s.pendingReview && !s.over) PUN.resolveReview(s, 'full');
          }
          var before = s.date.y * 100 + s.date.m;
          E.nextMonth(s);
          if (s.date.y * 100 + s.date.m === before) { stuck++; break; }
          if (s.lv > maxLv) maxLv = s.lv;
        } catch (e) { findings.push('s' + seed + '/' + strat + ' 第' + i + '月异常：' + (e.stack || e.message).split('\n')[0]); break; }
      }
      var ending = '';
      try { if (s.over) { var ef = E.endingFor ? E.endingFor(s) : null; ending = (ef && (ef.title || ef.name || ef.kind)) || s.overText || 'over'; } } catch (e2) { ending = 'endingFor异常:' + e2.message; }
      console.log('  done s' + seed + '/' + strat + ' lv' + s.lv);
      runSummaries.push('s' + seed + '/' + strat + '：lv' + s.lv + '(峰' + maxLv + ') ' + s.date.y + '年 办卡' + resolved +
        (redline ? ' 红线' + redline : '') + (stuck ? ' 阻塞' : '') + (s.over ? ' 结局[' + ending + ']' : ' 未结局'));
    });
  });

  console.log('=== 逐局摘要 ===');
  runSummaries.forEach(function (x) { console.log('  ' + x); });
  console.log('=== 链路覆盖（调用次数） ===');
  var want = ['add', 'makeReview', 'resolveReview', 'releaseDue', 'createInterrupt', 'createTeamMeetingMatter', 'resolveTeamMeeting',
    'newProject', 'createProjectNode', 'prepareAuthorization', 'decideAuthorization', 'scheduleConsequence', 'processConsequences',
    'transition', 'advanceProjects', 'teamAuthorization', 'yearEnd', 'trapScan', 'beginPromotion', 'directPromote', 'queueDemote',
    'finalizeOver', 'chairTermDue', 'rollFame'];
  want.forEach(function (f) { console.log('  ' + f + ': ' + (C[f] || 0)); });
  console.log('  makePending 类型: ' + JSON.stringify(makePendingTypes));
  console.log('  事务状态: ' + JSON.stringify(statusSeen));
  console.log('=== 异常发现 ===');
  if (!findings.length) console.log('  无');
  findings.slice(0, 40).forEach(function (f) { console.log('  ' + f); });
  console.log('共 ' + findings.length + ' 条异常');
  var errs = (PROBE_CTX && PROBE_CTX.__probeErrors) || [];
  console.log('=== 控制台/页面错误捕获（预挂 onerror+console.error/warn） ===');
  console.log('  共 ' + errs.length + ' 条'); errs.slice(0, 20).forEach(function (e) { console.log('  ' + e); });
}

run();
