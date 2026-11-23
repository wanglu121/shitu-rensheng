/* ============================================================================
 * _dev/appointmatrixtest.js —— 「系统 × 层级」任命矩阵回归
 * 用法：node _dev/appointmatrixtest.js
 * ----------------------------------------------------------------------------
 * 用户 2026-11-10：「各个系统，基层员工，领导正副职到底由谁任命，
 *   怎么下发通知都结合联网查到的结果来」。
 * 法定依据逐条写在 _dev/appointmatrix.js 头部，本测试把结论固化成断言：
 *   ① 各系统各层级的**文件序列**正确（谁任命）；
 *   ② 正文关键措辞正确（怎么下发通知：提名／选举／任免／决定任命／晋升为）；
 *   ③ 会议名称规范（日期不得插在「常委会」与「会议」之间）；
 *   ④ 非领导职级一律不进民大常委会；
 *   ⑤ B₂ 用语三分（决定任命／任免）。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const AP = ST.svc.appoint;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
const s = {
  name: '韦兴', lv: 3, seed: 20261110,
  post: { band: 'county', deptName: '财政局', title: '科长', kind: 'inner',
          prov: '南江省', city: '潮阳市', county: '河东县', town: '柳塘镇' },
  date: { y: 1, m: 1, d: 15 }
};
function pack(c) {
  const cc = Object.assign({ display: c.title }, c);
  const seq = AP.sequence(s, cc, 'promote').seq;
  const pk = AP.appointPack(s, cc, 'promote');
  return { seq, files: pk.files, body: pk.files.map(f => f.body).join('\n'),
           orgs: pk.files.map(f => f.org).join('|') };
}

/* ---- ① 序列矩阵：谁任命 ---- */
const SEQ = [
  ['政府·正职',     { sys:'gov', deptName:'河东县人民政府', title:'县长', kind:'chief', band:'county', lv:6 },       'A1,B1'],
  ['政府·副职',     { sys:'gov', deptName:'河东县人民政府', title:'副县长', kind:'deputy', band:'county', lv:5 },     'A1,B2'],
  ['政府·常务副',   { sys:'gov', deptName:'河东县人民政府', title:'常务副县长', kind:'exec', band:'county', lv:6 },   'A1p,B2,C'],
  ['政府·部门常务副', { sys:'gov', deptName:'财政局', title:'常务副局长', kind:'exec', band:'county', lv:5 },            'C'],
  ['政府·部门正职', { sys:'gov', deptName:'财政局', title:'局长', kind:'chief', band:'county', lv:5 },              'A1p,B2'],
  ['政府·部门副职', { sys:'gov', deptName:'财政局', title:'副局长', kind:'deputy', band:'county', lv:4 },            'C'],
  ['政府·内设科长', { sys:'gov', deptName:'财政局', title:'科长', kind:'inner', band:'county', lv:3, org:{mid:'预算'} }, 'E1'],
  ['政府·科员',     { sys:'gov', deptName:'财政局', title:'科员', kind:'staff', band:'county', lv:0 },              'E1'],
  ['政府·主任科员', { sys:'gov', deptName:'财政局', title:'主任科员', kind:'staff', band:'county', lv:1 },           'E1'],
  ['党委·书记',     { sys:'party', deptName:'河东县委员会', title:'书记', kind:'chief', band:'county', lv:6 },       'A1,A1p,B1'],
  ['党委·副书记',   { sys:'party', deptName:'河东县委员会', title:'副书记', kind:'deputy', band:'county', lv:5 },    'A1,A1p'],
  ['党委·部门正职', { sys:'party', deptName:'组织部', title:'部长', kind:'chief', band:'county', lv:5 },            'A1,A1p'],
  ['党委·部门副职', { sys:'party', deptName:'组织部', title:'副部长', kind:'deputy', band:'county', lv:4 },          'A1p'],
  ['党委·内设科长', { sys:'party', deptName:'委员会办公室', title:'科长', kind:'inner', band:'county', lv:3, org:{mid:'综合'} }, 'E1'],
  ['党委·主任科员', { sys:'party', deptName:'委员会办公室', title:'主任科员', kind:'staff', band:'county', lv:1 },   'E1'],
  ['民大·常委会主任',   { sys:'peoplecongress', deptName:'民大常委会', title:'主任', kind:'chief', band:'county', lv:6 },   'B1'],
  ['民大·常委会副主任', { sys:'peoplecongress', deptName:'民大常委会', title:'副主任', kind:'deputy', band:'county', lv:5 }, 'B1'],
  ['民大·机关内设', { sys:'peoplecongress', deptName:'民大常委会', title:'主任', kind:'inner', band:'county', lv:3 }, 'B2'],
  ['民大·科员',     { sys:'peoplecongress', deptName:'民大常委会', title:'科员', kind:'staff', band:'county', lv:0 }, 'E1'],
  ['法院·院长',     { sys:'court', deptName:'人民法院', title:'院长', kind:'chief', band:'county', lv:6 },           'A1,B1'],
  ['法院·副院长',   { sys:'court', deptName:'人民法院', title:'副院长', kind:'deputy', band:'county', lv:5 },        'B2'],
  ['法院·庭长',     { sys:'court', deptName:'人民法院', title:'庭长', kind:'inner', band:'county', lv:3, org:{mid:'民事'} }, 'B2'],
  ['法院·科员',     { sys:'court', deptName:'人民法院', title:'科员', kind:'staff', band:'county', lv:0 },           'E1'],
  ['检察·检察长',   { sys:'procuratorate', deptName:'人民检察院', title:'检察长', kind:'chief', band:'county', lv:6 }, 'A1,B1,D'],
  ['检察·副检察长', { sys:'procuratorate', deptName:'人民检察院', title:'副检察长', kind:'deputy', band:'county', lv:5 }, 'B2'],
  ['监察·监察长',   { sys:'supervisory', deptName:'监察院', title:'监察长', kind:'chief', band:'county', lv:6 },     'A1,B1'],
  ['监察·副监察长', { sys:'supervisory', deptName:'监察院', title:'副监察长', kind:'deputy', band:'county', lv:5 },   'B2'],
  ['纪委·书记',     { sys:'disc', deptName:'纪律检查委员会', title:'书记', kind:'chief', band:'county', lv:5 },       'A1,A1p'],
  ['纪委·副书记',   { sys:'disc', deptName:'纪律检查委员会', title:'副书记', kind:'deputy', band:'county', lv:4 },    'A1,A1p'],
  ['纪委·内设室主任',{ sys:'disc', deptName:'纪律检查委员会', title:'室主任', kind:'inner', band:'county', lv:3 },    'E1'],
  /* 2026-11-13 双重任命（028af23）：县公安局长由绑定体系自动配「副县长」选举帽
   * （posts.appointmentParts → [{pre:副县长,elect},{own:局长}]），故拆四步：
   * A₁ 上级提名副县长人选 → B₁ 民大选举副县长 → B₂ 常委会决定任命局长 → C 政府分工。 */
  ['公安·局长',     { sys:'police', deptName:'公安局', title:'局长', kind:'chief', band:'county', lv:5 },            'A1,B1,B2,C'],
  ['公安·副局长',   { sys:'police', deptName:'公安局', title:'副局长', kind:'deputy', band:'county', lv:4 },          'C'],
  ['公安·支队长',   { sys:'police', deptName:'公安局', title:'支队长', kind:'inner', band:'county', lv:3, org:{mid:'治安'} }, 'E1']
];
const P = {};
SEQ.forEach(([label, c, want]) => {
  const r = pack(c);
  P[label] = r;
  ok('序列 ' + label, r.seq.join(',') === want, r.seq.join(',') + ' ≠ ' + want);
});

