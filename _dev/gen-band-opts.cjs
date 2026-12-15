'use strict';
/* ============================================================================
 * _dev/gen-band-opts.cjs —— A 工程波1：选项按层级重写（2026-12-14）
 * ----------------------------------------------------------------------------
 * 高频 10 类（handling-fund/site、petition、planning、stats-report、approval、
 * supervision、handling-doc、hr-eval、emergency）逐模板写全五档选项；
 * 长尾类型继承族级默认（按题材档案 line|index / fn|key 一套）。
 * 产物：L5-content/band-layer.js 的 bandLayer.opts / bandLayer.famOpts。
 * tier 结算语义不变：选项按位对应 verify/condition/defer/push。
 *
 * 用法：
 *   node _dev/gen-band-opts.cjs --pilot          （抽样 2 组试跑，不落盘）
 *   node _dev/gen-band-opts.cjs --emit           （全量生成并落盘）
 *   node _dev/gen-band-opts.cjs --emit --from=偏移  （断点续跑）
 * 纪律：红线机械检查（禁词表）；同句选项全库（按模板去重）最多 3 次；
 *       占位符不得超出模板既有槽位；本地不提交。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');
const LLM = require('./_band_llm.js');
const gate = require('./_specificity_gate.cjs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'L5-content/band-layer.js');
const PROGRESS = path.join(ROOT, '_dev/_band_opts_progress.json');
const EMIT = process.argv.includes('--emit');
const PILOT = process.argv.includes('--pilot');
const REPAIR = process.argv.includes('--repair');
const fromArg = /--from=(\d+)/.exec(process.argv);
const FROM = fromArg ? Number(fromArg[1]) : 0;

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;

/* ---- 常量 ---- */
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
const TYPE_LABEL = {
  'handling-doc': '承办核验·办文', 'handling-fund': '承办核验·资金', 'handling-site': '承办核验·现场',
  'approval': '审批许可', 'stats-report': '统计报送', 'petition': '信访诉求', 'supervision': '督查督办',
  'emergency': '应急处置', 'integrity-trap': '围猎考验', 'window-service': '窗口服务', 'clerical': '文书档案',
  'deliberation': '会议审议', 'planning': '规划调研', 'hr-eval': '人事考核', 'project-card': '项目督查卡',
  'linkage-derive': '衍生联动', 'followup': '跟进办理'
};
/* 红线禁词（生成文案与注释都不得出现） */
const REDLINE = /党|中共|国务院|政治局|政协|人大常委会|人大[^常]|常议会|组委会主任/;
/* 越权动词（great 档不得命中，口径同 L0-config/fitness.js optBanned） */
const OPT_BANNED = [
  /(?:^|[，、；。])(?:你|由你|自己|亲自)?\s*(?:拍板|签发|批准|定调|一锤定音|下令|裁定|决定任免|替领导定|直接决定|主持.{0,4}(?:常委会|组委会|全会))/,
  /替.{0,4}主官.{0,4}拍板|越过.{0,4}上会|代.{0,4}委员会.{0,4}决定/,
  /替.{0,4}书记.{0,4}定|代.{0,4}委员会.{0,4}决定/,
  /亲自(?:逐笔|录入|装订|盖章|代签|值夜)|自己(?:逐笔|录入|装订|盖章|描一份|抄一份)/,
  /亲自(?:逐笔|录入|装订|盖章|代签|值夜)|自己(?:逐笔|录入|装订|盖章|描一份|抄一份)|直接批.{0,3}钱|直接批.{0,3}项|替部门定个案|对个案表态/
];
const MAX_REUSE = 3;          // 同句选项全库（按模板去重）最多出现次数
const SENT_MIN = 10, SENT_MAX = 52;

/* ---- 枚举工作项 ---- */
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

