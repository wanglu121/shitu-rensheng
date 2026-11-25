/* 条线词表端到端验证（2026-11-25 治本）：
 * ① 草原牧区县的组织部部长，office_affairs 词槽只出组织部本行词，不出风味词；
 * ② 草原牧区县的农牧局局长（flavorFit 契合条线），agri_water 词槽仍出风味词；
 * ③ 组织部词槽必出 lineWords.org.office_affairs 里的词（词表层生效）。 */
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst;
const mk = (deptName, flavor) => ({ post: { band: 'county', deptName: deptName }, worldAxis: { flavor: flavor, cause: 'location' }, pay: { region: 'T2' } });
const rng = { next: Math.random, pick: a => a[Math.floor(Math.random() * a.length)] };
let fail = 0;

// ① 组织部 × grassland：office_affairs 槽
const sOrg = mk('县委组织部', 'grassland');
const orgWords = new Set();
for (let i = 0; i < 80; i++) orgWords.add(I.fillSlot(sOrg, rng, 'word', { kind: 'word', cluster: 'office_affairs' }, 1.0, 'office_affairs'));
const LW = ST.content.lineWords.org.office_affairs;
const orgHit = [...orgWords].filter(w => LW.indexOf(w) >= 0);
const flavorLeak = [...orgWords].filter(w => (ST.content.flavorWords.grassland.office_affairs || []).indexOf(w) >= 0);
console.log('组织部词槽样例:', [...orgWords].slice(0, 5).join(' / '));
if (!orgHit.length) { console.log('FAIL 组织部词槽未命中条线词表'); fail++; } else console.log('PASS 组织部词槽命中条线词表 ' + orgHit.length + ' 种: ' + [...new Set(orgHit)].slice(0, 3).join('/'));
if (flavorLeak.length) { console.log('FAIL 组织部词槽漏入风味词: ' + flavorLeak.join('/')); fail++; } else console.log('PASS 草原风味词不再进组织部词槽');

// ② 农牧局 × grassland：agri_water 槽仍出风味词
const sAgri = mk('县农业农村局', 'grassland');
const agriWords = new Set();
for (let i = 0; i < 80; i++) agriWords.add(I.fillSlot(sAgri, rng, 'word', { kind: 'word', cluster: 'agri_water' }, 1.0, 'agri_water'));
const FW = ST.content.flavorWords.grassland.agri_water;
const agriHit = [...agriWords].filter(w => FW.indexOf(w) >= 0);
console.log('农牧局词槽样例:', [...agriWords].slice(0, 5).join(' / '));
if (agriHit.length) console.log('PASS 契合条线仍说地方话 ' + agriHit.length + ' 种: ' + [...new Set(agriHit)].slice(0, 3).join('/'));
else { console.log('FAIL 契合条线的风味词被误杀'); fail++; }

// ③ 法院 × coastal：justice 槽出法院本行词
const sCourt = mk('县人民法院', 'coastal');
const courtWords = new Set();
for (let i = 0; i < 80; i++) courtWords.add(I.fillSlot(sCourt, rng, 'word', { kind: 'word', cluster: 'justice' }, 1.0, 'justice'));
const CW = ST.content.lineWords.court.justice;
const courtHit = [...courtWords].filter(w => CW.indexOf(w) >= 0);
console.log('法院词槽样例:', [...courtWords].slice(0, 5).join(' / '));
if (courtHit.length) console.log('PASS 法院词槽命中本行词表 ' + courtHit.length + ' 种');
else { console.log('FAIL 法院词槽未命中条线词表'); fail++; }

console.log(fail ? '❌ ' + fail + ' 项失败' : '✅ 3/3 全部通过');
process.exit(fail ? 1 : 0);
