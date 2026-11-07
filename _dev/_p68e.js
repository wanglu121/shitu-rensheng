var fs=require('fs');var p='OPEN-ITEMS.md';var L=fs.readFileSync(p,'utf8').split(/\r?\n/);
L[767]='| BB2 | 乡镇批准机关 | 旧写法「镇党委」→ **`镇委员会`**（`P.boardApprover` 的 town 分支 + `PP.cmtOrg` 同步） |';
var s=L.join('\n');fs.writeFileSync(p,s,'utf8');
console.log('OPEN-ITEMS 剩余「党」: '+(s.split('党').length-1));
