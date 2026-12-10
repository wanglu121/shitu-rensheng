'use strict';
/* 真实装载、内容/岗位/会议/文书文本与旧档兼容；不改内部身份或成果数值。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const make = require('./_office-fixture')(ST), T = ST.svc.terms, scan = require('../platform/scripts/content-scan');
const copy = v => JSON.parse(JSON.stringify(v)), forbidden = /党|中共/;
let checks = 0;
function eq(a,b,msg) { assert.deepStrictEqual(a,b,msg); checks++; }
function ok(v,msg) { assert.ok(v,msg); checks++; }
eq(loaded.bad,[],'真实脚本全部加载');
eq(ST.cfg.summary().allOK,true,'配置自检通过');
for (const [old,current] of T.pairs) {
  eq(T.text(old),current,'旧称谓统一为游戏称谓');
  eq(T.text(current),current,'重复规范化不改变新称谓');
}
eq(T.text('转入党委领导岗位'),'转入委员会领导岗位','加入组织与转入委员会不能混淆');
eq(T.text('进入党组织、入党申请'),'进入基层组织、加入组织申请','前后词界保持语义');
eq(T.text('party-lead|party-chief|government'),'party-lead|party-chief|government','内部系统标识不改名');
ok(!forbidden.test(JSON.stringify(ST.content.all())),'全部已注册内容无旧字样');
ok(!forbidden.test(JSON.stringify(ST.cfg.posts.centralSeats(12))),'中央岗位及兼任称谓统一');
ok(!forbidden.test(JSON.stringify(ST.cfg.institutionData || ST.cfg.institutions)),'机构数据称谓统一');
eq(scan.scan().hits,[],'随包文本扫描通过');
const comment = '/* 党委 */\nvar a="委员会议题"; // 中共\n';
ok(!forbidden.test(scan.executableText(comment)),'开发注释不当作界面内容');
ok(forbidden.test(scan.executableText('var a="党委//会议";')),'字符串内的双斜线不能隐藏正文');
ok(forbidden.test(scan.executableText('var a=/党委/;')),'正则内旧字样也被保留供检查');
ok(forbidden.test(scan.executableText('var a=/https?:\\/\\//; var b="党委会议";')),'转义斜线不能遮掉后续正文');

const s = make('gov','M');
s.date = {y:2,m:5};s.attrs.rep=s.attrs.sub=s.attrs.net=85;
s.panels.gdp=1000;s.panels.budget=100;s.panels.debt=20;s.pay.region='T2';
ST.model.addPol(s,7.5,'已完成履职');
s.monthEvents={y:2,m:5,items:[{uid:'terms-meeting',tplId:'gov.E5.a'}],done:[],incidentQueue:[]};
const ins=ST.svc.gen.byUid(s,'terms-meeting'),index=ins.opts.findIndex(o=>o.decide==='accomplish');
ok(ST.svc.gen.resolve(s,ins.uid,index),'实际会议可以办理');
ok(!forbidden.test(JSON.stringify(s.decisionCases)),'新会议意见与决议用词统一');
const old=copy(s),case0=old.decisionCases[0];
case0.meeting.sessions[0].access.label='参议·党委副书记';
case0.meeting.sessions[0].members.find(r=>r.me).title='县长·党委副书记';
old.cvLog[0].body += '；党委与政府分别落实';
const before={attrs:copy(old.attrs),panels:copy(old.panels),rng:copy(old.rng),date:copy(old.date),pol:ST.model.polTotal(old)};
ok(ST.rt.save.importText(ST.rt.save.exportText(old),0),'旧称谓会议存档可以导入');
const read=ST.rt.save.slotRead(0);
eq(read.decisionCases[0].meeting.sessions[0].access.label,'参议·委员会副书记','旧档参议身份显示为新称谓');
ok(read.cvLog[0].body.includes('委员会与政府分别落实'),'旧档办事记录更新称谓');
eq(read.attrs,before.attrs,'称谓迁移不改属性');
eq(read.panels,before.panels,'称谓迁移不改辖区经济');
eq(read.rng,before.rng,'称谓迁移不推进随机流');
eq(read.date,before.date,'称谓迁移不推进时间');
eq(ST.model.polTotal(read),before.pol,'称谓迁移不补领或扣除历史成果');
eq(read.post,s.post,'既有政府任职不变');
eq(T.migrate(read),0,'读档后的称谓转换幂等');
for(let n=0;n<2;n++) {
  s.date.m++;read.date.m++;
  ST.svc.decision.tick(s,[]);ST.svc.decision.tick(read,[]);
}
eq(ST.model.polTotal(read),ST.model.polTotal(s),'迁移后实际兑现与原决定一致');
eq(read.panels,s.panels,'迁移后资源和成果归属一致');
eq(read.decisionCases[0].status,'fulfilled','旧会议仍能完成落实');
const unit=make('fin','C');
unit.post.org.mid='机关党委';
ok(ST.rt.save.importText(ST.rt.save.exportText(unit),1),'旧单位名称存档可读取');
const unitRead=ST.rt.save.slotRead(1);
eq(unitRead.post.org.mid,'机关委员会','旧内设单位改为游戏称谓');
eq(ST.svc.office.describe(unitRead).unitSupport,'personnel','旧内设单位的职责路由保留');
eq(unitRead.lv,unit.lv,'旧单位职级不变');
eq(unitRead.post.sys,unit.post.sys,'旧单位系统身份不变');
console.log(checks+'/'+checks+' PASS：游戏称谓、随包扫描、旧档身份与实际兑现');
