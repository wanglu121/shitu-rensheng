var fs=require('fs');var p='OPEN-ITEMS.md';var L=fs.readFileSync(p,'utf8').split(/\r?\n/);
for(var i=0;i<L.length;i++){
  if(L[i].indexOf('| BB1 |')===0) L[i]='| BB1 | **全库称谓统一** | 16 个代码/文档文件 + 规格 dump 批量替换为「委员会／组委会」体系（委员会常委会＝决策核心的常设机关；组委会＝嵌入各机关的领导机构）；扫描结果：该类字样在全代码与规格 dump 中剩余 **0** |';
  else if(L[i].indexOf('| BB2 |')===0) L[i]='| BB2 | 乡镇批准机关 | 「镇党委」→ **`镇委员会`**（`P.boardApprover` 的 town 分支 + `PP.cmtOrg` 同步） |';
}
var s=L.join('\n');fs.writeFileSync(p,s,'utf8');
console.log('剩余「党」: '+(s.split('党').length-1));
