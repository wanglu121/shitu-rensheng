$ErrorActionPreference='Stop'

# .NET 8 SDK 位置：默认 D:\Code\Downloads\dotnet（避开 C 盘），可用 DOTNET_ROOT 覆盖
$dotnet = if ($env:DOTNET_ROOT) { Join-Path $env:DOTNET_ROOT 'dotnet.exe' } else { 'D:\Code\Downloads\dotnet\dotnet.exe' }
if (-not (Test-Path $dotnet)) {
    Write-Error "未找到 .NET 8 SDK：请先安装到 D:\Code\Downloads\dotnet（或设置环境变量 DOTNET_ROOT 指向含 dotnet.exe 的目录）"
    exit 1
}

# PSScriptRoot = <repo>\platform\scripts，仓库根要退两级
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$proj = Join-Path $repoRoot 'platform\windows\ShituRensheng.Windows.csproj'

# 随包资源由 platform/scripts/sync-assets.js 生成（csproj 以 Content 引入 assets\**）。
# 这里先同步一次：漏跑会让包里的规则层停在旧版本，而壳子看起来是新的。
Write-Host "== 同步随包资源 =="
& node (Join-Path $PSScriptRoot 'sync-assets.js')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "== 构建 Windows 宿主 (Release) =="
& $dotnet build $proj -c Release
exit $LASTEXITCODE
