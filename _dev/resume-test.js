'use strict';
const assert = require('assert');
const ST = require('./_loadbrowser')({ skipBoot: true }).ST;
const { office: O, offers: OF, punish: PUN, entry: EN } = ST.svc;
const E = ST.rt.engine;
let checks = 0;
function eq(a, b, message) { assert.deepStrictEqual(a, b, message); checks++; }
function ok(a, message) { assert.ok(a, message); checks++; }
function at(s, y, m) {
  s.date = { y, m }; s.stats.months = (y - 1) * 12 + m - 1;
  s.age = 22 + y - 1;
}
const s = E.newRun(61120);
EN.accept(s);
const entry = JSON.parse(JSON.stringify(s.careerPosts[0]));
eq(O.resume(s).length, 2, '入职履历含教育一条与一个任职区间');
eq(O.resume(s)[0].kind, '教育', '教育履历列在任职之前');
ok(/毕业$/.test(O.resume(s)[0].title), '教育履历显示学历档位');
eq(O.resume(s)[1].active, true, '现任区间显示至今');
eq(O.resume(s)[1].end, null, '现任没有虚构结束日期');
ok(O.resume(s)[1].title.endsWith('担任科员'), '入职履历保留实际科员职务');
const originalPlace = ST.svc.postpath.placePath(s);
at(s, 2, 6);
ok(OF.makePending(s, 'promote'), '真实晋升候选可生成');
ok(OF.apply(s, 0), '真实任命能够落地');
let periods = O.resume(s).filter(r => r.kind === '任职');
eq(periods.length, 2, '任命文书不重复生成履历区间');
eq(periods[0].end, { y: 2, m: 6 }, '旧岗以实际任命月份为交接边界');
eq({ y: periods[1].y, m: periods[1].m }, { y: 2, m: 6 }, '新岗从实际任命月份起算');
eq(s.careerPosts[0], entry, '晋升不改写入职地区和职务');
ok(periods[1].title.includes('主任科员'), '任职履历显示实际新职级职务');

at(s, 3, 9);
ok(OF.makePending(s, 'rotate'), '真实轮岗候选可生成');
ok(OF.apply(s, 0), '真实轮岗能够落地');
periods = O.resume(s).filter(r => r.kind === '任职');
eq(periods.length, 3, '异地或异机关任职保留独立区间');
eq(s.careerPosts[0], entry, '轮岗后历史地区不变');
const lastStart = { y: periods[2].y, m: periods[2].m };
at(s, 4, 1);
const beforeRead = JSON.stringify(s);
const a = O.resume(s);
eq(JSON.stringify(s), beforeRead, '渲染履历不改写游戏状态或随机流');
eq(O.resume(s), a, '重复渲染履历结果一致');
eq({ y: a[a.length - 1].y, m: a[a.length - 1].m }, lastStart, '推进月份不生成月度履历');

s.pendingReview = PUN.makeReview(s);
s.reviewRisk = 0; s.attrs.risk = 0;
eq(PUN.resolveReview(s, 'full').outcome, 'none', '真实审查结论为无事');
eq(O.resume(s).filter(r => r.kind === '处分').length, 0, '审查通过不显示在履历');
at(s, 4, 4);
ok(PUN.add(s, 'warn', { note: '经查存在违纪事实', fromReview: true }), '实际处分进入处分记录');
let penalties = O.resume(s).filter(r => r.kind === '处分');
eq(penalties.length, 1, '处分记录和处分文书只显示一次');
eq(penalties[0].title, '受到警告处分', '履历明确显示实际处分结果');
eq(penalties[0].body, '经查存在违纪事实', '处分说明保留');
eq({ y: penalties[0].y, m: penalties[0].m }, { y: 4, m: 4 }, '处分发生月份准确');
eq({ y: O.resume(s).slice(-1)[0].y, m: O.resume(s).slice(-1)[0].m }, lastStart,
  '处分不截断任职区间，现任仍优先显示');
s.punish[0].released = true;
eq(O.resume(s).filter(r => r.kind === '处分').length, 1, '解除处分不抹掉历史处分');

const legacy = JSON.parse(JSON.stringify(s));
delete legacy.careerPosts;
legacy.cvLog = [{ y: 1, m: 1, title: '逐月事件流水', body: '办理材料', ownerPlace: originalPlace }];
legacy.docs.push({ y: 4, m: 2, kind: '审查', title: '审查通过', summary: '未发现违纪事实' });
const legacyBefore = JSON.stringify(legacy);
const restored = O.resume(legacy);
eq(restored.filter(r => r.kind === '任职').length, 3, '旧档从实际任免文书恢复完整任职区间');
eq(restored.filter(r => r.kind === '处分').length, 1, '旧档处分不重复显示');
ok(!restored.some(r => /流水|审查通过|材料/.test(r.title)), '旧档月度事件和无事审查不进入履历');
ok(restored.filter(r => r.kind === '任职')[0].title.includes(originalPlace), '旧档初任地区从当时记录恢复');
eq(JSON.stringify(legacy), legacyBefore, '读取旧档履历不删除原事件或文书');
O.recordPost(legacy, false);
const storedLegacy = JSON.stringify(legacy.careerPosts);
O.recordPost(legacy, false);
eq(JSON.stringify(legacy.careerPosts), storedLegacy, '旧档快照保存幂等');
eq(O.resume(legacy), restored, '保存快照后履历内容一致');
ok(ST.rt.save.slotWrite(legacy, 0), '新任职快照可通过真实存储桥保存');
const loaded = ST.rt.save.slotRead(0);
eq(loaded.careerPosts, legacy.careerPosts, '存读档保持历史任职快照');
eq(O.resume(loaded), restored, '存读档保持履历区间和处分展示');

