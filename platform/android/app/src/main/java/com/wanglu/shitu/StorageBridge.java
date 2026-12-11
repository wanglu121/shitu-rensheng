package com.wanglu.shitu;

import android.content.Context;
import android.webkit.JavascriptInterface;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;

/**
 * 端侧存储桥接：注入为 window.STNative。
 * 一个存档键 = 一个 JSON 文件；原子写入（.tmp → rename）+ 写前 .bak 备份 + SHA-256 校验和。
 * 依据：方案 v1.5 §3.5.1、Q10（各端独立、不迁移）、Q11（不加密、只做校验和）、N14。
 */
public class StorageBridge {

    private final File dir;
    private static final String TAG_KEY = "key";
    private static final String TAG_VALUE = "value";
    private static final String TAG_CHECKSUM = "checksum";

    public StorageBridge(Context ctx) {
        dir = new File(ctx.getFilesDir(), "saves");
        if (!dir.exists()) dir.mkdirs();
    }

    private static String hash(String s) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] b = md.digest(s.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder();
            for (byte x : b) sb.append(String.format("%02x", x));
            return sb.toString();
        } catch (Exception e) {
            return "";
        }
    }

    private File fileOf(String key) {
        // 存档键均为 st.save.v1.*，仍做一次哈希净化避免路径穿越
        return new File(dir, hash(key).substring(0, 32) + ".json");
    }

    private static String read(File f) throws Exception {
        byte[] buf = new byte[(int) f.length()];
        try (FileInputStream in = new FileInputStream(f)) {
            int off = 0, n;
            while (off < buf.length && (n = in.read(buf, off, buf.length - off)) > 0) off += n;
        }
        return new String(buf, StandardCharsets.UTF_8);
    }

    private static String valueFrom(File f, String key) {
        try {
            JSONObject o = new JSONObject(read(f));
            if (!key.equals(o.optString(TAG_KEY))) return null;
            String v = o.getString(TAG_VALUE);
            return hash(v).equals(o.optString(TAG_CHECKSUM)) ? v : null;
        } catch (Exception ignored) { return null; }
    }

    @JavascriptInterface
    public String getItem(String key) {
        if (key == null) return null;
        File f = fileOf(key);
        for (File candidate : new File[]{f, new File(f.getPath() + ".bak")}) {
            if (!candidate.exists()) continue;
            String v = valueFrom(candidate, key);
            if (v != null) return v;
        }
        return null;
    }

    @JavascriptInterface
    public boolean setItem(String key, String value) {
        if (key == null) return false;
        try {
            File f = fileOf(key);
            // 正式损坏时保留原来的有效备份，不能用坏文件把备份覆盖。
            if (valueFrom(f, key) != null) copy(f, new File(f.getPath() + ".bak"));
            String v = value == null ? "" : value;
            JSONObject o = new JSONObject();
            o.put(TAG_KEY, key);
            o.put(TAG_VALUE, v);
            o.put(TAG_CHECKSUM, hash(v));
            File tmp = new File(f.getPath() + ".tmp");
            try (FileOutputStream out = new FileOutputStream(tmp, false)) {
                out.write(o.toString().getBytes(StandardCharsets.UTF_8));
                out.flush();
                out.getFD().sync();
            }
            // minSdk 26 支持 java.nio；原子替换不先删除正式文件。
            Files.move(tmp.toPath(), f.toPath(), StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean removeItem(String key) {
        if (key == null) return false;
        try {
            File f = fileOf(key);
            // 删除正式 + .bak + .tmp：不残留可恢复旧值，否则 getItem 回退读 .bak 会让「删除失效」。
            boolean ok = true;
            if (f.exists() && !f.delete()) ok = false;
            File bak = new File(f.getPath() + ".bak");
            if (bak.exists() && !bak.delete()) ok = false;
            File tmp = new File(f.getPath() + ".tmp");
            if (tmp.exists() && !tmp.delete()) ok = false;
            return ok;
        } catch (Exception e) {
            return false;
        }
    }

    @JavascriptInterface
    public String listKeys() {
        List<String> keys = new ArrayList<>();
        File[] files = dir.listFiles((d, name) -> name.endsWith(".json"));
        if (files == null) return new JSONArray().toString();
        for (File f : files) {
            try {
                JSONObject o = new JSONObject(read(f));
                String key = o.optString(TAG_KEY, "");
                String v = o.optString(TAG_VALUE, "");
                // 与 Node/Windows 对齐：文件名必须等于 key 的哈希。
                // 否则被改名或复制过来的存档文件会被当成有效 key 返回。
                if (!fileOf(key).getName().equals(f.getName())) continue;
                if (hash(v).equals(o.optString(TAG_CHECKSUM))) keys.add(key);
            } catch (Exception ignored) {
                // 跳过损坏文件
            }
        }
        return new JSONArray(keys).toString();
    }

    private static void copy(File from, File to) throws Exception {
        try (FileInputStream in = new FileInputStream(from);
             FileOutputStream out = new FileOutputStream(to, false)) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        }
    }
}
