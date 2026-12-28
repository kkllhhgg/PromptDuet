# PromptDuet

**把你和 AI 聊天的节奏，做成一张 12 秒的唱片。** 每一秒对应一天中的两个小时。你可以画出自己的一天，听听和朋友的合奏，还能把和你作息相似的小乐手养在桌面上。

[**▶ 在线试听**](https://kkllhhgg.github.io/PromptDuet/) · [手绘唱片](https://kkllhhgg.github.io/PromptDuet/#draw) · [English](README.md) · [完整指南](docs/guide.zh-CN.md) · [更新说明](https://github.com/kkllhhgg/PromptDuet/releases/latest)

[**下载 Windows 客户端 ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe) · [**下载离线网页版 ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [**下载霓虹狐桌宠 ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/NeonFox.pet)

[安装与升级](#安装与升级) · [让 AI 帮你安装](#让-ai-帮你安装) · [用自己的记录做唱片](#导入与隐私) · [常见问题](#常见问题)

[![点击试听 PromptDuet 的 12 秒示例唱片](docs/sleeve.png)](https://kkllhhgg.github.io/PromptDuet/)

## 第一次玩，从哪里开始？

| 你想做什么 | 试试这样玩 |
| --- | --- |
| **马上听一段** | 打开[在线体验页](https://kkllhhgg.github.io/PromptDuet/)，点唱片试听。选「与朋友合奏」，粘贴深夜预设短码 `PD1-DF8101124359-18`，听听开头两秒右声道的变化。 |
| **体验全部玩法** | 用新版浏览器打开 **PromptDuet.html**，或在 Windows 上双击 **PromptDuet.exe**。先用内置示例探索，准备好后再点「导入记录」。 |
| **让小狐狸在桌面散步** | 下载 **NeonFox.pet** 和 **PromptDuet.exe**。在文件资源管理器中把前者拖到后者的图标上。点狐狸会冒爱心，拖动可换位置，右键可暂停或退出。 |

在线版可以本地导入、手绘、合奏，保存封面和 WAV。两份下载版都有完整工作室，独立桌面漫游需要 Windows。[Windows 启动器](docs/desktop.md)尚未签名。可下载 [SHA-256 校验清单](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/SHA256SUMS.txt)核对文件。

**v1.6.1**　在线、离线和 Windows 工作室的右上角都能找到「点⭐」。它会另开标签页带你回到这个仓库，你可以自行选择是否收藏。

## 安装与升级

**第一次用，只选下面一条路线就好。** 无需注册、配置 API 密钥或安装开发工具。下载页里的 Source code 压缩包是给开发者的。

### 在线试玩

1. [打开体验页](https://kkllhhgg.github.io/PromptDuet/)，点唱片播放。一天分成 12 格，每格代表两小时。戴上耳机，比较独奏和合奏。
2. [打开手绘模式](https://kkllhhgg.github.io/PromptDuet/#draw)，清空后把清晨和深夜的柱子画高，试听。再把高峰移到中午，听听节奏从哪里开始变化。键盘也可以用 Tab 选中柱子，方向键调整高度。
3. 保存封面 PNG 和音频 WAV，或点「合奏短码」把短码发给朋友。直接复制网页地址只会打开画室，刷新也会清空手绘草稿。

### Windows 客户端

1. [下载 PromptDuet.exe](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe)，放进自己的文件夹。只玩工作室时下载这一个文件就够了。
2. 启动器使用 .NET Framework 4.x。运行前可在下载目录打开 PowerShell，执行 `Get-FileHash .\PromptDuet.exe -Algorithm SHA256`，与上方校验清单中同名文件的完整值核对。不一致请停止。启动器尚未签名，设备拦截时请使用离线网页版。
3. 双击启动。它会将内置页面释放到 `%LOCALAPPDATA%\PromptDuet\Studio.html`，优先使用已安装的 Edge 或 Chrome 打开独立窗口，找不到时交给默认的 HTML 查看器。下次仍双击 EXE 即可。
4. 想让桌宠独立行走？再[下载 NeonFox.pet](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/NeonFox.pet)，按上表拖放。想换成自己的造型，在「探索 → 桌面伙伴 → 桌面漫游」导出新的 `.pet`，再拖到 EXE 上。关闭工作室后它也能继续散步。

### 离线网页版

1. 在 Windows、macOS 或 Linux 上[下载 PromptDuet.html](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html)。保留 `.html` 后缀。无需解压、架设服务器或另下素材。
2. 在文件管理器中右键选择「打开方式」，使用新版桌面浏览器打开。点唱片试听，再打开「探索 → 桌面伙伴」。即使断网，两项都能体验。独立桌面漫游需要 Windows 客户端。

### 更新或换设备

1. 先在旧版「本地资料库 → 保存全部月份」导出 `PromptDuet.library.json`，另在「陪伴存档」导出 `PromptDuet.buddy.json`。保留原始聊天导出文件。资料库只保存分月时段统计，无法恢复原始文字和逐日明细。
2. 把新版文件存入新目录。在「本地资料库 → 打开已保存的资料库」恢复月份，在桌面伙伴里导入进度。核对月份、等级和装扮后再整理旧文件。`.pet` 只保存漫游造型和步速，不能恢复养成进度。

### 让 AI 帮你安装

将下面这段话发给能访问本机文件的 AI 助手。只想听一听时，直接打开在线体验页即可。

> 请先阅读 https://github.com/kkllhhgg/PromptDuet/blob/main/INSTALL.md ，识别我的操作系统，帮我安装 PromptDuet 最新稳定版。Windows 选客户端和霓虹狐示例，其他系统选离线 HTML。使用新文件夹，不覆盖旧文件，核验同一版本的 SHA-256。只用内置示例验收，不读取我的聊天记录。告诉我版本、保存路径、测试结果和下次如何打开。

[AI 安装指南](INSTALL.md)包含可核对的下载来源、PowerShell 步骤和验收标准。没有本机操作权限的助手也可以逐步指导你完成。

## 带着桌宠去巡演

![穿薄荷外套的霓虹狐、投喂小铺与七站巡演印章](docs/pet-cn.png)

打开 **探索 → 桌面伙伴**。首次见面时，系统根据你的提问时段匹配一位乐手。你也可以从八位角色中自己挑选，给它取名、写口头禅、换衣服，调整毛色、表情、舞台和步速。

- **第一天**　摸头、投喂、玩球各一次，拿到 14 XP 和第一枚巡演印章。集齐七枚完成一轮巡演，中途休息不会掉级。
- **第二天**　再做一项互动就能升到 Lv.4。去画室画一只像素宠物，或者导入自己的 PNG、JPEG、WebP 图片。换装后可以收藏伙伴卡，也能导出 Windows 桌宠。
- **离开前**　在「陪伴存档」里勾选「在此设备记住进度」，或导出私人存档。旧存档可以继续用。独立漫游展示的是导出时的造型，积累经验和换装请回到工作室。

[查看七级奖励与自定义画室](docs/guide.zh-CN.md#把屋顶演唱会搬上桌面) · [Windows 桌面漫游指南](docs/desktop.md)

## 这一年，你和 AI 聊出了什么？

| 完整版玩法 | 你可以做什么 |
| --- | --- |
| **个人唱片与合奏** | 把提问时段变成立体声循环和方形封面。与上个月的自己合奏，和朋友交换短码，或者[画出理想中的一天](https://kkllhhgg.github.io/PromptDuet/#draw)。 |
| **AI 人格与乐队** | 遇见[八位原创乐手](docs/roles.md)，收集成就徽章，邀请好友组乐队，制作双人海报。共 36 种组合。 |
| **年度故事与榜单** | 播放年度短片，查看个人活跃月份、时段和单日排行，领取趣味称号，再用「两真一假」考考朋友。 |
| **知识宇宙** | 旋转由 24 个关键词主题组成的星图，逐月回放兴趣之间的联系，保存星图海报。 |
| **节奏趋势与资料库** | 对比周报、月报和长期趋势。[增量更新 JSONL 日志](docs/logs.md)，不用每次重新导入全部记录。 |
| **GitHub 动态主页卡片** | 导出[会旋转的 SVG 唱片](docs/profile.md)，放进个人主页 README。 |

<details>
<summary>看看乐手、知识宇宙和年度榜单</summary>

![八位原创乐手](docs/cast.png)

![知识宇宙中的主题关联](docs/galaxy.png)

![年度榜单与唱片封面](docs/annual-awards-zh.png)

</details>

## 导入与隐私

1. **准备文件**　从聊天平台导出自己的数据。ChatGPT、Claude 和 DeepSeek 可先找 `conversations.json` 或含有该文件的 ZIP。Codex 和 Claude Code 用户可以手动选一份 UTF-8 的 `.jsonl` 日志。想先练手？[用两份虚构日志把 2 条提问更新成 3 条](docs/logs.md)。
2. **做第一张唱片**　点击「导入记录」，选择文件，核对提问数和日期范围。切换月份，看看唱片纹路和乐手有没有变化。相对活跃的时段会形成更高的峰值。
3. **找一个值得分享的结果**　在下载版点「揭晓我的 AI 人格」，试着对比示例的 11 月与 12 月。再到「探索」里看看年度榜单或知识宇宙。人格和称号用于娱乐，排行只比较自己的记录。
4. **持续更新**　使用不断追加的日志时，在「本地资料库 → 增量更新 JSONL 日志」从头导入，之后刷新同一份日志并确认新增量。日志被截断或重写时需要重新导入。[了解关联文件与取消授权](docs/desktop.md)。

支持 ChatGPT、Claude、DeepSeek 的导出记录，以及 Codex、Claude Code 的日志。可以选择符合格式的 JSON、JSONL 或 ZIP，解码后的对话合计不超过 **32 MiB**。[查看支持范围和限制](docs/guide.zh-CN.md#读取范围)。

文件只在本机处理，无需账号或 API 密钥，没有统计埋点。从在线版切换到下载版时，需要重新选择文件。合奏短码只包含 12 格相对活跃度和校验信息，但仍可能透露作息。分享前请检查卡片、图片和桌宠外观，妥善保管资料库和伙伴存档。

## 常见问题

| 现象 | 处理方法 |
| --- | --- |
| 只有试听，找不到养成和年报 | 看一下地址栏。在 github.io 体验页请下载完整版，再打开本地 HTML 或 EXE。 |
| 双击后是一页代码或文件预览 | 检查文件名是否变成了 `PromptDuet.html.txt`。从正式下载链接重新保存 HTML，选浏览器打开，避开聊天软件内置预览。 |
| 点唱片没声音 | 先手动点击播放，再检查标签页是否静音以及系统输出设备。 |
| ZIP 读不出来 | 解压后只选对话 JSON 或编号分片。加密、多卷、ZIP64 压缩包不支持直接导入。 |
| 统计数量和预期不同 | 只统计能识别的用户提问。ChatGPT 只读取当前分支。没有消息 ID 的重复文件可能被重复计数。 |

## 从源码运行与参与贡献

直接打开 `index.html`，或使用 Node.js 22 及以上版本执行以下命令。运行工作室无需安装第三方依赖。

```sh
npm test
npm run build
```

[构建体验页与浏览器测试](docs/guide.zh-CN.md#开发与验证) · [贡献指南](CONTRIBUTING.md) · [MIT 许可证](LICENSE) · [更新日志](CHANGELOG.md)

碰到无法识别的导出格式？欢迎用**虚构的最小样例**[提交 Issue](https://github.com/kkllhhgg/PromptDuet/issues)，请勿上传真实对话。

喜欢这张唱片，欢迎点 **Star** 收藏。想收到新版提醒，可以选择 **Watch → Custom → Releases**。
