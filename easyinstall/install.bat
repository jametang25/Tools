@echo off
chcp 65001 >nul
title ADB 安装 APK

if "%~1"=="" (
    echo 用法: install.bat "路径\xxx.apk"
    pause
    exit /b 1
)

echo 执行: adb install -r -t "%~1"
adb install -r -t "%~1"
echo.
pause
