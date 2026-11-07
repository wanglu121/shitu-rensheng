// ============================================================
// 3.5.14 纵横组合矩阵 —— 枚举与合法性判定
// 纵轴：七阶段链　横轴：五角色位
// 目的：算出「有效格」总数，进而推出模板库规模
// ============================================================

// —— 纵轴：七阶段（3.5.14 原文）——
const STAGES = [
  { id: 1, name: '动议酝酿',   desc: '需求与方案提出' },
  { id: 2, name: '前置把关',   desc: '委员会/组委会会议把方向、管大局、议干部' },
  { id: 3, name: '决策拍板',   desc: '常务会/民大常委会定案' },
  { id: 4, name: '审批执行',   desc: '对口条线依法办理' },
  { id: 5, name: '要素资金',   desc: '供地、拨款、融资、征管' },
  { id: 6, name: '监督问责',   desc: '督察、审计、监察、司法' },
  { id: 7, name: '结果回写',   desc: '计入面板、政绩与口碑' },
];

// —— 横轴：五角色位（3.5.6 / 3.5.14）——
const ROLES = [
  { id: 'C',  name: '经办科员',   canDecide: false },
  { id: 'D',  name: '分管副职',   canDecide: false },
  { id: 'E',  name: '常务副职',   canDecide: false },
  { id: 'M',  name: '政府正职',   canDecide: true  },
  { id: 'P',  name: '委员会中央主席', canDecide: true  },
];

// ============================================================
// 合法性规则
// ------------------------------------------------------------
// 文档 3.5.14 只显式给了两条：
//   · 科员不出现在「拍板」行
//   · 政府正职不出现在「纯经办」行
// 其余 31 格没有任何条文约束 —— 这是本次验证要暴露的第一个缺口。
// 下面给出 A/B 两套判定：
//   A = 严格按文档字面（只剔除 2 格）→ 保守上界
//   B = 按 3.5.6 角色位职权 + 3.3 机构职责推演的合理矩阵 → 实践下界
// ============================================================

// A 案：仅文档字面两条
function legalA(stage, role) {
  if (role.id === 'C' && stage.id === 3) return false;      // 科员不拍板
  if (role.id === 'M' && stage.id === 4) return false;      // 正职不做纯经办
  return true;
}

// B 案：按职权推演
//  经办科员  → 只能 ①拟办、④承办、⑦统计回写（不含会议、决策、资源调度）
//  分管副职  → ②本口初审、④本口审批、⑤本口资源、⑥本口整改
//  常务副职  → ②跨域协调、③提请上会、⑤资金兜底、⑦汇总回写
//  政府正职  → ③上会拍板、⑤总责签批、⑥问责、⑦回写
//  委员会中央主席→ ②前置研究、③议定、⑥督办（不批钱批项、不干预个案）
// 已按用户 2026-10-30 裁定定稿为 19 格：
//   科员 ①④⑤⑦（补入⑤要素资金：科员确实经办拨付、报账、供地手续）
//   分管副职 ①②④⑤⑥（补入①动议酝酿：分管副职常提出本口动议）
//   常务副职 ②③⑤⑦ / 政府正职 ③⑤⑥ / 委员会中央主席 ②③⑥
const LEGAL_B = {
  C: [1, 4, 5, 7],
  D: [1, 2, 4, 5, 6],
  E: [2, 3, 5, 7],
  M: [3, 5, 6],
  P: [2, 3, 6],
};
function legalB(stage, role) {
  return (LEGAL_B[role.id] || []).includes(stage.id);
}

// —— 部门清单（3.5.7 具名条线 31 条 + 二线档 + 未具名）——
// 核心 1.00 / 重要 0.70 / 一般 0.45 / 二线 0.20（6.10.7）
const DEPTS = [
  // 核心档
  { code: 'GOV', name: '政府综合', core: 1.00 },
  { code: 'FGW', name: '发展改革', core: 1.00 },
  { code: 'CZ',  name: '财政',     core: 1.00 },
  { code: 'PSB', name: '公安',     core: 1.00 },
  { code: 'ORG', name: '组织部',   core: 1.00 },
  { code: 'PRO', name: '宣传部',   core: 1.00 },
  { code: 'POL', name: '政法部',   core: 1.00 },
  { code: 'UFT', name: '统战部',   core: 1.00 },
  { code: 'WXB', name: '网信办',   core: 1.00 },
  // 重要档
  { code: 'EEB', name: '生态环境', core: 0.70 },
  { code: 'ZJJ', name: '住建',     core: 0.70 },
  { code: 'JYT', name: '教育',     core: 0.70 },
  { code: 'WJW', name: '卫生健康', core: 0.70 },
  { code: 'YJT', name: '应急管理', core: 0.70 },
  { code: 'SCJ', name: '市场监管', core: 0.70 },
  { code: 'RSJ', name: '人社',     core: 0.70 },
  { code: 'MCA', name: '民政',     core: 0.70 },
  { code: 'SJT', name: '审计',     core: 0.70 },
  // 一般档
  { code: 'SWU', name: '税务',     core: 0.45 },
  { code: 'YC',  name: '烟草',     core: 0.45 },
  { code: 'JRJ', name: '金融监管', core: 0.45 },
  { code: 'DL',  name: '电网',     core: 0.45 },
  { code: 'ZRZ', name: '自然资源', core: 0.45 },
  { code: 'GXT', name: '工信',     core: 0.45 },
  { code: 'JT',  name: '交通运输', core: 0.45 },
  { code: 'SW',  name: '商务',     core: 0.45 },
  { code: 'NY',  name: '农业农村', core: 0.45 },
  { code: 'YB',  name: '医保',     core: 0.45 },
  { code: 'WH',  name: '文旅',     core: 0.45 },
  { code: 'SF',  name: '司法',     core: 0.45 },
  // 二线档
  { code: 'ZYS', name: '政策研究室', core: 0.20 },
];

// 机关（非部门，不参与核心度，但矩阵里也有事件）
const ORGANS = [
  { code: 'RMD', name: '民众代表大会' },
  { code: 'FY',  name: '法院' },
  { code: 'JCY', name: '检察院' },
  { code: 'JCU', name: '监察院' },
];

// —— 未具名部门：6 族 × 4 档 = 24 变体（3.5.3.1 + 6.10.7）——
const FAMILIES = [
  { id: 'U1', name: '专项与转移支付使用' },
  { id: 'U2', name: '上级督查与整改' },
  { id: 'U3', name: '属地协办与配合任务' },
  { id: 'U4', name: '窗口服务与信访转办' },
  { id: 'U5', name: '内部事务与队伍建设' },
  { id: 'U6', name: '行业监管与常规执法' },
];
const CORETIERS = [
  { id: 'core',  name: '核心', v: 1.00, cap: '大' },
  { id: 'imp',   name: '重要', v: 0.70, cap: '大' },
  { id: 'norm',  name: '一般', v: 0.45, cap: '中' },
  { id: 'line2', name: '二线', v: 0.20, cap: '小' },
];

// —— 事件大小 S ——
const S_LEVELS = { 小: 0.5, 中: 1.0, 大: 1.5, 特大: 2.0 };

module.exports = {
  STAGES, ROLES, DEPTS, ORGANS, FAMILIES, CORETIERS, S_LEVELS,
  legalA, legalB, LEGAL_B,
};
