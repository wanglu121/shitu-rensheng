/* ============================================================================
 * L5-content / report.js —— 报告文案层（月报/年报/家事/文书）
 * ----------------------------------------------------------------------------
 * 第二阶段拆线（2026-12-11 用户拍板「三块全拆」）：把散落在引擎与结算模块里的
 * 玩家可见句子收拢到语料层。策略侧（engine/asset/family/appoint）只产出
 * 「发生了什么」的数值与事实，本层决定「怎么说」。
 *
 * 规矩（与事件系统语料层同源）：
 *   · 本层是纯函数：给定参数返回句子，不读不写存档状态、不碰随机流；
 *   · 收拢阶段行为逐字不变（回归 50/50 验收），后续改措辞不动策略；
 *   · 按主题分组：annual 年结 / monthly 月度 / household 家事 / docs 任免文书。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content = ST.content || {};
  var R = C.report = {};

  /* ================================ 月度 ================================ */

  /* 生涯终点：到达本级退休年龄 */
  R.retireEnd = function (age) {
    return '到达本级退休年龄 ' + age + ' 岁，本局结束。';
  };

  /* 生涯终点：健康归零，倒在工作岗位上（2.5 结局第 3 档触发口，2026-12-15 加回） */
  R.healthCollapse = function () {
    return '身体彻底垮了——病倒在工作岗位上，本局结束。';
  };

  /* 降级择岗落弹 */
  R.demotePending = function (why) {
    return '降级安排（' + why + '）：待择岗（1 选 1）';
  };

  /* 审查启动（谈话/例行核查/立案审查三种口径） */
  R.reviewOpened = function (review) {
    return review.kind === 'implicate'
      ? ('组织上的谈话来了——' + (review.relName || '关系人') + '案与你有关，要求说明情况')
      : review.kind === 'routine' ? '组织开展例行核查，要求说明有关情况' :
        '组织根据有关线索，对你启动审查';
  };

  /* 1 月年度人事计数 */
  R.tenureCount = function (postYears, lvYears) {
    return '年度人事计数：岗位任职 ' + postYears + ' 年、现职级 ' + lvYears + ' 年';
  };

  /* 人事窗口被待择岗占道 */
  R.windowBusy = function () {
    return '人事窗口：待择岗未定，本轮不再发起新的调整';
  };

  /* ================================ 年结 ================================ */

  /* 年度岗位履职（非主官口径） */
  R.dutyStats = function (stats) {
    return '年度岗位履职：本岗位办理 ' + stats.count + ' 件，提出或落实完整方案 ' +
      stats.accomplish + ' 件，程序处理 ' + stats.procedural + ' 件；项目与整改成果按实际记录结算。';
  };

  /* 年度统筹督办成效（党委主官口径） */
  R.govParty = function (n, add) {
    return '年度统筹督办成效：已核验部署 ' + n + ' 项，按实际落实与缺口评估 → 政绩 ' +
      (add > 0 ? '+' : '') + add;
  };

  /* 年度行政治理成效（政府主官口径）；四个比值已按口径格式化 */
  R.govAdmin = function (gdpStr, finStr, envStr, debtStr, add) {
    return '年度行政治理成效：GDP ' + gdpStr + '、财政 ' + finStr +
      '、环境 ' + envStr + '、债务 ' + debtStr + ' → 政绩 ' + (add > 0 ? '+' : '') + add;
  };

  /* 围猎旧账被翻出 */
  R.trapDug = function (note, rr, take) {
    return '围猎旧账被翻出（' + note + '）：审查风险 +' + rr +
      (take ? '，违规所得被追缴' : '');
  };

  /* 风评清廉命中 */
  R.fameHit = function (risk, chancePct) {
    return '风评清廉（风险 ' + risk + '，本年概率 ' + chancePct +
      '%）：组织评价好，本年度晋升评估更有利';
  };

  /* 处分期满解除 */
  R.punishReleased = function (name) {
    return '处分期满解除：' + name + '（记录留存）';
  };

  /* 考核年度处分限制 */
  R.scoreCapped = function (raw, score) {
    return '考核年度处分限制：' + raw + ' → ' + score;
  };

  /* 项目链年终审计账单（重构第一波·第 4 步）：远期账单入账 */
  R.auditBill = function (name, pol) {
    return '年终审计对账：' + name + ' 查实问题，政绩核减 ' + Math.abs(pol) + ' 分';
  };

  /* ---- 年度绩效不合格（4.4 状态机）---- */
  R.perfFailCancel = function () {
    return '年度绩效不合格，原待提拔或重用安排取消，按考核结果处理。';
  };
  R.perfFailPunishDemoted = function () {
    return '绩效不合格（处分所致）：降级已随处分执行，不重复处理（4.4）';
  };
  R.perfFailDemotePending = function () {
    return '绩效不合格（能力问题）：领导职务降一级 → 待择岗（降级 1 选 1）（4.4）';
  };
  R.perfFailDemoteQueued = function () {
    return '绩效不合格（能力问题）：领导职务降一级；有待择岗未定，降级安排已排队（4.4）';
  };
  R.perfFailDemoted = function (lvName) {
    return '绩效不合格（能力问题）：领导职务降一级 → ' + lvName + '（4.4）';
  };
  R.trainingWaitingOffer = function () {
    return '转岗培训安排尚待择岗，未开始计算新岗位培训期。';
  };
  R.trainingOngoing = function () {
    return '本培训期尚未满一年，继续培训，期满再处理考核结果。';
  };
  R.trainingStart = function () {
    return '绩效不合格（能力问题）：进入为期一年的培训期，期满考核合格即留任（4.4）';
  };
  R.trainingTransferPending = function () {
    return '培训期满考核仍不合格：转岗待择，任命后进入为期一年的新岗位培训期（4.4）';
  };
  R.trainingTransfer = function (dept) {
    return '培训期满考核仍不合格：转岗至 ' + dept + '，并进入为期一年的新岗位培训期（4.4）';
  };
  R.trainingDismiss = function () {
    return '培训期满仍不合格，且已转过一次岗：按规定予以劝退，本局结束（4.4）';
  };
  R.trainingPassed = function (newPost) {
    return '培训期满考核合格，留任' + (newPost ? '新岗位' : '现岗位') + '（4.4）';
  };

  /* 关键人物被查 */
  R.peopleFallen = function (name, post, label) {
    return '你共事过的' + name + '（' + post + '，' + label + '）被查，相关事宜等你表态';
  };

  /* 年末薪酬 */
  R.subsidy = function (n) {
    return '年终补贴 +' + n + ' 元';
  };
  R.salaryFrozen = function () {
    return '当年不涨薪（绩效不合格或处分期内）';
  };

  /* ---- 晋升考察 ---- */
  R.vacancyCheck = function (attempt, openingPct, reason) {
    return '上级组织补缺核验：第 ' + attempt + ' 次，有缺概率 ' + openingPct + '%。' + reason;
  };
  R.seniorExam = function (seatDesc, attempt, openingPct, S, rank, total, slots) {
    return '上级组织实缺考察：' + seatDesc +
      '，第 ' + attempt + ' 次补缺核验有缺概率 ' + openingPct +
      '%，综合分 ' + S + '，排名 ' + rank + '/' + total +
      '，本轮录取前 ' + slots + ' 名。';
  };
  R.examInvite = function (S, rankName, pPct, netNote) {
    return '上级发起考核：综合评价 S=' + S + '，' + rankName + '晋升机会 p=' + pPct + '%' + netNote;
  };
  R.examPassSkip = function (rankName) {
    return '考核通过，破格提拔：越级晋升' + rankName + '——待择岗';
  };
  R.examPass = function (rankName, senior) {
    return '考核通过，予以提拔：晋升' + rankName + (senior ? '——待确认任命' : '——待择岗');
  };
  R.examFail = function () {
    return '考核未通过（未获提拔）';
  };

  /* ---- 晋升落点与安置 ---- */
  R.sidewaysPlaced = function (why, pending) {
    return '晋升（' + why + '）→ 明升暗降安置' +
      (pending ? '，待择岗（闲职）' : '，任命已生效');
  };
  R.idlePlaced = function (reason) {
    return reason + '、未获晋升 → 平调闲职部门（职级不变）';
  };
  R.idleStaying = function (reason) {
    return reason + '：暂留现岗休养，待符合岗位年限及安置条件';
  };
  R.guizhang = function (years, sec) {
    return '主任科员任职已满 ' + years + ' 年未晋升 → 任' + sec + '股长（部门自任，职级不变，pv +10%）';
  };
  R.flatStay = function (reason) {
    return '平级考察：' + reason + '，原地不动';
  };

  /* ---- 平级四路落点 ---- */
  R.reusePending = function (reason, n) {
    return '平级重用（' + reason + '）：待择岗 ' + n + ' 选 1';
  };
  R.reusePlaced = function (reason, dept, core) {
    return '平级重用（' + reason + '）：' + dept + '，部门核心度 → ' + core;
  };
  R.rotatePending = function (reason) {
    return '交流轮岗（' + reason + '）：待择岗（上级已定，选定即任命）';
  };
  R.rotateNone = function () {
    return '本次无符合任职身份的交流岗位，保留现职，待后续依法安排。';
  };
  R.marginalSenior = function (n) {
    return '同级分工调整：待择岗 ' + n + ' 选 1';
  };
  R.marginalPending = function (reason) {
    return '边缘化平调（' + reason + '）：转任闲职，待择岗';
  };
  R.marginalPlaced = function (reason, od, nd) {
    return '边缘化平调（' + reason + '）：' + od + ' → ' + nd + '，部门核心度 0.20';
  };
  R.stayPut = function (reason) {
    return '原地不动（' + reason + '）';
  };

  /* ================================ 家事 ================================ */

  R.loanCleared = function (kind, name, interestWan) {
    return '【家事】' + (kind === 'house' ? '房贷' : '车贷') + '还清了，' + name +
      '彻底是自己的了。（共还息 ' + interestWan + ' 万元）';
  };
  R.loanRepossessed = function (name, months, kind) {
    return '【家事】' + name + '连续 ' + months + ' 个月没还上月供，' +
      (kind === 'house' ? '房子被银行收走了。' : '车被开走了。') + '院里已经有人在说这事。';
  };
  R.loanOverdue = function (name, times, tail) {
    return '【家事】' + name + '这个月月供没还上（第 ' + times + ' 次' + tail + '）。';
  };
  R.giftBought = function (name, love) {
    return '【家事】' + name + '置办下来了，家里高兴了好几天。（感情 +' + love + '）';
  };
  R.launderNoted = function (risk) {
    return '【家事】账上多出来的钱，说是做了几笔买卖赚的。（审查风险 +' + risk + '）';
  };
  R.incomeLineExceeded = function (totWan, lineWan, risk) {
    return '【家事】家里置办的东西，和这些年工资对不上：合计 ' + totWan + ' 万元，收入线 ' +
      lineWan + ' 万元。财产来源说明得写清楚。（审查风险 +' + risk + '）';
  };
  R.illegalPressed = function () {
    return '【家事】那笔钱还压在手里，一动就得有个说法。';
  };
  R.courtshipFaded = function (name) {
    return '【家事】与' + name + '处了一段，终究没谈到婚嫁，这桩事就淡了。';
  };
  R.spouseGift = function (name, amt) {
    return '【家事】' + name + '收了朋友 ' + amt + ' 万元的“心意”，审查风险上涨。';
  };
  R.divorced = function (name) {
    return '【家事】与' + name + '办了离婚。';
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
