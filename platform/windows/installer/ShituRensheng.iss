; 仕途人生 · Windows 安装器（Inno Setup 6）
; 由 platform/scripts/build-installer.ps1 调用，版本号与产物目录经 /D 传入：
;   ISCC /DAppVersion=0.75 /DAppVersionCode=17 /DSourceDir=<...> ShituRensheng.iss
; 不打包 WebView2 浏览器运行时（系统提供），只随包带 WebView2Loader.dll。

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

[Languages]
Name: "chinese"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "创建桌面快捷方式"; GroupDescription: "附加任务:"

[Files]
Source: "{#SourceDir}\{#AppExeName}"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceDir}\WebView2Loader.dll"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceDir}\*.dll"; DestDir: "{app}"; Flags: ignoreversion skipifsourcedoesntexist
Source: "{#SourceDir}\assets\*"; DestDir: "{app}\assets"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#AppName}"; Filename: "{app}\{#AppExeName}"
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#AppExeName}"; Description: "立即运行 {#AppName}"; Flags: nowait postinstall skipifsilent
