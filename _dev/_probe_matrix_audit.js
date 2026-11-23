'use strict';
/* 全格位事件适配矩阵审计（2026-11-24）
 * 用户质疑：入职5种选择、主官分地方/条线、层级乡→县→市→省→中央，
 * 凭什么抽查几组就说「忠于设定、模板都能匹配」？
 * 本探针铺开 5 band × 5 role × seat × 多条线，逐组合仿真导出事件文本，
 * 用维度词表量化错配，输出矩阵供人工判定，不再以点代面。
 * 跑：node _dev/_probe_matrix_audit.js
 */
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, I = ST.svc.inst;
var all = ST.content.all();

/* 职位规格：role × seat → 真实职务名 */
var POSTS = {
  C: { staff: { title: '科员', kind: 'staff' }, inner: { title: '科长', kind: 'inner' } },
  D: { dept: { title: '副局长', kind: 'deputy' }, head: { title: '副县长', kind: 'deputy' } },
  E: { dept: { title: '局长', kind: 'exec' }, head: { title: '常务副县长', kind: 'exec' } },
  M: { dept: { title: '县财政局局长', kind: 'chief' }, head: { title: '县长', kind: 'chief' } },
  P: { head: { title: '县委书记', kind: 'chair' } }
};
var BANDS = ['town', 'county', 'city', 'province', 'national'];
var LV = { town: 3, county: 5, city: 6, province: 8, national: 9 };
var LINES = ['gov', 'fin', 'pub', 'edu'];  // 综合 + 三个专业条线
var DEPT = {
  gov: { head: '县政府办公室', dept: '县政府' }, fin: { head: '县财政局', dept: '县财政局' },
  pub: { head: '县公安局', dept: '县公安局' }, edu: { head: '县教育局', dept: '县教育局' }
};

/* 错配词表——只扫 title（玩家要办的事），不扫 body（背景描述）。
 * 2026-11-24 修正：原词表含「窗口」等歧义词且扫 body，导致 180/2679 模板
 * 虚高命中（「服务窗口」被当成「大厅堵人」）。准确基准：title 强经办词 200 张，
 * 其中 162 张已标 clerical，真实候选仅 38 张。 */
var MISMATCH = {
  /* 高层 M/P 的 title 含经办琐事（玩家亲手填单/对账/补材料） */
  highClerical: /报销单|报销|凭证|归档|盖章|装订|摸底表|材料缺|台账入账|记录本|缺了三页|催到第三回|发票|核销/,
  /* 高层 M/P 的 title 含基层现场（大厅堵/村口/手电） */
  lowScene: /大厅堵|村口|手电|逐户|乡镇值班|窗口全停/,
  /* 下级视角（报请上级）——只作提示，多数是描述性正文，不算硬错配 */
  subordinate: /报上去|请市里|请县里|等上级拍板|本地先做/,
  /* 主官出现一线执行动作 */
  fieldAction: /你亲自到|你亲手|亲自逐笔|自己动手|逐户排查|到村口/,
  /* 部门主官出现政府主官职权 */
  govChiefOnly: /签发政府令|召集常委会|主持全体会议|对本级政府负责/,
  /* 问责对象层级错位 */
  lowTarget: /问责乡镇|约谈村|通报各村|追责村干部/
};

function mkState(seed, band, role, seat, line) {
  var spec = POSTS[role][seat];
  var s = E.newRun(seed);
  s.lv = LV[band];
  /* 专业条线的部门主官职务名按条线调整（审计用近似名，重点看内容适配） */
  var title = spec.title;
  if (seat === 'dept' && line !== 'gov') {
    title = ({ fin: '财政局局长', pub: '公安局局长', edu: '教育局局长' })[line] || spec.title;
  }
  if (seat === 'head' && (role === 'M' || role === 'E' || role === 'D') && line !== 'gov') {
    title = ({ fin: '常务副县长', pub: '副县长', edu: '副县长' })[line] || spec.title;
  }
  var dept = DEPT[line][seat === 'head' ? 'head' : 'dept'];
  s.post = {
    band: band, prov: '海西省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: spec.kind, lv: s.lv, sys: 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5, line: line
  };
  return s;
}

