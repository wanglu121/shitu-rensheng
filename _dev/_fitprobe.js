/* 事件准入体检：量级 S × 格位 × 会议层级 */
const ST=require('./_loadbrowser.js')().ST;
const T=ST.content.templates;
const byRole={}, smallForHigh=[], bigForLow=[];
const MET=/常委会|组委会|常务会|议事|全会|专题会|办公会|党组会|部务会|主任会议|委务会|会务|上会|会议/;
let meeting=0; const meetingByRole={};
T.forEach(t=>{
  if(t.line==='trap'||t.line==='crisis'||t.line==='derive'||t.line==='link')return;
  const roles=t.variants?Object.keys(t.variants).map(k=>k.split('@')[0]):(t.roles||[]);
  const size=t.variants?Math.min(...Object.keys(t.variants).map(k=>t.variants[k].size||t.size||1)):(t.size||1);
  const txt=[t.title,t.body,...(t.opts||[]).map(o=>o.text)].join(' ');
  const vtxt=t.variants?Object.keys(t.variants).map(k=>[t.variants[k].title,t.variants[k].body,...(t.variants[k].opts||[]).map(o=>o.text)].join(' ')).join(' '):txt;
  if(MET.test(vtxt)){meeting++;roles.forEach(r=>meetingByRole[r]=(meetingByRole[r]||0)+1);}
  roles.forEach(r=>{
    byRole[r]=byRole[r]||{n:0,S:{},s05:0,s2:0};
    byRole[r].n++;byRole[r].S[size]=(byRole[r].S[size]||0)+1;
    if(size<=0.5)byRole[r].s05++;
    if(size>=2)byRole[r].s2++;
    if((r==='M'||r==='P')&&size<=0.5)smallForHigh.push(t.id+'['+r+'] S'+size+' '+(t.title||'').slice(0,28));
    if(r==='C'&&size>=1.5)bigForLow.push(t.id+' S'+size+' '+(t.title||'').slice(0,28));
  });
});
console.log('=== 各格位 S 分布（按可出池的格位计）===');
['C','D','E','M','P'].forEach(r=>console.log(' ',r,JSON.stringify(byRole[r])));
console.log('\n=== 高层拿到 S<=0.5 小事：'+smallForHigh.length+' 条 ===');
smallForHigh.slice(0,25).forEach(x=>console.log('  '+x));
console.log('\n=== 科员拿到 S>=1.5 大事：'+bigForLow.length+' 条 ===');
bigForLow.slice(0,12).forEach(x=>console.log('  '+x));
console.log('\n=== 会议/议事题材：'+meeting+' 条，按格位',JSON.stringify(meetingByRole));
