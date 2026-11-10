#!/usr/bin/env node
/* ============================================================================
 * _dev/_affairclassify.js —— 存量模板事务性质（affair）显式声明生成器
 * ----------------------------------------------------------------------------
 * 用户 2026-11-11：「按你说的做」＝给存量模板补显式 affair 声明，把红线焊死。
 *
 * 本脚本只**生成映射与审计报告**，不写回模板文件（写回由 _affairwrite.js 做）。
 * 输出 _dev/_affair-map.json：{ "模板id": "affair", "模板id@变体键": "affair" }
 *
 * 三层判定，避免「为了绿而改标签」：
 *   raw        不看格位，只按主动作文本/来源判「这件事本身的性质」
 *   allowed    由 fitness.matrix 推出该格位允许的性质集合（去掉 tier==='no'）
 *   declared   在允许集合内选最贴近 raw 的值；单格位模板挂多个 role 时取交集
 *
 *   rawConflict 单独列出（raw 与某格位矩阵冲突）＝**红线嫌疑**，逐条审查：
 *     确属真缺陷（领导亲自逐笔核票据、科员主持拍板）→ 改模板内容；
 *     属「材料/报表/上会」等宾语被误当动作 → 属分类误差，改判即可。
 *   不静默吞掉这份清单，是「焊死红线」与「为绿而改」的分界。
 * ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ST = require('./_loadbrowser.js')().ST;
const F = ST.cfg.fitness;
const SKIP_LINES = ['trap', 'crisis', 'derive', 'link'];
const ALL = ['deliberative', 'supervisory', 'service', 'clerical', 'executive'];

/* 格位允许集合：matrix 里 tier !== 'no' 的类别 */
function allowedOf(role) {
  const row = F.matrix[role] || {};
  return ALL.filter(a => row[a] && row[a] !== 'no');
}
function intersect(lists) {
  return ALL.filter(a => lists.every(L => L.indexOf(a) >= 0));
}

/* 主动作文本：title + great/good 选项。
 * 不用 body 判性质——「台账上写着…」「代签的」是背景线索，不是玩家动作。 */
function actionText(v, t) {
  const title = String((v && v.title) || (t && t.title) || '');
  const opts = (v && v.opts) || (t && t.opts) || [];
  const acts = opts.filter(o => o.tier === 'great' || o.tier === 'good')
                   .map(o => String(o.text || '')).join(' ');
  return title + ' ' + acts;
}
const RE = {
  deliberative: /议事|上会|议题|常委会|组委会|全会|班子会|表决|定调|把方向|议干部|集体决策|前置把关|会议上定|统一思想|两种意见/,
  supervisory:  /督查|巡察|问责|倒查|约谈|通报|整改销号|审计整改|追责|核查举报|立案|作风督查|销号验收/,
  service:      /群众|来访|投诉|举报|事故|中毒|翻车|走失|舆情|群体性|围了|输液|家长|受害人|民生|转办件/,
  clerical:     /报销|票据|台账|归档|盖章|送达|录入|装订|排期|值班表|文号|签到|复印|底表|清单|核对|收文|发文|备材料|行程|会务|材料|报表/
};
/* 同类内优先顺序（仅用于 raw 本身合法时的统计） */
const PREFER = ['deliberative', 'supervisory', 'service', 'clerical', 'executive'];
/* 语义相邻降级链：raw 在该格位不允许时，按「最贴近的那一类」依次退。
 * 不能按 PREFER 顺序瞎选——「主席要政府先出个意见」「救灾资金要分下去」
 * 是协调执行，不是上会议事；标成 deliberative 等于把性质写错。 */
const FALLBACK = {
  clerical:     ['executive', 'supervisory', 'service', 'deliberative'],
  deliberative: ['executive', 'clerical', 'supervisory', 'service'],
  service:      ['executive', 'supervisory', 'clerical', 'deliberative'],
  supervisory:  ['executive', 'service', 'clerical', 'deliberative'],
  executive:    ['service', 'supervisory', 'clerical', 'deliberative']
};

function rawAffair(ctx) {
  const a = ctx.act;
  if (ctx.explicit) return { af: ctx.explicit, why: '已有显式声明' };
  if (ctx.skip) return { af: 'executive', why: '特殊通道（不参与硬校验）' };
  if (RE.deliberative.test(a)) return { af: 'deliberative', why: '议事决策动作' };
  if (RE.supervisory.test(a)) return { af: 'supervisory', why: '监督问责动作' };
  if (ctx.source === 'people' || ctx.source === 'incident' || RE.service.test(a))
    return { af: 'service', why: '民生/群众/应急' };
  if (RE.clerical.test(a)) return { af: 'clerical', why: '经办动作' };
  return { af: 'executive', why: '执行审批（兜底）' };
}
/* 在允许集合内挑最贴近 raw 的：先试 raw，再按语义相邻降级链。
 * 特例：C 格被判成议事（多半是「拟议程／备上会材料」）→ 若文本含经办
 * 宾语就落到 clerical（备材料），否则 executive（承办核查）。 */
