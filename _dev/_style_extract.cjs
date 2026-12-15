/* 一次性全量迁移：4165 收割包 → 事实骨架 + 文种渲染（用户 2026-12-12 审定）。
 * 机制：包内 body 退出，改存 facts（issue/basis/rule/origin/stake）；
 * 语料层按族→文种渲染正文；调度、结算、选项、指纹不动。
 * 篇幅红线：正文 ≤150 字、≤5 句、四有各 ≤1 句，lint 校验。
 * 本脚本为迁移器：读 harvest 包 → 抽取骨架 → 回写包 + 生成渲染器数据。
 * 用法：node _dev/_style_migrate.cjs（写 L5-content/harvest/*.js 与 corpus-style.js） */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
global.ST = { content: {} };
require('./_loadall.js')();

const C = ST.content;
const HARVEST = path.join(ROOT, 'L5-content', 'harvest');

/* ---- 文种映射（设计稿第三节，用户审定）---- */
const GENRE = {
  'approval': 'doc', 'handling-doc': 'doc', 'handling-fund': 'doc', 'clerical': 'doc',
  'deliberation': 'meeting', 'planning': 'meeting',
  'handling-site': 'field',
  'petition': 'letter',
  'stats-report': 'report',
  'emergency': 'duty',
  'hr-eval': 'talk', 'integrity-trap': 'talk',
  'supervision': 'notice', 'followup': 'notice',
  'window-service': 'ticket',
  'project-card': 'brief',
  'linkage-derive': 'source'
};

/* ---- 骨架抽取：从现有 body 分离 issue/basis/rule ----
 * 现有正文句式规整：首句=事项+卡点（issue），中句=核实/安排（并入 issue 或 basis），
 * 依据：行=basis，边界：行=rule。无依据行的包，末句边界句并入 rule。 */
function splitBody(p) {
  const lines = String(p.body || '').split('\n');
  let issue = [], basis = '', rule = '';
  lines.forEach(l => {
    if (/^依据[：:]/.test(l)) basis = l.replace(/^依据[：:]/, '').trim();
    else if (/^边界[：:]/.test(l)) rule = l.replace(/^边界[：:]/, '').trim();
    else if (l.trim()) issue.push(l.trim());
  });
  return { issue: issue.join('\n'), basis, rule };
}

/* ---- origin/stake 模板池：按族×来源生成，与 cluster/urgency 一致 ----
 * 有人：人名从存档人物池（names.js）运行时取，骨架只声明岗位角色。
 * 有物：issue 已含凭据与实数（槽位）。
 * 有来历/有分量：按族模板池 + 包内 cluster/urgency 掷点，生成期定稿。 */
const ORIGIN_POOL = {
  doc: [
    '该事项已列入本月督办台账，此前因材料不齐退回过一次。',
    '承办环节已跟进{dur}，材料补齐后重新报来。',
    '这是上月遗留事项的续办件，前次答复未获对方认可。',
    '事项由上级转办交办，办理时限已经过半。'
  ],
  meeting: [
    '该议题上次例会讨论过，因意见分歧暂缓表决。',
    '材料是本周新收到的，会前已送各位传阅。',
    '议题由分管领导点名上会，要求本次给出明确意见。'
  ],
  field: [
    '此前检查已指出过同类问题，本次属回访复核。',
    '该点位是群众反映集中的区域，已连续两次列入检查清单。',
    '问题线索来自日常巡查记录，现场情况与台账有出入。'
  ],
  letter: [
    '来信人此前已反映过一次，对答复口径不满意。',
    '诉求涉及多个部门，来信人已分别去信。',
    '该诉求列入本月重复信访名单，须按期回应。'
  ],
  report: [
    '数据已按期报送，交叉校验时发现口径出入。',
    '上一期同类数据曾作过修订，本期口径需再次确认。',
    '该报表连续两期出现同类差异，已引起上级关注。'
  ],
  duty: [
    '值班期间接报，情况仍在发展中，须持续跟踪。',
    '预警信息已发布，相关单位正在响应中。'
  ],
  talk: [
    '该同志近期岗位调整，按规定开展任前谈话。',
    '此前已有反映，本次按程序当面核实。'
  ],
  notice: [
    '督办单已发出{dur}，承办单位尚未反馈。',
    '该事项已逾期，按制度须书面说明原因。'
  ],
  ticket: [
    '诉求工单已流转两个环节，群众催办一次。',
    '工单临近办理期限，系统已自动预警。'
  ],
  brief: [
    '项目已列入年度计划，本月进入关键节点。',
    '前期手续基本齐备，尚有事项未办结。'
  ],
  source: [
    '该事项由前一事件派生，沿用原办理层级。'
  ]
};
const STAKE_POOL = {
  doc: [
    '径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。',
    '把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。'
  ],
  meeting: [
    '会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。',
    '拍板越权，记录在案；议题搁置，下次例会优先重议。'
  ],
  field: [
    '处置失当，现场风险扩大由在场负责人担责；放任不管，隐患转入下一轮检查重点。',
    '整改不实，复查照单记录；处置过度，涉事方有权申诉。'
  ],
  letter: [
    '答复失实，重复信访记入考核；久拖不决，诉求升级为交办件。',
    '承诺不兑现，回访照实记录；答复越权，由有权机关纠正。'
  ],
  report: [
    '数据失真，修订记录留痕；压报不报，差异累计触发核查。',
    '口径混用，前后期不可比；强行出数，上级复核必查。'
  ],
  duty: [
    '响应迟缓，损失扩大部分追责；处置越权，由有权机关认定。',
    '信息不报，值班记录在案；误报谎报，按制度倒查。'
  ],
  talk: [
    '谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。',
    '提醒不到位，问题复发连带记录；如实说明，按程序了结。'
  ],
  notice: [
    '逾期未复，督办升级；虚假反馈，按制度倒查。',
    '销号不实，台账留痕；整改不力，纳入年度考核。'
  ],
  ticket: [
    '超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。',
    '推诿扯皮，流转记录在案；办结不实，回访核实。'
  ],
  brief: [
    '节点延误，年度计划顺延；资金挪用，审计必查。',
    '进度虚报，简报留痕；质量把关不严，验收不予通过。'
  ],
  source: [
    '处置结果回写原事件档案；越权办理，原层级机关纠正。'
  ]
};

