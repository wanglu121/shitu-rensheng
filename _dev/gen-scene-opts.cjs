'use strict';
/* ============================================================================
 * _dev/gen-scene-opts.cjs —— B 工程：选项按事件实例重写（2026-12-15）
 * ----------------------------------------------------------------------------
 * 对账病根「选项收割场景错位」的实例层补课：A 波1 的 bandLayer.opts 按
 * 模板×档位落库后，同一模板的不同事件实例（事实轴不同）选项一字不差，
 * 「事件很空、重复概率高」的体感未除。本脚本为高频 10 类的实据轴
 * （evidence：complete/originalMissing/versionsConflict/partVerified）生成
 * 0[核实办成] 档的实例变体，落 bandLayer.optsEv0（键 tplId|band|evidence）。
 * 运行时 corpus.actions 按实例实据取变体，缺失回落基础选项。
 * act/mods 结算语义不动（仍按位对应 verify/condition/defer/push），矩阵零改动。
 *
 * 用法：
 *   node _dev/gen-scene-opts.cjs --pilot          （抽样 2 批试跑，不落盘）
 *   node _dev/gen-scene-opts.cjs --emit           （全量生成并落盘）
 *   node _dev/gen-scene-opts.cjs --emit --from=N  （断点续跑）
 * 纪律：红线机械检查；同句全库（含波1基础选项）最多 3 次；本地不提交。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');
const LLM = require('./_band_llm.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'L5-content/band-layer.js');
const PROGRESS = path.join(ROOT, '_dev/_band_ev_progress.json');
const BASE_PROGRESS = path.join(ROOT, '_dev/_band_opts_progress.json');
const EMIT = process.argv.includes('--emit');
const PILOT = process.argv.includes('--pilot');
const fromArg = /--from=(\d+)/.exec(process.argv);
const FROM = fromArg ? Number(fromArg[1]) : 0;

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;

/* ---- 常量（与波1同口径） ---- */
const HIGH_TYPES = ['handling-fund', 'handling-site', 'petition', 'planning',
  'stats-report', 'approval', 'supervision', 'handling-doc', 'hr-eval', 'emergency'];
const BANDS = ['town', 'county', 'city', 'province', 'central'];
const BAND_GUIDE = {
  town: '乡镇层：重执行细节——亲自安排人手、跑现场核具体情况、对上请示等待',
  county: '县级：基准口径，贴近原文的承办与把关视角',
  city: '市级：重部署抽查——对县区安排调度部署、组织抽查核验、听汇报',
  province: '省级：重督导——对市县督促指导、通报调度、审阅面上报告、抽查复核',
  central: '中央：重制度把关——制度机制与政策口径、对省级的指导把关、审阅面上情况'
};
const EVID_GUIDE = {
  complete: '材料齐全依据清楚：核实动作写成对表确认类（逐项对台账、对记录、对现场）',
  originalMissing: '关键原件缺失：核实动作写成追索补齐类（索要原件、补送缺项、限期补齐）',
  versionsConflict: '说法或版本冲突：核实动作写成比对溯源类（比对两版差异、找原始出处、约各方对质）',
  partVerified: '部分已证实部分存疑：核实动作写成分类核验类（先认已证部分、单独查存疑项、补足缺口）'
};
const EVID_KEYS = Object.keys(EVID_GUIDE);
const TYPE_LABEL = {
  'handling-doc': '承办核验·办文', 'handling-fund': '承办核验·资金', 'handling-site': '承办核验·现场',
  'approval': '审批许可', 'stats-report': '统计报送', 'petition': '信访诉求', 'supervision': '督查督办',
  'emergency': '应急处置', 'planning': '规划调研', 'hr-eval': '人事考核'
};
const REDLINE = /党|中共|国务院|政治局|政协|人大常委会|人大[^常]|常议会|组委会主任/;
const OPT_BANNED = [
  /(?:^|[，、；。])(?:你|由你|自己|亲自)?\s*(?:拍板|签发|批准|定调|一锤定音|下令|裁定|决定任免|替领导定|直接决定|主持.{0,4}(?:常委会|组委会|全会))/,
  /替.{0,4}主官.{0,4}拍板|越过.{0,4}上会|代.{0,4}委员会.{0,4}决定/,
  /亲自(?:逐笔|录入|装订|盖章|代签|值夜)|自己(?:逐笔|录入|装订|盖章|描一份|抄一份)/
];
const MAX_REUSE = 3;
const SENT_MIN = 10, SENT_MAX = 52;

