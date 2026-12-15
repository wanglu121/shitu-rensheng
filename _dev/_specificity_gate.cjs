'use strict';
/* ============================================================================
 * _dev/_specificity_gate.cjs —— 语料具体性第五道闸（2026-12-15）
 * ----------------------------------------------------------------------------
 * 用户标准（2026-12-13 原则 + 2026-12-15 截图纠偏）：
 *   数字挂实体、动作点名对象、禁万能尾巴与模板腔句式。
 * 三类检查：
 *   A 句式骨架：万能超期尾巴、进行X次X操作、需不间断、需穿插、业务处理需X、
 *     多查一些X、进一步加强X、空泛加强管理。
 *   B 数字无实体：数字/占位符 + 量词后未挂具体名词（挂实体白名单或抽象词
 *     黑名单判定）；{d}天/个工作日/日 等时长用法豁免。
 *   C 卡内重复：同卡选项间 ≥8 字公共子串（占位符碎片不计）。
 * 用法：
 *   const gate = require('./_specificity_gate.cjs');
 *   gate.checkText(text)  -> ['skeleton:tail_overdue', 'num:3项(悬空)']
 *   gate.checkCard(arr)   -> ['dupe:核实清晰部分，遗']
 *   node _dev/_specificity_gate.cjs <file.js>  （CLI：扫描文件内语料池）
 * ========================================================================== */
const SKELETON = [
  { id: 'tail_overdue', re: /还剩\d+天|还剩\{d\}天|不办就要超期|就要超期[了吗]|逾期不办/, label: '万能超期尾巴' },
  { id: 'ci_shu_caozuo', re: /进行\d+次.{0,10}操作|进行\{n\}次.{0,8}操作|进行若干次.{0,8}操作/, label: '进行X次X操作' },
  { id: 'bu_jian_duan', re: /需不间断|不间断(进行|地)?(开展|推进|实施)|处理需不间断/, label: '需不间断' },
  { id: 'xu_cha_ruan', re: /需穿插|穿插(进行|开展)/, label: '需穿插' },
  { id: 'yewu_xu', re: /业务处理需|办理业务需/, label: '业务处理需X' },
  { id: 'kongfan_jiaqiang', re: /加强(日常|各项)?管理(工作)?(，|。|$)|提高(工作|管理)水平/, label: '空泛加强管理' },
  { id: 'jinyibu', re: /进一步(加强|推进|落实|完善)(?!具体)/, label: '进一步加强X' },
  { id: 'duo_cha', re: /多(查|看|问|跑)一些/, label: '多查一些X' },
  { id: 'tail_fenbu', re: /剩下的约好谁来做|约好谁来做、什么时候做/, label: '万能分步尾巴' },
];

/* 实体白名单：数字后紧跟这些词算挂了实体 */
const CONCRETE = new RegExp('(材料|台账|凭证|名单|名册|账户|帐户|申请|申请人|报表|档案|资金|款项|经费|项目|企业|单位|人员|干部|群众|村民|居民|商户|场所|设备|设施|车辆|文件|报告|方案|合同|票据|发票|证照|许可|审批|案件|线索|投诉|信访|批次|指标|地块|房屋|楼栋|道路|管网|水厂|水表|学校|医院|床位|学生|老人|儿童|低保|补贴|补助|工资|社保|医保|田|亩|吨|公里|千瓦|万元|元' +
  /* 语料域具象词：申请/报件/手续/急件/缓办件/原件/证明/疑点/异常/差事/值班/对接会/催办单/督办/文书/待办件/在办件/报文/账目/笔/页/处/起/组 */
  '|报件|手续|急件|急账|缓办件|原件|证明|疑点|异常|差事|值班|对接会|碰头|催办单|督办单|文书|待办件|在办件|报文|账目|笔|页|处|起|核查组|台账|样本|口径|签|章|组|卷|册|件差事|轮值班' +
  /* 2026-12-15 整卡试点补充：记录/日志/签到/门禁/轨迹/登记同为具象载体词 */
  '|记录|日志|签到|门禁|轨迹|登记)');
/* 抽象词黑名单：数字后紧跟这些词算无实体（问题/疑点/异常属可数发现，不算） */
const GENERIC_AFTER_NUM = /^(任务|工作|事项|事宜|业务|情况|内容|要求|事务|环节|方面|领域|行动|周期)/;
/* 自立实体量词：句尾悬空也可接受（页/笔/处/起 本身即对象） */
const SELF_STANDING = /^(页|笔|处|起|卷|册)$/;
/* 差值/余数动词：前置时数字是差量计数，可接受 */
const DELTA_VERB = /(差|缺|剩|多|少|超出?|不足)$/;

