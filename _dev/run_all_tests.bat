@echo off
rem run all _dev tests
setlocal enabledelayedexpansion
set "NODE=C:\Users\31999\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
set FAIL=0
for %%f in (check lint smoke reqtest duprate inctest traptest linetest moneytest offertest windowtest appointtest paneltest entrytest chaincheck pooltest perftest loantest assettest expensetest exectest famcourt _linecheck _crossline paneldelta projlink) do (
  set RES=0
  call :run %%f
  echo [%%f] exit=!RES!
  if !RES! neq 0 (
    echo *** FAILED: %%f
    set FAIL=1
  )
)
if !FAIL! equ 0 (echo ALL TESTS PASS) else (echo SOME TESTS FAILED)
exit /b !FAIL!

:run
set RES=0
call "%NODE%" _dev/%1.js >_out_%1.txt 2>&1
if errorlevel 1 set RES=1
goto :EOF
