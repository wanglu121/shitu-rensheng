#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/_probe_eventsupply.js —— 事件供给诊断探针（只读，不改产品代码）
 * ----------------------------------------------------------------------------
 * 用法：
 *   node _dev/_probe_eventsupply.js
 *   node _dev/_probe_eventsupply.js 60        # 60 局
 *   node _dev/_probe_eventsupply.js 60 24 do4 # 局数/月数/玩法(do4|doAll|none)
 *   node _dev/_probe_eventsupply.js 60 24 do4 <MODE>  # MODE=base|rebuild|relaxed|both（内存补丁）
 *   node _dev/_probe_eventsupply.js compare 60 24    # 四模式对照跑批 → _probe_eventsupply_fixed_out.txt
 *
 * 目标：量化「事件还是出不满」——
 *   A. 多月多局统计 s.monthEvents.items.length 的真实分布（是否每次都 8）
 *   B. s.pool.length 的月度曲线；开局/调动后 ensureYear(true) 为何到不了 96
 *   C. <8 件月份的逐条归因：来源配额 / 冷却 / 可推模板数 / 去重 / fp 指纹
 *   D. 区分「池够但界面少」：items.length vs 可被 G.instances 渲染的卡片数
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），保证与真机同 RNG 流。
 * ========================================================================== */

var path = require('path');

/* ============ 修复模拟（仅内存 monkeypatch，磁盘产品代码一字未改）============
 * MODE:
 *   base    原始逻辑
 *   rebuild seenTpl 去重后按最终 items 重建 _monthSrcUsed（只数非派生/链/突发卡）
 *   relaxed pickFromPool 放宽段 used 同时按 uid + tplId 排重
 *   both    两者都做
 * 做法：读 generate.js 源码 → 字符串替换 → Module._compile 预置 require.cache，
 * 使 _loadbrowser.js 按原路径 require 时拿到打过补丁的模块。
 * =========================================================================== */
var MODE = process.argv[5] || 'base';
var MODES = ['base', 'rebuild', 'relaxed', 'both'];
if (MODES.indexOf(MODE) < 0) { console.error('未知 MODE: ' + MODE); process.exit(2); }

if (MODE !== 'base') {
  var fsx = require('fs'), Module = require('module');
  var GEN_PATH = path.join(__dirname, '..', 'L2-services', 'generate.js');
  var gsrc = fsx.readFileSync(GEN_PATH, 'utf8').replace(/\r\n/g, '\n');
  var A_OLD = '    var out = weigh(cands(true), n);\n' +
    '    if (out.length < n) {\n' +
    '      var used = {};\n' +
    '      out.forEach(function (it) { used[it.uid] = 1; });\n' +
    '      var more = cands(false).filter(function (it) { return !used[it.uid]; });\n' +
    '      out = out.concat(weigh(more, n - out.length));\n' +
    '    }';
  var A_NEW = '    var out = weigh(cands(true), n);\n' +
    '    if (out.length < n) {\n' +
    '      var used = {}, usedTplP = {};\n' +
    '      out.forEach(function (it) { used[it.uid] = 1; if (it.tplId) usedTplP[it.tplId] = 1; });\n' +
    '      var more = cands(false).filter(function (it) { return !used[it.uid] && !usedTplP[it.tplId]; });\n' +
    '      out = out.concat(weigh(more, n - out.length));\n' +
    '    }';
  var B_OLD = '    var seenTpl = {};\n' +
    '    items = items.filter(function (x) {\n' +
    '      if (!x) return false;\n' +
    '      var id = x.tplId;\n' +
    '      if (!id || id === \'chain\' || x.chain) return true;\n' +
    '      if (seenTpl[id]) return false;\n' +
    '      seenTpl[id] = 1;\n' +
    '      return true;\n' +
    '    });';
  var B_NEW = B_OLD + '\n' +
    '    /* [PROBE-FIX] 去重后按最终 items 重建月度来源账本 */\n' +
    '    if (ST.svc.pool && ST.svc.pool.initMonthSrc) {\n' +
    '      ST.svc.pool.initMonthSrc(s);\n' +
    '      items.forEach(function (x) {\n' +
    '        if (!x || x.incident || x.derived || x.chain || x.tplId === \'chain\') return;\n' +
    '        ST.svc.pool._bumpSrc(s, ((tplById(x.tplId) || {}).source) || \'bureau\');\n' +
    '      });\n' +
    '    }';
  function patch(old, neu, tag) {
    if (gsrc.indexOf(old) < 0) { console.error('PATCH MISS: ' + tag); process.exit(2); }
    gsrc = gsrc.replace(old, neu);
  }
  if (MODE === 'relaxed' || MODE === 'both') patch(A_OLD, A_NEW, 'relaxed-tplId');
  if (MODE === 'rebuild' || MODE === 'both') patch(B_OLD, B_NEW, 'rebuild-ledger');
  var pm = new Module(GEN_PATH, module);
  pm.filename = GEN_PATH;
  pm.paths = Module._nodeModulePaths(path.dirname(GEN_PATH));
  pm._compile(gsrc, GEN_PATH);
  require.cache[GEN_PATH] = pm;
  console.log('[PROBE-FIX] MODE=' + MODE + '：generate.js 已在内存中打补丁（磁盘文件未改）');
}

