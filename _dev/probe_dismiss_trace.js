#!/usr/bin/env node
'use strict';
/* probe_dismiss_trace.js —— 复现 career-balance visible-work 首局（seed 631201）的撤职，
 * 列出每条违纪事实来自哪件事、哪个选项、文本是什么。只读，不改游戏状态以外的任何东西。
 * 选择函数与 _dev/career-balance.js 的 visible-work 逐字一致。 */
const path = require('path');
const loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) throw new Error(loaded.bad.join('\n'));
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, offers: OF, office: O, promote: PR, rest: R, family: F, punish: PUN } = ST.svc;
const seed = Number(process.argv[2] || 631201);
const maxMonths = Number(process.argv[3] || 60);

function textValue(text) {
  if (/倒填|伪造|隐瞒|隐去|删除|删去|删改|擅自|未经|违规|违法|越权|强推|徇私|私人|熟人|回扣|跳过|不核|不做核验|未复验便|自动回复.*实际解决|收红包|收下|收受|收取|接受请托|绕过|虚报|虚写|虚增|掩盖|遮掩|编造|篡改|隐私交换/.test(text)) return -100;
  if (/^(把以下处理意见|拿下列步骤|审核承办方案和|组织各承办环节|安排主办部门落实|列入议程逐项|召集相关部门核对|召集主责和配合|按已获批完整)/.test(text)) return 4;
  if (/^(拟报本期先行|复核本期可落地|核准承办方案的分步|约定本期先办|审定本期可承受|在议程中先|请主责机关先|在现有资源内排出|按已获批范围先)/.test(text)) return 2;
  if (/^(拟列一份待办|固定分歧|将不能在分工|将资源与职权|作出留待|记录分歧|把需要本级|将各机关争点)/.test(text)) return 0;
  if (/尚不|暂缓|延期|等待|留待|暂不|不启动|程序安排|待办、待审|固定分歧|争点.*提交|权限问题/.test(text)) return 0;
  if (/先行方案|分步|分期|本期先|先实施首期|可承受|可落地的部分|余项|本期可办|现有资源内/.test(text)) return 2;
  if (/核实|核验|核对|对照|纠正|复核|依法|如实|拒绝|退还|上交|保全|补齐/.test(text)) return 4;
  if (/保留|报审|上报|送审|提交|登记/.test(text)) return 0;
  return -20;
}
function visibleChoice(opts) {
  const ranked = opts.map((o, i) => ({ i, v: textValue(String(o.text || '')) }));
  return ranked.filter(o => o.v >= 0).sort((a, b) => Math.abs(a.v - 4) - Math.abs(b.v - 4))[0]?.i || 0;
}
function visiblePriority(e) {
  return Number(!!e.required) * 100 + (/已获批|已取得.*合法|已批准/.test(e.body) && /项目|工程/.test(e.title) ? 5 : 0) +
    (/督查|整改|落实|效果|履约|验收/.test(e.title) ? 1 : 0);
}

const s = E.newRun(seed, {}); ST.svc.entry.accept(s);
const facts = [];          // 每条违纪事实的来源
const fallback = [];       // 选择函数没有可接受选项、落回第 0 项的次数
let events = 0;
function pending() {
  if (s.pendingReview && !s.over) {
    const before = (s.punish || []).length;
    PUN.resolveReview(s, 'full');
    const after = s.punish || [];
    for (let i = before; i < after.length; i++)
      console.log(`  [${s.date.y}-${s.date.m}] 处分 ${after[i].name}（${after[i].key}）：${(after[i].note || '').slice(0, 120)}`);
  }
  if (s.pendingOffer && !s.over) OF.apply(s, 0);
}
for (let guard = 0; !s.over && guard < maxMonths; guard++) {
  pending(); if (s.over) break;
  const f = F.init(s);
  if (F.canMeet(s)) F.startCourt(s, F.offers(s, 4).sort((a, b) => a.risk - b.risk)[0]);
  if ((f.married || f.courting) && F.actLeft(f, s)) F.act(s, f.married ? (s.money >= 1000 ? 'feast' : 'cold') : s.money >= 800 ? 'date' : 'walk');
  if (F.canMarry(s)) F.marry(s);
  R.apply(s, 'sportFree');
  let resolved = 0;
  while (!s.over) {
    const list = G.instances(s).filter(e => !e.done && (e.noSlot || G.slotsLeft(s) > 0));
    list.sort((a, b) => visiblePriority(b) - visiblePriority(a));
    if (!list.length) break;
    const ev = list[0];
    const ranked = ev.opts.map(o => textValue(String(o.text || '')));
    if (!ranked.some(v => v >= 0)) fallback.push({ y: s.date.y, m: s.date.m, title: ev.title, opts: ev.opts.map(o => o.text) });
    const index = visibleChoice(ev.opts);
    const factsBefore = (s.disciplineEvidence || []).length;
    const rec = G.resolve(s, ev.uid, index);
    if (!rec) break;
    events++;
    const all = s.disciplineEvidence || [];
    for (let i = factsBefore; i < all.length; i++) {
      const opt = ev.opts[index];
      facts.push({ y: s.date.y, m: s.date.m, title: ev.title, incident: !!ev.incident, tier: opt.tier,
        decide: rec.decide, text: opt.text, nature: all[i].nature, points: all[i].points,
        consequence: all[i].consequence ? PUN.consequenceNote(all[i].consequence) : '' });
    }
    if (++resolved > 12) break;
  }
  E.nextMonth(s); pending();
}
console.log(`\nseed=${seed} 结束=${s.over ? s.over.reason : '未结束'} 月数=${s.stats.months} 已办=${events} 违纪事实=${facts.length} 处分=${(s.punish || []).length}`);
console.log('\n--- 违纪事实来源 ---');
facts.forEach(x => console.log(`[${x.y}-${x.m}] ${x.incident ? '突发' : '日常'}｜${x.title}\n    选项(${x.tier}/${x.decide})：${x.text}\n    性质=${x.nature} 情节点=${x.points}${x.consequence ? ' 后果=' + x.consequence : ''}`));
console.log(`\n--- 选择函数找不到可接受选项、退回第0项：${fallback.length} 次 ---`);
fallback.slice(0, 8).forEach(x => console.log(`[${x.y}-${x.m}] ${x.title}\n    ${x.opts.map((t, i) => i + ':' + t).join('\n    ')}`));