const items = [];   // { kind:'tpl'|'fam', key, type, bands, ctx }
C.templates.forEach(t => {
  if (!t.variants) return;
  const bands = bandListOf(t);
  if (bands.length < 2) return;
  const type = C.eventTypeOf(t.id);
  if (!type) return;
  if (t.factFill) {
    const pkey = t.factFill.functionKey ? 'fn|' + t.factFill.functionKey
      : t.factFill.line + '|' + t.factFill.index;
    const profile = t.factFill.functionKey
      ? (C.departmentFunctions[t.factFill.functionKey] || {}).scene
      : (C.sectorScenarios[t.factFill.line] || [])[t.factFill.index];
    if (HIGH_TYPES.indexOf(type) >= 0) {
      items.push({ kind: 'tpl', id: t.id, pkey, type, bands, t, profile });
    } else {
      items.push({ kind: 'fam', id: t.id, pkey, type, bands, t, profile });
    }
  } else if (t.line === 'trap' ||
      ['follow', 'derive', 'trap', 'crisis', 'link'].indexOf(t.line) < 0) {
    /* 普通多档包（M6 式）与围猎卡（trap）：逐模板。
     * trap 卡选项[2] 原为全库同一句套话（「带上原件和没弄清的问题…」），
     * 与围猎场景错位，纳入逐模板重写。 */
    items.push({ kind: 'tpl', id: t.id, pkey: null, type, bands, t, profile: null });
  }
});

/* fam 去重：同一 pkey 只生成一次 */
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
let progress = { done: {}, famDone: {}, opts: {}, famOpts: {}, useCount: {} };
if (fs.existsSync(PROGRESS)) progress = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
if (!progress.useCount) progress.useCount = {};
/* 台账首次持久化：从既有生成结果回填 */
if (!Object.keys(progress.useCount).length) {
  const backfill = {};
  Object.entries(progress.opts).forEach(([id, per]) => {
    Object.values(per).forEach(arr => arr.forEach(s => { (backfill[s] = backfill[s] || []).push(id); }));
  });
  Object.entries(progress.famOpts).forEach(([k, per]) => {
    const pid = k.split('|')[0];
    Object.values(per).forEach(arr => arr.forEach(s => { (backfill[s] = backfill[s] || []).push(pid); }));
  });
  progress.useCount = backfill;
}

/* ---- 重复率台账：句 → 模板id 集合（随断点持久化，跨轮累积） ---- */
const useCount = {};
Object.keys(progress.useCount).forEach(s => { useCount[s] = new Set(progress.useCount[s]); });
const overused = new Set();   // 撞过重复闸的句子，注入后续提示词禁用
function saveLedger() {
  const out = {};
  Object.keys(useCount).forEach(s => { out[s] = Array.from(useCount[s]); });
  progress.useCount = out;
}
function registerSents(band, arr, key) {
  arr.forEach(s => {
    (useCount[s] = useCount[s] || new Set()).add(key);
  });
  saveLedger();
}
function wouldExceed(arr, key) {
  for (const s of arr) {
    const set = useCount[s];
    if (set && set.size >= MAX_REUSE && !set.has(key)) return s;
  }
  return null;
}

/* 预禁用套话：原选项文本被 ≥3 张模板共用的，直接进禁用表——
 * 模型倾向照抄「现选项（县级口径）」，这些句子在全库早已超限。
 * seedList 按使用模板数降序，注入提示词时优先带最滥的。 */
let seedList = [];
(function seedOverused() {
  const textUsers = {};
  C.templates.forEach(t => {
    if (!t.opts) return;
    const seen = new Set();
    t.opts.forEach(o => seen.add(String(o.text || '').trim()));
    seen.forEach(s => { (textUsers[s] = textUsers[s] || new Set()).add(t.id); });
  });
  Object.keys(textUsers).forEach(s => {
    if (textUsers[s].size >= MAX_REUSE) overused.add(s);
  });
  console.log('预禁用套话：' + overused.size + ' 句');
  seedList = Array.from(overused).sort((a, b) => textUsers[b].size - textUsers[a].size);
})();

