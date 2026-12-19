/* ============================================================================
 * _dev/_probe_narrative.js —— 叙事层探针（DESIGN-AI）
 * ----------------------------------------------------------------------------
 * 验 V.narrative：
 *   A. 兜底模板完整（无 AI 时也产出三段：定调/履历回响/关系落点）
 *   B. 可溯源：每句都带档案出处 src
 *   C. 只读档案：叙述层不读引擎内部状态、不改任何数值
 *   D. AI 润色：成功则用 AI 版；失败/未配置/非法输出 → 静默回落模板版
 *   E. 边界：null / 未结束 / 空档案都不炸
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var N = ST.view.narrative;
var E = ST.rt.engine, R = ST.svc.record;

var bad = 0;
function chk(ok, msg) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + msg);
  if (!ok) bad++;
}

/* 造一个"打完一局"的 state：结局 + 履历 + 账本 + 年度节点 + 关系人 */
function finished(seed) {
  var s = E.newRun(seed || 2026, {});
  /* 履历：三段 */
  s.postHis = [
    { y: 1, m: 1, lv: 0, band: 'county', kind: 'staff', title: '科员', dept: '县委组织部' },
    { y: 2, m: 3, lv: 1, band: 'county', kind: 'staff', title: '副主任科员', dept: '县政府办公室' },
    { y: 4, m: 6, lv: 2, band: 'county', kind: 'staff', title: '主任科员', dept: '县文化和旅游局' }
  ];
  s.lv = 3;
  s.attrs = s.attrs || {};
  s.attrs.rep = 72; s.attrs.sub = 60; s.attrs.net = 55; s.attrs.risk = 30; s.attrs.health = 70;
  /* 账本：几条正负 */
  R.post(s, { rep: 6, pol: 20 }, { lens: 'local', source: 'ex', note: '文旅融合规划' });
  R.post(s, { risk: 9, rep: -4 }, { lens: 'upper', source: 'check', note: '执法案卷抽查' });
  R.post(s, { net: -5 }, { lens: 'peer', source: 'people', note: '干部调整' });
  /* 年度节点 */
  R.annual(s, { year: 2, kind: 'appraisal', score: 88, tier: 'good' });
  R.annual(s, { year: 3, kind: 'appraisal', score: 93, tier: 'excellent' });
  /* 关系人：一个落马 */
  s.people = [{ name: '老周', post: '县委办主任', fallen: true }, { name: '小林', post: '副县长' }];
  /* 履历与账本 */
  R.career(s);
  s.cvLog = [{ y: 1, m: 2, kind: '办事', title: '文化市场执法考评', body: '你查实后按保护规划重划片区' }];
  s.punish = [{ key: 'warn', name: '警告', y: 3, m: 4, periodYears: 1, endY: 4 }];
  /* 结局 */
  s.over = { y: 6, m: 5, reason: 'retire', ending: { key: 'safe', name: '平安落地', phrase: '到点下车。' } };
  return s;
}

console.log('[A] 兜底模板：三段完整（无 AI）');
chk(N.hasPolisher() === false, '默认无 AI 润色器（未注册）');
var s1 = finished();
var t1 = N.template(s1);
chk(!!t1, '模板版产出非空');
chk(t1.basedOn === 'template', '来源标记为 template');
var segs = { tone: 0, echo: 0, cost: 0 };
t1.lines.forEach(function (l) { segs[l.seg] = (segs[l.seg] || 0) + 1; });
chk(segs.tone === 1, '段一 定调 1 句：' + segs.tone);
chk(segs.echo >= 2, '段二 履历回响 ≥2 句：' + segs.echo);
chk(segs.cost >= 1, '段三 关系落点 ≥1 句：' + segs.cost);
chk(t1.lines.every(function (l) { return l.text && l.text.trim(); }), '每句都有正文');
chk(t1.lines.every(function (l) { return !/undefined|NaN/.test(l.text); }), '无 undefined/NaN');

console.log('[B] 可溯源：每句带档案出处');
chk(t1.lines.every(function (l) { return Array.isArray(l.src) && l.src.length; }),
    '每句都有 src 出处');
var srcKinds = {};
t1.lines.forEach(function (l) { l.src.forEach(function (x) { srcKinds[x] = 1; }); });
chk(!!srcKinds['record.career'], '含 record.career 出处（履历回响）');
chk(!!srcKinds['record.ledger'], '含 record.ledger 出处（关系落点/机制解释）');
chk(!!srcKinds['record.annual'] || !!srcKinds['cvLog'], '含年度节点或履历日志出处');

console.log('[B2] 口径修正：任职年数 / 属性方向 / note 降级');
/* B2-1 任职年数：career 的 endY/endM 是"本段起始月"，拿它减 start 恒得 0；
   正确口径是入职基准年 → 当前年，故年数必须 > 0。 */
