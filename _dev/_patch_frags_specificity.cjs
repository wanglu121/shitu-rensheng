'use strict';
/* ============================================================================
 * _dev/_patch_frags_specificity.cjs —— llm-frags sub 池具体性修补（2026-12-15）
 * ----------------------------------------------------------------------------
 * 依据：用户 2026-12-13 原则 + 2026-12-15 截图纠偏（数字挂实体、动作点名
 * 对象、禁万能尾巴）。原生成器（llm-pilot/gen-llm-frags.cjs）已不在仓库，
 * 本脚本对 L5-content/llm-frags.js 做定点替换，替换后逐条过第五道闸
 * （_specificity_gate.cjs），任何一条新句不过闸即中止不落盘。
 * 占位符纪律：只使用原句已有的槽位（{person}/{n}/{m}/{d}/{amount}），不新增。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const gate = require('./_specificity_gate.cjs');

const FILE = path.join(__dirname, '../L5-content/llm-frags.js');
const src = fs.readFileSync(FILE, 'utf8');

/* old -> new（old 必须在文件中恰好出现一次） */
const PAIRS = [
  /* stake：万能尾巴 -> 具体时限+实体 */
  ['还剩{d}天，不办就要超期了',
   '答复时限只剩{d}个工作日，{person}的催办单已经压到案头'],

  /* scope.independent：事务/环节 -> 申请/报件 */
  ['{n}项事务互不隶属，{person}可择一先行',
   '{n}份申请互不隶属，{person}可择一先办'],
  ['{m}个环节各自闭环，{person}无需统筹兼顾',
   '{m}份报件各自成卷，{person}无需统筹兼顾'],
  ['{d}日内可择其一办结，各项互不拖累',
   '{d}个工作日内能办结一件，互相不拖累'],

  /* scope.criticalFirst：急务/任务 -> 急件 */
  ['{n}项急务须即刻处置，余者依次排期',
   '{n}份急件须即刻处置，其余依次排期'],
  ['{n}件紧迫任务先行推进，其他工作排队等候',
   '{n}件急件先行推进，其余排队等候'],
  ['急事当前，{n}项优先处理，缓事往后顺延',
   '急事当前，{n}份急件优先处理，缓的往后顺延'],
  ['{person}需优先处理{n}项急务，其余工作排入队列',
   '{person}先办{n}份急件，其余排入队列'],
  ['{n}项时限紧的事务先动手，{m}份缓办件依次排队',
   '{n}份时限紧的先动手，{m}份缓办件依次排队'],
  ['要紧的{n}项先办，{d}工作日内缓办件依次处理',
   '要紧的{n}份先办，缓办件{d}个工作日内依次处理'],

  /* scope.sharedPrerequisite：事务/环节/业务/推进 -> 手续/申请/报件/材料 */
  ['{person}的批复未获，{n}项事务皆停',
   '{person}的批复未获，{n}份手续都办不下去'],
  ['依赖{person}的授权，{n}个环节卡住',
   '依赖{person}的授权，{n}份申请压着办不了'],
  ['同一条件未落地，{m}项业务停摆',
   '同一条件未落地，{m}份报件停摆'],
  ['前提未定，{n}件事无法推进',
   '前提未定，{n}份申请动不了'],
  ['{person}的批准延迟，{d}日等待中{m}份积压',
   '{person}的批准延迟，{m}份报文在等待中积压'],
  ['条件不满足，{n}次推进均阻',
   '条件不满足，{n}份材料退回待补'],

  /* scope.unitInterface：协商/沟通 -> 碰头 */
  ['需要{n}次协商来确保口径一致',
   '口径要对齐，得与对方单位碰{n}次头'],
  ['双方需通过{n}轮沟通来协调立场',
   '立场有分歧，双方要碰{n}次头'],

  /* method.separateAnomaly */
  ['{n}次异常情况应当单独记录，不得与其他数据混合',
   '{n}处异常要单独建册，不与总数混算'],
  ['对于{n}次异常事件，应单独归档审查',
   '{n}起异常要单独归档审查'],

  /* method.sampleExpand */
  ['对{person}的随机抽查揭示了问题，需进一步彻查',
   '对{person}的抽查查出了问题，要扩面再查'],
  ['{n}项抽查结果异常，决定扩大核查范围',
   '{n}笔抽查有异常，决定扩面再查'],
  ['耗时{d}日的核查出现疑点，计划扩面复查',
   '查了{d}天才见疑点，计划扩面复查'],
  ['抽检过程中察觉异常，故需对{person}及相关事项加强监督',
   '抽检修出异常，{person}经手的要重点再查'],

  /* method.originals：进行X次检查 -> 逐页对照 */
  ['进行{n}次逐项原件检查',
   '{n}份原件要逐页对照检查'],
  ['参照原件执行{m}次核验',
   '对照{m}份原件逐项核验'],

  /* method.crossCheck：进行X次比对操作 -> 两两比对 */
  ['进行{n}次比对操作',
   '{n}份材料两两比对'],
  ['执行{m}份材料的审查',
   '把{m}份材料摆在一起对'],
  ['{m}份报告需要一致性检查',
   '{m}份报告要对一遍口径'],

  /* origin.partVerified */
  ['证明未附的项在{n}项中尚有几项',
   '{n}项里还有几项没附证明'],

  /* origin.versionsConflict：{n}处内容 -> {n}处 */
  ['{person}调整了{n}处内容，但未留下痕迹',
   '{person}改过{n}处，没留修改记录'],

  /* resource.limited：调查{n}项/处理{n}项 -> 挂材料 */
  ['可用人力紧张，只能优先调查{n}项',
   '人手紧张，{n}份材料只能先查最急的'],
  ['{person}公务繁忙，只能兼顾{n}件要事',
   '{person}公务繁忙，只能先顾{n}份急件'],
  ['待办事项堆积，仅能按序处理{n}项',
   '案头件堆积，{n}份只能按序往后排'],
  ['被指派的任务中，仅有{n}项可推进',
   '派下来的活里，只有{n}份材料齐了能先办'],

  /* resource.available */
  ['人手充裕，支持{n}次行动',
   '人手充裕，{n}份材料能同时铺开查'],
  ['人员就绪，满足{m}份工作需求',
   '人手就绪，{m}份报件可以并行处理'],
  ['在{n}个周期内，人手足够',
   '{n}周内人手都排得开'],
  ['人手现成，可处理{m}件事务',
   '人手现成，{m}份待办件随到随办'],

  /* resource.continuousService：需不间断/需穿插 -> 具体排班 */
  ['{m}项任务需持续跟进，时间紧迫',
   '{m}个在办件要盯到销号，时间紧迫'],
  ['{d}日期间，业务处理需不间断',
   '{d}天里窗口都要开着，只能挤时间查'],
  ['{n}次检查需穿插进行，不能遗漏',
   '{n}份台账要轮着核，一份都不能漏'],
];

