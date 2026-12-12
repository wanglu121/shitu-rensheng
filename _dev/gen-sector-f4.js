'use strict';
/* ============================================================================
 * _dev/gen-sector-f4.js —— 条线题材扩容生成器（2026-12-12）
 * ----------------------------------------------------------------------------
 * sector-scenarios.js 每线从 6 族扩到 15 族后，把新增族（索引 6–14，每族 6 个
 * 状态）按 0de1516 旧构建逻辑生成 F4 模板包，追加进收割产物：
 *   1. L5-content/harvest/<类型>.js（按类型词表归类，追加到数组末尾）；
 *   2. L5-content/event-type-map.js（order 只追加不插入，顺序锁同步更新）；
 *   3. L5-content/harvest/follow-profiles.js（n=1/5 的跨月跟进档案增量）。
 * 静态字段（vkeys/vbuild/roles/phase/size/version/achievement/foundationDaily/
 * portfolio/cluster/functionOnly）从同线同 kind 的既有 F4 包复制；
 * 槽位按 declareSlots 口径声明；场景用 C.writeSectorScene 渲染。
 * 用法：node _dev/gen-sector-f4.js --emit   （不带 --emit 只试算不落盘）
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const load = require('./_loadbrowser.js');
const LOCK = require('./order-lock.js');

const ROOT = path.join(__dirname, '..');
const EMIT = process.argv.includes('--emit');

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;

const R = ['great', 'good', 'pass', 'poor'];
const K = ['accomplish', 'tradeoff', 'procedural', 'improper'];
const ACTS = ['verify', 'condition', 'defer', 'push'];
const SLOT_KINDS = { subject:'word', dept:'dept', project:'project', place:'place', amount:'money',
  money:'money', org:'org', person:'person', cadre:'cadre', cnt:'count', days:'days', soon:'soon' };

/* ---- 类型词表：与 _dev/harvest-events.js 同源（先专后泛） ---- */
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
function classify(t) {
  let text = t.title + ' ' + (t.body || '').slice(0, 120);
  if (t.factFill) {
    const prof = C.sectorScenarios[t.factFill.line] && C.sectorScenarios[t.factFill.line][t.factFill.index];
    if (prof) text += ' ' + (prof.topics || []).join(' ');
  }
  const hits = {};
  for (const [k, words] of Object.entries(KW)) {
    hits[k] = words.reduce((n, w) => n + (text.includes(w) ? 1 : 0), 0);
  }
  const sorted = Object.entries(hits).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] > 0) return sorted[0][0];
  return 'handling-doc';
}

function declareSlots(t) {
  t.slots = Object.assign({}, t.slots);
  const text = t.title + '\n' + t.body + '\n' + t.opts.map(o => o.text).join('\n');
  ST.svc.template.placeholders(text).forEach(key => {
    if (t.slots[key]) return;
    if (!SLOT_KINDS[key]) throw new Error(t.id + '：缺少明确的槽位类型 ' + key);
    t.slots[key] = { kind: SLOT_KINDS[key] };
  });
}

/* ---- 生成新增族模板包 ---- */
const book = C.sectorScenarios;
const lines = Object.keys(book);
if (lines.length !== 39) throw new Error('条线数非 39：' + lines.length);
const NEW_FAMS = [6, 7, 8, 9, 10, 11, 12, 13, 14];

