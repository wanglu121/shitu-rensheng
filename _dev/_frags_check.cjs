/* llm-frags.js 片段池全量体检（同一套标准） */
'use strict';
const fs = require('fs');
const path = require('path');
global.ST = { content: { corpus: {} } };
eval(fs.readFileSync(path.join(__dirname, '../L5-content/llm-frags.js'), 'utf8'));
const F = global.ST.content.corpus.llmFrags;

const SKELETON = [
  { id: 'tail_overdue', re: /还剩\{?d?\}?天|不办就要超期|就要超期[了吗]|逾期不办/, label: '万能超期尾巴' },
  { id: 'ci_shu_caozuo', re: /进行\d+次.{0,10}操作|进行若干次.{0,8}操作/, label: '进行X次X操作' },
  { id: 'bu_jian_duan', re: /需不间断|不间断(进行|地)?(开展|推进|实施)/, label: '需不间断' },
  { id: 'xu_cha_ruan', re: /需穿插|穿插(进行|开展)/, label: '需穿插' },
  { id: 'yewu_xu', re: /业务处理需|办理业务需/, label: '业务处理需X' },
  { id: 'kongfan_jiaqiang', re: /加强(日常|各项)?管理(工作)?(，|。|$)|提高(工作|管理)水平/, label: '空泛加强管理' },
  { id: 'jinyibu', re: /进一步(加强|推进|落实|完善)(?!具体)/, label: '进一步加强X' },
  { id: 'duo_cha', re: /多(查|看|问|跑)一些/, label: '多查一些X' },
];
const CONCRETE = /(材料|台账|凭证|名单|名册|账户|帐户|申请|申请人|报表|档案|资金|款项|经费|项目|企业|单位|人员|干部|群众|村民|居民|商户|场所|设备|设施|车辆|文件|报告|方案|合同|票据|发票|证照|许可|审批|案件|线索|投诉|信访|批次|指标|地块|房屋|楼栋|道路|管网|水厂|水表|学校|医院|床位|学生|老人|儿童|低保|补贴|补助|工资|社保|医保|田|亩|吨|公里|千瓦|万元|元)/;
const GENERIC_AFTER_NUM = /^(任务|工作|事项|事宜|业务|情况|问题|内容|要求|事务|环节|方面|领域)/;
function numNoEntity(text) {
  const hits = [];
  const re = /\d+(?:\.\d+)?(?:份|项|次|个|批|条|名|户|起|件)/g;
  let m;
  while ((m = re.exec(text))) {
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 6);
    if (CONCRETE.test(after)) continue;
    if (GENERIC_AFTER_NUM.test(after)) { hits.push(m[0] + after.slice(0, 4)); continue; }
    if (/^(，|。|、|的|之|并|再|后|前|内|以上|左右)/.test(after) || after === '') { hits.push(m[0] + '(悬空)'); continue; }
    if (/^(处理|完成|推进|落实|核查|检查|办理|整改|督促|复核|审批|走访|排查|销号|办结)/.test(after)) { hits.push(m[0] + after.slice(0, 4)); continue; }
  }
  return hits;
}

const out = { pools: {} };
for (const [pool, map] of Object.entries(F)) {
  const stat = { keys: 0, texts: 0, bad: [], byRule: {} };
  for (const [k, arr] of Object.entries(map)) {
    if (!Array.isArray(arr)) continue;
    stat.keys++;
    for (const t of arr) {
      if (typeof t !== 'string') continue;
      stat.texts++;
      const reasons = [];
      for (const r of SKELETON) if (r.re.test(t)) { reasons.push(r.id); stat.byRule[r.id] = (stat.byRule[r.id] || 0) + 1; }
      const nh = numNoEntity(t);
      if (nh.length) { reasons.push('num:' + nh.join(',')); stat.byRule.numNoEntity = (stat.byRule.numNoEntity || 0) + 1; }
      if (reasons.length && stat.bad.length < 300) stat.bad.push({ k, t, reasons });
    }
  }
  out.pools[pool] = stat;
  console.log(`\n== ${pool} == 键${stat.keys} 文本${stat.texts} 命中${stat.bad.length}`);
  console.log('  规则分布:', JSON.stringify(stat.byRule));
}
fs.writeFileSync(path.join(__dirname, '_frags_check_report.json'), JSON.stringify(out, null, 1));
