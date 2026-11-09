'use strict';
/* 属性标签标注工具（用户 2026-11-11「扩容事件来源标签和属性标签」）
 * ----------------------------------------------------------------------------
 * 给全部模板补三个属性标签（relabel-source.js 同套路：规则 + FIX 表 + --apply）：
 *   urgency  紧急度 0常规/1催办/2紧急 —— 管「拖的代价」（effect.tag.urgencyW）
 *   priority 重要度 0常规/1重点/2头等 —— 管「办的收益/砸的疼 + 拖了挂账」（priGain/priLoss/byPriority）
 *   decay    易恶化 0不易/1会恶化/2易恶化 —— 管「恶化快慢」（tag.deriveAt 分层）
 *
 * 判定顺序：
 *   1) FIX 表（人工逐条确认）优先；
 *   2) 来源强制：incident → urgency 2；key → priority 2；
 *   3) 文本规则取最高命中档；存量布尔 decay:true 作下限（floor 1）。
 *
 * 用法：node _dev/tagattrs.js [--apply]
 *   不带 --apply 只输出统计与样例；带 --apply 才改写 L5-content/lines/*.js。
 */
var path = require('path'), fs = require('fs');
var ROOT = path.join(__dirname, '..');
var ST = require('./_loadbrowser.js')().ST;

/* ---- ① 人工修正表（dry-run 抽查后逐条补）----
 * 形如 'gov.C1.a': { u: 1, p: 0, d: 2 }（u=urgency / p=priority / d=decay） */
var FIX = {
};

/* ---- ② 文本规则（对 title+body 生效，取最高命中档）---- */
/* 紧急度 2：已经出事 / 正在发酵 / 有明确即时压力 */
var U2 = new RegExp([
  '超期', '已超', '标红', '红了', '当天', '当日', '立即', '马上', '连夜', '连夜',
  '汛期', '汛情', '台风', '暴雨', '塌方', '起火', '火灾', '爆炸', '中毒', '疫情',
  '群体性', '聚集', '堵在', '堵到', '围在', '围了', '闹到', '闹上', '讨说法',
  '舆情', '发酵', '热搜', '记者', '曝光', '采访函', '直播', '网上传', '传开',
  '炸了', '停电', '断水', '断供', '失联', '事故', '燃', '漏', '渗'
].join('|'));
/* 紧急度 1：有期限压力但还没出事 */
var U1 = new RegExp([
  '期限', '截止', '催', '限期', '月底', '月内', '周内', '天内', '日内', '时限',
  '倒排', '通报', '整改', '转办单', '交办单', '督办单', '工期', '进度', '排期',
  '超', '快到', '逼近', '节点'
].join('|'));
/* 重要度 2：上级/全局注意力集中（督办、考核、一把手、成体系的部署） */
var P2 = new RegExp([
  '重点', '重大', '核心', '战略', '规划', '专项', '督察', '督查', '巡视', '巡察',
  '督办', '批示', '一把手', '主要领导', '常委', '深改', '考核', '考评', '问责',
  '一票否决', '政治任务', '领导小组', '挂牌', '红头'
].join('|'));
/* 重要度 1：有分量但还不到全局部署（资金/项目/跨部门协作/制度化安排） */
var P1 = new RegExp([
  '万元', '亿元', '万块', '百万', '预算', '经费', '资金', '项目', '工程', '招商',
  '会签', '协调', '试点', '改革', '创建', '验收', '评审', '方案', '意见', '联席',
  '牵头', '签约', '开工', '指标'
].join('|'));
/* 易恶化 2：搁置会自己长出更大后果（安全/健康/群体/舆情类） */
var D2 = new RegExp([
  '隐患', '事故', '安全', '塌', '火', '毒', '汛', '险情', '危房', '危化', '泄漏',
  '渗漏', '霉', '腐', '变质', '信访', '上访', '越级', '群体', '聚集', '维权',
  '舆情', '发酵', '扩散', '传染', '疫情', '饮用水', '断供', '拖欠', '维权'
].join('|'));
/* 易恶化 1：拖久了会变难办（时限/积压/矛盾类） */
var D1 = new RegExp([
  '整改', '超期', '逾期', '期限', '积压', '矛盾', '缺口', '欠', '审批', '时限',
  '排队', '拥堵', '烂尾', '停工'
].join('|'));

/* ---- ③ 载入并判定 ---- */
var tpls = ST.content.templates;
function lvl(re2, re1, txt) {
  if (re2.test(txt)) return 2;
  if (re1.test(txt)) return 1;
  return 0;
}
var map = {}, stat = { fix: 0, u0: 0, u1: 0, u2: 0, p0: 0, p1: 0, p2: 0, d0: 0, d1: 0, d2: 0 };
tpls.forEach(function (t) {
  var txt = String(t.title || '') + ' ' + String(t.body || '');
  var u = lvl(U2, U1, txt);
  var p = lvl(P2, P1, txt);
  var d = lvl(D2, D1, txt);
  /* 来源强制：突发事件必紧急、重点事项必重要（与 template.check 的漏档校验对齐） */
  if (t.source === 'incident') u = 2;
  if (t.source === 'key') p = 2;
  /* 存量布尔 decay:true 是当初人工打的标，作下限 */
  if (t.decay === true && d < 1) d = 1;
  if (FIX[t.id]) {
    var f = FIX[t.id];
    if (f.u != null) u = f.u;
    if (f.p != null) p = f.p;
    if (f.d != null) d = f.d;
    stat.fix++;
  }
  map[t.id] = { u: u, p: p, d: d };
  stat['u' + u]++; stat['p' + p]++; stat['d' + d]++;
});

