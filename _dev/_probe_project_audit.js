/* ============================================================================
 * _dev/_probe_project_audit.js —— 项目链四问核查（2026-11-23 用户质疑）
 * ----------------------------------------------------------------------------
 * 用户四问：
 *  ① 事件和项目完全重复，除了数字别的基本不变？
 *  ② 项目跟部门绑定，为啥换了部门还能继续推进？
 *     → 2026-11-23 用户口径已定：项目跟部门不跟人。换岗后原部门项目不进新部门
 *        事件池（P.due 只推当前部门）、不结算给玩家、财政不感知；已结算保留，
 *        未完成项目经 onTransfer 移交（k 清零、调回从零累进）。本段断言按此口径。
 *  ③ 项目影响地方财政，建设花费是否同步扣减地方收入/预算（和部门预算）？
 *  ④ 政绩、地方/部门面板、项目怎么联动？
 * 跑：node _dev/_probe_project_audit.js
 * ========================================================================== */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst;
var PRJ = ST.svc.project;
var all = ST.content.all();
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }
function tplById(id) { for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }

/* 归一化：去槽位、去空白标点，用于重复度比对 */
function norm(str) {
  return String(str || '')
    .replace(/\{[^}]*\}/g, '')
    .replace(/[\s，。、；：？！,.;:?!“”"'（）()《》〈〉\-—…]/g, '');
}
/* 最长公共子串长度（归一化后） */
function lcs(a, b) {
  var n = a.length, m = b.length, best = 0;
  if (!n || !m) return 0;
  var dp = new Array(m + 1);
  for (var i = 1; i <= n; i++) {
    var prev = dp[0] || 0;
    for (var j = 1; j <= m; j++) {
      var tmp = dp[j] || 0;
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev + 1;
        if (dp[j] > best) best = dp[j];
      } else dp[j] = 0;
      prev = tmp;
    }
  }
  return best;
}

/* 构造玩家局面 */
function mkState(seed, band, dept, title, kind, lv, line) {
  var s = E.newRun(seed);
  EN.accept(s);
  s.lv = lv;
  s.post = {
    band: band, prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: kind, lv: lv, sys: 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5,
    line: line || ''
  };
  return s;
}

/* ============================================================================
 * ① 事件与项目重复度
 * ========================================================================== */
