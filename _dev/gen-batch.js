'use strict';
/* ============================================================================
 * _dev/gen-batch.js —— 4:1:1:2 配平生成器（用户 2026-11-14 裁定口径）
 * ----------------------------------------------------------------------------
 * 严格按总数稀释：存量全保留，按「最小 8 倍数 T」算各来源缺口，新增模板补齐。
 * 框架库：_dev/gen-frames-*.js（own 38 / people 10 / cross 8 / bureau 6 个框架），
 * 每框架 × 线内簇词组合产出模板，确定性输出、逐张 T.check、id 变体字母避让。
 * 用法：node _dev/gen-batch.js <line>...   例：node _dev/gen-batch.js dev dept pub fin
 * 产出：L5-content/lines/gen-<line>.js + index.html script 标签
 * ========================================================================== */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const { ST } = require('./_loadbrowser.js')();

/* ---- 框架库装载：按 cell 分组 ---- */
function group(list) {
  const m = {};
  list.forEach(f => { (m[f.cell] = m[f.cell] || []).push(f); });
  return m;
}
const ownFrames = group([].concat(
  require('./gen-frames-own-c.js'), require('./gen-frames-own-d.js'),
  require('./gen-frames-own-e.js'), require('./gen-frames-own-mp.js')));
const peopleFrames = group(require('./gen-frames-people.js'));
const crossFrames = group(require('./gen-frames-cross.js'));
const bureauFrames = group(require('./gen-frames-bureau.js'));
const FRAMESETS = { own: ownFrames, people: peopleFrames, cross: crossFrames, bureau: bureauFrames };

/* ---- 缺口计算（与 _dev/ratio-audit.js 同口径）---- */
function gaps(line) {
  const cur = { own: 0, bureau: 0, cross: 0, people: 0 };
  ST.content.templates.forEach(t => {
    if (t.line === line && cur[t.source] !== undefined) cur[t.source]++;
  });
  let T = Math.max(cur.own * 2, cur.bureau * 8, cur.cross * 8, cur.people * 4);
  T = Math.ceil(T / 8) * 8;
  return {
    cur, T,
    need: { own: T / 2 - cur.own, bureau: T / 8 - cur.bureau, cross: T / 8 - cur.cross, people: T / 4 - cur.people }
  };
}

/* ---- id 变体字母：该线该格已用字母避让 ---- */
function collectUsedLetters(line) {
  const used = {};
  ST.content.templates.forEach(t => {
    if (t.line !== line || !t.id) return;
    const m = /^([a-z][a-z0-9]*)\.([A-Z]\d)\.([a-z])$/.exec(t.id);
    if (!m) return;
    const k = m[1] + '.' + m[2];
    (used[k] = used[k] || new Set()).add(m[3]);
  });
  return used;
}
function nextLetter(used, key) {
  const set = (used[key] = used[key] || new Set());
  for (let c = 97; c <= 122; c++) {
    const ch = String.fromCharCode(c);
    if (!set.has(ch)) { set.add(ch); return ch; }
  }
  return null;
}

/* ---- 组装一张模板 ---- */
/* 线级专属词表（2026-11-20 用户语料纠偏）：教育等条线注册的 clusters 里没有
 * 本线专属簇（edu 线挂 livelihood），subject 从簇池抽词会串到「医保基金使用
 * 摸底表」——生成端按线写死 subject 专属词表，从根上断掉跨线抽词。 */
