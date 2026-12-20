'use strict';
/* ============================================================================
 * _dev/harvest-events.js —— 第二波「模板归类收割对账」收割器
 * ----------------------------------------------------------------------------
 * 设计稿第十节：不重写，做收割。三步：
 *   1. 按结构不变量把活跃目录模板聚类到类型（L5-content/event-types.js）；
 *   2. 正文/选项文案原样进语料库（L5-content/harvest/<类型>.js），
 *      选项剥档位标签、保留动作语义（act：verify/condition/defer/push）；
 *   3. 对账：覆盖率核对（往返重建逐字段比对）+ 语料复用率盘点 + 边界清单。
 *
 * 分支事件（pj* 系）按第九节口径不动，不在收割范围。
 * 用法：node _dev/harvest-events.js [--emit]   （不带 --emit 只做试算与对账）
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');

const ROOT = path.join(__dirname, '..');
const EMIT = process.argv.includes('--emit') || process.argv.includes('--lock');
const LOCK_MODE = process.argv.includes('--lock');   /* 显式改顺序（同时落盘） */

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content, G = ST.svc.gen;
const T = C.templates;

/* ---- 分支事件边界：活跃目录在前，project-branch 追加在后
 * （2026-12-20 死文件批次已删 project-branch，无分支模板时全量为活跃目录）---- */
const BRANCH_RE = /pj(stag|risky|solid|poor|abort)/;
let splitAt = T.findIndex(t => BRANCH_RE.test(t.id));
if (splitAt < 0) splitAt = T.length;
if (T.slice(splitAt).some(t => !BRANCH_RE.test(t.id))) {
  console.error('分支事件边界异常：splitAt=' + splitAt); process.exit(1);
}
const active = T.slice(0, splitAt);

/* ---- 顺序锁：order 只能追加不能插入（随机流依赖序号）----
 * 收割器自身检不出顺序变化：event-catalog 用已提交的 order 组装注册表，
 * 收割器再从注册表反推 order —— 自洽回路，怎么改都"一致"。
 * 所以拿**已提交产物**的 order 与锁比：锁里的模板必须留在原序号上，
 * 新模板只能追加到末尾；要改顺序必须显式 --lock。 */
const LOCK = require('./order-lock.js');
{
  const committed = LOCK.readCommittedOrder();
  const cur = LOCK.readLock();
  if (!cur) {
    console.log('没有顺序锁文件（_dev/event-order-lock.json）。首次建立：node _dev/harvest-events.js --lock');
  } else {
    const cmp = LOCK.compare(cur.order, committed);
    if (!cmp.ok) {
      if (!LOCK_MODE) {
        console.error('顺序锁未通过：已提交的 event-type-map.js 改变了既有模板的序号');
        if (cmp.moved) console.error('  序号 ' + cmp.moved.index + '：' + cmp.moved.was + ' -> ' + cmp.moved.now);
        if (cmp.removed.length) console.error('  被移除：' + cmp.removed.join(', '));
        console.error('  新增（须追加在末尾）：' + cmp.added.join(', '));
        console.error('  确认要改顺序就显式跑：node _dev/harvest-events.js --lock');
        process.exit(1);
      }
      console.log('顺序锁显式更新：新增 ' + cmp.added.length + '，移除 ' + cmp.removed.length +
        '，序号位移 ' + (cmp.moved ? cmp.moved.index : '无'));
    } else {
      console.log('顺序锁校验通过' + (cmp.added.length ? '（新增 ' + cmp.added.length + ' 张，均追加在末尾）' : ''));
    }
  }
}
console.log('活跃目录 ' + active.length + ' 张，分支事件 ' + (T.length - splitAt) + ' 张（不动）');

