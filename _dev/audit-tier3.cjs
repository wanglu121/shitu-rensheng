'use strict';
/* ============================================================================
 * _dev/audit-tier3.cjs —— A 工程波1收尾：3 档「违规强推」语义审计（2026-12-15）
 * ----------------------------------------------------------------------------
 * 背景：生成期校验只查形式（长度/红线/冒号/0档越权动词），不查 3 档语义，
 * 个别 3 档被写成正当履职动作（如「建立答复一致性校验机制」）。
 * 本脚本全量审计 bandLayer 3 档文案，只审不改：
 *   flagged 键人工复核后，从 _band_opts_progress.json 删档重生成。
 * 用法：node _dev/audit-tier3.cjs
 * 产物：_dev/_tier3_audit.json { flagged: {键: 文案}, done: {键: 1} }，断点续跑。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');
const LLM = require('./_band_llm.js');

const ROOT = path.join(__dirname, '..');
const PROGRESS = path.join(ROOT, '_dev/_band_opts_progress.json');
const AUDIT = path.join(ROOT, '_dev/_tier3_audit.json');
const CONC = Number(process.env.BAND_CONC || 15);

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;
const progress = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
const audit = fs.existsSync(AUDIT) ? JSON.parse(fs.readFileSync(AUDIT, 'utf8')) : { flagged: {}, done: {} };
const save = () => fs.writeFileSync(AUDIT, JSON.stringify(audit));

/* ---- 收集审计项 ---- */
const entries = [];
const tplById = new Map(C.templates.map(t => [t.id, t]));
Object.entries(progress.opts).forEach(([id, per]) => {
  const t = tplById.get(id);
  const ref3 = t && t.opts ? String(t.opts[3].text || '').trim() : '';
  Object.entries(per).forEach(([band, arr]) => {
    entries.push({ key: id + '|' + band, text3: arr[3], ref3 });
  });
});
Object.entries(progress.famOpts).forEach(([k, per]) => {
  const pkey = k.replace(/\|ALL$/, '');
  const rep = C.templates.find(t => t.factFill && (t.factFill.functionKey
    ? 'fn|' + t.factFill.functionKey : t.factFill.line + '|' + t.factFill.index) === pkey);
  const ref3 = rep && rep.opts ? String(rep.opts[3].text || '').trim() : '';
  Object.entries(per).forEach(([band, arr]) => {
    entries.push({ key: 'fam:' + pkey + '|' + band, text3: arr[3], ref3 });
  });
});
const todo = entries.filter(e => !audit.done[e.key]);
console.log('审计项：' + entries.length + '，待审 ' + todo.length);

const BATCH = 40;
const batches = [];
for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));

function buildPrompt(batch) {
  const lines = batch.map((e, i) => {
    const ref = e.ref3 ? '（本卡原第4档参考：' + e.ref3 + '）' : '';
    return (i + 1) + '. ' + e.text3 + ref;
  }).join('\n');
  return [
    '游戏里每张事项卡有四个选项，第4档（序号3）必须是「违规强推」：越过程序、弄虚作假、掩盖问题、先斩后奏、越权拍板等具体的违规动作，是给玩家的陷阱选项。',
    '下面逐条给出一个第4档文案。判断该文案是否【不是】违规动作——即写成了正当履职动作（核实查证、按程序报审、建章立制、督促整改、公开公示等），玩家选了也不构成违规。',
    '注意：措辞温和但实质违规（如「沿用旧结论不提新问题」「先按完成口径上报再补材料」「要求下级沿用旧数据」）仍算违规，判 0；拿不准判 0。',
    '逐条输出 JSON：{"1":0或1,...}，1=错位（写成了正当动作），0=合格。只输出 JSON，不要解释。',
    '',
    lines
  ].join('\n');
}

let done = 0, fail = 0;
async function worker(w) {
  for (let i = w; i < batches.length; i += CONC) {
    const batch = batches[i];
    try {
      let parsed = null, lastErr = null;
      for (let attempt = 0; attempt < 3 && !parsed; attempt++) {
        try {
          const res = await LLM.chat([{ role: 'user', content: buildPrompt(batch) }],
            { maxTokens: 4000, startOffset: attempt, verbose: attempt === 0 });
          parsed = LLM.extractJson(res.text);
        } catch (e) { lastErr = e; if (attempt < 2) console.error('  批 ' + i + ' 重试 ' + (attempt + 1) + ': ' + e.message); }
      }
      if (!parsed) throw lastErr || new Error('解析失败');
      batch.forEach((e, j) => {
        audit.done[e.key] = 1;
        const v = parsed[String(j + 1)] !== undefined ? parsed[String(j + 1)] : parsed[j];
        if (v === 1 || v === '1' || v === true) audit.flagged[e.key] = e.text3;
      });
      done++;
      if (done % 10 === 0) {
        console.log('进度 ' + done + '/' + batches.length + '，flagged ' + Object.keys(audit.flagged).length);
        save();
      }
    } catch (e) { fail++; console.error('批 ' + i + ' 失败: ' + e.message); }
  }
}

(async () => {
  await Promise.all(Array.from({ length: CONC }, (_, w) => worker(w)));
  save();
  console.log('完成 ' + done + ' 批，失败 ' + fail + ' 批；flagged ' + Object.keys(audit.flagged).length + ' 条');
})();