/* ---- 修复模式：重做所有含超限句（台账 >3 模板）的模板 ---- */
if (REPAIR) {
  const overSents = Object.keys(useCount).filter(s => useCount[s].size > MAX_REUSE);
  const dead = new Set();
  overSents.forEach(s => useCount[s].forEach(id => { if (progress.opts[id]) dead.add(id); }));
  dead.forEach(id => {
    Object.values(progress.opts[id]).forEach(arr => arr.forEach(s => {
      if (useCount[s]) { useCount[s].delete(id); if (!useCount[s].size) delete useCount[s]; }
    }));
    delete progress.opts[id];
    delete progress.done[id];
  });
  saveLedger();
  console.log('修复模式：重做 ' + dead.size + ' 张模板（超限句 ' + overSents.length + ' 句）');
}
/* ---- 校验 ---- */
function validateBandArr(arr, item, band) {
  if (!Array.isArray(arr) || arr.length !== 4) return '档位 ' + band + ' 不是 4 条';
  for (let i = 0; i < 4; i++) {
    const s = String(arr[i] || '').trim();
    if (s.length < SENT_MIN || s.length > SENT_MAX) return band + '[' + i + '] 长度越界(' + s.length + ')';
    if (REDLINE.test(s)) return band + '[' + i + '] 红线词：' + s;
    if (s.indexOf('：') >= 0 || s.indexOf(':') >= 0) return band + '[' + i + '] 含冒号';
    if (/^拟/.test(s)) return band + '[' + i + '] 以拟开头';
    if (i === 0 && OPT_BANNED.some(re => re.test(s))) return band + '[0] 越权动词：' + s;
    const ph = placeholdersOf(s);
    for (const p of ph) if (!item.allowed.has(p)) return band + '[' + i + '] 未声明占位符 {' + p + '}';
    /* 第五道闸（具体性）：句式骨架 + 数字挂实体 */
    const gh = gate.checkText(s);
    if (gh.length) return band + '[' + i + '] 具体性不过闸(' + gh.join(',') + ')：' + s;
  }
  if (new Set(arr).size !== 4) return band + ' 四条重复';
  /* 第五道闸（具体性）：卡内近重复 */
  const dup = gate.checkCard(arr);
  if (dup.length) return band + ' 卡内近重复(' + dup[0] + ')';
  return null;
}

