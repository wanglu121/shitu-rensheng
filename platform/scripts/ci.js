'use strict';
/* ============================================================================
 * platform/scripts/ci.js —— 本地一键验收
 * ----------------------------------------------------------------------------
 * 把「改完代码后必须跑一遍」的那些命令收成一条命令，统一输出与退出码。
 *
 * 为什么是本地脚本而不是 GitHub Actions：仓库只有一个开发者，本机跑完全等价，
 * 而 Actions 需要给令牌额外开 workflow 权限——不值得，于是收回成本地。
 *
 * 用法：
 *   node platform/scripts/ci.js                    # 平台验收 + 全量回归（约 14 分钟）
 *   node platform/scripts/ci.js --fast             # 迭代期快跑：只跑平台验收的即时套件（约 10 秒）
 *   node platform/scripts/ci.js --skip-regression  # 只跑完整平台验收（约 2 分钟）
 *   node platform/scripts/ci.js --with-java        # 额外做 Android Java 编译校验
 * ========================================================================== */

const fs = require('fs');
const path = require('path');
const https = require('https');
const cp = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const LIB_DIR = path.join(ROOT, '.ci-libs');
const OUT_DIR = path.join(ROOT, '.ci-out');

/* Maven 依赖：按相对路径声明，逐个镜像回退。
 * repo1.maven.org 直连在部分网络环境会 404 或长时间挂起，
 * 因此顺序尝试 Maven Central 与国内镜像，哪个通用用哪个。
 * android-all 约 130MB，首个镜像不通时会自动换下一个。 */
const MAVEN_MIRRORS = [
  'https://repo1.maven.org/maven2',
  'https://maven.aliyun.com/repository/public',
  'https://maven.aliyun.com/repository/central'
];
const DEPS = [
  { name: 'json.jar', path: 'org/json/json/20240303/json-20240303.jar' },
  { name: 'android.jar', path: 'org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar' }
];

function parseArgs(argv) {
  return {
    skipRegression: argv.includes('--skip-regression'),
    withJava: argv.includes('--with-java'),
    /* --fast：迭代期用。平台验收跳过两个游戏规则大套件（effect 约 69s、
       source-balance 约 56s），且不跑全量回归 —— 10 秒内出结果。 */
    fast: argv.includes('--fast')
  };
}

/* 找到 PATH 上的可执行文件（Windows 也要 .exe/.cmd） */
function which(name) {
  const exts = process.platform === 'win32' ? ['.exe', '.cmd', '.bat', ''] : [''];
  const dirs = (process.env.PATH || '').split(path.delimiter);
  for (const d of dirs) {
    if (!d) continue;
    for (const e of exts) {
      const p = path.join(d, name + e);
      try { if (fs.existsSync(p) && fs.statSync(p).isFile()) return p; } catch (err) {}
    }
  }
  return null;
}

function findJavac() {
  if (process.env.JAVA_HOME) {
    const p = path.join(process.env.JAVA_HOME, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac');
    if (fs.existsSync(p)) return p;
  }
  return which('javac');
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const go = (u, depth) => {
      if (depth > 5) return reject(new Error('重定向过多：' + u));
      const req = https.get(u, { headers: { 'User-Agent': 'shitu-ci' }, timeout: 120000 }, res => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          return go(new URL(res.headers.location, u).toString(), depth + 1);
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error('HTTP ' + res.statusCode + '：' + u));
        }
        const tmp = dest + '.part';
        const ws = fs.createWriteStream(tmp);
        res.pipe(ws);
        ws.on('finish', () => { ws.close(); fs.renameSync(tmp, dest); resolve(dest); });
        ws.on('error', reject);
      });
      /* 挂死的连接不占着整条验收流程：超时即失败，换下一个镜像。 */
      req.on('timeout', () => { req.destroy(new Error('下载超时（120s）')); });
      req.on('error', reject);
    };
    go(url, 0);
  });
}

async function ensureJar(relPath, name) {
  fs.mkdirSync(LIB_DIR, { recursive: true });
  const dest = path.join(LIB_DIR, name);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) return dest;
  const errs = [];
  for (const mirror of MAVEN_MIRRORS) {
    const url = mirror + '/' + relPath;
    try {
      process.stdout.write('  下载 ' + name + '（' + mirror + '）…\n');
      await download(url, dest);
      return dest;
    } catch (e) { errs.push(mirror + ' → ' + e.message); }
  }
  throw new Error('依赖 ' + name + ' 下载失败（已试 ' + MAVEN_MIRRORS.length + ' 个镜像）：\n    ' + errs.join('\n    '));
}

