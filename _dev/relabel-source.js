'use strict';
/* 来源重标工具（用户 2026-11-10「好好梳理事件措辞和标签逻辑」）
 * ----------------------------------------------------------------------------
 * 背景：原「上级下发」（bureau）一桶把三类发起方混在一起：
 *   ① 上级机关交办（省/市/部/督察组来文）——真「上级交办」；
 *   ② 本部门/本系统内部事务（科室会签、报账、台账、排班）——无对应标签，被塞进①；
 *   ③ 少量跨部门转交 / 民生诉求被错标成①——指标落点全错。
 * 本次改造：新增 own（本线事务）第四类；bureau 重定义为「上级交办」（net 体系）；
 * own 承接原 bureau 的僚属（sub）语义。判定规则：
 *   1) FIX 表（人工逐条确认的错标）优先；
 *   2) title+body 命中上级发起强信号 → 保留 bureau；
 *   3) 其余 bureau → own。
 * 用法：node _dev/relabel-source.js [--apply]
 *   不带 --apply 只输出统计与样例；带 --apply 才改写 L5-content/lines/*.js。
 */
var path = require('path'), fs = require('fs');
var ROOT = path.join(__dirname, '..');
var ST = require('./_loadbrowser.js')().ST;

/* ---- ① 人工确认的错标修正表（2026-11-10 逐条判读，共 26 条）---- */
var FIX = {
  /* 群众/企业/社会诉求发起 → people（民生诉求） */
  'housing.C1.b': 'people',  /* 居民意见两派，逐小区议事 */
  'edu.D2.a':    'people',  /* 家长举报学校收择校费 */
  'edu.D6.a':    'people',  /* 家长堵校门 */
  'edu.P6.a':    'people',  /* 中考考点家长网上追问 */
  'health.D5.i': 'people',  /* 物业商户联名反对+居民诉求 */
  'health.M5.j': 'people',  /* 村医群里炸了（集采药断供） */
  'commerce.D2.h':'people', /* 居民说睡不着（夜市申请） */
  'cyber.C1.e':  'people',  /* 家长群疯传合成视频（社会舆情） */
  'cyber.D5.i':  'people',  /* 业主问刷脸数据存哪 */
  'power.C1.b':  'people',  /* 低电压投诉集中在两个村 */
  'samr.C5.b':   'people',  /* 家属投诉到平台（保健品会销） */
  'drv2.C2.a':   'people',  /* 12345 一周七件同一事投诉 */
  'drv2.D1.a':   'people',  /* 群众坐接访大厅不走 */
  'drv2.D5.b':   'people',  /* 村民带锄头堵工地 */
  'drv2.E6.a':   'people',  /* 职工门口讨说法 */
  'lk.cri4':     'people',  /* 赢了官司拿不到钱，人堵在院里 */
  'lk.pet1':     'people',  /* 同一件事打了七次（信访重件） */
  'lk.pet2':     'people',  /* 围挡前站着三十几个人 */
  'lk.pet3':     'people',  /* 回访电话没人接（群众揭穿办结率） */
  'natres.C5.c': 'people',  /* 老人办继承登记跑三趟 */
  /* 二轮判读补充（2026-11-10 own 组扫描出的群众/企业主动诉求） */
  'gov.M6.b':    'people',  /* 匿名举报信转到手上 */
  'gov.P6.b':    'people',  /* 群众告了两年，信寄到一把手 */
  'pub.E3.a':    'people',  /* 死者家属在交警队门口+网上传 */
  'pub.E3.b':    'people',  /* 几百人堵派出所门口 */
  'edu.M6.a':    'people',  /* 家长闹到网上 */
  'health.M6.a': 'people',  /* 家属堵在院办门口 */
  'samr.D5.a':   'people',  /* 业主群已经炸了 */
  'transport.M5.a':'people',/* 司机拍照发群质疑罚差 */
  'prop.C1.a':   'people',  /* 网上短视频传开（舆情） */
  'drv.C5.a':    'people',  /* 举报信转来初核 */
  'drv.D2.a':    'people',  /* 记者拿采访函找上门 */
  'power.C4.b':  'people',  /* 冷库找上门要赔偿 */
  'culture.C5.a':'people',  /* 家属来问补助能不能领 */
  'housing.C5.d':'people',  /* 业主质疑维修资金用不了 */
  'health.C4.f': 'people',  /* 对方县同行投诉过来 */
  'mem.D2.h':    'people',  /* 业主在群里质疑安全距离 */
  'miit.C4.f':   'people',  /* 接到投诉说电视有杂音 */
  'miit.D4.h':   'people',  /* 居民怨信号差又怨基站近 */
  'transport.D4.a':'people',/* 老头跪地哭、家属拦车、视频传开 */
  /* 二轮判读补充：跨部门/跨机关协作 */
  'cyber.M3.a':  'cross',   /* 运营商/单位/运维三方责任 */
  'audit.M6.a':  'cross',   /* 移送出去的线索被退回 */
  'gov.C4.f':    'cross',   /* 会签五家签了四家（跨部门会签） */
  'pub.D4.d':    'cross',   /* 该移送检察院还是自己罚 */
  'samr.C7.b':   'cross',   /* 抽检不合格线索要移送 */
  'proc.C1.b':   'cross',   /* 公安移送来的案子缺笔录 */
  'proc.C1.c':   'cross',   /* 公安移送案卷缺关键笔录 */
  /* 二轮判读补充：真上级/监督机关发起 → bureau */
  'drv2.E3.b':   'bureau',  /* 生态环境督察组交办信访件 */
  'dev.M6.c':    'bureau',  /* 纪委要招标全过程材料 */
  /* 三轮修正：审计类不算上级（用户裁定） */
  'audit.C5.a':  'own',     /* 审计线自己跟踪政府投资项目（正文含「批示」但非上级交办） */
  /* 上级/监督机关发起 → bureau（上级交办） */
  'dev.M5.c':    'bureau',  /* 省里要求补足应急物资储备 */
  'fsr.C7.a':    'bureau',  /* 上级要处非月报，两口径合成 */
  'fin.P6.c':    'bureau',  /* 上级要涉农资金责任说明 */
  'audit.D2.b':  'bureau',  /* 上级要的数据两种口径 */
  'dept.M3.c':   'bureau',  /* 人大代表建议交办下来 */
  'npc.C4.b':    'bureau'   /* 人大视察问题转办 */
  /* mca.C5.a（社会组织没年检）改判：本线监管自查 → own（走规则③） */
};

