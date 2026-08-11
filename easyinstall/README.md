# easyinstall（adb install -r -t）

对应本机目录：`D:\tools\easyinstall`

原先常见写法只有 `adb install -r`，缺少 `-t`，会导致 `testOnly` 包安装失败。这里已补上：

```bat
adb install -r -t "%1"
```

## 三个核心文件

| 文件 | 作用 |
| --- | --- |
| `install.bat` | 实际安装脚本（已含 `-r -t`） |
| `install.reg` | 写入右键菜单，指向 `D:\tools\easyinstall\install.bat` |
| `uninstall.reg` | 删除右键菜单 |

## 用法（覆盖本机旧工具）

1. 把本目录三个文件复制到 `D:\tools\easyinstall`（覆盖旧文件）。
2. 双击 `install.reg` 导入（若菜单已存在，建议先 `uninstall.reg` 再导入，或直接覆盖导入）。
3. 右键任意 `.apk` → **「用 ADB 安装 (-r -t)」**。

## 只想给现有文件补 `-t`

把 `patch-add-t.bat` 也拷进 `D:\tools\easyinstall`，双击运行。它会扫描同目录的 `.bat` / `.reg` 等，把缺少的 `-t` 补上。
