#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/scene-lib/build-mca-lib.js —— 民政场景库入库版 md → 运行时数据文件
 * ----------------------------------------------------------------------------
 * 输入：_dev/scene-lib/mca-lib/01-*.md … 27-*.md（27 原型 × 60 件）
 * 输出：L5-content/scene-mca.js（ST.content.sceneMca）
 *
 * 转换口径（接线骨架，2026-12-23）：
 *  1. 成品文本原样保留，只做三类机械处理，不改写句子：
 *     a. 数字区间标注 {数字}（下限-上限）→ {数字:下限-上限}，运行时按
 *        [min,max] 取值；裸 {数字} 保留，运行时按单位量级表取值。
 *     b. 占位符 {人名}{地名} 保留，运行时按座位层级替换。
 *     c. 现实专名架空映射（游戏设定：国务院→政务院、教育部并入教育和
 *        体育工作委员会、无政协/群团、残联职能并入民政内设）——库文本
 *        与设定冲突处在此统一映射并计数报告，源 md 不动，等 wang 裁定
 *        是否回写源库。
 *  2. 两种回执形态统一：逐选项「回执：」直接拆；整件一条独立「回执：」
 *     （06/11/18/19 号文件前 12 件）赋给该件四个选项。
 *  3. 硬校验：27 文件各 60 件、编号 1-60、每件 A-D 四选项、标题/正文/
 *     选项/回执非空、占位符只有三类、映射后红线词清零。任一不过即
 *     报错退出、不写文件。
 *
 * 用法：node _dev/scene-lib/build-mca-lib.js [--check]
 *   --check 只校验不写文件。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC_DIR = path.join(__dirname, 'mca-lib');
const OUT = path.join(ROOT, 'L5-content', 'scene-mca.js');
const CHECK_ONLY = process.argv.includes('--check');

/* 原型表：key 与 matter-scene.js 的座位映射共用；band 供残联映射与校验。 */
const PROTOTYPES = [
  ['town-staff', '乡镇科员', 'town'],
  ['town-social-chief', '乡镇社会事务办主任', 'town'],
  ['county-mca-staff', '县民政局科员', 'county'],
  ['county-mca-inner', '县民政局股长', 'county'],
  ['county-mca-deputy', '县民政局副局长', 'county'],
  ['county-mca-chief', '县民政局局长', 'county'],
  ['city-mca-staff', '市民政局科员', 'city'],
  ['city-mca-inner-deputy', '市民政局副科长', 'city'],
  ['city-mca-inner', '市民政局科长', 'city'],
  ['city-mca-deputy', '市民政局副局长', 'city'],
  ['city-mca-chief', '市民政局局长', 'city'],
  ['province-mca-staff', '省民政厅科员', 'province'],
  ['province-mca-inner-deputy', '省民政厅副科长', 'province'],
  ['province-mca-inner', '省民政厅科长', 'province'],
  ['province-mca-division-deputy', '省民政厅副处长', 'province'],
  ['province-mca-division', '省民政厅处长', 'province'],
  ['province-mca-deputy', '省民政厅副厅长', 'province'],
  ['province-mca-chief', '省民政厅厅长', 'province'],
  ['central-mca-staff', '民政部科员', 'central'],
  ['central-mca-inner-deputy', '民政部副科长', 'central'],
  ['central-mca-inner', '民政部科长', 'central'],
  ['central-mca-division-deputy', '民政部副处长', 'central'],
  ['central-mca-division', '民政部处长', 'central'],
  ['central-mca-bureau-deputy', '民政部副司长', 'central'],
  ['central-mca-bureau', '民政部司长', 'central'],
  ['central-mca-deputy', '民政部副部长', 'central'],
  ['central-mca-chief', '民政部部长', 'central']
];

/* 残联职能并入民政内设（DESIGN-FOUNDATION F6.2/F8-F11）：按原型层级
 * 映射到本级残疾人福利内设名。省/中央内设表未单列残疾人福利处/司，
 * 此为接线期暂定名，报告中单列待 wang 确认。 */
const CANLIAN_BY_BAND = {
  town: '县民政局残疾人福利股',
  county: '残疾人福利股',
  city: '残疾人福利科',
  province: '残疾人福利处',
  central: '残疾人福利司'
};