var sB = finished();
sB.date = { y: 9, m: 6 };            /* 局内第 9 年 */
var tB = N.template(sB);
var echoLine = tB.lines.filter(function (l) { return l.seg === 'echo'; })[0];
chk(!!echoLine && /待了\d+年/.test(echoLine.text), '履历句含年数：' + (echoLine ? echoLine.text : ''));
var yrs = echoLine ? parseInt((echoLine.text.match(/待了(\d+)年/) || [])[1], 10) : 0;
chk(yrs > 0, '任职年数非 0（基准年口径生效）：' + yrs);
/* B2-2 属性方向：risk 上升才是代价，且措辞为"多了一截" */
var sR = finished();
sR.record.ledger = [];
R.post(sR, { risk: 9 }, { lens: 'upper', source: 'chk', note: '执法案卷抽查' });
R.post(sR, { rep: -2 }, { lens: 'local', source: 'ex', note: '材料返工' });
var tR = N.template(sR);
var costLine = tR.lines.filter(function (l) { return l.seg === 'cost'; })[0];
chk(!!costLine && /风险/.test(costLine.text), '代价句取的是风险上升那笔：' + (costLine ? costLine.text : ''));
chk(!!costLine && /多了一截/.test(costLine.text), 'risk 用「多了一截」措辞（越高越坏）');
/* B2-3 note 非中文（内部 id）时降级，不把内部标记甩给玩家 */
var sN = finished();
sN.record.ledger = [];
R.post(sN, { rep: -6 }, { lens: 'local', source: 'ex', note: 'internal_id_x1' });
var tN = N.template(sN);
var costN = tN.lines.filter(function (l) { return l.seg === 'cost'; })[0];
chk(!!costN && !/internal_id/.test(costN.text), '内部 id 型 note 被降级、不外露');
chk(!!costN && /一件事/.test(costN.text), '降级后用「一件事」泛指');

console.log('[C] 只读档案：不改任何数值');
var beforeAttrs = JSON.stringify(s1.attrs);
var beforeCareer = JSON.stringify(s1.record.career);
var beforeLedger = JSON.stringify(s1.record.ledger);
N.template(s1);
N.polish(s1);
chk(JSON.stringify(s1.attrs) === beforeAttrs, 'attrs 未被改动');
chk(JSON.stringify(s1.record.career) === beforeCareer, 'record.career 未被改动');
chk(JSON.stringify(s1.record.ledger) === beforeLedger, 'record.ledger 未被改动');

console.log('[D] AI 润色：成功 / 失败 / 非法 三种路径');
/* D1 成功 */
N.setPolisher(function (draft, archive) {
  return { lines: [
    { seg: 'tone', text: 'AI 版定调。' },
    { seg: 'echo', text: 'AI 版回响一。' },
    { seg: 'echo', text: 'AI 版回响二。' },
    { seg: 'cost', text: 'AI 版落点。' }
  ] };
});
var p1 = N.polish(s1);
chk(p1.basedOn === 'ai', '注册后走 AI 版');
chk(p1.lines[0].text === 'AI 版定调。', 'AI 内容生效');
/* D2 抛错 → 静默回落 */
N.setPolisher(function () { throw new Error('模拟 AI 服务挂掉'); });
var p2 = N.polish(s1);
chk(p2.basedOn === 'template', 'AI 抛错 → 静默回落模板版');
chk(p2.lines.length === t1.lines.length, '回落后内容与模板版一致');
/* D3 返回非法 → 回落 */
N.setPolisher(function () { return { lines: [{ seg: 'tone', text: '' }] }; });
var p3 = N.polish(s1);
chk(p3.basedOn === 'template', 'AI 返回空句 → 回落模板版');
N.setPolisher(function () { return { lines: [{ seg: 'unknown', text: 'x' }] }; });
var p4 = N.polish(s1);
chk(p4.basedOn === 'template', 'AI 返回未知段落 → 回落模板版');
N.setPolisher(function () { return null; });
var p5 = N.polish(s1);
chk(p5.basedOn === 'template', 'AI 返回 null → 回落模板版');
/* D4 注销 */
N.setPolisher(null);
chk(N.hasPolisher() === false, '可注销润色器');
var p6 = N.polish(s1);
chk(p6.basedOn === 'template', '注销后恒走模板版');

console.log('[E] 边界');
chk(N.template(null) === null, 'template(null) 返回 null');
chk(N.endingNarrative(null) === null, 'endingNarrative(null) 返回 null');
var s2 = E.newRun(2027, {});           /* 未结束、无档案 */
var t2 = N.template(s2);
chk(!!t2, '空档案也产出模板版');
chk(t2.lines.length >= 2, '空档案仍产出可读评语（' + t2.lines.length + ' 句）');
chk(t2.lines.every(function (l) { return !/undefined|NaN/.test(l.text); }), '空档案版无 undefined/NaN');
chk(typeof N.endingText(s1) === 'string' && N.endingText(s1).length > 10, 'endingText 产出正文');

console.log('');
console.log(bad ? ('FAILED ' + bad) : 'ALL PASS');
process.exit(bad ? 1 : 0);