const byType = {}, newPacks = [], fpDelta = {};
lines.forEach(line => {
  const internal = /^duty-/.test(line);
  const bandList = ['county', 'city', 'province', 'central'];
  if (['gov', 'party-lead', 'superv', 'pub'].indexOf(line) >= 0 || internal) bandList.unshift('town');
  NEW_FAMS.forEach(i => {
    let profile = book[line][i];
    if (line === 'superv') {
      /* 旧构建给 superv 的镇格配了专用题材；新增族沿用基层题材，与其他线一致 */
      profile = Object.assign({}, profile, { townTopic: profile.topics[0] });
    }
    for (let n = 0; n < 6; n++) {
      const id = line + '.F4.' + i + '.' + n;
      if (C.templates.some(t => t.id === id)) throw new Error('模板已存在：' + id);
      const ref = C.templates.find(t => t.factFill && t.factFill.line === line &&
        t.factFill.kind === n && t.factFill.index < 6);
      if (!ref) throw new Error('找不到同线同 kind 参照包：' + line + ' kind=' + n);
      const scenes = {};
      bandList.forEach(band => {
        scenes[band] = C.writeSectorScene(line, band, profile, n, internal);
        scenes[band].evidence = profile.evidence;
      });
      const first = scenes[bandList[0]];
      const t = {
        id: id,
        line: line, ownerLine: undefined,
        title: first.title, body: first.body, source: first.source,
        bandScenes: scenes, bandGate: bandList,
        cluster: ref.cluster, affair: 'executive',
        scope: internal ? 'internal' : 'external',
        opts: first.actions.map((text, k) => ({
          tier: R[k], decide: K[k], text: text,
          mods: k === 3 ? { overreach: 1, noBenefit: true } : {}
        })),
        urgency: n === 4 ? 1 : 0, priority: n === 5 ? 2 : 1, decay: n === 2 ? 1 : 0,
        flags: { overreach: true }, authoredScenarios: true,
        factFill: { line: line, index: i, kind: n, internal: internal },
      };
      declareSlots(t);
      /* 静态脚手架从参照包原样复制（同线同 kind，结构不变量一致）。
       * 运行时模板的变体已由语料层重建（无 vkeys 字段），vkeys 从 variants 取回，
       * vbuild 恒为 daily（F4 条线不在 special 名单）。 */
      ['roles', 'phase', 'size', 'version', 'achievement',
        'foundationDaily', 'portfolio'].forEach(k => { if (ref[k] !== undefined) t[k] = ref[k]; });
      /* ownerLine 从参照包取（duty 线为 org/office，其余等于本线） */
      t.ownerLine = ref.ownerLine || line;
      if (!ref.variants || !Object.keys(ref.variants).length) throw new Error('参照包无变体：' + ref.id);
      t.vkeys = Object.keys(ref.variants);
      t.vbuild = 'daily';
      if (ref.functionOnly) t.functionOnly = true;
      if (n === 1 || n === 5) {
        fpDelta[t.id] = n === 1 ? 'acceptance' : 'data';
        t.crossMonthRoot = true;
      }
      const type = classify(t);
      (byType[type] = byType[type] || []).push(t.id);
      newPacks.push({ type: type, pack: stripPack(t) });
    }
  });
});

/* ---- 剥档位标签：act 按位派生（与收割器同一口径） ---- */
function stripPack(t) {
  const pack = {};
  for (const k of Object.keys(t)) if (k !== 'variants') pack[k] = t[k];
  pack.opts = t.opts.map((o, i) => {
    const out = { act: ACTS[i] };
    for (const k of Object.keys(o)) if (k !== 'tier' && k !== 'decide') out[k] = o[k];
    return out;
  });
  return pack;
}

console.log('生成 ' + newPacks.length + ' 张模板包（39 线 × 9 族 × 6 状态）');
Object.entries(byType).sort((a, b) => b[1].length - a[1].length)
  .forEach(([k, ids]) => console.log('  ' + String(ids.length).padStart(5) + '  ' + k));
console.log('跨月跟进档案增量：' + Object.keys(fpDelta).length + ' 条');

/* ---- 顺序锁：既有 order 必须是当前 committed order 的字面前缀 ---- */
{
  const committed = LOCK.readCommittedOrder();
  const cur = LOCK.readLock();
  if (cur) {
    const cmp = LOCK.compare(cur.order, committed);
    if (!cmp.ok) {
      console.error('顺序锁未通过：已提交的 event-type-map.js 改变了既有模板的序号');
      process.exit(1);
    }
  }
}

if (!EMIT) { console.log('\n（试算完成，未落盘。加 --emit 写入文件）'); process.exit(0); }

