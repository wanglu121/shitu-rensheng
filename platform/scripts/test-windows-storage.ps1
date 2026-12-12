$ErrorActionPreference='Stop'

# Windows 端侧存档契约测试：编译真实 StorageBridge.cs 并逐条跑契约。
# 与 Node 参考实现（platform/tests/file-storage-backend.test.js）、
# Android JVM 版（platform/tests/native/StorageBridgeTest.java）同口径。
# 需要 .NET 8 SDK。

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$proj = Join-Path $repoRoot 'platform\windows\tests\StorageBridgeContract\StorageBridgeContract.csproj'

$dotnet = $null
if ($env:DOTNET_ROOT -and (Test-Path (Join-Path $env:DOTNET_ROOT 'dotnet.exe'))) {
  $dotnet = Join-Path $env:DOTNET_ROOT 'dotnet.exe'
} else {
  $c = Get-Command 'dotnet.exe' -ErrorAction SilentlyContinue
  if ($c) { $dotnet = $c.Source }
  elseif (Test-Path 'C:\Program Files\dotnet\dotnet.exe') { $dotnet = 'C:\Program Files\dotnet\dotnet.exe' }
}
if (-not $dotnet) {
  Write-Error '未找到 .NET 8 SDK：请安装后确保 dotnet 在 PATH，或设置 DOTNET_ROOT'
  exit 1
}

Write-Host '== 构建并运行 Windows 存档契约测试 =='
& $dotnet run --project $proj -c Release
exit $LASTEXITCODE
