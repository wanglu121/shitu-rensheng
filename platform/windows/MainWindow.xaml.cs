using System;
using System.IO;
using System.Windows;
using Microsoft.Web.WebView2.Core;

namespace ShituRensheng.Windows
{
    public partial class MainWindow : Window
    {
        private const string Host = "app.shitu.local";

        public MainWindow()
        {
            InitializeComponent();
            Loaded += async (_, __) => await InitAsync();
        }

        private async System.Threading.Tasks.Task InitAsync()
        {
            try
            {
                await Web.EnsureCoreWebView2Async();

                var assets = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "assets");
                if (!Directory.Exists(assets))
                {
                    MessageBox.Show("未找到随包资源 assets/，请先运行 platform/scripts/sync-assets.js",
                        "仕途人生", MessageBoxButton.OK, MessageBoxImage.Error);
                    return;
                }

                // 用虚拟主机映射代替 file://，避免强顺序脚本与本地文件访问限制（F26）
                Web.CoreWebView2.SetVirtualHostNameToFolderMapping(
                    Host, assets, CoreWebView2HostResourceAccessKind.Allow);

                // 注入端侧存储：JS 垫片会优先使用 hostObjects.sync.STNative
                Web.CoreWebView2.AddHostObjectToScript("STNative", new StorageBridge());

                Web.CoreWebView2.Settings.AreDefaultScriptDialogsEnabled = true;
                Web.CoreWebView2.Navigate("https://" + Host + "/index.html");
            }
            catch (Exception ex)
            {
                MessageBox.Show("初始化失败：" + ex.Message, "仕途人生",
                    MessageBoxButton.OK, MessageBoxImage.Error);
            }
        }
    }
}
