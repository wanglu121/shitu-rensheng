package com.wanglu.shitu;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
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

    /** 与 ui.css 的 --paper 一致，避免安全区露出窗口默认黑/白底 */
    private static final int PAPER = 0xFFF8F6F1;

    private WebView web;
    private long lastBackAt = 0L;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        web.setBackgroundColor(PAPER);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setMediaPlaybackRequiresUserGesture(true);
        // 跟随系统字体/无障碍缩放由 WebSettings 默认处理；Q18 的小屏适配在 CSS 侧

        // 仅加载随包 assets，无远程内容，故 addJavascriptInterface 的攻击面可控
        web.addJavascriptInterface(new StorageBridge(this), "STNative");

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
        root.setBackgroundColor(PAPER);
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

        web.loadUrl("file:///android_asset/index.html");
    }

    /** 透明系统栏 + 深色图标（页面是宣纸浅底，浅色图标会看不见）。 */
    private void applySystemBars() {
        Window w = getWindow();
        w.setBackgroundDrawable(new ColorDrawable(PAPER));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            w.setDecorFitsSystemWindows(false);
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(mask, mask);
            }
        } else {
            w.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        }
        w.setStatusBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            w.setNavigationBarColor(Color.TRANSPARENT);
        }
    }

    @Override
    public void onBackPressed() {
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
        // 存档由 save.js 在每次 step 后同步写入 STNative，无需额外 flush；
        // 此处仅保留生命周期钩子，M3 阶段按需接入前后台自动存档。
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
