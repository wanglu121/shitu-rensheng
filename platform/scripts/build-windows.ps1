$ErrorPreference='Stop'

# ============================================================================
# Windows 宿主构建（不再绑定某一台机器的 D:\Code\Downloads\dotnet）。
# .NET 8 SDK 定位顺序：DOTNET_ROOT → PATH 上的 dotnet.exe → 常见安装位置。
# ============================================================================
$dotnet = $null
if ($env:DOTNET_ROOT -and (Test-Path (Join-Path $env:DOTNET_ROOT 'dotnet.exe'))) {
  $dotnet = Join-Path $env:DOTNET_ROOT 'dotnet.exe'
} else {
  $dc = Get-Command 'dotnet.exe' -ErrorAction SilentlyContinue
  if ($dc) { $dotnet = $dc.Source }
  elseif (Test-Path 'C:\Program Files\dotnet\dotnet.exe') { $dotnet = 'C:\Program Files\dotnet\dotnet.exe' }
}
if (-not $dotnet) {
  Write-Error "未找到 .NET 8 SDK：请安装后确保 dotnet 在 PATH，或设置 DOTNET_ROOT 指向含 dotnet.exe 的目录"
  exit 1
}

# 软校验：确认装了 8.x SDK（AGP/目标框架要求 net8.0-windows）
$sdks = & $dotnet --list-sdks 2>$null
if ($sdks -and -not ($sdks | Select-String -Pattern '^8\.')) {
  Write-Host "注意：未检测到 .NET 8.x SDK。当前已安装："
  $sdks | ForEach-Object { Write-Host "  $_" }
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
