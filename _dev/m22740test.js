/* m22740 内部任命口径验收：政府（含法/检/监）→ 组委会；委员会系统 → 部务会议 */
var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,AP=ST.svc.appoint,E=ST.rt.engine;
var OK=0,BAD=0;
function chk(n,c,x){ if(c) OK++; else { BAD++; console.log('FAIL '+n+(x?('  : '+x):'')); } }
var s=E.newRun(20261110);

function e1(c){ return AP.appointPack(s,c,'promote').files[0]; }

var gov=e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'gov',deptName:'财政局',display:'主任科员'});
chk('A1 政府部门→组委会', /经.+组委会研究决定：/.test(gov.body), gov.body);
chk('A2 不含局务会议', !/局务会议/.test(gov.body), gov.body);
chk('A3 不含部务会议', !/部务会议/.test(gov.body), gov.body);

var pol=e1({kind:'inner',title:'科长',lv:3,band:'county',sys:'police',deptName:'公安局',display:'科长'});
chk('B1 公安内设→组委会', /经.+组委会研究决定：/.test(pol.body), pol.body);

var court=e1({kind:'inner',title:'科长',lv:3,band:'county',sys:'court',deptName:'人民法院',display:'科长'});
chk('C1 法院内设综合岗→组委会', /经.+组委会研究决定：/.test(court.body), court.body);
/* m23038：庭长/审判员/检察员属审判、检察业务岗，由院长（检察长）提请本级常代会任免，不再是内部任命 */
var ting=AP.sequence(s,{kind:'inner',title:'庭长',lv:3,band:'county',sys:'court',deptName:'人民法院',display:'庭长'},'promote');
chk('C2 庭长走常代会任免（B2）', ting.seq.join('+')==='B2', ting.seq.join('+'));

var proc=e1({kind:'inner',title:'科长',lv:3,band:'county',sys:'procuratorate',deptName:'人民检察院',display:'科长'});
chk('D1 检察院内设综合岗→组委会', /经.+组委会研究决定：/.test(proc.body), proc.body);

var com=e1({kind:'inner',title:'科长',lv:3,band:'county',sys:'committee',deptName:'组织部',display:'科长'});
chk('E1 委员会系统→部务会议', /经.+部务会议研究决定：/.test(com.body), com.body);
chk('E2 委员会系统不写组委会', !/组委会/.test(com.body), com.body);

var party=e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'party',deptName:'委员会办公室',display:'主任科员'});
chk('F1 党委口→部务会议', /经.+部务会议研究决定：/.test(party.body), party.body);

var town=e1({kind:'staff',title:'主任科员',lv:1,band:'town',sys:'gov',deptName:'人民政府',display:'主任科员'});
chk('G1 乡镇政府→组委会', /经.+?(镇|乡)人民政府组委会研究决定：/.test(town.body), town.body);

var nat=e1({kind:'inner',title:'处长',lv:5,band:'national',sys:'gov',deptName:'财政部',display:'处长'});
chk('H1 部委内设→组委会', /经.+组委会研究决定：/.test(nat.body), nat.body);


/* I 内部任命：只改这一种文书，正文要写全机关名（用户 m22852） */
var pol2 = e1({kind:'inner',title:'科长',lv:3,band:'city',sys:'police',deptName:'公安局',display:'科长',org:{mid:'治安管理'}});
chk('I1 市公安局内设科长含全机关名', /任.+公安局治安管理科科长/.test(pol2.body), pol2.body);
chk('I2 不再写「本机关」', !/本机关/.test(pol2.body), pol2.body);
var com2 = e1({kind:'inner',title:'处长',lv:5,band:'province',sys:'committee',deptName:'组织部',display:'处长',org:{mid:'干部一处'}});
chk('I3 省委组织部处长→部务会议', /部务会议研究决定：/.test(com2.body), com2.body);
chk('I4 处室后缀不重复', /干部一处处长/.test(com2.body) && !/干部一处处处长/.test(com2.body), com2.body);
var staff2 = e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'gov',deptName:'财政局',display:'主任科员'});
chk('I5 非领导职务写「晋升为」职级', /晋升为主任科员/.test(staff2.body), staff2.body);
chk('I6 非领导不挂机关名', !/人民政府主任科员|财政局主任科员/.test(staff2.body), staff2.body);
chk('I7 领导职务有「免去：」段', /免去：/.test(pol2.body), pol2.body);
chk('I8 文号不带「第」', !/〔\d{4}〕第/.test(pol2.docNo), pol2.docNo);
/* J 其余文书不动：A₀ 仍是「本级组委会·建议」（3.6） */
var a0 = AP.appointPack(s, {kind:'exec',title:'常务副县长',lv:4,band:'county',sys:'gov',deptName:'人民政府',display:'常务副县长'}, 'promote').files.filter(function(f){return f.type==='A0';})[0];
chk('J1 A0 发文机关仍是组委会', a0 && /组委会$/.test(a0.org), a0 && a0.org);
console.log('\n'+(BAD===0?'✅ 全通过':'❌ 失败')+'（'+(OK+BAD)+' 项，失败 '+BAD+'）');
process.exit(BAD===0?0:1);
