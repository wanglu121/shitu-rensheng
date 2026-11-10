#!/usr/bin/env node
/* ============================================================================
 * _dev/_affairwrite.js —— 把显式 affair 声明写回存量模板文件
 * ----------------------------------------------------------------------------
 * 输入：_dev/_affair-map.json（由 _affairclassify.js 生成并人工复核过）
 * 策略：按「模板块」两遍扫描，绝不重排结构：
 *   · id 行后插入顶层 affair（若该块内已有 affair 则跳过）
 *   · 变体键行 'X@sys.seat': { 的 { 后插入变体 affair（块内已有则跳过）
 * 每个文件写完立刻 node --check；最后重载全池逐条比对声明值。
 * ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const MAP = require('./_affair-map.json');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="(L5-content\/lines\/[^"]+)"/g)].map(m => m[1]);

const ID_RE = /^(\s*)id:\s*'([^']+)'\s*,/;
/* 变体键：'C@gov.staff': { 或 C: {（行尾就是 {，可带行尾注释） */
const VK_RE = /^(\s*)(?:'([A-Z][^']*)'|([A-Z][A-Za-z@.]*))\s*:\s*\{\s*(\/\/.*)?$/;
const HAS_AF = /\baffair\s*:/;

let files = 0, insTop = 0, insVar = 0, skipTop = 0, skipVar = 0, untouched = 0;
const errors = [];

srcs.forEach(rel => {
  const f = path.join(ROOT, rel);
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  const idLines = [];
  lines.forEach((l, i) => { if (ID_RE.test(l)) idLines.push(i); });
  if (!idLines.length) return;
  let changed = false;

  idLines.forEach((start, bi) => {
    const end = bi + 1 < idLines.length ? idLines[bi + 1] : lines.length;
    const m = lines[start].match(ID_RE);
    const id = m[2];
    const vks = [];
    for (let i = start + 1; i < end; i++) {
      const vm = lines[i].match(VK_RE);
      if (vm) vks.push({ i: i, key: vm[2] || vm[3] });
    }
    /* 顶层：范围 [id 行, 第一个变体键行) */
    const topEnd = vks.length ? vks[0].i : end;
    if (MAP[id]) {
      let has = false;
      for (let i = start; i < topEnd; i++) if (HAS_AF.test(lines[i])) { has = true; break; }
      if (has) skipTop++;
      else {
        lines[start] = lines[start].replace(/(id:\s*'[^']+'\s*,)/,
          "$1 affair: '" + MAP[id] + "',");
        insTop++; changed = true;
      }
    } else untouched++;
    /* 变体：范围 [本变体键行, 下一个变体键行) */
    vks.forEach((vk, vi) => {
      const ve = vi + 1 < vks.length ? vks[vi + 1].i : end;
      const key = id + '@' + vk.key;
      if (!MAP[key]) return;
      let has = false;
      for (let i = vk.i; i < ve; i++) if (HAS_AF.test(lines[i])) { has = true; break; }
      if (has) { skipVar++; return; }
      lines[vk.i] = lines[vk.i].replace(/\:\s*\{/, ": { affair: '" + MAP[key] + "',");
      insVar++; changed = true;
    });
  });

  if (!changed) return;
  fs.writeFileSync(f, lines.join('\n'), 'utf8');
  files++;
  try { cp.execSync('node --check "' + f + '"', { stdio: 'pipe' }); }
  catch (e) { errors.push(rel + ': ' + String(e.stderr || e.message).slice(0, 160)); }
});

console.log('写回文件', files, '| 插入顶层', insTop, '| 插入变体', insVar,
  '| 跳过已有 顶层', skipTop, '变体', skipVar, '| 无映射的 id 行', untouched);
console.log('语法错误', errors.length);
errors.forEach(e => console.log('  ' + e));
if (errors.length) process.exit(1);

/* 重载全池，逐条比对声明是否与映射一致 */
const ST = require('./_loadbrowser.js')().ST;
const bad = [];
ST.content.templates.forEach(t => {
  if (MAP[t.id] && t.affair !== MAP[t.id]) bad.push(t.id + ' 顶层: ' + t.affair + ' ≠ ' + MAP[t.id]);
  if (t.variants) Object.keys(t.variants).forEach(k => {
    const key = t.id + '@' + k, v = t.variants[k];
    if (MAP[key] && v.affair !== MAP[key]) bad.push(key + ' 变体: ' + v.affair + ' ≠ ' + MAP[key]);
  });
});
console.log('重载校验：模板', ST.content.templates.length, '| 声明不一致', bad.length);
bad.slice(0, 12).forEach(b => console.log('  ' + b));
if (bad.length) process.exit(1);
console.log('affair 声明写回完成 ✅');
