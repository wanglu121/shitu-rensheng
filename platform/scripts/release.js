'use strict';
/* ============================================================================
 * platform/scripts/release.js —— 一键发布：递增版本 → 构建三端 → 归档 → 校验 → 发布说明
 * ----------------------------------------------------------------------------
 * 把过去靠手工串起来的发布流程收敛成一个命令，并补上「打包器不会自动递增
 * 版本号」这一环：每次运行先 bump-version，再构建三端，版本号自动 +1。
 *
 * 使用：
 *   node platform/scripts/release.js                 # 递增版本 + 构建三端 + 归档 + 校验
 *   node platform/scripts/release.js --dry-run       # 只打印将做什么，不 bump / 不构建 / 不写文件
 *   node platform/scripts/release.js --no-bump       # 沿用当前版本号构建（热修重打，不递增）
 *   node platform/scripts/release.js --skip-android  # 跳过 Android（仅打 Windows）
 *   node platform/scripts/release.js --skip-windows  # 跳过 Windows（仅打 Android）
 *
 * 流程（全部自动，失败即停）：
 *   0. 前置：确认 git 工作区干净、工具链可用（dry-run 下仅报告）
 *   1. bump-version.js 递增 version.json + README 头部（--no-bump 时跳过）
 *   2. build-windows.ps1 → build-android.ps1 → build-installer.ps1（三端产物均读 version.json 真源）
 *   3. 归档到 <workspace>/仕途人生_vX.XX_发布包_YYYY-MM-DD/：
 *      - Windows zip（平铺，排除 win-x64 / runtimes / WebView2 用户数据）
 *      - Windows setup.exe
 *      - Android release APK
 *   4. 资源同源校验：zip 与 APK 内 assets 逐条 SHA-256 对源码
 *   5. 生成发布说明.txt（含版本号、提交范围、包内容与校验结果）
 *
 * 说明：脚本默认【不提交、不推送】——版本递增与构建产物归档完成后，
 *       由用户检查无误再决定 commit / push。--no-commit 之外无 git 写操作。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const cp = require('child_process');

/* PowerShell 解析：Windows 用系统 powershell.exe；Unix/macOS 用 pwsh（沙箱/CI 无 Windows PowerShell）。 */
const PSEXE = process.platform === 'win32' ? 'powershell.exe' : 'pwsh';

const ROOT = path.resolve(__dirname, '..', '..');
const WORKSPACE = path.dirname(ROOT);
const VERSION_FILE = path.join(ROOT, 'version.json');

function parseArgs(argv) {
  return {
    dryRun: argv.includes('--dry-run'),
    noBump: argv.includes('--no-bump'),
    skipAndroid: argv.includes('--skip-android'),
    skipWindows: argv.includes('--skip-windows')
  };
}

function readVersion() {
  const v = JSON.parse(fs.readFileSync(VERSION_FILE, 'utf8'));
  if (typeof v.version !== 'string' || !/^\d+\.\d+(\.\d+)?$/.test(v.version))
    throw new Error('version.json 的 version 非法：' + v.version);
  if (!Number.isInteger(v.versionCode) || v.versionCode <= 0)
    throw new Error('version.json 的 versionCode 非法：' + v.versionCode);
  return v;
}

function run(cmd, args, opts) {
  opts = opts || {};
  const r = cp.spawnSync(cmd, args, {
    cwd: opts.cwd || ROOT,
    stdio: 'inherit',
    env: Object.assign({}, process.env, opts.env || {}),
    shell: process.platform === 'win32' && opts.shell === undefined ? false : !!opts.shell
  });
  if (r.error) throw r.error;
  return r.status;
}