function runSync(cmd, args, opts) {
  opts = opts || {};
  const r = cp.spawnSync(cmd, args, {
    cwd: opts.cwd || ROOT,
    stdio: opts.quiet ? 'pipe' : 'inherit',
    encoding: 'utf8',
    env: Object.assign({}, process.env, opts.env || {})
  });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}

/* ---- 三步 ---- */

async function stepPlatform(opts) {
  const args = ['platform/scripts/run-tests.js'];
  if (opts.fast) args.push('--skip=effect,source-balance');
  const r = runSync(process.execPath, args);
  return { ok: r.code === 0, code: r.code };
}

async function stepRegression() {
  // 直接跑 node _dev/regression.js（fullregress.sh 只是 exec 它），避免依赖 bash
  const r = runSync(process.execPath, ['_dev/regression.js']);
  return { ok: r.code === 0, code: r.code };
}

async function stepAndroidJava() {
  const javac = findJavac();
  if (!javac) {
    console.log('  跳过：未找到 javac（装 JDK 17+ 并设置 JAVA_HOME，或把 javac 放入 PATH）');
    return { ok: true, skipped: true };
  }
  /* --with-java 是显式请求：依赖下载失败必须判失败，不能静默跳过——
   * 否则「Android 原生存储验证」会长期处于从未执行的状态而无人知晓。 */
  let jsonJar, androidJar;
  try {
    jsonJar = await ensureJar(DEPS[0].path, DEPS[0].name);
    androidJar = await ensureJar(DEPS[1].path, DEPS[1].name);
  } catch (e) {
    console.log('  失败：' + e.message);
    return { ok: false, code: 1 };
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const cpSep = path.delimiter;
  const compile = runSync(javac, [
    '-nowarn', '-cp', androidJar + cpSep + jsonJar, '-d', OUT_DIR,
    'platform/android/app/src/main/java/com/wanglu/shitu/MainActivity.java',
    'platform/android/app/src/main/java/com/wanglu/shitu/StorageBridge.java'
  ]);
  if (compile.code !== 0) {
    console.log(compile.out);
    return { ok: false, code: compile.code };
  }
  const t = runSync(process.execPath, ['platform/scripts/test-android-storage.js'],
    { env: { JSON_JAR: jsonJar, ANDROID_JAR: androidJar } });
  if (t.code !== 0) {
    console.log(t.out);
    return { ok: false, code: t.code };
  }
  return { ok: true };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const steps = [
    { title: '平台验收（垫片/存档/资源/红线/版本）', run: () => stepPlatform(opts) },
    (opts.skipRegression || opts.fast) ? null : { title: '全量回归（49 套件）', run: stepRegression },
    opts.withJava ? { title: 'Android Java 编译 + 存储类 JVM 验证', run: stepAndroidJava } : null
  ].filter(Boolean);

  const results = [];
  for (const s of steps) {
    console.log('\n== ' + s.title + ' ==');
    const t0 = Date.now();
    const r = await s.run();
    const secs = ((Date.now() - t0) / 1000).toFixed(1);
    results.push({ title: s.title, ok: r.ok, secs: secs, skipped: !!r.skipped });
    console.log((r.skipped ? '-- 跳过 ' : (r.ok ? '++ 通过 ' : 'xx 失败 ')) + s.title + '  (' + secs + 's)');
  }

  console.log('\n---- 汇总 ----');
  results.forEach(r => console.log('  ' + (r.skipped ? '跳过' : (r.ok ? '通过' : '失败')) + '  ' + r.title + '  ' + r.secs + 's'));
  const failed = results.filter(r => !r.ok).length;
  console.log(failed ? ('\n' + failed + ' 项失败') : '\n全部通过');
  process.exitCode = failed ? 1 : 0;
}

if (require.main === module) {
  main().catch(e => { console.error((e && e.stack) || e); process.exitCode = 1; });
}

module.exports = { findJavac: findJavac, which: which, ensureJar: ensureJar };
