# PromptDuet Desktop · Windows 桌面版

## Start

### Windows pet · v1.6

In **Explore → Desk buddy**, choose **Windows pet**. Drag the saved `.pet` file onto **PromptDuet.exe** in Explorer. It contains movement settings and twelve transparent frames of your current look, including any custom image. Anyone with the file can see those pixels. It contains no chat history and does not update your progress. No file association, administrator rights or background service is needed.

The buddy walks along the current monitor’s working area. Drag it to another height or monitor. Left-click for a heart. Right-click to pause, resume, play or exit. If you exported a stationary pet, choose **Walk** from its menu. You can close the studio while it walks. Make changes in the studio and export again to replace the look.

Double-click **PromptDuet.exe**. Click the record to try the demo. This unsigned Windows launcher uses .NET Framework 4.x and an installed Edge or Chrome browser. It extracts its embedded HTML to `%LOCALAPPDATA%\PromptDuet\Studio.html` and opens a separate app window. Its browser profile stays under the same folder. If neither browser is found, the default HTML viewer opens. If local policy blocks the executable, use **PromptDuet.html**.

## Keep up with one log

Choose **Link a log** above the studio title. Use **Link for this session** for a growing Codex or Claude Code JSONL file. Confirm replacement, then click the status button again.

- Optional 15-second checks detect pending updates in an open window. Browser timers may run less often when minimized. The mix changes only after **Apply update**.
- Only the suffix is parsed. Changed files are read in full to check the old bytes. Truncated or rewritten files require a fresh import. One UTF-8 log up to 32 MiB is supported.
- **Remember this file on device** stores a file handle in IndexedDB. Reopening reads the entire file once and may require permission again. Monitoring starts only if enabled again.
- **Unlink** ends the current link. **Forget saved file** removes the stored handle. Use both to end both kinds of access. Browser permissions are managed separately.
- If linking is unavailable, use **Start from file** and then **Refresh same log**. Try [two sample snapshots](logs.md) without sharing personal data.

## 开始使用

### Windows 桌面漫游 · v1.6

在「探索 → 桌面伙伴」选择「桌面漫游」。在文件资源管理器中把导出的 `.pet` 文件拖到 **PromptDuet.exe** 图标上。文件只有步速设置与 12 帧透明形象，包含已应用的自定义图片，不包含聊天记录，不能用于恢复养成进度。无需设置文件关联、管理员权限或常驻服务。

宠物沿显示器工作区行走。拖动可调整高度或移动到另一块屏幕，左键点击会冒爱心，右键菜单可暂停、继续、逗一逗或退出。如果选择了「原地等候」，右键选择「继续走」。工作室关闭后仍能漫游。换装后请重新导出。

双击 **PromptDuet.exe**，点唱片试听。这个未签名的 Windows 启动器使用 .NET Framework 4.x 和已安装的 Edge 或 Chrome。它将内嵌网页释放到 `%LOCALAPPDATA%\PromptDuet\Studio.html`，在独立窗口打开，浏览器配置也保存在该目录。找不到这两款浏览器时，会尝试默认 HTML 查看器。如果系统策略限制运行 EXE，可打开 **PromptDuet.html**。

## 跟踪一份日志

![使用演示日志预览新增提问](update-one.png)

点标题上方「关联日志」，选择「本次会话关联文件」，选取一份持续追加的 Codex 或 Claude Code JSONL 日志。确认替换后，再点首页状态按钮。

- 可开启每 15 秒检查。最小化时浏览器可能降低检查频率。发现新增后点「查看更新」，确认「应用更新」才会改变音乐。
- 文件发生变化时，读取完整文件校验旧内容，只解析新增行。截短或改写后需重新导入。支持一份最大 32 MiB 的 UTF-8 日志。
- 「在本机记住此文件」将文件引用保存在 IndexedDB 中。下次手动重新打开时会完整读取一次，可能需要重新授权。定时检查需另行开启。
- 「解除关联」停止当前关联，「忘记已保存的文件」移除保存的引用。如需两者全部停止，请分别操作。浏览器的权限设置需单独管理。
- 没有关联按钮时，用「从头导入」和「更新同一日志」。可用[两份模拟日志](logs.md)体验。

## Build / 本地构建

Run `node browser.cjs` followed by `node desktop/build.cjs --test-pet` for the hidden layered-window and invalid-file checks. Generate sample screenshots and a walking fox with `node test/pet-preview.cjs` before the final desktop build.

运行 `node browser.cjs` 后可用 `node desktop/build.cjs --test-pet` 验证透明窗口绘制、折返和错误文件处理。最终打包前运行 `node test/pet-preview.cjs` 可生成预览图与霓虹狐示例。

On 64-bit Windows with Node 22+ and the .NET Framework 4.x compiler, run `node desktop/build.cjs` from the source root. The build extracts the embedded resource for byte comparison and writes both checksums to `dist/SHA256SUMS.txt`. Run this step last because the HTML-only build regenerates that file.

在装有 Node 22+ 和 .NET Framework 4.x 编译器的 64 位 Windows 上，从源码根目录执行 `node desktop/build.cjs`。构建会逐字节校验内嵌网页。请在网页构建和测试之后执行，以保留两个文件的校验值。