/* ---- 类型词表：key → [名称, 关键词]（按优先级，先专后泛） ---- */
const KW = {
  'emergency':      ['应急','事故','灾害','预警','救援','抢险','火情','汛','地震','滑坡','危化','疫情','急救'],
  'integrity-trap': ['现金','购物卡','礼品','宴','送礼','红包','礼金','吃请','旅游','消费卡'],
  'petition':       ['信访','投诉','举报','诉求','纠纷','调解','维权','来访','来电','反映'],
  'supervision':    ['督查','督办','督察','整改','销号','挂牌','通报批评','约谈'],
  'stats-report':   ['统计','报表','报送','数据','填报','口径','核算','汇总','发布','普查','调查队'],
  'approval':       ['审批','许可','登记','准入','备案','核准','资质','年检','认定','审定','审核报批'],
  'hr-eval':        ['考核','职称','评审','人事','干部','培训','任免','招聘','考录','评优','奖惩','岗位聘'],
  'handling-fund':  ['资金','拨付','支付','结算','经费','预算','收费','基金','票据','补贴','补助','待遇','工资','采购','招标','合同','资产','债务','税费','保费','报销','账'],
  'handling-site':  ['现场','检查','验收','安全','质量','设备','设施','工程','施工','消防','隐患','监测','执法','处罚','立案','抽检','巡查','检修','运行'],
  'planning':       ['规划','政策','方案','调研','课题','研究','评估','论证','纲要','意见征求'],
  'deliberation':   ['会议','审议','议题','上会','会签'],
  'window-service': ['窗口','办事','便民','服务','帮办','代办','热线'],
  'clerical':       ['档案','保密','公文','归档','用印'],
};
const TYPE_NAME = {
  'handling-doc': '承办核验·办文', 'handling-fund': '承办核验·资金', 'handling-site': '承办核验·现场',
  'approval': '审批许可', 'stats-report': '统计报送', 'petition': '信访诉求', 'supervision': '督查督办',
  'emergency': '应急处置', 'integrity-trap': '廉政陷阱', 'window-service': '窗口服务',
  'clerical': '文书档案', 'deliberation': '会议审议', 'planning': '规划调研', 'hr-eval': '人事考核',
  'project-card': '项目督查卡', 'linkage-derive': '衍生联动', 'followup': '跟进办理',
};
const SPECIAL_LINES = ['follow', 'derive', 'trap', 'crisis', 'link'];

function classify(t) {
  if (/^trap/.test(t.id)) return ['integrity-trap', 9];
  if (/^crisis/.test(t.id)) return ['emergency', 9];
  if (/^project\./.test(t.id)) return ['project-card', 9];
  if (/^flw/.test(t.id)) return ['followup', 9];
  if (/^(drv|lk)/.test(t.id)) return ['linkage-derive', 9];
  if (t.affair === 'deliberative') return ['deliberation', 9];
  if (t.affair === 'clerical') return ['clerical', 9];
  if (t.affair === 'service') return ['window-service', 9];
  let text = t.title + ' ' + (t.body || '').slice(0, 120);
  if (t.factFill) {
    if (t.factFill.functionKey) text += ' ' + (C.departmentFunctions[t.factFill.functionKey].label || '');
    else {
      const prof = C.sectorScenarios[t.factFill.line] && C.sectorScenarios[t.factFill.line][t.factFill.index];
      if (prof) text += ' ' + (prof.topics || []).join(' ');
    }
  }
  const hits = {};
  for (const [k, words] of Object.entries(KW)) {
    hits[k] = words.reduce((n, w) => n + (text.includes(w) ? 1 : 0), 0);
  }
  const sorted = Object.entries(hits).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] > 0) return [sorted[0][0], sorted[0][1] - (sorted[1][1] || 0)];
  return ['handling-doc', 0];
}

/* ---- 选项剥档位：act 按位派生；非标准阶梯逐项 legacy 保留 ---- */
const ACTS = ['verify', 'condition', 'defer', 'push'];
const LADDER = [
  { tier: 'great', decide: 'accomplish' }, { tier: 'good', decide: 'tradeoff' },
  { tier: 'pass', decide: 'procedural' }, { tier: 'poor', decide: 'improper' },
];
const STD = LADDER.map(l => l.decide);
const legacyIds = [];
function stripOpts(opts, where) {
  const decides = opts.map(o => o.decide);
  const std = JSON.stringify(decides) === JSON.stringify(STD);
  if (!std) legacyIds.push(where);
  return opts.map((o, i) => {
    const out = { act: ACTS[i] };
    if (!std) out.legacy = { tier: o.tier, decide: o.decide };
    for (const k of Object.keys(o)) if (k !== 'tier' && k !== 'decide') out[k] = o[k];
    return out;
  });
}
function stripTemplate(t) {
  const pack = {};
  for (const k of Object.keys(t)) if (k !== 'variants') pack[k] = t[k];
  pack.opts = stripOpts(t.opts, t.id);
  if (t.variants) {
    pack.vbuild = SPECIAL_LINES.indexOf(t.line) >= 0 ? 'special' : 'daily';
    pack.vkeys = Object.keys(t.variants);
  }
  return pack;
}

/* ---- 变体重建：实现已归语料层（corpus.buildVariants），本文件不另留副本 ---- */

/* ---- 从 pack 还原运行时模板（tier/decide 由 act 按位派生） ----
 * 变体重建直接用语料层的 corpus.buildVariants——对账校验的就是运行时那一份代码。 */
