using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace ShituRensheng.Windows
{
    /// <summary>
    /// 端侧存储桥接：给 WebView 注入为 chrome.webview.hostObjects.sync.STNative。
    /// 一个存档键 = 一个 JSON 文件；原子写入（.tmp → 替换）+ 写前 .bak 备份 + SHA-256 校验和。
    /// 依据：方案 v1.5 §3.5.1、Q10（各端独立、不迁移）、Q11（不加密、只做校验和）、N14。
    /// </summary>
    [ComVisible(true)]
    [ClassInterface(ClassInterfaceType.AutoDual)]
    public class StorageBridge
    {
        private readonly string _dir;

        public StorageBridge() : this(null) { }

        /// <summary>可指定存档目录（契约测试用）；传 null 走默认位置。</summary>
        public StorageBridge(string dir)
        {
            _dir = dir ?? Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "ShituRensheng", "saves");
            Directory.CreateDirectory(_dir);
        }

        private static string Hash(string s)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(s));
            var sb = new StringBuilder();
            foreach (var b in bytes) sb.Append(b.ToString("x2"));
            return sb.ToString();
        }

        private string FileOf(string key)
        {
            // 存档键均为 st.save.v1.* 这类安全字符，仍做一次净化避免路径穿越
            var safe = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(key))).Substring(0, 32);
            return Path.Combine(_dir, safe + ".json");
        }

        private sealed record Envelope(string Key, string Value, string Checksum);

        private static Envelope ReadValid(string path, string key = null)
        {
            try
            {
                var env = JsonSerializer.Deserialize<Envelope>(File.ReadAllText(path, Encoding.UTF8));
                if (env == null || string.IsNullOrEmpty(env.Key) || env.Value == null ||
                    (key != null && env.Key != key) || env.Checksum != Hash(env.Value)) return null;
                return env;
            }
            catch { return null; }
        }

        public string getItem(string key)
        {
            if (string.IsNullOrEmpty(key)) return null;
            var f = FileOf(key);
            foreach (var candidate in new[] { f, f + ".bak" })
            {
                var env = ReadValid(candidate, key);
                if (env != null) return env.Value;
            }
            return null;
        }

        public bool setItem(string key, string value)
        {
            if (string.IsNullOrEmpty(key)) return false;
            try
            {
                var f = FileOf(key);
                if (ReadValid(f, key) != null) File.Copy(f, f + ".bak", true);
                var env = new Envelope(key, value ?? "", Hash(value ?? ""));
                var json = JsonSerializer.Serialize(env);
                var tmp = f + ".tmp";
                using (var stream = new FileStream(tmp, FileMode.Create, FileAccess.Write, FileShare.None))
                {
                    var bytes = Encoding.UTF8.GetBytes(json);
                    stream.Write(bytes, 0, bytes.Length);
                    stream.Flush(true);
                }
                File.Move(tmp, f, true);
                return true;
            }
            catch { return false; }
        }

        public bool removeItem(string key)
        {
            if (string.IsNullOrEmpty(key)) return false;
            try
            {
                var f = FileOf(key);
                // 删除正式 + .bak + .tmp：不残留可恢复旧值，否则 getItem 回退读 .bak 会让「删除失效」。
                bool ok = true;
                foreach (var p in new[] { f, f + ".bak", f + ".tmp" })
                {
                    /* 路径被目录占住时 File.Delete 会抛异常——记为删除失败。
                       与 Java 版、Node 参考实现同口径（原来 C# 只看 File.Exists，
                       目录占位时会漏判、错报成功）。 */
                    if (!File.Exists(p) && !Directory.Exists(p)) continue;
                    try { File.Delete(p); }
                    catch { ok = false; }
                }
                return ok;
            }
            catch { return false; }
        }

        public string listKeys()
        {
            var keys = new List<string>();
            foreach (var path in Directory.EnumerateFiles(_dir, "*.json"))
            {
                try
                {
                    var env = ReadValid(path);
                    if (env != null && string.Equals(FileOf(env.Key), path, StringComparison.OrdinalIgnoreCase)) keys.Add(env.Key);
                }
                catch { /* 跳过损坏文件 */ }
            }
            return JsonSerializer.Serialize(keys);
        }
    }
}
