'use strict';
/* 按 index.html 的真实 <script> 顺序加载（复刻浏览器环境）
 * ----------------------------------------------------------------------------
 * 为什么需要它：_loadall.js 是「按模块分层」加载，内容和 index.html 的顺序不同，
 * 于是 ST.content.templates 的数组顺序不同 → 加权抽样的 RNG 流不同 →
 * 同一 seed 抽出来的事件不一样。要验证「玩家真正看到什么」，必须按浏览器顺序来。
 */
var path = require('path'), fs = require('fs');
var ROOT = path.join(__dirname, '..');

module.exports = function load(opt) {
  opt = opt || {};
  global.window = global;
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var re = /<script\s+src="([^"]+)"\s*><\/script>/g, m, seq = [];
  while ((m = re.exec(html))) seq.push(m[1]);
  var ok = 0, bad = [];
  function req(rel) {
    var f = path.join(ROOT, rel);
    if (!fs.existsSync(f)) { bad.push('MISSING ' + rel); return; }
    try { require(f); ok++; } catch (e) { bad.push(rel + ': ' + e.message); }
  }
  seq.forEach(function (rel) {
    /* 生涯仿真不执行 DOM 启动器；所有配置、内容及服务仍严格按浏览器顺序加载。 */
    if (opt.skipBoot && rel === 'boot.js') return;
    req(rel);
  });
  /* 语料 bundle：浏览器里 boot.js 在全部同步脚本之后逐块加载、挂载前就绪；
   * Node 侧按同一相对顺序在同步脚本后加载清单登记的块。 */
  var chunks = (global.ST && global.ST.lazyCorpus) || [];
  chunks.forEach(req);
  if (global.ST) global.ST._lazyCorpusDone = true;
  return { ST: global.ST, count: ok, bad: bad };
};