const mappingCounts = {};
function mapTerms(text, band) {
  const rules = [
    [/国务院办公厅/g, '政务院办公厅'],
    [/国务院/g, '政务院'],
    [/教育部(?!门)/g, '教育和体育工作委员会'],
    [/人大代表/g, '民大代表'],
    [/政协提案/g, '民大代表建议'],
    [/(?<![财民行])政协/g, '民大'],
    [/县残联/g, '县民政局残疾人福利股'],
    [/市残联/g, '市民政局残疾人福利科'],
    [/残联/g, CANLIAN_BY_BAND[band] || '残疾人福利机构'],
    [/乡镇民政办/g, '乡镇社会事务办公室'],
    [/县妇联/g, '县民政局妇女儿童工作股'],
    [/妇联/g, '妇女儿童工作机构']
  ];
  let out = text;
  for (const [re, rep] of rules) {
    out = out.replace(re, () => {
      const k = re.source + '→' + rep;
      mappingCounts[k] = (mappingCounts[k] || 0) + 1;
      return rep;
    });
  }
  return out;
}

function normalize(text, band) {
  let out = mapTerms(String(text || '').trim(), band);
  /* 数字区间：{数字}（18-36）/ {数字} （18-36） → {数字:18-36} */
  out = out.replace(/\{数字\}\s*（(\d+)-(\d+)）/g, '{数字:$1-$2}');
  /* 占位符两侧的排版空格去掉（中文正文里空格上屏很难看） */
  out = out.replace(/([\u4e00-\u9fa5，。；：、）])\s+(\{)/g, '$1$2')
           .replace(/(\})\s+([\u4e00-\u9fa5，。；：、（])/g, '$1$2');
  return out.trim();
}