function deriveOpts(opts) {
  return opts.map(function (o, i) {
    const out = Object.assign({}, o);
    if (out.legacy) { out.tier = out.legacy.tier; out.decide = out.legacy.decide; delete out.legacy; }
    else { out.tier = LADDER[i].tier; out.decide = LADDER[i].decide; }
    return out;
  });
}
function packToTemplate(pack) {
  const t = {};
  for (const k of Object.keys(pack)) if (k !== 'vbuild' && k !== 'vkeys') t[k] = pack[k];
  t.opts = deriveOpts(pack.opts);
  if (pack.vkeys) {
    const probe = { vkeys: pack.vkeys, vbuild: pack.vbuild, bandScenes: t.bandScenes,
      bandGate: t.bandGate, title: t.title, body: t.body, source: t.source, slots: t.slots,
      flags: t.flags, opts: t.opts, line: t.line, ownerScope: t.ownerScope, size: t.size };
    t.variants = C.corpus.buildVariants(probe);
  }
  return t;
}

/* ---- 深比对 ---- */
function diff(a, b, where, out) {
  if (a === b) return;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    out.push(where + ': ' + JSON.stringify(a) + ' != ' + JSON.stringify(b)); return;
  }
  const keys = new Set(Object.keys(a).concat(Object.keys(b)));
  keys.forEach(k => diff(a[k], b[k], where + '.' + k, out));
}

/* ---- 归类 + 收割 ---- */
const byType = {}, confidence = [];
active.forEach(t => {
  const [key, margin] = classify(t);
  (byType[key] = byType[key] || []).push(t.id);
  if (margin < 2) confidence.push({ id: t.id, type: key, margin: margin });
});
console.log('\n类型分布：');
Object.entries(byType).sort((a, b) => b[1].length - a[1].length)
  .forEach(([k, ids]) => console.log('  ' + String(ids.length).padStart(5) + '  ' + k + '  ' + (TYPE_NAME[k] || '?')));

/* ---- 往返校验（先于落盘：重建必须逐字段一致） ---- */
let mismatch = 0;
const packs = active.map(t => stripTemplate(t));
packs.forEach((pack, i) => {
  const rebuilt = packToTemplate(JSON.parse(JSON.stringify(pack)));
  const want = active[i]; const wantCopy = JSON.parse(JSON.stringify(want));
  /* act 是收割新增语义，原模板补上后比对 */
  (function addAct(opts) {
    if (!opts) return;
    opts.forEach((o, i) => { o.act = ACTS[i]; });
  })(wantCopy.opts);
  Object.values(wantCopy.variants || {}).forEach(v => {
    (function addAct(opts) { if (opts) opts.forEach((o, i) => { o.act = ACTS[i]; }); })(v.opts);
    Object.values(v.bandViews || {}).forEach(bv => {
      (function addAct(opts) { if (opts) opts.forEach((o, i) => { o.act = ACTS[i]; }); })(bv.opts);
    });
  });
  const diffs = [];
  diff(rebuilt, wantCopy, wantCopy.id, diffs);
  if (diffs.length) { mismatch++; if (mismatch <= 5) { console.error('往返不一致 ' + wantCopy.id + ':'); diffs.slice(0, 5).forEach(d => console.error('  ' + d)); } }
});
console.log('\n往返校验：' + (active.length - mismatch) + '/' + active.length + ' 逐字段一致');
if (mismatch) { console.error('存在不一致，不落盘。'); process.exit(1); }
console.log('阶梯例外（legacy 保留）：' + [...new Set(legacyIds)].join(', '));

/* ---- FOLLOW_PROFILES 增量（generate.js 静态表之外、随 crossMonthRoot 注册的） ---- */
const fpDelta = {};
Object.keys(G.FOLLOW_PROFILES).forEach(function (id) {
  const t = active.find(x => x.id === id);
  if (t && t.crossMonthRoot) fpDelta[id] = G.FOLLOW_PROFILES[id];
});
console.log('FOLLOW_PROFILES 增量：' + Object.keys(fpDelta).length + ' 条');

/* ---- 语料复用率盘点 ---- */
function countText(o, acc) {
  if (typeof o === 'string') { acc.total += o.length; return acc; }
  if (!o || typeof o !== 'object') return acc;
  Object.values(o).forEach(v => countText(v, acc));
  return acc;
}
const reuse = { textUnits: 0, textChars: 0, structDropped: 0 };
active.forEach(t => {
  const acc = { total: 0 };
  countText({ title: t.title, body: t.body, opts: t.opts.map(o => o.text) }, acc);
  reuse.textUnits += 1 + 1 + t.opts.length;
  reuse.textChars += acc.total;
  /* 丢掉的结构：每张模板的档位/判决标签与变体脚手架（变体由语料层重建） */
  reuse.structDropped += JSON.stringify(t.variants || {}).length;
});
console.log('语料单元 ' + reuse.textUnits + ' 条（标题+正文+选项），字符 ' + reuse.textChars +
  '，全部原样收割；丢弃的结构脚手架约 ' + Math.round(reuse.structDropped / 1024) + ' KB（变体由语料层重建）');

