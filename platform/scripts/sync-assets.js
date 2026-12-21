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

/* 目标目录里清单外的文件（如已退役的 theme.css 旧样式）会原样打进 APK，
 * 必须被校验发现、被同步清掉；assets 目录整体由本脚本生成，无平台自有文件。 */
function extraFiles(target, list) {
  const active = new Set(list.concat(['assets-manifest.json']));
  const extras = [];
  (function walk(dir, rel) {
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
    for (const e of entries) {
      const r = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) walk(path.join(dir, e.name), r);
      else if (!active.has(r)) extras.push(r);
    }
  })(target, '');
  return extras;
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
      for (const rel of extraFiles(target, list))
        errors.push(path.join(target, rel) + ': stale file not in manifest');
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
    // 删除清单外残留（退役脚本/旧样式等），否则会原样打进 APK。
    for (const rel of extraFiles(target, list))
      fs.rmSync(path.join(target, rel), { force: true });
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
