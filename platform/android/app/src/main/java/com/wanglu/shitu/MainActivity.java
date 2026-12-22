package com.wanglu.shitu;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

/**
 * Android 宿主：单 WebView 承载随包静态资源。
 * 依据：方案 v1.5 §3.5.1（Q13）、Q14（过渡期试玩）、Q18（各端交互最适）。
 * 存档通过 addJavascriptInterface 注入 STNative，由 platform/shared/storage-bridge.js 接管 localStorage。
 *
 * 2026-11-08（Q18 移动端试玩）：补 edge-to-edge 安全区。targetSdk 37 起系统强制
 * 全屏绘制，不再自动避让状态栏/导航栏；由宿主统一处理安全区，
 * 并消耗已处理的系统栏 inset，避免 WebView 再次留白。
 */
public class MainActivity extends Activity {

    /** A版底色（与 app.css --paper 一致：浅色白、深色近黑）。
     * WebView/根容器必须不透明：透明底在滚动/弹窗合成时旧帧透出，
     * 即真机重影根因（2026-12-21）。 */
    private static final int PAPER_LIGHT = 0xFFFFFFFF;
    private static final int PAPER_DARK = 0xFF111111;

    private WebView web;
    private StorageBridge storage;
    private long lastBackAt = 0L;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // 渲染层（2026-12-21 重影根治）：显式开窗口硬件加速（manifest 未关，
        // 此处写死防主题/清单变更时悄悄退回软件绘制）；关窗口动画，
        // 避免进出场动画帧与 WebView 首帧叠影。
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        getWindow().setWindowAnimations(0);

