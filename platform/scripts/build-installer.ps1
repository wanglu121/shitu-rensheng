$ErrorPreference='Stop'

# ============================================================================
# Windows 安装器构建（Inno Setup 6）。
# 流程：同步资源 → dotnet build → ISCC 打包安装器。
# 版本号取自唯一真源 version.json，不在这里手写。
# ============================================================================

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$iss = Join-Path $repoRoot 'platform\windows\installer\ShituRensheng.iss'

# 版本号单一真源
$verFile = Join-Path $repoRoot 'version.json'
if (-not (Test-Path $verFile)) {
  Write-Error "找不到版本真源 $verFile"
  exit 1
}
$ver = Get-Content $verFile -Raw -Encoding UTF8 | ConvertFrom-Json

# 找 ISCC.exe：PATH → 常见安装位置
$iscc = $null
$cmd = Get-Command 'ISCC.exe' -ErrorAction SilentlyContinue
if ($cmd) { $iscc = $cmd.Source }
else {
  foreach ($c in @(
      "$env:ProgramFiles(x86)\Inno Setup 6\ISCC.exe",
      "$env:ProgramFiles\Inno Setup 6\ISCC.exe",
      "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe")) {
    if ($c -and (Test-Path $c)) { $iscc = $c; break }
  }
}
if (-not $iscc) {
  Write-Error "未找到 Inno Setup 6 的 ISCC.exe：请安装 Inno Setup 6，或把 ISCC.exe 所在目录加入 PATH"
  exit 1
}

# 先出包
& (Join-Path $PSScriptRoot 'build-windows.ps1')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$sourceDir = Join-Path $repoRoot 'platform\windows\bin\Release\net8.0-windows'
if (-not (Test-Path (Join-Path $sourceDir '仕途人生.exe'))) {
  Write-Error "未找到构建产物 仕途人生.exe（$sourceDir）"
  exit 1
}

Write-Host "== 打包安装器 =="
& $iscc "/DAppVersion=$($ver.version)" "/DAppVersionCode=$($ver.versionCode)" "/DSourceDir=$sourceDir" $iss
exit $LASTEXITCODE