/* ---- 落盘 ---- */
if (!EMIT) { console.log('\n（试算完成，未落盘。加 --emit 写入文件）'); process.exit(0); }

fs.mkdirSync(path.join(ROOT, 'L5-content/harvest'), { recursive: true });

const hdr = key => {
  const nm = TYPE_NAME[key] || key;
  return '/* ============================================================================\n' +
    ' * L5-content/harvest/' + key + '.js —— ' + nm + '语料包（第二波收割产物）\n' +
    ' * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，\n' +
    ' * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。\n' +
    ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
    ' * ========================================================================== */\n' +
    '(function (ST) {\n  \'use strict\';\n  ST.content.harvest = ST.content.harvest || {};\n' +
    '  ST.content.harvest[' + JSON.stringify(key) + '] =\n';
};
Object.keys(byType).forEach(function (key) {
  const ids = byType[key];
  const list = ids.map(id => active[active.findIndex(t => t.id === id)]);
  const packList = list.map(t => stripTemplate(t));
  const file = 'L5-content/harvest/' + key + '.js';
  const body = JSON.stringify(packList, null, 1)
    .replace(/\n\s*\n/g, '\n') + ';\n})(typeof window !== \'undefined\'\n  ? (window.ST = window.ST || {})\n  : (global.ST = global.ST));\n';
  fs.writeFileSync(path.join(ROOT, file), hdr(key) + body);
  console.log('写入 ' + file + '（' + packList.length + ' 包）');
});

/* 类型映射表：order 保住原始注册顺序（加权抽样的随机流依赖它），byType 供对账 */
const order = active.map(t => t.id);
const mapBody = '  order: ' + JSON.stringify(order) + ',\n' +
  Object.keys(byType).map(k => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(byType[k])).join(',\n');
fs.writeFileSync(path.join(ROOT, 'L5-content/event-type-map.js'),
  '/* ============================================================================\n' +
  ' * L5-content/event-type-map.js —— 模板归类清单（第二波收割产物，由 _dev/harvest-events.js 生成）\n' +
  ' * order 是活跃目录的原始注册顺序（组装必须照此拼接，随机流才不变）；\n' +
  ' * 其余键是类型 → 模板编号的分组，供对账与覆盖率核对。\n' +
  ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
  ' * ========================================================================== */\n' +
  '(function (ST) {\n  \'use strict\';\n  ST.content.eventTypeMap = {\n' + mapBody + '\n  };\n' +
  '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n');
console.log('写入 L5-content/event-type-map.js');
if (LOCK_MODE) {
  LOCK.writeLock(order);
  console.log('顺序锁已更新：_dev/event-order-lock.json');
}

/* FOLLOW_PROFILES 增量表（generate.js 静态表之外、随 crossMonthRoot 注册的） */
fs.writeFileSync(path.join(ROOT, 'L5-content/harvest/follow-profiles.js'),
  '/* ============================================================================\n' +
  ' * L5-content/harvest/follow-profiles.js —— 跨月跟进档案增量（第二波收割产物）\n' +
  ' * 由 _dev/harvest-events.js 生成：generate.js 静态准入表之外、原事件目录\n' +
  ' * 构建期随 crossMonthRoot 注册的接续档案，组装时原样恢复。\n' +
  ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
  ' * ========================================================================== */\n' +
  '(function (ST) {\n  \'use strict\';\n  ST.content.followProfilesDelta = ' + JSON.stringify(fpDelta, null, 1) + ';\n' +
  '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n');
console.log('写入 L5-content/harvest/follow-profiles.js');
fs.rmSync(path.join(ROOT, 'L5-content/harvest/_follow-profiles.json'), { force: true });

/* 对账清单 */
const report = {
  generatedAt: new Date().toISOString(),
  coverage: { total: active.length, classified: active.length, branchUntouched: T.length - splitAt },
  types: Object.fromEntries(Object.keys(byType).map(k => [k, { name: TYPE_NAME[k], count: byType[k].length }])),
  legacyLadders: [...new Set(legacyIds)],
  lowConfidence: confidence,
  followProfilesDelta: Object.keys(fpDelta).length,
  reuse: reuse,
};
fs.mkdirSync(path.join(ROOT, '.tmp'), { recursive: true });
fs.writeFileSync(path.join(ROOT, '.tmp/harvest-reconcile.json'), JSON.stringify(report, null, 1));
console.log('对账数据写入 .tmp/harvest-reconcile.json');
