@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion

title ADB 一键安装

if "%~1"=="" (
    echo [错误] 未传入 APK 路径。
    echo 用法: adb-install.bat "C:\path\to\app.apk"
    goto :end
)

set "APK=%~1"
if not exist "%APK%" (
    echo [错误] 文件不存在:
    echo   %APK%
    goto :end
)

for %%I in ("%APK%") do (
    set "APK_EXT=%%~xI"
    set "APK_NAME=%%~nxI"
)
if /I not "!APK_EXT!"==".apk" (
    echo [错误] 不是 APK 文件: %APK_NAME%
    goto :end
)

call :find_adb
if not defined ADB (
    echo [错误] 未找到 adb.exe
    echo.
    echo 请任选一种方式:
    echo   1. 把 platform-tools 加入系统 PATH
    echo   2. 在本目录创建 adb-path.txt，写入 adb.exe 的完整路径
    echo      例如: C:\Android\Sdk\platform-tools\adb.exe
    goto :end
)

echo ========================================
echo  ADB 一键安装
echo ========================================
echo APK : %APK_NAME%
echo 路径: %APK%
echo ADB : %ADB%
echo.
echo 正在检查设备...
"%ADB%" devices
echo.

"%ADB%" get-state 1>nul 2>nul
if errorlevel 1 (
    echo [警告] 未检测到已连接且已授权的设备。
    echo 请确认:
    echo   - USB 调试已打开
    echo   - 手机已授权此电脑
    echo   - 线缆/驱动正常
    echo.
    echo 仍将尝试安装...
    echo.
)

echo 执行: adb install -r -t "%APK%"
echo ----------------------------------------
"%ADB%" install -r -t "%APK%"
set "EXIT_CODE=%ERRORLEVEL%"
echo ----------------------------------------
if "%EXIT_CODE%"=="0" (
    echo [完成] 安装成功。
) else (
    echo [失败] 安装退出码: %EXIT_CODE%
)

goto :end

:find_adb
set "ADB="
set "CUSTOM_ADB="
if exist "%~dp0adb-path.txt" for /f "usebackq delims=" %%A in ("%~dp0adb-path.txt") do (
    set "CUSTOM_ADB=%%A"
    goto :got_custom_adb
)
:got_custom_adb
if defined CUSTOM_ADB (
    set "CUSTOM_ADB=!CUSTOM_ADB:"=!"
    if exist "!CUSTOM_ADB!" set "ADB=!CUSTOM_ADB!"
)
if defined ADB goto :eof

where adb >nul 2>nul
if not errorlevel 1 for /f "delims=" %%A in ('where adb') do (
    set "ADB=%%A"
    goto :eof
)

if defined LOCALAPPDATA if exist "%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" (
    set "ADB=%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe"
    goto :eof
)
if defined USERPROFILE if exist "%USERPROFILE%\AppData\Local\Android\Sdk\platform-tools\adb.exe" (
    set "ADB=%USERPROFILE%\AppData\Local\Android\Sdk\platform-tools\adb.exe"
    goto :eof
)
if exist "C:\Android\Sdk\platform-tools\adb.exe" (
    set "ADB=C:\Android\Sdk\platform-tools\adb.exe"
    goto :eof
)
if exist "C:\platform-tools\adb.exe" (
    set "ADB=C:\platform-tools\adb.exe"
    goto :eof
)
goto :eof

:end
echo.
pause
endlocal
