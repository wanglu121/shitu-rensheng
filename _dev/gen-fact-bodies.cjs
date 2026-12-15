'use strict';
/* ============================================================================
 * _dev/gen-fact-bodies.cjs —— factFill 实情段整卡生成试点（2026-12-15）
 * ----------------------------------------------------------------------------
 * 背景：factFill 实情段原从全游戏共用片段池按抽象轴值抽取拼装，细节与题材
 * 无关（「补足13页」出现在安保卡上）、各槽位独立抽数互相矛盾。本脚本按
 * 「模板id × 档位 × 事实轴组合」整段生成实情正文（origin/mid/stake 一体），
 * 让细节长在事上、数字互相咬合。
 * 试点范围：govOffice 线机关安保题材（F4.14.*，6 张模板）——用户授权
 * 「先改一条线看看」。其他题材不生成、运行时回落原片段拼装。
 * 产物：L5-content/llm-factbodies.js，结构 {模板id: {档位: {轴组合键: [变体...]}}}。
 *
 * 用法：
 *   node _dev/gen-fact-bodies.cjs --pilot   （抽 2 批试跑，不落盘）
 *   node _dev/gen-fact-bodies.cjs --emit    （全量生成并落盘）
 *   node _dev/gen-fact-bodies.cjs --emit --from=N  （断点续跑）
 * 纪律：红线机械检查；占位符白名单 {person}/{n}/{m}/{d}；本地进度可续跑。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');
const LLM = require('./_band_llm.js');
const gate = require('./_specificity_gate.cjs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'L5-content/llm-factbodies.js');
const PROGRESS = path.join(ROOT, '_dev/_fact_bodies_progress.json');
const EMIT = process.argv.includes('--emit');
const PILOT = process.argv.includes('--pilot');
const fromArg = /--from=(\d+)/.exec(process.argv);
const FROM = fromArg ? Number(fromArg[1]) : 0;

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;

/* ---- 试点范围：机关安保题材（sectorScenarios.govOffice[14]）---- */
const PILOT_LINE = 'govOffice';
const PILOT_INDEX = 14;
const tplItems = C.templates.filter(t =>
  t.factFill && t.factFill.line === PILOT_LINE && t.factFill.index === PILOT_INDEX);
if (!tplItems.length) { console.error('未找到试点模板'); process.exit(1); }
const profile = C.sectorScenarios[PILOT_LINE][PILOT_INDEX];

/* ---- 常量 ---- */
const BANDS = ['county', 'city', 'province', 'central'];
const BAND_GUIDE = {
  county: '县级：写本机关与同级协作单位、下属安保队站所之间的事，承办与把关视角',
  city: '市级：写对县区安保工作的调度抽查，县里报上来的材料、市里核的口径',
  province: '省级：写对市县的督促指导，市里报的评估材料、省里调阅复核的记录',
  central: '中央：写制度口径与对省级的指导把关，省级报的面上情况、部里审的规范'
};
/* 事实轴取值与含义（与 scenario-fill.axes 一致，措辞取种子池语义） */
const AXIS = {
  evidence: {
    complete: '材料齐全、有原件可对',
    originalMissing: '缺关键原件或整页材料，还在等',
    versionsConflict: '两份材料的数字或说法对不上',
    partVerified: '只有一部分附了证明，其余在补'
  },
  scope: {
    independent: '几部分互不牵扯，可以分开办',
    sharedPrerequisite: '几件事卡在同一个前提上，前提没定谁也动不了',
    criticalFirst: '其中有时限紧的部分，要先办要紧的',
    unitInterface: '交接涉及两家单位，要跟对方对好口径'
  },
  resource: {
    available: '人手和时间都够，按部就班来',
    limited: '人手紧张，只够先查一部分材料',
    continuousService: '窗口或值守不能停，只能见缝插针地查',
    reviewLate: '要等专业意见回来才能下结论'
  },
  method: {
    originals: '逐项对照原件就能见分晓',
    crossCheck: '把几处说法摆在一起对照着看',
    sampleExpand: '抽查出了疑点，下一轮要扩面再查',
    separateAnomaly: '异常的部分要单独建卷核查'
  }
};
const COMBOS = [];
Object.keys(AXIS.evidence).forEach(e => Object.keys(AXIS.scope).forEach(q =>
  Object.keys(AXIS.resource).forEach(r2 => Object.keys(AXIS.method).forEach(m => {
    COMBOS.push({ key: e + '|' + q + '|' + r2 + '|' + m, evidence: e, scope: q, resource: r2, method: m });
  }))));

