'use strict';
/* ============================================================================
 * platform/scripts/build-corpus.js —— L5 语料拆包 + minify 合并（开发期）
 * ----------------------------------------------------------------------------
 * 背景（2026-12-20 性能第二轮）：index.html 同步加载 122 个脚本共 38.4MiB，
 * 其中 L5 语料块（cross-month … legacy-decisions）约 34MiB，首屏前全部解析，
 * 旗舰机也迟滞。本脚本把语料块按原顺序合并、minify、分块成
 * L5-content/bundle/corpus-N.js，并生成 L5-content/lazy-manifest.js 清单；
 * index.html 只同步加载清单，boot.js 首屏后逐块动态加载（带进度、块间让帧），
 * 全部就绪才挂载主视图。语料源文件仍是唯一内容真源，bundle 是生成物勿手改。
 *
 * 用法：npm ci && node platform/scripts/build-corpus.js          生成 bundle+清单
 *       node platform/scripts/build-corpus.js --check            只校验产物与源一致
 * 工具链不在仓库时：SHITU_TOOLCHAIN=/abs/path/to/node_modules node …（同 build-vendor）
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT_DIR = path.join(ROOT, 'L5-content', 'bundle');
const MANIFEST = path.join(ROOT, 'L5-content', 'lazy-manifest.js');
const TOOLCHAIN = path.resolve(process.env.SHITU_TOOLCHAIN || path.join(ROOT, 'node_modules'));

/* 语料块源文件（顺序即原 index.html 登记顺序，模板注册顺序/随机流依赖，不得调换）。
 * 新增语料文件：在此按依赖位置登记后重跑本脚本，不要直接往 index.html 加脚本。 */
const SOURCES = [
  'L5-content/lines/cross-month.js',
  'L5-content/lines/foundation-business.js',
  'L5-content/lines/sector-scenarios.js',
  'L5-content/lines/department-functions.js',
  'L5-content/scenario-authoring.js',
  'L5-content/canon.js',
  'L5-content/corpus.js',
  'L5-content/llm-bodies.js',
  'L5-content/llm-frags.js',
  'L5-content/band-layer.js',
  'L5-content/corpus-style.js',
  'L5-content/scenario-fill.js',
  'L5-content/project-catalog.js',
  'L5-content/project-types.js',
  'L5-content/business-cases.js',
  'L5-content/event-types.js',
  'L5-content/harvest/approval.js',
  'L5-content/harvest/clerical.js',
  'L5-content/harvest/deliberation.js',
  'L5-content/harvest/emergency.js',
  'L5-content/harvest/followup.js',
  'L5-content/harvest/handling-doc.js',
  'L5-content/harvest/handling-fund.js',
  'L5-content/harvest/handling-site.js',
  'L5-content/harvest/hr-eval.js',
  'L5-content/harvest/integrity-trap.js',
  'L5-content/harvest/linkage-derive.js',
  'L5-content/harvest/petition.js',
  'L5-content/harvest/planning.js',
  'L5-content/harvest/project-card.js',
  'L5-content/harvest/stats-report.js',
  'L5-content/harvest/supervision.js',
  'L5-content/harvest/window-service.js',
  'L5-content/harvest/follow-profiles.js',
  'L5-content/event-type-map.js',
  'L5-content/event-catalog.js',
  'L5-content/lines/mca-pilot.js',
  'L5-content/project-branch.js',
  'L5-content/legacy-decisions.js'
];

/* 单块目标上限：块间让帧刷新进度，避免一块解析长阻塞主线程。 */
const CHUNK_TARGET = 3 * 1024 * 1024;

/* corpus-style firstTable 恒等条目（值 == 键的原首句，9654 条）压成空串：
 * 渲染器 sceneIssueOf 见空串回填原首句，语义不变，省约 1.1MiB 重复文本。 */
function dedupeStyleTable(src) {
  return src.replace(/"((?:[^"\\]|\\.)*)\|(town|county|city|province|central)":\s*"\1"/g,
    '"$1|$2":""');
}

/* band-layer 单文件 minify 后约 5.1MiB，超单块上限且超连接器单次推送体积；
 * 构建期把 opts 条目对半拆成两段顺序赋值（Object.assign 合并），语义不变。 */
function splitBandLayer(src) {
  const optsMark = '"opts": {';
  const start = src.indexOf(optsMark);
  if (start < 0) return [src];
  let i = start + optsMark.length, depth = 1, inStr = false, esc = false;
  const entries = []; let entryStart = i;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '{' || c === '[') depth++;
    else if (c === '}' || c === ']') { depth--; if (depth === 0) break; }
    else if (c === ',' && depth === 1) { entries.push(src.slice(entryStart, i)); entryStart = i + 1; }
  }
  entries.push(src.slice(entryStart, i));
  const optsEnd = i; /* opts 对象闭合 } 位置 */
  let total = 0; const sizes = entries.map(e => Buffer.byteLength(e));
  sizes.forEach(n => total += n);
  let acc = 0, cut = 0;
  while (cut < entries.length - 1 && acc + sizes[cut] < total / 2) { acc += sizes[cut]; cut++; }
  const head = src.slice(0, start + optsMark.length);
  const tail = src.slice(optsEnd);
  const partA = head + entries.slice(0, cut).join(',') + tail;
  const partB = '(function (ST) {\n  \'use strict\';\n  Object.assign(ST.content.bandLayer.opts, {' +
    entries.slice(cut).join(',') + '});\n' +
    "})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));\n";
  return [partA, partB];
}

