'use strict';
/* 真实各类月事件：单项查询与整月重建等价，只构建命中项、不推进持久 RNG。 */
const assert = require('assert');
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, P = ST.svc.project;
const s = E.newRun(73116);
ST.svc.entry.accept(s);
const p = P.start(s, { name: '查询测试工程', size: 1.5, cluster: 'transport' });
s.monthEvents.items = s.monthEvents.items.concat([
  { uid: 'ch:' + p.id + ':0', chain: true },
  { uid: 'lookup-follow', tplId: 'flw.K1.a', follow: true,
    fw: { v: 2, ring: 1, route: 'key', subject: '原事项', origin: '原事项' } },
  { uid: 'lookup-derived', tplId: 'gov.C4.a', derived: true, origin: '原事项', skipMonths: 3 },
  { uid: 'lookup-incident', tplId: 'gov.C4.a', incident: true },
  { uid: 'lookup-link', tplId: 'gov.C4.a', link: { nodeId: 'lookup', linkId: 'lookup' } }
]);
const rng = JSON.stringify(s.rng), expected = G.instances(s);
let builds = 0, chains = 0, checks = 0;
const build = I.build, makeChain = P.makeInstance;
I.build = function () { builds++; return build.apply(this, arguments); };
P.makeInstance = function () { chains++; return makeChain.apply(this, arguments); };
try {
  expected.forEach(ins => {
    builds = 0; chains = 0;
    assert.deepStrictEqual(G.byUid(s, ins.uid), ins);
    assert.strictEqual(builds + chains, 1, '每次只构建一个命中项：' + ins.uid);
    assert.strictEqual(JSON.stringify(s.rng), rng);
    checks += 3;
  });
  builds = 0; chains = 0;
  assert.strictEqual(G.byUid(s, 'missing'), null);
  assert.strictEqual(builds + chains, 0);
  const uid = expected.find(ins => !ins.chain).uid;
  for (let n = 0; n < 200; n++) G.byUid(s, uid);
  assert.strictEqual(builds, 200, '200 次查询只构建 200 张卡');
  checks += 3;
} finally { I.build = build; P.makeInstance = makeChain; }
console.log(checks + '/' + checks + ' PASS：各类单事件查询与确定性');
