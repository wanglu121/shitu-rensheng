'use strict';
/* 从已验收的目录提取仍有资源/后续契约的根节点及流程节点。
 * 输出仅含结算契约与新事实；退休日常、旧变体和旧正文不进入源文件。
 * 保留生成脚本，供目录以后清理时复用。 */
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict'),vm=require('node:vm');
const {ST,bad}=require('./_loadbrowser')({skipBoot:true});
assert.deepEqual(bad,[]);
const keys=['id','line','ownerLine','ownerScope','affair','phase','roles','size','cluster',
  'source','urgency','priority','decay','flags','slots','title','body','opts','bandGate',
  'seatGate','sysGate','noDerive','responsibility','chainDelta','lvMin','lvMax','scope'];
// 一次性清理时可从本地原稿仅恢复数值契约；正文、旧变体和旧归口不会复制回来。
const sourceIndex=process.argv.indexOf('--recover-flow-contracts'),original={};
if(sourceIndex>=0) {
  const context={ST:{content:{addTemplates:a=>a.forEach(t=>{original[t.id]=t;})}}};
  context.global=context;
  vm.runInNewContext(fs.readFileSync(process.argv[sourceIndex+1],'utf8'),context);
}
const rows=ST.content.templates.filter(t=>['follow','trap','derive','crisis','link'].includes(t.line) ||
  t.foundationDaily && !t.id.includes('.F4.') &&
  !((ST.content.foundationRows||{})[t.line]||[]).some(r=>r[0]===t.id)).map(t=>{
    const out={};
    for (const key of keys) if(t[key]!==undefined) out[key]=t[key];
    const old=original[t.id],ranks=[0,1,3,4,5,6,7,8,9,10,11,12,13];
    if(old) {
      if(old.chainDelta)out.chainDelta=old.chainDelta;
      for(const key of ['lvMin','lvMax'])if(old[key]!=null)out[key]=ranks[old[key]];
    }
    return out;
  });
fs.writeFileSync(path.resolve(__dirname,'../L5-content/lines/reviewed-contracts.js'),
  '/* 仍在使用的资源根节点及流程结算契约；正文与层级版本由创作库生成。 */\n' +
  "(function(C){\n  'use strict';\n  C.addTemplates("+
  JSON.stringify(rows,null,2)+");\n})(typeof window !== 'undefined' ? window.ST.content : global.ST.content);\n");
console.log('生成有效契约：'+rows.length+'，无退休日常及旧变体');
