@echo off
chcp 65001 >nul
setlocal EnableExtensions

title 安装 ADB 右键菜单

:: 写入当前用户注册表，一般无需管理员权限
set "SCRIPT=%~dp0adb-install.bat"
if not exist "%SCRIPT%" (
    echo [错误] 找不到 adb-install.bat
    echo 请勿单独移动本脚本，保持与 adb-install.bat 同目录。
    pause
    exit /b 1
)

:: 菜单显示名称
set "MENU_NAME=用 ADB 安装 (-r -t)"

:: 注册表键：关联所有 .apk 文件
set "KEY=HKCU\Software\Classes\SystemFileAssociations\.apk\shell\AdbInstallRT"

echo 正在添加右键菜单...
echo 脚本: %SCRIPT%
echo.

reg add "%KEY%" /ve /d "%MENU_NAME%" /f >nul
reg add "%KEY%" /v "Icon" /d "imageres.dll,-102" /f >nul
reg add "%KEY%" /v "MultiSelectModel" /d "Single" /f >nul
reg add "%KEY%\command" /ve /d "\"%SCRIPT%\" \"%%1\"" /f >nul

if errorlevel 1 (
    echo [失败] 写入注册表失败。
    pause
    exit /b 1
)

echo [完成] 已添加右键菜单: %MENU_NAME%
echo.
echo 使用方法:
echo   1. 确保手机已开启 USB 调试并已连接
echo   2. 在任意 .apk 文件上右键
echo   3. 点击「%MENU_NAME%」
echo.
echo 若菜单未立即出现，可重启资源管理器或注销后重试。
echo 卸载菜单请运行 uninstall-menu.bat
echo.
pause
endlocal
