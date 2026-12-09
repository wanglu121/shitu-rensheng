'use strict';
/* 系统口岗位入池校验（用户 2026-11-08：「要的，包括入职候选池里也应该出现」）
 *   ① 入职池：委员会／民代会／法检监／纪委都要能分到，且条线有内容可跑
 *   ② 晋升池：通常每批8岗，最高层级允许少量真实岗位，职级严格+1
 *   ③ 重用／轮岗：系统口也能转进去
 *   ④ 任命文书：系统口候选走对应程序，红头机关名不出现叠字／undefined
 *   ⑤ 落定后：职名不被 PP.refresh 改回政府职称
 * 注意：本脚本装载系统口条线及当前岗位职责内容（office-duty），
 * 故条线覆盖检查只对系统口单位做，政府业务线不在此列。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts',
  'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L5-content/lines/index.js',
  'L5-content/lines/court.js', 'L5-content/lines/npc.js', 'L5-content/lines/proc.js',
  'L5-content/lines/superv.js', 'L5-content/lines/org.js', 'L5-content/lines/office.js',
  'L5-content/lines/policy.js', 'L5-content/lines/prop.js', 'L5-content/lines/polaff.js',
  'L5-content/lines/united.js', 'L5-content/lines/cyber.js',
  'L5-content/lines/office-duty.js',
  'L2-services/postpath.js', 'L2-services/entry.js', 'L2-services/offers.js',
  'L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers, EN = ST.svc.entry, AP = ST.svc.appoint;
var P = ST.cfg.posts;
var bad = 0;
function chk(cond, msg) { if (!cond) { console.log('  !! ' + msg); bad++; } }
/* 统计用岗位细分标签 postSys（F2.1：postSys 已收敛为 5 值身份分类，
 * 细分出现频率由 postSys 给出，poolClass 装配不变）。 */
function postSys(c) { return P.postSys(c || {}); }

/* ---------------- ① 入职池 ---------------- */
console.log('=== ① 入职池：系统口单位的出现频率与条线可用性 ===');
var tally = {}, N = 3000, samples = {}, lineMiss = {};
for (var i = 0; i < N; i++) {
  var s = ST.model.create(1000 + i, {});
  s.lv = 0;
  EN.roll(s, ST.svc.rng.stream(s, 'entry'));
  var sys = postSys(s.post);
  tally[sys] = (tally[sys] || 0) + 1;
  if (!samples[sys]) samples[sys] = PP.display(s);
  if (sys !== 'gov' && sys !== 'police') {
    var line = s.post.line;
    if (!ST.content.byLine(line) || !ST.content.byLine(line).length) {
      lineMiss[sys + '/' + line] = (lineMiss[sys + '/' + line] || 0) + 1;
    }
  }
}
Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).forEach(function (k) {
  console.log('   ' + k + '：' + tally[k] + ' / ' + N + '  (' + (tally[k] * 100 / N).toFixed(1) + '%)  ' + (samples[k] || ''));
});
['party', 'peoplecongress', 'court', 'procuratorate', 'supervisory', 'disc'].forEach(function (k) {
  chk(tally[k] > 0, '入职池未出现 ' + k);
  chk(tally[k] >= N * 0.008, k + ' 出现比例过低：' + tally[k] + ' / ' + N);
});
/* 五大口合计应当落在 45 / 30 / 12 / 10 / 3 附近（真源 F2.1，目标取自 P.POOL_W，容差 4 个点） */
var clsT = { gov: 0, party: 0, legal: 0, disc: 0, npc: 0 };
Object.keys(tally).forEach(function (k) { var cl = P.poolClass(k); clsT[cl] = (clsT[cl] || 0) + tally[k]; });
var WANT = P.POOL_W;
console.log('   五大口合计：' + Object.keys(clsT).map(function (k) {
  return P.POOL_NAME[k] + ' ' + (clsT[k] * 100 / N).toFixed(1) + '%（目标 ' + (WANT[k] * 100) + '%）';
}).join(' / '));
Object.keys(clsT).forEach(function (k) {
  chk(Math.abs(clsT[k] * 100 / N - WANT[k] * 100) <= 4,
    P.POOL_NAME[k] + ' 占比偏离目标：' + (clsT[k] * 100 / N).toFixed(1) + '% vs ' + (WANT[k] * 100) + '%');
});
chk(!Object.keys(lineMiss).length, '系统口入职单位落在空条线上：' + JSON.stringify(lineMiss));

/* 乡镇不得出现院级机构与党委部门 */
var townBad = 0;
for (var i2 = 0; i2 < 300; i2++) {
  var st2 = ST.model.create(5000 + i2, {});
  st2.lv = 0;
  var d = EN.pickDept(ST.svc.rng.stream(st2, 'entry'), 'town');
  if (/法院|检察院|监察院|常务委员会|组织部/.test(d.name)) townBad++;
}
chk(townBad === 0, '乡镇入职单位出现院级机构／党委部门 ' + townBad + ' 次');

