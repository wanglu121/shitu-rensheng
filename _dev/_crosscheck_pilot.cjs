'use strict';
/* ============================================================================
 * _dev/_crosscheck_pilot.cjs —— 试点批次交叉核（模型3 agnes，2026-12-14）
 * 首次落库前抽检纪律：把试点生成的选项交由独立模型核验
 *   1) 处置性质逐位一致  2) 层级视角正确  3) 场景贴合  4) 红线词
 * 只读不写，输出核验结论。
 * ========================================================================== */
const path = require('path');
const load = require('./_loadbrowser.js');
const LLM = require('./_band_llm.js');

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST, C = ST.content;

/* 试点生成的两批样本（来自 --pilot 运行输出，人工转录） */
const SAMPLES = {
  'gov.M6.relief_accounts': {
    county: ['核对资格机关名册、支付指标和收款凭证，核准合规支付后逐笔复盘',
      '单列暂停重复账户，先付完全核实的批次，向其余申请人说明延期和复核期限',
      '将批次、重复账户和资格材料送财政支付主管复核，保留原申请名册',
      '要求按整表全额拨付，将账户差异挪到月底再处理，并报本期全额到账'],
    city: ['组织专项抽查组，比对资格名册与收款凭证，逐笔核实后形成差异清单',
      '对已核实批次先行拨付，重复账户挂账待查，同步通知申请人延期说明',
      '将完整材料包提交财政支付主管部门复审，附差异分析报告',
      '指令按总额拨付，要求经办人补做台账平账处理，月底前完成差异冲销'],
    province: ['调取省级支付系统日志与凭证影像，交叉比对资格库与收款记录，逐笔确认合规性',
      '对无争议批次先行结算，重复账户冻结并启动专项核查程序',
      '将事项材料及差异说明报送省级财政支付监管机构复核，保留原始名册',
      '要求按申报总额拨付，安排基层经办人补录调整凭证，月底前完成账目闭环'],
    central: ['依据中央财政支付制度，调取资格库、指标文件与收款凭证三重数据源进行一致性校验',
      '对已核批次先行支付，重复账户纳入异常监控名单，启动跨部门复核机制',
      '将全套材料及差异分析报告报送中央财政支付监管中心复审，保留原始申请档案',
      '要求按总额拨付，指令地方补做账务调整，月底前提交差异处理说明']
  },
  'gov.M6.public_service': {
    county: ['核实补件规则与人工接件流程，逐项比对故障日志并现场回访整改',
      '先启用人工接件与超期复核机制，分批次修复系统页面并承担增量工作',
      '将退件日志与申请材料提交主管服务机关复核，暂留临时办理通道',
      '要求客服屏蔽投诉留言，沿用旧话术答复并将异常地区标为正常办结'],
    city: ['组织对恢复补件、人工接件及超期重计时规则的专项核查，抽查各地整改实绩',
      '部署分阶段上线人工接件与超期复核功能，协调系统页面分批修复并评估负载',
      '将退件日志与申请材料汇总报市级主管机关审阅，同步开通临时办理入口',
      '指令客服端隐藏投诉记录，继续使用原话术回应，并将问题地区纳入正常办结统计'],
    province: ['督促各地核实补件与人工接件执行情况，抽查系统日志与回访记录并通报',
      '指导市级分步实施人工接件与超期复核，统筹系统页面修复进度与风险评估',
      '将退件日志与申请材料报送省级主管机关复核，保留临时办理通道至验收',
      '要求下级隐瞒投诉数据，沿用既有答复口径，并将未达标地区上报为已完成'],
    central: ['制定补件、人工接件与超期计时的统一核实标准，指导省级开展日志比对与整改复查',
      '推动分步落实人工接件与超期复核机制，统筹系统页面修复的全国部署与兼容性',
      '将退件日志与申请材料提交中央主管机关审阅，暂设临时办理入口并纳入监管',
      '要求地方屏蔽投诉信息，延续旧有答复模式，并将异常办结数据上报为正常']
  }
};

const BAND_GUIDE = {
  town: '乡镇层：重执行细节——亲自安排人手、跑现场核具体情况、对上请示等待',
  county: '县级：基准口径，贴近原文的承办与把关视角',
  city: '市级：重部署抽查——对县区安排调度部署、组织抽查核验、听汇报',
  province: '省级：重督导——对市县督促指导、通报调度、审阅面上报告、抽查复核',
  central: '中央：重制度把关——制度机制与政策口径、对省级的指导把关、审阅面上情况'
};

async function main() {
  const blocks = [];
  for (const [id, per] of Object.entries(SAMPLES)) {
    const t = C.templates.find(x => x.id === id);
    if (!t) { console.error('找不到模板 ' + id); process.exit(1); }
    const issue = (t.facts && t.facts.issue) || '';
    let s = '【' + id + '】卡点：' + issue + '\n原选项（县级口径）：\n' +
      t.opts.map((o, i) => i + '=' + o.text).join('\n') + '\n生成结果：';
    for (const b of Object.keys(per)) {
      s += '\n[' + b + '] ' + per[b].map((x, i) => i + '=' + x).join(' | ');
    }
    blocks.push(s);
  }
  const prompt = [
    '你是审稿员。下面是架空官场模拟游戏里按层级改写的事件选项，请逐卡逐档核验：',
    '1) 四条选项的处置性质是否逐位保持：0=核实办成、1=折中分步、2=程序报审、3=违规强推；',
    '2) 层级视角是否正确（口径：' + Object.keys(BAND_GUIDE).map(b => b + '：' + BAND_GUIDE[b]).join('；') + '）；',
    '3) 是否贴合卡点（不空泛）；4) 是否出现现实机构名或「党」等字样。',
    '只输出 JSON：{"卡id": {"<band>": {"verdict": "pass|warn|fail", "note": "一句话理由"}}}，整体没问题就 pass。',
    '',
    blocks.join('\n\n')
  ].join('\n');
  const res = await LLM.chat([{ role: 'user', content: prompt }], { maxTokens: 4000, startOffset: 2, verbose: true });
  console.log('（交叉核模型：' + res.model + '）');
  const data = LLM.extractJson(res.text);
  let bad = 0;
  for (const [id, per] of Object.entries(data)) {
    for (const [b, v] of Object.entries(per)) {
      const mark = v.verdict === 'pass' ? 'PASS' : (v.verdict === 'warn' ? 'WARN' : 'FAIL');
      if (mark !== 'PASS') bad++;
      console.log('[' + mark + '] ' + id + ' ' + b + ' —— ' + (v.note || ''));
    }
  }
  console.log(bad === 0 ? '交叉核结论：全部通过' : '交叉核结论：' + bad + ' 项需复核');
}
main().catch(e => { console.error(e); process.exit(1); });
