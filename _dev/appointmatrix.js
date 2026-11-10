/* ============================================================================
 * _dev/appointmatrix.js —— 任命矩阵审计（按 2026-11-10 联网核实的法定口径）
 * 用法：node _dev/appointmatrix.js
 * ----------------------------------------------------------------------------
 * 法定依据（按系统 × 层级）：
 *  政府口
 *    · 一级政府正副职：本级民代会选举；闭会期间常委会决定个别副职任免
 *      —— 《地方组织法》第 11 条、第 50 条第 13 项
 *    · 秘书长／厅长／局长／委员会主任（组成部门正职）：行政首长提名，
 *      本级民大常委会「决定任免」，报上一级政府备案
 *      —— 《地方组织法》第 50 条第 14 项；都江堰《任免、决定任免、批准任免用语辨析》
 *    · 部门副职（副局长）：非政府组成人员，由本级政府任免（C）
 *    · 内设科室领导职务：本机关自任（E₁），内设机构不设党组
 *      —— 《党组工作条例》；《党政领导干部选拔任用工作条例》第 43 条（试用期）
 *    · 非领导职级（科员／主任科员）：组织部门按职级晋升程序审批，
 *      「晋升职级不改变工作职位和领导指挥关系」
 *      —— 《公务员职务与职级并行规定》第 20、25 条；陵川县、绿春县实施方案
 *  委员会（党委）口
 *    · 书记／副书记：上级党委决定 → 本级党委全会通过
 *    · 工作部门正副职：本级党委常委会会议讨论决定（领导职务任免）
 *      —— 《党政领导干部选拔任用工作条例》第 39 条
 *    · 内设科室：本机关自任（E₁）
 *    · 非领导职级：组织部门部务会议研究审批 → 组织部门行文任命职级
 *      —— 陵川县「由县委组织部部务会议酝酿，组织部组织实施和审批」
 *  民大（人大）口
 *    · 常委会主任／副主任、专门委员会：本级民代会选举／表决通过
 *    · 机关工作机构负责人：本级民大常委会任免（主任会议提名）
 *      —— 都江堰辨析「根据主任会议提名，任免…办事工作机构主任」
 *    · 非领导职级：本机关任免（E₁）
 *  法检监
 *    · 正职：本级民代会选举（检察长须报上一级检察长提请该级常委会批准）
 *      —— 《地方组织法》第 11 条；《人民法院组织法》第 43 条
 *    · 副院长／庭长／审判员：院长提请本级民大常委会任免
 *      —— 《人民法院组织法》第 42、43 条
 *    · 副检察长／检委会委员／检察员：检察长提请本级民大常委会任免
 *    · 监察院副主任／委员：监察长提名，本级民大常委会任免
 *      —— 《地方组织法》第 50 条第 15 项
 *    · 助理检察员等院内部职位：本院检察长任免
 *  纪委
 *    · 正副职：纪委全会选举 → 同级党委通过 → 报上级党委批准
 *      —— 《党章》第 45 条、《纪律检查委员会工作条例》第 16 条
 *    · 内设室／处／科：本机关委务会议自任（E₁）
 *
 * 会议名称规范（江苏省地方志办《第三轮修志中职务称谓和会议简称问题》）：
 *   党的地方委员会常委会会议，规范简称「(×届)××省(市、县)委常委会(第×次)会议」
 *   或「××省(市、县)委常委会召开会议」；「常委会会议」是常委会召开的会议，
 *   不是党委召开的会议。故正文应为「经××委常委会会议研究决定」，
 *   不得把日期插在「常委会」与「会议」之间。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const AP = ST.svc.appoint;

const s = {
  name: '韦兴', lv: 3, seed: 20261110,
  post: { band: 'county', deptName: '财政局', title: '科长', kind: 'inner',
          prov: '南江省', city: '潮阳市', county: '河东县', town: '柳塘镇' },
  date: { y: 1, m: 1, d: 15 }  /* 局内年序号，AP.yearOf = 2026 + (y-1) */
};

