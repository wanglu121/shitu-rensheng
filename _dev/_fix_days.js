'use strict';
/* _dev/_fix_days.js —— 修复「{days}槽×量词」错配（全库渲染扫描 2026-11-16）
 * days 槽渲染为「N个工作日」，模板却当纯数字用 →「75个工作日天」「24个工作日小时内」病句。
 * R1: 文本「{days}天」→「{days}」（渲染后即「N个工作日」，通顺）
 * R2~R5: 计数语境（{days}小时/件/页/项）→ 新槽 {cnt}（kind count），并给模板 slots 补 cnt
 * 特例: npc.C1.e 改模糊量词（避免「部分>整体」矛盾）；natres.C5.b 槽 money→count + 文本加「万」
 * 用法: node _dev/_fix_days.js
 */
const path = require('path'), fs = require('fs');
const dir = path.join(__dirname, '..', 'L5-content', 'lines');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));

/* R2~R5：id → 需要的文本替换（slots 的 cnt 由脚本统一补） */
const BY_ID = {
  'samr.C4.e': [{ from: '{days}小时内', to: '{cnt}小时内' }],
  'hrss.C4.e': [{ from: '{days}小时内', to: '{cnt}小时内' }],
  'lk.pet3':   [{ from: '{days}件', to: '{cnt}件' }],
  'lk.pet4':   [{ from: '{days}件', to: '{cnt}件' }],
  'xsys.C1.a': [{ from: '{days}件', to: '{cnt}件' }],
  'xsys.P1.a': [{ from: '{days}件', to: '{cnt}件' }],
  'lk.cri3':   [{ from: '{days}页', to: '{cnt}页' }],
  'xsys.X1.d': [{ from: '{days}项', to: '{cnt}项' }],
};

let r1 = 0, r2 = 0, slotAdd = 0, touched = [];
files.forEach(f => {
  const p = path.join(dir, f);
  let src = fs.readFileSync(p, 'utf8');
  const before = src;

  /* R1: {days}天 → {days} */
  const n1 = src.split('{days}天').length - 1;
  if (n1) { src = src.split('{days}天').join('{days}'); r1 += n1; }

  /* R2~R5: 按 id 定位块，替换文本 + slots 补 cnt */
  Object.keys(BY_ID).forEach(id => {
    const idq = "'" + id + "'";
    let i = src.indexOf(idq);
    if (i < 0) return;
    const next = src.indexOf('\n      id: ', i + 10);
    const next2 = src.indexOf('\n    {', i + 10);
    let end = src.length;
    [next, next2].forEach(x => { if (x > 0 && x < end) end = x; });
    let block = src.slice(i, end);
    let nb = block;
    BY_ID[id].forEach(r => { nb = nb.split(r.from).join(r.to); });
    if (nb.indexOf('cnt: { kind:') < 0 && /slots: \{ /.test(nb)) {
      nb = nb.replace(/slots: \{ /, "slots: { cnt: { kind: 'count' }, ");
      slotAdd++;
    }
    if (nb !== block) { src = src.slice(0, i) + nb + src.slice(i + block.length); r2++; }
  });

  if (src !== before) { fs.writeFileSync(p, src); touched.push(f + ' (' + (src.length - before.length) + ' chars)'); }
});
console.log('R1 {days}天→{days}: ' + r1 + ' 处');
console.log('R2~R5 拆cnt槽模板: ' + r2 + ' 张（补slots ' + slotAdd + '）');
console.log('改动文件:\n  ' + touched.join('\n  '));
