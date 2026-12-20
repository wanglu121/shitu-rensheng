'use strict';
/* 资源同步：按 index.html 的实际脚本/样式引用顺序，把静态资源复制到 Android assets。
 * 生成 SHA-256 清单，保证包内资源与源码一致。
 * 用法：node platform/scripts/sync-assets.js（同步）
 *       node platform/scripts/sync-assets.js --check（只校验，不修复）
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..');
const TARGETS = [
  path.join(ROOT, 'platform', 'android', 'app', 'src', 'main', 'assets')
];

function collect(root = ROOT) {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const files = ['index.html'];
  const re = /(?:src|href)\s*=\s*(['"])(.*?)\1/g;
  let m;
  while ((m = re.exec(html))) {
    let p = (m[2] || '').trim();
    if (!p || /^(https?:|\/\/|data:|#|mailto:)/.test(p)) continue;
    p = p.split('?')[0].split('#')[0];
    if (!p || files.indexOf(p) >= 0) continue;
    files.push(p);
  }
  /* L5 语料懒加载块：index.html 只引用清单，bundle 块由 boot.js 动态加载，
   * 必须随包分发——按清单登记顺序纳入同步（清单缺失则不补，校验会报缺文件）。 */
  const manifestPath = path.join(root, 'L5-content', 'lazy-manifest.js');
  if (fs.existsSync(manifestPath)) {
    const manifest = fs.readFileSync(manifestPath, 'utf8');
    const chunkRe = /"(L5-content\/bundle\/corpus-\d+\.js)"/g;
    let cm;
    while ((cm = chunkRe.exec(manifest))) {
      if (files.indexOf(cm[1]) < 0) files.push(cm[1]);
    }
  }
  /* BGM 曲目目录：整目录纳入同步（音频不被 index.html 直接引用，
   * 但必须随包分发；含 CREDITS.md 出处说明）。 */
  const bgmDir = path.join(root, 'assets', 'bgm');
  if (fs.existsSync(bgmDir)) {
    fs.readdirSync(bgmDir).sort().forEach(f => {
      const rel = 'assets/bgm/' + f;
      if (files.indexOf(rel) < 0) files.push(rel);
    });
  }
  const brandingDir = path.join(root, 'assets', 'branding');
  if (fs.existsSync(brandingDir)) {
    fs.readdirSync(brandingDir).sort().forEach(f => {
      const rel = 'assets/branding/' + f;
      if (files.indexOf(rel) < 0) files.push(rel);
    });
  }
  return files;
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function sourceFiles(root) {
  const list = collect(root);
  const missing = [];
  for (const rel of list) {
    const src = path.resolve(root, rel);
    if (!src.startsWith(path.resolve(root) + path.sep) ||
        !fs.existsSync(src) || !fs.statSync(src).isFile()) missing.push(rel);
  }
  return { list, missing };
}

/* 独立验证源文件、每一端的实际副本与各自清单。不能靠重同步掩盖损坏。 */
function verify(options = {}) {
  const root = options.root || ROOT, targets = options.targets || TARGETS;
  const { list, missing } = sourceFiles(root);
  const errors = missing.map(rel => 'source missing/invalid: ' + rel);
  if (!missing.length) {
    const expected = list.map(rel => ({ path: rel, sha256: sha256(path.join(root, rel)) }));
    for (const target of targets) {
      let manifest;
      try { manifest = JSON.parse(fs.readFileSync(path.join(target, 'assets-manifest.json'), 'utf8')); }
      catch (e) { errors.push(target + ': manifest missing/invalid'); }
      if (manifest === null || typeof manifest !== 'object' || Array.isArray(manifest) ||
          manifest.count !== list.length ||
          JSON.stringify(manifest.order) !== JSON.stringify(list) ||
          JSON.stringify(manifest.files) !== JSON.stringify(expected)) {
        errors.push(target + ': manifest differs from source');
      }
      for (const entry of expected) {
        const dst = path.join(target, entry.path);
        try {
          if (sha256(dst) !== entry.sha256) errors.push(dst + ': hash mismatch');
        } catch (e) { errors.push(dst + ': missing/unreadable'); }
      }
    }
  }
  return { ok: errors.length === 0, identical: errors.length === 0, count: list.length, missing, errors };
}

function sync(options = {}) {
  const root = options.root || ROOT, targets = options.targets || TARGETS;
  const { list, missing } = sourceFiles(root);
  /* 缺引用时不改动任何输出，防止生成“成功”的不完整包。 */
  if (missing.length) return { copied: [], count: 0, missing, identical: false, errors: missing };
  for (const rel of list) {
    const src = path.join(root, rel);
    for (const target of targets) {
      const dst = path.join(target, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: 'index.html 引用顺序',
    count: list.length,
    order: list,
    files: list.map(rel => ({ path: rel, sha256: sha256(path.join(root, rel)) }))
  };
  const json = JSON.stringify(manifest, null, 2);
  for (const target of targets) {
    fs.mkdirSync(target, { recursive: true });
    const manifestPath = path.join(target, 'assets-manifest.json');
    // 仅删除前一版同步清单中已退役的分层脚本（如语料改 bundle 后退役的源文件
    // 副本），保留平台自身资源与音频/品牌目录。
    let previous;
    try { previous = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch (e) { previous = null; }
    if (previous && Array.isArray(previous.order)) {
      const active = new Set(list);
      for (const rel of previous.order) {
        if (typeof rel === 'string' && /^L[0-5]-[^/]+\/.+\.js$/.test(rel) && !active.has(rel))
          fs.rmSync(path.join(target, rel), { force: true });
      }
    }
    fs.writeFileSync(manifestPath, json, 'utf8');
  }

  return Object.assign({ copied: list }, verify(options));
}

module.exports = { sync, collect, verify };

if (require.main === module) {
  const check = process.argv.includes('--check');
  const r = check ? verify() : sync();
  console.log('  assets ' + (check ? 'checked' : 'synced') + ': ' + r.count + ' files -> Android');
  console.log('  actual hashes : ' + (r.identical ? 'match' : 'MISMATCH'));
  r.errors.forEach(error => console.log('  ' + error));
  process.exit(r.identical ? 0 : 1);
}
