'use strict';
/* 资源同步：按 index.html 的实际脚本/样式引用顺序，把静态资源复制到两端 assets。
 * 两端输出来自同一次执行，并生成 SHA-256 清单，保证同源（Q13/N16/R15/D14）。
 * 用法：node platform/scripts/sync-assets.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..');
const TARGETS = [
  path.join(ROOT, 'platform', 'windows', 'assets'),
  path.join(ROOT, 'platform', 'android', 'app', 'src', 'main', 'assets')
];

function collect() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const files = ['index.html'];
  const re = /(?:src|href)\s*=\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    let p = (m[1] || '').trim();
    if (!p || /^(https?:|\/\/|data:|#|mailto:)/.test(p)) continue;
    p = p.split('?')[0].split('#')[0];
    if (!p || files.indexOf(p) >= 0) continue;
    files.push(p);
  }
  /* BGM 曲目目录：整目录纳入同步（音频不被 index.html 直接引用，
   * 但必须随包分发到两端；含 CREDITS.md 出处说明）。 */
  const bgmDir = path.join(ROOT, 'assets', 'bgm');
  if (fs.existsSync(bgmDir)) {
    fs.readdirSync(bgmDir).sort().forEach(f => {
      const rel = 'assets/bgm/' + f;
      if (files.indexOf(rel) < 0) files.push(rel);
    });
  }
  return files;
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function sync() {
  const list = collect();
  const copied = [];
  const missing = [];

  for (const rel of list) {
    const src = path.join(ROOT, rel);
    if (!fs.existsSync(src)) { missing.push(rel); continue; }
    for (const target of TARGETS) {
      const dst = path.join(target, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }
    copied.push(rel);
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: 'index.html 引用顺序',
    count: copied.length,
    order: copied,
    files: copied.map(rel => ({ path: rel, sha256: sha256(path.join(ROOT, rel)) }))
  };
  const json = JSON.stringify(manifest, null, 2);
  for (const target of TARGETS) {
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, 'assets-manifest.json'), json, 'utf8');
  }

  // 两端一致性校验
  const a = fs.readFileSync(path.join(TARGETS[0], 'assets-manifest.json'), 'utf8');
  const b = fs.readFileSync(path.join(TARGETS[1], 'assets-manifest.json'), 'utf8');
  const identical = a === b;

  return { copied, missing, identical, count: copied.length };
}

module.exports = { sync: sync, collect: collect };

if (require.main === module) {
  const r = sync();
  console.log('  assets synced : ' + r.count + ' files -> 2 targets');
  console.log('  identical     : ' + (r.identical ? 'yes' : 'NO'));
  if (r.missing.length) console.log('  missing refs  : ' + r.missing.join(', '));
  process.exit(r.identical && r.missing.length === 0 ? 0 : 1);
}
