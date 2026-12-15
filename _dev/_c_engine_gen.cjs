/* C 工程（补课方案·工程 C）：10 个高频部门间接口衍生事务模板。
 * 做法：按三定口径挖接口——A 部门立项/经办事项拖延恶化后，B 部门口径的
 * 衍生件落到 A 线玩家案头（引擎派生通道投给原事件同线玩家，接口部门
 * 以函件/督办/停拨形态进入正文）。
 * 三处同步（缺一即装配失败）：
 *   ① L5-content/harvest/linkage-derive.js 追加包（骨架 facts，无内联
 *      bandScenes——语料层按 firstTable 重建场景，包内场景字段已不被读取）；
 *   ② L5-content/event-type-map.js "linkage-derive" id 列表；
 *   ③ L5-content/corpus-style.js firstTable 首句×档位（恒等改写，与
 *      drv2.E4.a 同口径）+ unitSet（sceneScale=unit）。
 * 权责边界进 facts.rule（备查口径）；条线报送关系写进 issue/边界句。
 * 用法：node _dev/_c_engine_gen.cjs（幂等：重复运行前先查重）。 */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

/* ---- 10 个接口模板（A=ownerLine 原发条线，B=接口部门）----
 * 簇取原发条线主簇（同簇收窄后仍在本模板池）；来源按事项性质：
 * 立项/资金/审批类 own，民生诉求类 people。 */