/* 时长掩码：{d}天/个工作日 等时长用法不参与数字实体检查 */
function maskDurations(text) {
  return text
    .replace(/(?:\d+|\{d\})个工作日/g, '§DUR§')
    .replace(/(?:\d+|\{d\})(?:天|日|小时|分钟|周|月|年)/g, '§DUR§')
    .replace(/(?:\d+|\{n\})个周期/g, '§DUR§');
}

function numNoEntity(text) {
  const hits = [];
  const masked = maskDurations(text);
  const re = /(?:\d+(?:\.\d+)?|\{[nm]\})(?:份|项|次|个|批|条|名|户|起|件|轮|笔|页|处)/g;
  let m;
  while ((m = re.exec(masked))) {
    const before = masked.slice(0, m.index);
    const after = masked.slice(m.index + m[0].length, m.index + m[0].length + 6);
    if (CONCRETE.test(after)) continue;
    if (GENERIC_AFTER_NUM.test(after)) { hits.push(m[0] + after.slice(0, 4)); continue; }
    if (/^(，|。|、|的|之|并|再|后|前|内|以上|左右)/.test(after) || after === '') {
      const measure = m[0].replace(/^\{[nm]\}|\d+(?:\.\d+)?/, '');
      if (SELF_STANDING.test(measure) || DELTA_VERB.test(before)) continue;
      hits.push(m[0] + '(悬空)'); continue;
    }
    if (/^(处理|完成|推进|落实|核查|检查|办理|整改|督促|复核|审批|走访|排查|销号|办结|协商|沟通|等待|安排|优先|先行)/.test(after)) { hits.push(m[0] + after.slice(0, 4)); continue; }
  }
  return hits;
}

function checkText(text) {
  const out = [];
  for (const r of SKELETON) if (r.re.test(text)) out.push('skeleton:' + r.id);
  for (const h of numNoEntity(text)) out.push('num:' + h);
  return out;
}

/* 卡内重复：≥8 字公共子串出现在 ≥2 条文本；纯占位符碎片不算 */
function cardDupes(arr) {
  const hits = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      const a = String(arr[i] || ''), b = String(arr[j] || '');
      let best = '';
      for (let p = 0; p + 8 <= a.length; p++) {
        const sub = a.slice(p, p + 8);
        if (/[{}/]/.test(sub)) continue;           // 含占位符或路径碎片不计
        if (b.includes(sub) && sub.length > best.length) best = sub;
      }
      if (best) hits.push({ pair: [i, j], sub: best });
    }
  }
  return hits;
}

function checkCard(arr) {
  return cardDupes(arr).map(d => 'dupe:[' + d.pair.join(',') + ']' + d.sub);
}

module.exports = { SKELETON, checkText, checkCard, cardDupes, numNoEntity };

/* ---- CLI：node _dev/_specificity_gate.cjs <file.js> ---- */
if (require.main === module) {
  const fs = require('fs');
  const file = process.argv[2];
  if (!file) { console.error('用法: node _specificity_gate.cjs <语料文件.js>'); process.exit(1); }
  global.ST = { content: { corpus: {} } };
  eval(fs.readFileSync(file, 'utf8'));
  const pools = [];
  const C = global.ST.content;
  if (C.corpus && C.corpus.llmFrags) pools.push({ name: 'llmFrags', obj: C.corpus.llmFrags });
  if (C.corpus && C.corpus.llmFactBodies) pools.push({ name: 'llmFactBodies', obj: C.corpus.llmFactBodies });
  if (C.bandLayer) {
    if (C.bandLayer.opts) pools.push({ name: 'bandLayer.opts', obj: C.bandLayer.opts });
    if (C.bandLayer.bodyFrag) pools.push({ name: 'bandLayer.bodyFrag', obj: C.bandLayer.bodyFrag });
  }
  let total = 0, bad = 0;
  for (const { name, obj } of pools) {
    for (const [k, v] of Object.entries(obj)) {
      const flat = [];
      const walk = x => { if (Array.isArray(x)) x.forEach(t => typeof t === 'string' && flat.push(t)); else if (x && typeof x === 'object') Object.values(x).forEach(walk); };
      walk(v);
      for (const t of flat) {
        total++;
        const hits = checkText(t);
        if (hits.length) { bad++; console.log(`[${name}.${k}] ${hits.join('|')} ${t}`); }
      }
      if (Array.isArray(v) && v.every(x => typeof x === 'string')) {
        for (const d of checkCard(v)) { bad++; console.log(`[${name}.${k}] ${d}`); }
      }
    }
  }
  console.log(`\n共 ${total} 条文本，命中 ${bad}`);
  process.exit(bad ? 2 : 0);
}
