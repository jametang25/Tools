@echo off
chcp 65001 >nul
setlocal EnableExtensions

title 为 easyinstall 补上 -t

:: 放到 D:\tools\easyinstall 后双击运行
:: 会把同目录文件中的 "adb install -r"（且后面没有 -t）改成 "adb install -r -t"

set "DIR=%~dp0"
echo 扫描: %DIR%
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$dir='%DIR%';" ^
  "$files=Get-ChildItem -LiteralPath $dir -File | Where-Object { $_.Name -ne 'patch-add-t.bat' -and $_.Extension -match '\.(bat|cmd|reg|txt)$' };" ^
  "$n=0;" ^
  "foreach($f in $files){" ^
  "  $c=Get-Content -LiteralPath $f.FullName -Raw -ErrorAction SilentlyContinue;" ^
  "  if($null -eq $c){ continue }" ^
  "  if($c -notmatch 'adb(\.exe)?\s+install'){ continue }" ^
  "  $u=[regex]::Replace($c,'adb(\.exe)?(\s+)install(\s+)-r(?!\s+-t)','adb$1$2install$3-r -t');" ^
  "  if($u -ne $c){" ^
  "    Set-Content -LiteralPath $f.FullName -Value $u -Encoding UTF8 -NoNewline;" ^
  "    Write-Host ('[已修改] ' + $f.Name);" ^
  "    $n++" ^
  "  } else {" ^
  "    Write-Host ('[无需改] ' + $f.Name)" ^
  "  }" ^
  "}" ^
  "Write-Host ''; Write-Host ('完成，修改文件数: ' + $n);" ^
  "if($n -gt 0){ Write-Host '若右键菜单直接写在注册表命令里，请再双击 install.reg 覆盖导入一次。' }"

echo.
pause
endlocal
