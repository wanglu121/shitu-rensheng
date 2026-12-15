'use strict';
/* ============================================================================
 * _dev/_probe_factbodies.cjs —— 整卡池接入突变验证 + 新旧对比样张（2026-12-15）
 * ----------------------------------------------------------------------------
 * 用法：node _dev/_probe_factbodies.cjs
 * 1) 突变验证：池命中路径（正文取自整卡池、不再走片段拼装）与回落路径
 *    （清空池后恢复原组装）各验一次。
 * 2) 样张：同模板同档位同事实组合，旧片段拼装段 vs 新整卡段，覆盖不同档位，
 *    写入 _dev/_fact_bodies_samples.md。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;
const corpus = C.corpus;
const F = C.scenarioFill;

/* 最小局面：bandOf 读 post.band；person 槽由 I.person 生成 */
function mkS(band) {
  return { seed: 2026, date: { y: 2027, m: 3 }, seq: 0, pool: [],
    monthEvents: { items: [] },
    post: { band: band, county: '随云县', city: '临水市', prov: '岳湾省', deptName: '县机关事务中心' } };
}
function fillPerson(text) {
  return String(text || '').replace(/\{person\}/g, '周成毅');
}

const TPL_IDS = ['govOffice.F4.14.0', 'govOffice.F4.14.2', 'govOffice.F4.14.4', 'govOffice.F4.14.5'];
const BANDS = ['county', 'city', 'province', 'central'];
/* 每组样张固定一个事实组合，覆盖不同轴值 */
const FACTS_FIX = [
  { evidence: 'originalMissing', scope: 'sharedPrerequisite', resource: 'limited', method: 'crossCheck' },
  { evidence: 'versionsConflict', scope: 'criticalFirst', resource: 'continuousService', method: 'separateAnomaly' },
  { evidence: 'partVerified', scope: 'unitInterface', resource: 'reviewLate', method: 'originals' },
  { evidence: 'complete', scope: 'independent', resource: 'available', method: 'sampleExpand' }
];

let fail = 0;
function assert(cond, msg) {
  if (cond) { console.log('  PASS ' + msg); return; }
  fail++; console.error('  FAIL ' + msg);
}

/* ---- 1) 突变验证 ---- */
console.log('== 突变验证 ==');
const tpl = C.templates.find(t => t.id === 'govOffice.F4.14.0');
const s = mkS('county');
const uid = 't1';
const facts = F.select(tpl, s, uid);
const pool = corpus.llmFactBodies || {};
const poolArr = pool[tpl.id] && pool[tpl.id].county &&
  pool[tpl.id].county[[facts.evidence, facts.scope, facts.resource, facts.method].join('|')];

if (poolArr && poolArr.length) {
  const bodyNew = corpus.render(tpl, s, facts, null, null, uid).body;
  /* 命中路径：正文包含某个池变体首个占位符之前的原文段（运行时按哈希选变体） */
  const poolCore = poolArr.map(v => v.split(/\{[a-z]+\}/)[0])
    .find(seg => seg.length >= 10 && bodyNew.indexOf(seg) >= 0);
  assert(!!poolCore, '命中路径：正文取自整卡池');
  const fragSeeds = corpus.fragSeeds || {};
  let fragHit = false;
  Object.values(fragSeeds).forEach(axis => {
    Object.values(axis || {}).forEach(arr => {
      (Array.isArray(arr) ? arr : []).forEach(sent => {
        const clean = String(sent).replace(/\{[a-z]+\}/g, '');
        if (clean.length > 8 && bodyNew.indexOf(clean) >= 0) fragHit = true;
      });
    });
  });
  assert(!fragHit, '命中路径：不再走片段拼装');
  /* 回落路径：清空池后恢复原组装 */
  const saved = corpus.llmFactBodies;
  corpus.llmFactBodies = {};
  const bodyOld = corpus.render(tpl, s, facts, null, null, uid).body;
  corpus.llmFactBodies = saved;
  assert(bodyOld !== bodyNew, '回落路径：清空池后正文改变');
  assert(bodyOld.indexOf('依据：') >= 0 && bodyOld.indexOf('边界：') >= 0, '回落路径：结构完整');
  /* 同 uid 重建稳定 */
  const bodyNew2 = corpus.render(tpl, s, facts, null, null, uid).body;
  assert(bodyNew2 === bodyNew, '命中路径：同 uid 重建稳定');
} else {
  console.error('  池未覆盖该组合，突变验证跳过（生成未完成？）');
  fail++;
}

/* ---- 2) 新旧对比样张 ---- */
console.log('== 样张 ==');
const lines = ['# 实情段整卡生成试点：新旧对比样张', '',
  '试点范围：govOffice 线机关安保题材（F4.14.*）。同模板、同档位、同事实组合，',
  '左为旧片段拼装（全游戏共用片段池抽句），右为新整卡生成（细节长在题材上）。',
  '人名统一填「周成毅」便于对比。', ''];
let n = 0;
TPL_IDS.forEach((id, i) => {
  const t = C.templates.find(x => x.id === id);
  if (!t) return;
  const band = BANDS[i % BANDS.length];
  const factsFix = FACTS_FIX[i % FACTS_FIX.length];
  const s2 = mkS(band);
  const uid2 = 't' + (i + 1);
  const saved = corpus.llmFactBodies;
  corpus.llmFactBodies = {};
  const oldBody = fillPerson(corpus.render(t, s2, factsFix, null, null, uid2).body);
  corpus.llmFactBodies = saved;
  const newBody = fillPerson(corpus.render(t, s2, factsFix, null, null, uid2).body);
  if (newBody === oldBody) { console.error('  ' + id + ' 池未命中，跳过'); return; }
  n++;
  const BAND_CN = { county: '县级', city: '市级', province: '省级', central: '中央' };
  lines.push('---', '',
    '## 样张' + n + '：' + t.title.replace('：', '（' + BAND_CN[band] + '档）：'), '',
    '**事实组合**：证据=' + factsFix.evidence + '｜范围=' + factsFix.scope +
    '｜人手=' + factsFix.resource + '｜核验=' + factsFix.method, '',
    '### 旧（片段拼装）', '', oldBody, '',
    '### 新（整卡生成）', '', newBody, '');
});
lines.push('---', '', '共 ' + n + ' 组样张。');
const outPath = path.join(__dirname, '_fact_bodies_samples.md');
fs.writeFileSync(outPath, lines.join('\n'));
console.log('样张写入 ' + outPath + '（' + n + ' 组）');
process.exit(fail ? 2 : 0);
