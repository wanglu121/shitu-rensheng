var fs=require('fs');var p='OPEN-ITEMS.md';var L=fs.readFileSync(p,'utf8').split(/\r?\n/);
for(var i=0;i<L.length;i++){ if(L[i].indexOf('| BB2 |')===0){ L[i]='| BB2 | 乡镇批准机关 | 乡镇一级的批准机关写作 **`镇委员会`**（`P.boardApprover` 的 town 分支 + `PP.cmtOrg` 同步） |'; } }
var s=L.join('\n');fs.writeFileSync(p,s,'utf8');
console.log('剩余: '+(s.split('党').length-1));
