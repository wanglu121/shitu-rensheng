/* ============================================================================
 * _dev/_probe_govtitle.js —— #296 非政法部门职位名层级生成排查（2026-11-25）
 * 用户口径：不是做「处科副科长」连用扫描，而是检查非政法部门能否像政法口
 * （sysPosts 建制生成）一样，在各级（省/市/县/乡/中央）都生成正确的岗位——
 * 不能只生成厅局司，下面的处和科直接拼接。
 *
 * 本探针对政府口（gov）每个 band × lv 生成候选，检查：
 *   ① 标题是否等于 TITLE[band][lv]（阶梯名正确）
 *   ② kind 是否与标题匹配（chief/deputy/exec/inner/staff 不串档）
 *   ③ 内设机构层级（org.top/mid/sec/sub）与 DEPTH 是否一致
 *      —— 厅局司本级岗不应挂处/科，处/科岗应挂在正确的内设层级
 *   ④ 标题后缀与内设单位后缀是否匹配（司长挂司、处长挂处、科长挂科…）
 *
 * 跑：node _dev/_probe_govtitle.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/appoint.js', 'L2-services/offers.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, C = ST.cfg.posts, N = ST.content.names;

var fails = 0, total = 0;
function fail(msg) { fails++; console.log('  ✗ ' + msg); }
function ok(msg) { console.log('  ✓ ' + msg); }

/* 标题后缀 → 期望内设单位后缀（司长→司、处长→处、科长→科、股长→股） */
var TITLE_SUFFIX = { 司长: '司', 副司长: '司', 处长: '处', 副处长: '处',
  科长: '科', 副科长: '科', 股长: '股', 副股长: '股' };

/* 对每个 band × lv 生成政府口候选，扫描标题/机构匹配 */
var BANDS = ['national', 'province', 'city', 'county', 'town'];
var NL = (ST.cfg.ranks && ST.cfg.ranks.count) || 14;

console.log('== #296 政府口各级岗位生成扫描 ==');

BANDS.forEach(function (band) {
  var row = C.TITLE[band] || C.TITLE.county;
  var depthRow = C.DEPTH[band] || {};
  var line = [];
  for (var lv = 0; lv < NL; lv++) {
    var title = row[lv];
    if (!title) continue;
    var depth = depthRow[lv] != null ? depthRow[lv] : 1;
    /* 政府口候选：不指定 dept，让 candidate 从部门池随机抽 */
    var s = ST.model.create(5000 + lv, {});
    s.seed = 5000 + lv; s.name = '许亮和'; s.lv = lv;
    s.post = {
      band: band, prov: '北原省', city: '临州市', county: '河东县', town: '青坪镇',
      deptName: '', title: title, kind: 'staff', lv: lv, sys: 'gov',
      org: { top: '', mid: '', sec: '', sub: '' },
      core: 0.5, circle: 0, line: 'gov', standing: false
    };
    s.postYears = 1;
    /* 用 PP.candidate 生成同 band 同 lv 的政府口候选 */
    var c = PP.candidate(s, ST.svc.rng.stream(s, 'probe'), { band: band, lv: lv });
    if (!c) { line.push(lv + ':' + title + '(空)'); continue; }
    total++;
    /* ① 标题匹配：阶梯名，或其合法变体——
     *    · 政府序列委员会部门正副职改称主任/副主任（govCommitteeTitle）；
     *    · 政府秘书长/副秘书长兼办公厅主任（govSecretary 同格位变体）；
     *    · national lv10 政务委员/政务院秘书长（GRADE_SPEC 分档）；
     *    · 常务前缀（execName）。 */
    var exp = [title];
    if (C.govCommitteeTitle) exp.push(C.govCommitteeTitle(title));
    if (band === 'national' && lv === 10) exp = exp.concat(['政务委员', '政务院秘书长']);
    if (band === 'province' && lv === 7) exp = exp.concat(['省政府秘书长', '省政府副秘书长兼办公厅主任']);
    if (band === 'city' && lv === 5) exp.push('市政府秘书长兼办公室主任');
    if (band === 'county' && lv === 3) exp.push('县政府办公室主任');
    exp = exp.concat(exp.map(function (t) { return '常务' + t; }));
    if (exp.indexOf(c.title) < 0) {
      fail(band + ' lv' + lv + '：标题「' + c.title + '」不在阶梯「' + title + '」及其合法变体中');
    }
    /* ② 机关本级领导岗（部长/副部长/厅长/局长/主任/副主任等，unitSuf 为空）
     *    不挂内设——厅局司本级不应挂处科；
     *    司长/处长/科长等内设正副职（unitSuf 非空）必须落到带对应后缀的单位，
     *    由下面 ③④ 校验；科员/主任科员等非领导职务允许落内设单位（办公地点）。 */
    var uSufC = PP.unitSuf ? PP.unitSuf(c.title) : '';
    var hasMid = !!(c.org && c.org.mid);
    var hasSec = !!(c.org && c.org.sec);
    var hasSub = !!(c.org && c.org.sub);
    if (!uSufC && (c.kind === 'chief' || c.kind === 'deputy' || c.kind === 'exec') && hasMid) {
      fail(band + ' lv' + lv + '（' + c.title + '）：机关本级领导岗却挂了内设「' + c.org.mid + '」——厅局司本级不应挂处科');
    }
    if (depth >= 2 && !hasMid && !hasSec && !hasSub && c.kind === 'inner') {
      fail(band + ' lv' + lv + '（' + title + '）：内设岗（kind=inner）却无内设机构——处/科岗应挂内设层级');
    }
    /* ③ 标题后缀与内设单位后缀匹配（inner 岗：司长挂司、处长挂处…） */
    var suffix = TITLE_SUFFIX[c.title] || TITLE_SUFFIX[title];
    if (suffix && c.kind === 'inner') {
      var orgMid = (c.org && c.org.mid) || '';
      var orgSec = (c.org && c.org.sec) || '';
      var orgSub = (c.org && c.org.sub) || '';
      var allInner = [orgMid, orgSec, orgSub].filter(Boolean);
      var matched = allInner.some(function (x) { return new RegExp(suffix + '$').test(x); });
      if (!matched) {
        fail(band + ' lv' + lv + '（' + title + '）：内设岗机构「' + allInner.join('/') + '」后缀不含「' + suffix + '」——标题与内设拼接错位');
      }
    }
    line.push(lv + ':' + c.title + '[' + (c.kind) + ']' + (c.org.mid ? '·' + c.org.mid : ''));
  }
  if (!line.length) { console.log('  · ' + band + '：无有效职级'); return; }
  ok(band + '：' + line.join('  '));
});

/* 对照：政法口 sysPosts 各级都能生成正确岗位（用户要求「像政法口一样」） */
console.log('== 对照：政法口 sysPosts 各级岗位（应为正确建制） ==');
BANDS.forEach(function (band) {
  var line = [];
  for (var lv = 0; lv < NL; lv++) {
    var sp = C.sysPosts(band, lv) || [];
    if (!sp.length) continue;
    line.push(lv + ':' + sp.map(function (e) { return e.sys + '/' + e.title; }).join(','));
  }
  if (line.length) ok(band + '：' + line.join('  '));
});

console.log('\n结果：' + (fails ? fails + ' 项失败' : '全部通过') + '（扫描 ' + total + ' 个政府口候选）');
process.exit(fails ? 1 : 0);