/* ---- 枚举工作项：仅 factFill 高频类型（有实据轴的实例才需要变体） ---- */
function bandListOf(t) {
  const bands = new Set();
  Object.values(t.variants || {}).forEach(v => {
    if (v.bandViews) Object.keys(v.bandViews).forEach(b => bands.add(b));
  });
  return BANDS.filter(b => bands.has(b));
}
function slotsOf(t) {
  const out = new Set(Object.keys(t.slots || {}));
  Object.values(t.variants || {}).forEach(v => {
    Object.keys(v.slots || {}).forEach(k => out.add(k));
  });
  return out;
}
function placeholdersOf(text) {
  const out = [], re = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;
  let m;
  while ((m = re.exec(String(text || '')))) if (!out.includes(m[1])) out.push(m[1]);
  return out;
}

const items = [];
C.templates.forEach(t => {
  if (!t.variants || !t.factFill) return;
  const type = C.eventTypeOf(t.id);
  if (!type || HIGH_TYPES.indexOf(type) < 0) return;
  const bands = bandListOf(t);
  if (bands.length < 2) return;
  items.push({ id: t.id, type, bands, t });
});
console.log('工作项：' + items.length + ' 张（高频 factFill，实据轴实例变体）');

/* ---- 断点 ---- */
let progress = { done: {}, ev0: {} };
if (fs.existsSync(PROGRESS)) progress = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
if (!progress.ev0) progress.ev0 = {};

/* ---- 重复率台账：种子=波1基础选项台账（防撞基础句），新增句独立累积 ---- */
const useCount = {};
(function seedBase() {
  if (!fs.existsSync(BASE_PROGRESS)) return;
  const base = JSON.parse(fs.readFileSync(BASE_PROGRESS, 'utf8'));
  const add = s => { useCount[s] = useCount[s] || new Set(); };
  Object.values(base.opts || {}).forEach(per => Object.values(per).forEach(arr => arr.forEach(add)));
  Object.values(base.famOpts || {}).forEach(per => Object.values(per).forEach(arr => arr.forEach(add)));
  if (base.useCount) Object.keys(base.useCount).forEach(s => {
    useCount[s] = useCount[s] || new Set();
    base.useCount[s].forEach(id => useCount[s].add(id));
  });
})();
const overused = new Set();
function saveLedger() {
  const out = {};
  Object.keys(useCount).forEach(s => { out[s] = Array.from(useCount[s]); });
  progress.useCount = out;
}
if (progress.useCount) {
  Object.keys(progress.useCount).forEach(s => {
    useCount[s] = useCount[s] || new Set();
    progress.useCount[s].forEach(id => useCount[s].add(id));
  });
}
function registerSents(arr, key) {
  arr.forEach(s => { (useCount[s] = useCount[s] || new Set()).add(key); });
  saveLedger();
}
function wouldExceed(arr, key) {
  for (const s of arr) {
    const set = useCount[s];
    if (set && set.size >= MAX_REUSE && !set.has(key)) return s;
  }
  return null;
}

/* ---- 校验 ---- */
function validateEvMap(m, item, band) {
  if (!m || typeof m !== 'object') return band + ' 缺实据变体';
  for (const ek of EVID_KEYS) {
    const s = String(m[ek] || '').trim();
    if (s.length < SENT_MIN || s.length > SENT_MAX) return band + '/' + ek + ' 长度越界(' + s.length + ')';
    if (REDLINE.test(s)) return band + '/' + ek + ' 红线词：' + s;
    if (s.indexOf('：') >= 0 || s.indexOf(':') >= 0) return band + '/' + ek + ' 含冒号';
    if (/^拟/.test(s)) return band + '/' + ek + ' 以拟开头';
    if (OPT_BANNED.some(re => re.test(s))) return band + '/' + ek + ' 越权动词：' + s;
    const ph = placeholdersOf(s);
    for (const p of ph) if (!item.allowed.has(p)) return band + '/' + ek + ' 未声明占位符 {' + p + '}';
  }
  if (new Set(EVID_KEYS.map(ek => m[ek])).size !== EVID_KEYS.length) return band + ' 四条实据变体重复';
  return null;
}

