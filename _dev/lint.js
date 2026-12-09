/* 内容层校验：模板结构 + 22 格覆盖率 + 选项档位分布
 * 用法：node _dev/lint.js
 * 退出码 0＝全绿，1＝有问题 */
var path = require('path');
var fs = require('fs');
var vm = require('vm');
var ROOT = path.resolve(__dirname, '..');
/* 部分内容层文件（如 dept-more.js）按浏览器写法 `})(window.ST);` 收尾，
 * 全量加载时必须先给 global.window 一个指向。 */
global.window = global;

/* 0) 全量语法检查（不执行）：任何一个 .js 有语法错都要在 lint 阶段报出来。
 * 教训：L5-content/names.js 曾漏了一个逗号，lint 没加载它所以没发现，
 * 直到浏览器里整局白屏。内容层文件多，逐条 require 的清单很容易漏。 */
(function syntaxCheck() {
  function walk(dir) {
    fs.readdirSync(dir).forEach(function (name) {
      if (name === '_dev' || name === '_shot' || name === 'node_modules') return;
      var p = path.join(dir, name);
      var st = fs.statSync(p);
      if (st.isDirectory()) { walk(p); return; }
      if (!/\.js$/.test(name)) return;
      var src = fs.readFileSync(p, 'utf8');
      try { new vm.Script(src, { filename: p }); }
      catch (e) {
        console.error('❌ 语法错误 ' + path.relative(ROOT, p) + '：' + e.message);
        process.exitCode = 1;
      }
    });
  }
  walk(ROOT);
  if (process.exitCode) { console.error('语法检查未通过，终止。'); process.exit(1); }
})();

var FILES = [
  'L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/decision-play', 'L0-config/score',
  'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move',
  'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
  'L0-config/ending',
  'L1-model/state', 'L2-services/rng', 'L2-services/template', 'L2-services/linkage',
  'L5-content/names', 'L5-content/orgs', 'L5-content/matters',
  'L5-content/flavorwords', 'L5-content/linewords',
  'L5-content/lines/index', 'L5-content/lines/gov', 'L5-content/lines/gov-inner','L5-content/lines/dev','L5-content/lines/fin','L5-content/lines/pub','L5-content/lines/edu','L5-content/lines/dept', 'L5-content/lines/mca', 'L5-content/lines/hrss', 'L5-content/lines/medins', 'L5-content/lines/health', 'L5-content/lines/natres', 'L5-content/lines/housing', 'L5-content/lines/mee', 'L5-content/lines/mem', 'L5-content/lines/samr', 'L5-content/lines/tax', 'L5-content/lines/tobacco', 'L5-content/lines/fsr', 'L5-content/lines/power', 'L5-content/lines/transport', 'L5-content/lines/commerce', 'L5-content/lines/agri', 'L5-content/lines/miit', 'L5-content/lines/org', 'L5-content/lines/prop', 'L5-content/lines/polaff', 'L5-content/lines/united', 'L5-content/lines/cyber', 'L5-content/lines/office', 'L5-content/lines/policy', 'L5-content/lines/justice', 'L5-content/lines/culture', 'L5-content/lines/audit', 'L5-content/lines/npc', 'L5-content/lines/court', 'L5-content/lines/proc', 'L5-content/lines/superv','L5-content/lines/gov-more','L5-content/lines/dev-more','L5-content/lines/fin-more','L5-content/lines/pub-more'
];

/* 教训：固定清单总会漏（trap.js 就曾漏加载，于是「全绿」其实没校验到新内容）。
 * index 必须先加载（它定义 C.defineLine / C.addTemplates），其余线文件按目录全量加载。 */
(function lineFiles() {
  var dir = path.join(ROOT, 'L5-content/lines');
  fs.readdirSync(dir).filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
    .sort().forEach(function (f) {
      var rel = 'L5-content/lines/' + f.replace(/\.js$/, '');
      if (FILES.indexOf(rel) < 0) FILES.push(rel);
    });
})();
var browser = require('./_loadbrowser')({ skipBoot:true });
if (browser.bad.length) throw new Error(browser.bad.join('\n'));
var ST = global.ST;

var C = ST.content, TPL = ST.svc.template;
var list = C.all();
var errs = [];

/* 1) 条线是否注册 */
list.forEach(function (t) {
  if (!C.lines[t.line]) errs.push((t.id || '(无id)') + '：所属条线未注册（' + t.line + '）');
  if (!C.lines[t.ownerLine] || /^(?:dept|xsys|link|follow|derive|trap|crisis|duty-)/.test(t.ownerLine))
    errs.push(t.id + '：未登记实际主责（' + t.ownerLine + '）');
  (t.variants ? Object.values(t.variants) : [t]).forEach(function (v) {
    var keys = new Set(v.opts.map(function (o) { return o.decide; }));
    if (v.opts.length !== 4 || ['accomplish','tradeoff','procedural','improper'].some(function (k) { return !keys.has(k); }))
      errs.push(t.id + '：四种决定不齐');
  });
});

/* 2) 逐张结构校验 */
var res = TPL.checkAll(list);
errs = errs.concat(res.errors);

