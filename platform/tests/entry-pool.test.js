'use strict';
/* Q6.1 验证：全部部门入池 —— 四档权重均非零，二线档能被抽到；且部门名不拼错后缀。 */
var vm = require('vm');
var fs = require('fs');
var path = require('path');
var assert = require('assert');

var ROOT = path.resolve(__dirname, '..', '..');
var CODE = fs.readFileSync(path.join(ROOT, 'L2-services', 'entry.js'), 'utf8');

function boot() {
  var ST = {
    cfg: { posts: { DEPT_SUFFIX: { town: '', county: '局', city: '局', province: '厅', national: '部' } } },
    svc: {}
  };
  var sb = { console: console, JSON: JSON, Object: Object, Array: Array, String: String,
             Number: Number, Boolean: Boolean, Math: Math, Date: Date, RegExp: RegExp, Error: Error };
  sb.window = { ST: ST };
  vm.createContext(sb);
  ['L0-config/deptprofiles.js','L0-config/institution-data.js','L0-config/institutions.js','L0-config/posts.js'].forEach(function (rel) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sb, { filename:rel });
  });
  vm.runInContext(CODE, sb, { filename: 'entry.js' });
  return ST.svc.entry;
}

function makeRng() {
  var seed = 20261108;
  function next() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
  return {
    next: next,
    chance: function (p) { return next() < p; },
    pick: function (arr) { return arr[Math.floor(next() * arr.length)]; }
  };
}

function run() {
  var results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: e.message }); }
  }

  test('四档权重均 > 0，且二线档在池中', function () {
    var EN = boot();
    var pool = EN.govItems('city');
    ['core', 'major', 'minor', 'second'].forEach(function (k) {
      assert.ok(pool.some(function (d) { return d.tier === k && d.w > 0; }), k + ' 档应有部门且权重非零');
    });
  });

  test('抽样 4000 次：四档都能被抽中', function () {
    var EN = boot();
    var rng = makeRng();
    var seen = Object.create(null);
    var badNames = [];
    for (var i = 0; i < 4000; i++) {
      var d = EN.pickDept(rng, 'city');
      seen[d.tier] = (seen[d.tier] || 0) + 1;
      if (/(局|厅|部|室|馆|社|心|办|会|处|队)局$/.test(d.name)) badNames.push(d.name);
    }
    ['core', 'major', 'minor', 'second'].forEach(function (k) {
      assert.ok(seen[k] > 0, k + ' 档应至少被抽中一次，实际 ' + (seen[k] || 0));
    });
    assert.strictEqual(badNames.length, 0, '不应出现重复后缀：' + badNames.slice(0, 3).join(','));
  });

  test('乡镇/街道分支仍可用（回归）', function () {
    var EN = boot();
    var rng = makeRng();
    var t = EN.pickDept(rng, 'town');
    assert.ok(t && t.name, '乡镇应返回部门名');
    var c = EN.pickDept(rng, 'county');
    assert.ok(c && c.name, '县直应返回部门名');
  });

  return results;
}

module.exports = { run: run };

if (require.main === module) {
  var rs = run();
  rs.forEach(function (r) { console.log((r.ok ? '  PASS  ' : '  FAIL  ') + r.name + (r.error ? ' :: ' + r.error : '')); });
  var failed = rs.filter(function (r) { return !r.ok; }).length;
  console.log('\n' + (rs.length - failed) + '/' + rs.length + ' passed');
  process.exit(failed ? 1 : 0);
}
