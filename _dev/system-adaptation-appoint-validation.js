'use strict';
/* 系统适配审计修复验证：来源座位路径池构成（前后对照）+ 高配文书原文
* + P0 假结论拦截。基线数字来自审计报告（修复前抽样），本脚本复跑
* 修复后池构成并断言方向与量级。运行：node _dev/system-adaptation-appoint-validation.js
*/
const ST = require('./_loadall')();
const OF = ST.svc.offers, PP = ST.svc.postpath, AP = ST.svc.appoint;
const PLACE = { prov: ST.content.names.prov[0], city: ST.content.names.city[0],
county: ST.content.names.county[0], town: ST.content.names.town[0]};
let failures = 0;
function check(name, ok, detail) {
console.log((ok? ' PASS ': ' FAIL ') + name + (detail? ' — ' + detail: ''));
if (!ok) failures++;
}
function pct(n, d) { return d? (100 * n / d).toFixed(1) + '%': '-';}

function mk(seed, lv, post) {
const s = ST.model.create(seed, {});
s.seed = seed; s.name = '许亮和'; s.lv = lv; s.date = { y: 10, m: 6}; s.postYears = 3;
s.post = Object.assign({ prov: PLACE.prov, city: PLACE.city, county: PLACE.county,
town: PLACE.town, lv, core: 1, circle: 1, depth: 1, standing: true}, post);
return s;
}
const SRC = {
countyMayor: seed => mk(seed, 6, { band: 'county', title: '县长', kind: 'chief', sys: 'gov',
deptName: PLACE.county + '人民政府', org: { top: PLACE.county + '人民政府', mid: '', sec: '', sub: ''}, line: 'gov'}),
countySec: seed => mk(seed, 6, { band: 'county', title: '书记', kind: 'chief', sys: 'party',
deptName: PLACE.county + '委', org: { top: '县委', mid: '', sec: '', sub: ''}, line: 'party-lead'}),
provSec: seed => mk(seed, 10, { band: 'province', title: '书记', kind: 'chief', sys: 'party',
deptName: PLACE.prov + '委', org: { top: '省委', mid: '', sec: '', sub: ''}, line: 'party-lead'}),
ministry: seed => mk(seed, 6, { band: 'central', title: '处长', kind: 'inner', sys: 'gov',
deptName: '民政部', org: { top: '民政部', mid: '社会救助司', sec: '综合处', sub: ''},
line: 'mca', depth: 3, standing: false, core:.7, circle: 0}),
lv12: seed => mk(seed, 12, { band: 'central', title: '总理', kind: 'chief', sys: 'gov',
deptName: '政务院', org: { top: '政务院', mid: '', sec: '', sub: ''}, line: 'gov'}),
};

function sample(srcFn, type, pools, senior) {
const m = { pools: 0, n: 0, vice: 0, viceCmt: 0, execVice: 0, standing: 0,
provDep: 0, reuseSig: 0, countyChief: 0, alienSame: 0, fakeTag: 0,
peopleCongress: 0, linjiang: 0, linjiangPools: 0, committeeHat: 0,
chairmanPools: 0, ministryDep: 0, genericReason: 0};
for (let seed = 1000; seed < 1000 + pools; seed++) {
const s = srcFn(seed);
const list = senior? OF.seniorSeats(s, 10): OF.build(s, type);
m.pools++; m.n += list.length;
let hasLinjiang = false, hasChairman = false;
for (const c of list) {
const t = c.title || '';
if (/副市长/.test(t)) { m.vice++; if (c.standing) m.viceCmt++; if (c.kind === 'exec') m.execVice++;}
if (c.sys === 'party' && c.standing &&!c.highConfig) m.standing++;
if (c.band === 'province' && /副厅长/.test(t)) m.provDep++;
if (c.signal === 'reuse') m.reuseSig++;
if (c.band === 'county' && (t === '县长' || (t === '书记' && c.sys === 'party'))) m.countyChief++;
if (t === s.post.title && c.county!== s.post.county && c.band === s.post.band) m.alienSame++;
if (/进入常委会/.test(c.tag || '') &&!c.standing &&!c.highConfig) m.fakeTag++;
if (c.sys === 'peoplecongress' && /副主任/.test(t)) m.peopleCongress++;
if (c.prov === '临江省' && t === '书记') { m.linjiang++; hasLinjiang = true;}
if ((c.hats || []).includes('政议局委员')) m.committeeHat++;
if (t === '主席') hasChairman = true;
if (c.band === 'central' && /副司长/.test(t)) m.ministryDep++;
if ((c.transitionReason || '') === '按目标职级任职') m.genericReason++;
}
if (hasLinjiang) m.linjiangPools++;
if (hasChairman) m.chairmanPools++;
}
return m;
}

