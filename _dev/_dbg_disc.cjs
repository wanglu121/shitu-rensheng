'use strict';
const T=require('./_loadall')();
// 复用测试的 state/play 逻辑太重，直接找 trap 题材 improper 文案中的违禁词
const C=T.content;
const hits=[];
for(const t of C.templates){
  if(!/^trap\.(D5\.c|M5\.a)$/.test(t.id))continue;
  for(const o of (t.opts||[])){
    const text=o.text||'';
    const m=text.match(/利益输送|受贿|收咨询费|收资料费|双开|记过|降级/);
    if(m)hits.push({id:t.id,decide:o.decide,word:m[0],text:text.slice(0,120)});
  }
}
console.log(JSON.stringify(hits,null,1));