/* 红线禁词（同 gen-band-opts 口径） */
const REDLINE = /党|中共|国务院|政治局|政协|人大常委会|人大[^常]|常议会|组委会主任/;
/* 题材相关性：正文必须命中本题材核心词 */
const TOPIC_WORDS = /安保|到岗|出入|巡查|门岗|值守|监控|器材|保安/;
/* 其他题材排他词：govOffice 其他题材 + 常见外线题材的强特征词 */
const OTHER_WORDS = /食堂|用餐|浪费|用车|派车|公车|加油|接待|陪餐|公函|会场|议程|会议服务|用房|办公用房|节能|能耗|信访|转办|督办回报|发文编号|政务公开|附件|资产盘活|划转|信息报送|汛期|水库|泵站|护坡|灌溉|渡口|断面|水位|管网|水厂|征补|补偿|低保|医保|社保|危房|棚改|执法|许可|审批件/;
const PH_OK = /^\{person\}$|^\{n\}$|^\{m\}$|^\{d\}$/;
const SENT_MIN = 80, SENT_MAX = 240;

/* ---- 断点 ---- */
let progress = { done: {}, pool: {} };
if (fs.existsSync(PROGRESS)) progress = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
if (!progress.pool) progress.pool = {};

/* ---- 校验 ---- */
function placeholdersOf(text) {
  const out = [], re = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;
  let m;
  while ((m = re.exec(String(text || '')))) if (!out.includes(m[1])) out.push(m[1]);
  return out;
}
function validateText(s) {
  if (typeof s !== 'string') return '非字符串';
  const t = String(s).replace(/\{\s*([a-zA-Z_]+)\s*\}/g, '{$1}').trim();
  if (t.length < SENT_MIN || t.length > SENT_MAX) return '长度越界(' + t.length + ')';
  if (/[\n\r]/.test(t)) return '含换行';
  if (/[：:"“”「」'‘’]/.test(t)) return '含冒号或引号';
  if (REDLINE.test(t)) return '红线词';
  if (OTHER_WORDS.test(t)) return '混入其他题材词';
  if (!TOPIC_WORDS.test(t)) return '缺本题材核心词';
  const ph = placeholdersOf(t);
  for (const p of ph) if (!PH_OK.test('{' + p + '}')) return '未声明占位符 {' + p + '}';
  if (/\{person\}[名位个]/.test(t)) return '{person}被当人数用';
  const numPh = ph.filter(p => p === 'n' || p === 'm' || p === 'd');
  if (!numPh.length) return '缺数字占位符';
  const gh = gate.checkText(t);
  if (gh.length) return '具体性不过闸(' + gh.join(',') + ')';
  return null;
}
function validateBatch(combos, parsed, nPer, existing) {
  for (let i = 0; i < combos.length; i++) {
    const arr = parsed['c' + (i + 1)] || parsed[String(i + 1)];
    if (!Array.isArray(arr) || arr.length !== nPer) return 'c' + (i + 1) + ' 不是 ' + nPer + ' 条';
    const have = (existing && existing[combos[i].key]) || [];
    for (let j = 0; j < nPer; j++) {
      const err = validateText(arr[j]);
      if (err) return 'c' + (i + 1) + '[' + j + '] ' + err + '：' + String(arr[j]).slice(0, 40);
      const norm = String(arr[j]).replace(/\{\s*([a-zA-Z_]+)\s*\}/g, '{$1}').trim();
      if (have.some(x => x === norm)) return 'c' + (i + 1) + '[' + j + '] 与已有变体重复';
    }
    if (nPer > 1 && new Set(arr.map(x => String(x).trim())).size !== nPer) return 'c' + (i + 1) + ' 变体重复';
  }
  return null;
}

/* ---- 提示词 ---- */
const WATERF_EXAMPLE = [
  '样例一（水务线·县级）：汛期临近，某县水利局要求某乡在5月10日前完成河岸护坡巡查通道整改。竣工图显示通道全长200米可通行，但现场护栏和堆料占用了约50米。巡查人员反映实际通行受阻，与台账记录不符。审计部门在复查中发现了这一差异，责任单位某村委在等书面确认权属。逾期未整改将转入重点督办。',
  '样例二（水务线·县级）：上周演练中，平台显示短信已发送至5名联络人，但某乡3个转移点无人签收。该乡防汛办主任今日来电催促，要求尽快更新联络方式。汛期检查临近，逾期未整改将转入重点督办。'
].join('\n');

function comboSpec(c, i) {
  return 'c' + (i + 1) + '｜证据=' + AXIS.evidence[c.evidence] + '；范围=' + AXIS.scope[c.scope] +
    '；人手=' + AXIS.resource[c.resource] + '；核验=' + AXIS.method[c.method];
}
function buildPrompt(tpl, band, combos, nPer, existing) {
  const scene = tpl.bandScenes[band];
  const nRule = nPer > 1
    ? '- 每个条件组合写 ' + nPer + ' 个不同写法的变体，措辞、切入角度、句序都要有明显差异。'
    : '- 每个条件组合只写 1 个变体。';
  const existRule = existing && Object.keys(existing).length ?
    '\n- 以下写法已存在，新写的一段必须在切入角度和句序上明显不同，不得只作微调：\n' +
    Object.entries(existing).map(([k, arr]) => k + '：' + arr.join(' ／ ')).join('\n') : '';
  return [
    '你在为一款架空官场模拟游戏撰写事件卡片的「实情段」。游戏世界用架空称谓：委员会、政务院、民大，绝不出现现实机构名，绝不出现「党」「中共」等字样。',
    '',
    '【题材】' + profile.topics[0] + '（' + band + '档口径：' + BAND_GUIDE[band] + '）。',
    '本卡的卡点：' + (scene ? scene.issue : profile.defect),
    '核验依据通常是：' + profile.evidence + '。',
    '',
    '【写作要求】',
    '- 实情段是卡片正文中间的一段话，交代这件事的来历、眼下的实际情况和拖着的分量，一段写完，不用换行。',
    '- 细节必须长在' + profile.topics[0] + '这件事上：点出具体的记录、台账、场所、人手从哪来，禁止放之四海皆准的套话。',
    '- 段内的数字要互相咬合：同一批材料前后说同一个数，缺多少、核多少、还剩多少对得上。变动不定的数量用占位符：{n}（笔数/份数）、{m}（另一批份数）、{d}（工作日天数），不要写死数字。',
    '- 占位符用法硬规矩：{n}和{m}后面必须紧跟量词再加具体名词（如「{n}份台账」「{m}份材料」「{n}笔登记」，可用名词：台账、材料、凭证、原件、名单、报表、申请、报件、记录、日志、疑点、异常），绝不能让{n}或{m}停在逗号或句号前；{d}一律写作「{d}个工作日」。',
    '- {n}、{m}、{d} 指三个不同的数量：不同的东西用不同占位符，同一批东西前后用同一个占位符；不要全段都堆{n}。',
    '- {person} 是一个具体的人名（如某股长、某队长），只能当人用：作主语或宾语（「{person}在核对」「由{person}经手」「{person}那边的期限」），绝不能写成「{person}名」「{person}位」这类人数。',
    '- 全段不用任何引号（包括「」和""），不用冒号，不用反问句。',
    '- 段子要体现给定的证据状态、可办范围、人手情况和核验方式四个条件，条件之间要自然衔接，不要逐条罗列。',
    nRule,
    '- 每条 ' + SENT_MIN + '~' + SENT_MAX + ' 字，一段话，不用换行、冒号和引号，不出现「依据」「边界」字样，不写违法字眼。',
    '- 只输出 JSON，不要任何解释。格式：' + (nPer > 1 ?
      '{"c1": ["变体一","变体二","变体三"], "c2": {...}}' :
      '{"c1": ["变体"], "c2": ["变体"]}'),
    '',
    '【好样例参考（水务线，体会「细节长在事上、数字咬合」的感觉，不要抄内容）】',
    WATERF_EXAMPLE,
    '',
    '【本批条件组合】',
    combos.map((c, i) => comboSpec(c, i)).join('\n'),
    existRule
  ].filter(Boolean).join('\n');
}

function parseBatch(text) {
  const data = LLM.extractJson(text);
  if (!data || typeof data !== 'object') throw new Error('回复非对象');
  return data;
}

/* ---- 主循环 ---- */
async function run() {
  /* 格（cell）= 模板 × 档位 × 事实组合；按变体轮次补位：
   * 第 0 轮先给每个格 1 个变体（最小功能集，先交付），后续轮次补到 3 个。 */
  const TARGET = parseInt(process.env.FACT_TARGET, 10) || 3;
  const PASS1_ONLY = process.argv.includes('--pass1');
  const CHUNK = 16;
  const cells = [];
  tplItems.forEach(t => {
    BANDS.forEach(band => {
      if (!(t.bandScenes || {})[band]) return;
      COMBOS.forEach(c => cells.push({ t, band, c }));
    });
  });
  function cellArr(cell) {
    return (progress.pool[cell.t.id] && progress.pool[cell.t.id][cell.band] &&
      progress.pool[cell.t.id][cell.band][cell.c.key]) || null;
  }
  const batches = [];
  for (let v = 0; v < TARGET; v++) {
    if (PASS1_ONLY && v > 0) break;
    const need = cells.filter(cell => {
      const arr = cellArr(cell);
      return !arr || arr.length < v + 1;
    });
    for (let i = 0; i < need.length; i += CHUNK) {
      const chunk = need.slice(i, i + CHUNK);
      /* 同模板同档位的格共用上下文，按 (tpl,band) 分组连续切片 */
      chunk.sort((a, b) => (a.t.id + a.band).localeCompare(b.t.id + b.band));
      batches.push({ v, cells: chunk, bkey: 'v' + v + '|' + chunk[0].t.id + '|' + chunk[0].band + '|' + i });
    }
  }
  const todo = batches.slice(FROM);
  const totalCells = cells.length;
  console.log('试点模板 ' + tplItems.length + ' 张，格 ' + totalCells + '，本轮批次 ' + todo.length +
    '（目标每格 ' + TARGET + ' 变体' + (PASS1_ONLY ? '，先跑第 1 轮' : '') + '）');
  if (PILOT) { todo.length = Math.min(todo.length, 2); console.log('（pilot 模式：只跑前 2 批，不落盘）'); }

  let done = 0, fail = 0;
  const CONC = PILOT ? 1 : (parseInt(process.env.FACT_CONC, 10) || 12);
  let idx = 0;
  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= todo.length) return;
      const b = todo[i];
      try {
        const existing = {};
        b.cells.forEach(cell => {
          const arr = cellArr(cell);
          if (arr && arr.length) existing[cell.c.key] = arr.slice();
        });
        const prompt = buildPrompt(b.cells[0].t, b.cells[0].band, b.cells.map(x => x.c), 1, existing);
        let parsed = null, lastErr = null;
        for (let attempt = 0; attempt < 4 && !parsed; attempt++) {
          try {
            const res = await LLM.chat([{ role: 'user', content: prompt }],
              { maxTokens: 10000, startOffset: attempt, verbose: attempt === 0 });
            parsed = parseBatch(res.text);
            const err = validateBatch(b.cells.map(x => x.c), parsed, 1, existing);
            if (err) throw new Error(err);
          } catch (e) { lastErr = e; parsed = null; if (attempt < 3) console.error('  批 ' + b.bkey + ' 重试 ' + (attempt + 1) + ': ' + e.message); }
        }
        if (!parsed) throw lastErr || new Error('解析失败');
        b.cells.forEach((cell, ci) => {
          if (!progress.pool[cell.t.id]) progress.pool[cell.t.id] = {};
          if (!progress.pool[cell.t.id][cell.band]) progress.pool[cell.t.id][cell.band] = {};
          const key = cell.c.key;
          const fresh = String((parsed['c' + (ci + 1)] || parsed[String(ci + 1)])[0])
            .replace(/\{\s*([a-zA-Z_]+)\s*\}/g, '{$1}').trim();
          if (!progress.pool[cell.t.id][cell.band][key]) progress.pool[cell.t.id][cell.band][key] = [];
          progress.pool[cell.t.id][cell.band][key].push(fresh);
        });
        progress.done[b.bkey] = 1;
        done++;
        if (done % 10 === 0) {
          console.log('进度 ' + done + '/' + todo.length);
          if (EMIT) fs.writeFileSync(PROGRESS, JSON.stringify(progress));
        }
      } catch (e) {
        fail++;
        console.error('批 ' + b.bkey + ' 失败: ' + e.message);
      }
    }
  }
  await Promise.all(Array.from({ length: CONC }, () => worker()));
  console.log('完成 ' + done + ' 批，失败 ' + fail + ' 批');
  if (PILOT) {
    const sample = Object.keys(progress.pool).slice(0, 2);
    sample.forEach(id => {
      console.log('\n===== ' + id + ' =====');
      const band = Object.keys(progress.pool[id])[0];
      const combo = Object.keys(progress.pool[id][band])[0];
      console.log('[' + band + ' / ' + combo + ']');
      progress.pool[id][band][combo].forEach((v, i) => console.log('  v' + i + ' ' + v));
    });
    return;
  }
  if (!EMIT) { console.log('（试算完成，未落盘。加 --emit 写入）'); return; }
  fs.writeFileSync(PROGRESS, JSON.stringify(progress));
  emit();
}