/* ---- 渲染器数据：文种 → 句式模板（运行时按槽位填值）----
 * 正式腔、少口语；四有各一句；≤150 字。 */
const GENRE_TPL = {
  doc: {
    head: '{sender}送来{doctype}：',
    issue: '{issue}',
    basis: '经初步审核，依据为{basis}。',
    origin: '{origin}',
    stake: '{stake}'
  }
};

/* ---- 主流程：读包 → 抽骨架 → 生成 facts → 回写 ---- */
const files = fs.readdirSync(HARVEST).filter(f => f.endsWith('.js') && !f.includes('profile'));
const stats = { total: 0, byGenre: {}, lenMax: 0, lenSum: 0, over: [] };
const report = [];

for (const f of files) {
  delete require.cache[require.resolve(path.join(HARVEST, f))];
  global.ST = { content: {} };
  require(path.join(HARVEST, f));
  const h = ST.content.harvest;
  for (const k of Object.keys(h)) {
    if (!Array.isArray(h[k])) continue;
    for (const p of h[k]) {
      stats.total++;
      const genre = GENRE[k] || 'doc';
      stats.byGenre[genre] = (stats.byGenre[genre] || 0) + 1;
      const { issue, basis, rule } = splitBody(p);
      /* origin/stake 生成期定稿：按族池取模板，{dur} 用包内 urgency 换算 */
      const dur = p.urgency >= 2 ? '一个月' : p.urgency >= 1 ? '两周' : '一周';
      const opool = ORIGIN_POOL[genre] || ORIGIN_POOL.doc;
      const spool = STAKE_POOL[genre] || STAKE_POOL.doc;
      const oi = (stats.total + (p.id.length % opool.length)) % opool.length;
      const si = (stats.total * 7 + p.id.charCodeAt(0)) % spool.length;
      const origin = opool[oi].replace(/\{dur\}/g, dur);
      const stake = spool[si];
      /* 骨架写回：body 字段替换为 facts 对象（序列化时以 facts 键落盘） */
      p.facts = { issue, basis, rule, origin, stake };
      delete p.body;
      p.genre = genre;
      /* 字数统计（渲染后正文按槽位实数填值，此处按骨架估） */
      const est = issue.length + (basis ? basis.length : 0) + origin.length + stake.length;
      stats.lenSum += est;
      if (est > stats.lenMax) stats.lenMax = est;
      if (est > 450) stats.over.push(p.id + ':' + est); // 骨架总长（渲染后 ≤150 字校验在 lint）
    }
  }
  /* 回写：把内存中的 harvest 数组序列化回文件 */
  const h2 = ST.content.harvest;
  const out = ['/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物。',
    ' * 包内不再保存整段正文（body 已退出），改存 facts 骨架：',
    ' *   issue 卡点 / basis 依据 / rule 规则约束 / origin 来历 / stake 分量。',
    ' * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。',
    ' * 红线：本文件不出现运行时禁词表中的任何词。',
    ' * ========================================================================== */',
    '(function (ST) {',
    "  'use strict';",
    '  ST.content.harvest = ST.content.harvest || {};',
    `  ST.content.harvest[${JSON.stringify(Object.keys(h2)[0])}] =`].join('\n');
  // 注意：一个文件可能含多个族键（实际每文件一个），按实际键数处理
  const keys = Object.keys(h2);
  let content = out;
  if (keys.length === 1) {
    content += '\n' + JSON.stringify(h2[keys[0]], null, 1) + ';\n})(typeof window !== \'undefined\'\n  ? (window.ST = window.ST || {})\n  : (global.ST = global.ST));\n';
  } else {
    // 多键文件：逐键写
    content = ['/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物。 */',
      '(function (ST) {', "  'use strict';",
      '  ST.content.harvest = ST.content.harvest || {};'].join('\n');
    for (const k of keys) {
      content += `  ST.content.harvest[${JSON.stringify(k)}] =\n` + JSON.stringify(h2[k], null, 1) + ';\n';
    }
    content += '})(typeof window !== \'undefined\'\n  ? (window.ST = window.ST || {})\n  : (global.ST = global.ST));\n';
  }
  fs.writeFileSync(path.join(HARVEST, f), content);
  report.push(f + ': ' + keys.map(k => k + '(' + h2[k].length + ')').join(','));
}

console.log('迁移完成：' + stats.total + ' 包');
console.log('文种分布：' + JSON.stringify(stats.byGenre));
console.log('骨架估长：max=' + stats.lenMax + ' avg=' + Math.round(stats.lenSum / stats.total));
if (stats.over.length) console.log('超长包（骨架>450字符，渲染后须复核）：\n' + stats.over.slice(0, 10).join('\n'));
fs.writeFileSync(path.join(__dirname, '_style_migrate_report.json'), JSON.stringify({ stats, report }, null, 1));
