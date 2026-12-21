'use strict';
/* 五年内容改动的相关回归（scenario-fill-test 已于 2026-12-22 随退役 API 探针清理删除）。 */
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),auditDir='/workspace/shitu-system-audit';
const suites=['_dev/event-exposure-test.js','_dev/project-business-test.js',
  '_dev/event-adaptation-test.js','_dev/decisionfollowtest.js','_dev/decisionplaytest.js',
  '_dev/promotion-metrics-test.js','_dev/lifecycle-boundaries-test.js',
  '_dev/save-validation-test.js','platform/scripts/run-tests.js'];
const results=[];
for(const file of suites) {
  const r=spawnSync(process.execPath,[file],{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024});
  const output=(r.stdout||'')+(r.stderr||'');
  results.push({file,exit:r.status,output});
  console.log(file+': '+(r.status===0?'PASS':'FAIL')+'\n'+output.trim().split('\n').slice(-5).join('\n'));
  if(r.status!==0)break;
}
fs.mkdirSync(auditDir,{recursive:true});
fs.writeFileSync(path.join(auditDir,'five-year-regression.json'),
  JSON.stringify({complete:results.length===suites.length&&results.every(r=>r.exit===0),results},null,2));
if(results.length!==suites.length||results.some(r=>r.exit!==0))process.exit(1);
