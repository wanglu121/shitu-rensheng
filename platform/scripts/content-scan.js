'use strict';
/* Q16 内容红线扫描（N11）
 *  - 第 1 类「现实专名」：机械可判定，按 content-redlines.json 的词表扫描，命中即失败。
 *  - 第 2/3 类（现实事件影射 / 对具体个案的现实评价）：语义判断，脚本只输出人工复核清单，
 *    不自动判定 —— 避免把猜测写成既定事实。
 * 用法：node platform/scripts/content-scan.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const CFG = JSON.parse(fs.readFileSync(path.join(__dirname, 'content-redlines.json'), 'utf8'));
const SCAN_DIRS = ['L5-content', 'L0-config', 'L2-services', 'L3-runtime', 'L4-view', 'platform'];
const SCAN_EXT = ['.js', '.java', '.cs', '.json', '.md'];
const EXCLUDE = (CFG.excludePaths || []).map(p => p.replace(/\\/g, '/'));

function excluded(rel) {
  return EXCLUDE.some(p => rel === p || rel.indexOf(p) === 0 || rel.indexOf('/' + p) >= 0);
}

function walk(dir, out) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return;
  for (const name of fs.readdirSync(abs)) {
    const rel = path.join(dir, name).replace(/\\/g, '/');
    const full = path.join(ROOT, rel);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(rel, out);
    else if (SCAN_EXT.indexOf(path.extname(name).toLowerCase()) >= 0 && !excluded(rel)) out.push(rel);
  }
}

/* 保留字符串、模板文本和正则；开发注释不属于玩家可见文本。
 * 用空格保留注释位置，使扫描结果仍对应源文件行号。 */
function executableText(text) {
  let out = '', state = 'code', escaped = false, inClass = false, canRegex = true;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], next = text[i + 1];
    if (state === 'line') {
      out += c === '\n' || c === '\r' ? c : ' ';
      if (c === '\n') state = 'code';
      continue;
    }
    if (state === 'block') {
      if (c === '*' && next === '/') { out += '  '; i++; state = 'code'; }
      else out += c === '\n' || c === '\r' ? c : ' ';
      continue;
    }
    if (state !== 'code') {
      out += c;
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (state === 'regex') {
        if (c === '[') inClass = true;
        if (c === ']') inClass = false;
        if (c === '/' && !inClass) { state = 'code'; canRegex = false; }
      } else if (c === state) { state = 'code'; canRegex = false; }
      continue;
    }
    if (c === '/' && next === '/') { out += '  '; i++; state = 'line'; continue; }
    if (c === '/' && next === '*') { out += '  '; i++; state = 'block'; continue; }
    if (c === '"' || c === "'" || c === '`') { state = c; out += c; continue; }
    if (c === '/' && canRegex) { state = 'regex'; inClass = false; out += c; continue; }
    if (/[A-Za-z_$]/.test(c)) {
      let j = i + 1;
      while (j < text.length && /[A-Za-z0-9_$]/.test(text[j])) j++;
      const word = text.slice(i,j);
      out += word; i = j - 1;
      canRegex = /^(return|throw|case|delete|void|typeof|instanceof|in|of|yield|await)$/.test(word);
      continue;
    }
    out += c;
    if (!/\s/.test(c)) canRegex = /[=(:,;!&|?{[+\-*%<>]/.test(c);
  }
  return out;
}

function scan() {
  const files = [];
  SCAN_DIRS.forEach(d => walk(d, files));

  const terms = (CFG.forbiddenTerms || []).filter(t => typeof t === 'string' && t.length > 0);
  const runtimeTerms = (CFG.runtimeForbiddenTerms || []).filter(t => typeof t === 'string' && t.length > 0);
  const hits = [];
  const contentFiles = [];

  for (const rel of files) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (/L5-content\//.test(rel)) contentFiles.push(rel);
    else continue;   // 红线词表仅约束玩家可见的内容层（L5-content）；规则层引擎代码/注释/数据不在其列
    const lower = text.toLowerCase();
    terms.forEach(term => {
      /* 全量命中（2026-12-09：旧写法 indexOf 只报每文件每词第一处，
       * 同文件多处命中会漏报——修「国务院」两处只报一处）。 */
      const needle = term.toLowerCase();
      let from = 0, idx;
      while ((idx = lower.indexOf(needle, from)) >= 0) {
        /* 合法复合词不误报：财政协商/财政协调/财政协同、民政协调、
         * 行政协议/行政协调中的同形二字不是该机构名（词表该项以
         * unicode 转义比对，避免扫描脚本自身成为命中源）；前字为
         * 财/民/行时跳过，其余位置照常命中，与各场景库构建脚本的
         * (?<![财民行]) 前瞻口径一致。 */
        const legitCompound = term === '\u653f\u534f' && idx > 0 &&
          '财民行'.indexOf(text[idx - 1]) >= 0;
        if (!legitCompound) {
          const line = text.slice(0, idx).split('\n').length;
          hits.push({ file: rel, line: line, term: term });
        }
        from = idx + needle.length;
      }
    });
  }

  /* 随包清单还包括岗位、任命文书、会议和视图服务，不只检查内容层。 */
  const bundled = require('./sync-assets').collect().filter(rel => /\.(js|html|css)$/.test(rel));
  for (const rel of bundled) {
    const text = executableText(fs.readFileSync(path.join(ROOT,rel),'utf8'));
    for (const term of runtimeTerms) {
      let from = 0, idx;
      while ((idx = text.indexOf(term,from)) >= 0) {
        hits.push({ file:rel, line:text.slice(0,idx).split('\n').length, term });
        from = idx + term.length;
      }
    }
  }
  return {
    scannedFiles: files.length,
    contentFilesForManualReview: contentFiles.length,
    forbiddenTermCount: terms.length + runtimeTerms.length,
    runtimeFiles: bundled.length,
    hits: hits,
    manualReviewNote: CFG.manualReviewNote || ''
  };
}

/* 词表非空自检：forbiddenTerms 为空 = 配置失效，扫描会静默恒 PASS，
 * 等于没拦。故词表为空直接判失败（exit 2），逼迫维护者显式维护词表。 */
function checkNonEmptyTerms(terms) {
  if (!terms || terms.length === 0) {
    console.log('  [FAIL] forbiddenTerms 为空 —— 扫描配置失效，扫描将静默恒 PASS，等同未启用红线。');
    console.log('          请显式维护 platform/scripts/content-redlines.json 的 forbiddenTerms 词表。');
    return false;
  }
  return true;
}

module.exports = { scan: scan, executableText: executableText };

if (require.main === module) {
  const terms = (CFG.forbiddenTerms || []).filter(t => typeof t === 'string' && t.length > 0);
  if (!checkNonEmptyTerms(terms)) process.exit(2);
  const r = scan();
  console.log('  scanned files      : ' + r.scannedFiles);
  console.log('  forbidden terms    : ' + r.forbiddenTermCount + ' (词表由用户维护)');
  console.log('  mechanical hits    : ' + r.hits.length);
  console.log('  manual-review files: ' + r.contentFilesForManualReview + ' (内容语料，Q16 第 2/3 类)');
  if (r.hits.length) {
    r.hits.slice(0, 20).forEach(h => console.log('    HIT ' + h.file + ':' + h.line + '  ' + h.term));
  }
  console.log('  note: ' + r.manualReviewNote);
  process.exit(r.hits.length ? 1 : 0);
}
