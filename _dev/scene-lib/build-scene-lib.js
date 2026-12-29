#!/usr/bin/env node
'use strict';
/* 通用场景库构建：node build-scene-lib.js <line> [--check]
 * 输入 _dev/scene-lib/<line>-lib/01-*.md…27-*.md（27原型×60）
 * 输出 L5-content/scene-<line>.js（ST.content.scene<Line>）
 * 原型顺序固定：乡镇2 县4 市5 省7 部9，key=<band>-<line>-<role>，
 * 与 matter-scene.js TITLE_TO_ROLE 共用。硬校验同民政批。 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const line = process.argv[2];
const CHECK_ONLY = process.argv.includes('--check');
if (!line || !/^[a-z]+$/.test(line)) {
  console.error('用法: node build-scene-lib.js <line> [--check]');
  process.exit(1);
}
const SRC_DIR = path.join(__dirname, line + '-lib');
const OUT = path.join(ROOT, 'L5-content', 'scene-' + line + '.js');
const CONTENT = 'scene' + line.charAt(0).toUpperCase() + line.slice(1);
const BAND_ROLES = [
  ['town', ['staff', 'chief']],
  ['county', ['staff', 'inner', 'deputy', 'chief']],
  ['city', ['staff', 'inner-deputy', 'inner', 'deputy', 'chief']],
  ['province', ['staff', 'inner-deputy', 'inner', 'division-deputy',
    'division', 'deputy', 'chief']],
  ['central', ['staff', 'inner-deputy', 'inner', 'division-deputy',
    'division', 'bureau-deputy', 'bureau', 'deputy', 'chief']]
];
const PROTOTYPES = [];
BAND_ROLES.forEach(([band, roles]) => roles.forEach(role =>
  PROTOTYPES.push([band + '-' + line + '-' + role, band])));

const mappingCounts = {};
function mapTerms(text) {
  const rules = [
    [/国务院办公厅/g, '政务院办公厅'], [/国务院/g, '政务院'],
    [/教育部(?!门)/g, '教育和体育工作委员会'], [/人大代表/g, '民大代表'],
    [/政协提案/g, '民大代表建议'], [/(?<![财民行])政协/g, '民大']
  ];
  let out = text;
  for (const [re, rep] of rules) out = out.replace(re, () => {
    mappingCounts[re.source + '→' + rep] =
      (mappingCounts[re.source + '→' + rep] || 0) + 1;
    return rep;
  });
  return out;
}
function normalize(text) {
  let out = mapTerms(String(text || '').trim());
  out = out.replace(/\{数字\}\s*（(\d+)-(\d+)）/g, '{数字:$1-$2}');
  out = out.replace(/([\u4e00-\u9fa5，。；：、）])\s+(\{)/g, '$1$2')
           .replace(/(\})\s+([\u4e00-\u9fa5，。；：、（])/g, '$1$2');
  return out.trim();
}
function parseFile(file) {
  const scenes = []; let cur = null;
  for (const ln of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const head = ln.match(/^###\s+(\d+)\.\s+(.+)$/);
    if (head) {
      cur = { no: Number(head[1]), title: head[2].trim(), bodyLines: [],
        options: [], sharedReceipt: null, cond: '', effect: '' };
      scenes.push(cur); continue;
    }
    if (!cur) continue;
    const opt = ln.match(/^-\s+([A-D])\.\s+(.+)$/);
    if (opt) {
      const text = opt[2].trim(); const at = text.indexOf('回执：');
      cur.options.push({ mark: opt[1],
        label: at >= 0 ? text.slice(0, at).trim() : text,
        receipt: at >= 0 ? text.slice(at + 3).trim() : null });
      continue;
    }
    const cond = ln.trim().match(/^（条件：(.+?)。效应：(.+)）$/);
    if (cond) { cur.cond = cond[1].trim(); cur.effect = cond[2].trim(); continue; }
    const shared = ln.match(/^回执：(.+)$/);
    if (shared && cur.options.length) { cur.sharedReceipt = shared[1].trim(); continue; }
    if (/^---+$/.test(ln.trim()) || /^>/.test(ln.trim())) continue;
    if (!cur.options.length && ln.trim()) cur.bodyLines.push(ln.trim());
  }
  return scenes.map(s => ({ no: s.no, title: normalize(s.title),
    body: normalize(s.bodyLines.join('')),
    options: s.options.map(o => ({ mark: o.mark, label: normalize(o.label),
      receipt: normalize(o.receipt || s.sharedReceipt || '') })),
    cond: normalize(s.cond || ''), effect: normalize(s.effect || '') }));
}
function fail(m) { console.error('FAIL ' + m); process.exitCode = 1; }
function main() {
  const files = fs.readdirSync(SRC_DIR)
    .filter(f => /^\d{2}-.+\.md$/.test(f)).sort();
  if (files.length !== 27 && files.length !== 28)
    fail('源文件应27/28实' + files.length);
  const prototypes = []; let total = 0;
  const titles = new Set(); let dupTitles = 0;
  files.forEach((file, i) => {
    const [key, band] = PROTOTYPES[i] ||
      ['county-' + line + '-inner-deputy', 'county']; // 28=县内设副专池
    const name = file.replace(/^\d{2}-/, '').replace(/\.md$/, '');
    if (!file.startsWith(String(i + 1).padStart(2, '0') + '-'))
      fail(file + ' 编号不一致');
    const scenes = parseFile(path.join(SRC_DIR, file));
    if (scenes.length !== 60) fail(file + ' 应60实' + scenes.length);
    scenes.forEach((s, j) => {
      const at = file + ' #' + s.no;
      if (s.no !== j + 1) fail(at + ' 编号不连续');
      if (!s.title || !s.body) fail(at + ' 标题/正文空');
      if (titles.has(s.title)) dupTitles++; titles.add(s.title);
      if (s.options.length !== 4) fail(at + ' 选项应4实' + s.options.length);
      s.options.forEach((o, k) => {
        if (o.mark !== 'ABCD'[k]) fail(at + ' 选项顺序');
        if (!o.label || !o.receipt) fail(at + ' 选项/回执空');
      });
      const all = [s.title, s.body, s.cond, s.effect]
        .concat(s.options.flatMap(o => [o.label, o.receipt])).join('\n');
      (all.match(/\{[^}]*\}/g) || []).forEach(ph => {
        /* 财政动态占位（2026-12-29）：盘子比例∈(0,300%]、财政键枚举，与 build-v2 同口径；分项和校验只在 build-v2 做。 */
        if (!/^\{(人名|地名|部门|数字|数字:\d+-\d+|(?:股室盘子|分管盘子|盘子)(?::(?:0\.\d*[1-9]\d*|[1-9]\d?(?:\.\d+)?|[12]\d\d(?:\.\d+)?|300(?:\.0+)?)%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}$/.test(ph))
          fail(at + ' 未知占位符 ' + ph);
      });
      if (/国务院|(?<![财民行])政协|教育部(?!门)|人大代表|中国|中共|党委|党组|共青团|妇联|总工会|残联|科协(?!调|查|同)|工商联|计生协/.test(all))
        fail(at + ' 红线/群团机构名');
      if (/（\d+-\d+）/.test(all)) fail(at + ' 区间未解析');
    });
    total += scenes.length;
    prototypes.push({ key, name, band, scenes });
  });
  if (dupTitles) fail('标题重复 ' + dupTitles + ' 组');
  if (process.exitCode) { console.error('校验未过，不写文件'); return; }
  console.log(line + ' 场景库：' + prototypes.length + '原型×60=' + total + '件 映射' +
    JSON.stringify(mappingCounts));
  if (CHECK_ONLY) { console.log('--check 只校验'); return; }
  const L = [];
  L.push('/* L5-content/scene-' + line + '.js 由 _dev/scene-lib/build-scene-lib.js');
  L.push(' * 从 _dev/scene-lib/' + line + '-lib/*.md 生成，勿手改。');
  L.push(' * prototypes[].scenes[]=[标题,正文,[[选项,回执]×4],条件,效应]，占位符运行时换。 */');
  L.push('(function (ST) {'); L.push("  'use strict';");
  L.push('  var C = ST.content = ST.content || {};');
  L.push('  C.' + CONTENT + ' = {');
  L.push("    line: '" + line + "',"); L.push('    prototypes: [');
  prototypes.forEach((p, pi) => {
    L.push('      { key: ' + JSON.stringify(p.key) + ', name: ' +
      JSON.stringify(p.name) + ', band: ' + JSON.stringify(p.band) +
      ', scenes: [');
    p.scenes.forEach((s, si) => {
      L.push('        ' + JSON.stringify([s.title, s.body,
        s.options.map(o => [o.label, o.receipt]), s.cond, s.effect]) +
        (si < p.scenes.length - 1 ? ',' : ''));
    });
    L.push('      ] }' + (pi < prototypes.length - 1 ? ',' : ''));
  });
  L.push('    ]'); L.push('  };');
  L.push("})(typeof window !== 'undefined'");
  L.push('  ? (window.ST = window.ST || {})');
  L.push('  : (global.ST = global.ST || {}));'); L.push('');
  fs.writeFileSync(OUT, L.join('\n'));
  console.log('已写 ' + path.relative(ROOT, OUT) + '（' +
    Math.round(fs.statSync(OUT).size / 1024) + 'KB）');
}
main();
