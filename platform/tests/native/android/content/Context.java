package android.content;
import java.io.File;
/** JVM 测试仅替代 Android 提供的应用目录，不模拟存储算法。 */
public final class Context {
    private final File files;
    public Context(File files) { this.files = files; }
    public File getFilesDir() { return files; }
}
