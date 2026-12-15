'use strict';
/* ============================================================================
 * _dev/gen-band-frag.cjs —— A 工程波2：卡点句按层级重写（2026-12-15）
 * ----------------------------------------------------------------------------
 * factFill 模板的缺陷句（卡点句）按层级改写：高频类型逐模板五档
 * （bandLayer.bodyFrag，键 tplId|band），长尾类型族级默认
 * （bandLayer.famBodyFrag，键 pkey|band）。
 * 单缺陷题材每档一句（字符串）；多缺陷题材每档输出与 profile.defects
 * 平行的数组（运行时按第五轴取位）。事实内核不变：同一矛盾、同一对象、
 * 同一性质，只换层级视角与措辞；占位符 ⊆ 原句槽位。
 * 运行时 corpus.body 在 llmFrags 之后接入：命中即整体替换缺陷句，
 * 缺失回落原路径（片段级变体 → 原句）。
 *
 * 用法：
 *   node _dev/gen-band-frag.cjs --pilot          （抽样 2 批试跑，不落盘）
 *   node _dev/gen-band-frag.cjs --emit           （全量生成并落盘）
 *   node _dev/gen-band-frag.cjs --emit --from=偏移（断点续跑）
 * 纪律：红线机械检查（禁词表）；同句全库（按模板去重）最多 3 次；
 *       与波1选项台账（_band_opts_progress.json）互查避免跨文件撞句；
 *       本地不提交。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');
const LLM = require('./_band_llm.js');
const gate = require('./_specificity_gate.cjs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'L5-content/band-layer.js');
const PROGRESS = path.join(ROOT, '_dev/_band_frag_progress.json');
const OPTS_PROGRESS = path.join(ROOT, '_dev/_band_opts_progress.json');
const EMIT = process.argv.includes('--emit');
const PILOT = process.argv.includes('--pilot');
const fromArg = /--from=(\d+)/.exec(process.argv);
const FROM = fromArg ? Number(fromArg[1]) : 0;

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;

/* ---- 常量（口径与 gen-band-opts.cjs 对齐） ---- */
const HIGH_TYPES = ['handling-fund', 'handling-site', 'petition', 'planning',
  'stats-report', 'approval', 'supervision', 'handling-doc', 'hr-eval', 'emergency'];
const BANDS = ['town', 'county', 'city', 'province', 'central'];
const BAND_GUIDE = {
  town: '乡镇层：重执行细节——亲自安排人手、跑现场核具体情况、对上请示等待',
  county: '县级：基准口径，贴近原句的承办与把关视角',
  city: '市级：重部署抽查——对县区安排调度部署、组织抽查核验、听汇报',
  province: '省级：重督导——对市县督促指导、通报调度、审阅面上报告、抽查复核',
  central: '中央：重制度把关——制度机制与政策口径、对省级的指导把关、审阅面上情况'
};
const TYPE_LABEL = {
  'handling-doc': '承办核验·办文', 'handling-fund': '承办核验·资金', 'handling-site': '承办核验·现场',
  'approval': '审批许可', 'stats-report': '统计报送', 'petition': '信访诉求', 'supervision': '督查督办',
  'emergency': '应急处置', 'integrity-trap': '围猎考验', 'window-service': '窗口服务', 'clerical': '文书档案',
  'deliberation': '会议审议', 'planning': '规划调研', 'hr-eval': '人事考核', 'project-card': '项目督查卡',
  'linkage-derive': '衍生联动', 'followup': '跟进办理'
};
/* 红线禁词（生成文案与注释都不得出现） */
const REDLINE = /党|中共|国务院|政治局|政协|人大常委会|人大[^常]|常议会|组委会主任/;
const MAX_REUSE = 3;          // 同句全库（按模板去重）最多出现次数
const SENT_MIN = 12, SENT_MAX = 60;

/* ---- 枚举工作项 ---- */
function bandListOf(t) {
  const bands = new Set();
  Object.values(t.variants || {}).forEach(v => {
    if (v.bandViews) Object.keys(v.bandViews).forEach(b => bands.add(b));
  });
  return BANDS.filter(b => bands.has(b));
}
function placeholdersOf(text) {
  const out = [], re = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;
  let m;
  while ((m = re.exec(String(text || '')))) if (!out.includes(m[1])) out.push(m[1]);
  return out;
}