/* 系统 × 层级 全矩阵 */
const CASES = [
  // 政府口
  ['政府·正职',        { sys:'gov', deptName:'河东县人民政府', title:'县长', kind:'chief', band:'county', lv:6 }],
  ['政府·副职',        { sys:'gov', deptName:'河东县人民政府', title:'副县长', kind:'deputy', band:'county', lv:5 }],
  ['政府·常务副',      { sys:'gov', deptName:'河东县人民政府', title:'常务副县长', kind:'exec', band:'county', lv:6 }],
  ['政府·部门正职',    { sys:'gov', deptName:'财政局', title:'局长', kind:'chief', band:'county', lv:5 }],
  ['政府·部门副职',    { sys:'gov', deptName:'财政局', title:'副局长', kind:'deputy', band:'county', lv:4 }],
  ['政府·内设科长',    { sys:'gov', deptName:'财政局', title:'科长', kind:'inner', band:'county', lv:3, org:{mid:'预算'} }],
  ['政府·科员',        { sys:'gov', deptName:'财政局', title:'科员', kind:'staff', band:'county', lv:0 }],
  ['政府·主任科员',    { sys:'gov', deptName:'财政局', title:'主任科员', kind:'staff', band:'county', lv:1 }],
  // 委员会（党委）口
  ['党委·书记',        { sys:'party', deptName:'河东县委员会', title:'书记', kind:'chief', band:'county', lv:6 }],
  ['党委·副书记',      { sys:'party', deptName:'河东县委员会', title:'副书记', kind:'deputy', band:'county', lv:5 }],
  ['党委·部门正职',    { sys:'party', deptName:'组织部', title:'部长', kind:'chief', band:'county', lv:5 }],
  ['党委·部门副职',    { sys:'party', deptName:'组织部', title:'副部长', kind:'deputy', band:'county', lv:4 }],
  ['党委·内设科长',    { sys:'party', deptName:'委员会办公室', title:'科长', kind:'inner', band:'county', lv:3, org:{mid:'综合'} }],
  ['党委·主任科员',    { sys:'party', deptName:'委员会办公室', title:'主任科员', kind:'staff', band:'county', lv:1 }],
  // 民大口
  ['民大·常委会主任',  { sys:'peoplecongress', deptName:'民大常委会', title:'主任', kind:'chief', band:'county', lv:6 }],
  ['民大·常委会副主任',{ sys:'peoplecongress', deptName:'民大常委会', title:'副主任', kind:'deputy', band:'county', lv:5 }],
  ['民大·机关内设',    { sys:'peoplecongress', deptName:'民大常委会', title:'主任', kind:'inner', band:'county', lv:3 }],
  ['民大·科员',        { sys:'peoplecongress', deptName:'民大常委会', title:'科员', kind:'staff', band:'county', lv:0 }],
  // 法检监
  ['法院·院长',        { sys:'court', deptName:'人民法院', title:'院长', kind:'chief', band:'county', lv:6 }],
  ['法院·副院长',      { sys:'court', deptName:'人民法院', title:'副院长', kind:'deputy', band:'county', lv:5 }],
  ['法院·庭长',        { sys:'court', deptName:'人民法院', title:'庭长', kind:'inner', band:'county', lv:3, org:{mid:'民事'} }],
  ['法院·科员',        { sys:'court', deptName:'人民法院', title:'科员', kind:'staff', band:'county', lv:0 }],
  ['检察·检察长',      { sys:'procuratorate', deptName:'人民检察院', title:'检察长', kind:'chief', band:'county', lv:6 }],
  ['检察·副检察长',    { sys:'procuratorate', deptName:'人民检察院', title:'副检察长', kind:'deputy', band:'county', lv:5 }],
  ['监察·监察长',      { sys:'supervisory', deptName:'监察院', title:'监察长', kind:'chief', band:'county', lv:6 }],
  ['监察·副监察长',    { sys:'supervisory', deptName:'监察院', title:'副监察长', kind:'deputy', band:'county', lv:5 }],
  // 纪委
  ['纪委·书记',        { sys:'disc', deptName:'纪律检查委员会', title:'书记', kind:'chief', band:'county', lv:5 }],
  ['纪委·副书记',      { sys:'disc', deptName:'纪律检查委员会', title:'副书记', kind:'deputy', band:'county', lv:4 }],
  ['纪委·内设室主任',  { sys:'disc', deptName:'纪律检查委员会', title:'室主任', kind:'inner', band:'county', lv:3 }],
  // 公安
  ['公安·局长',        { sys:'police', deptName:'公安局', title:'局长', kind:'chief', band:'county', lv:5 }],
  ['公安·副局长',      { sys:'police', deptName:'公安局', title:'副局长', kind:'deputy', band:'county', lv:4 }],
  ['公安·支队长',      { sys:'police', deptName:'公安局', title:'支队长', kind:'inner', band:'county', lv:3, org:{mid:'治安'} }]
];

const pad = (x, n) => { let w = 0; for (const ch of String(x)) w += /[\u4e00-\u9fa5（）·]/.test(ch) ? 2 : 1;
  return String(x) + ' '.repeat(Math.max(1, n - w)); };

console.log('系统 × 层级'.padEnd(0) + pad('岗位', 20) + pad('序列', 18) + pad('发文机关', 26) + '正文首句');
console.log('-'.repeat(160));
CASES.forEach(([label, c]) => {
  const cc = Object.assign({ display: c.title }, c);
  let seq = 'ERR', org = 'ERR', body = 'ERR';
  try {
    const r = AP.sequence(s, cc, 'promote');
    seq = r.seq.join('+');
    const pk = AP.appointPack(s, cc, 'promote');
    org = (pk.files[0] && pk.files[0].org) || '';
    body = (pk.files[0] && pk.files[0].body || '').split('\n')[0].slice(0, 52);
  } catch (e) { body = 'EXCEPTION ' + e.message; }
  console.log(pad(label, 20) + pad(seq, 18) + pad(org, 26) + body);
});