/* 2b) 联动链（3.5.16）：链上每个模板 id、每个触发串都必须真实存在 */
if (ST.svc.linkage && ST.svc.linkage.check) errs = errs.concat(ST.svc.linkage.check());

/* 2c) xsys 挂闸口径（用户 2026-11-25 裁定）：跨系统线模板必须二选一——
 * 要么声明 sysGate 限定投放系统口，要么显式声明 crossAll: true（四方通用）。
 * 防止「民大审议意见整改」这类单口事务再敞开投给所有系统口（法院科员收到政府口整改单的穿帮）。 */
(function xsysGateCheck() {
  var SYS = ['gov', 'party', 'legal', 'disc', 'npc'];
  list.forEach(function (t) {
    if (t.line !== 'xsys') return;
    if (t.sysGate) {
      if (!Array.isArray(t.sysGate) || !t.sysGate.length) {
        errs.push(t.id + '：sysGate 必须是非空数组');
      } else {
        t.sysGate.forEach(function (g) {
          if (SYS.indexOf(g) < 0) errs.push(t.id + '：sysGate 含未知系统口「' + g + '」（合法：' + SYS.join('/') + '）');
        });
      }
      if (t.crossAll) errs.push(t.id + '：sysGate 与 crossAll 同时声明，口径矛盾');
    } else if (!t.crossAll) {
      errs.push(t.id + '：xsys 模板既无 sysGate 也无 crossAll——单口事务须挂 sysGate，四方通用须显式 crossAll: true');
    }
  });
})();

/* 2d) 条线专属词表口径（2026-11-25 治本）：lineWords 的条线必须已注册、
 * 簇必须合法、词必须是非空字符串数组——防止词表键名打错后静默失效。 */
(function lineWordsCheck() {
  var LW = C.lineWords;
  if (!LW) { errs.push('lineWords 未定义（L5-content/linewords.js 未加载？）'); return; }
  var CL = (ST.cfg.slot.clusters || []).map(function (c) { return c.key; });
  Object.keys(LW).forEach(function (ln) {
    if (!C.lines[ln]) { errs.push('lineWords[' + ln + ']：条线未注册'); return; }
    var tab = LW[ln];
    Object.keys(tab).forEach(function (ck) {
      if (CL.indexOf(ck) < 0) { errs.push('lineWords[' + ln + '][' + ck + ']：未知领域簇'); return; }
      if (!Array.isArray(tab[ck]) || !tab[ck].length) {
        errs.push('lineWords[' + ln + '][' + ck + ']：必须是非空词数组');
        return;
      }
      tab[ck].forEach(function (w) {
        if (typeof w !== 'string' || !w.trim()) errs.push('lineWords[' + ln + '][' + ck + ']：含非字符串或空词');
      });
    });
  });
})();

/* 3) 22 格覆盖：每个合法格至少 1 张，目标 2 张 */
var M = ST.cfg.matrix;
var cells = M.cells.map(function (c) { return { key: c.key, role: c.role, phase: c.phase }; });
var cover = [], missing = [];
cells.forEach(function (c) {
  var n = C.byCell('gov', c.role, c.phase).length;
  cover.push({ cell: c.key, n: n });
  if (n === 0) missing.push(c.key);
});

/* 4) 版面输出 */
console.log('='.repeat(64));
console.log('内容层校验 · 条线 ' + Object.keys(C.lines).length + ' 条 / 模板 ' + list.length + ' 张');
console.log('='.repeat(64));

var st = TPL.stats(list);
console.log('\n[id 格式] ' + res.count + ' 张，唯一 id ' + res.ids + ' 个');
console.log('[角色位分布] ' + M.roles.map(function (r) {
  return r + ':' + (st.byRole[r] || 0);
}).join('  '));
console.log('[阶段分布] ' + [1, 2, 3, 4, 5, 6, 7].map(function (p) {
  return p + ':' + (st.byPhase[p] || 0);
}).join('  '));
console.log('[量级分布] ' + ST.cfg.scale.S.map(function (s) {
  return 'S' + s + ':' + (st.bySize[s] || 0);
}).join('  '));
console.log('[选项档位] ' + ST.cfg.settle.tiers.map(function (t) {
  return t + ':' + (st.byTier[t] || 0);
}).join('  '));

console.log('\n[22 格覆盖]（每格目标 2 张）');
var line = '';
cover.forEach(function (c, i) {
  var mark = c.n === 0 ? '✗' : (c.n >= 2 ? '✓' : '·');
  line += ' ' + c.cell + ':' + c.n + mark;
  if ((i + 1) % 7 === 0) { console.log(' ' + line); line = ''; }
});
if (line) console.log(' ' + line);

if (missing.length) {
  console.log('\n!! 空格（' + missing.length + '）：' + missing.join(' '));
}

if (errs.length) {
  console.log('\n!! 结构问题（' + errs.length + '）：');
  errs.forEach(function (e) { console.log('   - ' + e); });
} else {
  console.log('\n✅ 结构校验全部通过');
}

var bad = errs.length + missing.length;
console.log('\n' + (bad === 0 ? '✅ 全绿（0 问题）' : '❌ 有 ' + bad + ' 个问题待修'));
process.exit(bad === 0 ? 0 : 1);