const items = [];   // { kind:'tpl'|'fam', key, id, pkey, type, bands, t, profile, variants }
C.templates.forEach(t => {
  if (!t.factFill) return;
  const bands = bandListOf(t);
  if (bands.length < 2) return;
  const type = C.eventTypeOf(t.id);
  if (!type) return;
  const profile = ST.content.scenarioFill.profileOf(t);
  const variants = profile.defects && profile.defects.length > 1 ? profile.defects : [profile.defect];
  if (variants.some(v => !v)) return;
  const pkey = t.factFill.functionKey ? 'fn|' + t.factFill.functionKey
    : t.factFill.line + '|' + t.factFill.index;
  if (HIGH_TYPES.indexOf(type) >= 0) {
    items.push({ kind: 'tpl', id: t.id, pkey, type, bands, t, profile, variants });
  } else {
    items.push({ kind: 'fam', id: t.id, pkey, type, bands, t, profile, variants });
  }
});

/* fam 去重：同一 pkey 只生成一次（取第一张模板作代表） */
const famSeen = new Set();
const famItems = [], tplItems = [];
items.forEach(it => {
  if (it.kind === 'fam') {
    if (famSeen.has(it.pkey)) return;
    famSeen.add(it.pkey);
    famItems.push(it);
  } else tplItems.push(it);
});

console.log('工作项：逐模板 ' + tplItems.length + ' 张（高频类型），族级默认 ' + famItems.length + ' 族（长尾）');

/* ---- 断点 ---- */
let progress = { done: {}, famDone: {}, frag: {}, famFrag: {}, useCount: {} };
if (fs.existsSync(PROGRESS)) progress = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
if (!progress.useCount) progress.useCount = {};
if (!progress.frag) progress.frag = {};
if (!progress.famFrag) progress.famFrag = {};

/* ---- 波1选项台账作只读基线：跨文件也不撞句 ---- */
const baseUsed = {};
try {
  const optsP = JSON.parse(fs.readFileSync(OPTS_PROGRESS, 'utf8'));
  Object.keys(optsP.useCount || {}).forEach(s => {
    if (optsP.useCount[s].length >= MAX_REUSE) baseUsed[s] = 1; // 键为句子，值为模板id数组
  });
} catch (e) { /* 波1台账缺失时跳过基线 */ }

/* ---- 重复率台账：句 → 模板id 集合（随断点持久化，跨轮累积） ---- */
const useCount = {};
Object.keys(progress.useCount).forEach(s => { useCount[s] = new Set(progress.useCount[s]); });
const overused = new Set();   // 撞过重复闸的句子，注入后续提示词禁用
function saveLedger() {
  const out = {};
  Object.keys(useCount).forEach(s => { out[s] = Array.from(useCount[s]); });
  progress.useCount = out;
}
function registerSents(band, val, key) {
  (Array.isArray(val) ? val : [val]).forEach(s => {
    (useCount[s] = useCount[s] || new Set()).add(key);
  });
  saveLedger();
}
function wouldExceed(val, key) {
  const arr = Array.isArray(val) ? val : [val];
  for (const s of arr) {
    const set = useCount[s];
    if (set && set.size >= MAX_REUSE && !set.has(key)) return s;
    if (baseUsed[s]) return s;   // 波1已用满的句子直接禁
  }
  return null;
}

/* 预禁用套话：原卡点句被 ≥3 张模板共用的，直接进禁用表——
 * 模型倾向照抄「原卡点句」，这些句子在全库早已超限。 */
let seedList = [];
(function seedOverused() {
  const sentUsers = {};
  C.templates.forEach(t => {
    if (!t.factFill) return;
    const p = ST.content.scenarioFill.profileOf(t);
    if (!p) return;
    const seen = new Set();
    (p.defects && p.defects.length > 1 ? p.defects : [p.defect]).forEach(d => {
      if (d) seen.add(String(d).trim());
    });
    seen.forEach(s => { (sentUsers[s] = sentUsers[s] || new Set()).add(t.id); });
  });
  Object.keys(sentUsers).forEach(s => {
    if (sentUsers[s].size >= MAX_REUSE) overused.add(s);
  });
  console.log('预禁用套话：' + overused.size + ' 句');
  seedList = Array.from(overused).sort((a, b) => sentUsers[b].size - sentUsers[a].size);
})();

