# Contributing to PromptDuet / 参与贡献

Pick a task below or propose a focused change in [Issues](https://github.com/kkllhhgg/PromptDuet/issues). Keep the offline file self-contained. Use only synthetic data in reports, screenshots and test fixtures. Never upload a conversation export, device code or personal file path.

欢迎从以下任务开始，也可以在 [Issues](https://github.com/kkllhhgg/PromptDuet/issues) 提出改进。请保持离线版独立运行。反馈、截图和测试样例请使用虚构数据，不要上传聊天归档、设备码或个人文件路径。

## Open development tasks / 开发任务

| Task | How to check it |
| --- | --- |
| Provide a table alternative to the activity chart / 为活跃时段图增加表格 | Keyboard and screen reader users can inspect all 12 intervals, counts and partner levels in both languages. Include a test with a missing partner. 键盘与读屏用户能查看全部时段，覆盖独奏与合奏。 |
| Support a third interface language / 新增一种界面语言 | Translate the preview, dialogs, errors and poster. Check a 360 px viewport and a long label. 覆盖预览、弹窗、错误提示和海报，检查窄屏与长文本。 |
| Add a new original instrument / 新增原创音色 | Keep the 12-second stereo loop deterministic. Add a test for duration, sample bounds and different input patterns. 保持 12 秒立体声循环可复现，检查时长、振幅和输入差异。 |

## Before opening a pull request / 提交前检查

1. Use Node.js 22 or newer. Run `npm test` and `npm run build`. No production dependencies are required. 运行自动化测试与构建，生产环境无需安装依赖。
2. For browser changes, install Playwright with `npm install --no-save playwright` and run `npx playwright install chromium` or set `CHROME_PATH` to an existing Chrome executable. Run `npm run smoke`. 界面改动请执行浏览器验收，附上中英文截图或复现步骤。
3. Describe the user-visible change, tests, limitations and any AI assistance. Keep each change reviewable. 请说明用户可见改动、验证方式、局限和 AI 辅助情况。