/* ---- 提示词 ---- */
function buildPrompt(batch) {
  const cards = batch.map((it, i) => {
    const t = it.t;
    const issue = (t.facts && t.facts.issue) || '';
    const base = {};
    it.bands.forEach(b => {
      const per = C.bandLayer && C.bandLayer.opts && C.bandLayer.opts[t.id + '|' + b];
      base[b] = per ? per[0] : '';
    });
    const lines = [
      '【卡' + (i + 1) + '】id=' + t.id + '（' + (TYPE_LABEL[it.type] || it.type) + '）',
      '档位：' + it.bands.join('/'),
      '卡点：' + issue,
      '现 0[核实办成] 选项（各档基础版，只作参照，不得照抄）：',
      it.bands.map(b => '  ' + b + '：' + base[b]).join('\n')
    ];
    return lines.join('\n');
  }).join('\n\n');
  const bands = batch[0].bands.join('/');
  return [
    '你在为一款架空官场模拟游戏改写事件选项。游戏世界用架空称谓：委员会、政务院、民大，绝不出现现实机构名，绝不出现「党」「中共」等字样。',
    '',
    '同一事项卡会因「材料实情」不同而派生成不同实例。请为下面每张卡的 0[核实办成] 选项按四种材料实情各写一个变体。四个变体都是核实查证动作（把情况查清再办），差别只在实情带来的核实重点：',
    EVID_KEYS.map(ek => ek + '：' + EVID_GUIDE[ek]).join('\n'),
    '',
    '层级口径：',
    Object.keys(BAND_GUIDE).map(b => b + '：' + BAND_GUIDE[b]).join('\n'),
    '',
    '通用要求：',
    '- 每档 4 条实据变体，都要贴这张卡的具体卡点，不得写成通用套话',
    '- 不得照抄或微调现 0 选项原句，必须换说法；四个变体之间也要有明显差别',
    '- 保留原文中的 {xxx} 占位符（原样照抄），不得新增占位符',
    '- 每条 12~48 字，不用冒号，不以「拟」开头，文本内不得出现英文引号和反斜杠',
    '- 不得出现「拍板、签发、批准、定调、下令、裁定」等越权动词',
    '- 只输出 JSON，不要任何解释。格式：{"卡1": {"<band>": {"complete":"…","originalMissing":"…","versionsConflict":"…","partVerified":"…"}}}，band 取值：' + bands,
    '',
    cards
  ].join('\n');
}

/* ---- 一批的解析与校验 ---- */
function parseBatch(batch, text) {
  const data = LLM.extractJson(text);
  const out = {};
  batch.forEach((it, i) => {
    const key = '卡' + (i + 1);
    const per = data[key] || data[String(i + 1)] || data[it.id];
    if (!per) throw new Error('缺少 ' + key);
    const res = {};
    it.bands.forEach(b => {
      const err = validateEvMap(per[b], it, b);
      if (err) throw new Error(it.id + ' ' + err);
      res[b] = EVID_KEYS.reduce((o, ek) => { o[ek] = String(per[b][ek]).trim(); return o; }, {});
    });
    out[it.id] = res;
  });
  return out;
}