/* ---- 校验 ---- */
function validateFrag(s, item, band, vIdx) {
  const tag = band + (item.variants.length > 1 ? '[v' + vIdx + ']' : '');
  if (typeof s !== 'string') return tag + ' 不是字符串';
  s = s.trim();
  if (s.length < SENT_MIN || s.length > SENT_MAX) return tag + ' 长度越界(' + s.length + ')';
  if (REDLINE.test(s)) return tag + ' 红线词：' + s;
  if (s.indexOf('：') >= 0 || s.indexOf(':') >= 0) return tag + ' 含冒号';
  if (s.indexOf('。') >= 0 || s.indexOf('；') >= 0) return tag + ' 含句末标点（须单句）';
  if (/^拟/.test(s)) return tag + ' 以拟开头';
  if (item.variants.indexOf(s) >= 0) return tag + ' 照抄原句';
  const ph = placeholdersOf(s);
  for (const p of ph) if (!item.allowed.has(p)) return tag + ' 未声明占位符 {' + p + '}';
  /* 第五道闸（具体性）：句式骨架 + 数字挂实体 */
  const gh = gate.checkText(s);
  if (gh.length) return tag + ' 具体性不过闸(' + gh.join(',') + ')：' + s;
  return null;
}

/* ---- 提示词 ---- */
function buildPrompt(batch) {
  const cards = batch.map((it, i) => {
    const lines = [
      '【卡' + (i + 1) + '】id=' + it.id + '（' + (TYPE_LABEL[it.type] || it.type) + '）',
      '档位：' + it.bands.join('/'),
      '原卡点句：'
    ];
    it.variants.forEach((v, vi) => lines.push((it.variants.length > 1 ? 'v' + vi + ': ' : '') + v));
    return lines.join('\n');
  }).join('\n\n');
  const bands = batch[0].bands.join('/');
  const multi = batch.some(it => it.variants.length > 1);
  /* 同一批里原句相同的卡：模型默认输出一模一样的改写，必须逐卡换角度 */
  const byOrig = new Map();
  batch.forEach(it => byOrig.set(it.variants.join('\u0001'), (byOrig.get(it.variants.join('\u0001')) || 0) + 1));
  const dupGroups = Array.from(byOrig.values()).filter(n => n > 1).length;
  const dupNote = dupGroups ?
    '\n\n注意：本批有 ' + dupGroups + ' 组卡片的原卡点句完全相同——它们是同一题材下的不同事项卡，改写必须逐卡不同：同一档位下任意两卡不得出现相同或仅微调的句子，请分别从不同角度切入（如承办核实、材料差异、时间节奏、涉及对象、数字口径等）。' : '';
  /* 本批卡自己的原句若已超限，最容易被照抄，精准优先注入 */
  const batchOwn = [];
  batch.forEach(it => it.variants.forEach(v => {
    if (overused.has(v) && batchOwn.indexOf(v) < 0) batchOwn.push(v);
  }));
  const avoidSentences = batchOwn.concat(seedList.filter(s => batchOwn.indexOf(s) < 0)).slice(0, 20);
  const overList = overused.size ?
    '\n\n已用滥的句子（禁止再次出现，也不得只作微调，必须换说法）：\n' +
    avoidSentences.map(s => '「' + s + '」').join('、') : '';
  return [
    '你在为一款架空官场模拟游戏改写事件正文的卡点句。游戏世界用架空称谓：委员会、政务院、民大，绝不出现现实机构名，绝不出现「党」「中共」等字样。',
    '',
    '同一事项会投给不同层级的玩家。下面每张事项卡给出原卡点句（说清该事项的具体矛盾或问题）。请按指定层级把卡点句各改写一句：事实内核必须不变——同一个矛盾、同一类对象、同一种性质，不得新增原句没有的问题，也不得把问题淡化成没问题；只换层级视角与措辞。',
    '',
    '层级口径：',
    Object.keys(BAND_GUIDE).map(b => b + '：' + BAND_GUIDE[b]).join('\n'),
    '',
    '通用要求：',
    '- 每档一句，12~60字，句子要通顺自然，不用冒号、句号、分号，不以「拟」开头，文本内不得出现英文引号和反斜杠',
    '- 保留原句中的 {xxx} 占位符（原样照抄），不得新增占位符',
    '- 卡点句要贴这张卡的具体事项，不得写成放之四海皆准的套话',
    '- 各档措辞要有明显层级差异；即使县级档也不得照抄原句，只可保留关键词',
    multi ? '- 多句题材按 v0/v1/v2 逐句改写，每档输出数组长度与原句数一致，数组各句对应同一序号的原句' : '- 每档输出一个字符串',
    '- 只输出 JSON，不要任何解释。格式：{"卡1": {"<band>": ' + (multi ? '句子或[句数组]' : '句子') + '}, "卡2": {...}}，band 取值：' + bands,
    '',
    cards,
    dupNote,
    overList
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
      let val = per[b];
      if (it.variants.length > 1) {
        if (!Array.isArray(val) || val.length !== it.variants.length) {
          throw new Error(it.id + ' ' + b + ' 数组长度与原句数不一致');
        }
        val = val.map(s => String(s).trim());
      } else {
        if (Array.isArray(val)) val = String(val[0] || '').trim();
        else val = String(val || '').trim();
      }
      const arr = Array.isArray(val) ? val : [val];
      for (let vi = 0; vi < arr.length; vi++) {
        const err = validateFrag(arr[vi], it, b, vi);
        if (err) throw new Error(it.id + ' ' + err);
      }
      res[b] = val;
    });
    out[it.kind === 'fam' ? it.pkey : it.id] = res;
  });
  return out;
}

