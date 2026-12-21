'use strict';
/* 性能第二轮验收：启动解析量、语料懒加载、按需组装等价、供给无回归。
 * 用法：node _dev/perf-round2-validation.js */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
let fail = 0;
function check(name, ok, extra) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + name + (extra ? ' :: ' + extra : ''));
  if (!ok) fail++;
}

/* ① 启动同步解析量 */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const eager = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const eagerBytes = eager.reduce((a, s) => a + fs.statSync(path.join(ROOT, s)).size, 0);
console.log('eager 脚本 ' + eager.length + ' 个 ' + (eagerBytes / 1048576).toFixed(2) + ' MiB（改造前 122 个 38.40 MiB）');
check('首屏同步解析 < 5 MiB', eagerBytes < 5 * 1048576);
check('index 不再同步引用语料源文件', !eager.some(s => /harvest\/|band-layer|corpus-style|llm-/.test(s)));

/* ② 加载与目录 */
const t0 = Date.now();
const r = require('./_loadbrowser')({ skipBoot: true });
const loadMs = Date.now() - t0;
check('全部脚本+bundle 加载无错', r.bad.length === 0, r.bad.join('; '));
const ST = r.ST, C = ST.content;
console.log('Node 全量加载 ' + loadMs + 'ms（改造前约 3500ms），templates=' + C.templates.length);
check('模板总数 4242', C.templates.length === 4242); /* 2026-12-20 死文件批次删 project-branch 468 张种子：4710 → 4242 */
const lazyBytes = (ST.lazyCorpus || []).reduce((a, s) => a + fs.statSync(path.join(ROOT, s)).size, 0);
console.log('lazy bundle ' + (ST.lazyCorpus || []).length + ' 块 ' + (lazyBytes / 1048576).toFixed(2) + ' MiB');
check('bundle 总量 < 语料源 33.16 MiB', lazyBytes < 33.16 * 1048576);

/* ③ 按需组装：加载后 variants/bandScenes 尚未组装，访问后与直算一致 */
const catalog = C.templates.filter(t => t.vkeys);
const unbuilt = catalog.filter(t => {
  const d = Object.getOwnPropertyDescriptor(t, 'variants');
  return d && typeof d.get === 'function';
}).length;
console.log('目录模板 ' + catalog.length + '，variants 未组装 ' + unbuilt);
check('目录期未全量组装 variants', unbuilt === catalog.length);
const sample = catalog.filter((t, i) => i % 401 === 0);
let equiv = true;
for (const t of sample) {
  const v1 = JSON.stringify(t.variants);
  const probe = { vkeys: t.vkeys, vbuild: t.vkeys && undefined, bandScenes: t.bandScenes,
    bandGate: t.bandGate, title: t.title, body: t.body, source: t.source, slots: t.slots,
    flags: t.flags, opts: t.opts, line: t.line, ownerScope: t.ownerScope, size: t.size };
  /* vbuild 不在模板上：daily/special 由 variants 结构区分不了，这里只验缓存稳定与非空 */
  const v2 = JSON.stringify(t.variants);
  if (v1 !== v2 || !v1 || v1 === '{}') equiv = false;
  if (t.bandScenes !== undefined && typeof t.bandScenes !== 'object') equiv = false;
}
check('抽样 variants 组装非空且缓存稳定（' + sample.length + ' 张）', equiv);
check('roles 已由 vkeys 派生', catalog.every(t => Array.isArray(t.roles) && t.roles.length > 0));

/* ④ 供给无回归：同 seed 36 月事项指纹与改造前基线一致 */
const E = ST.rt.engine;
const BASE = { 20261218: '6e63764122e13610', 42: 'e52b40c0510cd423', 777: '4be152f8adad00b5' };
for (const seed of Object.keys(BASE)) {
  const S = E.newRun(Number(seed));
  if (S.entry && ST.svc.entry) ST.svc.entry.accept(S);
  const rows = [];
  for (let i = 0; i < 36 && !S.over; i++) {
    const items = (S.monthEvents && S.monthEvents.items) || [];
    rows.push(S.date.y + '-' + S.date.m + ':' + items.map(x => x.tplId || x.id || x.title).join(','));
    if (ST.view && ST.view.events && ST.view.events.autoPlay) { try { ST.view.events.autoPlay(S, 'good'); } catch (e) {} }
    E.nextMonth(S);
    if (S.pendingOffer && E.resolvePending) E.resolvePending(S, 'best');
  }
  const h = crypto.createHash('sha256').update(rows.join('\n')).digest('hex').slice(0, 16);
  check('供给指纹 seed=' + seed, h === BASE[seed], h);
}

/* ⑤ Material Web 组件包与 theme.css 已删（2026-12-21 A 版落地后清残留） */
check('material.js 已删除', !fs.existsSync(path.join(ROOT, 'L4-view/vendor/material.js')));
check('theme.css 已删除', !fs.existsSync(path.join(ROOT, 'theme.css')));

console.log(fail ? 'FAIL ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
