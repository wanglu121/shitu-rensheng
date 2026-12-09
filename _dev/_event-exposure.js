'use strict';
/* 只观察实际月度清单，不改随机流、内容、选择和生涯规则。
 * 重复率=(曝光数-去重数)/曝光数；核心题材跨层级保守合并，
 * F4 的六种状态、姓名金额与项目运行 id 均不能充作独立题材。
 * 实质情境只加四轴证据/范围/资源/核验条件；相同条件跨来源仍算重复。 */
const { createHash } = require('node:crypto');
const kinds = ['daily', 'follow', 'chain', 'derive', 'link', 'incident'];
const digest = value => createHash('sha256').update(value).digest('hex');
const rate = (n, u) => n ? Number(((n - u) / n).toFixed(4)) : 0;
function kindOf(ev) {
  return ev.incident ? 'incident' : ev.chain ? 'chain' : ev.follow ? 'follow' :
    ev.derived ? 'derive' : ev.link ? 'link' : 'daily';
}
function rootCore(id) {
  return String(id || 'unknown').replace(/(\.F4\.\d+)\.\d+$/, '$1')
    .replace(/^(project\..+)\.(county|city|province|central)$/, '$1.init');
}
function coreOf(ev, item) {
  const fw = item && item.fw;
  if (fw && fw.businessFlow) return 'case.' + fw.businessFlow.key + '.' + fw.businessFlow.step;
  if (ev.chain) return ev.coreKey || 'project.legacy.' + ev.line + '.' + ev.stageName;
  if (ev.caseKey) return 'case.' + ev.caseKey + '.0';
  if (ev.projectType) return 'project.' + ev.projectType + '.init';
  const project = (ev.opts || []).map(o => o.startProject).find(p => p && p.typeKey);
  if (project) return 'project.' + project.typeKey + '.init';
  if (ev.follow) return rootCore(ev.originTplId || fw && fw.originTplId) + '.follow.' + (ev.ring || 1);
  if (ev.derived) return rootCore(ev.originTplId || item && item.originTplId) + '.derive';
  if (ev.link) return rootCore(ev.originTplId || item && item.originTplId || ev.tplId) + '.link';
  return ev.coreKey || rootCore(ev.tplId);
}
function signatureOf(ev) {
  const options = (ev.opts || []).map(o => [o.decide || '', o.text || ''])
    .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  return digest(JSON.stringify([ev.title || '', ev.body || '', options]));
}
function scenarioOf(ev, item) {
  const facts = ev.values && ev.values.caseFacts || item && item.fw && item.fw.values &&
    item.fw.values.caseFacts;
  return coreOf(ev,item) + (facts ? '|' + ['evidence','scope','resource','method']
    .map(key => facts[key] || '').join('|') : '');
}
function summary(rows) {
  const templates = new Set(rows.map(r => r.template)), exact = new Set(rows.map(r => r.exact));
  const cores = new Set(rows.map(r => r.core)), raw = new Set(rows.map(r => r.rawTemplate));
  const scenarios = new Set(rows.map(r => r.scenario || r.core));
  const counts = new Map();
  for (const r of rows) {
    const old = counts.get(r.core) || { core: r.core, n: 0, title: r.title };
    old.n++; counts.set(r.core, old);
  }
  return { exposures: rows.length, uniqueTemplates: templates.size, rawTemplateIds: raw.size,
    uniqueFullTexts: exact.size, uniqueCores: cores.size, uniqueScenarios:scenarios.size,
    templateRepeatRate: rate(rows.length, templates.size),
    fullTextRepeatRate: rate(rows.length, exact.size), coreRepeatRate: rate(rows.length, cores.size),
    scenarioRepeatRate:rate(rows.length,scenarios.size),
    topCores: [...counts.values()].sort((a, b) => b.n - a.n).slice(0, 5) };
}
function createTracker() {
  const rows = [], seen = new Set();
  return {
    observe(s, list) {
      for (const ev of list) {
        const key = [s.date.y, s.date.m, ev.uid].join('/');
        if (seen.has(key)) continue; // 同月存读档、重绘及已办卡不重复计曝光。
        seen.add(key);
        const item = (s.monthEvents.items || []).find(it => it.uid === ev.uid), kind = kindOf(ev);
        const core = coreOf(ev, item);
        rows.push({ month: s.stats.months, date: key, kind, rawTemplate: ev.tplId,
          template: ev.chain ? core : ev.tplId, core, scenario:scenarioOf(ev,item),exact: signatureOf(ev),
          title: ev.title, line: ev.ownerLine || ev.line, contentLine:ev.line, band: s.post.band,
          business: !!(ev.caseKey || item && item.fw && item.fw.businessFlow),
          project: !!(ev.chain || ev.projectType || ev.opts.some(o => o.startProject)),
          businessKey: ev.caseKey || item && item.fw && item.fw.businessFlow && item.fw.businessFlow.key || '' });
      }
    },
    report() {
      const months = [...new Set(rows.map(r => r.month))].sort((a, b) => a - b);
      const daily = rows.filter(r => r.kind === 'daily');
      const duplicateMonths = months.filter(m => {
        const group = daily.filter(r => r.month === m);
        return group.length > new Set(group.map(r => r.core)).size;
      }).length;
      const checkpoints = {};
      for (const n of [12, 24, 36, 60]) {
        if (months.length < n) continue;
        const selected = new Set(months.slice(0, n)), prefix = rows.filter(r => selected.has(r.month));
        checkpoints[n] = { all: summary(prefix), daily: summary(prefix.filter(r => r.kind === 'daily')) };
      }
      return { months: months.length, all: summary(rows),
        byKind: Object.fromEntries(kinds.map(k => [k, summary(rows.filter(r => r.kind === k))])),
        byBand: Object.fromEntries([...new Set(rows.map(r => r.band))].map(b => [b, {
          all: summary(rows.filter(r => r.band === b)),
          daily: summary(rows.filter(r => r.band === b && r.kind === 'daily'))
        }])),
        byContentLine:Object.fromEntries([...new Set(rows.map(r=>r.contentLine))].map(line=>[line,{
          all:summary(rows.filter(r=>r.contentLine===line)),
          daily:summary(rows.filter(r=>r.contentLine===line&&r.kind==='daily'))
        }])),
        checkpoints, dailyMonthsWithRepeatedCore: duplicateMonths,
        dailyMonthsWithRepeatedCoreRate: months.length ? Number((duplicateMonths / months.length).toFixed(4)) : 0,
        projectExposures: rows.filter(r => r.project).length,
        businessExposures: rows.filter(r => r.business).length,
        functionTemplates: [...new Set(daily.map(r => r.rawTemplate).filter(id => id && id.includes('.FN.')))].sort(),
        businessCases: [...new Set(rows.map(r => r.businessKey).filter(Boolean))] };
    }
  };
}
module.exports = { createTracker, kindOf, coreOf, scenarioOf, signatureOf, summary };