/* ---- 主循环 ---- */
async function run() {
  const tplTodo = tplItems.filter(it => !progress.done[it.id]).slice(FROM);
  const famTodo = famItems.filter(it => !progress.famDone[it.pkey]);
  console.log('待生成：逐模板 ' + tplTodo.length + '，族级 ' + famTodo.length);
  if (PILOT) console.log('（pilot 模式：只跑前 2 批，不落盘）');

  /* 按 pkey 分组批量：同题材的卡共用上下文，一次 6 张 */
  const groups = new Map();
  tplTodo.forEach(it => {
    const g = it.pkey || it.id;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(it);
  });
  const batches = [];
  groups.forEach(arr => {
    for (let i = 0; i < arr.length; i += 6) batches.push(arr.slice(i, i + 6));
  });
  /* fam 单独成批（每批 4 族） */
  for (let i = 0; i < famTodo.length; i += 4) batches.push(famTodo.slice(i, i + 4));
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
          it.allowed = new Set();
          it.variants.forEach(v => placeholdersOf(v).forEach(p => it.allowed.add(p)));
        });
        const prompt = buildPrompt(batch);
        let parsed = null, lastErr = null;
        for (let attempt = 0; attempt < 3 && !parsed; attempt++) {
          try {
            const res = await LLM.chat([{ role: 'user', content: prompt }],
              { maxTokens: 8000, startOffset: attempt, verbose: attempt === 0 });
            parsed = parseBatch(batch, res.text);
          } catch (e) { lastErr = e; if (attempt < 2) console.error('  批 ' + i + ' 重试 ' + (attempt + 1) + ': ' + e.message); }
        }
        if (!parsed) throw lastErr || new Error('解析失败');
        /* 重复率闸：超限的句子整批重生成一次，仍超限则记为失败 */
        let clashes = [];
        for (const id of Object.keys(parsed)) {
          for (const b of Object.keys(parsed[id])) {
            const c = wouldExceed(parsed[id][b], id);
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
                { maxTokens: 8000 });
              parsed = parseBatch(batch, res.text);
            } catch (e) { break; }
            clashes = [];
            for (const id of Object.keys(parsed)) {
              for (const b of Object.keys(parsed[id])) {
                const c = wouldExceed(parsed[id][b], id);
                if (c && clashes.indexOf(c) < 0) clashes.push(c);
              }
            }
          }
          if (clashes.length) throw new Error('重复率超限: ' + clashes[0].slice(0, 20));
        }
        /* 落库瞬间同步复核（同波1口径：防多路并发竞态漏检） */
        for (const id of Object.keys(parsed)) {
          for (const b of Object.keys(parsed[id])) {
            const c = wouldExceed(parsed[id][b], id);
            if (c) throw new Error('落库复核超限: ' + c.slice(0, 20));
          }
          const it = batch.find(x => (x.kind === 'fam' ? x.pkey : x.id) === id);
          for (const b of Object.keys(parsed[id])) registerSents(b, parsed[id][b], id);
          if (it.kind === 'fam') { progress.famFrag[id] = parsed[id]; progress.famDone[id] = 1; }
          else { progress.frag[id] = parsed[id]; progress.done[id] = 1; }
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
    const sample = Object.keys(progress.frag).slice(0, 4)
      .concat(Object.keys(progress.famFrag).slice(0, 2).map(k => 'FAM:' + k));
    sample.forEach(id => {
      console.log('\n===== ' + id + ' =====');
      const per = id.indexOf('FAM:') === 0 ? progress.famFrag[id.slice(4)] : progress.frag[id];
      Object.keys(per).forEach(b => {
        console.log('[' + b + '] ' + (Array.isArray(per[b]) ? '\n  ' + per[b].join('\n  ') : per[b]));
      });
    });
    return;
  }
  if (!EMIT) { console.log('（试算完成，未落盘。加 --emit 写入）'); return; }
  saveLedger();
  fs.writeFileSync(PROGRESS, JSON.stringify(progress));
  emit();
}

