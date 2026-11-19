'use strict';
/* 一次性迁移（2026-11-20）：给 gen-edu.js 存量模板的 subject 槽注入教育线专属词表。
 * 背景：edu 线注册簇是 livelihood（无 edu 专属簇），subject 从民生簇池抽词，
 * 教育局长会收到「医保基金使用摸底表」「退役报到摸底表」——跨线词错配。
 * 生成端 gen-batch.js 已加 LINE_SUBJECT_WORDS 兜底（两头都动）；
 * 本脚本负责把已生成的存量 gen-edu.js 同步注入，避免重跑生成器才能生效。 */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const WORDS = ['义务教育经费保障', '校舍安全改造', '学生营养改善计划', '教师编制核定',
  '校外培训机构监管', '学生资助资金发放', '校园食品安全检查', '义务教育优质均衡',
  '学前教育普及普惠', '职业教育产教融合', '学校体育场馆开放', '中小学生研学实践',
  '控辍保学台账', '校园安全防线', '教育信息化装备', '民办学校规范管理',
  '教师减负清单', '学生心理健康教育', '乡村小规模学校', '招生计划编制'];
/* dept 槽专属词表：只给「下级报数/整改初稿」语境的模板注入；
 * E2.c（上会材料缺他部门部分）是跨部门协作，保留外部部门池不动。 */
const DEPT_WORDS = ['城关镇中心学校', '各乡镇学区', '县直各学校', '局属各股室',
  '教师发展中心', '青少年校外活动中心', '各初级中学', '各乡镇中心小学'];
const DEPT_TPL = { 'edu.C1.c': 1, 'edu.C7.b': 1, 'edu.D6.c': 1, 'edu.C1.d': 1 };

const p = path.join(ROOT, 'L5-content', 'lines', 'gen-edu.js');
const src = fs.readFileSync(p, 'utf8');
const captured = [];
const fakeST = { content: { addTemplates: function (list) { captured.push.apply(captured, list); } } };
const realST = global.ST;
global.window = global;
global.ST = fakeST;
try { new Function(src)(); } catch (e) { console.error('读取 gen-edu.js 失败：' + e.message); process.exit(1); }
global.ST = realST;

let n = 0, dn = 0;
captured.forEach(t => {
  if (t.slots && t.slots.subject && t.slots.subject.kind === 'word' && !(t.slots.subject.words && t.slots.subject.words.length)) {
    t.slots.subject.words = WORDS.slice();
    n++;
  }
  if (DEPT_TPL[t.id] && t.slots && t.slots.dept && t.slots.dept.kind === 'dept') {
    t.slots.dept.words = DEPT_WORDS.slice();
    dn++;
  }
});

const L = [];
L.push('/* ============================================================================');
L.push(' * L5-content/lines/gen-edu.js —— 4:1:1:2 配平生成模板（' + captured.length + ' 张）');
L.push(' * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。');
L.push(' * 2026-11-20 经 _dev/fix-line-words.js 注入教育线专属 subject 词表。');
L.push(' * ========================================================================== */');
L.push('(function (ST) {');
L.push("  'use strict';");
L.push('  ST.content.addTemplates([');
captured.forEach((t, i) => {
  L.push('    ' + JSON.stringify(t, null, 2).replace(/\n/g, '\n    ') + (i < captured.length - 1 ? ',' : ''));
});
L.push("  ], 'edu');");
L.push("})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));");
fs.writeFileSync(p, L.join('\n') + '\n');
console.log('gen-edu.js：' + captured.length + ' 张，注入 subject 词表 ' + n + ' 张、dept 词表 ' + dn + ' 张。');