const LINE_SUBJECT_WORDS = {
  edu: ['义务教育经费保障', '校舍安全改造', '学生营养改善计划', '教师编制核定',
        '校外培训机构监管', '学生资助资金发放', '校园食品安全检查', '义务教育优质均衡',
        '学前教育普及普惠', '职业教育产教融合', '学校体育场馆开放', '中小学生研学实践',
        '控辍保学台账', '校园安全防线', '教育信息化装备', '民办学校规范管理',
        '教师减负清单', '学生心理健康教育', '乡村小规模学校', '招生计划编制']
};
function buildTpl(line, cell, frame, cluster, source, letter) {
  const role = cell[0], phase = parseInt(cell.slice(1), 10);
  const opts = frame.opts.map(o => ({ tier: o.tier, mods: Object.assign({}, o.mods), text: o.text }));
  const flags = { overreach: false, corrupt: false, frontline: false };
  opts.forEach(o => {
    if (o.mods && o.mods.overreach) flags.overreach = true;
    if (o.mods && o.mods.corrupt) flags.corrupt = true;
  });
  const slots = JSON.parse(JSON.stringify(frame.slots));
  /* 语义敏感框架的专属词表（2026-11-18 用户语料纠偏）：框架可给 subjectWords
   * （数组，或按簇给对象），生成时写进 subject 槽 meta.words——
   * 「粮食烘干仓储设施的补偿标准」这类簇词错配从生成端断掉。 */
  const sw = frame.subjectWords && (Array.isArray(frame.subjectWords)
    ? frame.subjectWords : frame.subjectWords[cluster]);
  if (sw && slots.subject) slots.subject = { kind: 'word', words: sw.slice() };
  /* 线级词表兜底：框架未给词表而线有专属词表时，按线注入 */
  const lw = LINE_SUBJECT_WORDS[line];
  if (lw && slots.subject && slots.subject.kind === 'word' && !(slots.subject.words && slots.subject.words.length)) {
    slots.subject.words = lw.slice();
  }
  return {
    id: line + '.' + cell + '.' + letter,
    line, affair: frame.affair, phase, roles: [role],
    size: frame.size, cluster, source,
    urgency: frame.u, priority: frame.p, decay: frame.d,
    scope: frame.scope, flags,
    title: frame.title, body: frame.body,
    slots, opts
  };
}

/* ---- 轮转抽取：格位均匀铺开，同 (格,变体,簇) 只出一张 ----
 * 框架可用 only:[簇key] / not:[簇key] 声明簇适配范围（如「服务大厅吵架」
 * 不适配机关内部/科技/档案/统计簇），组队列时先过滤，避免语义错配组合。 */
function clusterFits(frame, cluster) {
  if (frame.only && !frame.only.includes(cluster)) return false;
  if (frame.not && frame.not.includes(cluster)) return false;
  return true;
}
function pick(framesByCell, lineClusters, need, source, line, used) {
  const cells = Object.keys(framesByCell);
  const queues = {};
  cells.forEach(cell => {
    const q = [];
    framesByCell[cell].forEach(frame => {
      lineClusters.filter(c => clusterFits(frame, c))
        .forEach(cluster => q.push({ cell, frame, cluster }));
    });
    queues[cell] = q;
  });
  const out = [];
  let guard = need * 30 + 300;
  while (out.length < need && guard-- > 0) {
    let progressed = false;
    for (let ci = 0; ci < cells.length && out.length < need; ci++) {
      const cell = cells[ci], q = queues[cell];
      while (q.length) {
        const c = q.shift();
        const letter = nextLetter(used, line + '.' + cell);
        if (!letter) break;
        const tpl = buildTpl(line, cell, c.frame, c.cluster, source, letter);
        const errs = ST.svc.template.check(tpl);
        if (errs.length) { if (process.env.GEN_DEBUG) console.error('  skip ' + tpl.id + ': ' + errs[0]); continue; }
        out.push(tpl);
        progressed = true;
        break;
      }
    }
    if (!progressed) break;
  }
  return out;
}

/* ---- 读现有 gen-<line>.js（合并追加用，保证重复运行不丢已生成模板）----
 * 注意：gen 文件是 IIFE，取参表达式读 global.ST；必须临时把 global.ST 换成
 * 捕获桩，否则会向真实 ST 重复注册。 */
