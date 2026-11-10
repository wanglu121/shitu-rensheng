/* 三类错配细查：① 高层做经办小事 ② 会议层级不对等 ③ 选项越权 */
const ST=require('./_loadbrowser.js')().ST;
const T=ST.content.templates.filter(t=>!['trap','crisis','derive','link'].includes(t.line));
const CLERK=/报销|票据|台账|归档|排期|值班|盖章|送达|卷宗|复印|登记表|签到|耗材|办公用品|考勤|差旅|装订|编号|录入|核对清单|签收/;
const DECIDE=/拍板|签发|批准|定调|决定|一锤|拍定|批钱|批项|下令/;
const HIGH=/常委会|全会|组委会|常务会|议事|专题会|班子会|党组会/;
const a=[],b=[],c=[];
function eachVariant(t,fn){
  if(t.variants){Object.keys(t.variants).forEach(k=>fn(k.split('@')[0],k,t.variants[k]));}
  else (t.roles||[]).forEach(r=>fn(r,r,t));
}
T.forEach(t=>eachVariant(t,(r,k,v)=>{
  const txt=[v.title,v.body].join(' ');
  const opts=(v.opts||[]).map(o=>o.text).join(' ');
  if((r==='M'||r==='P')&&CLERK.test(txt)) a.push(t.id+'@'+k+' | '+(v.title||'').slice(0,40));
  if(r==='C'&&DECIDE.test(opts)) c.push(t.id+'@'+k+' | '+opts.slice(0,60));
  if(HIGH.test(txt)&&/省委|市委|县委|中央|省里|市里/.test(txt)) b.push(t.id+'@'+k+' | '+txt.slice(0,52));
}));
console.log('=== ① 高层(M/P)做经办小事：'+a.length+' ===');a.slice(0,20).forEach(x=>console.log('  '+x));
console.log('\n=== ② 会议文本自带层级词（需与 band 对等）：'+b.length+' ===');b.slice(0,15).forEach(x=>console.log('  '+x));
console.log('\n=== ③ 科员选项含决策动词：'+c.length+' ===');c.slice(0,15).forEach(x=>console.log('  '+x));
