'use strict';
/* 校验实际加载的目录和分层版本；旧库的 22 格配额不用于职能目录。 */
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ST = require('./_loadall')();
const root = path.join(__dirname, '..'), C = ST.content, all = C.templates;
const { errors, count, ids } = ST.svc.template.checkAll(all);
const decisions = new Set(['accomplish','tradeoff','procedural','improper']);
const activeLines = new Set(all.map(t => t.line));
const validate = (t, v) => {
  const keys = new Set((v.opts || []).map(o => o.decide));
  if (!v.opts || v.opts.length !== 4 || [...decisions].some(k => !keys.has(k)))
    errors.push(`${t.id}: 缺少四种决定`);
};
let bandViews = 0;
for (const t of all) {
  if (!C.lines[t.line] || !C.lines[t.ownerLine] ||
      /^(dept|xsys|link|follow|derive|trap|crisis|duty-)/.test(t.ownerLine))
    errors.push(`${t.id}: 主责条线未登记`);
  validate(t,t);
  for (const v of Object.values(t.variants || {})) {
    validate(t,v);
    for (const [band, view] of Object.entries(v.bandViews || {})) {
      bandViews++;
      validate(t,view);
      if (view.band !== band || !view.body || !view.title)
        errors.push(`${t.id}: ${band} 分层正文不完整`);
    }
  }
}
for (const line of Object.keys(C.sectorScenarios))
  if (!activeLines.has(line) || !all.some(t => t.line === line && t.factFill))
    errors.push(`${line}: 条线没有对应的日常语料模板`);
for (const [line, words] of Object.entries(C.lineWords)) {
  if (!C.lines[line]) errors.push(`${line}: 词表条线未登记`);
  for (const [cluster, values] of Object.entries(words))
    if (!ST.cfg.slot.clusters.some(c => c.key === cluster) || !Array.isArray(values) ||
        !values.length || values.some(w => typeof w !== 'string' || !w.trim()))
      errors.push(`${line}/${cluster}: 领域词表无效`);
}
errors.push(...ST.svc.linkage.check());
for (const dir of ['L0-config','L1-model','L2-services','L3-runtime','L4-view','L5-content','platform/shared'])
  for (const file of fs.readdirSync(path.join(root,dir),{recursive:true}).filter(f => f.endsWith('.js'))) {
    const source = path.join(root,dir,file);
    try { new vm.Script(fs.readFileSync(source,'utf8'),{filename:source}); }
    catch(e) { errors.push(`${dir}/${file}: ${e.message}`); }
  }
for (const e of errors) console.error(`FAIL ${e}`);
console.log(`${count} 张模板、${ids} 个唯一 ID、${bandViews} 个分层视图、${errors.length} 个结构问题`);
process.exitCode = errors.length ? 1 : 0;
