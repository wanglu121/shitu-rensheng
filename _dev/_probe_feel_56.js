'use strict';
/* ============================================================================
 * _dev/_probe_feel_56.js —— M1 #5/#6 体感探针（真实跑批，不是结构单测）
 * ----------------------------------------------------------------------------
 * 纪律：测试全绿≠玩家体验对；探针加载走 _loadbrowser.js（按 index.html 全序），
 *   办理逻辑复制 _dev/balance.js 的 play 本体（markDone→apply.delta→nextMonth）。
 *   真实跑批很重（实测 240 月≈53s），故一局多用、2 seed×12 年，避免探针自身超时。
 *
 * 回答三个玩家体感问题：
 *   A. #5：新链能否靠生成规则自然起链、被玩家撞见？同主题多格位呈现不同文案？
 *   B. #6：一局里四层节奏有无起伏（蛰伏/机遇/危机），不是匀速流水账？
 *   C. 品质标杆：真实跑批不破坏"优秀也止步于约束"的诚实（无一路升天）。
 * 只读探针。跑：node _dev/_probe_feel_56.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, G = ST.svc.gen, AP = ST.svc.apply;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

/* ---- 真实跑批（照抄 balance.js play 本体），额外记录体感数据 ---- */
function play(seed, years) {
  var s = E.newRun(seed, {}), startLv = s.lv;
  var seenMatter = {}, titleByMatter = {}, matterCards = 0;
  var chanceM = 0, crisisM = 0, pureDailyM = 0, totM = 0;
  for (var i = 0; i < years * 12 && !s.over; i++) {
    var list = G.instances(s).filter(function (e) { return !e.done && !e.incident; });
    list.sort(function (a, b) { return (b.size || 1) - (a.size || 1); });
    list.forEach(function (ev) {
      if (!ev.matter) return;
      matterCards++;
      seenMatter[ev.matter.matterId] = (seenMatter[ev.matter.matterId] || 0) + 1;
      var key = ev.matter.matterId + '|' + ev.matter.sliceKey;
      if (!titleByMatter[key]) titleByMatter[key] = ev.title;
    });
    var left = G.slotsLeft(s);
    for (var j = 0; j < list.length && left > 0; j++) {
      var ev = list[j], pick = null;
      ev.opts.forEach(function (o) { if (o.tier === 'great') pick = o; });
      if (!pick) ev.opts.forEach(function (o) { if (o.tier === 'good') pick = o; });
      if (!pick) pick = ev.opts[0];
      var rec = G.markDone(s, ev.uid, ev.opts.indexOf(pick));
      if (!rec) continue;
      AP.delta(s, rec.d || {}, { tier: rec.tier, source: rec.source, style: rec.style });
      left--;
    }
    E.nextMonth(s);
    /* 关键（_dev/balancecheck.js 的正确跑批本体）：晋升/调动产生待择岗后必须 resolve，
     * 否则 pendingOffer 会卡住后续所有人事窗口（promote.js:330 直接拒）——
     * balance.js 的旧 play 漏了这行，照抄会导致"great 打法 12 年 lv0"的假失败。 */
    if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
    var last = s.rhythmLog && s.rhythmLog[s.rhythmLog.length - 1];
    if (last) {
      totM++;
      if (last.crisis > 0) crisisM++;
      if (last.opportunity > 0) chanceM++;
      if (!last.crisis && !last.opportunity && !last.mainline) pureDailyM++;
    }
  }
  return { s: s, gain: s.lv - startLv, seenMatter: seenMatter, matterCards: matterCards,
           titleByMatter: titleByMatter, chanceM: chanceM, crisisM: crisisM,
           pureDailyM: pureDailyM, totM: totM };
}

var seeds = [11, 22];
var runs = seeds.map(function (sd) { return play(sd, 12); });

console.log('[A] #5 新链真实可撞见（不手动 begin，靠生成规则自然起）');
var landSeen = 0, meetingSeen = 0, allMatter = 0;
runs.forEach(function (r) {
  landSeen += (r.seenMatter['land-cycle'] || 0);
  meetingSeen += (r.seenMatter['meeting-cycle'] || 0);
  Object.keys(r.seenMatter).forEach(function (k) { allMatter += r.seenMatter[k]; });
});
chk(allMatter > 0, 'Matter 切面 2 seed×12 年合计被撞见 ' + allMatter + ' 次');
chk(landSeen > 0, 'land-cycle 自然起链后被撞见 ' + landSeen + ' 次');
chk(meetingSeen > 0, 'meeting-cycle 自然起链后被撞见 ' + meetingSeen + ' 次');

console.log('[B] #5 同主题多格位不同文案（换岗体感）');
var landTitles = {}, anyMatterTitles = {};
runs.forEach(function (r) {
  Object.keys(r.titleByMatter).forEach(function (k) {
    anyMatterTitles[r.titleByMatter[k]] = 1;
    if (k.indexOf('land-cycle|') === 0) landTitles[r.titleByMatter[k]] = 1;
  });
});
chk(Object.keys(anyMatterTitles).length > 2,
  'Matter 切面真实呈现 ' + Object.keys(anyMatterTitles).length + ' 种不同文案（非千人一面）');
console.log('        land 主题不同切面文案数：' + Object.keys(landTitles).length);

console.log('[C] #6 四层节奏有起伏');
var crisisM = runs.reduce(function (a, r) { return a + r.crisisM; }, 0);
var chanceM = runs.reduce(function (a, r) { return a + r.chanceM; }, 0);
var pureM = runs.reduce(function (a, r) { return a + r.pureDailyM; }, 0);
var totM = runs.reduce(function (a, r) { return a + r.totM; }, 0);
chk(chanceM > 0, '机遇月 ' + chanceM + '/' + totM + '（改变轨迹的窗口出现）');
chk(pureM > 0, '纯日常蛰伏月 ' + pureM + ' 个（呼吸感：不是月月有戏）');
console.log('       危机月 ' + crisisM + '/' + totM + '（低频突发，真源"危机少量"）');

console.log('[D] 品质标杆未冲淡（真实跑批有成长但不一路升天）');
var lvs = runs.map(function (r) { return r.s.lv; });
var maxLv = Math.max.apply(null, lvs);
chk(maxLv >= 2, '2 seed 全程 great 12 年最高 lv' + maxLv + '（≥2，great 打法确有新内容驱动的正常成长）');
chk(maxLv <= 8, '最高 lv' + maxLv + ' ≤8（12 年未冲顶，位置/年限/年龄约束仍诚实）');

console.log(bad ? 'FEEL-56 PROBE FAIL ' + bad : 'FEEL-56 PROBE PASS');
process.exit(bad ? 1 : 0);
