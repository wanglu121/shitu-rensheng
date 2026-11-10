/* 精确体检：按每个变体自己的 size/role 计，不取 min */
const ST=require('./_loadbrowser.js')().ST;
const T=ST.content.templates.filter(t=>!['trap','crisis','derive','link'].includes(t.line));
const by={};const bad={highSmall:[],clerkBig:[]};
function put(r,sz,id,title){
  by[r]=by[r]||{n:0,S:{}};by[r].n++;by[r].S[sz]=(by[r].S[sz]||0)+1;
  if((r==='M'||r==='P')&&sz<=0.5)bad.highSmall.push(id+'@'+r+' S'+sz+' '+(title||'').slice(0,34));
  if(r==='C'&&sz>=1.5)bad.clerkBig.push(id+' S'+sz+' '+(title||'').slice(0,34));
}
T.forEach(t=>{
  if(t.variants)Object.keys(t.variants).forEach(k=>{
    const v=t.variants[k];put(k.split('@')[0],v.size||t.size||1,t.id+'@'+k,v.title);
  });
  else (t.roles||[]).forEach(r=>put(r,t.size||1,t.id,t.title));
});
console.log('=== 精确 S×格位 ===');['C','D','E','M','P'].forEach(r=>console.log(' ',r,JSON.stringify(by[r])));
console.log('\n=== M/P 接 S0.5 小事：'+bad.highSmall.length+' ===');bad.highSmall.slice(0,30).forEach(x=>console.log('  '+x));
console.log('\n=== C 接 S>=1.5 大事：'+bad.clerkBig.length+' ===');bad.clerkBig.slice(0,15).forEach(x=>console.log('  '+x));
