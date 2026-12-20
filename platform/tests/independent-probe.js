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
 * 覆盖：脚本加载 / 分层就位 / 配置自检 / 开局 / 月度循环（每月八件、uid 唯一、
 * 模板不连月重复）/ 真实卡面质量（正文非空、选项四档、无占位符残留）/
 * 存档闭环与容错 / 语料模板全可渲染 / 语料统一入口对普通模板安全 /
 * 新玩法模块就位 / 平台三模式 / 版本单一真源。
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
  /* 语料 bundle：浏览器里 boot.js 在同步脚本后逐块动态加载、挂载前就绪；
   * 探针按清单顺序同步执行同样的块（不依赖仓库加载器，自己读清单）。 */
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

  var TPLMAP = null;
  function tplById(id) {
    if (!TPLMAP) {
      TPLMAP = {};
      (APP.content.templates || []).forEach(function (t) { TPLMAP[t.id] = t; });
    }
    return TPLMAP[id];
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

  check('内容层：每张带 factFill 的模板在「自己的 band 场景」下都能渲染', function () {
    var s = newGame(20260712);
    var corpusTpls = (APP.content.templates || []).filter(function (t) { return !!t.factFill; });
    var plainTpls = (APP.content.templates || []).filter(function (t) { return !t.factFill; });
    var bad = [];
    corpusTpls.forEach(function (tpl) {
      var bands = Object.keys(tpl.bandScenes || {});
      if (!bands.length) { bad.push(tpl.id + ' 没有 bandScenes'); return; }
      var ok = false, lastErr = null;
      for (var b = 0; b < bands.length; b++) {
        var seat = JSON.parse(JSON.stringify({ lv: s.lv, post: s.post, attrs: s.attrs, date: s.date, name: s.name, entry: s.entry, canon: s.canon, rng: s.rng }));
        seat.post = Object.assign({}, seat.post, { band: bands[b] });
        try {
          var r = APP.content.corpus.render(tpl, seat, {});
          if (r && String(r.body || '').trim() && r.opts && r.opts.length) { ok = true; break; }
        } catch (e) { lastErr = e; }
      }
      if (!ok) bad.push(tpl.id + ' :: ' + (lastErr && lastErr.message));
    });
    if (bad.length) throw new Error(bad.length + ' 张渲染不出来（例：' + bad.slice(0, 3).join(' | ') + '）');
    return '语料模板 ' + corpusTpls.length + ' 张全部可渲染；另有 ' + plainTpls.length + ' 张普通模板';
  });

  check('语料统一入口 corpus.render 对普通模板（无 factFill）不得抛异常', function () {
    var s = newGame(20260712);
    var plain = (APP.content.templates || []).filter(function (t) { return !t.factFill; });
    if (!plain.length) throw new Error('没有普通模板，模板结构变了？');
    var bad = [];
    plain.forEach(function (tpl) {
      try {
        var r = APP.content.corpus.render(tpl, s, {});
        if (!r || typeof r.body !== 'string') bad.push(tpl.id + ' 返回结构不对');
      } catch (e) { bad.push(tpl.id + ' :: ' + e.message); }
    });
    if (bad.length) throw new Error(bad.length + ' 张普通模板经统一入口渲染失败（例：' + bad.slice(0, 3).join(' | ') + '）');
    return plain.length + ' 张普通模板经统一入口渲染均不抛异常';
  });

  check('案情插槽：带 bandScenes 的固定文案模板按档位渲染，正文与选项随档位变、案情保留', function () {
    var s = newGame(20260712);
    var tpl = (APP.content.templates || []).filter(function (t) { return t.id === 'gov.M6.public_service'; })[0];
    if (!tpl) throw new Error('找不到试点模板 gov.M6.public_service');
    if (!tpl.bandScenes || Object.keys(tpl.bandScenes).length < 4) throw new Error('试点模板没有四个档位场景');
    var bands = ['county', 'city', 'province', 'central'];
    var bodies = [], optSets = [], caseKept = 0, optCount = 0;
    bands.forEach(function (b) {
      var seat = JSON.parse(JSON.stringify({
        lv: s.lv, post: s.post, attrs: s.attrs, date: s.date, name: s.name,
        entry: s.entry, canon: s.canon, rng: s.rng
      }));
      seat.post = Object.assign({}, seat.post, { band: b });
      var r = APP.content.corpus.render(tpl, seat, {});
      bodies.push(String(r.body || ''));
      var ots = (r.opts || []).map(function (o) { return o.text; });
      optSets.push(ots.join('|'));
      if (ots.length === 4) optCount++;
      if (String(r.body || '').indexOf('转办与自动回复被算成实际解决') >= 0) caseKept++;
    });
    if (new Set(bodies).size !== 4) throw new Error('四个档位的正文没有各不相同');
    /* 2026-12-12 呈现机制接线后：档位差异改由场景首句口径承担（依据/边界行
     * 按篇幅红线不进正文），案情保留改核卡点词逐档在场（下方 caseKept）。 */
    var sceneFirst = bands.map(function (b) {
      return String((tpl.bandScenes[b] || {}).body || '').split(/[。！？]/)[0];
    });
    bands.forEach(function (b, i) {
      if (sceneFirst[i] && bodies[i].indexOf(sceneFirst[i]) < 0)
        throw new Error(b + ' 档正文未取对应场景首句');
    });
    if (optCount !== 4) throw new Error('有档位的选项不是四档');
    if (caseKept !== 4) throw new Error('案情在部分档位丢失了（保留 ' + caseKept + '/4）');
    /* 选项保留模板原案的具体措辞（档位差异体现在正文边界口径上） */
    var orig = (tpl.opts || []).map(function (o) { return o.text; }).join('|');
    if (optSets[0] !== orig) throw new Error('选项被改写，模板原案措辞丢失');
    return '四档正文各不相同（案情四档全保留），选项保留原案四档';
  });

  check('新玩法模块就位：leader / mattertype / 事件类型 / 项目分支', function () {
    var need = [
      ['svc.leader', APP.svc.leader], ['svc.mattertype', APP.svc.mattertype],
      ['content.eventTypes', APP.content.eventTypes], ['content.eventTypeMap', APP.content.eventTypeMap],
      ['content.foundationAudit', APP.content.foundationAudit],
      ['content.projectTypes', APP.content.projectTypes], ['content.projectVariants', APP.content.projectVariants]
    ];
    var miss = need.filter(function (x) { return !x[1]; });
    if (miss.length) throw new Error('缺失：' + miss.map(function (x) { return x[0]; }).join(','));
    var audit = APP.content.foundationAudit || {};
    return need.length + ' 个模块齐备；项目分支变体 ' + Object.keys(APP.content.projectVariants || {}).length + ' 组；目录审计 ' + (audit.count || audit.total || '?') + ' 条';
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
