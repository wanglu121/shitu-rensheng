using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace ShituRensheng.Windows;

/// <summary>
/// 端侧存档契约测试（C# 侧）。与 platform/tests/file-storage-backend.test.js（Node 参考实现）
/// 和 platform/tests/native/StorageBridgeTest.java（Android JVM）同口径：
///   ① 写/读/删/listKeys
///   ② 校验和损坏 → 回退 .bak
///   ③ 正式与 .bak 都损坏 → 返回 null（不抛异常）
///   ④ 崩溃残留 .tmp 不污染读取与列表
///   ⑤ removeItem 彻底删除（不残留 .bak/.tmp）
///   ⑥ 文件名与 key 哈希不一致的存档不得进入 listKeys
///   ⑦ 删除被非空目录阻挡 → 返回 false 且数据保留
///   ⑧ Windows 既有文件格式：大写十六进制文件名 + PascalCase 信封（兼容老存档）
/// 退出码：0 全过；非 0 有断言失败。
/// </summary>
internal static class Program
{
    private static int _checks;

    private static void Check(bool ok, string message)
    {
        if (!ok) throw new Exception("断言失败：" + message);
        _checks++;
    }

    private static string Sha256(string s)
    {
        var bytes = SHA256.HashData(Encoding.UTF8.GetBytes(s));
        return Convert.ToHexString(bytes).ToLowerInvariant();
    }

    /* 每个检查独立子目录：互不干扰，listKeys 的计数才准 */
    private static string Sub(string root, string name)
    {
        var d = Path.Combine(root, name);
        Directory.CreateDirectory(d);
        return d;
    }

