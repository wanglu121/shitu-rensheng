/* 统计：多角色位模板占比——这些是「同一段文字发给科员和局长」的真缺陷面 */
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const ctx={window:{},console};ctx.window=ctx;ctx.globalThis=ctx;
vm.createContext(ctx);
const files=['L0-config/matrix.js','L0-config/slot.js','L0-config/scale.js','L0-config/settle.js','L1-protocol/bus.js','L5-content/registry.js'];
function load(f){try{vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});}catch(e){}}
['L0-config/matrix.js','L0-config/slot.js','L0-config/scale.js','L0-config/settle.js'].forEach(load);
vm.runInContext(fs.readFileSync(path.join(root,'L0-config/index.js'),'utf8'),ctx,{filename:'cfg'});
vm.runInContext(fs.readFileSync(path.join(root,'L2-services/template.js'),'utf8'),ctx,{filename:'tpl'});
ctx.ST.content={templates:[],lines:{},lineMeta:{},addTemplates(a){this.templates.push(...a)},defineLine(k,v){this.lines[k]=v}};
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const srcs=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(s=>s.startsWith('L5-content'));
srcs.forEach(s=>{try{vm.runInContext(fs.readFileSync(path.join(root,s),'utf8'),ctx,{filename:s});}catch(e){console.error('ERR',s,e.message);}});
const T=ctx.ST.content.templates;
let multi=0,single=0,variant=0;
const byLine={};
T.forEach(t=>{
  if(t.variants){variant++;return;}
  const n=(t.roles||[]).length;
  if(n>1){multi++;const l=t.line||'?';byLine[l]=(byLine[l]||0)+1;}else single++;
});
console.log('总模板',T.length,'| 单角色位',single,'| 多角色位',multi,'| variants族',variant);
const rows=Object.entries(byLine).sort((a,b)=>b[1]-a[1]);
console.log('多角色位分布：');rows.forEach(([k,v])=>console.log('  '+k,v));
// 多角色位且 size>=1.5（大事件发到科员）
const big=T.filter(t=>!t.variants&&(t.roles||[]).length>1&&(t.size||1)>=1.5);
console.log('多角色位且 S>=1.5：',big.length);
// 多角色位中含 C 且含 M
const cm=T.filter(t=>!t.variants&&(t.roles||[]).includes('C')&&(t.roles||[]).includes('M'));
console.log('C+M 同挂（最刺眼）：',cm.length);
