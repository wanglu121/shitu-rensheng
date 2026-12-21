/* ============================================================================
 * platform/tests/independent-probe.js —— 独立探针（不依赖仓库其他测试文件）
 * ----------------------------------------------------------------------------
 * 为什么要它：仓库自带测试用的是自己的加载器与自己的夹具，探针与被测代码
 * 共享同一套假设，假设错了就一起错。这份探针**自己**做三件事：
 *   1. 自己解析 index.html 的 script src，在 vm 沙箱里按真实顺序加载全部脚本；
 *   2. 自带最小 DOM 桩（真实浏览器里经典脚本执行时 document.readyState 恒为
 *      'loading'，boot() 推迟到 DOMContentLoaded——照抄该语义，不测 DOM 渲染）；
 *   3. 断言全部自己写，覆盖「玩家视角」的关键不变量。
 *
 * 覆盖：脚本加载 / 分层就位 / 配置自检 / 开局 / 月度循环（收件箱+简报、
 * uid 唯一、新供给种子不复演）/ 真实卡面质量（正文非空、选项四档、
 * 无占位符残留）/ 存档闭环与容错 / 方案A旧语料清零与条线池供给 /
 * 新核心模块就位且旧引擎模块已删 / 平台三模式 / 版本单一真源。
 *
 * 用法：node platform/tests/independent-probe.js
 * ========================================================================== */
'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var ROOT = path.resolve(__dirname, '..', '..');
var NL = String.fromCharCode(10);
var MONTHS = 12;   /* 月度循环探多少个月 */

function mkEl(t) {
  return {
    tagName: String(t || 'div').toUpperCase(), style: {}, dataset: {},
    children: [], className: '', textContent: '', innerHTML: '', value: '',
    appendChild: function (c) { this.children.push(c); return c; },
    insertBefore: function (c) { this.children.push(c); return c; },
    removeChild: function (c) { return c; },
    setAttribute: function (k, v) { this[k] = v; },
    getAttribute: function (k) { return this[k]; },
    addEventListener: function () {}, removeEventListener: function () {},
    querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    focus: function () {}, blur: function () {}, click: function () {}, scrollIntoView: function () {},
    classList: { add: function () {}, remove: function () {}, contains: function () { return false; }, toggle: function () {} }
  };
}

function mkLS() {
  var m = Object.create(null);
  return {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
    setItem: function (k, v) { m[k] = String(v); },
    removeItem: function (k) { delete m[k]; },
    key: function (i) { var ks = Object.keys(m); return i < ks.length ? ks[i] : null; },
    get length() { return Object.keys(m).length; },
    clear: function () { Object.keys(m).forEach(function (k) { delete m[k]; }); }
  };
}

function mkDoc() {
  return {
    readyState: 'loading',
    addEventListener: function () {}, removeEventListener: function () {},
    createElement: mkEl, createTextNode: function (t) { return { textContent: t }; },
    createEvent: function () { return { initEvent: function () {} }; },
    getElementById: function () { return mkEl('div'); },
    querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    body: mkEl('body'), documentElement: mkEl('html')
  };
}

/* 自己解析 index.html 并按序执行全部脚本 */
function loadGame() {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var srcs = [];
  var re = /<script[^>]*\ssrc\s*=\s*"([^"]+)"/g;
  var m;
  while ((m = re.exec(html))) srcs.push(m[1]);
  var ctx = {
    console: console, setTimeout: function () { return 0; }, clearTimeout: function () {},
    setInterval: function () { return 0; }, clearInterval: function () {},
    document: mkDoc(), localStorage: mkLS(), navigator: { userAgent: 'probe' }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (var i = 0; i < srcs.length; i++) {
    var f = path.join(ROOT, srcs[i]);
    if (!fs.existsSync(f)) throw new Error('index.html 引用的脚本不存在：' + srcs[i]);
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: srcs[i] });
  }
  /* 方案A后无语料 bundle/懒加载清单；若清单再出现，探针仍按序同步执行。 */
  var chunks = (ctx.ST && ctx.ST.lazyCorpus) || [];
  for (var j = 0; j < chunks.length; j++) {
    var cf = path.join(ROOT, chunks[j]);
    if (!fs.existsSync(cf)) throw new Error('懒加载清单引用的语料块不存在：' + chunks[j]);
    vm.runInContext(fs.readFileSync(cf, 'utf8'), ctx, { filename: chunks[j] });
    srcs.push(chunks[j]);
  }
  if (ctx.ST) ctx.ST._lazyCorpusDone = true;
  return { ctx: ctx, srcs: srcs };
}