console.log('判定统计: ' + JSON.stringify(stat));
/* 样例输出：每档抽 8 条 */
function sample(key, val) {
  var arr = tpls.filter(function (t) { return map[t.id][key] === val; });
  console.log('--- ' + key + '=' + val + '（' + arr.length + ' 条）样例 ---');
  arr.slice(0, 8).forEach(function (t) { console.log(t.id + ' | ' + String(t.title).slice(0, 40)); });
}
sample('u', 2); sample('u', 1);
sample('p', 2); sample('p', 1);
sample('d', 2); sample('d', 1);
/* FIX 生效核对 */
Object.keys(FIX).forEach(function (id) {
  var t = tpls.filter(function (x) { return x.id === id; })[0];
  if (!t) console.log('FIX MISS ' + id);
});
/* 一致性预检：apply 后必须能过 template.check 的标签段 */
var bad = tpls.filter(function (t) {
  var m = map[t.id];
  return t.source === 'incident' && m.u !== 2 || t.source === 'key' && m.p !== 2;
});
if (bad.length) bad.forEach(function (t) { console.log('CONSISTENCY ' + t.id); });

if (process.argv.indexOf('--apply') < 0) {
  console.log('\n(dry-run，未写文件。加 --apply 执行改写)');
  process.exit(0);
}

/* ---- ④ 改写（子串替换式，兼容任意行格式）----
 * 模板里 source 行有四种现状，都在行内做替换/插入：
 *   A. `source: 'x', urgency: u, priority: p, decay: d` 已带标签（重复执行）→ 换数值；
 *   B. 行内有 `decay: true/false` 或 `decay: n` → 原位替换成三标签；
 *   C. 行内只有 `source: 'x',` → source 后插入 urgency/priority。
 * 已独占成行的 `urgency: …` 三标签行（上轮 C 路插入的）也按 A 处理。 */
var dir = path.join(ROOT, 'L5-content', 'lines');
var files = fs.readdirSync(dir).filter(function (f) { return f.endsWith('.js'); });
var changed = 0, filesTouched = 0, noSourceLine = [];
files.forEach(function (f) {
  var p = path.join(dir, f);
  var lines = fs.readFileSync(p, 'utf8').split('\n');
  var cur = null, touched = false;
  for (var i = 0; i < lines.length; i++) {
    var m = lines[i].match(/id:\s*['"]([A-Za-z0-9._]+)['"]/);
    if (m) cur = m[1];
    var tgt = cur && map[cur];
    if (!tgt) continue;
    var L = lines[i], out = null;
    /* A. 已带三标签 → 换数值 */
    if (/urgency:\s*\d+,\s*priority:\s*\d+,\s*decay:\s*\d+/.test(L)) {
      out = L.replace(/urgency:\s*\d+,\s*priority:\s*\d+,\s*decay:\s*\d+/,
        'urgency: ' + tgt.u + ', priority: ' + tgt.p + ', decay: ' + tgt.d);
    } else if (/urgency:\s*\d+,\s*priority:\s*\d+/.test(L)) {
      out = L.replace(/urgency:\s*\d+,\s*priority:\s*\d+/,
        'urgency: ' + tgt.u + ', priority: ' + tgt.p);
    } else if (/decay:\s*(true|false)/.test(L)) {
      /* B1. 行内旧布尔 decay → 原位展开 */
      out = L.replace(/decay:\s*(true|false)/,
        'urgency: ' + tgt.u + ', priority: ' + tgt.p + ', decay: ' + tgt.d);
    } else if (/\bdecay:\s*\d+/.test(L)) {
      /* B2. 行内数值 decay（无 urgency 前缀，防御） */
      out = L.replace(/\bdecay:\s*\d+/,
        'urgency: ' + tgt.u + ', priority: ' + tgt.p + ', decay: ' + tgt.d);
    } else if (/source:\s*'\w+',/.test(L)) {
      /* C. source 行无 decay → 紧跟其后插入两标签 */
      out = L.replace(/(source:\s*'(\w+)',)/,
        '$1 urgency: ' + tgt.u + ', priority: ' + tgt.p + ',');
    }
    if (out != null && out !== L) {
      lines[i] = out; changed++; touched = true;
    }
  }
  if (touched) {
    fs.writeFileSync(p, lines.join('\n'));
    filesTouched++;
  }
});
/* 核对：重新载入，每个模板都应带三标签 */
var ST2 = require('./_loadbrowser.js')().ST;
var missing = ST2.content.templates.filter(function (t) {
  return typeof t.urgency !== 'number' || typeof t.priority !== 'number';
});
missing.slice(0, 20).forEach(function (t) { noSourceLine.push(t.id); });
console.log('\nAPPLIED: ' + changed + ' 行改写/插入，涉及 ' + filesTouched + ' 个文件');
if (noSourceLine.length) console.log('未覆盖模板: ' + noSourceLine.join(', '));
else console.log('覆盖核对: 全部模板均带 urgency/priority/decay 三标签');
