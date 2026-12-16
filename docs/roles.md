# AI Band · 角色与成就

[English README](../README.md) · [中文说明](../README.zh-CN.md)

## How a role is chosen · 角色判定

Only your own prompt timestamps count, in the device’s local time. The period selector inside the pass room starts with the studio period. Changing it leaves your studio mix untouched. Select all dates, one year or a month. The first matching rule wins, using unrounded counts.

只按本机时区统计你自己的提问时间。角色页默认沿用工作室所选区间，可独立切换全部日期、年份或月份。使用原始计数，按顺序取第一条符合的规则。

| Performer / 角色 | Rule / 规则 |
| --- | --- |
| Sound Egg · 初音蛋 | Fewer than 12 prompts in this period. 区间内少于 12 条提问。 |
| Laser Bunny · 聚光兔 | At least 60% in one of 12 two-hour slots starting at midnight. 从零点起每两小时一组，某一组占至少 60%。 |
| Prism Jelly · 棱镜水母 | No six-hour block exceeds one third of all prompts. 四个六小时时段中，没有一段超过总量的三分之一。 |
| Stereo Cat · 双声猫 | The top two blocks differ by at most five percentage points. 前两名占比相差不超过 5 个百分点。 |
| Moon Owl · 月光鸮 | 00:00–06:00 leads. 凌晨时段第一。 |
| Dawn Finch · 破晓雀 | 06:00–12:00 leads. 上午时段第一。 |
| Bass Bear · 低音熊 | 12:00–18:00 leads. 下午时段第一。 |
| Neon Fox · 霓虹狐 | 18:00–24:00 leads. 晚间时段第一。 |

Intervals include the start and exclude the end. The roles describe timing for fun. They do not assess psychology, personality traits, skill or productivity. No language model is called.

各时段含起点、不含终点。角色是基于时间分布的趣味设定，不评估心理、性格特质、能力或效率。整个过程无需调用语言模型。

## Collection · 收藏

One pass represents the selected period. Badges consider all months in the current import. A badge points to the earliest month that meets its rule. A gap breaks a consecutive run. Loading a different export replaces the collection. Nothing is stored between visits.

角色对应当前区间，徽章根据本次导入的所有月份计算。可回看每枚徽章首次达成的月份。缺失月份会打断连续记录。重新导入会替换收藏，关闭页面后不会留存。

| Badge / 徽章 | Requirement / 条件 |
| --- | --- |
| First take · 初次登台 | One recorded month. 至少一个月有记录。 |
| Three tracks · 三连奏 | Three consecutive months, including across years. 连续三个月有记录，允许跨年。 |
| Four seasons · 四季巡演 | One recorded month in each quarter of the same year. 同一自然年每个季度都有记录。 |
| Shape shifter · 百变主唱 | Three distinct monthly roles. 三种不同的月度角色。 |
| Resident DJ · 驻场乐手 | Same role three months running. 连续三个月角色相同。 |
| Full album · 整张专辑 | All 12 months of one year. 同一自然年十二个月都有记录。 |
| World tour · 跨年巡演 | Two calendar years. 至少两个自然年有记录。 |
| Secret track · 隐藏曲目 | Look for a returning performer. 留意返场的乐手。 |

<details>
<summary>Secret track spoiler · 展开查看彩蛋条件</summary>

Encore! unlocks after three consecutive months with roles A → B → A, where A and B differ. Sound Egg is excluded from Encore!, Resident DJ and Shape shifter.

连续三个月的角色先变化再返回原角色即可解锁「返场彩蛋」。返场彩蛋、驻场乐手和百变主唱都排除初音蛋。

</details>

## Sharing · 分享

A band is a creative pairing of two selected characters. It says nothing about whether two people actually chat at the same time. Matching roles are allowed. Only the role names are needed. The 36 numbers identify combinations, without ranking them. To compare actual time distributions, the separate studio duet uses a PD1 code that reveals approximate hours.

乐队只依据两个角色组合，不表示两个人同时在线。允许同角色组队。只需告知角色名，36 个编号用于区分组合，没有排名含义。工作室的短码合奏是另一项功能，PD1 短码会透露大致活跃时段。

The invitation contains the role or band, a short message and the project link. Review the preview before saving. A device share sheet may send your selected image and caption to another app. No sharing destination is chosen by PromptDuet.

邀请文案包含角色或团名、简短邀请及项目链接。保存前请确认预览内容。使用系统分享面板时，可自行选择接收图片与文案的应用。