/* ---- compare 模式：四种 MODE 各跑一遍同种子，写对照结果文件 ---- */
if (process.argv[2] === 'compare') {
  var cpf = require('child_process'), fs2 = require('fs');
  var seeds2 = parseInt(process.argv[3], 10) || 60;
  var months2 = parseInt(process.argv[4], 10) || 24;
  var rows = [];
  MODES.forEach(function (mode) {
    var out = cpf.execFileSync(process.execPath, [
      path.join(__dirname, '_probe_eventsupply.js'),
      String(seeds2), String(months2), 'do4', mode
    ], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    function grab(re) { var m = out.match(re); return m ? m[1].trim() : '?'; }
    rows.push({
      mode: mode,
      dist: grab(/非突发件数\(玩家实际能点的日常卡\) 分布: (.+)/),
      below: grab(/非突发 <8 的月份: (\d+ \/ \d+)/),
      rate: grab(/非突发 <8 的月份: \d+ \/ \d+ = ([\d.]+%)/),
      first: grab(/开局首月\(玩家第一屏\) 非突发件数分布:.*?<8 局数=(\d+\/\d+)/),
      over: grab(/其中「来源账本 bump 数 > 最终卡数」\(dedupe 吞卡未回滚\) = (\d+ \/ \d+)/)
    });
  });
  var L = [];
  L.push('事件供给「模拟修复后」对照跑批（do4，同种子 ' + seeds2 + ' 局 × ' + months2 + ' 月）');
  L.push('生成时间：' + new Date().toLocaleString('zh-CN'));
  L.push('==============================================================================');
  L.push('说明：base=现状；rebuild=去重后按最终 items 重建来源账本；');
  L.push('      relaxed=放宽段按 tplId 排重；both=两者都做。全部通过内存补丁实现，产品代码未改。');
  L.push('------------------------------------------------------------------------------');
  L.push(['模式'.padEnd(12), '<8件月份'.padEnd(12), '比例'.padEnd(8), '开局首月<8'.padEnd(12), 'bump>实卡'.padEnd(12), '非突发件数分布'].join(''));
  rows.forEach(function (r) {
    L.push([r.mode.padEnd(12), r.below.padEnd(12), r.rate.padEnd(8), r.first.padEnd(12),
      r.over.padEnd(12), r.dist].join(''));
  });
  L.push('------------------------------------------------------------------------------');
  var b = rows[0], f = rows[1], x = rows[2], z = rows[3];
  L.push('结论：现状 <8 = ' + b.below + '；仅重建账本 → ' + f.below +
    '；仅放宽段按 tplId 排重 → ' + x.below + '；两者都做 → ' + z.below + '。');
  function firstN(str) { var m = str.match(/^(\d+)/); return m ? +m[1] : -1; }
  var bn = firstN(b.below), fn = firstN(f.below), xn = firstN(x.below);
  if (fn === 0 && xn === 0) {
    L.push('判定：两种改法各自独立即可消除全部出不满（rebuild=' + f.below +
      '，relaxed=' + x.below + '，both=' + z.below + '）。');
    L.push('推荐：优先 relaxed（generate.js:709-711 放宽段按 tplId 排重——改动最小、从源头阻断同模板二次抽中）；');
    L.push('      rebuild（seenTpl 去重后按最终 items 重建 _monthSrcUsed）作为兜底防御也很有效。');
  } else if (fn === 0) {
    L.push('判定：重建来源账本可消除全部出不满；放宽段排重残留 ' + x.below + '。');
  } else if (xn === 0) {
    L.push('判定：放宽段按 tplId 排重可消除全部出不满；重建账本残留 ' + f.below + '。');
  } else {
    L.push('判定：两种改法单独均不能完全消除，需 both（见上表）。');
  }
  /* 补充：更激进的 doAll 玩法（基线出不满率更高）交叉验证 */
  L.push('');
  L.push('补充交叉验证（doAll 全办玩法，40 局 × 24 月，同种子）：');
  var doAllRows = [];
  ['base', 'rebuild', 'relaxed', 'both'].forEach(function (mode) {
    var out = cpf.execFileSync(process.execPath, [
      path.join(__dirname, '_probe_eventsupply.js'), '40', '24', 'doAll', mode
    ], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    var mm = out.match(/非突发 <8 的月份: (\d+ \/ \d+) = ([\d.]+%)/);
    doAllRows.push(mode + '：' + (mm ? mm[1] + ' (' + mm[2] + ')' : '?'));
  });
  doAllRows.forEach(function (r) { L.push('  ' + r); });
  L.push('  说明：doAll 极端玩法下残留 1~2 例属另一类边界——来源尚有名额(people 1/2)，但池内剩余候选全被');
  L.push('        上月露面冷却 wasLast / fp 冷却挡住（seed253421 1-12，非本次 dedupe/账本根因），属防重复的设计取舍。');
  var outPath = path.join(__dirname, '_probe_eventsupply_fixed_out.txt');
  fs2.writeFileSync(outPath, L.join('\n') + '\n', 'utf8');
  console.log(L.join('\n'));
  console.log('\n已写入：' + outPath);
  process.exit(0);
}

var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) {
  console.error('加载失败：', LOADED.bad);
  process.exit(1);
}
var E = ST.rt.engine, G = ST.svc.gen, P = ST.svc.pool, EN = ST.svc.entry,
    I = ST.svc.inst, PL = ST.svc.pool;

var NSEEDS = parseInt(process.argv[2], 10) || 40;
var NMONTHS = parseInt(process.argv[3], 10) || 24;
var STRATEGY = process.argv[4] || 'do4';   // do4(八选四) | doAll | none

/* 来源账本探针：统计每月「投放阶段」_bumpSrc 次数（忽略修复补丁重建账本的二次 bump）。
 * 若它 > 最终「会 bump 的卡」数，说明 final dedupe 按 tplId 删卡时没有回滚账本。 */
var bumpLog = {}, _initMonth = null, _initCalls = 0, _inRebuild = false;
var _origBump = P._bumpSrc, _origInit = P.initMonthSrc;
P.initMonthSrc = function (s) {
  var mi = P.monthIndex(s);
  if (mi !== _initMonth) { _initMonth = mi; _initCalls = 0; }
  _initCalls++;
  _inRebuild = (_initCalls > 1);   // 同月第二次 init = 修复补丁的重建，不计入探针日志
  return _origInit(s);
};
P._bumpSrc = function (s, k) {
  if (!_inRebuild) bumpLog[k] = (bumpLog[k] || 0) + 1;
  return _origBump(s, k);
};

/* ---- 模板索引 / 工具 ---- */
var ALL = (ST.content && (ST.content.all ? ST.content.all() : ST.content.templates)) || [];
var BYID = {};
ALL.forEach(function (t) { BYID[t.id] = t; });
function srcOf(id) { var t = BYID[id]; return t ? (t.source || 'bureau') : '?'; }
function lineOf(id) { var t = BYID[id]; return t ? (t.line || 'gov') : '?'; }

function histogram(arr) {
  var h = {};
  arr.forEach(function (v) { h[v] = (h[v] || 0) + 1; });
  return h;
}
function fmtHist(h) {
  return Object.keys(h).map(Number).sort(function (a, b) { return a - b; })
    .map(function (k) { return k + ':' + h[k]; }).join('  ');
}
function pct(n, d) { return d ? (100 * n / d).toFixed(1) + '%' : '-'; }

/* 还原每次月末投放时的「来源账本 vs 上限」以及池内剩余候选来源，用于归因 */
function srcLedger(s) {
  var out = {};
  ['own', 'cross', 'bureau', 'people'].forEach(function (k) {
    out[k] = (P._srcUsed(s, k)) + '/' + P.srcCap(k, G.SLOTS);
  });
  return out;
}
/* 池里此刻「尚未上台、理论上还能推」的条目按来源统计（粗略：不逐条跑冷却） */
function poolRemainSrc(s, usedTpl) {
  var out = {};
  (s.pool || []).forEach(function (it) {
    if (it.inMonth || it.esc || usedTpl[it.tplId] || !BYID[it.tplId]) return;
    var k = srcOf(it.tplId);
    out[k] = (out[k] || 0) + 1;
  });
  return out;
}

/* 模拟一局：从开局到 NMONTHS 个月 */
function sim(seed) {
  bumpLog = {};
  var s = E.newRun(seed);
  var startBumps = Object.assign({}, bumpLog);
  EN.accept(s);                       // 真实玩家「选岗就位」后的开局状态
  bumpLog = {};
  var rec = { seed: seed, line: I.lineOf(s), dept: s.post.deptName,
    startPool: (s.pool || []).length, startBumps: startBumps,
    months: [], below: [], viewDiff: [] };

  for (var mi = 0; mi < NMONTHS; mi++) {
    var me = s.monthEvents || { items: [] };
    var items = me.items || [];
    var nonInc = items.filter(function (x) { return x && !x.incident; });
    var usedTpl = {};
    items.forEach(function (x) { if (x && x.tplId) usedTpl[x.tplId] = 1; });
    var srcCnt = {};
    items.forEach(function (x) { if (x && !x.incident) { var k = srcOf(x.tplId); srcCnt[k] = (srcCnt[k] || 0) + 1; } });

    /* D. 界面可见性：items 中有多少能被 G.instances 渲染成卡片（非突发） */
    var visible = 0, visibleNonInc = 0;
    try {
      var ins = G.instances(s);
      visible = ins.length;
      visibleNonInc = ins.filter(function (v) { return !v.incident; }).length;
    } catch (e) { visible = -1; visibleNonInc = -1; }

    /* 本月「会 bump 来源账本」的卡：日常池卡 + 现生成卡（派生/链/突发不 bump） */
    var plain = items.filter(function (x) {
      return x && !x.incident && !x.derived && !x.chain && x.tplId !== 'chain';
    }).length;
    var bumpTotal = Object.keys(bumpLog).reduce(function (a, k) { return a + bumpLog[k]; }, 0);

    var row = {
      m: mi + 1, y: s.date.y, mo: s.date.m,
      n: items.length, nNonInc: nonInc.length,
      pool: (s.pool || []).length, push: G.pushable(s),
      derived: items.filter(function (x) { return x && x.derived; }).length,
      incident: items.filter(function (x) { return x && x.incident; }).length,
      chain: items.filter(function (x) { return x && (x.chain || x.tplId === 'chain'); }).length,
      visibleNonInc: visibleNonInc, plain: plain, bumpTotal: bumpTotal,
      bumps: Object.assign({}, bumpLog),
      src: srcCnt, ledger: srcLedger(s), remain: poolRemainSrc(s, usedTpl)
    };
    rec.months.push(row);
    if (nonInc.length < G.SLOTS) rec.below.push(row);
    /* 只比「非突发」：突发本就走弹窗不进列表，items=n+1/可见=n 属正常，不算隐藏 */
    if (visibleNonInc >= 0 && visibleNonInc < nonInc.length)
      rec.viewDiff.push({ n: nonInc.length, v: visibleNonInc, y: s.date.y, mo: s.date.m });

    /* 玩家操作：八选四 / 全办 / 不办 */
    if (STRATEGY !== 'none') {
      var todo = nonInc.filter(function (x) { return x.tplId !== 'chain'; });
      if (STRATEGY === 'do4') todo = todo.slice(0, 4);
      todo.forEach(function (x) { try { G.markDone(s, x.uid, 0); } catch (e) {} });
    }
    if (s.over) break;
    bumpLog = {};                     // 下个月的投放从这里开始记账
    E.nextMonth(s);
  }
  return rec;
}

/* ======================= 跑批 ======================= */
console.log('加载脚本数=' + LOADED.count + ' 失败=' + LOADED.bad.length);
console.log('配置: SLOTS=' + G.SLOTS + ' TARGET=' + G.TARGET + ' THETA=' + G.THETA +
  ' COOL=' + P.COOL + ' FP_COOL=' + G.FP_COOL + ' MAX_PER_TPL=' + G.MAX_PER_TPL +
  ' SRC=' + JSON.stringify(P.SRC_QUOTA));
console.log('模板总数=' + ALL.length + '  本地图=' + NSEEDS + '局 × ' + NMONTHS + '月  玩法=' + STRATEGY);

var t0 = Date.now();
var runs = [];
for (var sd = 1; sd <= NSEEDS; sd++) runs.push(sim(sd * 7919 + 13));
var secs = ((Date.now() - t0) / 1000).toFixed(1);

/* ---- A. 件数分布 ---- */
var allN = [], allNonInc = [], allPool = [], allPush = [];
var belowRows = [], lineCount = {};
runs.forEach(function (r) {
  lineCount[r.line] = (lineCount[r.line] || 0) + 1;
  r.months.forEach(function (m) {
    allN.push(m.n); allNonInc.push(m.nNonInc); allPool.push(m.pool); allPush.push(m.push);
    if (m.nNonInc < G.SLOTS) belowRows.push({ seed: r.seed, line: r.line, dept: r.dept, m: m });
  });
});
function stats(a) {
  var s = a.slice().sort(function (x, y) { return x - y; });
  return 'min=' + s[0] + ' p10=' + s[Math.floor(s.length * 0.1)] +
    ' med=' + s[Math.floor(s.length / 2)] + ' p90=' + s[Math.floor(s.length * 0.9)] +
    ' max=' + s[s.length - 1] + ' avg=' + (a.reduce(function (x, y) { return x + y; }, 0) / a.length).toFixed(1);
}
console.log('\n===== A. 月清单件数分布（共 ' + allN.length + ' 个「局·月」样本，耗时 ' + secs + 's）=====');
console.log('条线覆盖: ' + JSON.stringify(lineCount));
console.log('items.length(=含突发/派生/链) 分布: ' + fmtHist(histogram(allN)));
console.log('非突发件数(玩家实际能点的日常卡) 分布: ' + fmtHist(histogram(allNonInc)));
console.log('items.length 统计: ' + stats(allN));
console.log('非突发件数 统计: ' + stats(allNonInc));
var firstN = runs.map(function (r) { return r.months[0] ? r.months[0].nNonInc : 0; });
console.log('开局首月(玩家第一屏) 非突发件数分布: ' + fmtHist(histogram(firstN)) +
  '  <8 局数=' + firstN.filter(function (x) { return x < G.SLOTS; }).length + '/' + firstN.length);
console.log('非突发 <8 的月份: ' + belowRows.length + ' / ' + allNonInc.length + ' = ' + pct(belowRows.length, allNonInc.length));
console.log('  其中 7件=' + belowRows.filter(function (r) { return r.m.nNonInc === 7; }).length +
  ' 6件=' + belowRows.filter(function (r) { return r.m.nNonInc === 6; }).length +
  ' ≤5件=' + belowRows.filter(function (r) { return r.m.nNonInc <= 5; }).length);

/* ---- B. 池量曲线 ---- */
console.log('\n===== B. s.pool.length 月度变化 =====');
var startPools = runs.map(function (r) { return r.startPool; });
console.log('开局池量(ensureYear(true)直出) 分布: ' + fmtHist(histogram(startPools)));
console.log('开局池量 统计: ' + stats(startPools));
console.log('抽样池量(全部月): ' + stats(allPool));
console.log('抽样可推数(全部月): ' + stats(allPush));
var perMonth = [];
for (var mm = 0; mm < NMONTHS; mm++) {
  var ps = runs.map(function (r) { return r.months[mm] ? r.months[mm].pool : null; }).filter(function (x) { return x != null; });
  if (ps.length) perMonth.push((mm + 1) + ':' + (ps.reduce(function (a, b) { return a + b; }, 0) / ps.length).toFixed(0));
}
console.log('池量逐月均值: ' + perMonth.join(' '));

/* ---- C. <8 件月份归因 ---- */
console.log('\n===== C. 非突发 <8 件月份归因（最多打印 25 条）=====');
belowRows.slice(0, 25).forEach(function (r) {
  var m = r.m;
  console.log('  seed' + r.seed + ' [' + r.line + '/' + r.dept + '] ' + m.y + '-' + m.mo +
    ' 件=' + m.nNonInc + ' 池=' + m.pool + ' 可推=' + m.push +
    ' 派生=' + m.derived + ' 突发=' + m.incident + ' 链=' + m.chain +
    ' 来源=' + JSON.stringify(m.src) + ' 账本=' + JSON.stringify(m.ledger) +
    ' bump=' + m.bumpTotal + '(实卡' + m.plain + ')' +
    ' 剩余池源=' + JSON.stringify(m.remain));
});
/* 归因聚合：低于 8 件时，是否所有「剩余可推候选」都卡在来源满额 */
var blockedBySrc = 0, poolDry = 0, coolDry = 0;
belowRows.forEach(function (r) {
  var m = r.m, rem = m.remain || {}, led = m.ledger || {};
  var anyRoom = false, anyLeft = false;
  Object.keys(rem).forEach(function (k) {
    if (rem[k] <= 0) return;
    anyLeft = true;
    var parts = (led[k] || '0/0').split('/');
    if ((+parts[0]) < (+parts[1])) anyRoom = true;
  });
  if (!anyLeft) poolDry++;
  else if (!anyRoom) blockedBySrc++;
  else coolDry++;
});
console.log('归因汇总: 剩余池候选被来源配额全卡住=' + blockedBySrc +
  '  池内确无剩余候选=' + poolDry + '  有名额且不缺候选(冷却/去重/指纹)=' + coolDry);
/* 关键验证：账本 bump 次数是否 > 最终会 bump 的卡数（= final dedupe 删卡未回滚账本） */
var over = belowRows.filter(function (r) { return r.m.bumpTotal > r.m.plain; });
console.log('其中「来源账本 bump 数 > 最终卡数」(dedupe 吞卡未回滚) = ' + over.length + ' / ' + belowRows.length);
var allOver = [];
runs.forEach(function (r) { r.months.forEach(function (m) { allOver.push(m.bumpTotal - m.plain); }); });
console.log('全样本 bump-plain 差值 >0 的月份=' + allOver.filter(function (x) { return x > 0; }).length +
  ' / ' + allOver.length + '，最大差值=' + Math.max.apply(null, allOver));

/* ---- D. 界面可见性差异 ---- */
console.log('\n===== D. items.length vs 可渲染卡片数（非突发）=====');
var diffRows = [];
runs.forEach(function (r) { r.viewDiff.forEach(function (d) { diffRows.push({ seed: r.seed, line: r.line, d: d }); }); });
console.log('出现「items 有但卡片渲染不出」的月份: ' + diffRows.length + ' / ' + allN.length);
diffRows.slice(0, 15).forEach(function (r) {
  console.log('  seed' + r.seed + ' [' + r.line + '] ' + r.d.y + '-' + r.d.mo +
    ' items=' + r.d.n + ' 可见=' + r.d.v);
});

/* ---- E. ensureYear(true) 缺口深挖 ---- */
console.log('\n===== E. ensureYear(s,true) 为何到不了 ' + G.TARGET + ' =====');
(function () {
  var rows = [];
  var sample = runs.slice(0, Math.min(12, runs.length));
  sample.forEach(function (r) {
    var s = E.newRun(r.seed);
    EN.accept(s);
    /* 当前岗位下可推的模板全集 */
    var pickable = I.pickable(s, ALL);
    var pushable = P.pushable(s, ALL);
    var ownLine = pickable.filter(function (t) { return (t.line || 'gov') === I.lineOf(s); });
    /* 直接强制重建一次，统计 added / 池量 / 模板种类 / 指纹种类 */
    s.pool = [];
    var added = 0, guard = 0, a1 = G.refill(s); added += a1;
    while (s.pool.length < G.TARGET && (a1 = G.refill(s)) > 0 && ++guard < 4) added += a1;
    var tplKinds = {}, fpKinds = {};
    s.pool.forEach(function (it) { tplKinds[it.tplId] = 1; fpKinds[it.fp || ('none:' + it.uid)] = 1; });
    rows.push({ seed: r.seed, line: I.lineOf(s), pool: s.pool.length,
      added: added, rounds: guard + 1,
      pickable: pickable.length, ownLine: ownLine.length, pushable: pushable.length,
      tplKinds: Object.keys(tplKinds).length, fpKinds: Object.keys(fpkindsSafe(fpKinds)).length,
      upper: Math.min(pickable.length * G.MAX_PER_TPL, G.TARGET) });
  });
  function fpkindsSafe(o) { return o; }
  rows.forEach(function (x) {
    console.log('  seed' + x.seed + ' [' + x.line + '] 池=' + x.pool + '/' + G.TARGET +
      ' 添=' + x.added + '(轮' + x.rounds + ')' +
      ' 可选模板=' + x.pickable + '(本线' + x.ownLine + ')' +
      ' 可玩=' + x.pushable + ' 池内模板种=' + x.tplKinds + ' 指纹种=' + x.fpKinds +
      ' 理论上限=' + x.upper);
  });
  var deficit = rows.filter(function (x) { return x.pool < G.TARGET; });
  console.log('  缺口样本 ' + deficit.length + '/' + rows.length +
    '；缺口区间 ' + (deficit.length ? Math.min.apply(null, deficit.map(function (x) { return x.pool; })) + '~' +
      Math.max.apply(null, deficit.map(function (x) { return x.pool; })) : '无'));
})();

console.log('\n完成。');
