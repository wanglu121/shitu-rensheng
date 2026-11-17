'use strict';
/* ============================================================================
 * _dev/fix-subject-words.js —— 一次性迁移（2026-11-18 用户语料纠偏）
 * ----------------------------------------------------------------------------
 * 背景：M5「{subject}的补偿标准」/ E5「{subject}的补贴发错了」「{subject}名单
 * 核到第三遍」三个 people 框架的 subject 原先从簇池抽词，抽到「粮食烘干仓储
 * 设施」「粮食运输绿色通道」这类为民服务项目，语义拧成「服务项目给群众分
 * 补偿款」。框架已加 subjectWords 专属词表（gen-frames-people.js，唯一真源），
 * 本脚本把已生成到 gen-*.js 的存量副本就地补上 slots.subject.words。
 * 读写逻辑与 gen-batch.js 同构，重复运行幂等。
 * 用法：node _dev/fix-subject-words.js
 * ========================================================================== */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const frames = require('./gen-frames-people.js');
const BY_TITLE = {};
frames.forEach(f => { if (f.subjectWords) BY_TITLE[f.title] = f.subjectWords; });
if (!Object.keys(BY_TITLE).length) { console.error('框架库没有 subjectWords，先改框架再跑本脚本'); process.exit(1); }

/* ---- 与 gen-batch.js 同构的读/写 ---- */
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
function writeLineFile(line, all) {
  const p = path.join(ROOT, 'L5-content', 'lines', 'gen-' + line + '.js');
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
}

const dir = path.join(ROOT, 'L5-content', 'lines');
const files = fs.readdirSync(dir).filter(f => /^gen-.*\.js$/.test(f)).sort();
let patched = 0, filesTouched = 0;
files.forEach(f => {
  const line = f.replace(/^gen-/, '').replace(/\.js$/, '');
  const list = readExistingGen(line);
  let changed = 0;
  list.forEach(t => {
    const words = BY_TITLE[t.title];
    if (words && t.slots && t.slots.subject && !t.slots.subject.words) {
      t.slots.subject = { kind: 'word', words: words.slice() };
      changed++;
    }
  });
  if (changed) {
    writeLineFile(line, list);
    filesTouched++; patched += changed;
    console.log('  ' + f + '：补 ' + changed + ' 张');
  }
});
console.log('共修补 ' + patched + ' 张（' + filesTouched + ' 个文件）');