/* ---- 落盘 L5-content/llm-factbodies.js ---- */
function emit() {
  const pool = progress.pool;
  let nTpl = 0, nBand = 0, nCombo = 0, nVar = 0;
  Object.keys(pool).forEach(id => {
    nTpl++;
    Object.keys(pool[id]).forEach(band => {
      nBand++;
      Object.keys(pool[id][band]).forEach(k => {
        nCombo++; nVar += pool[id][band][k].length;
      });
    });
  });
  const body = '/* ============================================================================\n' +
    ' * L5-content/llm-factbodies.js —— factFill 实情段整卡池（2026-12-15 试点）\n' +
    ' * 由 _dev/gen-fact-bodies.cjs 生成；不要手改正文。\n' +
    ' * 试点范围：govOffice 线机关安保题材。结构：{模板id: {档位: {证据|范围|人手|核验: [变体...]}}}，\n' +
    ' * 变体正文由生成期大模型按「模板×档位×事实轴组合」整段写好；运行时 corpus.body\n' +
    ' * 按「模板id+uid」哈希取用、同月重放去重，{n}/{m}/{d}/{person} 由槽位与数字发牌填充；\n' +
    ' * 池缺失或组合未覆盖时回落片段拼装原路径。\n' +
    ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
    ' * ========================================================================== */\n' +
    '(function (ST) {\n  \'use strict\';\n  var C = ST.content && ST.content.corpus;\n  if (!C) return;\n  C.llmFactBodies = ' +
    JSON.stringify(pool) + ';\n' +
    '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n';
  fs.writeFileSync(OUT, body);
  console.log('写入 ' + OUT + '（模板 ' + nTpl + '，档位 ' + nBand + '，组合 ' + nCombo + '，变体 ' + nVar + '）');
}

run().catch(e => { console.error(e); process.exit(1); });