/* ---- 落盘 1：harvest/<类型>.js 追加到数组末尾 ---- */
const byTypePacks = {};
newPacks.forEach(({ type, pack }) => (byTypePacks[type] = byTypePacks[type] || []).push(pack));
Object.keys(byTypePacks).forEach(type => {
  const file = path.join(ROOT, 'L5-content/harvest/' + type + '.js');
  let src = fs.readFileSync(file, 'utf8');
  const at = src.lastIndexOf('\n];');
  if (at < 0) throw new Error('找不到数组闭合：' + file);
  const body = byTypePacks[type].map(p => JSON.stringify(p, null, 1).replace(/\n\s*\n/g, '\n')).join(',\n');
  src = src.slice(0, at) + ',\n' + body + '\n' + src.slice(at + 1);
  fs.writeFileSync(file, src);
  console.log('追加 ' + byTypePacks[type].length + ' 包 → harvest/' + type + '.js');
});

/* ---- 落盘 2：event-type-map.js（order 追加 + 类型分组） ---- */
const map = JSON.parse(JSON.stringify(C.eventTypeMap));
const newIds = newPacks.map(x => x.pack.id);
map.order = map.order.concat(newIds);
Object.keys(byType).forEach(type => {
  map[type] = (map[type] || []).concat(byType[type]);
});
const mapBody = '  order: ' + JSON.stringify(map.order) + ',\n' +
  Object.keys(map).filter(k => k !== 'order')
    .map(k => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(map[k])).join(',\n');
fs.writeFileSync(path.join(ROOT, 'L5-content/event-type-map.js'),
  '/* ============================================================================\n' +
  ' * L5-content/event-type-map.js —— 模板归类清单（第二波收割产物，由 _dev/harvest-events.js 生成）\n' +
  ' * order 是活跃目录的原始注册顺序（组装必须照此拼接，随机流才不变）；\n' +
  ' * 其余键是类型 → 模板编号的分组，供对账与覆盖率核对。\n' +
  ' * 2026-12-12 条线题材扩容：新增 F4 族由 _dev/gen-sector-f4.js 追加在末尾。\n' +
  ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
  ' * ========================================================================== */\n' +
  '(function (ST) {\n  \'use strict\';\n  ST.content.eventTypeMap = {\n' + mapBody + '\n  };\n' +
  '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n');
console.log('写入 L5-content/event-type-map.js（order ' + map.order.length + ' 张，追加 ' + newIds.length + ' 张）');
LOCK.writeLock(map.order, '事件目录顺序锁：order 只能追加不能插入（随机流依赖序号）。2026-12-12 题材扩容由 gen-sector-f4.js 追加。');

/* ---- 落盘 3：follow-profiles.js 增量 ---- */
const fp = Object.assign({}, C.followProfilesDelta, fpDelta);
fs.writeFileSync(path.join(ROOT, 'L5-content/harvest/follow-profiles.js'),
  '/* ============================================================================\n' +
  ' * L5-content/harvest/follow-profiles.js —— 跨月跟进档案增量（第二波收割产物）\n' +
  ' * 由 _dev/harvest-events.js 生成：generate.js 静态准入表之外、原事件目录\n' +
  ' * 构建期随 crossMonthRoot 注册的接续档案，组装时原样恢复。\n' +
  ' * 2026-12-12 条线题材扩容：新增 F4 族由 _dev/gen-sector-f4.js 追加。\n' +
  ' * 红线：本文件不出现运行时禁词表中的任何词。\n' +
  ' * ========================================================================== */\n' +
  '(function (ST) {\n  \'use strict\';\n  ST.content.followProfilesDelta = ' + JSON.stringify(fp, null, 1) + ';\n' +
  '})(typeof window !== \'undefined\' ? (window.ST = window.ST || {}) : (global.ST = global.ST));\n');
console.log('写入 harvest/follow-profiles.js（共 ' + Object.keys(fp).length + ' 条）');