/* ---------------- ② 晋升池 ---------------- */
console.log('=== ② 晋升池：系统口候选是否稳定出现 ===');
var clsTally = { promote: {}, reuse: {}, rotate: {} };
function clsOf(c) {
  var P = ST.cfg.posts;
  return P.poolClassOf ? P.poolClassOf(c) : 'gov';
}
function tallyCls(kind, list) {
  (list || []).forEach(function (c) {
    var k = clsOf(c);
    clsTally[kind][k] = (clsTally[kind][k] || 0) + 1;
  });
}
var sysHit = 0, cases = 0, innerCases = 0, noPool = 0;
for (var lv = 1; lv <= 10; lv++) {
  for (var k = 0; k < 25; k++) {
    var s2 = ST.model.create(2000 + lv * 100 + k, {});
    s2.lv = lv;
    PP.init(s2, ST.svc.rng.stream(s2, 'post'));
    PP.refresh(s2, false);
    var innerBorn = !!((s2.post && ((s2.post.depth || 1) >= 2 || s2.post.kind === 'inner')));
    /* 该职级到底有没有系统口岗位：县级的副科级、科员级本来就没有纪委/法院的
     * 领导岗位（纪委室主任、法庭庭长都另有建制），这时不该硬凑系统口候选。 */
    var avail = OF.sysPool(s2, lv + 1);
    if (innerBorn) {
      avail = avail.filter(function (p) { return p.band === s2.post.band; });
    }
    var pend = OF.makePending(s2, 'promote');
    if (!pend) { chk(false, 'lv' + lv + ' 晋升池为空'); continue; }
    cases++;
    if (innerBorn) innerCases++;
    /* lv9→lv10（副总理）、lv10→lv11（总理）全国本来就只有几个岗位，
     * 不适用「8 岗且互不重复」——现实里副总理、国务委员就那么几个。 */
    var top = (lv >= 9);
    chk(pend.list.length >= (lv >= 10 ? 2 : 3) && pend.list.length <= 10,
      'lv' + lv + ' 晋升岗数 ' + pend.list.length + ' 越界');
    if (!innerBorn && !top) chk(pend.list.length === 8, 'lv' + lv + ' 晋升岗数 ' + pend.list.length + ' ≠ 8');
    var seen = {}, nsys = 0;
    pend.list.forEach(function (c) {
      chk(c.lv === lv + 1, 'lv' + lv + ' 候选职级 ' + c.lv + ' ≠ ' + (lv + 1));
      /* 2026-11-22：内设机构（司/处）纳入去重键——同部门不同司局的同名职务
       * 是真岗位（本部门晋升为主，8 席里 6 席可能同部门副科长@不同司），
       * 与 offers.dupKey 口径一致。旧键不含 mid 会把这些误判为重复。 */
      var key = [c.band, c.org && c.org.top, c.org && (c.org.mid || c.org.sec),
        c.title, c.prov, c.city, c.county, c.town].join('|');
      if (!top) chk(!seen[key], 'lv' + lv + ' 候选完全重复：' + key);
      seen[key] = 1;
      if (postSys(c) !== 'gov') nsys++;
      chk(c.deptName && !/undefined|NaN/.test(c.deptName), 'lv' + lv + ' deptName 异常：' + c.deptName);
      /* 一级政府主官不得挂在业务局上（atGov 判据必须生效） */
      if (ST.cfg.posts.GOV_CHIEF.test(c.title || '')) {
        chk(/人民政府|政务院/.test(String(c.org && c.org.top || '')),
          'lv' + lv + ' 政府主官挂在非政府机关上：' + c.title + ' @ ' + (c.org && c.org.top));
      }
    });
    tallyCls('promote', pend.list);
    if (nsys > 0) sysHit++;
    if (!avail.length) noPool++;
    else chk(nsys > 0, 'lv' + lv + '（内设出身=' + innerBorn + '）有系统口岗位却没进候选池');
  }
}
console.log('   晋升批次 ' + cases + ' 个（其中内设出身 ' + innerCases + '），含系统口候选 ' + sysHit + ' 个 (' +
  (sysHit * 100 / cases).toFixed(1) + '%)；该职级本就无系统口岗位的 ' + noPool + ' 批');
chk(sysHit >= cases - noPool, '有岗位的批次里仍有系统口缺位');

