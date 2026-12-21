'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const assets = require('../scripts/sync-assets.js');

function run() {
  const results = [];
  function test(name, fn) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'st-assets-'));
    const root = path.join(dir, 'source'), targets = [path.join(dir, 'win'), path.join(dir, 'android')];
    fs.mkdirSync(root);
    fs.writeFileSync(path.join(root, 'index.html'), '<script src="app.js"></script><link href=\'app.css\'>');
    fs.writeFileSync(path.join(root, 'app.js'), 'window.example = 1;');
    fs.writeFileSync(path.join(root, 'app.css'), 'body { color: black; }');
    const options = { root, targets };
    try { fn(options); results.push({ name, ok: true }); }
    catch (e) { results.push({ name, ok: false, error: e.message }); }
    finally { fs.rmSync(dir, { recursive: true, force: true }); }
  }
  test('同步后源、副本、清单均匹配', options => {
    assert.strictEqual(assets.sync(options).identical, true);
    assert.strictEqual(assets.verify(options).ok, true);
  });
  test('只改坏副本、保留同样清单，校验应失败且不修复', options => {
    assets.sync(options);
    const corrupt = path.join(options.targets[1], 'app.js');
    fs.writeFileSync(corrupt, 'CORRUPT');
    assert.strictEqual(assets.verify(options).ok, false);
    assert.strictEqual(fs.readFileSync(corrupt, 'utf8'), 'CORRUPT');
    assert.strictEqual(assets.sync(options).identical, true);
  });
  test('副本与清单同样被篡改也不能通过', options => {
    assets.sync(options);
    options.targets.forEach(target => fs.writeFileSync(path.join(target, 'app.css'), 'wrong'));
    assert.strictEqual(assets.verify(options).ok, false);
  });
  test('源文件变化、漏副本、损坏清单均能被检测', options => {
    assets.sync(options);
    fs.writeFileSync(path.join(options.root, 'app.js'), 'updated');
    assert.strictEqual(assets.verify(options).ok, false);
    assets.sync(options);
    fs.unlinkSync(path.join(options.targets[0], 'app.css'));
    assert.strictEqual(assets.verify(options).ok, false);
    assets.sync(options);
    fs.writeFileSync(path.join(options.targets[0], 'assets-manifest.json'), '{}');
    assert.strictEqual(assets.verify(options).ok, false);
  });
  test('JSON 假值和非对象清单必须失败，检查不改写清单', options => {
    assets.sync(options);
    for (const value of [null, false, 0, '', [], 'manifest']) {
      const filename = path.join(options.targets[0], 'assets-manifest.json');
      const raw = JSON.stringify(value);
      fs.writeFileSync(filename, raw);
      const result = assets.verify(options);
      assert.strictEqual(result.ok, false, raw);
      assert.strictEqual(result.identical, false, raw);
      assert(result.errors.some(error => error.includes('manifest')), raw);
      assert.strictEqual(fs.readFileSync(filename, 'utf8'), raw, '只读检查不能修复损坏清单');
    }
  });
  test('缺源文件/越出源目录的引用在复制前失败，保留既有输出', options => {
    assets.sync(options);
    const before = fs.readFileSync(path.join(options.targets[0], 'index.html'), 'utf8');
    fs.writeFileSync(path.join(options.root, 'index.html'), '<script src="missing.js"></script>');
    assert.strictEqual(assets.sync(options).identical, false);
    assert.strictEqual(fs.readFileSync(path.join(options.targets[0], 'index.html'), 'utf8'), before);
    fs.writeFileSync(path.join(options.root, 'index.html'), '<script src="../escape.js"></script>');
    assert.strictEqual(assets.sync(options).identical, false);
  });
  test('清单外残留文件（如退役 theme.css）校验失败、同步清掉', options => {
    assets.sync(options);
    const stale = path.join(options.targets[1], 'theme.css');
    fs.writeFileSync(stale, '/* old ui */');
    assert.strictEqual(assets.verify(options).ok, false);
    assert.strictEqual(assets.sync(options).identical, true);
    assert.strictEqual(fs.existsSync(stale), false);
  });
  return results;
}
module.exports = { run };
if (require.main === module) {
  const results = run();
  results.forEach(r => console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.error ? ': ' + r.error : '')));
  process.exit(results.every(r => r.ok) ? 0 : 1);
}