var MONTHS = 12;
var results = [];
var comboSeed = 8000;
BANDS.forEach(function (band) {
  Object.keys(POSTS).forEach(function (role) {
    Object.keys(POSTS[role]).forEach(function (seat) {
      LINES.forEach(function (line) {
        var s = mkState(comboSeed++, band, role, seat, line);
        var counts = { total: 0, highClerical: 0, subordinate: 0, fieldAction: 0, govChiefOnly: 0, lowTarget: 0 };
        var samples = {};
        for (var i = 0; i < MONTHS; i++) {
          E.nextMonth(s);
          var list = ST.svc.gen.instances ? ST.svc.gen.instances(s) : [];
          list.forEach(function (x) {
            if (!x || !x.title) return;
            counts.total++;
            var txt = String(x.title);   // 只扫 title——body 是背景，不作错配依据
            Object.keys(MISMATCH).forEach(function (k) {
              /* highClerical/lowScene/subordinate 只对 M/P 是问题（科员办报销单天经地义） */
              if ((k === 'highClerical' || k === 'lowScene' || k === 'subordinate') &&
                  role !== 'M' && role !== 'P') return;
              if (MISMATCH[k].test(txt)) {
                counts[k]++;
                if (!samples[k]) samples[k] = String(x.title).slice(0, 40);
              }
            });
          });
        }
        results.push({ band: band, role: role, seat: seat, line: line, counts: counts, samples: samples,
                       actualLine: I.lineOf(s) });
      });
    });
  });
});

/* 汇总：按维度统计错配命中 */
console.log('=== 全格位矩阵审计：' + results.length + ' 组合 × ' + MONTHS + ' 月 ===\n');
console.log('维度命中汇总（命中组合数 / 总组合数）：');
Object.keys(MISMATCH).forEach(function (k) {
  var hit = results.filter(function (r) { return r.counts[k] > 0; });
  console.log('  ' + k.padEnd(14) + ' ' + hit.length + '/' + results.length +
              '  实例命中 ' + hit.reduce(function (a, r) { return a + r.counts[k]; }, 0) + ' 次');
});

/* 按 band 分层看 highClerical——这是用户最关心的「高层办琐事」 */
console.log('\n按 band 的 highClerical 命中率：');
BANDS.forEach(function (b) {
  var rs = results.filter(function (r) { return r.band === b; });
  var hit = rs.filter(function (r) { return r.counts.highClerical > 0; });
  var inst = rs.reduce(function (a, r) { return a + r.counts.highClerical; }, 0);
  console.log('  ' + b.padEnd(10) + ' ' + hit.length + '/' + rs.length + ' 组合，' + inst + ' 次');
});

/* 按 seat 看 fieldAction——地方主官 vs 部门主官是否区分 */
console.log('\n按 seat 的 fieldAction（一线执行动作）命中率：');
['staff', 'inner', 'dept', 'head'].forEach(function (st) {
  var rs = results.filter(function (r) { return r.seat === st; });
  var inst = rs.reduce(function (a, r) { return a + r.counts.fieldAction; }, 0);
  console.log('  ' + st.padEnd(10) + ' ' + inst + ' 次 / ' + rs.length + ' 组合');
});

/* 打印前 20 条命中的样本供人工判定 */
console.log('\n可疑样本（前 20 条）：');
var shown = 0;
results.forEach(function (r) {
  Object.keys(r.samples).forEach(function (k) {
    if (shown >= 20) return;
    console.log('  [' + r.band + '/' + r.role + '/' + r.seat + '/' + r.line + '] ' + k + ': ' + r.samples[k]);
    shown++;
  });
});

console.log('\n审计完成（只读，不改任何代码）');
