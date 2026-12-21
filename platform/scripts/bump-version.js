'use strict';
/* ============================================================================
 * platform/scripts/bump-version.js —— 发布用版本号递增
 * ----------------------------------------------------------------------------
 * version.json 是版本号唯一真源（Android build.gradle 与 README 头部都读它）。
 *
 * 为什么需要它：Android 覆盖更新要求新包的 versionCode **严格大于**已装版本，
 * 否则系统直接拒收（INSTALL_FAILED_VERSION_DOWNGRADE）。历史上版本号是手改
 * build.gradle 两行，漏改就发不出去——现在收敛到一个命令。
 *
 * 用法：
 *   node platform/scripts/bump-version.js                # 0.75 -> 0.76，versionCode 17 -> 18
 *   node platform/scripts/bump-version.js --code-only    # 只递增 versionCode（热修，显示版本不变）
 *   node platform/scripts/bump-version.js --version 0.80 --code 18
 *   node platform/scripts/bump-version.js --dry-run      # 只打印，不写文件
 * ========================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

function readVersion(root) {
  const v = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8'));
  if (typeof v.version !== 'string' || !/^\d+\.\d+(\.\d+)?$/.test(v.version))
    throw new Error('version.json 的 version 非法：' + v.version);
  if (!Number.isInteger(v.versionCode) || v.versionCode <= 0)
    throw new Error('version.json 的 versionCode 非法：' + v.versionCode);
  return v;
}

/* 版本号是 x.y（第二位实际当补丁号用），默认 y+1；code-only 时版本号不动。 */
function nextVersion(cur, opts) {
  opts = opts || {};
  const codeOnly = !!opts.codeOnly;
  let version = cur.version;
  if (opts.version) {
    if (!/^\d+\.\d+(\.\d+)?$/.test(String(opts.version)))
      throw new Error('--version 应形如 0.76：' + opts.version);
    version = String(opts.version);
  } else if (!codeOnly) {
    const parts = version.split('.');
    parts[1] = String(parseInt(parts[1], 10) + 1);
    version = parts.join('.');
  }

  let versionCode = cur.versionCode;
  if (opts.code !== undefined && opts.code !== null && opts.code !== '') {
    versionCode = parseInt(opts.code, 10);
    if (!Number.isInteger(versionCode) || versionCode <= 0)
      throw new Error('--code 应为正整数：' + opts.code);
  } else {
    versionCode = cur.versionCode + 1;
  }

  if (versionCode <= cur.versionCode && version === cur.version)
    throw new Error('新版本必须比当前版本新（当前 versionCode ' + cur.versionCode + '）');

  return { version: version, versionCode: versionCode };
}

function applyBump(root, opts) {
  opts = opts || {};
  const cur = readVersion(root);
  const next = nextVersion(cur, opts);
  const changed = [];

  if (!opts.dryRun) {
    const out = {
      version: next.version,
      versionCode: next.versionCode,
      updatedAt: new Date().toISOString().slice(0, 10),
      note: cur.note || '版本号唯一真源：Android build.gradle 读取本文件；README 头部版本号由 platform/tests/version-consistency.test.js 校验。'
    };
    fs.writeFileSync(path.join(root, 'version.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
    changed.push('version.json');
  }

  /* README 头部版本号同步：version-consistency.test.js 会强制两者一致。 */
  const readmeFile = path.join(root, 'README.md');
  let readmeUpdated = false;
  if (fs.existsSync(readmeFile)) {
    const lines = fs.readFileSync(readmeFile, 'utf8').split('\n');
    if (lines.length) {
      const before = lines[0];
      const after = before.replace(/v\d+\.\d+(\.\d+)?/, 'v' + next.version);
      if (after !== before) {
        if (!opts.dryRun) fs.writeFileSync(readmeFile, [after].concat(lines.slice(1)).join('\n'), 'utf8');
        readmeUpdated = true;
        changed.push('README.md');
      }
    }
  }

  /* boot.js 显示版本号副本同步：设置页读 ST.APP_VERSION，file:// 读不到
   * version.json；version-consistency.test.js 强制三者一致。 */
  const bootFile = path.join(root, 'boot.js');
  if (fs.existsSync(bootFile)) {
    const before = fs.readFileSync(bootFile, 'utf8');
    const after = before
      .replace(/ST\.APP_VERSION = '[^']*'/, "ST.APP_VERSION = '" + next.version + "'")
      .replace(/ST\.APP_VERSION_CODE = \d+/, 'ST.APP_VERSION_CODE = ' + next.versionCode);
    if (after !== before) {
      if (!opts.dryRun) fs.writeFileSync(bootFile, after, 'utf8');
      changed.push('boot.js');
    }
  }

  return {
    from: { version: cur.version, versionCode: cur.versionCode },
    to: next,
    changed: changed,
    readmeUpdated: readmeUpdated,
    dryRun: !!opts.dryRun
  };
}

function main(argv) {
  const opts = { codeOnly: false, dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--code-only') opts.codeOnly = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--version') opts.version = argv[++i];
    else if (a === '--code') opts.code = argv[++i];
    else if (a === '--help' || a === '-h') { printHelp(); return 0; }
    else { console.error('未知参数：' + a); printHelp(); return 2; }
  }
  let res;
  try { res = applyBump(ROOT, opts); }
  catch (e) { console.error('版本号递增失败：' + e.message); return 1; }
  console.log((res.dryRun ? '[dry-run] ' : '') + '版本号 ' + res.from.version +
    ' (code ' + res.from.versionCode + ') -> ' + res.to.version +
    ' (code ' + res.to.versionCode + ')');
  if (res.changed.length) console.log((res.dryRun ? '将更新：' : '已更新：') + res.changed.join(', '));
  else console.log('未改动任何文件');
  if (!res.readmeUpdated) console.warn('注意：README 头部没找到版本号标记，请手工核对');
  return 0;
}

function printHelp() {
  console.log([
    '用法：node platform/scripts/bump-version.js [选项]',
    '  --code-only        只递增 versionCode（热修，显示版本号不变）',
    '  --version <x.y>    显式指定显示版本号',
    '  --code <n>         显式指定 versionCode（必须大于当前值）',
    '  --dry-run          只打印，不写文件'
  ].join('\n'));
}

module.exports = { readVersion: readVersion, nextVersion: nextVersion, applyBump: applyBump, main: main };

if (require.main === module) {
  process.exit(main(process.argv.slice(2)));
}
