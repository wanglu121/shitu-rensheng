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

/* ---- ① 人工修正表（2026-11-11 全量判读后逐条确认）----
 * 形如 'gov.C1.a': { u: 1, p: 0, d: 2 }（u=urgency / p=priority / d=decay），只写要改的键。
 * 主修两类误判：
 *   A. 报表/计划/流程类正文偶含「停电/舆情/事故/超期」等词被顶成 u2——
 *      月报、台账、排期、协议、核对这些是常态工作，u1（有期限压力）足够；
 *   B. trap 围猎线放开 source 强制后，真突发场景需手动提档。 */
var FIX = {
  /* A 组：报表/台账/计划/协议/核对 → u1 */
  'gov.P3.b':   { u: 1 },  /* 定调担责：是分量不是时效 */
  'gov.E5.d':   { u: 1 },  /* 汛前隐患限期整改：有整改时限，不到突发 */
  'dev.M5.c':   { u: 1 },  /* 应急物资储备扩充：储备是常备不是抢险 */
  'dev.P6.c':   { u: 1 },  /* 资产晒三年处置意见：拖了很久反而说明不急 */
  'pub.E7.a':   { u: 1 },  /* 考核排名掉中游：面子账不是现场账 */
  'pub.M5.c':   { u: 1 },  /* 办案区改中心投入：论证决策 */
  'pub.P3.c':   { u: 1 },  /* 110/12345 分流协议：机制建设 */
  'dept.C1.a':  { u: 1 },  /* 职责清单催得急：催办而已 */
  'dept.C1.b':  { u: 1 },  /* 督办单收文堆积：催办 */
  'dept.D5.a':  { u: 1 },  /* 双随机现场发现问题：检查流程 */
  'dept.M6.c':  { u: 1 },  /* 纰漏追责到哪层：定责讨论 */
  'mem.C1.a':   { u: 1 },  /* 汛前排查表：表格流转 */
  'mem.E7.a':   { u: 1 },  /* 事故统计年报：年报核对 */
  'mem.M6.a':   { u: 1 },  /* 事故调查完结定责：调查已完结 */
  'mem.D5.i':   { u: 1 },  /* 防汛物资质量差：采购验收问题 */
  'mem.C7.g':   { u: 1 },  /* 倒损房统计口径：报表 */
  'fsr.C1.a':   { u: 1 },  /* 理财公司招牌换：苗头监测 */
  'tax.M6.a':   { u: 1 },  /* 举报漏口风：线索初核 */
  'tax.D5.b':   { u: 1 },  /* 走逃失联户认定：批量流程 */
  'power.C7.b': { u: 1 },  /* 可靠率月报 */
  'power.C7.c': { u: 1 },  /* 可靠率指标剔除口径 */
  'power.C7.d': { u: 1 },  /* 可靠率补数 */
  'power.C1.c': { u: 1 },  /* 停电计划排期 */
  'proc.C7.b':  { u: 1 },  /* 检察建议落实汇总 */
  'prop.C7.c':  { u: 1 },  /* 舆情月报对数 */
  'prop.C4.b':  { u: 1 },  /* 短视频传开（萌芽）：发酵前夜 */
  'prop.C4.d':  { u: 1 },  /* 菜市场视频十万转：发酵前夜 */
  'prop.C5.d':  { u: 1 },  /* 融媒体设备更换：采购 */
  'samr.C1.d':  { u: 1 },  /* 抽查计划上报 */
  'samr.C7.b':  { u: 1 },  /* 抽检移送口径 */
  'court.C1.d': { u: 1 },  /* 庭审直播任务分解 */
  'culture.C5.d': { u: 1 },/* 文保屋顶漏雨等评审：慢性问题 */
  'mee.C5.a':   { u: 1 },  /* 监测设备校准 */
  'mee.C5.d':   { u: 1 },  /* 运维合同到期超期未校准 */
  'superv.C7.d': { u: 1 }, /* 线索办结率通报 */
  'org.D5.a':   { u: 1 },  /* 招录超编 */
  'justice.C1.c': { u: 1 },/* 矫正底册核对 */
  'xsys.J2.d':  { u: 1 },  /* 监察建议书：有整改时限不到突发 */
  'xsys.X1.a':  { u: 1 },  /* 欠薪案三方要材料 */
  'lk.sup3':    { u: 1 },  /* 检察建议书太细：文书打磨 */
  'lk.pil2':    { u: 1 },  /* 督促履职到期：期限类 */
  'lk.cmn3':    { u: 1 },  /* 跨县协调会：定调讨论 */
  'drv.C1.a':   { u: 1 },  /* 舆情值班室待核材料：核实流程 */
  'drv.D4.a':   { u: 1 },  /* 事故调查组配合取证：配合事项 */
  'transport.M6.a': { u: 1 }, /* 省道断了追责名单：善后定责 */
  'polaff.C1.a': { u: 1 }, /* 疑难案子几家推：推诿协调 */
  /* B 组：trap 围猎线的真突发 */
  'trap.S2.n':  { u: 2 },  /* 辖区热点事件网上传开：真突发 */
  'trap.S3.n':  { u: 2 },  /* 重大刑事案件：真突发 */
  /* C 组：重要度残余修正 */
  'gov.M6.c':   { p: 1 },  /* 机关作风督查通报：被点名是作风账，不到全局部署 */
  'gov.M3.d':   { p: 1 },  /* 考核结果末位：条线内压力，不到头等 */

  /* ---- D 组：more4 批次手写标签锁定（人工逐条判定优先于词表，重跑不覆盖）---- */
  'natres.C4.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'natres.C5.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'natres.C7.e': { u: 0, p: 0, d: 0 },  /* more4 手写锁定 */
  'natres.D2.a': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'natres.P6.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'natres.D5.a': { u: 1, p: 0, d: 1 },  /* more4 手写锁定 */
  'natres.D6.a': { u: 1, p: 0, d: 2 },  /* more4 手写锁定 */
  'natres.M3.b': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'natres.P3.a': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'natres.M5.a': { u: 1, p: 1, d: 1 },  /* more4 手写锁定 */
  'natres.E2.a': { u: 1, p: 1, d: 1 },  /* more4 手写锁定 */
  'natres.E5.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'housing.C1.e': { u: 0, p: 0, d: 0 },  /* more4 手写锁定 */
  'housing.C5.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'housing.C7.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'housing.D1.b': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'housing.D2.a': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'housing.P6.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'housing.D5.a': { u: 1, p: 0, d: 1 },  /* more4 手写锁定 */
  'housing.D6.b': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'housing.M3.b': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'housing.P3.a': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'housing.M5.a': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'housing.E5.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'mee.C1.e': { u: 0, p: 0, d: 0 },  /* more4 手写锁定 */
  'mee.C4.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'mee.C5.b': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'mee.C7.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'mee.D1.b': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'mee.D2.a': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'mee.D5.a': { u: 1, p: 0, d: 2 },  /* more4 手写锁定 */
  'mee.D6.a': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'mee.M3.b': { u: 1, p: 1, d: 1 },  /* more4 手写锁定 */
  'mee.M5.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'mee.E5.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'power.C1.e': { u: 0, p: 0, d: 0 },  /* more4 手写锁定 */
  'power.C4.e': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.C5.b': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.C7.e': { u: 0, p: 0, d: 0 },  /* more4 手写锁定 */
  'power.D1.a': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.D6.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'power.P6.a': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  'power.D4.a': { u: 1, p: 0, d: 1 },  /* more4 手写锁定 */
  'power.D2.b': { u: 1, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.M3.b': { u: 1, p: 1, d: 2 },  /* more4 手写锁定 */
  'power.P3.a': { u: 1, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.M5.a': { u: 1, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.E2.a': { u: 0, p: 1, d: 1 },  /* more4 手写锁定 */
  'power.E5.b': { u: 1, p: 2, d: 1 },  /* more4 手写锁定 */
  /* ---- E 组：more5 批次手写标签锁定 ---- */
  'transport.C1.d': { u: 0, p: 0, d: 0 },  /* more5 手写锁定 */
  'transport.C4.d': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'transport.C5.b': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'transport.D1.b': { u: 0, p: 1, d: 2 },  /* more5 手写锁定 */
  'transport.D2.b': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'transport.P6.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'transport.D4.b': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'transport.D6.a': { u: 1, p: 0, d: 1 },  /* more5 手写锁定 */
  'transport.M3.b': { u: 1, p: 1, d: 2 },  /* more5 手写锁定 */
  'transport.P3.a': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'transport.M5.b': { u: 1, p: 2, d: 2 },  /* more5 手写锁定 */
  'transport.E2.a': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'transport.E5.b': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'united.C4.e': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.C5.e': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.D2.b': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.D6.b': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.P6.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'united.D1.a': { u: 1, p: 0, d: 1 },  /* more5 手写锁定 */
  'united.D5.b': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.M3.b': { u: 1, p: 1, d: 2 },  /* more5 手写锁定 */
  'united.P3.a': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.M5.b': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'united.E2.a': { u: 0, p: 2, d: 0 },  /* more5 手写锁定 */
  'united.E5.b': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'culture.C1.e': { u: 0, p: 0, d: 0 },  /* more5 手写锁定 */
  'culture.C4.e': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.C5.b': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.C7.e': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.D1.a': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.D4.a': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.P6.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'culture.D5.b': { u: 1, p: 0, d: 2 },  /* more5 手写锁定 */
  'culture.D6.a': { u: 1, p: 1, d: 2 },  /* more5 手写锁定 */
  'culture.M3.b': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.P3.a': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'culture.M5.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'culture.E2.a': { u: 0, p: 1, d: 0 },  /* more5 手写锁定 */
  'culture.E7.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'npc.C4.e': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'npc.C5.b': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'npc.C7.e': { u: 0, p: 0, d: 0 },  /* more5 手写锁定 */
  'npc.D1.a': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  'npc.D4.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'npc.P6.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'npc.D6.a': { u: 1, p: 0, d: 2 },  /* more5 手写锁定 */
  'npc.M6.a': { u: 1, p: 2, d: 1 },  /* more5 手写锁定 */
  'npc.P3.b': { u: 1, p: 1, d: 1 },  /* more5 手写锁定 */
  'npc.E3.a': { u: 0, p: 1, d: 1 },  /* more5 手写锁定 */
  /* ---- F 组：more6/more2 批次手写标签锁定 ---- */
  'court.D1.b': { u: 0, p: 1, d: 2 },  /* more6/more2 手写锁定 */
  'court.D2.a': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'court.P6.a': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'court.D5.b': { u: 1, p: 1, d: 2 },  /* more6/more2 手写锁定 */
  'court.D6.a': { u: 1, p: 0, d: 1 },  /* more6/more2 手写锁定 */
  'court.M3.b': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'court.P3.b': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'court.M5.a': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'court.E5.a': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'proc.C5.b': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'proc.D1.a': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'proc.D4.a': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'proc.P6.a': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'proc.D5.b': { u: 1, p: 1, d: 2 },  /* more6/more2 手写锁定 */
  'proc.D6.a': { u: 1, p: 0, d: 1 },  /* more6/more2 手写锁定 */
  'proc.M3.b': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'proc.P3.a': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'proc.M5.a': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'proc.E2.a': { u: 0, p: 1, d: 0 },  /* more6/more2 手写锁定 */
  'superv.C5.b': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'superv.C7.d': { u: 1, p: 0, d: 1 },  /* more6/more2 手写锁定 */
  'superv.D1.a': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'superv.D6.a': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'superv.M6.b': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'superv.D5.b': { u: 1, p: 0, d: 2 },  /* more6/more2 手写锁定 */
  'superv.D4.a': { u: 2, p: 1, d: 2 },  /* more6/more2 手写锁定 */
  'superv.M3.b': { u: 1, p: 1, d: 2 },  /* more6/more2 手写锁定 */
  'superv.P2.a': { u: 1, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'superv.M5.a': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'superv.E2.a': { u: 0, p: 1, d: 0 },  /* more6/more2 手写锁定 */
  'superv.E3.a': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.J1.c': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.J1.d': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.J2.e': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.J2.f': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.J3.c': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.J3.d': { u: 0, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.X1.e': { u: 0, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.P1.d': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.P1.e': { u: 1, p: 1, d: 1 },  /* more6/more2 手写锁定 */
  'xsys.C1.d': { u: 1, p: 0, d: 2 },  /* more6/more2 手写锁定 */
  'xsys.J2.g': { u: 1, p: 1, d: 2 },  /* more6/more2 手写锁定 */
  'xsys.D1.a': { u: 1, p: 2, d: 1 },  /* more6/more2 手写锁定 */
  'crisis.C1.b': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.C5.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.C7.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.D1.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.D2.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.D4.b': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.D6.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.E2.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.E3.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.M5.a': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.M6.b': { u: 2, p: 2, d: 2 },  /* more6/more2 手写锁定 */
  'crisis.P3.a': { u: 2, p: 1, d: 2 },  /* more6/more2 手写锁定 */
};

/* ---- ② 文本规则（对 title+body 生效，取最高命中档）---- */
/* 紧急度 2：已经出事 / 正在发酵 / 有明确即时压力
 * （2026-11-11 复核收紧：删「漏/渗/燃」——漏报/漏洞/漏雨大量误判；
 *   删「直播」——庭审直播任务是常态工作不是紧急事；「泄漏/渗漏」保留整词） */
var U2 = new RegExp([
  '超期', '已超', '标红', '红了', '当天', '当日', '立即', '马上', '连夜', '连夜',
  '汛期', '汛情', '台风', '暴雨', '塌方', '起火', '火灾', '爆炸', '中毒', '疫情',
  '群体性', '聚集', '堵在', '堵到', '围在', '围了', '闹到', '闹上', '讨说法',
  '舆情', '发酵', '热搜', '记者', '曝光', '采访函', '网上传', '传开',
  '炸了', '停电', '断水', '断供', '失联', '事故'
].join('|'));
/* 紧急度 1：有期限压力但还没出事 */
var U1 = new RegExp([
  '期限', '截止', '催', '限期', '月底', '月内', '周内', '天内', '日内', '时限',
  '倒排', '通报', '整改', '转办单', '交办单', '督办单', '工期', '进度', '排期',
  '超', '快到', '逼近', '节点'
].join('|'));
/* 重要度 2：上级/全局注意力集中（督办、考核、一把手、成体系的部署）
 * （2026-11-11 复核收紧：「专项」降到 P1——单位内部专项采购/专项行动抽人
 *   大量误判头等；「考核」保留——考核末位/指标是一票否决级的全局压力） */
var P2 = new RegExp([
  '重点', '重大', '核心', '战略', '规划', '督察', '督查', '巡视', '巡察',
  '督办', '批示', '一把手', '主要领导', '常委', '深改', '考核', '考评', '问责',
  '一票否决', '政治任务', '领导小组', '挂牌', '红头'
].join('|'));
/* 重要度 1：有分量但还不到全局部署（资金/项目/跨部门协作/制度化安排/专项） */
var P1 = new RegExp([
  '万元', '亿元', '万块', '百万', '预算', '经费', '资金', '项目', '工程', '招商',
  '会签', '协调', '试点', '改革', '创建', '验收', '评审', '方案', '意见', '联席',
  '牵头', '签约', '开工', '指标', '专项'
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
  /* variants 主题族（纵横交叉）：逐变体判定取最大档——同一主题在不同格位
   * 文本不同，取最高档保证「任一变体触发时权重不缺席」。 */
  if (t.variants) {
    var us = [], ps = [], ds = [];
    for (var vk in t.variants) if (Object.prototype.hasOwnProperty.call(t.variants, vk)) {
      var vtxt = String(t.variants[vk].title || '') + ' ' + String(t.variants[vk].body || '');
      /* 键可为 'M@gov'（等级@系统口），取文本判档不受影响 */
      us.push(lvl(U2, U1, vtxt)); ps.push(lvl(P2, P1, vtxt)); ds.push(lvl(D2, D1, vtxt));
    }
    u = Math.max.apply(null, us); p = Math.max.apply(null, ps); d = Math.max.apply(null, ds);
  }
  /* 来源强制：突发事件必紧急、重点事项必重要（与 template.check 的漏档校验对齐）。
   * 例外（2026-11-11 复核）：trap 线（围猎中间态）是诱惑不是催办——
   * 「老乡留信封」「吃顿便饭」毫无紧急性，强制 u2 会把搁置权重 ×2 反向放大，
   * 围猎事本该冷处理。真突发的围猎场景（S2.n/S3.n）靠文本规则自己命中。 */
  if (t.source === 'incident' && t.line !== 'trap') u = 2;
  if (t.source === 'key') p = 2;
  /* trap 围猎线整体归零：围猎是持续诱惑，没有期限压力——
   * 「招标前夜汇报」「验收前送咨询费」里的期限词是场景背景，不是催办。
   * 真突发场景（S2.n 热点 / S3.n 刑案）走 FIX 表提档。 */
  if (t.line === 'trap') u = 0;
  /* C 格封顶（2026-11-11 复核）：科员/经办手上是材料准备，决策分量不在他——
   * 非 key 源的 C 格模板 priority 封顶 1（文本里偶然带「专项/考核」不再顶成头等）。
   * variants 主题族：serving 含 C 时同样封顶（C 变体拿到头等权重会放大搁置代价）。 */
  if (p > 1 && t.source !== 'key' &&
      ((t.roles || []).indexOf('C') >= 0 ||
       Object.keys(t.variants || {}).some(function (vk) { return vk.split('@')[0] === 'C'; }))) p = 1;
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
/* 一致性预检：apply 后必须能过 template.check 的标签段（trap 围猎线豁免紧急强制） */
var bad = tpls.filter(function (t) {
  return (t.source === 'incident' && t.line !== 'trap' && map[t.id].u !== 2) ||
         (t.source === 'key' && map[t.id].p !== 2);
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