/* ---- ② 怎么下发通知：关键措辞 ---- */
ok('政府正职：上级党委提名 + 本级民代会选举', /常委会会议研究决定/.test(P['政府·正职'].body) && /选举/.test(P['政府·正职'].body));
ok('政府部门正职：行政首长提请、常委会决定任命',
  /人民政府县长提请/.test(P['政府·部门正职'].body) && /决定任命/.test(P['政府·部门正职'].body));
ok('政府部门副职：本级政府任免，不进人大', /经.+人民政府研究决定/.test(P['政府·部门副职'].body));
ok('法院副院长：院长提请、常委会「任免」',
  /人民法院院长提请/.test(P['法院·副院长'].body) && /）任免：/.test(P['法院·副院长'].body));
ok('法院庭长：院长提请常委会任免（《法院组织法》第43条）',
  /人民法院院长提请/.test(P['法院·庭长'].body) && /）任免：/.test(P['法院·庭长'].body));
ok('副检察长：检察长提请常委会任免', /人民检察院检察长提请/.test(P['检察·副检察长'].body));
ok('副监察长：监察长提名、常委会任免', /监察院监察长提请/.test(P['监察·副监察长'].body));
ok('民大机关内设：主任会议提请、常委会「任免」',
  /民大常委会主任会议提请/.test(P['民大·机关内设'].body) && /）任免：/.test(P['民大·机关内设'].body));