    private static int Main(string[] args)
    {
        var root = args.Length > 0
            ? args[0]
            : Path.Combine(Path.GetTempPath(), "shitu-storage-contract-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        try
        {
            BasicWriteReadDelete(root);
            CorruptFallsBackToBak(root);
            BothCorruptReturnsNull(root);
            TempResidueIgnored(root);
            RemoveIsComplete(root);
            MismatchedFileNameExcluded(root);
            DeleteFailurePropagates(root);
            WindowsLegacyFormat(root);
            Console.WriteLine(_checks + "/" + _checks + " PASS: Windows StorageBridge 契约");
            return 0;
        }
        catch (Exception e)
        {
            Console.Error.WriteLine(e.Message);
            return 1;
        }
        finally
        {
            try { Directory.Delete(root, true); } catch { }
        }
    }

    private static StorageBridge NewBridge(string dir) => new StorageBridge(dir);

    private static string FileOf(string dir, string key)
    {
        return Path.Combine(dir, Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(key))).Substring(0, 32) + ".json");
    }

    private static void BasicWriteReadDelete(string root)
    {
        var dir = Sub(root, "basic");
        var b = NewBridge(dir);
        Check(b.setItem("k", "v"), "首次写入应成功");
        Check(b.getItem("k") == "v", "读回应一致");
        Check(b.setItem("k2", "v2"), "第二次写入应成功");
        var keys = JsonSerializer.Deserialize<List<string>>(b.listKeys());
        Check(keys != null && keys.Count == 2 && keys.Contains("k") && keys.Contains("k2"), "listKeys 应列出两个键");
        Check(b.removeItem("k"), "删除应成功");
        Check(b.getItem("k") == null, "删除后读回应为 null");
        keys = JsonSerializer.Deserialize<List<string>>(b.listKeys());
        Check(keys != null && keys.Count == 1 && keys[0] == "k2", "删除后 listKeys 只剩一个键");
    }

    private static void CorruptFallsBackToBak(string root)
    {
        var dir = Sub(root, "bak");
        var b = NewBridge(dir);
        b.setItem("c", "v1");
        b.setItem("c", "v2");   // .bak 现在是 v1
        File.WriteAllText(FileOf(dir, "c"), "{\"key\":\"c\",\"value\":\"CORRUPT\",\"checksum\":\"deadbeef\"}");
        Check(b.getItem("c") == "v1", "正式损坏应回退到 .bak 的值");
    }

    private static void BothCorruptReturnsNull(string root)
    {
        var dir = Sub(root, "bothbad");
        var b = NewBridge(dir);
        b.setItem("d", "v1");
        b.setItem("d", "v2");
        File.WriteAllText(FileOf(dir, "d"), "garbage");
        File.WriteAllText(FileOf(dir, "d") + ".bak", "garbage");
        Check(b.getItem("d") == null, "正式与 .bak 都损坏应返回 null");
    }

    private static void TempResidueIgnored(string root)
    {
        var dir = Sub(root, "tmp");
        var b = NewBridge(dir);
        b.setItem("t", "v");
        File.WriteAllText(FileOf(dir, "t") + ".tmp", "{broken");
        Check(b.getItem("t") == "v", "应读正式文件，忽略 .tmp");
        var keys = JsonSerializer.Deserialize<List<string>>(b.listKeys());
        Check(keys != null && keys.Count == 1 && keys.Contains("t"), ".tmp 不应进入列表");
    }

    private static void RemoveIsComplete(string root)
    {
        var dir = Sub(root, "rm");
        var b = NewBridge(dir);
        b.setItem("r", "v");
        b.setItem("r", "v2");
        b.removeItem("r");
        Check(b.getItem("r") == null, "删除后读回应为 null");
        Check(!File.Exists(FileOf(dir, "r")), "正式文件应被删");
        Check(!File.Exists(FileOf(dir, "r") + ".bak"), ".bak 不应残留（否则删除失效）");
        Check(!File.Exists(FileOf(dir, "r") + ".tmp"), ".tmp 不应残留");
    }

    private static void MismatchedFileNameExcluded(string root)
    {
        var dir = Sub(root, "mismatch");
        var b = NewBridge(dir);
        b.setItem("m", "v");
        var odd = Path.Combine(dir, "0000000000000000000000000000dead.json");
        File.WriteAllText(odd, "{\"Key\":\"m.ghost\",\"Value\":\"x\",\"Checksum\":\"" + Sha256("x") + "\"}");
        var keys = JsonSerializer.Deserialize<List<string>>(b.listKeys());
        Check(keys != null && !keys.Contains("m.ghost"), "文件名与 key 哈希不一致的存档不得进入 listKeys");
        Check(keys != null && keys.Contains("m"), "正常存档仍应在列表里");
    }

    private static void DeleteFailurePropagates(string root)
    {
        var dir = Sub(root, "delfail");
        var b = NewBridge(dir);
        b.setItem("x", "v");
        var f = FileOf(dir, "x");
        File.Delete(f);
        Directory.CreateDirectory(f);
        File.WriteAllText(Path.Combine(f, "child"), "blocked");
        Check(!b.removeItem("x"), "删除被非空目录阻挡时应返回 false");
        Check(Directory.Exists(f), "删除失败时数据应保留");
    }

    private static void WindowsLegacyFormat(string root)
    {
        var dir = Sub(root, "legacy");
        var b = NewBridge(dir);
        const string key = "st.save.v1.auto";
        const string val = "{\"v\":1}";
        b.setItem(key, val);
        var expect = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(key))).Substring(0, 32) + ".json";
        Check(Path.GetFileName(FileOf(dir, key)) == expect, "Windows 文件名应为大写十六进制（前 32 位）+ .json");
        var json = File.ReadAllText(FileOf(dir, key));
        using var doc = JsonDocument.Parse(json);
        Check(doc.RootElement.TryGetProperty("Key", out _), "信封字段应为 PascalCase：Key");
        Check(doc.RootElement.TryGetProperty("Value", out _), "信封字段应为 PascalCase：Value");
        Check(doc.RootElement.TryGetProperty("Checksum", out _), "信封字段应为 PascalCase：Checksum");
        Check(doc.RootElement.GetProperty("Checksum").GetString() == Sha256(val), "checksum 应为 sha256(value)");
    }
}