function readExistingGen(line) {
  const p = path.join(ROOT, 'L5-content', 'lines', 'gen-' + line + '.js');
  if (!fs.existsSync(p)) return [];
  const src = fs.readFileSync(p, 'utf8');
  const captured = [];
  const fakeST = { content: { addTemplates: function (list) { captured.push.apply(captured, list); } } };
  const realST = global.ST;
  global.ST = fakeST;
  try { new Function(src)(); } catch (e) { console.error('读取现有 ' + line + ' 失败：' + e.message); }
  global.ST = realST;
  return captured;
}

/* ---- 写 gen-<line>.js（现有 + 新增合并，按 id 去重）---- */
function writeLineFile(line, fresh) {
  const p = path.join(ROOT, 'L5-content', 'lines', 'gen-' + line + '.js');
  const seen = {}, all = [];
  readExistingGen(line).concat(fresh).forEach(t => {
    if (seen[t.id]) return;
    seen[t.id] = true;
    all.push(t);
  });
  const L = [];
  L.push('/* ============================================================================');
  L.push(' * L5-content/lines/gen-' + line + '.js —— 4:1:1:2 配平生成模板（' + all.length + ' 张）');
  L.push(' * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。');
  L.push(' * ========================================================================== */');
  L.push('(function (ST) {');
  L.push("  'use strict';");
  L.push('  ST.content.addTemplates([');
  all.forEach((t, i) => {
    L.push('    ' + JSON.stringify(t, null, 2).replace(/\n/g, '\n    ') + (i < all.length - 1 ? ',' : ''));
  });
  L.push("  ], '" + line + "');");
  L.push("})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));");
  fs.writeFileSync(p, L.join('\n') + '\n');
  return { p, total: all.length };
}

/* ---- index.html 注册 script 标签 ---- */
function ensureScriptTag(line) {
  const p = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(p, 'utf8');
  const src = 'L5-content/lines/gen-' + line + '.js';
  if (html.indexOf('"' + src + '"') >= 0) return false;
  const anchor = '  <script src="L5-content/lines/health-more7.js"></script>';
  if (html.indexOf(anchor) < 0) throw new Error('index.html 锚点未找到（health-more7.js）');
  html = html.replace(anchor, anchor + '\n  <script src="' + src + '"></script>');
  fs.writeFileSync(p, html);
  return true;
}

/* ============================== 主流程 ============================== */
const targets = process.argv.slice(2);
if (!targets.length) {
  console.error('用法：node _dev/gen-batch.js <line>...（例：dev dept pub fin）');
  process.exit(1);
}
let grandTotal = 0;
for (const line of targets) {
  if (!ST.content.lines[line]) { console.log('✗ ' + line + '：未注册条线，跳过'); continue; }
  const g = gaps(line);
  const used = collectUsedLetters(line);
  const clusters = ST.content.lines[line].clusters;
  const made = {};
  const all = [];
  ['own', 'bureau', 'cross', 'people'].forEach(src => {
    const n = Math.max(0, Math.round(g.need[src]));
    made[src] = 0;
    if (!n) return;
    const tpls = pick(FRAMESETS[src], clusters, n, src, line, used);
    made[src] = tpls.length;
    all.push(...tpls);
  });
  if (all.length) {
    const w = writeLineFile(line, all);
    ensureScriptTag(line);
    console.log('   gen-' + line + '.js 共 ' + w.total + ' 张（含既有生成批次）');
  }
  grandTotal += all.length;
  const needStr = ['own', 'bureau', 'cross', 'people']
    .map(s => s + ' ' + made[s] + '/' + Math.max(0, Math.round(g.need[s]))).join(', ');
  const full = ['own', 'bureau', 'cross', 'people'].every(s => made[s] >= Math.max(0, Math.round(g.need[s])));
  console.log((full ? '✓' : '△') + ' ' + line.padEnd(10) + ' 现状 ' +
    ['own', 'bureau', 'cross', 'people'].map(s => g.cur[s]).join('/') +
    ' → T=' + g.T + '；生成 ' + needStr + (full ? '' : '（组合池不足，未达满额）'));
}
console.log('\n合计生成 ' + grandTotal + ' 张。请运行：node _dev/lint.js && node _dev/ratio-audit.js && node platform/scripts/run-tests.js');