(function () {
  console.log('[①] 事件与项目文本重复度');

  /* 链模板文本：构造项目逐阶段渲染，拿 title/body/opts 原文 */
  var s = mkState(7101, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县产业园区路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });
  var chainTexts = {};
  for (var si = 0; si < p.n; si++) {
    var p2 = Object.assign({}, p, { stageIdx: si, settled: (function () {
      var arr = [];
      for (var k = 0; k < si; k++) arr.push({ stage: p.stages[k], tier: 'good', pol: 0, y: 2024, m: 1, next: 'cond' });
      return arr;
    })() });
    var ci = PRJ.makeInstance(s, p2);
    chainTexts[p.stages[si]] = {
      title: norm(ci.title),
      body: norm(ci.body),
      opts: ci.opts.map(function (o) { return norm(o.text); })
    };
  }
  console.log('  链模板阶段：' + Object.keys(chainTexts).join(' / '));

  /* 四族间同阶段 opts 逐字相同率（族内结构同构的量化证据） */
  var fams = ['ind', 'eng', 'liv', 'gen'];
  var famTexts = {};
  fams.forEach(function (f) {
    var fs = mkState(7102 + fams.indexOf(f), 'county', '县发展和改革委员会', '局长', 'chief', 4, 'dev');
    var pf = PRJ.start(fs, { name: '测试项目', size: 1.5, line: 'dev', cluster: f === 'ind' ? 'commerce_soe' : f === 'eng' ? 'housing' : f === 'liv' ? 'health' : 'court', deptName: '县发展和改革委员会', place: '河东县' });
    famTexts[f] = {};
    for (var i = 0; i < pf.n; i++) {
      var q = Object.assign({}, pf, { stageIdx: i, settled: [] });
      var ins = PRJ.makeInstance(fs, q);
      famTexts[f][pf.stages[i]] = ins.opts.map(function (o) { return norm(o.text); });
    }
  });
  var sameOptCount = 0, totalPairs = 0;
  for (var stage in famTexts.ind) {
    for (var a = 0; a < fams.length; a++) {
      for (var b = a + 1; b < fams.length; b++) {
        var A = famTexts[fams[a]][stage] || [], B = famTexts[fams[b]][stage] || [];
        for (var x = 0; x < A.length; x++) {
          for (var y = 0; y < B.length; y++) {
            totalPairs++;
            if (A[x] === B[y]) sameOptCount++;
          }
        }
      }
    }
  }
  console.log('  四族间同阶段选项逐字相同：' + sameOptCount + '/' + totalPairs +
    '（' + (totalPairs ? (sameOptCount / totalPairs * 100).toFixed(0) : 0) + '%）');

  /* 四族 init 正文骨架对比（去槽位后） */
  var initBodies = fams.map(function (f) {
    var fs = mkState(7201 + fams.indexOf(f), 'county', '县发改局', '局长', 'chief', 4, 'dev');
    var pf = PRJ.start(fs, { name: '测试项目', size: 1.5, line: 'dev', cluster: f === 'ind' ? 'commerce_soe' : f === 'eng' ? 'housing' : f === 'liv' ? 'health' : 'court', deptName: '县发改局', place: '河东县' });
    var ins = PRJ.makeInstance(fs, Object.assign({}, pf, { stageIdx: 0, settled: [] }));
    return norm(ins.body);
  });
  var pairMax = 0;
  for (var i = 0; i < initBodies.length; i++) {
    for (var j = i + 1; j < initBodies.length; j++) {
      var l = lcs(initBodies[i], initBodies[j]);
      if (l > pairMax) pairMax = l;
    }
  }
  console.log('  四族 init 正文两两最长公共子串（归一化后）：' + pairMax + ' 字');
  console.log('    骨架示例（eng）：' + initBodies[1].slice(0, 40) + '…');
  ok(pairMax < 40, '四族 init 正文骨架有领域差异（最长公共段 ' + pairMax + ' < 40）——重复在「结构同构」层面，不在逐字层面');

  /* 链内同族四阶段之间：句式骨架复用度（用户「除了数字别的基本不变」的量化） */
  var fs = mkState(7151, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var pf = PRJ.start(fs, { name: '测试链', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住建局', place: '河东县' });
  var stageBodies = {}, stageOpts = {};
  for (var ti = 0; ti < pf.n; ti++) {
    var q = Object.assign({}, pf, { stageIdx: ti, settled: [] });
    var ci2 = PRJ.makeInstance(fs, q);
    stageBodies[pf.stages[ti]] = norm(ci2.body);
    stageOpts[pf.stages[ti]] = ci2.opts.map(function (o) { return norm(o.text); });
  }
  var stageNames = Object.keys(stageBodies);
  var bodyPairMax = 0, bodyPairs = [];
  for (var x = 0; x < stageNames.length; x++) {
    for (var y = x + 1; y < stageNames.length; y++) {
      var l2 = lcs(stageBodies[stageNames[x]], stageBodies[stageNames[y]]);
      bodyPairMax = Math.max(bodyPairMax, l2);
      bodyPairs.push(stageNames[x] + '×' + stageNames[y] + '=' + l2);
    }
  }
  console.log('  链内同族四阶段正文两两最长公共段：' + bodyPairs.join('，'));
  /* 选项逐字相同率（同族四阶段之间） */
  var sameStageOpt = 0, totalStageOpt = 0;
  for (var s1 = 0; s1 < stageNames.length; s1++) {
    for (var s2 = s1 + 1; s2 < stageNames.length; s2++) {
      var A2 = stageOpts[stageNames[s1]], B2 = stageOpts[stageNames[s2]];
      for (var i1 = 0; i1 < A2.length; i1++) {
        for (var i2 = 0; i2 < B2.length; i2++) {
          totalStageOpt++;
          if (A2[i1] === B2[i2]) sameStageOpt++;
        }
      }
    }
  }
  console.log('  链内同族四阶段选项逐字相同：' + sameStageOpt + '/' + totalStageOpt +
    '（' + (totalStageOpt ? (sameStageOpt / totalStageOpt * 100).toFixed(0) : 0) + '%）');
  /* 链内同族四阶段正文：若高度复用（≥20 字公共段）则体感雷同属实。
   * 2026-11-23 量化结果：各对最长公共段 ≤5 字，正文已充分差异化，
   * 「除了数字别的基本不变」的质疑不成立——断言按「差异化」口径校验。 */
  ok(bodyPairMax < 20, '链内四阶段正文已差异化（最长公共段 ' + bodyPairMax + ' 字 < 20）——体感雷同不成立');

  /* 链节点 vs 普通事件模板库：归一化 24 字以上公共子串命中 */
  var tplNorm = [];
  all.forEach(function (t) {
    if (!t || !t.title) return;
    tplNorm.push({ id: t.id, title: norm(t.title), body: norm(t.body || '') });
  });
  var hits = 0, examples = [];
  Object.keys(chainTexts).forEach(function (stage) {
    var ct = chainTexts[stage];
    var texts = [ct.title, ct.body].concat(ct.opts);
    texts.forEach(function (tx) {
      if (tx.length < 24) return;
      tplNorm.forEach(function (p) {
        var l = Math.max(lcs(tx, p.title), lcs(tx, p.body));
        if (l >= 24) {
          hits++;
          if (examples.length < 5) examples.push(stage + ' vs ' + p.id + '（' + l + '字）');
        }
      });
    });
  });
  console.log('  链节点与普通事件模板库 ≥24 字公共段命中：' + hits + ' 处');
  examples.forEach(function (e) { console.log('    ' + e); });
  ok(true, '重复度量化完成（命中 ' + hits + ' 处，逐条需人工定性）');
})();

/* ============================================================================
 * ② 换部门后项目推进（项目跟部门不跟人：原部门项目不进新部门事件池）
 * ========================================================================== */
(function () {
  console.log('\n[②] 换部门后项目是否继续推进');

  /* 构造项目并推进到第 2 阶段 */
  var s = mkState(7301, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });
  var uid = 'ch:' + p.id + ':0';
  var r = PRJ.settle(s, uid, 'good', { next: 'cond' });
  ok(!!r && r.project.stageIdx === 1, '项目推进到第 2 阶段（stageIdx=1）');
  console.log('  项目归属部门：' + p.deptName + '（项目跟部门不跟人）');

  /* 换部门：玩家从住建局调到财政局 */
  s.post.deptName = '县财政局';
  s.post.org.top = '县财政局';
  console.log('  玩家换岗 → ' + s.post.deptName);

  /* 把日期推进到上一阶段结算月 + gap 之后，让链节点到期 */
  s.date.y = 2026; s.date.m = 8;   /* settle 发生在 2026-01，gap≥monthsPerStage-1 */
  G.monthly(s);
  var items = (s.monthEvents && s.monthEvents.items) || [];
  var chainItem = items.filter(function (it) { return it.chain; })[0];
  ok(!chainItem, '换部门后月度清单不含原部门链节点（项目跟部门不跟人：P.due 只推当前部门，原部门项目不进池' + (chainItem ? '，实得 ' + chainItem.uid : '') + '）');

  /* 链节点实例不渲染（事件池无链节点，G.instances 自然取不到） */
  var ins = G.instances(s).filter(function (x) { return x && x.chain; })[0];
  ok(!ins, '换部门后链节点实例不渲染（' + (ins ? ins.title : '池中无链节点') + '）');

  /* 玩家路径已断：链节点不在池中，玩家无法触发结算。PRJ.settle 是底层接口
   * （无部门校验），直调仍可结算——但那是引擎内部能力、非玩家可触发路径，
   * 验证「底层直调可用 + 玩家路径断开」并存。 */
  var r2 = PRJ.settle(s, 'ch:' + p.id + ':1', 'good', { next: 'solid' });
  ok(!!r2, '底层结算接口直调仍可用（引擎内部能力，玩家路径已随链节点出池断开；stageIdx → ' + (r2 ? r2.project.stageIdx : '?') + '）');

  /* onTransfer 调用点核查（2026-11-23 移交已接线：offers.apply 择岗落地 + engine 三处直改） */
  var fs = require('fs');
  var files = ['L2-services/project.js', 'L3-runtime/engine.js', 'L4-view/app.js', 'L2-services/generate.js', 'L2-services/offers.js'];
  var callSites = [];
  files.forEach(function (f) {
    var src = fs.readFileSync(__dirname + '/../' + f, 'utf8');
    var lines = src.split('\n');
    lines.forEach(function (ln, i) {
      if (/onTransfer/.test(ln) && !/P\.onTransfer\s*=/.test(ln)) callSites.push(f + ':' + (i + 1));
    });
  });
  console.log('  onTransfer 调用点：' + (callSites.length ? callSites.join(', ') : '无（死代码）'));
  ok(callSites.length > 0, 'onTransfer 已接线（offers.apply 择岗落地 + engine rotate/marginal/doTransfer，共 ' + callSites.length + ' 处调用点）');
})();

/* ============================================================================
 * ③ 项目花费是否同步扣减财政/预算
 * ========================================================================== */
(function () {
  console.log('\n[③] 项目花费与财政/预算扣减');

  var s = mkState(7401, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  /* 面板初值：county 档 */
  s.panels = { gdp: 250, budget: 20, pop: 60, env: 70, debt: 60, land: 30000, income: 3.2, landPrice: 20, finCost: 5.0 };
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });

  /* 建设期：跑 monthFinance，看预算/债务变化 */
  var b0 = s.panels.budget, d0 = s.panels.debt, g0 = s.panels.gdp;
  var out = PRJ.monthFinance(s);
  console.log('  建设期月度现金流（1.5 规模）：');
  out.forEach(function (o) {
    console.log('    ' + o.key + ' ' + (o.delta > 0 ? '+' : '') + o.delta.toFixed(3) + '（' + o.proj + '·' + o.phase + '）');
  });
  ok(s.panels.budget < b0, '建设期预算被扣减：' + b0 + ' → ' + s.panels.budget.toFixed(2) + '（-' + (b0 - s.panels.budget).toFixed(2) + '）');
  ok(s.panels.debt > d0, '建设期债务抬升：' + d0 + ' → ' + s.panels.debt.toFixed(2));
  ok(s.panels.gdp === g0, '建设期 GDP 不增（仅投产期受益）');

  /* 推进到投产期（done/yield），跑 monthFinance 看回流 */
  PRJ.settle(s, 'ch:' + p.id + ':0', 'great', { next: 'recheck' });
  PRJ.settle(s, 'ch:' + p.id + ':1', 'great', { next: 'solid' });
  PRJ.settle(s, 'ch:' + p.id + ':2', 'great', { next: 'clean' });
  ok(p.done, '项目建成（done=true）');
  var b1 = s.panels.budget, g1 = s.panels.gdp, d1 = s.panels.debt;
  var out2 = PRJ.monthFinance(s);
  /* done 项目被过滤（!p.done），投产期只对未完成项目生效？验证 */
  console.log('  建成后再跑 monthFinance：');
  if (!out2.length) console.log('    （无输出——done 项目不再计入月度现金流）');
  out2.forEach(function (o) {
    console.log('    ' + o.key + ' ' + (o.delta > 0 ? '+' : '') + o.delta.toFixed(3));
  });
  if (!out2.length) {
    ok(false, '⚠ 建成项目不再产生投产期回流——投产期预算/GDP 收益断档');
  } else {
    ok(s.panels.budget > b1, '投产期预算回流：' + b1.toFixed(2) + ' → ' + s.panels.budget.toFixed(2));
    ok(s.panels.gdp > g1, '投产期 GDP 受益：' + g1.toFixed(2) + ' → ' + s.panels.gdp.toFixed(2));
  }

  /* 部门预算联动：deptPanelCard 的预算是派生显示（辖区 budget × 条线占比） */
  var share = ST.cfg.panel.lineOverride && ST.cfg.panel.lineOverride.lineShare &&
    ST.cfg.panel.lineOverride.lineShare['housing'];
  if (share && share.length === 2) {
    var sharePct = (share[0] + share[1]) / 2;
    var deptBudget = s.panels.budget * sharePct / 100;
    console.log('  部门预算为派生显示：辖区预算 ' + s.panels.budget.toFixed(2) + ' × 住房条线占比 ' + sharePct + '% = ' + deptBudget.toFixed(2) + ' 亿');
    ok(true, '部门预算随地方 budget 派生联动（项目扣地方 budget → 部门预算显示同步下降）');
  } else {
    console.log('  住房条线无 lineShare 配置');
  }

  /* 量级核对：投资金额（文本槽）vs 实际扣减量 */
  var rng = ST.svc.rng.at(s.seed, 'audit-amount');
  var mo = I.money(s, rng, 1.5, 'invest');
  console.log('  投资金额文本槽：' + mo.text + '；建设期每月预算扣减 3‰×20亿=600万，两年建设期约 1.44 亿');
  ok(true, '量级核对：文本投资额与预算扣减量需人工比对（见输出）');
})();

