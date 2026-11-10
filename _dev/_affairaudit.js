/* 用「标题动词 + 选项动作」二次判事务性质，挖启发式漏掉的错配 */
const ST=require('./_loadbrowser.js')().ST;const F=ST.cfg.fitness;
const T=ST.content.templates.filter(t=>!['trap','crisis','derive','link'].includes(t.line));
const CLERKACT=/逐笔|逐项核对|装订|录入|盖章|复印|签到|归档|排期|值班表|报销单|票据|台账|文号|回执|送达|签收|抄一份|描一份/;
const LEADACT=/把方向|定方向|前置把关|议干部|常委会|组委会|全会|集体决策|签批纪要|负总责|主持/;
const out={highClerk:[],lowLead:[]};
function each(t,fn){if(t.variants)Object.keys(t.variants).forEach(k=>fn(k.split('@')[0],k,t.variants[k]));else (t.roles||[]).forEach(r=>fn(r,r,t));}
T.forEach(t=>each(t,(r,k,v)=>{
 const txt=[v.title,v.body].join(' ');
 const sz=(typeof v.size==='number')?v.size:(t.size||1);
 /* 判定看玩家要做的动作：good/great 选项里出现议事决策动词 → 是领导事项，
  * 正文里的「台账」只是背景线索（司法建议书的旧台账、送来的工作台账）。 */
 const acts=((v.opts||[]).filter(o=>o.tier==='great'||o.tier==='good').map(o=>o.text).join(' '));
 const leadOpt=/上会|会上|集体讨论|提名单|形成方案|定时间表|如实说明|约.{0,4}通报|按程序/.test(acts);
 if((r==='M'||r==='P')&&sz<=1&&CLERKACT.test(txt)&&!LEADACT.test(txt)&&!leadOpt)out.highClerk.push(t.id+'@'+k+' S'+sz+' '+(v.title||'').slice(0,36));
 if(r==='C'&&LEADACT.test(txt)&&!CLERKACT.test(txt))out.lowLead.push(t.id+'@'+k+' S'+sz+' '+(v.title||'').slice(0,36));
}));
console.log('高层小额经办嫌疑',out.highClerk.length);out.highClerk.slice(0,25).forEach(x=>console.log('  '+x));
console.log('经办层议事嫌疑',out.lowLead.length);out.lowLead.slice(0,20).forEach(x=>console.log('  '+x));
