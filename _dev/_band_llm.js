'use strict';
/* ============================================================================
 * _dev/_band_llm.js —— A 工程（层级切面）LLM 调用管线（2026-12-14）
 * ----------------------------------------------------------------------------
 * 三个主力模型轮换（配置在仓库外 /root/workspace/.local/maas.env，勿入库）：
 *   1 dots3-note-prev      人设模型，关思考用 chat_template_kwargs
 *   2 lingsante-3.1-flash  推理模型，关思考用顶层 enable_thinking，max_tokens 给足
 *   3 agnes-3.0-flash      无思考开销，作交叉核与兜底
 * 主力失败切备用；关键批次（首次落库前抽检）用模型 3 交叉核。
 * 纪律：不回显密钥、不新增保存任何密钥。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');

/* 配置文件：仓库外。只读环境变量，缺省尝试 source 该文件。 */
const ENV_FILE = '/root/workspace/.local/maas.env';

function ensureEnv() {
  const need = ['MAAS_MODEL_1', 'MAAS_MODEL_2', 'MAAS_MODEL_3'];
  if (need.every(k => process.env[k])) return;
  if (!fs.existsSync(ENV_FILE)) throw new Error('缺少模型配置：' + ENV_FILE);
  const src = fs.readFileSync(ENV_FILE, 'utf8');
  src.split('\n').forEach(line => {
    const m = /^\s*export\s+([A-Z_0-9]+)=(.*)$/.exec(line);
    if (m && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  });
  const missing = need.filter(k => !process.env[k]);
  if (missing.length) throw new Error('模型配置缺变量：' + missing.join(','));
}

const MODELS = [
  { name: 'dots3', thinking: 'chat_template_kwargs' },
  { name: 'lingsante', thinking: 'top' },
  { name: 'agnes', thinking: null }
];

function endpointOf(m) {
  if (m.name === 'dots3') return process.env.MAAS_1_BASE_URL;          // 完整端点
  if (m.name === 'lingsante') return process.env.MAAS_BASE_URL + '/chat/completions';
  return process.env.MAAS_3_BASE_URL + '/chat/completions';
}
function keyOf(m) {
  if (m.name === 'dots3') return process.env.MAAS_1_API_KEY;
  if (m.name === 'lingsante') return process.env.MAAS_API_KEY;
  return process.env.MAAS_3_API_KEY;
}
function modelIdOf(m) {
  return { dots3: process.env.MAAS_MODEL_1, lingsante: process.env.MAAS_MODEL_2,
    agnes: process.env.MAAS_MODEL_3 }[m.name];
}

/* 关思考参数（2026-12-14 实测）：省额度、提速、正文干净 */
function buildBody(m, messages, maxTokens) {
  const body = { model: modelIdOf(m), messages, max_tokens: maxTokens || 4096 };
  if (m.thinking === 'chat_template_kwargs') body.chat_template_kwargs = { enable_thinking: false };
  if (m.thinking === 'top') body.enable_thinking = false;
  return body;
}

async function callModel(m, messages, maxTokens, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || 120000);
  try {
    const res = await fetch(endpointOf(m), {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + keyOf(m), 'Content-Type': 'application/json' },
      body: JSON.stringify(buildBody(m, messages, maxTokens)),
      signal: ctrl.signal
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const msg = data.choices && data.choices[0] && data.choices[0].message;
    const text = msg && (msg.content || '');
    if (!text) throw new Error('空回复');
    return text;
  } finally { clearTimeout(timer); }
}

/* 轮换调用：主力起，失败顺延；每模型一次重试。返回 { text, model }。 */
async function chat(messages, opts) {
  opts = opts || {};
  ensureEnv();
  const maxTokens = opts.maxTokens || 4096;
  const timeout = opts.timeoutMs || 180000;
  let lastErr = null;
  for (let mi = 0; mi < MODELS.length; mi++) {
    const m = MODELS[(mi + (opts.startOffset || 0)) % MODELS.length];
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const text = await callModel(m, messages, maxTokens, timeout);
        return { text: text, model: m.name };
      } catch (e) {
        lastErr = e;
        if (opts.verbose !== false) console.error('  [' + m.name + '] attempt ' + (attempt + 1) + ' 失败: ' + e.message);
      }
    }
  }
  throw new Error('三模型均失败: ' + (lastErr && lastErr.message));
}

/* 修复字符串内未转义的英文引号：仅当引号两侧均为中日韩字符/全角标点/
 * 数字字母时替换为直角引号（JSON 结构引号的一侧必是 : , [ { ] } 等符号，不会误伤） */
function repairInnerQuotes(s) {
  const CJK = '[\\u4e00-\\u9fff\\u3000-\\u303f\\uff01-\\uff65\\u2014\\u2018\\u2019\\u201c\\u201d0-9A-Za-z]';
  let open = false;
  /* 右侧用前瞻不消费字符，避免相邻两个内嵌引号共享邻字时漏配 */
  return s.replace(new RegExp('(' + CJK + ')"(?=' + CJK + ')', 'g'), (m, a) => {
    open = !open;
    return a + (open ? '「' : '」');
  });
}

/* 从回复中提取 JSON（容忍 ``` 围栏、未转义内嵌引号与前后杂讯） */
function extractJson(text) {
  const fence = /```(?:json)?\s*([\s\S]*?)```/.exec(text);
  const raw = fence ? fence[1] : text;
  const start = raw.search(/[[{]/);
  if (start < 0) throw new Error('回复中无 JSON');
  const body = raw.slice(start);
  try { return JSON.parse(body); }
  catch (e) {
    /* 尾逗号修复：", ]" / ", }" → "]" / "}" */
    try { return JSON.parse(body.replace(/,\s*(\]|\})/g, '$1')); } catch (e3) {}
    try { return JSON.parse(repairInnerQuotes(body)); } catch (e2) {}
    /* 截断兜底：补齐括号 */
    let s = body, depth = 0, inStr = false, esc = false, end = -1;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
      if (c === '"') inStr = true;
      else if (c === '[' || c === '{') depth++;
      else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = i; break; } }
    }
    if (end >= 0) return JSON.parse(s.slice(0, end + 1));
    throw e;
  }
}

module.exports = { chat, extractJson, ensureEnv, MODELS };