/* ---------------- ③ 重用 / 轮岗 ---------------- */
console.log('=== ③ 重用与轮岗 ===');
var reuseSys = 0, rotSys = 0, RN = 80;
for (var m = 0; m < RN; m++) {
  var s3 = ST.model.create(3000 + m, {});
  s3.lv = 3 + (m % 4);
  PP.init(s3, ST.svc.rng.stream(s3, 'post'));
  PP.refresh(s3, false);
  var rp = OF.makePending(s3, 'reuse');
  chk(rp && rp.list.length === 6, '重用岗数 ' + (rp ? rp.list.length : 0) + ' ≠ 6');
  if (rp) tallyCls('reuse', rp.list);
  if (rp && rp.list.some(function (c) { return clsOf(c) !== 'gov'; })) reuseSys++;
  s3.pendingOffer = null;
  var rt = OF.makePending(s3, 'rotate');
  chk(rt && rt.list.length === 4, '轮岗岗数 ' + (rt ? rt.list.length : 0) + ' ≠ 4');
  if (rt) tallyCls('rotate', rt.list);
  if (rt && rt.list.some(function (c) { return clsOf(c) !== 'gov'; })) rotSys++;
  s3.pendingOffer = null;
}
Object.keys(clsTally).forEach(function (k) {
  var t = clsTally[k], tot = 0;
  Object.keys(t).forEach(function (x) { tot += t[x]; });
  if (!tot) return;
  console.log('   ' + k + ' 池五口分布：' + Object.keys(t).sort(function (a, b) { return t[b] - t[a]; })
    .map(function (x) { return x + ' ' + (t[x] * 100 / tot).toFixed(1) + '%'; }).join(' / '));
});
console.log('   重用含系统口 ' + reuseSys + '/' + RN + '，轮岗含系统口 ' + rotSys + '/' + RN);
chk(reuseSys === RN, '重用池仍有批次没有系统口岗位');
chk(rotSys > 0, '轮岗从未落到系统口');

/* ---------------- ④ 任命文书 ---------------- */
console.log('=== ④ 系统口候选的任命文书 ===');
var docBad = 0, docs = 0, seqTally = {};
for (var lv2 = 1; lv2 <= 10; lv2++) {
  for (var n2 = 0; n2 < 12; n2++) {
    var s4 = ST.model.create(4000 + lv2 * 40 + n2, {});
    s4.lv = lv2;
    PP.init(s4, ST.svc.rng.stream(s4, 'post'));
    PP.refresh(s4, false);
    var pd = OF.makePending(s4, 'promote');
    if (!pd) continue;
    pd.list.forEach(function (c) {
      var sy = postSys(c);
      if (sy === 'gov') return;
      docs++;
      var pack = AP.build(s4, c, s4.lv);
      var files = (pack && pack.files) || [];
      chk(files.length > 0, '系统口文书为空：' + c.title);
      var seq = files.map(function (d) { return d.type; });
      seqTally[sy + '：' + seq.join('+')] = (seqTally[sy + '：' + seq.join('+')] || 0) + 1;
      /* 党委/民代会/法检监/纪委都不走政府任免 C（公安是政府组成部门，走 C 正常，不在此列） */
      if (sy !== 'police') {
        chk(seq.indexOf('C') < 0, sy + ' 岗位不该走政府任免 C：' + seq.join(',') + '（' + c.title + '）');
      }
      files.forEach(function (d) {
        var txt = [d.org, d.docTitle, d.body, d.to].join('\n');
        var m = /undefined|NaN|委员会委员会|人民政府人民政府|委委组织部/.exec(txt);
        if (m) {
          docBad++;
          console.log('     !! ' + c.title + ' / ' + d.type + ' 命中「' + m[0] + '」：' + d.org + ' | ' +
            (d.docTitle || ''));
        }
        chk(!d.red || !d.red.length, '红线告警：' + c.title + ' / ' + d.type + ' ' + JSON.stringify(d.red));
      });
    });
  }
}
Object.keys(seqTally).sort().forEach(function (k) { console.log('   ' + k + '  ×' + seqTally[k]); });
console.log('   系统口文书 ' + docs + ' 份，异常 ' + docBad + ' 处');
chk(docBad === 0, '文书出现叠字/undefined ' + docBad + ' 处');

/* ---------------- ⑤ 落定后职名保留 ---------------- */
console.log('=== ⑤ 落定 + refresh 后职名是否保留 ===');
var keepBad = 0, applied = {};
for (var lv3 = 1; lv3 <= 9; lv3++) {
  var s5 = ST.model.create(7000 + lv3, {});
  s5.lv = lv3;
  PP.init(s5, ST.svc.rng.stream(s5, 'post'));
  PP.refresh(s5, false);
  var p5 = OF.makePending(s5, 'promote');
  if (!p5) continue;
  var idx = -1;
  p5.list.forEach(function (c, j) { if (idx < 0 && postSys(c) !== 'gov') idx = j; });
  if (idx < 0) continue;
  var want = p5.list[idx].title, wantDept = p5.list[idx].deptName;
  OF.apply(s5, idx);
  PP.refresh(s5, false);          /* 读档/月份推进都会走这里 */
  applied[postSys(s5.post)] = PP.display(s5);
  if (s5.post.title !== want) {
    keepBad++;
    console.log('     !! lv' + lv3 + ' 「' + want + '」被 refresh 改成「' + s5.post.title + '」');
  }
  chk(s5.post.deptName === wantDept || s5.post.deptName, 'lv' + lv3 + ' 落定后 unit 丢失');
  var disp = PP.display(s5);
  if (/undefined|NaN/.test(disp)) { keepBad++; console.log('     !! 显示异常：' + disp); }
}
Object.keys(applied).forEach(function (k) { console.log('   ' + k + ' → ' + applied[k]); });
chk(keepBad === 0, '落定后职名被改写 ' + keepBad + ' 次');

console.log(bad ? ('❌ 系统口入池校验 ' + bad + ' 处不符') : '✅ 系统口入池校验全部通过');
process.exit(bad ? 1 : 0);
