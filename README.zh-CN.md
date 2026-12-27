# PromptDuet

**把你和 AI 聊天的节奏，做成一张 12 秒的唱片。** 每一秒对应一天中的两个小时。你可以画出自己的一天，听听和朋友的合奏，还能把和你作息相似的小乐手养在桌面上。

[**▶ 在线试听**](https://kkllhhgg.github.io/PromptDuet/) · [手绘唱片](https://kkllhhgg.github.io/PromptDuet/#draw) · [English](README.md) · [完整指南](docs/guide.zh-CN.md) · [更新说明](https://github.com/kkllhhgg/PromptDuet/releases/latest)

[**下载 Windows 客户端 ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.exe) · [**下载离线网页版 ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [**下载霓虹狐桌宠 ↓**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/NeonFox.pet)

[![点击试听 PromptDuet 的 12 秒示例唱片](docs/sleeve.png)](https://kkllhhgg.github.io/PromptDuet/)

## 第一次玩，从哪里开始？

| 你想做什么 | 试试这样玩 |
| --- | --- |
| **马上听一段** | 打开[在线体验页](https://kkllhhgg.github.io/PromptDuet/)，点唱片试听。选「与朋友合奏」，粘贴深夜预设短码 `PD1-DF8101124359-18`，听听开头两秒右声道的变化。 |
| **体验全部玩法** | 用新版浏览器打开 **PromptDuet.html**，或在 Windows 上双击 **PromptDuet.exe**。先用内置示例探索，准备好后再点「导入记录」。 |
| **让小狐狸在桌面散步** | 下载 **NeonFox.pet** 和 **PromptDuet.exe**。在文件资源管理器中把前者拖到后者的图标上。点狐狸会冒爱心，拖动可换位置，右键可暂停或退出。 |

在线版可以本地导入、手绘、合奏，保存封面和 WAV。两份下载版都有完整工作室，独立桌面漫游需要 Windows。[Windows 启动器](docs/desktop.md)尚未签名。可下载 [SHA-256 校验清单](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/SHA256SUMS.txt)核对文件。

## v1.6 新玩法 · 带着桌宠去巡演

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

支持 ChatGPT、Claude、DeepSeek 的导出记录，以及 Codex、Claude Code 的日志。可以选择符合格式的 JSON、JSONL 或 ZIP，解码后的对话合计不超过 **32 MiB**。[查看支持范围和限制](docs/guide.zh-CN.md#读取范围)。

文件只在本机处理，无需账号或 API 密钥，没有统计埋点。从在线版切换到下载版时，需要重新选择文件。合奏短码只包含 12 格相对活跃度和校验信息，但仍可能透露作息。分享前请检查卡片、图片和桌宠外观，妥善保管资料库和伙伴存档。

## 从源码运行与参与贡献

直接打开 `index.html`，或使用 Node.js 22 及以上版本执行以下命令。运行工作室无需安装第三方依赖。

```sh
npm test
npm run build
```

[构建体验页与浏览器测试](docs/guide.zh-CN.md#开发与验证) · [贡献指南](CONTRIBUTING.md) · [MIT 许可证](LICENSE) · [更新日志](CHANGELOG.md)

碰到无法识别的导出格式？欢迎用**虚构的最小样例**[提交 Issue](https://github.com/kkllhhgg/PromptDuet/issues)，请勿上传真实对话。

喜欢这张唱片，欢迎点 **Star** 收藏。想收到新版提醒，可以选择 **Watch → Custom → Releases**。
