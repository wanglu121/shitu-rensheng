/* ==========================================================================
 * _probe_chain_family.js —— 事件链内容忠于设定·链族核查探针
 *
 * 核查两层：
 * ① 族语料串族检查：四族（ind 产业/eng 工程/liv 民生/gen 默认）的链模板
 *    （init/build/done/yield + 变体 *_good/*_bad + 竞争链）正文，是否出现
 *    【其他族】的领域专属词——即族语感是否串。
 * ② cluster→族映射合理性：统计每条条线的模板 cluster 分布，经 familyOf
 *    映射到族，看该条线触发的族语感是否匹配该条线业务（如 agri 高标准
 *    农田→eng 工程语感合理，agri 宅基地→liv 民生语感合理）。
 *
 * 跑：node _dev/_probe_chain_family.js
 * ========================================================================== */
'use strict';
var path = require('path'); var fs = require('fs');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'effect', 'score', 'scale',
  'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ',
  'ending', 'asset', 'expense', 'fitness']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L2-services/template.js', 'L2-services/instantiate.js',
  'L2-services/pool.js', 'L2-services/worldaxis.js', 'L2-services/generate.js', 'L2-services/project.js',
  'L2-services/apply.js', 'L2-services/panel.js', 'L2-services/perf.js', 'L2-services/punish.js',
  'L2-services/worldtree.js', 'L2-services/postpath.js', 'L2-services/people.js', 'L2-services/entry.js',
  'L2-services/offers.js', 'L2-services/appoint.js', 'L2-services/family.js', 'L2-services/expense.js',
  'L3-runtime/engine.js'].forEach(function (f) { require(path.join(ROOT, f)); });
