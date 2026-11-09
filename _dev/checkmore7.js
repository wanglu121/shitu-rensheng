/* more7 批次校验（19 线补写 + flavorwords）+ 全池 id 查重 + 逐线门槛断言
 * 用法：node _dev/checkmore7.js
 */
const ST = require('./_loadbrowser.js')().ST;
const fs = require('fs');
const T = ST.svc.template;
const FILES = ['edu', 'tax', 'tobacco', 'mca', 'agri', 'prop', 'cyber', 'justice',
  'audit', 'samr', 'fsr', 'hrss', 'org', 'polaff', 'medins', 'mem', 'commerce', 'miit', 'health'];
let bad = 0, total = 0;
const srcCount = { own: 0, people: 0, cross: 0, bureau: 0, incident: 0, key: 0 };
const ids = [];
for (const f of FILES) {
  const txt = fs.readFileSync('L5-content/lines/' + f + '-more7.js', 'utf8');
  for (const m of txt.matchAll(/id:\s*'([^']+)'/g)) ids.push(m[1]);
}
for (const id of ids) {
  total++;
  const t = ST.content.templates.filter(x => x.id === id)[0];
  if (!t) { console.log('MISSING', id); bad++; continue; }
  srcCount[t.source]++;
  const errs = T.check(t);
  if (errs.length) { console.log('ERR', id, errs.join(' | ')); bad++; }
  const ph = [...new Set([...(String(t.title) + ' ' + String(t.body) + ' ' + t.opts.map(o => o.text).join(' ')).matchAll(/\{(\w+)\}/g)].map(m => m[1]))];
  const miss = ph.filter(p => !t.slots[p]);
  if (miss.length) { console.log('SLOT-MISS', id, miss.join(',')); bad++; }
  /* 英文残留扫描（title/body/opts 中不应出现英文单词，proc-more6 教训）——先剔除 {占位符} */
  const txtAll = (String(t.title) + ' ' + String(t.body) + ' ' + t.opts.map(o => o.text).join(' ')).replace(/\{\w+\}/g, ' ');
  const eng = txtAll.match(/[A-Za-z]{3,}/g);
  if (eng) { console.log('ENGLISH', id, eng.join(',')); bad++; }
}
console.log('新增', total, '条，构成 own/people/cross/bureau =', srcCount.own + '/' + srcCount.people + '/' + srcCount.cross + '/' + srcCount.bureau);

/* 全池 id 查重（含存量，防止与 thin-more/web-more/spec-gap 等冲突） */
const seen = {}, dups = [];
for (const t of ST.content.templates) {
  if (seen[t.id]) dups.push(t.id);
  seen[t.id] = 1;
}
if (dups.length) { console.log('DUP-ID', dups.join(',')); bad++; }

/* flavorwords 结构校验 */
const FW = ST.content.flavorWords;
const CL = new Set((ST.cfg.slot.clusters || []).map(c => c.key));
const FLAVORS = ['coastal', 'plains', 'hills', 'river', 'grassland', 'oldind'];
let fwBad = 0;
for (const fl of FLAVORS) {
  if (!FW[fl]) { console.log('FLAVORWORDS 缺风味', fl); fwBad++; continue; }
  for (const ck of Object.keys(FW[fl])) {
    if (!CL.has(ck)) { console.log('FLAVORWORDS 未知簇', fl, ck); fwBad++; }
    if (!Array.isArray(FW[fl][ck]) || FW[fl][ck].length < 2) { console.log('FLAVORWORDS 词过少', fl, ck); fwBad++; }
  }
}
console.log('flavorwords：' + FLAVORS.filter(f => FW[f]).length + '/6 风味，' + (fwBad === 0 ? '结构通过' : 'FAILURES ' + fwBad));
bad += fwBad;

/* 逐线门槛断言（用户 2026-11-10：常规线 ≥30，xsys/crisis ≥20） */
const lines = {};
for (const t of ST.content.templates) lines[t.line] = (lines[t.line] || 0) + 1;
let gateBad = 0;
const gateRows = [];
for (const L of Object.keys(lines).sort()) {
  const need = (L === 'xsys' || L === 'crisis') ? 20 : 30;
  const ok = lines[L] >= need;
  if (!ok) { gateBad++; console.log('GATE', L, lines[L] + '<' + need); }
  gateRows.push(L + ':' + lines[L] + (ok ? '' : '!!'));
}
console.log('逐线门槛（30/特殊20）：' + gateRows.join(' '));
console.log(bad === 0 && gateBad === 0 ? '全部通过：check+槽位+英文残留+查重+风味词表+门槛' : 'FAILURES: ' + bad + ' gate:' + gateBad);