function build() {
  const esbuild = require(path.join(TOOLCHAIN, 'esbuild'));
  const parts = [];
  for (const rel of SOURCES) {
    let src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (rel === 'L5-content/corpus-style.js') src = dedupeStyleTable(src);
    const srcs = rel === 'L5-content/band-layer.js' ? splitBandLayer(src) : [src];
    srcs.forEach((one, idx) => {
      const out = esbuild.transformSync(one, {
        loader: 'js', minify: true, charset: 'utf8', target: 'es2020',
        legalComments: 'none'
      }).code;
      parts.push({ rel: srcs.length > 1 ? rel + '（拆分 ' + (idx + 1) + '/' + srcs.length + '）' : rel,
        srcBytes: Buffer.byteLength(one), code: out, bytes: Buffer.byteLength(out) });
    });
  }

  /* 顺序分块：累计超上限即切块（单文件超限自成一块）。 */
  const chunks = [];
  let cur = [], curBytes = 0;
  for (const p of parts) {
    if (cur.length && curBytes + p.bytes > CHUNK_TARGET) { chunks.push(cur); cur = []; curBytes = 0; }
    cur.push(p); curBytes += p.bytes;
  }
  if (cur.length) chunks.push(cur);

  const files = chunks.map((chunk, i) => {
    const name = 'corpus-' + (i + 1) + '.js';
    const header = '/* 生成物，勿手改：platform/scripts/build-corpus.js 由语料源文件合并 minify。\n' +
      ' * 本块源文件（顺序即登记顺序）：\n' +
      chunk.map(p => ' *   ' + p.rel).join('\n') + '\n */\n';
    return { rel: 'L5-content/bundle/' + name, name, text: header + chunk.map(p => p.code).join('\n;\n') };
  });

  const manifestText =
    '/* 生成物，勿手改：platform/scripts/build-corpus.js 生成的语料懒加载清单。\n' +
    ' * boot.js 首屏后按序逐块加载 chunks，全部就绪才挂载主视图；\n' +
    ' * Node 跑批（_dev/_loadbrowser.js）按同一顺序同步加载。 */\n' +
    '(function (ST) {\n  \'use strict\';\n  ST.lazyCorpus = ' +
    JSON.stringify(files.map(f => f.rel), null, 2).replace(/\n/g, '\n  ') + ';\n' +
    '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));\n';

  return { parts, files, manifestText };
}

function sha(text) { return crypto.createHash('sha256').update(text).digest('hex'); }

function main() {
  const check = process.argv.includes('--check');
  const { parts, files, manifestText } = build();
  const srcTotal = parts.reduce((a, p) => a + p.srcBytes, 0);
  const outTotal = files.reduce((a, f) => a + Buffer.byteLength(f.text), 0);
  let ok = true;
  if (check) {
    for (const f of files) {
      const p = path.join(ROOT, f.rel);
      const cur = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
      if (sha(cur) !== sha(f.text)) { ok = false; console.log('  MISMATCH ' + f.rel); }
    }
    const curM = fs.existsSync(MANIFEST) ? fs.readFileSync(MANIFEST, 'utf8') : '';
    if (sha(curM) !== sha(manifestText)) { ok = false; console.log('  MISMATCH L5-content/lazy-manifest.js'); }
    console.log('corpus bundle ' + (ok ? '与源一致' : '与源不一致，请重跑 build-corpus.js'));
  } else {
    fs.mkdirSync(OUT_DIR, { recursive: true });
    /* 清掉旧块（块数变化时不留孤儿文件被同步进包） */
    for (const name of fs.readdirSync(OUT_DIR)) {
      if (/^corpus-\d+\.js$/.test(name) && !files.some(f => f.name === name)) {
        fs.rmSync(path.join(OUT_DIR, name));
      }
    }
    for (const f of files) fs.writeFileSync(path.join(ROOT, f.rel), f.text);
    fs.writeFileSync(MANIFEST, manifestText);
    console.log('== 语料拆包 ==');
    files.forEach(f => console.log('  ' + f.rel + '  ' + (Buffer.byteLength(f.text) / 1048576).toFixed(2) + ' MiB'));
  }
  console.log('  源 ' + parts.length + ' 文件 ' + (srcTotal / 1048576).toFixed(2) + ' MiB → bundle ' +
    files.length + ' 块 ' + (outTotal / 1048576).toFixed(2) + ' MiB');
  process.exit(ok ? 0 : 1);
}

if (require.main === module) main();
module.exports = { SOURCES, build };