/* ---- 落盘 L5-content/band-layer.js（对称合并波1进度，避免互相覆盖） ---- */
function emit() {
  /* 波1：opts 展开为扁平键 tplId|band */
  const flatOpts = {}, famOpts = {};
  try {
    const optsP = JSON.parse(fs.readFileSync(OPTS_PROGRESS, 'utf8'));
    Object.keys(optsP.opts || {}).forEach(id => {
      Object.keys(optsP.opts[id]).forEach(b => { flatOpts[id + '|' + b] = optsP.opts[id][b]; });
    });
    Object.keys(optsP.famOpts || {}).forEach(k => {
      const pkey = k.replace(/\|ALL$/, '');
      Object.keys(optsP.famOpts[k]).forEach(b => { famOpts[pkey + '|' + b] = optsP.famOpts[k][b]; });
    });
  } catch (e) { console.error('波1进度读取失败，band-layer 将只含波2数据: ' + e.message); }
  /* 波2：bodyFrag / famBodyFrag */
  const bodyFrag = {}, famBodyFrag = {};
  Object.keys(progress.frag).forEach(id => {
    Object.keys(progress.frag[id]).forEach(b => { bodyFrag[id + '|' + b] = progress.frag[id][b]; });
  });
  Object.keys(progress.famFrag).forEach(pk => {
    Object.keys(progress.famFrag[pk]).forEach(b => { famBodyFrag[pk + '|' + b] = progress.famFrag[pk][b]; });
  });
  const body = '/* ============================================================================\n' +
    ' * L5-content/band-layer.js —— A 工程层级切面语料（波1：选项层 2026-12-14；波2：卡点句层 2026-12-15）\n' +
    ' * 由 _dev/gen-band-opts.cjs（bandLayer.opts / famOpts）与 _dev/gen-band-frag.cjs\n' +
    ' * （bandLayer.bodyFrag / famBodyFrag，键=模板id|档位 与 题材档案|档位）生成。\n' +
    ' * 运行时 styleRender.bandScenes、corpus.actions（选项）与 corpus.body（卡点句）消费；\n' +
    ' * 档位缺失回落原组装。红线：本文件不出现运行时禁词表中的任何词。\n' +
    ' * ========================================================================== */\n' +
    '(function (ST) {\n  \'use strict\';\n  ST.content.bandLayer = {\n' +
    '  "opts": ' + JSON.stringify(flatOpts) + ',\n' +
    '  "famOpts": ' + JSON.stringify(famOpts) + ',\n' +
    '  "bodyFrag": ' + JSON.stringify(bodyFrag) + ',\n' +
    '  "famBodyFrag": ' + JSON.stringify(famBodyFrag) + '\n' +
    '  };\n' +
    '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n';
  fs.writeFileSync(OUT, body);
  console.log('写入 ' + OUT + '（opts ' + Object.keys(flatOpts).length + '，famOpts ' + Object.keys(famOpts).length +
    '，bodyFrag ' + Object.keys(bodyFrag).length + '，famBodyFrag ' + Object.keys(famBodyFrag).length + '）');
}

run().catch(e => { console.error(e); process.exit(1); });
