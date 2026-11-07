/* probe: 为什么省直 6500 计算出 4000 */
'use strict';
process.env.NODE_ENV = 'test';
const fs = require('fs');
const vm = require('vm');

function load(src) {
  const script = new vm.Script(src);
  const context = vm.createContext({ require: undefined, module: { exports: {} }, process: process, console: console, window: typeof window !== 'undefined' ? window : undefined });
  script.runInContext(context);
  return context.module.exports;
}

const cfgFiles = ['L0-config/asset.js', 'L0-config/econ.js', 'L0-config/salary.js', 'L0-config/expense.js', 'L0-config/scale.js', 'L0-config/ranks.js'];
const services = ['L2-services/template.js', 'L2-services/lint.js', 'L2-services/rng.js', 'L2-services/salary.js', 'L2-services/postpath.js', 'L2-services/entry.js', 'L2-services/instantiate.js', 'L2-services/pool.js', 'L2-services/generate.js', 'L2-services/apply.js', 'L3-runtime/engine.js', 'L4-view/app.js'];

let ST = null;
// load cfg first
for (const f of cfgFiles) {
  const src = fs.readFileSync(f, 'utf8');
  const script = new vm.Script(src + '; globalThis.__cfg = ST.cfg;');
  const context = vm.createContext({ window: typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null), global: typeof globalThis !== 'undefined' ? globalThis : null });
  script.runInContext(context);
  if (context.__cfg) {
    const stub = { cfg: context.__cfg, svc: ST && ST.svc ? ST.svc : {}, run: globalThis };
    // ensure cfg registered
    if (!ST) ST = { cfg: context.__cfg, svc: {} };
  }
}

// simpler: just replicate cfg objects
// Actually easiest: load all files in one context sequentially, like index.html
const files = cfgFiles.concat(services);
const path = require('path');
const base = path.dirname(path.resolve('index.html'));
const files2 = ['L0-config/config.js', 'L0-config/asset.js', 'L0-config/econ.js', 'L0-config/salary.js', 'L0-config/expense.js', 'L0-config/scale.js', 'L0-config/ranks.js'];
const code = files2.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const ctx = vm.createContext({ window: null, self: null, document: null, require: () => { throw new Error('no require'); }, process: process, globalThis, console, URL: URL, location: { href: 'file://'__filename__ }, Array: Array, Math: Math });
const script = new vm.Script(code);
script.runInContext(ctx);
// after run, ST.cfg and ST.svc defined
const ST = ctx.globalThis && ctx.globalThis.ST;
if (!ST) { console.log('NO ST'); process.exit(1); }
const SAL = ST.svc.salary;
const E = ST.rt.engine;
const s = E.newRun(20260101);
console.log('band', s.post.band, 'base', s.pay.base, 'region', s.pay.region, 'monthly', SAL.monthly(s));
// lock region effects
s.pay.region = 'T2'; s.pay.base = SAL.init(s, E.rng.stream(s, 'world'));
console.log('forced T2 base', s.pay.base, 'monthly', SAL.monthly(s));
s.pay.region = 'T3'; console.log('T3 monthly', SAL.monthly(s));
// check annual preview
console.log('yearEndSubsidy', SAL.yearEndSubsidy(s));
// ensure the 4000 hypothesis
if (SAL.monthly(s) === 4000) console.log('REPRODUCED 4000');