const T = [
  { // ① 发改→财政：立项批文拖延，资金计划停摆
    id: 'drv3.C4.a', ownerLine: 'dev', cluster: 'tech', source: 'own',
    slots: { project: { kind: 'project' }, money: { kind: 'money' } },
    title: '{project}的资金计划因批文拖延需要重新申报',
    issue: '{project}的立项批文久拖未下达，{money}的资金计划无法启动，财政部门来函限期重新申报，逾期额度另行安排。',
    basis: '立项批文办理记录、资金申报口径与年度投资计划。',
    rule: '批文权限在发展改革口径，拨付进度在财政口径；接口事项以函件往来衔接，不得以催办代替审批，不得越权安排资金。',
    opts: [
      '核清批文卡在哪个环节，按申报口径重新报送并附进度说明',
      '先报已具备条件的部分，其余待批文齐备再报',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '先开工后补手续，把批文拖延写成财政部门压件'
    ],
    overreach: true
  },
  { // ② 政府综合→发改：重点民生事项拖延，发改督办
    id: 'drv3.D4.a', ownerLine: 'gov', cluster: 'agri_water', source: 'people',
    slots: { project: { kind: 'project' }, days: { kind: 'days' } },
    title: '{project}拖未开工，督办通知要求限期报送计划',
    issue: '{project}列入重点民生清单后久拖未动，发展改革部门下达督办通知，要求{days}内报送进度安排和责任分工。',
    basis: '督办单、民生事项清单与前期安排记录。',
    rule: '督办由发展改革口径发起、本口径按条线报送；报送内容以核实为准，不得以文件来回代替实际进度。',
    opts: [
      '对照督办单逐项核清卡点，按时报送进度安排和责任分工',
      '先报已明确的部分，卡点问题另附说明请求衔接',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把进度写成已经开工，先应付这轮督办'
    ]
  },
  { // ③ 教育→住建：校舍改造拖延，施工许可过期被叫停
    id: 'drv3.E4.a', ownerLine: 'edu', cluster: 'livelihood', source: 'people',
    slots: { project: { kind: 'project' } },
    title: '{project}的施工许可过期，住建部门叫停待整',
    issue: '{project}久拖未开工，施工许可已过有效期，住建部门函告停止施工，要求重新报建并补齐要件。',
    basis: '施工许可、报建要件与停工通知。',
    rule: '许可与报建在住建口径，办学与安全巡查在教育口径；停工期间看护由本口径负责，不得未报先建。',
    opts: [
      '核清许可过期原因，按报建口径重新申报并安排停工期间的安全巡查',
      '先补齐已明确的要件，争议部分报请负责人协调',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '让施工队先干着，把许可过期写成住建部门未及时告知'
    ],
    overreach: true
  },
  { // ④ 交通→财政：公路配套资金未落实，额度核减排队
    id: 'drv3.M4.a', ownerLine: 'transport', cluster: 'transport', source: 'own',
    slots: { money: { kind: 'money' } },
    title: '农村公路配套资金未落实，{money}额度被核减排队',
    issue: '农村公路项目配套资金久未落实，财政部门来函将{money}年度额度核减调出，要求重新排队申报并说明原因。',
    basis: '配套资金安排、项目排序与核减函件。',
    rule: '额度分配在财政口径，项目排序申报在交通口径；重新申报按年度盘子排队，不得拆借挪用其他科目垫付。',
    opts: [
      '核清资金缺口和项目排序，按申报口径重新报送并附配套方案',
      '先报条件成熟路段，其余纳入下一年度盘子',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '虚报配套资金到位，把缺口写成已安排'
    ]
  },
  { // ⑤ 水利→应急：河道治理拖延，汛期清障限令
    id: 'drv3.C5.a', ownerLine: 'water', cluster: 'agri_water', source: 'people',
    slots: { days: { kind: 'days' } },
    title: '河道治理段清障拖未完成，应急部门要求限期度汛',
    issue: '河道治理段清障久拖未完成，汛期临近，应急管理部门按预案口径要求{days}内完成清障并报送度汛方案。',
    basis: '治理段进度台账、度汛预案与清障要求。',
    rule: '度汛调度在应急口径，治理段实施在水利口径；清障进度按条线报送，不得以汛期未到为由继续搁置。',
    opts: [
      '组织清障收尾，按度汛口径报送方案并留检查记录',
      '先完成主河道段清障，支流段列入下一批',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把清障台账写成已完成，检查组来了再临时补'
    ]
  },
  { // ⑥ 民政→审计：救助资金滞留，审计调阅台账
    id: 'drv3.D5.a', ownerLine: 'mca', cluster: 'livelihood', source: 'people',
    slots: { money: { kind: 'money' } },
    title: '救助资金发放积压，审计调阅{money}台账',
    issue: '救助资金发放积压数月，审计部门调阅{money}发放台账，要求说明滞留原因和补发安排。',
    basis: '发放台账、滞留名单与补发安排。',
    rule: '资金审计在审计口径，名单核定与发放在本口径；说明以台账实数为准，不得先改账再应付调阅。',
    opts: [
      '逐户核清滞留名单和原因，报送补发安排和时限',
      '先补发已核清的名单，存疑户另册说明',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把台账改成已发放，把滞留写成系统故障'
    ]
  },
  { // ⑦ 卫生健康→财政：设备采购拖延，专项资金停拨
    id: 'drv3.E5.a', ownerLine: 'health', cluster: 'livelihood', source: 'own',
    slots: { money: { kind: 'money' } },
    title: '基层诊疗设备采购拖延，{money}专项资金停拨',
    issue: '基层诊疗设备采购久拖未完成，财政部门暂停{money}专项资金拨付，要求重新申报绩效目标。',
    basis: '采购进度、绩效目标申报与停拨通知。',
    rule: '资金拨付与绩效评价在财政口径，采购实施在本口径；重新申报按绩效口径填报，不得挪用资金先垫其他开支。',
    opts: [
      '核清采购卡点，按绩效口径重新申报并明确到货时限',
      '先完成已到货部分验收，其余调整采购方式报审',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把设备写成已采购，验收材料回头再补'
    ]
  },
  { // ⑧ 农业农村→自然资源：高标准农田拖延，占补指标冻结
    id: 'drv3.M5.a', ownerLine: 'agri', cluster: 'agri_water', source: 'own',
    slots: { project: { kind: 'project' } },
    title: '{project}地块未按期落地，占补指标被冻结',
    issue: '{project}地块久拖未按图斑落地，自然资源部门冻结相关占补指标，要求重新核定地块并报送调整方案。',
    basis: '图斑台账、落地进度与指标核定记录。',
    rule: '占补指标核定在自然资源口径，项目实施在本口径；调整方案按核定口径报送，不得未核先占。',
    opts: [
      '逐图斑核清落地差异，按核定口径重新报送调整方案',
      '先报已落地地块，未落地部分另报调整',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把未落地地块写成已验收，指标核销先斩后奏'
    ],
    overreach: true
  },
  { // ⑨ 应急管理→发改：物资储备库拖延，项目调出年度盘子
    id: 'drv3.C6.a', ownerLine: 'mem', cluster: 'agri_water', source: 'own',
    slots: { project: { kind: 'project' } },
    title: '{project}久拖未建，项目被调出年度盘子',
    issue: '{project}久拖未开工，发展改革部门将其调出年度投资盘子，要求说明原因并重新申报。',
    basis: '储备库建设进度、年度投资安排与调出通知。',
    rule: '年度盘子在发展改革口径，储备建设在本口径；重新申报附分步实施安排，不得先建后报。',
    opts: [
      '核清停滞原因，按申报口径重新报送并附分步实施安排',
      '先报应急调用部分，土建部分重新排期',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把储备库写成已建成，账面先平过去再说'
    ]
  },
  { // ⑩ 审计→组织：整改逾期未报，考核材料挂起
    id: 'drv3.D6.a', ownerLine: 'audit', cluster: 'statistics', source: 'own',
    slots: { days: { kind: 'days' } },
    title: '审计整改逾期未报，考核材料被挂起待补',
    issue: '审计整改事项逾期未报送，组织部门将整改情况挂起待补，要求{days}内报送整改结果并说明责任。',
    basis: '整改台账、报送时限与挂起通知。',
    rule: '整改结果运用在组织口径，整改实施与报送在本口径；报送以核实为准，不得以报告漂亮代替实际整改。',
    opts: [
      '逐项核清整改进度，按报送口径按时报送并附佐证',
      '先报已完成事项，未完成事项报请延期并说明',
      '带上原件和没弄清的问题，请负责人看看，手头工作继续',
      '把整改报告写成全部完成，佐证材料后补'
    ]
  }
];