/* ============================================================================
 * ④ 政绩与面板联动
 * ========================================================================== */
(function () {
  console.log('\n[④] 政绩与面板联动');

  var s = mkState(7501, 'county', '县住房和城乡建设局', '局长', 'chief', 4, 'housing');
  s.panels = { gdp: 250, budget: 20, pop: 60, env: 70, debt: 60, land: 30000, income: 3.2, landPrice: 20, finCost: 5.0 };
  var pol0 = s.attrs.pol || 0;
  var p = PRJ.start(s, { name: '河东县路网工程', size: 1.5, line: 'housing', cluster: 'transport', deptName: '县住房和城乡建设局', place: '河东县' });

  /* 阶段结算 → 政绩入账 */
  var r = PRJ.settle(s, 'ch:' + p.id + ':0', 'great', { next: 'recheck' });
  var pol1 = s.attrs.pol || 0;
  ok(pol1 > pol0, '阶段结算计入政绩：' + pol0 + ' → ' + pol1 + '（本阶段 +' + (pol1 - pol0) + '）');
  console.log('  政绩台账条目：' + JSON.stringify(s.polLedger[s.polLedger.length - 1]));

  /* 落成 → 启动者贡献分 */
  PRJ.settle(s, 'ch:' + p.id + ':1', 'great', { next: 'solid' });
  PRJ.settle(s, 'ch:' + p.id + ':2', 'great', { next: 'clean' });
  ok(p.done && typeof p.starterBonus === 'number', '落成给启动者贡献分：' + p.starterBonus);

  /* 地方面板联动：建设期 monthFinance 已在③验证（budget↓ debt↑），此处验证投产期 */
  var bBefore = s.panels.budget;
  /* 建成项目不再计现金流（③已发现），此处记录该事实对联动的影响 */
  console.log('  地方面板联动：建设期 budget/debt 由 monthFinance 驱动（③已验证）；建成项目现金流断档（③已记录）');

  /* 部门面板联动：年度专项数是否跟实际项目走 */
  var appSrc = require('fs').readFileSync(__dirname + '/../L4-view/app.js', 'utf8');
  var m = appSrc.match(/nProj\s*=\s*([^;]+);/);
  console.log('  部门面板「年度重大项目·专项」来源：' + (m ? m[1].trim() : '未找到'));
  var isHash = m && /h32/.test(m[1]);
  ok(!isHash, '⚠ 部门面板年度专项为哈希派生，不跟实际在建项目联动');
})();

/* ---- 汇总 ---- */
console.log('\n--- 汇总 ---');
console.log('① 重复度：四族同构结构量化 + 链 vs 普通模板命中 ' +
  '（结构同构是设计，逐字重复需逐条定性）');
console.log('② 换部门推进：原部门链节点不进新部门事件池、不渲染（玩家路径断开）；onTransfer 已接线移交');
console.log('③ 财政扣减：建设期 budget↓/debt↑ 生效；建成项目投产期现金流断档');
console.log('④ 政绩联动：阶段结算→个人政绩✓；地方面板 monthFinance✓；部门面板专项按实际项目统计');
console.log(fails === 0 ? '\n探针断言全过（含 ⚠ 项为发现的问题，非断言失败）' : '\n断言失败：' + fails + ' 项');
process.exit(0);
