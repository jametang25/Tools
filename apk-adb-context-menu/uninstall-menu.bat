@echo off
chcp 65001 >nul
setlocal EnableExtensions

title 卸载 ADB 右键菜单

set "KEY=HKCU\Software\Classes\SystemFileAssociations\.apk\shell\AdbInstallRT"

echo 正在移除右键菜单...
reg delete "%KEY%" /f >nul 2>nul

if errorlevel 1 (
    echo [提示] 未找到已安装的菜单项，可能已卸载。
) else (
    echo [完成] 已移除「用 ADB 安装 (-r -t)」右键菜单。
)

echo.
pause
endlocal
