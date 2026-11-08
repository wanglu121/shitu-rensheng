$ErrorActionPreference='Stop'

# 工具链位置（本机约定：全部装在 D 盘，避开 C 盘；均可用环境变量覆盖）
$androidHome = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { 'D:\Code\Downloads\sdk' }
$javaHome    = if ($env:JAVA_HOME)    { $env:JAVA_HOME }    else { 'D:\Code\IDE\AndroidStudio\jbr' }   # AS 自带 JBR (JDK 25)
$gradleRoot  = if ($env:GRADLE_HOME)  { $env:GRADLE_HOME }  else { 'D:\Code\Downloads\gradle' }

$env:ANDROID_HOME = $androidHome
$env:JAVA_HOME = $javaHome

# 在 GRADLE_HOME 下选择语义版本号最高的 gradle 安装（避免误选旧的 9.0.0/9.1.0）
$gradleBat = $null
$candidates = Get-ChildItem -Path $gradleRoot -Recurse -Filter gradle.bat -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -match 'gradle-(\d+)\.(\d+)\.(\d+)\\bin\\gradle\.bat$' }
if ($candidates) {
    $gradleBat = $candidates | ForEach-Object {
        if ($_.FullName -match 'gradle-(\d+)\.(\d+)\.(\d+)\\bin\\gradle\.bat$') {
            [PSCustomObject]@{
                Path = $_.FullName
                Major = [int]$Matches[1]; Minor = [int]$Matches[2]; Patch = [int]$Matches[3]
            }
        }
    } | Sort-Object Major, Minor, Patch -Descending | Select-Object -First 1 | ForEach-Object { $_.Path }
}
if (-not $gradleBat) {
    Write-Error "未找到 gradle-*.bat：请先安装 Gradle 到 $gradleRoot（或设置环境变量 GRADLE_HOME 指向含 bin\gradle.bat 的目录）"
    exit 1
}
Write-Host "using gradle: $gradleBat"

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$projectDir = Join-Path $repoRoot 'platform\android'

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
