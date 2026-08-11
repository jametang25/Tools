# Tools

实用小工具集合。

## easyinstall（对应 `D:\tools\easyinstall`）

目录：[`easyinstall`](./easyinstall)

三文件右键安装工具，命令已补上 `-t`：

```bat
adb install -r -t "%1"
```

覆盖到 `D:\tools\easyinstall` 后双击 `install.reg`。也可把 `patch-add-t.bat` 拷进原目录一键给旧文件补 `-t`。详见 [README](./easyinstall/README.md)。

## APK 右键一键 ADB 安装

目录：[`apk-adb-context-menu`](./apk-adb-context-menu)

在 Windows 下为 `.apk` 添加右键菜单「用 ADB 安装 (-r -t)」，等价于：

```bat
adb install -r -t "xxx.apk"
```

快速开始：把文件夹放到固定位置 → 双击 `install-menu.bat` → 右键 APK 即可安装。详见该目录下的 [README](./apk-adb-context-menu/README.md)。
