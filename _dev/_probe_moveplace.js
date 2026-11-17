/* ============================================================================
 * _dev/_probe_moveplace.js —— 调动地区分布探针（用户 2026-11-18）
 * ----------------------------------------------------------------------------
 * 用户口径：县级及以下岗位变化大部分留原地区；副处级之后逐步跨地区；
 * 恢复基层履历导向的下派路径（局长→镇长、主任→乡党委书记、副职→副镇长）。
 * 本探针统计晋升/重用池候选的「留原县比例」「下派乡镇比例」「跨地区比例」。
 * 用法：node _dev/_probe_moveplace.js
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var PP = ST.svc.postpath, OF = ST.svc.offers, E = ST.rt.engine;
function mk(seed, lv, title, deptName) {
  var s = E.newRun(seed, {});
  s.lv = lv;
  PP.init(s, ST.svc.rng.stream(s, 'post'));
  s.post = { band: 'county', kind: /副/.test(title) ? 'deputy' : 'chief', title: title,
    deptName: deptName, sys: 'gov', core: 0.7, lv: lv, depth: 1,
    prov: s.post.prov, city: s.post.city, county: s.post.county,
    org: { band: 'county', top: deptName } };
  s.stats.months = 200; s.lastMoveMonth = 100; s.lastPromoMonth = 50;
  return s;
}
function stat(label, s, type, batches) {
  var same = 0, town = 0, cross = 0, tot = 0, tags = {};
  for (var i = 0; i < batches; i++) {
    var pend = OF.makePending(s, type);
    if (!pend) continue;
    pend.list.forEach(function (c) {
      tot++;
      if (c.band === 'town') { town++; tags[c.tag || '?'] = (tags[c.tag || '?'] || 0) + 1; }
      else if (c.county === s.post.county) same++;
      else cross++;
    });
    /* 重置岗位年限，避免多年限影响 */
    s.lastMoveMonth = s.stats.months;
  }
  console.log(label + ': 共' + tot + ' 候选 | 留原县=' + (100 * same / tot).toFixed(1) + '%' +
    ' 下派乡镇=' + (100 * town / tot).toFixed(1) + '% 跨地区=' + (100 * cross / tot).toFixed(1) + '%' +
    (Object.keys(tags).length ? ' | 乡镇席标签=' + JSON.stringify(tags) : ''));
}
var s3 = mk(88001, 3, '局长', '随云县住房和城乡建设局');
stat('lv3 局长·晋升池', s3, 'promote', 120);
stat('lv3 局长·重用池', s3, 'reuse', 120);
var s3b = mk(88002, 3, '主任', '随云县发展改革委员会');
stat('lv3 主任·重用池', s3b, 'reuse', 120);
var s2 = mk(88003, 2, '副局长', '随云县住房和城乡建设局');
stat('lv2 副局长·晋升池', s2, 'promote', 120);
var s4 = mk(88004, 4, '副县长', '随云县人民政府');
stat('lv4 副县长·晋升池', s4, 'promote', 120);
stat('lv4 副县长·重用池', s4, 'reuse', 120);
