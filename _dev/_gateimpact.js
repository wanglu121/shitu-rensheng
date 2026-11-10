/* 模拟硬闸对各格位池深的影响 */
const ST=require('./_loadbrowser.js')().ST;const F=ST.cfg.fitness,I=ST.svc.inst;
const T=ST.content.templates.filter(t=>!['trap','crisis','derive','link'].includes(t.line));
function affair(t,v){if(v&&v.affair)return v.affair;if(t.affair)return t.affair;
 const x=String((v&&v.title)||t.title||'');for(const k of F.affairOrder)if(F.affairWords[k].test(x))return k;return 'executive';}
function blocked(t,v,role){
 const af=affair(t,v),sz=(typeof v.size==='number')?v.size:(t.size||1);
 const tier=(F.matrix[role]||{})[af];
 const txt=[v.title,v.body].join(' ');
 if(tier==='no')return 'matrix-no:'+af;
 if(sz<=0.5&&(af==='clerical'||af==='service')&&(role==='M'||role==='P'))return 'small-for-high';
 if(F.upperMeetingWords.test(txt)&&F.attendDecision.test(txt)&&!F.allowedUpper.test(txt))return 'meeting-parity';
 return null;
}
const post=[{title:'科员',kind:'staff',band:'county',deptName:'财政局'},
 {title:'副局长',kind:'deputy',band:'city',deptName:'财政局'},
 {title:'常务副县长',kind:'exec',band:'county',deptName:'县人民政府'},
 {title:'局长',kind:'chief',band:'county',deptName:'财政局'},
 {title:'书记',kind:'chair',band:'province',deptName:'省委'}];
post.forEach(p=>{
 const s={lv:6,post:p,seed:1};const role=I.roleOf(s);
 const pool=I.pickable(s,T);
 let cut=0;const reasons={};
 pool.forEach(t=>{const v=t.variants?I.variantOf(t,s):t;if(!v)return;
  const r=blocked(t,v,role);if(r){cut++;reasons[r]=(reasons[r]||0)+1;}});
 console.log(p.title.padEnd(8),'role='+role,'池='+pool.length,'硬闸剔除='+cut,'剩='+(pool.length-cut),JSON.stringify(reasons));
});