const truncated = JSON.parse(JSON.stringify(legacy));
delete truncated.careerPosts;
truncated.postHis = truncated.postHis.slice(1);
ok(O.resume(truncated).filter(r => r.kind === '任职')[0].title.includes(truncated.entry.dept),
  '旧档岗位历史被截短时仍使用原始入职机关，不冒用后来的岗位');

const month = E.newRun(631221); EN.accept(month);
at(month, 2, 2);
ok(OF.makePending(month, 'promote'), '同月调整的晋升候选合法');
ok(OF.apply(month, 0), '同月晋升生效');
ok(OF.makePending(month, 'rotate'), '同月轮岗候选合法');
ok(OF.apply(month, 0), '同月轮岗生效');
eq(O.resume(month).filter(r => r.kind === '任职').length, 2, '同月多次调整不生成零时长履历');

const oldOnly = JSON.parse(JSON.stringify(s));
delete oldOnly.careerPosts; oldOnly.punish = []; oldOnly.reviewLog = [];
eq(O.resume(oldOnly).filter(r => r.kind === '处分').length, 1, '仅有处分文书的旧档仍显示实际处分');
oldOnly.docs = oldOnly.docs.filter(d => d.kind !== '处分');
oldOnly.reviewLog = [{ y: 4, m: 4, outcome: 'warn', name: '警告' },
  { y: 4, m: 5, outcome: 'none', name: '审查通过' }];
eq(O.resume(oldOnly).filter(r => r.kind === '处分').length, 1, '仅有审查结论时只显示实际处分');
s.over = { reason: 'retire' };
const ended = O.resume(s).filter(r => r.kind === '任职');
eq(ended.slice(-1)[0].active, false, '终局不显示仍在任');
eq(ended.slice(-1)[0].end, s.date, '终局任职截止实际终局月份');
/* 辖区 + 机关全称去重（用户 2026-12-13 截图：履历/岗位行重复「临江省 临江省…」） */
const PP = ST.svc.postpath;
ok(typeof PP.joinPlaceOrg === 'function', 'postpath 提供统一辖区机关拼接函数');
function probePost(o) {
  const p = E.newRun(71021);
  Object.assign(p.post, o);
  return p;
}
const sProv = probePost({ band: 'province', prov: '临江省', city: '', county: '', town: '',
  deptName: '省金融资产监督管理委员会', title: '四级主任科员', kind: 'inner',
  org: { top: '省金融资产监督管理委员会', mid: '产权管理处', sec: '综合科', sub: '' } });
const jProv = PP.joinPlaceOrg(sProv);
ok(jProv.place === '' && jProv.org === '临江省金融资产监督管理委员会产权管理处综合科',
  '省直辖区被机关全称吸收，不再重复前缀');
ok(!/临江省\s*临江省/.test('在' + [jProv.place, jProv.org].filter(Boolean).join(' ') + '担任' + sProv.post.title),
  '省直履历不出现重复辖区名');
const sCnParty = probePost({ band: 'central', prov: '', deptName: '中央组织部', title: '处长',
  org: { top: '中央组织部', mid: '产权管理处', sec: '', sub: '' } });
ok(PP.joinPlaceOrg(sCnParty).place === '', '中央党委部门保持原有去重行为');
const sCnGov = probePost({ band: 'central', prov: '', deptName: '外交部', title: '科员',
  org: { top: '外交部', mid: '产权管理处', sec: '综合科', sub: '' } });
const jGov = PP.joinPlaceOrg(sCnGov);
ok(jGov.place === '中央' && jGov.org.indexOf('外交部') === 0, '中央非本级开头机关保留辖区与机关两段');
const sCity = probePost({ band: 'city', prov: '临江省', city: '随云市', county: '', town: '',
  deptName: '市财政局', title: '科员', org: { top: '市财政局', mid: '预算科', sec: '', sub: '' } });
const jCity = PP.joinPlaceOrg(sCity);
ok(jCity.place === '临江省' && jCity.org === '随云市财政局预算科', '市直剥掉本级市名、保留上级省名');
console.log(checks + '/' + checks + ' PASS: appointment periods, legacy saves, punishment-only resume and place/org dedup');