function pick(raw, allowed, roles, act) {
  if (allowed.indexOf(raw) >= 0) return raw;
  if (raw === 'deliberative' && roles.indexOf('C') >= 0 && RE.clerical.test(act))
    return allowed.indexOf('clerical') >= 0 ? 'clerical' : 'executive';
  const chain = FALLBACK[raw] || FALLBACK.executive;
  for (const p of chain) if (allowed.indexOf(p) >= 0) return p;
  return 'executive';
}

const map = {}, rawConflicts = [], changed = [], byAf = {}, byWhy = {}, samples = {};
let n = 0, explicitN = 0, tierNo = 0;

function record(key, ctx, roles, title, skip) {
  n++;
  const r = rawAffair(ctx);
  if (ctx.explicit) explicitN++;
  const allowed = intersect(roles.map(allowedOf));
  const af = ctx.explicit || pick(r.af, allowed, roles, ctx.act);
  map[key] = af;
  byAf[af] = (byAf[af] || 0) + 1;
  byWhy[r.why] = (byWhy[r.why] || 0) + 1;
  if (!samples[af]) samples[af] = [];
  if (samples[af].length < 6) samples[af].push(key + ' [' + roles.join('') + '] | ' + title.slice(0, 40));
  /* 红线嫌疑：原始性质与该格位矩阵冲突（未被静默吞掉） */
  roles.forEach(role => {
    if (!skip && (F.matrix[role] || {})[r.af] === 'no') {
      rawConflicts.push({ id: key, role, raw: r.af, declared: af,
        why: r.why, title: title.slice(0, 56) });
    }
    if ((F.matrix[role] || {})[af] === 'no') tierNo++;
  });
  if (af !== r.af) changed.push({ id: key, roles: roles.join(''), raw: r.af,
    declared: af, why: r.why, title: title.slice(0, 50) });
}

ST.content.templates.forEach(t => {
  const skip = SKIP_LINES.indexOf(t.line) >= 0;
  if (t.variants) {
    const declared = [];
    Object.keys(t.variants).forEach(k => {
      const v = t.variants[k];
      const ctx = {
        act: actionText(v, t), source: v.source || t.source,
        explicit: v.affair || null, skip: skip
      };
      declared.push(ctx.explicit || pick(rawAffair(ctx).af,
        intersect([k.split('@')[0]].map(allowedOf)), [k.split('@')[0]], ctx.act));
      record(t.id + '@' + k, ctx, [k.split('@')[0]], String(v.title || ''), skip);
    });
    /* 主题族顶层也给一条声明（运行时用变体的，顶层只为「每条模板都显式」）。
     * 取变体声明的众数；已有顶层 affair 的原样保留。 */
    if (!map[t.id]) {
      const cnt = {};
      declared.forEach(a => { cnt[a] = (cnt[a] || 0) + 1; });
      const mode = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || 'executive';
      map[t.id] = t.affair || mode;
    }
  } else {
    record(t.id, {
      act: actionText(null, t), source: t.source,
      explicit: t.affair || null, skip: skip
    }, (t.roles || []).length ? t.roles : ['C'], String(t.title || ''), skip);
  }
});

fs.writeFileSync(path.join(ROOT, '_dev/_affair-map.json'), JSON.stringify(map, null, 2), 'utf8');
console.log('总单元', n, '| 已有显式声明', explicitN, '| 需补写', n - explicitN);
console.log('声明后仍与矩阵冲突（必须为 0）：', tierNo);
console.log('\n=== 事务性质分布 ===', JSON.stringify(byAf));
console.log('=== 判定依据分布 ===', JSON.stringify(byWhy));
console.log('\n=== 格位约束改判：' + changed.length + ' 条（前 25）===');
changed.slice(0, 25).forEach(c => console.log('  ' + JSON.stringify(c)));
console.log('\n=== 红线嫌疑（raw 与格位冲突，须逐条审查）：' + rawConflicts.length + ' （前 30）===');
rawConflicts.slice(0, 30).forEach(c => console.log('  ' + JSON.stringify(c)));
if (rawConflicts.length > 30) console.log('  ... 其余 ' + (rawConflicts.length - 30) + ' 条');
fs.writeFileSync(path.join(ROOT, '_dev/_affair-conflicts.json'),
  JSON.stringify({ rawConflicts, changed }, null, 2), 'utf8');
console.log('\n=== 各类抽样 ===');
Object.keys(samples).forEach(k => {
  console.log(' [' + k + ']'); samples[k].forEach(x => console.log('   ' + x));
});
