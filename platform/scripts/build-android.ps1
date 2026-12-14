$ErrorPreference='Stop'

# ============================================================================
# Android APK 构建（不再绑定某一台机器的目录）。
# 工具链定位顺序：环境变量 → PATH → 常见安装位置 → 明确报错。
#   ANDROID_HOME / ANDROID_SDK_ROOT  Android SDK 目录
#   JAVA_HOME                        JDK 17+（AGP 9.x 最低要求）
#   Gradle                           gradle-version.txt 指定版本；优先用 wrapper
# ============================================================================

function Resolve-FirstDir([string[]]$candidates) {
  foreach ($c in $candidates) {
    if ($c -and (Test-Path $c)) { return $c }
  }
  return $null
}

# ── Android SDK ──
$androidHome = Resolve-FirstDir @(
  $env:ANDROID_HOME, $env:ANDROID_SDK_ROOT,
  "$env:LOCALAPPDATA\Android\Sdk", "$env:USERPROFILE\AppData\Local\Android\Sdk", 'C:\Android\Sdk')
if (-not $androidHome) {
  Write-Error "未找到 Android SDK：请设置 ANDROID_HOME（或 ANDROID_SDK_ROOT）指向 SDK 目录"
  exit 1
}
$env:ANDROID_HOME = $androidHome
$env:ANDROID_SDK_ROOT = $androidHome

# ── JDK ──
# 双平台：Windows 找 bin\java.exe，Linux/macOS 找 bin/java（pwsh 下 $IsWindows 才有值，5.1 里为 $null）。
$onUnix = ($PSVersionTable.PSVersion.Major -ge 6) -and (-not $IsWindows)
$javaExe = 'java.exe'; if ($onUnix) { $javaExe = 'java' }
$javaHome = $null
if ($env:JAVA_HOME -and (Test-Path (Join-Path $env:JAVA_HOME "bin/$javaExe"))) {
  $javaHome = $env:JAVA_HOME
} else {
  $jc = Get-Command $javaExe -ErrorAction SilentlyContinue
  if ($jc) { $javaHome = (Split-Path (Split-Path $jc.Source -Parent) -Parent) }
  else {
    $javaHome = Resolve-FirstDir @(
      "$env:ProgramFiles\Android\Android Studio\jbr",
      "$env:LOCALAPPDATA\Programs\Android Studio\jbr")
  }
}
if (-not $javaHome) {
  Write-Error "未找到 JDK 17+：请设置 JAVA_HOME，或把 java/java.exe 放入 PATH"
  exit 1
}
$env:JAVA_HOME = $javaHome

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '../..')
$projectDir = Join-Path $repoRoot 'platform/android'

# ── Gradle：wrapper → GRADLE_HOME 等目录下版本号最高 → PATH 上的 gradle(.bat) ──
# 双平台：Windows 用 gradlew.bat/gradle.bat，Unix 用 gradlew/gradle。
$gradleExe = 'gradle.bat'; if ($onUnix) { $gradleExe = 'gradle' }
$wantVersion = (Get-Content (Join-Path $projectDir 'gradle-version.txt') -Raw).Trim()
$wrapper = Join-Path $projectDir $(if ($onUnix) { 'gradlew' } else { 'gradlew.bat' })
$gradleBat = $null
if (Test-Path $wrapper) {
  $gradleBat = $wrapper
} else {
  $roots = @()
  if ($env:GRADLE_HOME) { $roots += $env:GRADLE_HOME }
  if ($onUnix) {
    $roots += @("$env:HOME/.gradle/wrapper/dists", "$env:HOME/gradle", '/opt/gradle')
  } else {
    $roots += @("$env:USERPROFILE\.gradle\wrapper\dists", "$env:USERPROFILE\gradle", 'C:\gradle')
  }
  $cands = @()
  foreach ($r in $roots) {
    if (-not $r -or -not (Test-Path $r)) { continue }
    Get-ChildItem -Path $r -Recurse -Filter $gradleExe -ErrorAction SilentlyContinue | ForEach-Object {
      if ($_.FullName -match 'gradle-(\d+)\.(\d+)\.(\d+)[/\\]bin[/\\]gradle(\.bat)?$') {
        $cands += [PSCustomObject]@{
          Path = $_.FullName
          Key  = [version]::new([int]$Matches[1], [int]$Matches[2], [int]$Matches[3])
        }
      }
    }
  }
  if ($cands.Count) {
    $gradleBat = ($cands | Sort-Object Key -Descending | Select-Object -First 1).Path
    $found = ($cands | Sort-Object Key -Descending | Select-Object -First 1).Key
    if ($found -ne [version]$wantVersion) {
      Write-Host "注意：使用 gradle $found，仓库建议版本为 $wantVersion（platform/android/gradle-version.txt）"
    }
  } else {
    $g = Get-Command $gradleExe -ErrorAction SilentlyContinue
    if ($g) { $gradleBat = $g.Source }
  }
}
if (-not $gradleBat) {
  Write-Error "未找到 Gradle：请安装 $wantVersion 并设置 GRADLE_HOME，或把 gradle 放入 PATH"
  exit 1
}
Write-Host "using gradle: $gradleBat"
Write-Host "using sdk   : $androidHome"
Write-Host "using jdk   : $javaHome"

# 随包资源由 platform/scripts/sync-assets.js 生成（写入 app/src/main/assets）。
# 这里先同步一次：漏跑会让 APK 里的规则层停在旧版本，而壳子看起来是新的。
Write-Host "== 同步随包资源 =="
& node (Join-Path $PSScriptRoot 'sync-assets.js')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "== 构建 Android APK（debug 供调试 + release 供分发）=="
Write-Host "project dir: $projectDir"
# PS 5.1 陷阱：$ErrorActionPreference='Stop' 会把 gradle/javac 输出到 stderr 的
# 弃用警告当终止错误（NativeCommandError）。原生工具以退出码判定成败，
# 调用期间放宽为 Continue，结束后按 $LASTEXITCODE 判定。
$ErrorActionPreference = 'Continue'
& $gradleBat -p $projectDir assembleDebug assembleRelease --no-daemon
$code = $LASTEXITCODE
$ErrorActionPreference = 'Stop'
exit $code
