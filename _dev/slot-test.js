/* 事件文本槽位合法性：只许 {人名}/{地名}/{部门}/{数字}。
 * 设定词：玩家可见文本不出现「党」字（委员会/成员/会费/组织建设），不出现「人大」（民代会）。
 * 非标准槽位（如 {陈副书记}）运行时不替换，上屏带花括号。 */
'use strict';
const fs=require('fs'),path=require('path');
let bad=0,n=0;
for(const f of fs.readdirSync('L5-content').filter(x=>['scene-zongzhi.js','scene-dispatch.js'].includes(x))){
  const s=fs.readFileSync(path.join('L5-content',f),'utf8');
  for(const m of s.matchAll(/\{([\u4e00-\u9fff]{2,8})\}/g)){
    n++;
    if(!['人名','地名','部门','数字'].includes(m[1])){
      if(bad<10) console.log('BAD SLOT',f,m[0]); bad++;
    }
  }
}
for(const f of ['scene-zongzhi.js','scene-dispatch.js']){
  const s=fs.readFileSync(path.join('L5-content',f),'utf8');
  for(const w of ['党','人大']) if(s.includes(w)){ console.log('BAD WORD',f,w); bad++; }
}
if(bad) throw new Error(bad+' bad slots/words');
console.log(n+' slots OK');