function run() {
  var results = [];
  function check(name, fn) {
    try { results.push({ name: name, ok: true, error: String(fn() || '') }); }
    catch (e) { results.push({ name: name, ok: false, error: (e && e.message) || String(e) }); }
  }

  var G = null, loadErr = null;
  try { G = loadGame(); } catch (e) { loadErr = e; }

  check('加载：index.html 全部脚本按序加载无异常', function () {
    if (loadErr) throw loadErr;
    return G.srcs.length + ' 个脚本';
  });

  var APP = (G && G.ctx.ST) || null;

  check('分层就位 + 配置自检全绿', function () {
    if (!APP) throw new Error('ST 未建立');
    var need = [['cfg', APP.cfg], ['svc', APP.svc], ['content', APP.content], ['rt', APP.rt], ['view', APP.view]];
    var miss = need.filter(function (x) { return !x[1]; });
    if (miss.length) throw new Error('缺失：' + miss.map(function (x) { return x[0]; }).join(','));
    var sum = APP.cfg.summary();
    if (!sum.allOK) throw new Error('配置自检未全绿：' + sum.pass + '/' + sum.total);
    return need.length + ' 层齐备，配置 ' + sum.pass + '/' + sum.total;
  });

  function newGame(seed) {
    var s = APP.rt.engine.newRun(seed);
    if (APP.svc.entry && APP.svc.entry.accept && !(s.entry && s.entry.accepted)) APP.svc.entry.accept(s);
    if (!s.monthEvents || !s.monthEvents.items) APP.svc.gen.monthly(s);
    return s;
  }

  check('开局：newRun → 入职就位 → 本月事务清单', function () {
    var s = newGame(20260712);
    if (!s.name) throw new Error('没有姓名');
    if (!s.post || !s.post.title) throw new Error('没有落岗位');
    if (!s.monthEvents || !s.monthEvents.items.length) throw new Error('本月没有事务');
    return s.name + ' / ' + s.post.title + ' / ' + s.monthEvents.items.length + ' 件';
  });

  check('月度循环：收件箱+简报、uid 唯一、新供给种子不复演', function () {
    var s = newGame(20260712);
    var prev = new Set(), months = 0, blocked = null;
    for (var i = 0; i < MONTHS; i++) {
      var me = s.monthEvents;
      if (!me || !me.items) throw new Error('第 ' + (i + 1) + ' 月没有事务');
      var uids = me.items.map(function (x) { return x.uid; });
      if (new Set(uids).size !== uids.length) throw new Error('第 ' + (i + 1) + ' 月 uid 重复');
      var normal = me.items.filter(function (x) { return !x.incident; });
      if (!me.core2 || normal.length < 4 || normal.length > 9 || me.attentionBudget == null)
        throw new Error('第 ' + (i + 1) + ' 月收件箱 ' + normal.length + ' 件（应收件箱+简报）');
      var newSeeds = ((s.core2 && s.core2.supplyLog) || [])
        .filter(function (x) { return x.month === s.core2.month; })
        .map(function (x) { return x.seedId; });
      var dup = newSeeds.filter(function (t) { return prev.has(t); });
      if (dup.length) throw new Error('第 ' + (i + 1) + ' 月新供给复演种子：' + dup.join(','));
      newSeeds.forEach(function (t) { prev.add(t); });
      months++;
      if (s.over) break;
      var before = s.date.y * 100 + s.date.m;
      APP.rt.engine.nextMonth(s);
      if (s.date.y * 100 + s.date.m === before) { blocked = '第 ' + (i + 2) + ' 月未推进（待择岗阻塞）'; break; }
    }
    if (months < 3) throw new Error('只推进 ' + months + ' 个月，疑似卡死：' + blocked);
    return months + ' 个月' + (blocked ? '（' + blocked + '）' : '');
  });

  check('玩家可见质量：真实卡面正文非空、亲自四选项+处置四选项/简报一选项、无占位符残留', function () {
    var s = newGame(20260712);
    var total = 0, noBody = 0, badOpt = 0, ph = 0, ex = [];
    for (var mo = 0; mo < 6; mo++) {
      var cards = APP.svc.gen.instances(s) || [];
      cards.forEach(function (c) {
        if (!c || !c.uid) return;
        total++;
        var body = String(c.body || '');
        if (!body.trim()) noBody++;
        var hit = body.match(/\{[a-zA-Z_][a-zA-Z0-9_]*\}/g);
        if (hit && hit.length) { ph++; if (ex.length < 5) ex.push((c.tplId || c.uid) + ':' + hit.slice(0, 3).join(',')); }
        if (c.opts && c.opts.length !== (c.briefing ? 1 : 8)) badOpt++;
        if (!c.briefing && (!c.inbox || !c.dispositionOpts || c.dispositionOpts.length !== 4)) badOpt++;
      });
      APP.rt.engine.nextMonth(s);
    }
    if (noBody) throw new Error(noBody + ' 张卡正文为空');
    if (badOpt) throw new Error(badOpt + ' 张卡选项数不符合议程/简报口径');
    if (ph) throw new Error(ph + ' 张卡正文残留占位符（例：' + ex.join(' | ') + '）');
    return total + ' 张卡：正文非空、亲自四选项+处置四选项/简报一选项、无占位符';
  });

  check('存档闭环：写入 → 读回关键字段一致', function () {
    var s = newGame(424242);
    if (!APP.rt.save.write(s)) throw new Error('write 失败');
    var r = APP.rt.save.read();
    if (!r) throw new Error('read 为 null');
    if (r.name !== s.name) throw new Error('姓名不一致');
    if (r.date.y !== s.date.y || r.date.m !== s.date.m) throw new Error('日期不一致');
    if (r.lv !== s.lv) throw new Error('职级不一致');
    return r.name + ' lv' + r.lv + ' ' + r.date.y + '-' + r.date.m;
  });

  check('存档容错：人为破坏的档读不崩、且不返回坏数据', function () {
    var s = newGame(99);
    APP.rt.save.write(s);
    var key = APP.rt.save.AUTO;
    if (!key) throw new Error('拿不到 AUTO 键名');
    if (APP.rt.save.clear) APP.rt.save.clear();
    G.ctx.localStorage.setItem(key, '{"v":1,"name":null}');
    var r = null, threw = null;
    try { r = APP.rt.save.read(); } catch (e) { threw = e; }
    if (threw) throw new Error('读坏档抛异常：' + threw.message);
    if (r && r.name === null) throw new Error('返回了缺字段的坏档');
    return '未抛异常，返回 ' + (r ? '有效档' : 'null');
  });

  check('内容层：方案A旧语料模板清零且无懒加载清单', function () {
    var tpls = APP.content.templates || [];
    if (tpls.length !== 0) throw new Error('旧模板未清零：' + tpls.length + ' 张');
    if (APP.content.corpus) throw new Error('旧语料统一入口 corpus 仍在');
    if ((APP.lazyCorpus || []).length) throw new Error('懒加载语料清单仍在');
    return '模板 0 张，无 corpus 入口，无懒加载块';
  });

  check('条线池供给：36条合并条线均有种子且抢救冲突并入', function () {
    var MC = APP.svc.matterCore;
    if (!MC) throw new Error('svc.matterCore 缺失');
    var lines = Object.keys(MC.LINE_PROFILES || {});
    if (lines.length !== 36) throw new Error('合并条线数不对：' + lines.length);
    var empty = lines.filter(function (l) { return !MC.lineMatters(l).length; });
    if (empty.length) throw new Error('无种子条线：' + empty.join(','));
    var rescued = APP.content.rescuedConflicts || [];
    if (!rescued.length) throw new Error('抢救冲突文本为空');
    var bad = rescued.filter(function (c) { return !c.id || !c.line || !c.title || !c.body; });
    if (bad.length) throw new Error(bad.length + ' 条抢救冲突字段不全');
    var unreachable = rescued.filter(function (c) {
      return !MC.lineMatters(c.line).some(function (m) { return m.id === c.id; });
    });
    if (unreachable.length) throw new Error(unreachable.length + ' 条抢救冲突未并入对应条线池');
    var total = lines.reduce(function (n, l) { return n + MC.lineMatters(l).length; }, 0);
    return '36 条线共 ' + total + ' 件种子，抢救冲突 ' + rescued.length + ' 条全部可达';
  });

  check('座位分化：同线县/市主官议程满箱且决策范围不同', function () {
    var MC = APP.svc.matterCore;
    function agendaText(input) {
      var st = {}; MC.init(st);
      var c = st.core2; c.seed = 20261218; c.month = 2;
      return MC.buildAgenda(c, MC.seatProfileFor(input))
        .map(function (m) { return m.title + '|' + m.body; });
    }
    var county = agendaText({ line: 'mca', band: 'county', kind: 'chief',
      scope: 'department', sys: 'gov', title: '县民政局局长', place: '临湖县' });
    var city = agendaText({ line: 'mca', band: 'city', kind: 'chief',
      scope: 'department', sys: 'gov', title: '市民政局局长', place: '临湖市' });
    if (county.length !== 6 || city.length !== 6)
      throw new Error('议程未满箱：县 ' + county.length + ' / 市 ' + city.length);
    if (county.join('\n') === city.join('\n')) throw new Error('县/市议程文本无分化');
    /* 2026-12-21 真机：座位透镜框架短语不再拼进玩家标题/正文，
     * 分化查内部 decisionObject/seatLens 字段 + 文本不全同。 */
    function agendaObjs(input) {
      var st = {}; MC.init(st);
      var c = st.core2; c.seed = 20261218; c.month = 2;
      return MC.buildAgenda(c, MC.seatProfileFor(input));
    }
    var countyObjs = agendaObjs({ line: 'mca', band: 'county', kind: 'chief',
      scope: 'department', sys: 'gov', title: '县民政局局长', place: '临湖县' });
    var cityObjs = agendaObjs({ line: 'mca', band: 'city', kind: 'chief',
      scope: 'department', sys: 'gov', title: '市民政局局长', place: '临湖市' });
    function lensText(list) {
      return list.map(function (m) {
        return JSON.stringify(m.context || {}) + '|' + (m.decisionObject || '');
      }).join('\n');
    }
    if (!/全县|乡镇|县域/.test(lensText(countyObjs)))
      throw new Error('县级议程缺县域决策范围');
    if (!/区县|市直|市域/.test(lensText(cityObjs)))
      throw new Error('市级议程缺市域决策范围');
    if (/（市·|（县·|（定/.test(county.concat(city).join('\n')))
      throw new Error('玩家标题仍带座位/决策框架后缀');
    return '县/市各 6 件满箱，决策范围按层级分化';
  });

  check('新核心模块就位且旧引擎模块已删', function () {
    var need = [
      ['svc.matterCore', APP.svc.matterCore],
      ['svc.gen.monthly', APP.svc.gen && APP.svc.gen.monthly],
      ['svc.gen.instances', APP.svc.gen && APP.svc.gen.instances],
      ['svc.gen.resolve', APP.svc.gen && APP.svc.gen.resolve],
      ['svc.meeting', APP.svc.meeting], ['svc.project', APP.svc.project],
      ['content.rescuedConflicts', APP.content.rescuedConflicts],
      ['content.lines', APP.content.lines]
    ];
    var miss = need.filter(function (x) { return !x[1]; });
    if (miss.length) throw new Error('缺失：' + miss.map(function (x) { return x[0]; }).join(','));
    var gone = [
      ['svc.leader', APP.svc.leader], ['svc.mattertype', APP.svc.mattertype],
      ['content.eventTypes', APP.content.eventTypes],
      ['content.eventTypeMap', APP.content.eventTypeMap],
      ['content.foundationAudit', APP.content.foundationAudit],
      ['content.projectTypes', APP.content.projectTypes],
      ['content.projectVariants', APP.content.projectVariants]
    ].filter(function (x) { return !!x[1]; });
    if (gone.length) throw new Error('旧模块未删：' + gone.map(function (x) { return x[0]; }).join(','));
    return need.length + ' 个新核心面齐备，7 个旧模块已删';
  });

  check('平台：storage-bridge 三模式符合契约', function () {
    var code = fs.readFileSync(path.join(ROOT, 'platform/shared/storage-bridge.js'), 'utf8');
    function run(mode) {
      var files = Object.create(null);
      var sb = { console: console, JSON: JSON, Object: Object, Array: Array, String: String };
      if (mode === 'native') {
        sb.STNative = {
          getItem: function (k) { return Object.prototype.hasOwnProperty.call(files, k) ? files[k] : null; },
          setItem: function (k, v) { files[k] = String(v); return true; },
          removeItem: function (k) { delete files[k]; return true; },
          listKeys: function () { return JSON.stringify(Object.keys(files)); }
        };
      }
      if (mode === 'passthrough') sb.localStorage = mkLS();
      sb.window = sb; sb.globalThis = sb;
      vm.createContext(sb);
      vm.runInContext(code, sb, { filename: 'storage-bridge.js' });
      return sb;
    }
    var a = run('native');
    if (a.ST_STORAGE_INFO.mode !== 'native') throw new Error('native 判定错：' + a.ST_STORAGE_INFO.mode);
    if (a.localStorage.setItem('k', 'v') !== true) throw new Error('native setItem 应成功');
    if (a.localStorage.getItem('k') !== 'v') throw new Error('native 读回不一致');
    if (a.localStorage.length !== 1) throw new Error('native length 不对');
    if (a.ST_STORAGE_INFO.persistent !== true) throw new Error('native 应为 persistent');
    var b = run('passthrough');
    if (b.ST_STORAGE_INFO.mode !== 'passthrough') throw new Error('passthrough 判定错：' + b.ST_STORAGE_INFO.mode);
    b.localStorage.setItem('k', 'v');
    if (b.localStorage.getItem('k') !== 'v') throw new Error('passthrough 读回不一致');
    var c = run('memory');
    if (c.ST_STORAGE_INFO.mode !== 'memory') throw new Error('memory 判定错：' + c.ST_STORAGE_INFO.mode);
    if (c.ST_STORAGE_INFO.persistent !== false) throw new Error('memory 应标记为不持久');
    return '三模式均符合契约';
  });

  check('平台：版本号单一真源（version.json ↔ build.gradle ↔ README 头）', function () {
    var v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
    var g = fs.readFileSync(path.join(ROOT, 'platform/android/app/build.gradle'), 'utf8');
    if (!/versionCode\s+ver\.versionCode/.test(g)) throw new Error('build.gradle 未从 version.json 取 versionCode');
    if (!/versionName\s+ver\.version\b/.test(g)) throw new Error('build.gradle 未从 version.json 取 versionName');
    var head = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8').split(NL).slice(0, 6).join(NL);
    if (head.indexOf('v' + v.version) < 0) throw new Error('README 头部与 version.json 不一致（' + v.version + '）');
    return v.version + ' / code ' + v.versionCode;
  });

  return results;
}

module.exports = { run: run };

if (require.main === module) {
  var rs = run();
  var failed = rs.filter(function (r) { return !r.ok; }).length;
  rs.forEach(function (r) {
    console.log((r.ok ? '  PASS  ' : '  FAIL  ') + r.name + (r.ok ? '' : ' :: ' + r.error));
  });
  console.log(NL + (rs.length - failed) + '/' + rs.length + ' 通过');
  process.exit(failed ? 1 : 0);
}
