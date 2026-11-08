package com.wanglu.shitu;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;

/**
 * Android 宿主：单 WebView 承载随包静态资源。
 * 依据：方案 v1.5 §3.5.1（Q13）、Q14（过渡期试玩）、Q18（各端交互最适）。
 * 存档通过 addJavascriptInterface 注入 STNative，由 platform/shared/storage-bridge.js 接管 localStorage。
 */
public class MainActivity extends Activity {

    private WebView web;
    private long lastBackAt = 0L;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        setContentView(web);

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

        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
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