function parseFile(file, band) {
  const raw = fs.readFileSync(file, 'utf8');
  const scenes = [];
  let cur = null;
  for (const line of raw.split(/\r?\n/)) {
    const head = line.match(/^###\s+(\d+)\.\s+(.+)$/);
    if (head) {
      cur = { no: Number(head[1]), title: head[2].trim(), bodyLines: [],
              options: [], sharedReceipt: null, cond: '', effect: '' };
      scenes.push(cur);
      continue;
    }
    if (!cur) continue; /* 文件头说明/引用行不进场景 */
    const opt = line.match(/^-\s+([A-D])\.\s+(.+)$/);
    if (opt) {
      const text = opt[2].trim();
      const at = text.indexOf('回执：');
      cur.options.push({
        mark: opt[1],
        label: at >= 0 ? text.slice(0, at).trim() : text,
        receipt: at >= 0 ? text.slice(at + 3).trim() : null
      });
      continue;
    }
    const cond = line.trim().match(/^（条件：(.+?)。效应：(.+)）$/);
    if (cond) { cur.cond = cond[1].trim(); cur.effect = cond[2].trim(); continue; }
    const shared = line.match(/^回执：(.+)$/);
    if (shared && cur.options.length) { cur.sharedReceipt = shared[1].trim(); continue; }
    if (/^---+$/.test(line.trim()) || /^>/.test(line.trim())) continue;
    if (!cur.options.length && line.trim()) cur.bodyLines.push(line.trim());
  }
  return scenes.map(s => ({
    no: s.no,
    title: normalize(s.title, band),
    body: normalize(s.bodyLines.join(''), band),
    options: s.options.map(o => ({
      mark: o.mark,
      label: normalize(o.label, band),
      receipt: normalize(o.receipt || s.sharedReceipt || '', band)
    })),
    cond: normalize(s.cond || '', band), effect: normalize(s.effect || '', band)
  }));
}

function fail(msg) { console.error('FAIL ' + msg); process.exitCode = 1; }

function main() {
  const files = fs.readdirSync(SRC_DIR)
    .filter(f => /^\d{2}-.+\.md$/.test(f)).sort();
  if (files.length !== PROTOTYPES.length)
    fail('源文件应为 ' + PROTOTYPES.length + ' 个，实为 ' + files.length);

  const prototypes = [];
  let total = 0, ranges = 0, bare = 0, persons = 0, places = 0;
  files.forEach((file, i) => {
    const [key, name, band] = PROTOTYPES[i];
    const expectPrefix = String(i + 1).padStart(2, '0') + '-';
    if (!file.startsWith(expectPrefix))
      fail(file + ' 编号与原型表不一致（期望 ' + expectPrefix + name + '）');
    const scenes = parseFile(path.join(SRC_DIR, file), band);
    if (scenes.length !== 60) fail(file + ' 应为 60 件，实为 ' + scenes.length);
    scenes.forEach((s, j) => {
      const at = file + ' #' + s.no;
      if (s.no !== j + 1) fail(at + ' 编号不连续');
      if (!s.title || !s.body) fail(at + ' 标题/正文为空');
      if (s.options.length !== 4) fail(at + ' 选项应为 4 个，实为 ' + s.options.length);
      s.options.forEach((o, k) => {
        if (o.mark !== 'ABCD'[k]) fail(at + ' 选项顺序应为 A-D');
        if (!o.label || !o.receipt) fail(at + ' 选项 ' + o.mark + ' 文本/回执为空');
      });
      const all = [s.title, s.body, s.cond, s.effect]
        .concat(s.options.flatMap(o => [o.label, o.receipt])).join('\n');
      ranges += (all.match(/\{数字:\d+-\d+\}/g) || []).length;
      bare += (all.match(/\{数字\}/g) || []).length;
      persons += (all.match(/\{人名\}/g) || []).length;
      places += (all.match(/\{地名\}/g) || []).length;
      const badPh = all.match(/\{[^}]*\}/g) || [];
      badPh.forEach(ph => {
        /* 财政动态占位（2026-12-29）：盘子比例∈(0,300%]、财政键枚举，与 build-v2 同口径；分项和校验只在 build-v2 做。 */
        if (!/^\{(人名|地名|部门|数字|数字:\d+-\d+|(?:股室盘子|分管盘子|盘子)(?::(?:0\.\d*[1-9]\d*|[1-9]\d?(?:\.\d+)?|[12]\d\d(?:\.\d+)?|300(?:\.0+)?)%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}$/.test(ph))
          fail(at + ' 未知占位符 ' + ph);
      });
      if (/国务院|残联|(?<![财民行])政协|教育部(?!门)|人大代表|妇联|中国|中共|党委|党组|民政办/.test(all))
        fail(at + ' 映射后仍有红线/设定冲突词');
      if (/（\d+-\d+）/.test(all)) fail(at + ' 数字区间标注未解析干净');
    });
    total += scenes.length;
    prototypes.push({ key, name, band, scenes });
  });

  if (process.exitCode) { console.error('校验未过，不写文件'); return; }

  console.log('民政场景库：' + prototypes.length + ' 原型 × 60 = ' + total + ' 件');
  console.log('占位符：{人名} ' + persons + ' / {地名} ' + places +
    ' / {数字:min-max} ' + ranges + ' / 裸{数字} ' + bare);
  console.log('架空映射：' + JSON.stringify(mappingCounts));
  if (CHECK_ONLY) { console.log('--check：只校验，未写文件'); return; }

  const lines = [];
  lines.push('/* ============================================================================');
  lines.push(' * L5-content/scene-mca.js —— 民政场景库（成品文本，运行时只换占位符）');
  lines.push(' * ----------------------------------------------------------------------------');
  lines.push(' * 本文件由 _dev/scene-lib/build-mca-lib.js 从 _dev/scene-lib/mca-lib/*.md');
  lines.push(' * 生成，勿手改；改文本改源 md 后重跑转换脚本。');
  lines.push(' * 结构：prototypes[].scenes[] = [标题, 正文, [[选项, 回执] × 4], 条件, 效应]');
  lines.push(' * 占位符：{人名} {地名}（名干，后缀在原文） {数字} {数字:min-max}');
  lines.push(' * 接线：L2-services/matter-scene.js（座位原型映射/抽件/替换/效果）。');
  lines.push(' * ========================================================================== */');
  lines.push('(function (ST) {');
  lines.push("  'use strict';");
  lines.push('  var C = ST.content = ST.content || {};');
  lines.push('  C.sceneMca = {');
  lines.push("    line: 'mca',");
  lines.push('    prototypes: [');
  prototypes.forEach((p, pi) => {
    lines.push('      { key: ' + JSON.stringify(p.key) +
      ', name: ' + JSON.stringify(p.name) +
      ', band: ' + JSON.stringify(p.band) + ', scenes: [');
    p.scenes.forEach((s, si) => {
      const row = [s.title, s.body, s.options.map(o => [o.label, o.receipt]), s.cond, s.effect];
      lines.push('        ' + JSON.stringify(row) +
        (si < p.scenes.length - 1 ? ',' : ''));
    });
    lines.push('      ] }' + (pi < prototypes.length - 1 ? ',' : ''));
  });
  lines.push('    ]');
  lines.push('  };');
  lines.push("})(typeof window !== 'undefined'");
  lines.push('  ? (window.ST = window.ST || {})');
  lines.push('  : (global.ST = global.ST || {}));');
  lines.push('');
  fs.writeFileSync(OUT, lines.join('\n'));
  console.log('已写 ' + path.relative(ROOT, OUT) +
    '（' + Math.round(fs.statSync(OUT).size / 1024) + 'KB）');
}

main();
