package com.wanglu.shitu;

import android.content.Context;
import android.util.Log;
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
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

/**
 * 端侧存储桥接：注入为 window.STNative。
 * 一个存档键 = 一个 JSON 文件；原子写入（.tmp → rename）+ 写前 .bak 备份 + SHA-256 校验和。
 * 依据：方案 v1.5 §3.5.1、Q10（各端独立、不迁移）、Q11（不加密、只做校验和）、N14。
 *
 * 2026-12-20 性能第二轮：写入改异步。setItem/removeItem 只登记 pending 并入队
 * 单线程写队列即返回（返回值=true 表示已接受，不再表示已落盘）；同键多次写入
 * 合并为最新值一次落盘。getItem/listKeys 先读 pending，保证读己之写。
 * MainActivity.onPause/onDestroy 调 flush() 等队列排空，防进程被杀丢档；
 * 页面 pagehide 时 JS 侧也会调 flush()。落盘失败保留 pending，下次写入重试。
 */
public class StorageBridge {

    private final File dir;
    private static final String TAG_KEY = "key";
    private static final String TAG_VALUE = "value";
    private static final String TAG_CHECKSUM = "checksum";
    private static final String TAG = "StorageBridge";
    /** pending 删除墓碑（与真实空串值区分） */
    private static final String TOMBSTONE = "\u0000__removed__";

    private final ExecutorService writer = Executors.newSingleThreadExecutor(r -> {
        Thread t = new Thread(r, "st-save-writer");
        t.setDaemon(true);
        return t;
    });
    /** key -> 待落盘值（TOMBSTONE=待删除）；落盘成功且未被新值覆盖时清除 */
    private final ConcurrentHashMap<String, String> pending = new ConcurrentHashMap<>();
    /** 已在队列中等待落盘的键，避免同键重复入队 */
    private final Set<String> queued = ConcurrentHashMap.newKeySet();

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
        String p = pending.get(key);
        if (p != null) return TOMBSTONE.equals(p) ? null : p;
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
        pending.put(key, value == null ? "" : value);
        enqueue(key);
        return true;
    }

    @JavascriptInterface
    public boolean removeItem(String key) {
        if (key == null) return false;
        pending.put(key, TOMBSTONE);
        enqueue(key);
        /* 删除结果必须如实上报（docs/PROJECT-IMPROVEMENTS.md「Android 删除失败仍返回 true」）：
         * 删除是异步落盘的，等这一次删除任务真正结束后再核对正式档/备份/临时文件
         * 是否都已消失；只入队就返回 true 会把删除失败当成功，存档卡随即被移除。
         * 不用 flush()：删除失败时 pending 墓碑会一直留着，flush 会白等满 5 秒。 */
        CountDownLatch latch = new CountDownLatch(1);
        writer.execute(latch::countDown);
        try {
            latch.await(5, TimeUnit.SECONDS);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return false;
        }
        File f = fileOf(key);
        return !(f.exists() || new File(f.getPath() + ".bak").exists()
            || new File(f.getPath() + ".tmp").exists());
    }

    /** 等待写队列排空（上限 5 秒）。宿主 onPause/onDestroy 与页面 pagehide 时调用。 */
    @JavascriptInterface
    public boolean flush() {
        if (pending.isEmpty()) return true;
        CountDownLatch latch = new CountDownLatch(1);
        writer.execute(latch::countDown);
        try {
            return latch.await(5, TimeUnit.SECONDS) && pending.isEmpty();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return false;
        }
    }

    private void enqueue(String key) {
        if (!queued.add(key)) return; // 已排队：落盘时读 pending 最新值即可
        writer.execute(() -> {
            queued.remove(key);
            String v = pending.get(key);
            if (v == null) return;
            boolean ok = TOMBSTONE.equals(v) ? deleteSync(key) : writeSync(key, v);
            if (ok) {
                // 仅当 pending 仍是刚落盘的值才清除；期间有新写入则保留并再排一轮
                if (!pending.remove(key, v) && pending.containsKey(key)) enqueue(key);
            } else {
                /* 写者线程是单线程池：日志调用本身抛异常会把线程打死，
                 * 后续所有存档写入都排不进来。日志失败不能影响写入链路。 */
                try {
                    Log.w(TAG, "存档落盘失败，保留 pending 待下次写入重试: " + key);
                } catch (Throwable ignored) { }
            }
        });
    }

    private boolean writeSync(String key, String value) {
        try {
            File f = fileOf(key);
            // 正式损坏时保留原来的有效备份，不能用坏文件把备份覆盖。
            if (valueFrom(f, key) != null) copy(f, new File(f.getPath() + ".bak"));
            JSONObject o = new JSONObject();
            o.put(TAG_KEY, key);
            o.put(TAG_VALUE, value);
            o.put(TAG_CHECKSUM, hash(value));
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

    private boolean deleteSync(String key) {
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
        Set<String> keys = new HashSet<>();
        File[] files = dir.listFiles((d, name) -> name.endsWith(".json"));
        if (files != null) {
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
        }
        // 合并 pending：未落盘的新键可见，待删除键不可见
        pending.forEach((k, v) -> {
            if (TOMBSTONE.equals(v)) keys.remove(k); else keys.add(k);
        });
        return new JSONArray(new ArrayList<>(keys)).toString();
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
