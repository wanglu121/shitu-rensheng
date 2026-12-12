; 仕途人生 · Windows 安装器（Inno Setup 6.1+）
; 由 platform/scripts/build-installer.ps1 调用，版本号与产物目录经 /D 传入：
;   ISCC /DAppVersion=0.75 /DAppVersionCode=17 /DSourceDir=<...> ShituRensheng.iss
; 不打包 WebView2 浏览器运行时与 .NET 运行时（系统提供），安装前会检测并提示。
; 存档在 %LOCALAPPDATA%\ShituRensheng\saves，不在安装目录，升级不丢档。

#ifndef AppVersion
  #define AppVersion "0.0.0"
#endif
#ifndef AppVersionCode
  #define AppVersionCode "0"
#endif
#ifndef SourceDir
  #define SourceDir "..\bin\Release\net8.0-windows"
#endif
#ifndef OutputDir
  #define OutputDir "output"
#endif

#define AppName "仕途人生"
#define AppExeName "仕途人生.exe"

[Setup]
AppId={{8F2B1C64-6E3A-4C55-9B7D-1C2E3A4B5D60}
AppName={#AppName}
AppVersion={#AppVersion}
AppVerName={#AppName} {#AppVersion}
VersionInfoVersion={#AppVersion}
VersionInfoProductVersion={#AppVersion}
DefaultDirName={autopf}\仕途人生
DefaultGroupName={#AppName}
OutputDir={#OutputDir}
OutputBaseFilename=仕途人生-{#AppVersion}-setup
Compression=lzma2/max
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayIcon={app}\{#AppExeName}
ChangesEnvironment=no
DisableProgramGroupPage=yes
; 游戏开着时 exe 被占用会替换失败：关掉再替换（需要 Inno Setup 6.1+）
CloseApplications=yes

[Languages]
Name: "chinese"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "创建桌面快捷方式"; GroupDescription: "附加任务:"

[Files]
Source: "{#SourceDir}\{#AppExeName}"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceDir}\WebView2Loader.dll"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceDir}\*.dll"; DestDir: "{app}"; Flags: ignoreversion skipifsourcedoesntexist
; 框架依赖应用的启动配置：缺 runtimeconfig.json/deps.json 则宿主找不到目标框架，装了 .NET 也起不来
Source: "{#SourceDir}\*.json"; DestDir: "{app}"; Flags: ignoreversion skipifsourcedoesntexist
Source: "{#SourceDir}\assets\*"; DestDir: "{app}\assets"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#AppName}"; Filename: "{app}\{#AppExeName}"
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#AppExeName}"; Description: "立即运行 {#AppName}"; Flags: nowait postinstall skipifsilent

[Code]
const
  // .NET 8 注册表键：新版安装器写 sharedhost（实测 Version=8.0.x），旧版写 8.0.0
  DotNet8KeyShared = 'SOFTWARE\dotnet\Setup\InstalledVersions\x64\sharedhost';
  DotNet8KeyLegacy = 'SOFTWARE\dotnet\Setup\InstalledVersions\x64\8.0.0';
  // Edge WebView2 运行时：EdgeUpdate\Clients 下固定 GUID 的 pv 值
  EdgeClientsKey = 'SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}';
  EdgeClientsKeyWow = 'SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}';
  WebView2Url = 'https://developer.microsoft.com/microsoft-edge/webview2/#download-section';
  DotNet8Url = 'https://dotnet.microsoft.com/download/dotnet/8.0';

function HasDotNet8: Boolean;
var
  Ver: String;
begin
  // 兼容两种写入位置：新装 .NET 8 在 sharedhost\Version，旧版在 8.0.0\Version
  Result := RegQueryStringValue(HKLM, DotNet8KeyShared, 'Version', Ver) or
            RegQueryStringValue(HKLM, DotNet8KeyLegacy, 'Version', Ver);
  // 再兜底：注册表缺失但磁盘上有运行时目录（便携安装/精简版）
  if not Result then
    Result := DirExists('C:\Program Files\dotnet\shared\Microsoft.NETCore.App') or
              DirExists('C:\Program Files (x86)\dotnet\shared\Microsoft.NETCore.App');
end;

function HasWebView2: Boolean;
var
  Ver: String;
begin
  Result := RegQueryStringValue(HKLM, EdgeClientsKey, 'pv', Ver) or
            RegQueryStringValue(HKLM, EdgeClientsKeyWow, 'pv', Ver) or
            RegQueryStringValue(HKCU, EdgeClientsKey, 'pv', Ver);
end;

procedure OpenUrl(const Url: String);
var
  ErrorCode: Integer;
begin
  ShellExec('open', Url, '', '', SW_SHOWNORMAL, ewNoWait, ErrorCode);
end;

procedure CheckPrerequisites;
var
  HaveNet: Boolean;
  HaveWv: Boolean;
  Msg: String;
begin
  HaveNet := HasDotNet8;
  HaveWv := HasWebView2;
  if HaveNet and HaveWv then
  begin
    Log('前置检查通过：.NET 8 与 WebView2 均已安装');
    exit;
  end;

  Msg := '检测到以下运行时尚未安装：';
  if not HaveNet then
    Msg := Msg + #13#10 + '· .NET 8 Desktop Runtime（没装则程序无法启动）';
  if not HaveWv then
    Msg := Msg + #13#10 + '· Edge WebView2 运行时（没装则窗口无法显示）';
  Msg := Msg + #13#10#13#10 + '装上之后，程序仍需要这两个运行时才能启动。现在打开官方下载页吗？';

  if MsgBox(Msg, mbConfirmation, MB_YESNO) = IDYES then
  begin
    if not HaveNet then OpenUrl(DotNet8Url);
    if not HaveWv then OpenUrl(WebView2Url);
  end;
end;

function InitializeSetup(): Boolean;
begin
  Result := True;
  CheckPrerequisites;
end;
