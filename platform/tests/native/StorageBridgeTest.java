import android.content.Context;
import com.wanglu.shitu.StorageBridge;
import java.io.File;
import java.nio.file.Files;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;
import org.json.JSONObject;

/** 编译实际 Android StorageBridge；Context/注解为 JVM 桩，JSON 为真实解析库。 */
public final class StorageBridgeTest {
    private static int checks = 0;
    private static void check(boolean value, String message) {
        if (!value) throw new AssertionError(message);
        checks++;
    }

    private static String sha(String s) throws Exception {
        return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256")
            .digest(s.getBytes(StandardCharsets.UTF_8)));
    }

    private static String fileNameOf(String key) throws Exception {
        return sha(key).substring(0, 32) + ".json";
    }

    public static void main(String[] args) throws Exception {
        File root = new File(args[0]);
        StorageBridge bridge = new StorageBridge(new Context(root));
        String key = "st.save.v1.auto";
        File file = new File(root, "saves/" + fileNameOf(key));
        check(bridge.setItem(key, "甲"), "first write");
        bridge.flush();   /* setItem 是异步落盘：断言磁盘状态前必须等写队列排空 */
        check(bridge.setItem(key, "乙"), "atomic replacement");
        bridge.flush();
        check("乙".equals(new StorageBridge(new Context(root)).getItem(key)), "restart");
        JSONObject env = new JSONObject(Files.readString(file.toPath()));
        check(key.equals(env.getString("key")), "compatible lowercase envelope");
        Files.writeString(file.toPath(), "broken");
        check("甲".equals(bridge.getItem(key)), "backup fallback");
        check(bridge.setItem(key, "丙"), "save after corruption");
        bridge.flush();
        Files.writeString(file.toPath(), "broken again");
        check("甲".equals(bridge.getItem(key)), "healthy backup retained");
        check(bridge.removeItem(key), "delete formal/backup/temp");
        check(bridge.getItem(key) == null, "delete survives restart");

        /* ---- listKeys：只列出校验通过、且文件名与 key 哈希一致的文件 ---- */
        String key2 = "st.save.v1.slot.0";
        check(bridge.setItem(key2, "丁"), "second key write");
        bridge.flush();
        String listed = bridge.listKeys();
        check(listed.contains(key2), "listKeys contains written key");
        check(!listed.contains(key), "deleted key not listed");
        // 文件名与 key 哈希不一致（被改名或复制而来）的文件不得进入列表
        File renamed = new File(root, "saves/0000000000000000000000000000dead.json");
        Files.writeString(renamed.toPath(),
            "{\"key\":\"st.save.v1.ghost\",\"value\":\"x\",\"checksum\":\"" + sha("x") + "\"}");
        check(!bridge.listKeys().contains("st.save.v1.ghost"), "mismatched filename excluded");
        check(bridge.listKeys().contains(key2), "valid key still listed");
        // 校验和损坏的文件不得进入列表
        File corrupt = new File(root, "saves/" + fileNameOf("st.save.v1.bad"));
        Files.writeString(corrupt.toPath(),
            "{\"key\":\"st.save.v1.bad\",\"value\":\"y\",\"checksum\":\"deadbeef\"}");
        check(!bridge.listKeys().contains("st.save.v1.bad"), "corrupt file excluded");

        // 删除被一个非空目录阻止时，真实 File.delete 返回 false，宿主也必须返回 false。
        check(file.mkdir(), "create blocking directory");
        Files.writeString(new File(file, "child").toPath(), "blocked");
        check(!bridge.removeItem(key), "delete failure propagation");
        check(file.exists(), "failed delete retains data");
        System.out.println(checks + "/" + checks + " PASS: actual Android StorageBridge JVM");
    }
}