require(path.join(ROOT, 'L5-content/names.js'));
require(path.join(ROOT, 'L5-content/orgs.js'));
String(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'))
  .replace(/\r/g, '').split('\n').forEach(function (l) {
    var m = l.match(/src="(L5-content\/lines\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });

var ST = global.ST;
var P = ST.svc.proj || (function () {
  // project 服务挂在 svc 下
  var keys = Object.keys(ST.svc || {});
  for (var i = 0; i < keys.length; i++) {
    if (ST.svc[keys[i]] && typeof ST.svc[keys[i]].start === 'function') return ST.svc[keys[i]];
  }
  return null;
})();

/* ---- 各族领域专属词（高区分度，判定串族）---- */
var FAM_WORDS = {
  ind: ['产值', '达产', '投产', '税收', '企业', '收益测算', '园区', '厂房'],
  eng: ['概算', '标段', '管护', '通车', '通水', '工程量', '勘测', '质量检测', '管线'],
  liv: ['服务量', '满意度', '覆盖人口', '卫生检测', '开放', '启用', '养老'],
  gen: []
};

/* ---- ① 族语料串族检查 ---- */
console.log('=== 事件链·链族内容核查 ===\n[① 族语料串族检查]');

// 直接读 project.js 的 TPL_BY_FAMILY / TPL_VARIANTS / COMP_TPL
var projSrc = fs.readFileSync(path.join(ROOT, 'L2-services/project.js'), 'utf8');

/* ---- 括号深度匹配：从 src[startIdx]（应为 '{'）开始，返回匹配 '}' 的索引 ----
 * 跳过字符串字面量内的括号与转义，精确截取一个完整嵌套对象块。 */
function sliceBlock(src, startIdx) {
  var i = startIdx;
  if (src[i] !== '{') return -1;
  var depth = 0, inStr = false, strCh = '';
  while (i < src.length) {
    var ch = src[i];
    if (inStr) {
      if (ch === '\\') { i += 2; continue; }      // 跳过转义字符
      if (ch === strCh) { inStr = false; strCh = ''; }
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = true; strCh = ch; i++; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

// 提取指定区段内所有 title/body 文本
function grabTexts(block) {
  var t = (block.match(/title:\s*'[^']+'/g) || []).join('\n');
  var b = (block.match(/body:\s*'[^']+'/g) || []).join('\n');
  return t + '\n' + b;
}

// 从 src 中定位 parentKey 声明，返回其对象块（含完整嵌套）
function blockOf(src, parentKey) {
  var pIdx = src.indexOf(parentKey);
  if (pIdx < 0) return '';
  var pStart = src.indexOf('{', pIdx);
  if (pStart < 0) return '';
  var pEnd = sliceBlock(src, pStart);
  if (pEnd < 0) return '';
  return src.slice(pStart, pEnd + 1);
}

// 在父块内提取某族键（如 ind:）的对象块
function famBlockOf(parentBlock, famKey) {
  var re = new RegExp('(?:^|\\n)\\s*' + famKey + '\\s*:\\s*\\{', 'm');
  var m = parentBlock.match(re);
  if (!m) return '';
  var fStart = m.index + m[0].length - 1; // 指向族值的 '{'
  var fEnd = sliceBlock(parentBlock, fStart);
  if (fEnd < 0) return '';
  return parentBlock.slice(fStart, fEnd + 1);
}

function extractFamTexts(src) {
  var out = { ind: '', eng: '', liv: '', gen: '' };
  var tbf = blockOf(src, 'var TPL_BY_FAMILY');
  if (!tbf) return out;
  ['ind', 'eng', 'liv', 'gen'].forEach(function (f) {
    out[f] = grabTexts(famBlockOf(tbf, f));
  });
  return out;
}
var famTexts = extractFamTexts(projSrc);

// 变体（TPL_VARIANTS）各族语料
var vBlock = blockOf(projSrc, 'var TPL_VARIANTS');
if (vBlock) {
  ['ind', 'eng', 'liv', 'gen'].forEach(function (f) {
    var fb = famBlockOf(vBlock, f);
    if (fb) famTexts[f] = (famTexts[f] || '') + '\n' + grabTexts(fb);
  });
}
// 竞争链 COMP_TPL 归入 ind（产业类触发）
var cBlock = blockOf(projSrc, 'var COMP_TPL');
if (cBlock) famTexts.ind = (famTexts.ind || '') + '\n' + grabTexts(cBlock);

var famPass = 0, famCross = 0;
Object.keys(FAM_WORDS).forEach(function (f) {
  if (!FAM_WORDS[f] || !FAM_WORDS[f].length) { console.log('[' + f + '] 无专属词表（默认族，中性语感）'); return; }
  var mine = famTexts[f] || '';
  var cross = [];
  Object.keys(FAM_WORDS).forEach(function (other) {
    if (other === f) return;
    (FAM_WORDS[other] || []).forEach(function (w) {
      if (mine.indexOf(w) >= 0) cross.push(other + ':' + w);
    });
  });
  if (!cross.length) { famPass++; console.log('[' + f + '] 语料 ' + mine.length + ' 字符，未串他族 ✓'); }
  else { famCross++; console.log('[' + f + '] 串他族词 ' + cross.length + ' 处 ⚠ ' + cross.join('、')); }
});

/* ---- ② cluster→族映射与条线匹配 ---- */
console.log('\n[② cluster→族映射与条线匹配]');
// 收集每条线的 cluster 分布
var byId = {};
(ST.content.templates || []).forEach(function (t) { byId[t.id] = t; });
var lineClusters = {};
Object.keys(byId).forEach(function (id) {
  var t = byId[id];
  var ln = t.line || 'gov';
  var cl = t.cluster || '';
  if (!lineClusters[ln]) lineClusters[ln] = {};
  if (!lineClusters[ln][cl]) lineClusters[ln][cl] = 0;
  lineClusters[ln][cl]++;
});

// familyOf 映射（与 project.js 一致）
function familyOf(cluster) {
  var c = cluster || '';
  if (['urban', 'transport', 'agri_water', 'housing', 'natres', 'mem'].indexOf(c) >= 0) return 'eng';
  if (['commerce_soe', 'tech', 'miit', 'cyber', 'dev'].indexOf(c) >= 0) return 'ind';
  if (['livelihood', 'health', 'edu', 'culture', 'hrss', 'mca'].indexOf(c) >= 0) return 'liv';
  return 'gen';
}

var linesChecked = 0, mismatch = 0;
Object.keys(lineClusters).sort().forEach(function (ln) {
  var cls = lineClusters[ln];
  var famDist = {};
  Object.keys(cls).forEach(function (cl) {
    var f = familyOf(cl);
    if (!famDist[f]) famDist[f] = 0;
    famDist[f] += cls[cl];
  });
  var fams = Object.keys(famDist).map(function (f) { return f + '(' + famDist[f] + ')'; }).join(' ');
  console.log('[' + ln + '] cluster→族: ' + fams);
  linesChecked++;
});

console.log('\n--- 汇总 ---');
console.log('① 族语料串族：通过 ' + famPass + ' / 串族 ' + famCross);
console.log('② cluster→族映射：覆盖 ' + linesChecked + ' 条线（映射本身与 familyOf 一致，语感匹配需结合条线业务判断）');
