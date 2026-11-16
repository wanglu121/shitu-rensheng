'use strict';
/* _dev/_probe_mismatch.js —— 断言：全部生成器框架（own/people/cross/bureau）零「框架×簇词」错配残留
 * 规则源：_dev/gen-frames-*.js 的 only/not 声明（仅校验已声明的框架；新增声明自动纳入）。
 * 用法：node _dev/_probe_mismatch.js  （输出 PASS / 违规清单） */
const path = require('path');
const ROOT = path.join(__dirname, '..');
const { ST } = require('./_loadbrowser.js')();
const frames = [].concat(
  require('./gen-frames-own-c.js'), require('./gen-frames-own-d.js'),
  require('./gen-frames-own-e.js'), require('./gen-frames-own-mp.js'),
  require('./gen-frames-people.js'), require('./gen-frames-cross.js'),
  require('./gen-frames-bureau.js'));
const byTitle = {};
frames.forEach(f => { byTitle[f.title] = f; });

let checked = 0, bad = 0, declared = 0;
frames.forEach(f => { if (f.only || f.not) declared++; });
ST.content.templates.forEach(t => {
  const frame = byTitle[t.title];
  if (!frame) return;
  checked++;
  const why = [];
  if (frame.only && !frame.only.includes(t.cluster)) why.push('cluster ' + t.cluster + ' 不在 only[' + frame.only.join(',') + ']');
  if (frame.not && frame.not.includes(t.cluster)) why.push('cluster ' + t.cluster + ' 命中 not[' + frame.not.join(',') + ']');
  if (why.length) {
    bad++;
    console.log('✗ ' + t.id + '「' + t.title + '」: ' + why.join('；'));
  }
});
console.log((bad ? 'FAIL' : 'PASS') + '：框架 ' + frames.length + ' 个（已声明 only/not 的 ' + declared + ' 个），命中生成模板 ' + checked + ' 张，错配 ' + bad + ' 张');
process.exitCode = bad ? 1 : 0;
