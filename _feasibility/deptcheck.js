const E = require("./engine.js");
const pad=(s,n)=>{s=String(s);let w=0;for(const ch of s)w+=/[\u4e00-\u9fa5\uff00-\uffef]/.test(ch)?2:1;return s+" ".repeat(Math.max(0,n-w));};
function run(opts,n=120){
  const keys=["maxPool","finalPool","saveBytes","totalGen","topupFires","deptChanges","promotions"];
  const a={};keys.forEach(k=>a[k]=0);
  for(let i=0;i<n;i++){const s=E.simulate({...opts,seed:i*7919+1});keys.forEach(k=>a[k]+=s[k]);}
  keys.forEach(k=>a[k]/=n);return a;
}
console.log("方案（均含任期届满调动+调部门净化）");
console.log(pad("",44)+pad("峰值池",10)+pad("存档KB",10)+pad("补足次数",10)+pad("调部门",8)+pad("晋升",7));
const rows=[
 ["A 原式 spec，调动每 3 年（部门任期）",{genMode:"spec",deptChangeMonths:36}],
 ["B 原式 spec，调动每 5 年（地方任期）",{genMode:"spec",deptChangeMonths:60}],
 ["C 修订式 cap，调动每 3 年",           {genMode:"cap", deptChangeMonths:36}],
 ["D 按需 lazy，调动每 3 年",            {genMode:"lazy",deptChangeMonths:36}],
 ["E 原式 spec，从不调动（上一轮场景）",  {genMode:"spec",deptChangeMonths:0}],
];
for(const [nm,o] of rows){
  const a=run(o);
  console.log(pad(nm,44)+pad(a.maxPool.toFixed(0),10)+pad((a.saveBytes/1024).toFixed(0),10)+
              pad(a.topupFires.toFixed(0),10)+pad(a.deptChanges.toFixed(1),8)+pad(a.promotions.toFixed(1),7));
}
