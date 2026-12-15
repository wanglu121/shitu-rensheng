/* 语料具体性全量体检：句式骨架 / 数字无实体 / 卡内重复
 * 用法: node _dev/_corpus_check.cjs
 * 输出: _dev/_corpus_check_report.json + 控制台摘要
 */
'use strict';
const fs = require('fs');
const path = require('path');

global.ST = { content: {} };
eval(fs.readFileSync(path.join(__dirname, '../L5-content/band-layer.js'), 'utf8'));
const bl = global.ST.content.bandLayer;

/* ---------- 规则 1：句式骨架（万能模板腔） ---------- */
const SKELETON = [
  { id: 'tail_overdue', re: /还剩\d+天|不办就要超期|就要超期[了嗎]|逾期不办/, label: '万能超期尾巴' },
  { id: 'ci_shu_caozuo', re: /进行\d+次.{0,10}操作|进行若干次.{0,8}操作/, label: '进行X次X操作' },
  { id: 'bu_jian_duan', re: /需不间断|不间断(进行|地)?(开展|推进|实施)/, label: '需不间断' },
  { id: 'xu_cha_ruan', re: /需穿插|穿插(进行|开展)/, label: '需穿插' },
  { id: 'yewu_xu', re: /业务处理需|办理业务需/, label: '业务处理需X' },
  { id: 'kongfan_jiaqiang', re: /加强(日常|各项)?管理(工作)?(，|。|$)|提高(工作|管理)水平/, label: '空泛加强管理' },
  { id: 'jinyibu', re: /进一步(加强|推进|落实|完善)(?!具体)/, label: '进一步加强X' },
  { id: 'duo_cha', re: /多(查|看|问|跑)一些/, label: '多查一些X' },
];

/* ---------- 规则 2：数字无实体 ---------- */
const CONCRETE = /(材料|台账|凭证|名单|名册|账户|帐户|申请|申请人|报表|档案|资金|款项|经费|项目|企业|单位|人员|干部|群众|村民|居民|商户|场所|设备|设施|车辆|文件|报告|方案|合同|票据|发票|证照|许可|审批|案件|线索|投诉|信访|批次|指标|地块|房屋|楼栋|道路|管网|水厂|水表|学校|医院|床位|学生|老人|儿童|低保|补贴|补助|工资|社保|医保|田|亩|吨|公里|千瓦|万元|元)/;
const GENERIC_AFTER_NUM = /^(任务|工作|事项|事宜|业务|情况|问题|内容|要求|事宜|事务|环节|方面|领域)/;
function numNoEntity(text) {
  const hits = [];
  const re = /\d+(?:\.\d+)?(?:份|项|次|个|批|条|名|户|起|件)/g;
  let m;
  while ((m = re.exec(text))) {
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 6);
    if (CONCRETE.test(after)) continue;          // 数字挂了实体
    if (GENERIC_AFTER_NUM.test(after)) { hits.push(m[0] + after.slice(0, 4)); continue; }
    // 数字后紧跟动词/标点（无宾语）也算无实体
    if (/^(，|。|、|的|之|并|再|后|前|内|以上|左右)/.test(after) || after === '') { hits.push(m[0] + '(悬空)'); continue; }
    if (/^(处理|完成|推进|落实|核查|检查|办理|整改|督促|复核|审批|走访|排查|销号|办结)/.test(after)) { hits.push(m[0] + after.slice(0, 4)); continue; }
  }
  return hits;
}

/* ---------- 规则 3：同卡内重复（≥8 字公共子串出现在 ≥2 条选项） ---------- */
function cardDupes(opts) {
  const hits = [];
  for (let i = 0; i < opts.length; i++) {
    for (let j = i + 1; j < opts.length; j++) {
      const a = opts[i], b = opts[j];
      let best = '';
      for (let p = 0; p + 8 <= a.length; p++) {
        const sub = a.slice(p, p + 8);
        if (b.includes(sub) && sub.length > best.length) best = sub;
      }
      if (best) hits.push({ pair: [i, j], sub: best });
    }
  }
  return hits;
}

/* ---------- 主扫描 ---------- */
function scan(corpus, label) {
  const stats = {
    label, totalKeys: 0, totalTexts: 0,
    badKeys: 0, badTexts: 0,
    skeleton: {}, numNoEntity: 0, cardDupes: 0,
    samples: [],
  };
  for (const [key, arr] of Object.entries(corpus)) {
    if (!Array.isArray(arr)) continue;
    stats.totalKeys++;
    let keyBad = false;
    const keyReasons = [];
    for (const t of arr) {
      if (typeof t !== 'string') continue;
      stats.totalTexts++;
      let textBad = false;
      for (const r of SKELETON) {
        if (r.re.test(t)) {
          stats.skeleton[r.id] = (stats.skeleton[r.id] || 0) + 1;
          keyReasons.push({ type: 'skeleton', id: r.id, text: t });
          textBad = true;
        }
      }
      const nh = numNoEntity(t);
      if (nh.length) {
        stats.numNoEntity++;
        keyReasons.push({ type: 'numNoEntity', hits: nh, text: t });
        textBad = true;
      }
      if (textBad) stats.badTexts++;
    }
    const dups = cardDupes(arr);
    if (dups.length) {
      stats.cardDupes++;
      keyReasons.push({ type: 'cardDupes', dups });
    }
    if (keyReasons.length) {
      stats.badKeys++;
      if (stats.samples.length < 400) stats.samples.push({ key, reasons: keyReasons });
    }
  }
  return stats;
}

const rep = {
  time: new Date().toISOString(),
  opts: scan(bl.opts, '选项层'),
  bodyFrag: scan(bl.bodyFrag, '卡点句层'),
};
fs.writeFileSync(path.join(__dirname, '_corpus_check_report.json'), JSON.stringify(rep, null, 1));

for (const s of [rep.opts, rep.bodyFrag]) {
  console.log(`\n===== ${s.label} =====`);
  console.log(`键数 ${s.totalKeys}，文本 ${s.totalTexts}，不合格键 ${s.badKeys} (${(s.badKeys / s.totalKeys * 100).toFixed(1)}%)，不合格文本 ${s.badTexts} (${(s.badTexts / s.totalTexts * 100).toFixed(1)}%)`);
  console.log('句式骨架命中:', JSON.stringify(s.skeleton));
  console.log(`数字无实体文本 ${s.numNoEntity}，卡内重复键 ${s.cardDupes}`);
}
