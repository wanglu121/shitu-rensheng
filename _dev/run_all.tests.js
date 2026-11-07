$ErrorActionPreference = 'Continue'
$NODE = "C:\Users\31999\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
cd C:\Users\31999\Documents\deepseek-harness\default-workspace\仕途人生
$files = Get-ChildItem "_dev" -Filter "*test*.js" | Select-Object -ExpandProperty Name
$files += @("lint.js")
$out = @{}
foreach ($f in $files) {
  $t = (Get-Date).ToUniversalTime().ToString('HH:mm:ss.fff')
  $res = & $NODE "_dev\$f" 2>&1 | Out-String
  $exitCode = $LASTEXITCODE
  $ell = ($res | Select-String -Pattern "ALL TESTS PASS|FAILED|总|count|OK" -Simple).Count
  $out[$f] = @{ exit=$exitCode; lines=$res; }
  Write-Host "=== $f [exit=$exitCode] ==="
}
[System.IO.File]::WriteAllText("_dev/_run_summary.txt", $null)
foreach ($f in $out.Keys) {
  $s = $out[$f]
  Add-Content -Path "_dev/_run_summary.txt" ("--- $f exit=" + $s.exit)
  $s.lines | Out-File -FilePath "_dev/_run_summary.txt" -Encoding utf8 -Append
}
Write-Host "DONE, total files: $($out.Count)"
