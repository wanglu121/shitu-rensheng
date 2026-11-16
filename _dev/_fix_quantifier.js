'use strict';
/* _dev/_fix_quantifier.js —— 修复「金额槽×计数量词」错配（用户 2026-11-16：670张元/700条万）
 * 原理：{amount} 槽声明为 kind:'money' 时渲染成「870万元」，进计数语境即成
 * 「870万元户联名」「870万元轮」病句。改为 kind:'count'（I.count 输出 2~27 纯数字）。
 * 用法：node _dev/_fix_quantifier.js scan   → 只列清单
 *       node _dev/_fix_quantifier.js fix    → 按文件按 id 块替换 kind
 */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
/* 必须先 require 再调用（姿势A）——链式调用会漏载 thin-more 系变体族（48 张） */
const _lb = require('./_loadbrowser.js');
const { ST } = _lb();

/* 计数量词表：{amount} 后紧跟这些字 = 计数语境 */
const QTY = '人名个条起户家村镇次拨批次间口辆台份页栋棵位席卷件处宗亩吨支例项笔类轮米斤天小时倍点组张场万千亿';
/* 单价/金额语境白名单：{amount}<量词> 但语义是「每…单价」或纯金额，保留 money */
const KEEP = new Set([
  'culture.M3.b', 'fsr.D5.c', 'samr.D4.c',          /* 单价语境 */
  'dev.M3.b',    /* 「{org}的{amount}项目」＝X亿元项目 */
  'fin.E3.c',    /* 「动预备费，{amount}批不批」「抢通抢修要{amount}」 */
  'fin.D2.c',    /* 「一笔{amount}的支出」 */
  'fsr.M5.c',    /* 「风险企业资产{amount}处置方案」 */
  'dept.M5.e', 'dept.M5.f',                          /* 「{amount}的大额支出」 */
  /* 双语境模板（金额+计数混用一槽）单独拆槽，不进批量：power.D2.b crisis.C7.a power.D1.a
   * tax.D2.c hrss.D5.f hrss.M6.g polaff.C5.e commerce.C5.f miit.M6.k health.D4.f health.D5.l */
  'power.D2.b', 'crisis.C7.a', 'power.D1.a', 'tax.D2.c', 'hrss.D5.f', 'hrss.M6.g',
  'polaff.C5.e', 'commerce.C5.f', 'miit.M6.k', 'health.D4.f', 'health.D5.l',
]);

function txtOf(t) {
  let s = (t.title || '') + '\n' + (t.body || '');
  /* variants 是「角色→变体」对象，非数组；变体自带 title/body/slots */
  if (t.variants && typeof t.variants === 'object') {
    Object.keys(t.variants).forEach(k => {
      const v = t.variants[k];
      if (v && typeof v === 'object') s += '\n' + (v.title || '') + '\n' + (v.body || '');
    });
  }
  return s;
}

/* ---- Phase 1：扫描 ---- */
function scan() {
  const hits = [];   /* {id, file, frag} */
  const seen = new Set();
  ST.content.templates.forEach(t => {
    if (seen.has(t.id)) return; seen.add(t.id);
    if (!t.slots || !t.slots.amount || t.slots.amount.kind !== 'money') return;
    if (KEEP.has(t.id)) return;
    const txt = txtOf(t);
    const re = /\{amount\}([\u4e00-\u9fa5])/g; let m;
    while ((m = re.exec(txt))) {
      if (QTY.includes(m[1])) { hits.push(t); break; }
    }
  });
  return hits;
}

/* ---- Phase 2：按文件替换 ---- */
function fix(hits) {
  const byFile = {};
  hits.forEach(t => {
    /* 从注册 id 反查源文件：全库 grep 太慢，按目录扫一次建索引 */
  });
  /* 建立文件索引：读每个 lines/*.js，按 id 分块 */
  const dir = path.join(ROOT, 'L5-content', 'lines');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  let total = 0, filesTouched = 0;
  const report = [];
  files.forEach(f => {
    const p = path.join(dir, f);
    let src = fs.readFileSync(p, 'utf8');
    let changed = 0;
    hits.forEach(t => {
      const idq = "'" + t.id + "'";
      let i = src.indexOf(idq);
      if (i < 0) { const idq2 = '"' + t.id + '"'; i = src.indexOf(idq2); if (i < 0) return; }
      /* 块 = 本 id 位置 到 下一个 id: 声明位置 */
      const next = src.indexOf("\n      id: ", i + 10);
      const next2 = src.indexOf('\n    {', i + 10);
      let end = src.length;
      [next, next2].forEach(x => { if (x > 0 && x < end) end = x; });
      const block = src.slice(i, end);
      /* 覆盖三种字面量写法：行内单槽 / 行内多槽（后随逗号） / 带 size 参数 */
      const nb = block
        .replace(/amount: \{ kind: 'money' \}/g, "amount: { kind: 'count' }")
        .replace(/amount: \{ kind: 'money',/g, "amount: { kind: 'count',")
        .replace(/"amount": \{ "kind": "money" \}/g, '"amount": { "kind": "count" }');
      if (nb !== block) { src = src.slice(0, i) + nb + src.slice(i + block.length); changed++; }
    });
    if (changed) { fs.writeFileSync(p, src); total += changed; filesTouched++; report.push('  ' + f + ': ' + changed + ' 张'); }
  });
  console.log('修复完成：' + total + ' 张模板，涉及 ' + filesTouched + ' 个文件');
  report.forEach(x => console.log(x));
}

const hits = scan();
console.log('命中金额槽×计数量词错配：' + hits.length + ' 张');
hits.forEach(t => {
  const frag = txtOf(t).match(/\S{0,10}\{amount\}[\u4e00-\u9fa5]{1,3}/) || [''];
  console.log('  ' + t.id + '  …' + frag[0]);
});
if (process.argv[2] === 'fix') { console.log('---- 开始修复 ----'); fix(hits); }
