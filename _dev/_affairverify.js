/* 红线嫌疑独立复核 + 显式声明后的池深影响（不写回，只诊断） */
const ST=require('./_loadbrowser.js')().ST;
const R=require('./_affair-conflicts.json');
const MAP=require('./_affair-map.json');
const F=ST.cfg.fitness,I=ST.svc.inst;
/* 真缺陷：great/good 选项里明确「领导亲自做经办琐事」或「科员主持拍板」 */
const HAND=/亲自(?:逐笔|录入|装订|盖章|贴票|填表|值夜|抄|描)|自己(?:逐笔|录入|装订|盖章|贴票|填表|抄一份|描一份)|一张张(?:核|数|贴)|亲自去(?:盖章|送|跑)|领导(?:亲自|自己).{0,6}(?:报销|台账|票据|盖章)/;
const CLERK_DECIDE=/^(?:.*)(?:你主持|由你拍板|你来定调|你一锤|你签发|你批准|决定任免)/;
const T=ST.content.templates;
function find(key){const [id,vk]=key.split('@');const t=T.filter(x=>x.id===id)[0];
  if(!t)return null;return vk?(t.variants&&t.variants[vk]):t;}
let real=[],mis=[],noText=0;
R.rawConflicts.forEach(c=>{
  const v=find(c.id);if(!v){noText++;return;}
  const acts=(v.opts||[]).filter(o=>o.tier==='great'||o.tier==='good').map(o=>o.text).join(' ');
  const txt=String(v.title||'')+' '+acts;
  const hit=HAND.test(txt)||(c.role==='C'&&CLERK_DECIDE.test(txt));
  (hit?real:mis).push({id:c.id,role:c.role,raw:c.raw,hit:hit,title:String(v.title||'').slice(0,42),act:acts.slice(0,90)});
});
console.log('=== 红线嫌疑复核：'+R.rawConflicts.length+' 条 ===');
console.log('真缺陷（明确亲自经办/科员拍板）：'+real.length+' | 词表误判：'+mis.length+' | 找不到模板：'+noText);
real.slice(0,15).forEach(x=>console.log('  REAL '+JSON.stringify(x)));
console.log('--- 误判抽样 8 条 ---');mis.slice(0,8).forEach(x=>console.log('  '+JSON.stringify(x)));
console.log('\n=== 显式声明后 fitGate 池深影响 ===');
const posts=[
 ['科员',{title:'科员',kind:'staff',band:'county',deptName:'财政局'}],
 ['副局长',{title:'副局长',kind:'deputy',band:'city',deptName:'财政局'}],
 ['常务副县长',{title:'常务副县长',kind:'exec',band:'county',deptName:'县人民政府'}],
 ['局长',{title:'局长',kind:'chief',band:'county',deptName:'财政局'}],
 ['书记',{title:'书记',kind:'chair',band:'province',deptName:'省委'}]];
/* 先一次性取全部 before，再挂声明，再取全部 after —— 否则第一次挂上后
 * 后续 before 就不再是「未声明」状态（取样误差）。 */
const states = posts.map(([n, p]) => ({ n: n, s: { lv: 6, post: p, seed: 1 } }));
const before = states.map(x => I.pickable(x.s, T).length);
T.forEach(t => {
  if (t.variants) Object.keys(t.variants).forEach(k => {
    if (MAP[t.id + '@' + k]) t.variants[k].affair = MAP[t.id + '@' + k];
  });
  else if (MAP[t.id]) t.affair = MAP[t.id];
});
const after = states.map(x => I.pickable(x.s, T).length);
states.forEach((x, i) => console.log('  ' + x.n.padEnd(7), 'role=' + I.roleOf(x.s),
  '原池=' + before[i], '声明后=' + after[i], '差=' + (after[i] - before[i])));