/* ---- 替换 ---- */
let patched = src;
for (const [oldS, newS] of PAIRS) {
  const parts = patched.split(oldS);
  if (parts.length !== 2) {
    console.error('替换失败（出现 ' + (parts.length - 1) + ' 次）：' + oldS);
    process.exit(1);
  }
  patched = parts.join(newS);
}

/* ---- 新句逐条过第五道闸 ---- */
let gateBad = 0;
for (const [, newS] of PAIRS) {
  const hits = gate.checkText(newS);
  if (hits.length) { gateBad++; console.error('新句不过闸 [' + hits.join('|') + '] ' + newS); }
}
if (gateBad) { console.error(gateBad + ' 条新句不过闸，中止'); process.exit(1); }

/* ---- 突变验证：旧坏句必须被闸拦住 ---- */
const mustCatch = ['还剩3天，不办就要超期了', '进行5次比对操作', '{n}次检查需穿插进行', '业务处理需不间断', '完成3项任务', '核查3项'];
for (const t of mustCatch) {
  if (!gate.checkText(t).length) { console.error('突变验证失败（闸未拦住）：' + t); process.exit(1); }
}
const mustPass = ['答复时限只剩3个工作日，{person}的催办单已经压到案头', '核对3份材料台账', '时限只剩5个工作日'];
for (const t of mustPass) {
  if (gate.checkText(t).length) { console.error('突变验证失败（误伤好句）：' + t + ' -> ' + gate.checkText(t).join('|')); process.exit(1); }
}

fs.writeFileSync(FILE, patched);
console.log('替换 ' + PAIRS.length + ' 条，闸门验证通过，已写回 ' + FILE);