/* ---- ② 上级发起强信号：命中才保留 bureau ----
 * 宁可收紧（漏网的去 own 也不破坏平衡），不可放宽（把本线留在 bureau 会白涨人脉）。 */
var UP = new RegExp([
  '上级', '省里', '省政府', '省厅', '市里', '市政府', '市局', '县里', '县政府',
  '部里', '部委', '分局', '总局', '检查组', '验收组', '督查组', '督导组',
  '巡视组', '巡察组', '大督查', '专项督查', '巡察', '巡视', '上面', '厅里',
  '厅党组', '市委', '县委书记', '县长', '市长', '省长', '部长', '司长',
  '厅长发', '市局发', '转办单', '督办单', '交办单', '批示', '批转',
  '中央', '督察组', '纪委'
].join('|'));
/* 注意：审计不计入上级信号（用户裁定 2026-11-10）——审计机关对被审计部门
 * 是同级监督而非上级；「审计查出→整改」的本职落点是僚属维度（own）。
 * 只有正文明确「上级要求整改」（命中上级/上面等词）才归上级交办。 */

/* ---- ③ 载入模板、生成映射 ----
 * FIX 对**所有**模板生效（含原本标成 cross/people 的错标条目）；
 * 规则只对原本 bureau 的条目做 bureau/own 二分。 */
var tpls = ST.content.templates;
var map = {}, stat = { fix: 0, bureau: 0, own: 0 };
tpls.forEach(function (t) {
  if (FIX[t.id]) { map[t.id] = FIX[t.id]; stat.fix++; return; }
  var s = t.source || 'bureau';
  if (s !== 'bureau') return;
  var txt = String(t.title || '') + ' ' + String(t.body || '');
  if (UP.test(txt)) { map[t.id] = 'bureau'; stat.bureau++; }
  else { map[t.id] = 'own'; stat.own++; }
});

console.log('判定统计: ' + JSON.stringify(stat));
console.log('--- 保留 bureau 样例(前 25) ---');
var bSample = tpls.filter(function (t) { return map[t.id] === 'bureau'; });
bSample.slice(0, 25).forEach(function (t) { console.log(t.id + ' | ' + t.title.slice(0, 36)); });
console.log('--- 迁 own 样例(前 25) ---');
var oSample = tpls.filter(function (t) { return map[t.id] === 'own'; });
oSample.slice(0, 25).forEach(function (t) { console.log(t.id + ' | ' + t.title.slice(0, 36)); });
console.log('--- FIX 生效核对 ---');
Object.keys(FIX).forEach(function (id) {
  var t = tpls.filter(function (x) { return x.id === id; })[0];
  if (!t) console.log('MISS ' + id);
  else if (map[id] !== FIX[id]) console.log('OVERRIDE ' + id + ' fix=' + FIX[id] + ' rule=' + map[id]);
});

if (process.argv.indexOf('--apply') < 0) {
  console.log('\n(dry-run，未写文件。加 --apply 执行改写)');
  process.exit(0);
}

/* ---- ④ 改写 L5-content/lines/*.js：只动 source 字段 ----
 * 逐行扫描：遇到 id: 'xxx' 记住当前模板；遇到 source: 'bureau' 时按 map 改写。 */
var dir = path.join(ROOT, 'L5-content', 'lines');
var files = fs.readdirSync(dir).filter(function (f) { return f.endsWith('.js'); });
var changed = 0, filesTouched = 0;
files.forEach(function (f) {
  var p = path.join(dir, f);
  var lines = fs.readFileSync(p, 'utf8').split('\n');
  var cur = null, touched = false;
  for (var i = 0; i < lines.length; i++) {
    var m = lines[i].match(/id:\s*['"]([A-Za-z0-9._]+)['"]/);
    if (m) cur = m[1];
    if (cur && map[cur] && /source:\s*'(bureau|people|cross|own)'/.test(lines[i])) {
      lines[i] = lines[i].replace(/source:\s*'(bureau|people|cross|own)'/, "source: '" + map[cur] + "'");
      changed++; touched = true;
    }
  }
  if (touched) { fs.writeFileSync(p, lines.join('\n')); filesTouched++; }
});
console.log('\nAPPLIED: ' + changed + ' 条 source 改写，涉及 ' + filesTouched + ' 个文件');
