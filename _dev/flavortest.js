/* 风味语料端到端验证：coastal 地区的 commerce_soe 簇 word 槽应产出风味词 */
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst;
const s = { post: { band: 'county', deptName: '县商务局', core: 0.7 }, worldAxis: { flavor: 'coastal', cause: 'location' }, pay: { region: 'T2' } };
const rng = { next: Math.random, pick: a => a[Math.floor(Math.random() * a.length)] };
const meta = { kind: 'word', cluster: 'commerce_soe' };
const words = new Set();
for (let i = 0; i < 60; i++) words.add(I.fillSlot(s, rng, "word", meta, 1.0, "commerce_soe"));
const FW = ST.content.flavorWords.coastal.commerce_soe;
const hit = [...words].filter(w => FW.indexOf(w) >= 0);
console.log('产出样例:', [...words].slice(0, 6).join(' / '));
console.log(hit.length ? 'PASS 风味词命中 ' + hit.length + ' 种: ' + [...new Set(hit)].slice(0, 4).join('/') : 'FAIL 未命中风味词');
process.exit(hit.length ? 0 : 1);