console.log('== 池构成前后对照（基线=审计修复前，本次复跑 300 池/源） ==');
const mayor = sample(SRC.countyMayor, 'promote', 300);
console.log(`县长晋升: 副市长 24%→${pct(mayor.vice, mayor.n)} 省直副职 45%→${pct(mayor.provDep, mayor.n)} ` +
`党委常委口 15.6%→${pct(mayor.standing, mayor.n)} 副市长常委率 100%→${pct(mayor.viceCmt, mayor.vice)} ` +
`signal重用 93%+→${pct(mayor.reuseSig, mayor.n)} 池均 ${(mayor.n / mayor.pools).toFixed(2)}`);
check('县长副市长为最大去向且高于基线', mayor.vice > mayor.provDep && mayor.vice / mayor.n > 0.24);
check('县长党委常委口低于基线', mayor.standing / mayor.n < 0.156);
check('副市长常委概率化（非全标）', mayor.viceCmt > 0 && mayor.viceCmt < mayor.vice);
check('signal 重用去通胀', mayor.reuseSig / mayor.n < 0.6);
check('择岗理由不再全是按目标职级任职', mayor.genericReason === 0);

const sec = sample(SRC.countySec, 'promote', 300);
console.log(`县委书记晋升: 常委口 18.8%→${pct(sec.standing, sec.n)}（县长 ${pct(mayor.standing, mayor.n)}） ` +
`副市长 ${pct(sec.vice, sec.n)} 常务副市长 ${sec.execVice} 个 副市长常委率 ${pct(sec.viceCmt, sec.vice)} ` +
`signal重用 ${pct(sec.reuseSig, sec.n)} 池均 ${(sec.n / sec.pools).toFixed(2)}`);
check('书记常委口明显重于县长', sec.standing / sec.n > mayor.standing / mayor.n * 1.4);
check('县委书记可抽常务副市长（canExec 按落点）', sec.execVice > 0);
check('书记池满额', sec.n / sec.pools >= 7.9);

const prov = sample(SRC.provSec, 'promote', 300, true);
console.log(`省委书记中央池: 民大副主任 33.9%→${pct(prov.peopleCongress, prov.n)} ` +
`临江 3.9%→${pct(prov.linjiang, prov.n)}（入池率 ${pct(prov.linjiangPools, prov.pools)}） ` +
`委员帽 47.5%→${pct(prov.committeeHat, prov.n)} 池均 ${(prov.n / prov.pools).toFixed(2)}`);
check('民大副主任删强制席', prov.peopleCongress / prov.n < 0.15);
check('临江权重提升', prov.linjiang / prov.n > 0.039);
check('委员帽权重提升', prov.committeeHat / prov.n > 0.475);

const minP = sample(SRC.ministry, 'promote', 300);
const minR = sample(SRC.ministry, 'reuse', 300);
const minT = sample(SRC.ministry, 'rotate', 300);
console.log(`部委处长晋升: 部委副司长 ${pct(minP.ministryDep, minP.n)} 副市长 ${pct(minP.vice, minP.n)} signal重用 ${pct(minP.reuseSig, minP.n)}`);
console.log(`部委处长平级: 县主官/池 重用 ${(minR.countyChief / minR.pools).toFixed(2)} 轮岗 ${(minT.countyChief / minT.pools).toFixed(2)}（基线 1.39）`);
check('部委处长下行县主官降频且每池≤1', minR.countyChief / minR.pools < 0.8 && minT.countyChief / minT.pools < 0.8);

for (const [name, fn] of [['县长', SRC.countyMayor], ['县委书记', SRC.countySec]]) {
for (const type of ['reuse', 'rotate']) {
const m = sample(fn, type, 200);
console.log(`${name}${type === 'reuse'? '重用': '轮岗'}: 异地同职 ${pct(m.alienSame, m.n)}（基线≈100%） 造假tag ${m.fakeTag} 池均 ${(m.n / m.pools).toFixed(2)}`);
check(`${name}${type} 非全异地同职且 tag 不造假`, m.alienSame / m.n < 0.6 && m.fakeTag === 0);
}
}

const lv12 = sample(SRC.lv12, 'reuse', 200);
console.log(`lv12 交流池: 主席入池率 ${pct(lv12.chairmanPools, lv12.pools)}（基线必现） 池均 ${(lv12.n / lv12.pools).toFixed(2)}`);
check('主席席空缺门', lv12.chairmanPools / lv12.pools < 0.4);

/* 破格跨度 */
let skipBad = 0, skipN = 0;
for (let seed = 2000; seed < 2150; seed++) {
for (const fn of [SRC.countyMayor, SRC.countySec]) {
const s = fn(seed); s._skipLevel = true;
for (const c of OF.build(s, 'promote')) {
skipN++;
if (c.title === '市长' || (c.band === 'city' && c.title === '书记' && c.sys === 'party')) skipBad++;
}
}
}
console.log(`破格县主官: 候选 ${skipN} 直达市长/市委书记 ${skipBad}`);
check('破格不直达市长/市委书记', skipBad === 0 && skipN > 0);

/* signal / qualifier 呈现 */
check('入职科员不标重用',
OF.signalOf({ lv: 1, kind: 'staff', type: 'promote'}, null) === 'train' &&
OF.signalOf({ lv: 1, kind: 'staff', type: 'reuse'}, null) === 'level');
const qState = SRC.countyMayor(3000);
qState.post = Object.assign({}, qState.post, { kind: 'exec', title: '常务副县长'});
check('qualifier 不直述含金量',!/含金量/.test(PP.qualifier(qState)), PP.qualifier(qState));