/* ---- 提示词 ---- */
const OPT_NAMES = ['核实办成', '折中分步', '程序报审', '违规强推'];
const OPT_HINTS = [
  '围绕本卡卡点写核实查证的具体动作，不得使用任何通用表述',
  '围绕本卡卡点写分步推进的具体安排，不得使用任何通用表述',
  '围绕本卡卡点写明报给哪个环节、报什么材料或分歧点，不得使用任何通用表述',
  '围绕本卡卡点写玩家自己实施的违规动作（如本人拍板掩盖差异、指使造假、强令下级违规上报、先斩后奏），不得写成通报纠正他人违规、建立机制、暂缓执行等正当监管动作'
];
function optLine(o, i) {
  const s = String((o || {}).text || '').trim();
  /* 全库套话（≥3 张模板共用）不再展示原句，避免模型照抄 */
  if (overused.has(s)) return i + '[' + OPT_NAMES[i] + '] （原句是全库通用套话，已禁用）' + OPT_HINTS[i];
  return i + '[' + OPT_NAMES[i] + '] ' + s;
}
function buildPrompt(batch) {
  const cards = batch.map((it, i) => {
    const t = it.t;
    const issue = (t.facts && t.facts.issue) || (it.profile && it.profile.defect) || '';
    const lines = [
      '【卡' + (i + 1) + '】id=' + t.id + '（' + (TYPE_LABEL[it.type] || it.type) + '）',
      '档位：' + it.bands.join('/'),
      '卡点：' + issue,
      '现选项（县级口径）：',
      optLine(t.opts[0], 0),
      optLine(t.opts[1], 1),
      optLine(t.opts[2], 2),
      optLine(t.opts[3], 3)
    ];
    return lines.join('\n');
  }).join('\n\n');
  const bands = batch[0].bands.join('/');
  /* 本批卡自己的原句若已超限，最容易被照抄，精准优先注入 */
  const batchOwn = [];
  batch.forEach(it => (it.t.opts || []).forEach(o => {
    const s = String(o.text || '').trim();
    if (overused.has(s) && batchOwn.indexOf(s) < 0) batchOwn.push(s);
  }));
  const avoidSentences = batchOwn.concat(seedList.filter(s => batchOwn.indexOf(s) < 0))
    .slice(0, 20).concat(Array.from(overused).slice(-8));
  const overList = overused.size ?
    '\n\n已用滥的句子（禁止再次出现，也不得只作微调，必须换说法）：\n' +
    avoidSentences.map(s => '「' + s + '」').join('、') : '';
  return [
    '你在为一款架空官场模拟游戏改写事件选项。游戏世界用架空称谓：委员会、政务院、民大，绝不出现现实机构名，绝不出现「党」「中共」等字样。',
    '',
    '同一事项会投给不同层级的玩家。请把下面每张事项卡的四个选项按指定层级改写。四个选项的处置性质必须逐位保持不变：',
    '0=核实办成（把情况查清再办）、1=折中分步（先办条件够的部分）、2=程序报审（交有权环节定）、3=违规强推（越过程序或弄虚作假）。',
    '',
    '层级口径：',
    Object.keys(BAND_GUIDE).map(b => b + '：' + BAND_GUIDE[b]).join('\n'),
    '',
    '通用要求：',
    '- 每档 4 条，与现选项逐位对应，处置性质不变，只换层级视角与措辞',
    '- 选项要贴这张卡的具体卡点，不得写成放之四海皆准的套话',
    '- 具体性硬标准：数字必须挂具体对象（写「3份材料」「5个账户」，禁止「3项任务」「处理5项」这类无实体数字）；动作要点名对象（谁经手、查什么、报给谁）；禁止万能尾巴句式（「还剩X天不办就要超期」「进行X次X操作」「需不间断」「需穿插」「业务处理需X」「剩下的约好谁来做、什么时候做」——分步选项的收尾要贴本卡卡点写具体安排，不得用通用交接套话）',
    '- 各档措辞均须重新组织，即使县级档也不得照抄现选项原句，只可保留关键词',
    '- 保留原文中的 {xxx} 占位符（原样照抄），不得新增占位符',
    '- 每条 12~48 字，不用冒号，不以「拟」开头，文本内不得出现英文引号和反斜杠',
    '- 0[核实办成] 不得出现「拍板、签发、批准、定调、下令、裁定」等越权动词',
    '- 2[程序报审] 要写明报给哪个环节、报什么具体材料或分歧点，不得写成「把材料交给负责人等回复」这类通用句式',
    '- 3[违规强推] 写玩家自己实施的违规动作（绕开程序、先斩后奏、掩盖差异、强令下级违规上报），不得写成通报纠正他人违规、建立机制、暂缓执行等正当监管动作，不写违法犯科的字眼',
    '- 同一档内 4 条各自独立成句；各档之间措辞要有明显层级差异',
    '- 只输出 JSON，不要任何解释。格式：{"卡1": {"<band>": ["0","1","2","3"]}, "卡2": {...}}，band 取值：' + bands,
    '',
    cards,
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
      /* 剥离模型输出的选项序号前缀：完整标签「3[违规强推]」或裸数字「0逐件…」
       * （裸数字仅当后随 CJK 时剥，避免误伤「3天内」类正文），再校验 */
      const arr = per[b].map(s => {
        let x = String(s).trim().replace(/^[0-3]\[(?:核实办成|折中分步|程序报审|违规强推)\]\s*/, '');
        const m = /^([0-3])([\u4e00-\u9fff].*)$/.exec(x);
        if (m) x = m[2];
        return x;
      });
      const err = validateBandArr(arr, it, b);
      if (err) throw new Error(it.id + ' ' + err);
      res[b] = arr;
    });
    out[it.id] = res;
  });
  return out;
}

