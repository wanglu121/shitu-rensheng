'use strict';
const assert = require('node:assert/strict');
const { ST, bad } = require('./_loadbrowser')({skipBoot:true});
assert.deepEqual(bad, []);
const E = ST.rt.engine, C = ST.cfg.posts;
const {promote:P, salary:S, postpath:PP, rng:R, offers:OF, punish:PUN, expense:X, gen:G} = ST.svc;

for (const [education, age, lv, bands] of [
  ['bachelor',22,0,['town','county']], ['master',24,1,['county','city','province']],
  ['doctor',27,2,['city','province','central']]
]) for (let seed = 100; seed < 110; seed++) {
  const s=E.newRun(seed,{education}), withOrigin=E.newRun(seed,{education,origin:'merchant'});
  assert.deepEqual([s.education,s.age,s.lv],[education,age,lv]);
  assert.ok(bands.includes(s.post.band));
  assert.deepEqual(withOrigin.attrs,s.attrs);
  assert.equal('origin' in withOrigin,false);
}
const s = E.newRun(750006);
ST.svc.entry.accept(s);
s.age=55;s.date={y:32,m:6};s.stats.months=377;s.lastPromoMonth=12;s.lastMoveMonth=12;
s.perf.band='excellent';s.perfPlan=null;s.punish=[];s.polLedger=[];
for (const [lv, need] of [[7,122],[8,286],[9,357],[10,357],[11,462]]) {
  s.lv=s.post.lv=lv;
  assert.equal(P.canApply(s).items.find(x=>x.key==='pol').need,need);
}
assert.deepEqual([2,4,6,8,12,13].map(G.innerRatio),[5/6,4/6,3/6,2/6,1/6,1/6]);
s.post=PP.sysCandidate(s,R.at(s.seed,'equal-rank'),{band:'central',lv:12,entry:C.centralSeats(12).find(x=>x.title==='总理')});
s.lv=12;
S.init(s);
const base=s.pay.base, previousTenure=s.lastPromoMonth;
const living=X.parts(s).find(x=>x.key==='living').amount;
assert.equal(E.retireAge(s),75);
OF.makePending(s,'rotate');
const next=s.pendingOffer.list.findIndex(c=>c.lv===13);
assert.ok(OF.apply(s,next));
assert.deepEqual([s.lv,s.pay.base,s.pay.pendingPost,s.lastPromoMonth],[13,base,0,previousTenure]);
assert.equal(X.parts(s).find(x=>x.key==='living').amount,living,'正国调分工不改变同档生活费');
assert.equal(E.retireAge(s),75);
assert.equal(PUN.add(s,'demote').demoteTo,11);
assert.equal(s.pendingOffer.list[0].lv,11);
assert.ok(OF.apply(s,0));
assert.equal(s.lv,11);
assert.equal(E.retireAge(s),70);
console.log('PASS：学历、出身隔离、各职级政绩门槛、内外务配额、正国平调和实际降级');