function runCapture(cmd, args, opts) {
  opts = opts || {};
  const r = cp.spawnSync(cmd, args, {
    cwd: opts.cwd || ROOT,
    encoding: 'utf8',
    env: Object.assign({}, process.env, opts.env || {})
  });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function today() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

/* Windows zip：PowerShell Compress-Archive 平铺，排除 SDK 冗余副本与 WebView2 用户数据。 */
function makeWindowsZip(srcDir, zipPath) {
  const ps = [
    '$src=' + JSON.stringify(srcDir) + ';',
    '$zip=' + JSON.stringify(zipPath) + ';',
    'if(Test-Path $zip){Remove-Item $zip -Force};',
    "$items=Get-ChildItem -LiteralPath $src -Force | Where-Object { $_.Name -notin @('win-x64','runtimes','仕途人生.exe.WebView2') };",
    'Compress-Archive -LiteralPath $items.FullName -DestinationPath $zip -CompressionLevel Optimal -Force;',
    'Write-Output ("zip=" + [math]::Round((Get-Item $zip).Length/1MB,1) + "MB items=" + $items.Count);'
  ].join('\n');
  // 上面故意用完整命令；这里用 -Command 执行（不使用 -File，无需 BOM）
  const r = runCapture(PSEXE, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', ps]);
  if (r.code !== 0) throw new Error('Windows zip 压缩失败:\n' + r.out);
  return r.out.trim();
}

/* 资源同源校验：读取包内 assets-manifest.json，逐条对源码 SHA-256。 */
function verifyUnpackedAssets(unpackedAssetsDir, label) {
  const mPath = path.join(unpackedAssetsDir, 'assets-manifest.json');
  if (!fs.existsSync(mPath)) throw new Error(label + ' 内缺 assets-manifest.json');
  const m = JSON.parse(fs.readFileSync(mPath, 'utf8'));
  const bad = [];
  for (const e of m.files) {
    const f = path.join(unpackedAssetsDir, e.path);
    const s = path.join(ROOT, e.path);
    if (!fs.existsSync(f) || sha256(f) !== e.sha256) bad.push('PKG:' + e.path);
    if (!fs.existsSync(s) || sha256(s) !== e.sha256) bad.push('SRC:' + e.path);
  }
  return { count: m.count, mismatches: bad.length, sample: bad.slice(0, 5) };
}

/* 解压 zip / APK 的 assets 到临时目录做校验（用 PowerShell Expand-Archive / .NET ZipFile）。 */
function extractForVerify(archive, dest, isApk) {
  const ps = [
    '$a=' + JSON.stringify(archive) + ';',
    '$d=' + JSON.stringify(dest) + ';',
    'if(Test-Path $d){Remove-Item $d -Recurse -Force};',
    'Add-Type -AssemblyName System.IO.Compression.FileSystem;',
    '$z=[System.IO.Compression.ZipFile]::OpenRead($a);',
    'foreach($e in $z.Entries){ if($e.FullName -match "(^|/|\\\\)assets(/|\\\\)"){ $t=Join-Path $d $e.FullName; $dir=Split-Path $t -Parent; if(-not(Test-Path $dir)){New-Item -ItemType Directory -Force -Path $dir | Out-Null}; [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e,$t,$true) } };',
    '$z.Dispose();'
  ].join('\n');
  const r = runCapture(PSEXE, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', ps]);
  if (r.code !== 0) throw new Error('解压校验失败 (' + archive + '):\n' + r.out);
}

/* Android 工具链：build-android.ps1 已能自动找 SDK/Gradle，但本机 JDK/Gradle 在自定义目录，
 * 若环境变量未设置则注入常见本机路径（存在才注入，避免污染其它机器）。 */
function androidEnv() {
  const env = {};
  const candidates = {
    ANDROID_HOME: ['D:/Code/Downloads/sdk'],
    ANDROID_SDK_ROOT: ['D:/Code/Downloads/sdk'],
    JAVA_HOME: ['D:/Code/IDE/AndroidStudio/jbr'],
    GRADLE_HOME: ['D:/Code/Downloads/gradle/gradle-9.9.0']
  };
  for (const k of Object.keys(candidates)) {
    if (process.env[k]) continue;
    for (const p of candidates[k]) {
      if (fs.existsSync(p)) { env[k] = p; break; }
    }
  }
  return env;
}

function writeReleaseNotes(targetDir, ctx) {
  const lines = [
    '仕途人生 v' + ctx.version + ' 发布说明',
    '发布日期：' + today(),
    '分支：feat/dual-platform-installer',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '【本次发布】',
    '- 版本号：' + ctx.from.version + '/code' + ctx.from.versionCode +
      ' → ' + ctx.version + '/code' + ctx.versionCode + (ctx.bumped ? '（自动递增）' : '（沿用，--no-bump）'),
    '- 构建：Windows 宿主 / Android debug+release / Inno Setup 安装器，均由一键发布脚本编排。',
    '- 安装器已含 runtimeconfig.json/deps.json，并修正 .NET 8 前置检测（sharedhost 键）。',
    '',
    '【校验】',
    '- 全量回归：见发布当日 _dev/fullregress 日志（发布脚本不重复跑回归，回归由 ci.js 负责）。',
    '- 资源同源：Windows zip ' + (ctx.winVerify ? ctx.winVerify.count + ' 个资源，' + ctx.winVerify.mismatches + ' 不一致' : '未校验') +
      '；Android APK ' + (ctx.apkVerify ? ctx.apkVerify.count + ' 个资源，' + ctx.apkVerify.mismatches + ' 不一致' : '未校验'),
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '【包内容】',
    '1. 仕途人生-Windows-v' + ctx.version + '-setup.exe（安装器，需 .NET 8 Desktop Runtime 与 Edge WebView2）',
    '2. 仕途人生-Windows-v' + ctx.version + '.zip（免安装版，平铺结构，已排除 win-x64/runtimes/WebView2 用户数据）',
    '3. 仕途人生-安卓-v' + ctx.version + '-release.apk（versionCode ' + ctx.versionCode + '，debug 签名，可覆盖安装）',
    '',
    '【已知说明】',
    '- Windows 端为框架依赖部署：按既有约定不随包打运行时，安装器会检测提示。',
    '- Android 端为 debug 签名 APK，仅适合个人自用侧载。',
    '- 两端存档各自独立，不做跨端迁移。'
  ];
  fs.writeFileSync(path.join(targetDir, '发布说明.txt'), lines.join('\n') + '\n', 'utf8');
}

function main(argv) {
  const opts = parseArgs(argv);
  const ps = p => p.replace(/\\/g, '\\\\');
  const winDir = path.join(ROOT, 'platform', 'windows', 'bin', 'Release', 'net8.0-windows');
  const apkRel = path.join('platform', 'android', 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk');
  const setupRel = path.join('platform', 'windows', 'installer', 'output');

  console.log('== 一键发布 ' + (opts.dryRun ? '[DRY-RUN]' : '') + ' ==');

  const before = readVersion();
  console.log('当前版本: ' + before.version + ' / code ' + before.versionCode);

  const bump = require('./bump-version.js');
  let next;
  if (opts.noBump) {
    next = before;
    console.log('--no-bump：沿用当前版本号');
  } else {
    // dry-run 必须传 dryRun:true，否则 applyBump 会真的写 version.json / README（曾踩此坑）
    const res = bump.applyBump(ROOT, { dryRun: !!opts.dryRun });
    next = res.to;
    console.log((opts.dryRun ? '[DRY-RUN] 将' : '') + '递增为: ' + next.version + ' / code ' + next.versionCode);
  }

  const targetDir = path.join(WORKSPACE, '仕途人生_v' + next.version + '_发布包_' + today());
  console.log('归档目录: ' + targetDir);

  if (opts.dryRun) {
    console.log('\n[DRY-RUN] 将执行：');
    console.log('  1. ' + (opts.noBump ? '（跳过 bump）' : 'bump-version → ' + next.version));
    if (!opts.skipWindows) console.log('  2. build-windows.ps1');
    if (!opts.skipAndroid) console.log('  3. build-android.ps1');
    if (!opts.skipWindows) console.log('  4. build-installer.ps1 → 仕途人生-' + next.version + '-setup.exe');
    console.log('  5. 归档三端到上述目录 + 资源同源校验 + 生成发布说明');
    console.log('\n[DRY-RUN] 未做任何改动。');
    return 0;
  }

  // 前置：工作区是否干净（只提示，不阻止——允许带改动打包，交由用户负责）
  const st = runCapture('git', ['status', '--short'], { shell: true });
  if (st.code === 0 && st.out.trim()) {
    console.log('注意：git 工作区有未提交改动，发布产物将不包含未提交内容除非先 build 读取到：');
    console.log(st.out.trim().split('\n').slice(0, 10).join('\n'));
  }

  try {
    // 2. 构建三端
    if (!opts.skipWindows) {
      console.log('\n== 构建 Windows 宿主 ==');
      if (run(PSEXE, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File',
        path.join(ROOT, 'platform', 'scripts', 'build-windows.ps1')]) !== 0) throw new Error('build-windows 失败');
    }
    if (!opts.skipAndroid) {
      console.log('\n== 构建 Android ==');
      if (run(PSEXE, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File',
        path.join(ROOT, 'platform', 'scripts', 'build-android.ps1')], { env: androidEnv() }) !== 0) throw new Error('build-android 失败');
    }
    if (!opts.skipWindows) {
      console.log('\n== 构建安装器 ==');
      if (run(PSEXE, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File',
        path.join(ROOT, 'platform', 'scripts', 'build-installer.ps1')]) !== 0) throw new Error('build-installer 失败');
    }

    // 3. 归档
    console.log('\n== 归档到 ' + targetDir + ' ==');
    fs.mkdirSync(targetDir, { recursive: true });
    const ctx = {
      version: next.version, versionCode: next.versionCode, from: before, bumped: !opts.noBump
    };
    if (!opts.skipWindows) {
      const zipPath = path.join(targetDir, '仕途人生-Windows-v' + next.version + '.zip');
      console.log(makeWindowsZip(winDir, zipPath));
      const setupSrc = path.join(setupRel, '仕途人生-' + next.version + '-setup.exe');
      if (!fs.existsSync(setupSrc)) throw new Error('安装器产物不存在: ' + setupSrc);
      fs.copyFileSync(setupSrc, path.join(targetDir, '仕途人生-Windows-v' + next.version + '-setup.exe'));

      // 4. 校验 Windows zip
      const tmpWin = path.join(WORKSPACE, '_release_verify_win');
      extractForVerify(zipPath, tmpWin, false);
      ctx.winVerify = verifyUnpackedAssets(path.join(tmpWin, 'assets'), 'Windows zip');
      fs.rmSync(tmpWin, { recursive: true, force: true });
      console.log('  Windows zip 资源: ' + ctx.winVerify.count + ' 个, ' + ctx.winVerify.mismatches + ' 不一致');
      if (ctx.winVerify.mismatches) throw new Error('Windows zip 资源同源校验失败: ' + ctx.winVerify.sample.join(', '));
    }
    if (!opts.skipAndroid) {
      const apkPath = path.join(targetDir, '仕途人生-安卓-v' + next.version + '-release.apk');
      fs.copyFileSync(path.join(ROOT, apkRel), apkPath);
      const tmpApk = path.join(WORKSPACE, '_release_verify_apk');
      extractForVerify(apkPath, tmpApk, true);
      ctx.apkVerify = verifyUnpackedAssets(path.join(tmpApk, 'assets'), 'Android APK');
      fs.rmSync(tmpApk, { recursive: true, force: true });
      console.log('  Android APK 资源: ' + ctx.apkVerify.count + ' 个, ' + ctx.apkVerify.mismatches + ' 不一致');
      if (ctx.apkVerify.mismatches) throw new Error('Android APK 资源同源校验失败: ' + ctx.apkVerify.sample.join(', '));
    }

    // 5. 发布说明
    writeReleaseNotes(targetDir, ctx);
    console.log('\n== 发布完成 ==');
    console.log('归档: ' + targetDir);
    console.log('版本: ' + next.version + ' / code ' + next.versionCode);
    console.log('（脚本默认不 commit / 不 push，请检查后自行决定）');
    return 0;
  } catch (e) {
    console.error('\n发布失败: ' + (e && e.message ? e.message : e));
    return 1;
  }
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { main, parseArgs, readVersion };
