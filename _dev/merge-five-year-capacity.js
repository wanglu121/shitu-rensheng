'use strict';
/* 独立分片可并行采样；仅合并同一源码指纹、同一协议的完整岗位结果。 */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=process.env.SHITU_AUDIT_DIR||'/workspace/shitu-system-audit';
const inputs=['five-year-after-final.json',...['a','b','c','d','e'].map(k=>'five-year-shard-'+k+'.json')];
let full;
try{full=JSON.parse(fs.readFileSync(path.join(dir,'five-year-capacity.json'),'utf8'));}catch{}
const parts=full && full.complete && full.fixed.length===52 ? [full] :
  inputs.map(file=>JSON.parse(fs.readFileSync(path.join(dir,file),'utf8')));
const key=r=>[r.line,r.band,r.role,r.seed,r.strategy,r.requestedMonths].join('/');
const rows=new Map();
for(const part of parts) {
  assert.equal(part.protocol,parts[0].protocol);
  assert.equal(part.fingerprint,parts[0].fingerprint,'不同源码的样本不得混合');
  for(const r of part.fixed) {
    assert.equal(r.exposure.months,r.requestedMonths);
    const old=rows.get(key(r));
    if(old)assert.deepEqual(r,old,'同一岗位的重复采样必须一致');
    rows.set(key(r),r);
  }
}
const fixed=[...rows.values()];
assert.equal(fixed.length,52,'完整计划52个岗位/seed/策略样本');
assert.equal(new Set(fixed.map(r=>r.line)).size,39,'39条线均有真实岗位曝光');
assert.equal(fixed.filter(r=>r.requestedMonths===60).length,51);
assert.ok(fixed.every(r=>r.targetDaily.exposures>0));
const result={protocol:parts[0].protocol,fingerprint:parts[0].fingerprint,complete:true,
  checks:parts.reduce((n,p)=>n+p.checks,0),methods:parts[0].methods,
  inputs:parts.length===1?['five-year-capacity.json']:inputs,fixed};
const dest=path.join(dir,'five-year-capacity-final.json');
fs.writeFileSync(dest,JSON.stringify(result,null,2));
console.log(dest+'：52组，39线，同一源码指纹；'+result.checks+'次断言');
