/* ============================================================================
 * platform/shared/file-storage-backend.js —— 端侧文件存储「参考实现」
 * ----------------------------------------------------------------------------
 * 这是 Android StorageBridge.java 与 Windows StorageBridge.cs 的**算法镜像**，
 * 仅用于 Node 端到端测试；宿主侧永远是 Java/C# 真实现。
 *
 * 两端宿主的算法**必须**与本文件逐条对齐，否则测试无意义。对齐规则：
 *   ① 文件名  = sha256(key) 十六进制小写 前 32 字符 + ".json"
 *   ② 信封    = JSON{ key, value, checksum }；checksum = sha256(value) 十六进制小写
 *   ③ setItem = 若正式存在 → 先 copy 为 ".bak"；写 ".tmp" → flush → 删正式 → rename .tmp 为正式
 *   ④ getItem = 依次查 [正式, 正式+".bak"]；读取 JSON → 校验 key 一致 && sha256(value)===checksum
 *              → 返回 value；任一失败跳下一候选；都失败返回 null
 *   ⑤ removeItem = 删除 正式 + ".bak" + ".tmp"（不残留可恢复的旧值）
 *   ⑥ listKeys = 枚举目录中 name.endsWith(".json") 的文件（".bak"/".tmp" 自然排除），
 *              每个文件校验通过才把 key 加入结果数组，返回 JSON.stringify(string[])
 *
 * 接口（同步，与 native bridge 约定一致）：
 *   getItem(key)        -> string | null
 *   setItem(key, value) -> boolean
 *   removeItem(key)     -> boolean
 *   listKeys()          -> string（JSON 数组）
 * 依据：方案 v1.5 §3.5.1、Q10（各端独立、不迁移）、Q11（不加密、只做校验和）、N14。
 * ========================================================================== */
'use strict';

var fs = require('fs');
var path = require('path');
var crypto = require('crypto');

function FileStorageBackend(dir) {
  this.dir = dir;
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

/* sha256 十六进制小写（与 Java String.format("%02x") / C# ToString("x2") 一致） */
FileStorageBackend.prototype._hash = function (s) {
  return crypto.createHash('sha256').update(s, 'utf8').digest('hex');
};

/* 规则①：文件名 = sha256(key) 前 32 位 + ".json" */
FileStorageBackend.prototype._fileOf = function (key) {
  return path.join(this.dir, this._hash(String(key)).substring(0, 32) + '.json');
};

FileStorageBackend.prototype._read = function (p) {
  return fs.readFileSync(p, 'utf8');
};

/* 规则④：从单个候选文件取值，校验 key 与 checksum；失败返回 undefined（交由调用方跳下一候选） */
FileStorageBackend.prototype._valueFrom = function (candidatePath, key) {
  if (!fs.existsSync(candidatePath)) return undefined;
  try {
    var o = JSON.parse(this._read(candidatePath));
    if (!o || typeof o.key !== 'string' || typeof o.value !== 'string' || typeof o.checksum !== 'string') return undefined;
    if (o.key !== String(key)) return undefined;
    if (this._hash(o.value) !== o.checksum) return undefined;
    return o.value;
  } catch (e) {
    return undefined; /* 损坏或版本不符 */
  }
};

FileStorageBackend.prototype.getItem = function (key) {
  if (key == null) return null;
  key = String(key);
  var f = this._fileOf(key);
  var candidates = [f, f + '.bak'];
  for (var i = 0; i < candidates.length; i++) {
    var v = this._valueFrom(candidates[i], key);
    if (v !== undefined) return v;
  }
  return null;
};

/* 规则③：原子写入 + 写前 .bak 备份 */
FileStorageBackend.prototype.setItem = function (key, value) {
  if (key == null) return false;
  try {
    key = String(key);
    var f = this._fileOf(key);
    if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak');
    var v = (value == null ? '' : String(value));
    var env = { key: key, value: v, checksum: this._hash(v) };
    var tmp = f + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(env), 'utf8');
    if (fs.existsSync(f)) fs.unlinkSync(f);
    fs.renameSync(tmp, f);
    return true;
  } catch (e) {
    return false;
  }
};

/* 规则⑤：删除正式 + .bak + .tmp（不残留可恢复旧值，修复「删除后仍能读回」bug） */
FileStorageBackend.prototype.removeItem = function (key) {
  if (key == null) return false;
  try {
    key = String(key);
    var f = this._fileOf(key);
    if (fs.existsSync(f)) fs.unlinkSync(f);
    if (fs.existsSync(f + '.bak')) fs.unlinkSync(f + '.bak');
    if (fs.existsSync(f + '.tmp')) fs.unlinkSync(f + '.tmp');
    return true;
  } catch (e) {
    return false;
  }
};

/* 规则⑥：只枚举 *.json（.bak/.tmp 自然排除），校验通过才收集 key */
FileStorageBackend.prototype.listKeys = function () {
  var keys = [];
  try {
    var names = fs.readdirSync(this.dir).filter(function (n) { return n.endsWith('.json'); });
    for (var i = 0; i < names.length; i++) {
      var p = path.join(this.dir, names[i]);
      try {
        var o = JSON.parse(this._read(p));
        if (o && typeof o.value === 'string' && this._hash(o.value) === o.checksum) keys.push(o.key);
      } catch (e) { /* 跳过损坏文件 */ }
    }
  } catch (e) { /* 目录异常返回空 */ }
  return JSON.stringify(keys);
};

module.exports = FileStorageBackend;