/* attachContest 落选删席 */
function highCand(seat) {
return { band: 'city', lv: 7, title: '书记', kind: 'chief', sys: 'party',
deptName: PLACE.county + '委', org: { top: '县委', mid: '', sec: '', sub: ''},
prov: PLACE.prov, city: PLACE.city, county: PLACE.county,
highConfig: { localBand: 'county', seat}, hats: ['民大常委会主任'],
standing: seat === 'standing', line: 'party-lead', core: 1, type: 'promote'};
}
let contestOk = false, contestDetail = '';
for (let seed = 4000; seed < 4400 &&!contestOk; seed++) {
const s = SRC.countySec(seed);
const filler = OF.build(SRC.countySec(seed), 'promote')
.filter(c =>!c.highConfig &&!c.standing).slice(0, 4);
const hc = highCand('standing');
const pend = { type: 'promote', list: [hc].concat(filler)};
const item = OF.attachContest(s, pend);
if (item &&!item.playerWon) {
contestOk =!pend.list.includes(hc) && hc.contestLost === true &&
pend.list.length === filler.length &&
!item.lines.join('').includes('评分') &&
item.lines.join('').includes('任前公示');
contestDetail = `seed=${seed} 剩余候选 ${pend.list.length} 文案含程序链=${item.lines.join('').includes('任前公示')}`;
}
}
check('attachContest 落选席移除不可任命（无假结论）', contestOk, contestDetail);

/* apply：书记 line 落账 + 归档摘要不泄露 pv */
{
const s = SRC.countyMayor(5000);
const cand = { band: 'county', lv: 6, title: '书记', kind: 'chief', sys: 'party',
deptName: PLACE.county + '委', org: { top: '县委', mid: '', sec: '', sub: ''},
prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
standing: true, line: 'gov', core: 1, pv: 0.87, type: 'reuse', tag: '异地交流任职'};
s.pendingOffer = { type: 'reuse', list: [cand], targetLv: 6};
const r = OF.apply(s, 0);
const summaries = (s.docs || []).map(d => d.summary || '').join(' ');
check('书记落岗 post.line=party-lead',!!r && s.post.line === 'party-lead', s.post.line);
check('归档摘要不泄露 pv/coreName',!/pv|部门，/.test(summaries), summaries.slice(0, 80));
}

/* 高配文书原文 */
console.log('\n== 高配文书原文 ==');
function showDocs(label, s, cand) {
console.log(`-- ${label}`);
console.log('候选文本:', PP.candText(s, cand));
const pack = AP.appointPack(s, cand, 'promote');
for (const f of pack.files) console.log(`${f.org} | ${f.body}`);
console.log('程序:', pack.procedure || '');
return pack;
}
{
const s = SRC.countySec(6000);
const p1 = showDocs('高配常委兼县委书记', s, highCand('standing'));
const text1 = p1.files.map(f => f.org + f.body).join(' ');
check('高配常委文书不错座', text1.includes('任' + PLACE.city + '委常委') &&
text1.includes('任' + PLACE.county + '委书记') &&
!text1.includes('任' + PLACE.city + '委书记') &&
text1.includes('选举') && text1.includes(PLACE.county + '民大常委会主任'));
const p2 = showDocs('副市长兼县委书记', s, highCand('deputy'));
const text2 = p2.files.map(f => f.org + f.body).join(' ');
check('高配副职文书不错座', text2.includes('任' + PLACE.county + '委书记') &&
text2.includes('提名为' + PLACE.city + '副市长人选') &&
text2.includes('决定任命') &&!text2.includes(PLACE.city + '委常委'));
}
{
const s = SRC.provSec(6001);
const linjiang = { band: 'province', lv: 11, title: '书记', kind: 'chief', sys: 'party',
deptName: '临江省委', org: { top: '省委', mid: '', sec: '', sub: ''},
prov: '临江省', city: PLACE.city, county: PLACE.county,
hats: ['政议局委员', '民大常委会主任'], standing: true, line: 'party-lead', core: 1};
const p = showDocs('临江省委书记', s, linjiang);
const text = p.files.map(f => f.org + f.body).join(' ');
check('临江文书含政议局委员且不重复省委',
text.includes('任政议局委员、临江省委书记') &&
!PP.candText(s, linjiang).includes('临江省委临江省委'));
}
{
const s = SRC.countySec(6002);
const minister = { band: 'city', lv: 7, title: '部长', kind: 'chief', sys: 'party',
deptName: PLACE.city + '委组织部', org: { top: '市委组织部', mid: '', sec: '', sub: ''},
prov: PLACE.prov, city: PLACE.city, county: PLACE.county,
standing: true, line: 'org', core: 1};
const p = showDocs('市委常委组织部长', s, minister);
const text = p.files.map(f => f.org + '|' + f.body).join(' ');
check('常委部长文书含任常委且发文主体正确',
text.includes('任' + PLACE.city + '委常委') && p.files[0].org === PLACE.prov + '委');
}

console.log(failures? `\n${failures} 项失败`: '\n全部通过');
process.exit(failures? 1: 0);
