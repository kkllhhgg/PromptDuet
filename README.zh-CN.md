# PromptDuet

把你与 AI 对话的时段谱成 12 秒音乐。可以独奏，也能听听上个月的自己，或把短码发给朋友合奏。

[**下载 PromptDuet.html**](https://github.com/kkllhhgg/PromptDuet/releases/latest/download/PromptDuet.html) · [English](README.md) · [试听示例](docs/duet.wav) · [参与贡献](CONTRIBUTING.md)

![两条合成示例旋律在十二个时段中的分布](docs/studio-zh.png)

## 路线图

| 版本 | 你可以做什么 |
| --- | --- |
| **v0.1 · 已上线** | 听见自己的 AI 使用节奏，交换合奏短码，保存年度海报。 |
| **v0.2 · 下一版** | 播放沉浸式年度故事，让自己一年的活跃时段为动画配乐。 |
| v0.3 | 根据对话时段，收集趣味角色和里程碑徽章。 |
| v0.4 | 在本地保留历史，对比每周、每月的节奏变化。 |
| v0.5 | 自主开启本地文本分析，在 3D 知识地图上探索反复出现的话题。 |
| v0.6 | 自选展示内容，在 GitHub 个人主页放一张动态统计卡片。 |
| v0.7 | 养一只随你的使用节奏成长的桌面伙伴。 |
| v1.0 | 使用桌面客户端，从自己选定的数据源增量导入记录。 |

后续计划会根据反馈调整。欢迎[告诉我们什么功能会让你再回来](https://github.com/kkllhhgg/PromptDuet/issues)，请勿附上私人记录。可以用 Star 收藏项目，或选择 **Watch → Custom → Releases** 订阅[新版本](https://github.com/kkllhhgg/PromptDuet/releases)。

## 本地使用

下载 HTML 文件后用新版浏览器打开。点击播放，切换到「独奏」和「上个月」即可听出差别。初始曲目使用虚构数据，无需导入个人记录即可试用所有导出功能。单文件无需安装、服务器、联网或账号。

也可以直接打开源码目录中的 `index.html`，或用 Node 22+ 运行 `node build.cjs` 生成 `dist/PromptDuet.html` 和 `dist/SHA256SUMS.txt`。如需校验下载内容，请将 HTML 文件的 SHA-256 与[发布页](https://github.com/kkllhhgg/PromptDuet/releases/latest)的校验值比对。

1. 点击「导入记录」，选择导出的 ZIP、JSON 或 JSONL，可多选，解压后对话合计上限 32 MiB。不要重复选择相同的记录。
2. 选择全部日期、整年或单月。对比上个月要求两个相邻自然月都有数据。按当前设备时区统计。请检查提问总数和底部导入提示。
3. 选择「我的短码」复制自己的相对分布。朋友在「与朋友合奏」中粘贴即可加入。双方互换短码会听到不同声部，重合度相同。
4. 导出 1350 × 1350 PNG 封面或 24 kHz 立体声 WAV。清除导入数据后恢复演示。
5. 打开「年度回顾」选择自然年，可保存 1080 × 1440 海报。即使处于合奏模式，海报也只统计自己的记录。横线代表该月没有可用记录。分享前请检查提问数和活跃时段。

## 读取范围

| 来源 | 识别的记录 | 局限 |
|---|---|---|
| ChatGPT | 含 mapping 和 current_node 的 JSON，按 create_time 统计用户消息 | 只沿当前分支回溯 |
| Claude | chat_messages 中 sender 为 human 且有 created_at 的记录 | 不推断分支 |
| Codex | JSONL 的 event_msg 中 payload.type 为 user_message 的记录 | 不重复统计 response_item |
| Claude Code | JSONL 的 user 文本事件 | 跳过带有工具结果、旁支、压缩摘要或元数据标记的记录 |

ZIP 导入只读取根目录或子目录中的 `conversations.json` 及 `conversations-001.json`、`conversations_2.json` 等编号分片，跳过附件。支持标准存储和 DEFLATE 压缩，每个压缩包最多 512 个对话分片。如果使用加密、多卷或 ZIP64 格式，或浏览器不支持原始 DEFLATE 流，请先解压并选择对话 JSON。

本原型用合成样例测试，尚未覆盖不同版本的全部真实导出格式。未知事件会被忽略，不能保证完全识别。有消息 ID 时按来源去重，无 ID 时重复导入可能多算。应用不自动搜索电脑。选择的对话会在浏览器内存中解析，包含文件内的文字。解析后工作区只使用分时段计数和导入状态。没有埋点或远程字体。

## 编曲、重合度与隐私

本地时间每两小时对应一秒。两条音轨各自按最高时段将计数缩放到 0 至 15 并四舍五入。越活跃的时段旋律越高、力度越强。第二声部延迟四分之一秒进入。和弦、鼓点和低音连接旋律，封面曲线使用同一份数据。

两组量化值分别除以各自总和，逐时段取较小值后求和，转为百分比并取整。结果反映活跃时段相似程度，不能推断效率、性格或两人是否同时在线。低频时段可能舍入为零。

PD1 短码含 12 位十六进制分布和 2 位输入校验值。没有姓名、消息原文、具体日期或总量。短码未加密，接收者可以看出大致作息。音频和封面也体现活动规律，请只向信任的人分享。

## 开发与验证

运行 `npm test` 和 `node build.cjs`。浏览器测试可选。用 `npm install --no-save playwright` 安装测试工具，运行 `npx playwright install chromium` 或将 CHROME_PATH 指向本机 Chrome，再运行 `node browser.cjs`。测试输出位于 artifacts 目录。

core.js 负责解析和短码，sound.js 生成音频，cover.js 绘制封面，app.js 负责交互。欢迎贡献合成数据测试、无障碍播放改进和原创乐器音色。请附预期结果和验证步骤，请勿上传私人日志。本原型使用 AI 辅助开发，暂选 MIT 许可证。
