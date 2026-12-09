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
    public static void main(String[] args) throws Exception {
        File root = new File(args[0]);
        StorageBridge bridge = new StorageBridge(new Context(root));
        String key = "st.save.v1.auto";
        String hash = HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256")
            .digest(key.getBytes(StandardCharsets.UTF_8)));
        File file = new File(root, "saves/" + hash.substring(0, 32) + ".json");
        check(bridge.setItem(key, "甲"), "first write");
        check(bridge.setItem(key, "乙"), "atomic replacement");
        check("乙".equals(new StorageBridge(new Context(root)).getItem(key)), "restart");
        JSONObject env = new JSONObject(Files.readString(file.toPath()));
        check(key.equals(env.getString("key")), "compatible lowercase envelope");
        Files.writeString(file.toPath(), "broken");
        check("甲".equals(bridge.getItem(key)), "backup fallback");
        check(bridge.setItem(key, "丙"), "save after corruption");
        Files.writeString(file.toPath(), "broken again");
        check("甲".equals(bridge.getItem(key)), "healthy backup retained");
        check(bridge.removeItem(key), "delete formal/backup/temp");
        check(bridge.getItem(key) == null, "delete survives restart");
        // 删除被一个非空目录阻止时，真实 File.delete 返回 false，宿主也必须返回 false。
        check(file.mkdir(), "create blocking directory");
        Files.writeString(new File(file, "child").toPath(), "blocked");
        check(!bridge.removeItem(key), "delete failure propagation");
        check(file.exists(), "failed delete retains data");
        System.out.println(checks + "/" + checks + " PASS: actual Android StorageBridge JVM");
    }
}
