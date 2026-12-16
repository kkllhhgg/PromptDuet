# PromptDuet FM · 主页唱片

## From the studio

Choose a period and open **GitHub profile card**. Demo cards carry a DEMO mark. After importing your own data, check the role again. Choose a sleeve and save the SVG. The Markdown expects the filename `PromptDuet.fm.svg` beside your profile README. If your browser adds a number to a duplicate download, rename the file before using it.

The optional invitation draws one of eight roles. A matching pair works too. **Remove invitation** keeps just the linked card. If clipboard access fails, copy the selected text manually.

The character can hint at your habits. The waveform is decorative. **Show time bands** replaces it with four six-hour shares rounded independently to the nearest quarter. A small share can disappear. No dates, exact counts, transcripts or friend codes appear in the image. Motion depends on the viewer. Turn off **Animate** to export a still image.

## Refresh offline

Replace the SVG when your habits change. You can export again from the studio or run this optional Node 22+ command from the source directory with a private library saved by PromptDuet. Keep that library outside public repositories.

```sh
node profile.cjs ../private/PromptDuet.library.json
node profile.cjs ../private/PromptDuet.library.json all zh paper --still
```

The first command uses the most recent recorded month. The second uses all months. Each successful run writes `dist/PromptDuet.fm.svg`, replacing the previous build. Check that the command succeeded before copying it. A failed import leaves the previous image in place. Replace only the public SVG and update any invitation text if the role changed. Neither the image nor this command fetches data or publishes anything.

| Argument in order | Choices | Default |
| --- | --- | --- |
| Period / 周期 | `latest`, `all`, `YYYY-MM` | `latest` |
| Language / 语言 | `en`, `zh` | `en` |
| Sleeve / 封套 | `night`, `paper`, `pool` | `night` |
| Optional flags after sleeve / 封套后的可选参数 | `--still`, `--activity` | Animated, no time bands / 动画，隐藏作息 |

## 从工作区制作

选择统计周期后打开「GitHub 主页卡片」。演示卡带有 DEMO 标识，导入个人记录后请重新确认角色。保存 SVG，复制 Markdown。图片需与个人主页 README 放在同一目录，文件名为 `PromptDuet.fm.svg`。如果浏览器给重复下载的文件加了序号，请先改回原名。

「抽一位乐手来合奏」会从八位乐手中抽取一位，同角色也可组队。「移除邀请」可恢复纯图片链接。无法访问剪贴板时，手动复制已选中的文字即可。

角色可能暗示作息。默认波形仅作装饰。开启「显示作息」后，四个横条各代表六小时，按各时段占比独立四舍五入到最接近的四分之一，较小的占比可能显示为空。图片不含日期、精确提问量、对话原文或好友短码。动画显示取决于查看环境，取消「播放动画」可导出静态图。

## 离线刷新

可以再次从工作区导出，或在源码目录使用 Node 22+ 运行上方命令。输入文件是 PromptDuet 保存的私人资料库，请放在公开仓库之外。第一条命令使用最近有记录的月份，第二条使用全部月份并生成中文静态卡。

成功时会覆盖 `dist/PromptDuet.fm.svg`，导入失败会保留旧图，请先确认执行成功。只需替换主页图片，角色变化时记得同步修改可选邀请文案。图片和命令都不会联网读取数据或自动发布。
