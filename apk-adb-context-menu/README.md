# APK 右键一键 ADB 安装

把 `adb install -r -t` 嵌到 Windows 资源管理器右键菜单，右键任意 `.apk` 即可安装，无需再开 CMD 手打命令。

等价于：

```bat
adb install -r -t "你的.apk"
```

- `-r`：覆盖安装（保留数据）
- `-t`：允许安装 testOnly 包（与你现在手动命令一致）

## 一次性配置

1. 把整个 `apk-adb-context-menu` 文件夹放到固定位置（不要装完再挪走，例如 `D:\Tools\apk-adb-context-menu`）。
2. 确认本机已安装 [Android Platform Tools](https://developer.android.com/tools/releases/platform-tools)，且 `adb` 可用：
   - 已加入 PATH，或
   - 复制 `adb-path.txt.example` 为 `adb-path.txt`，写入 `adb.exe` 完整路径。
3. **双击运行 `install-menu.bat`**（写入当前用户注册表，一般不需要管理员）。

## 日常使用

1. 手机打开 USB 调试并连上电脑，首次连接在手机上点「允许」。
2. 在 APK 上右键 → 选择 **「用 ADB 安装 (-r -t)」**。
3. 弹出窗口会显示 `adb devices` 与安装结果，按任意键关闭。

## 卸载右键菜单

双击运行 `uninstall-menu.bat`。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `install-menu.bat` | 安装右键菜单 |
| `uninstall-menu.bat` | 卸载右键菜单 |
| `adb-install.bat` | 实际执行安装的脚本 |
| `adb-path.txt.example` | 自定义 adb 路径示例 |

## 常见问题

**右键没有出现菜单**  
注销/重启，或打开任务管理器结束并重启 `Windows 资源管理器`。确认已运行过 `install-menu.bat`。

**提示找不到 adb**  
把 `platform-tools` 加入 PATH，或创建同目录 `adb-path.txt`，内容例如：

```text
C:\Users\admin\AppData\Local\Android\Sdk\platform-tools\adb.exe
```

**device unauthorized / no devices**  
手机重新插拔，解锁屏幕并允许 USB 调试；可在 CMD 执行 `adb devices` 自查。

**移动了工具目录后菜单失效**  
重新运行一次 `install-menu.bat`（会按新路径重写注册表）。