        int paper = (getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES
                ? PAPER_DARK : PAPER_LIGHT;
        web = new WebView(this);
        web.setBackgroundColor(paper);
        // 不给 WebView/root setLayerType(HARDWARE)：WebView 自带合成器，
        // 外加一层整屏离屏缓冲只会多一份可残留的旧帧。硬件加速走窗口标志即可。
        // overscroll 辉光是额外绘制层，滚动到边/弹窗关闭时易留痕，一律关。
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        // 原生滚动条与页面内滚动条重复且单独重绘，关（页面已隐藏滚动条）。
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        // 页面自带深色主题（prefers-color-scheme）：关系统强制深色/算法变暗，
        // 防双重反色 + 变暗滤镜层重绘（forceDark 是整层滤镜，重影嫌疑项）。
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            web.setForceDarkAllowed(false);
        }

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        // 随包 assets 随 APK 版本更新，允许缓存/字节码缓存：
        // LOAD_NO_CACHE 会让每次启动重读重解析约39MB脚本，旗舰机也迟滞
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        // 让 index.html 的 viewport meta（width=device-width, initial-scale=1,
        // viewport-fit=cover）生效；overview 兜底：内容宽于可视宽时整页缩放
        // 贴合，不右切（2026-12-22 真机布局宽约可视 1.22 倍、右侧出屏）。
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setMediaPlaybackRequiresUserGesture(true);
        // 系统大字号封顶 115%（2026-12-22 wang 定：不能太大）：
        // WebView 默认按系统 fontScale 全量缩放，大字号档会把固定版式
        // 撑溢出；封顶后仍比标准档大一号，但不破一屏布局。封顶内
        // （如 1.15 档）必须真响应，125/150 档只到 115（外部报告 P2-4）。
        applyTextZoom(getResources().getConfiguration().fontScale);
        // 固定版式游戏：关缩放，防捏合缩放的合成层缩放残留与误触放大。
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            s.setAlgorithmicDarkeningAllowed(false);
        }

        // 仅加载随包 assets，无远程内容，故 addJavascriptInterface 的攻击面可控
        storage = new StorageBridge(this);
        web.addJavascriptInterface(storage, "STNative");

        // 外链一律交给系统浏览器。没有 WebViewClient 时外链会在 WebView 内打开，
        // 而返回键是「双击退出」逻辑，玩家会被困在网页里出不来。
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String scheme = url == null ? null : url.getScheme();
                if (scheme == null || "file".equals(scheme) || "data".equals(scheme)
                        || "about".equals(scheme) || "javascript".equals(scheme)) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (Exception ignored) {
                    // 没有可用的外部处理器时，留在应用内
                }
                return true;
            }
        });

        // 用一层容器吃 insets，WebView 保持 full-bleed：页面的 position:fixed
        // 底部操作条因此落在安全区之内，不会被手势导航条压住。
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(paper);
        root.setOverScrollMode(View.OVER_SCROLL_NEVER);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            root.setForceDarkAllowed(false);
        }
        getWindow().setBackgroundDrawable(new ColorDrawable(paper));
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                int left, top, right, bottom;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    android.graphics.Insets b = insets.getInsets(
                            WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                    left = b.left;
                    top = b.top;
                    right = b.right;
                    bottom = b.bottom;
                } else {
                    left = insets.getSystemWindowInsetLeft();
                    top = insets.getSystemWindowInsetTop();
                    right = insets.getSystemWindowInsetRight();
                    bottom = insets.getSystemWindowInsetBottom();
                }
                if (v.getPaddingLeft() != left || v.getPaddingTop() != top
                        || v.getPaddingRight() != right || v.getPaddingBottom() != bottom) {
                    v.setPadding(left, top, right, bottom);
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    int handled = WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout();
                    // 只消耗已避让的系统栏和刘海；输入法 inset 仍传给 WebView。
                    return new WindowInsets.Builder(insets)
                            .setInsets(handled, android.graphics.Insets.NONE)
                            .setInsetsIgnoringVisibility(handled, android.graphics.Insets.NONE)
                            .setDisplayCutout(null)
                            .build();
                }
                WindowInsets remaining = insets.consumeSystemWindowInsets();
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    remaining = remaining.consumeDisplayCutout();
                }
                return remaining;
            }
        });
        setContentView(root);

        // 必须在 setContentView 之后：此前 decor view 尚未建立，
        // Window.getInsetsController() 在 API 37 上会返回 null 并抛 NPE（真机闪退根因）。
        applySystemBars();
        root.requestApplyInsets();

        // file:// assets 无 HTTP 缓存头，LOAD_DEFAULT 下覆盖升级可能继续吃
        // 旧 CSS/JS（改了 UI 真机却还是旧版的嫌疑项之一）。versionCode 一变
        // 清一次 WebView 缓存，同版本内仍享缓存；clearCache 不动存档
        // （存档走 StorageBridge 原生目录）。
        try {
            long vc = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? getPackageManager().getPackageInfo(getPackageName(), 0).getLongVersionCode()
                    : getPackageManager().getPackageInfo(getPackageName(), 0).versionCode;
            SharedPreferences sp = getSharedPreferences("host", MODE_PRIVATE);
            if (sp.getLong("webCacheVersion", -1L) != vc) {
                web.clearCache(true);
                sp.edit().putLong("webCacheVersion", vc).apply();
            }
        } catch (Exception ignored) {
            // 取不到版本号时不阻断启动，退回 LOAD_DEFAULT 行为
        }

        web.loadUrl("file:///android_asset/index.html");
    }

    /** 系统字号 → WebView textZoom，封顶 115%。页面 CSS 不再写
     * -webkit-text-size-adjust:100% 压制它（app.css body 注释）。 */
    private void applyTextZoom(float fontScale) {
        if (web == null) return;
        web.getSettings().setTextZoom(Math.min(115, Math.round(fontScale * 100)));
    }

    /** 运行中改系统字号：manifest 已把 fontScale 列入 configChanges，
     * Activity 不重建（不丢 WebView 状态），这里重读并封顶应用。 */
    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyTextZoom(newConfig.fontScale);
    }

    /** 状态栏/导航栏使用默认系统外观（浅色模式深色文字、深色模式浅色文字），
     * 与页面白/近黑底色不冲突；避免人为染色导致不同模式下不适。 */
    private void applySystemBars() {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            w.setDecorFitsSystemWindows(false);
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                // 不人为染色，让系统依据当前主题（浅/深）自动选择文字色
                c.setSystemBarsAppearance(0, 0);
            }
        } else {
            w.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        }
        // 保持状态栏/导航栏默认，不染色，避免与 M3 皮肤冲突
        w.setStatusBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            w.setNavigationBarColor(Color.TRANSPARENT);
        }
    }

    @Override
    public void onBackPressed() {
        // 先关最顶层弹窗（事项详情/择岗/审查等），JS 返回是否消费了这次返回
        if (web != null) {
            web.evaluateJavascript(
                "(window.ST&&ST.view&&ST.view.closeTopSheet&&ST.view.closeTopSheet())?'1':'0'",
                value -> { if (!"\"1\"".equals(value)) backExit(); });
            return;
        }
        backExit();
    }

    private void backExit() {
        // 有历史可退时先退历史，避免外部网页打开后被「双击退出」逻辑困住
        if (web != null && web.canGoBack()) { web.goBack(); return; }
        // Q18：Android 返回键不直接退出，双按确认，避免误触丢掉未落盘的界面状态
        long now = System.currentTimeMillis();
        if (now - lastBackAt < 2000) {
            super.onBackPressed();
        } else {
            lastBackAt = now;
            Toast.makeText(this, "再按一次返回键退出", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        // 存档写入已异步化（StorageBridge 写队列）：进后台前等队列排空，
        // 防进程被系统回收时丢掉未落盘的存档。
        if (storage != null) storage.flush();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) {
            web.onResume();
            // 回前台强制整面失效重绘，清掉后台期间可能残留的旧帧。
            web.invalidate();
        }
    }

    @Override
    protected void onDestroy() {
        if (storage != null) storage.flush();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