ok('纪委书记：不进人大、不发组委会文书',
  !/民大|民代会|组委会/.test(P['纪委·书记'].body) && /全体会议/.test(P['纪委·书记'].body));
ok('纪委内设：委务会议自任', /委务会议/.test(P['纪委·内设室主任'].body));
ok('党委内设：机关务会议自任', /室务会议/.test(P['党委·内设科长'].body));
ok('公安支队长：内设机构不设组委会', !/组委会/.test(P['公安·支队长'].body));
ok('公安局长（双重任命）：A₁ 提名选举职务「副县长」人选',
  /为河东县副县长人选/.test(P['公安·局长'].body), P['公安·局长'].body.slice(0, 60));
ok('公安局长任职文书带机关全称（B₂ 决定任命写「河东县公安局局长」）',
  /韦兴为河东县公安局局长/.test(P['公安·局长'].body), P['公安·局长'].body.slice(0, 90));

/* ---- ③ 非领导职级：职级晋升，不进民大常委会 ----
 * 地方层由本级委员会组织部部务会议研究审批、组织部行文（本作组织部＝委员会
 * 下设工作部门）；依据《公务员职务与职级并行规定》第 20 条 + 县级实施方案。 */
['政府·科员', '政府·主任科员', '党委·主任科员', '民大·科员', '法院·科员'].forEach(k => {
  ok('非领导职级不进人大 ' + k, !/民代会|提请|决定任命|）任免|常务委员会/.test(P[k].body), P[k].body.slice(0, 70));
  ok('非领导职级写「晋升为」 ' + k, /晋升为/.test(P[k].body));
  ok('非领导职级由组织部审批行文 ' + k, /组织部部务会议研究审批/.test(P[k].body), P[k].body.slice(0, 70));
  ok('非领导职级发文机关为组织部 ' + k, /组织部/.test(P[k].orgs), P[k].orgs);
});
/* 中央层按第 20 条前半段由本机关自任，不套用组织部主体 */
const natRank = AP.appointPack(
  { name: '韦兴', lv: 1, seed: 1,
    post: { band: 'national', deptName: '财政部', title: '处长', kind: 'inner' },
    date: { y: 1, m: 1, d: 15 } },
  { kind: 'staff', title: '主任科员', lv: 1, band: 'national', sys: 'gov', deptName: '财政部', display: '主任科员' },
  'promote').files[0];
ok('中央层职级晋升本机关自任', /财政部/.test(natRank.org) && !/组织部/.test(natRank.body), natRank.body);
/* 乡镇不设组织部，归县级 */
const townRank = AP.appointPack(
  { name: '韦兴', lv: 1, seed: 1,
    post: { band: 'town', county: '望江县', town: '澄江镇', deptName: '澄江镇人民政府', title: '科员', kind: 'staff' },
    date: { y: 1, m: 1, d: 15 } },
  { kind: 'staff', title: '主任科员', lv: 1, band: 'town', sys: 'gov', deptName: '澄江镇人民政府', display: '主任科员' },
  'promote').files[0];
ok('乡镇职级晋升归县委组织部', /县委组织部/.test(townRank.org), townRank.org);
ok('不拼出镇委员会组织部', !/镇委员会组织部|乡委员会组织部/.test(townRank.org + townRank.body));

/* ---- ④ 会议名称规范：日期在「经」后，常委会会议连写 ---- */
const CMT_CASES = ['政府·正职', '政府·副职', '政府·部门正职', '党委·书记', '党委·部门副职',
                   '法院·院长', '监察·监察长', '纪委·书记'];
CMT_CASES.forEach(k => {
  ok('会议名称规范 ' + k, !/常委会\d+年|常委会' \+ date/.test(P[k].body) && /常委会会议研究决定/.test(P[k].body),
    P[k].body.slice(0, 55));
});
ok('日期不插在常委会与会议之间',
  !/常委会20\d\d年\d+月\d+日会议/.test(SEQ.map(x => P[x[0]].body).join('\n')));

/* ---- ⑤ 年份基准（局内年序号，不是公历年）---- */
ok('年份不出现 4051 这类错值', !/4051/.test(SEQ.map(x => P[x[0]].body).join('\n')));

console.log('\nappointmatrixtest: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