/* ---- 主循环 ---- */
async function run() {
  const todo = items.filter(it => !progress.done[it.id]).slice(FROM);
  console.log('待生成：' + todo.length + ' 张');
  if (PILOT) console.log('（pilot 模式：只跑前 2 批，不落盘）');

  const groups = new Map();
  todo.forEach(it => {
    const profile = it.t.factFill;
    const g = profile.functionKey ? 'fn|' + profile.functionKey : profile.line + '|' + profile.index;
    (groups.get(g) || groups.set(g, []).get(g)).push(it);
  });
  const batches = [];
  groups.forEach(arr => {
    for (let i = 0; i < arr.length; i += 6) batches.push(arr.slice(i, i + 6));
  });
  if (PILOT) batches.length = Math.min(batches.length, 2);

  console.log('批次数：' + batches.length);
  let done = 0, fail = 0;
  const CONC = PILOT ? 1 : (parseInt(process.env.BAND_CONC, 10) || 15);
  let idx = 0;
  async function worker(wid) {
    while (true) {
      const i = idx++;
      if (i >= batches.length) return;
      const batch = batches[i];
      try {
        batch.forEach(it => {
          it.allowed = slotsOf(it.t);
          if (it.t.body || it.t.title) placeholdersOf(it.t.title + '\n' + it.t.body).forEach(p => it.allowed.add(p));
        });
        const prompt = buildPrompt(batch);
        let parsed = null, lastErr = null;
        for (let attempt = 0; attempt < 3 && !parsed; attempt++) {
          try {
            const res = await LLM.chat([{ role: 'user', content: prompt }],
              { maxTokens: 10000, startOffset: 2, verbose: attempt === 0 });
            parsed = parseBatch(batch, res.text);
          } catch (e) { lastErr = e; if (attempt < 2) console.error('  批 ' + i + ' 重试 ' + (attempt + 1) + ': ' + e.message); }
        }
        if (!parsed) throw lastErr || new Error('解析失败');
        /* 重复率闸 */
        let clashes = [];
        for (const id of Object.keys(parsed)) {
          for (const b of Object.keys(parsed[id])) {
            const c = wouldExceed(Object.values(parsed[id][b]), id);
            if (c && clashes.indexOf(c) < 0) clashes.push(c);
          }
        }
        if (clashes.length) {
          console.error('  批 ' + i + ' 句子超限重生成: ' + clashes[0].slice(0, 20));
          for (let retry = 0; retry < 2 && clashes.length; retry++) {
            clashes.forEach(s => overused.add(s));
            const avoid = clashes.slice(0, 8).map(s => '「' + s + '」').join('、');
            try {
              const res = await LLM.chat([{ role: 'user', content: prompt + '\n\n注意：以下句子在其他卡已用过太多次，禁止再用或仅作微调，必须换说法：' + avoid }],
                { maxTokens: 10000, startOffset: 2 });
              parsed = parseBatch(batch, res.text);
            } catch (e) { break; }
            clashes = [];
            for (const id of Object.keys(parsed)) {
              for (const b of Object.keys(parsed[id])) {
                const c = wouldExceed(Object.values(parsed[id][b]), id);
                if (c && clashes.indexOf(c) < 0) clashes.push(c);
              }
            }
          }
          if (clashes.length) throw new Error('重复率超限: ' + clashes[0].slice(0, 20));
        }
        /* 落库瞬间同步复核 + 台账 */
        for (const id of Object.keys(parsed)) {
          for (const b of Object.keys(parsed[id])) {
            const c = wouldExceed(Object.values(parsed[id][b]), id);
            if (c) throw new Error('落库复核超限: ' + c.slice(0, 20));
          }
          for (const b of Object.keys(parsed[id])) registerSents(Object.values(parsed[id][b]), id);
          progress.ev0[id] = parsed[id];
          progress.done[id] = 1;
        }
        done++;
        if (done % 10 === 0) {
          console.log('进度 ' + done + '/' + batches.length);
          if (EMIT) fs.writeFileSync(PROGRESS, JSON.stringify(progress));
        }
      } catch (e) {
        fail++;
        console.error('批 ' + i + ' 失败: ' + e.message);
      }
    }
  }
  await Promise.all(Array.from({ length: CONC }, (_, w) => worker(w)));
  console.log('完成 ' + done + ' 批，失败 ' + fail + ' 批');

  if (PILOT) {
    const sample = Object.keys(progress.ev0).slice(0, 3);
    sample.forEach(id => {
      console.log('\n===== ' + id + ' =====');
      const per = progress.ev0[id];
      Object.keys(per).forEach(b => {
        console.log('[' + b + ']');
        EVID_KEYS.forEach(ek => console.log('  ' + ek + ' ' + per[b][ek]));
      });
    });
    return;
  }
  if (!EMIT) { console.log('（试算完成，未落盘。加 --emit 写入）'); return; }
  saveLedger();
  fs.writeFileSync(PROGRESS, JSON.stringify(progress));
  emit();
}

/* ---- 落盘：向既有 band-layer.js 合并 optsEv0 键 ---- */
function emit() {
  const src = fs.readFileSync(OUT, 'utf8');
  const flat = {};
  Object.keys(progress.ev0).forEach(id => {
    Object.keys(progress.ev0[id]).forEach(b => {
      EVID_KEYS.forEach(ek => { flat[id + '|' + b + '|' + ek] = progress.ev0[id][b][ek]; });
    });
  });
  const evBlock = '  "optsEv0": ' + JSON.stringify(flat) + '\n';
  /* 进度文件 progress.ev0 始终是全量台账，直接替换既有 optsEv0 块即可幂等重跑 */
  const evRe = /  "optsEv0": [\s\S]*?\n(\};)?/;
  if (evRe.test(src)) {
    /* 定位既有块：从 '"optsEv0"' 起到独立行 '};' 前的逗号边界 */
    const start = src.indexOf('"optsEv0"');
    if (start < 0) { console.error('optsEv0 定位失败'); process.exit(1); }
    /* 找到该行行首（含前导两空格与可能的逗号） */
    let lineStart = src.lastIndexOf('\n', start) + 1;
    if (src[lineStart] === ',') lineStart += 1;
    /* 既有块结尾：其后第一个 '\n};' */
    const endMark = src.indexOf('\n};', start);
    if (endMark < 0) { console.error('optsEv0 块边界异常'); process.exit(1); }
    const out = src.slice(0, lineStart) + evBlock + src.slice(endMark);
    fs.writeFileSync(OUT, out);
    console.log('替换写入 ' + OUT + '（optsEv0 ' + Object.keys(flat).length + ' 条）');
    return;
  }
  /* 插在 famOpts 块之后、收尾 }; 之前 */
  const anchor = src.lastIndexOf('};');
  if (anchor < 0) { console.error('band-layer.js 结构异常'); process.exit(1); }
  const out = src.slice(0, anchor) + ',\n' + evBlock + src.slice(anchor);
  fs.writeFileSync(OUT, out);
  console.log('写入 ' + OUT + '（optsEv0 ' + Object.keys(flat).length + ' 条）');
}

run().catch(e => { console.error(e); process.exit(1); });