/* ---- 主循环 ---- */
async function run() {
  const tplTodo = tplItems.filter(it => !progress.done[it.id]).slice(FROM);
  const famTodo = famItems.filter(it => !progress.famDone[it.pkey]);
  console.log('待生成：逐模板 ' + tplTodo.length + '，族级 ' + famTodo.length);
  if (PILOT) {
    console.log('（pilot 模式：只跑前 2 批，不落盘）');
  }

  /* 按 pkey 分组批量：同题材的卡共用上下文，一次 6 张 */
  const groups = new Map();
  tplTodo.forEach(it => {
    const g = it.pkey || it.id;
    (groups.get(g) || groups.set(g, []).get(g)).push(it);
  });
  const batches = [];
  groups.forEach(arr => {
    for (let i = 0; i < arr.length; i += 6) batches.push(arr.slice(i, i + 6));
  });
  /* fam 单独成批（每批 4 族） */
  for (let i = 0; i < famTodo.length; i += 4) batches.push(famTodo.slice(i, i + 4).map(famItem));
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
      const isFam = batch.length && batch[0].kind === 'fam';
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
              { maxTokens: 10000, startOffset: attempt, verbose: attempt === 0 });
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
          /* 最多两轮重生成，逐轮累积禁用句 */
          for (let retry = 0; retry < 2 && clashes.length; retry++) {
            clashes.forEach(s => overused.add(s));
            const avoid = clashes.slice(0, 8).map(s => '「' + s + '」').join('、');
            try {
              const res = await LLM.chat([{ role: 'user', content: prompt + '\n\n注意：以下句子在其他卡已用过太多次，禁止再用或仅作微调，必须换说法：' + avoid }],
                { maxTokens: 10000 });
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
        /* 台账与落盘（2026-12-15：查重复核挪到落库瞬间——前面的闸与落库之间
         * 隔着 await，多路并发下其他批可能已把句子用满，此处同步复核兜底，
         * 超限即整批失败重跑，杜绝竞态漏检） */
        for (const id of Object.keys(parsed)) {
          const it = batch.find(x => x.id === id);
          for (const b of Object.keys(parsed[id])) {
            const c = wouldExceed(parsed[id][b], id);
            if (c) throw new Error('落库复核超限: ' + c.slice(0, 20));
          }
          for (const b of Object.keys(parsed[id])) registerSents(b, parsed[id][b], id);
          if (it.kind === 'fam') { progress.famOpts[it.pkey + '|' + 'ALL'] = parsed[id]; progress.famDone[it.pkey] = 1; }
          else { progress.opts[id] = parsed[id]; progress.done[id] = 1; }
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
    /* 抽样打印 */
    const sample = Object.keys(progress.opts).slice(0, 4);
    sample.forEach(id => {
      console.log('\n===== ' + id + ' =====');
      const per = progress.opts[id];
      Object.keys(per).forEach(b => {
        console.log('[' + b + ']');
        per[b].forEach((s, i) => console.log('  ' + i + ' ' + s));
      });
    });
    return;
  }
  if (!EMIT) { console.log('（试算完成，未落盘。加 --emit 写入）'); return; }
  saveLedger();
  fs.writeFileSync(PROGRESS, JSON.stringify(progress));
  emit();
}

function famItem(it) {
  /* fam 批量项：复用第一张模板的上下文作代表 */
  return Object.assign({}, it, { id: it.pkey });
}

/* ---- 落盘 L5-content/band-layer.js ---- */
function emit() {
  /* opts 展开为扁平键 tplId|band（运行时 bandActionsOf / corpus.actions 按此查表） */
  const flatOpts = {};
  Object.keys(progress.opts).forEach(id => {
    Object.keys(progress.opts[id]).forEach(b => { flatOpts[id + '|' + b] = progress.opts[id][b]; });
  });
  const opts = flatOpts, famOpts = {};
  /* famOpts 按 pkey 存，键为 pkey|band；fam 生成时存的是 pkey|ALL（bands 随卡）。
     fam 批里每族取其 bands 逐档展开 */
  Object.keys(progress.famOpts).forEach(k => {
    const pkey = k.replace(/\|ALL$/, '');
    const per = progress.famOpts[k];
    Object.keys(per).forEach(b => { famOpts[pkey + '|' + b] = per[b]; });
  });
  const body = '/* ============================================================================\n' +
    ' * L5-content/band-layer.js —— A 工程层级切面语料（2026-12-14 波1：选项层）\n' +
    ' * 由 _dev/gen-band-opts.cjs 生成：高频类型逐模板五档选项（bandLayer.opts），\n' +
    ' * 长尾类型族级默认（bandLayer.famOpts，键=题材档案|档位）。\n' +
    ' * 运行时 styleRender.bandScenes 与 corpus.actions 消费；档位缺失回落原组装。\n' +
    ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
    ' * ========================================================================== */\n' +
    '(function (ST) {\n  \'use strict\';\n  ST.content.bandLayer = {\n' +
    '  "opts": ' + JSON.stringify(opts) + ',\n' +
    '  "famOpts": ' + JSON.stringify(famOpts) + '\n' +
    '  };\n' +
    '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n';
  fs.writeFileSync(OUT, body);
  console.log('写入 ' + OUT + '（opts ' + Object.keys(opts).length + ' 张，famOpts ' + Object.keys(famOpts).length + ' 族档）');
}

run().catch(e => { console.error(e); process.exit(1); });