const BANDS = ['town', 'county', 'city', 'province', 'central'];
const DEFER = '带上原件和没弄清的问题，请负责人看看，手头工作继续';

function packOf(d) {
  const acts = d.opts.map((text, i) => {
    const o = { act: ['verify', 'condition', 'defer', 'push'][i], mods: {} };
    if (text !== DEFER || d.opts[i] === DEFER) o.text = text; else o.text = text;
    return o;
  });
  acts[3].mods = d.overreach ? { overreach: 1 } : {};
  return {
    id: d.id, line: 'derive', ownerLine: d.ownerLine, affair: 'executive',
    phase: 4, roles: ['C', 'D', 'E', 'M'], size: 1,
    cluster: d.cluster, source: d.source, urgency: 1, priority: 1, decay: 0,
    flags: { overreach: !!d.overreach, corrupt: false, frontline: false },
    slots: d.slots, title: d.title, opts: acts,
    bandGate: BANDS.slice(),
    version: 4, flowRewrite: true, authoredScenarios: true,
    vbuild: 'special', vkeys: ['C', 'D', 'E', 'M'],
    facts: { issue: d.issue, basis: d.basis, rule: d.rule,
      origin: '该事项由前一事件派生，沿用原办理层级。',
      stake: '处置结果回写原事件档案；越权办理，原层级机关纠正。' },
    genre: 'source'
  };
}

function redline(s) {
  if (/党|中共|国务院|政协|残联/.test(s)) throw new Error('红线命中：' + s);
  return s;
}
T.forEach(d => { redline(d.title); redline(d.issue); redline(d.rule); d.opts.forEach(redline); });

/* ---- ① 收割包追加 ---- */
const HP = path.join(ROOT, 'L5-content', 'harvest', 'linkage-derive.js');
let hp = fs.readFileSync(HP, 'utf8');
T.forEach(d => {
  if (hp.includes('"' + d.id + '"')) throw new Error('已存在，先查重：' + d.id);
});
const packs = T.map(packOf).map(p => JSON.stringify(p, null, 1).replace(/\n/g, '\n')).join(',\n');
const hIns = hp.lastIndexOf('\n];');
hp = hp.slice(0, hIns) + ',\n' + packs + hp.slice(hIns);
fs.writeFileSync(HP, hp);
console.log('harvest 追加 ' + T.length + ' 张包');

/* ---- ② 类型映射 id 列表 + order 注册顺序 ----
 * order 是装配顺序（随机流依赖）：新编号只追加在末尾，不插入中段，
 * 以免挪动既有模板的数组下标、改变同 seed 的抽卡流。 */
const MP = path.join(ROOT, 'L5-content', 'event-type-map.js');
let mp = fs.readFileSync(MP, 'utf8');
const ids = T.map(d => d.id).join('","');
mp = mp.replace(/("linkage-derive": \[[^\]]*)\]/, '$1,"' + ids + '"]');
const oi = mp.indexOf('order: [');
const oc = mp.indexOf(']', oi);
if (mp.slice(oi, oc).includes('drv3')) throw new Error('order 已含 drv3');
mp = mp.slice(0, oc) + ',"' + ids + '"' + mp.slice(oc);
fs.writeFileSync(MP, mp);
console.log('event-type-map 追加 id 与 order');

/* ---- ③ 语料表：firstTable 首句×档位（恒等）+ unitSet ----
 * 注意：firstTable 段后还有 evTable/bdTable 等表，插入点必须取
 * firstTable 自己的闭合括号（下一个表 "evTable" 之前），不能按
 * rawTable 反查——那会插进 bdTable（2026-12-15 实测踩坑）。 */
const CP = path.join(ROOT, 'L5-content', 'corpus-style.js');
let cp = fs.readFileSync(CP, 'utf8');
const ftEntries = [];
T.forEach(d => {
  const first = d.issue.split(/[。！？]/)[0];
  BANDS.forEach(b => ftEntries.push('  "' + first + '|' + b + '": "' + first + '"'));
});
const evIdx = cp.indexOf(' "evTable": {');
if (evIdx < 0) throw new Error('找不到 evTable');
const ftClose = cp.lastIndexOf('\n },', evIdx);
cp = cp.slice(0, ftClose) + ',\n' + ftEntries.join(',\n') + cp.slice(ftClose);
const uIdx = cp.indexOf(' "unitSet": {');
if (uIdx < 0) throw new Error('找不到 unitSet');
const uClose = cp.indexOf('\n }', uIdx);
const uEntries = T.map(d => '  "' + d.id + '": 1').join(',\n');
cp = cp.slice(0, uClose) + ',\n' + uEntries + cp.slice(uClose);
fs.writeFileSync(CP, cp);
console.log('corpus-style 追加 firstTable ' + ftEntries.length + ' 条、unitSet ' + T.length + ' 条');
