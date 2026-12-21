const Honors = (() => {
  // Only fixed public copy and design tokens leave the private chart.
  const catalog = [
    [
      'owl',
      'Midnight DJ',
      '月亮代班人',
      'One more track before sunrise.',
      '太阳没上线，我先开麦。',
      '#b9a5ff',
    ],
    [
      'finch',
      'Sunrise Soloist',
      '晨光首席',
      'My ideas beat the alarm.',
      '闹钟还在睡，我已经开场。',
      '#ffda85',
    ],
    [
      'bear',
      'Matinee Maestro',
      '午后指挥家',
      'I conduct the afternoon in questions.',
      '午后的每个问号都听我指挥。',
      '#95edcd',
    ],
    [
      'fox',
      'Neon Headliner',
      '霓虹压轴王',
      'The sun sets. My show starts.',
      '日落是我的开场灯。',
      '#ffae94',
    ],
    [
      'cat',
      'Double Headliner',
      '双主场玩家',
      'Why pick just one prime time?',
      '黄金时段，我有不止一个。',
      '#97dfff',
    ],
    [
      'jelly',
      'Full Spectrum',
      '全频漫游者',
      'Every hour has a color.',
      '把一天调成十二种颜色。',
      '#d7fa83',
    ],
    [
      'rabbit',
      'One-Hit Wonder',
      '单曲循环王',
      'I found my favorite groove.',
      '这一段，值得单曲循环。',
      '#ffadd7',
    ],
    [
      'fox',
      'Twelve-Stop Tour',
      '全年巡演家',
      'Twelve months. Twelve opening nights.',
      '十二个月，十二场首演。',
      '#ffd482',
    ],
    [
      'bear',
      'Pocket Festival',
      '口袋音乐节',
      'One day deserved its own stage.',
      '有一天，我把聊天框变成了音乐节。',
      '#88e4ed',
    ],
    [
      'egg',
      'First Pressing',
      '首张限定版',
      'Every album starts with one note.',
      '我的第一张唱片，刚刚出炉。',
      '#fff1ab',
    ],
  ]
  function list(chart, lang) {
    const zh = lang === 'zh',
      out = []
    const give = (id, en, cn) => {
      const [role, name, title, line, quote, color] = catalog[id]
      out.push({
        id,
        role,
        color,
        name: zh ? title : name,
        line: zh ? quote : line,
        reason: zh ? cn : en,
      })
    }
    const { hour, month, day, total, active } = chart
    if (total < 12) {
      give(9, 'Fewer than 12 recorded prompts.', '已记录的提问不足 12 条。')
      return out
    }
    if (hour[0].tie) give(4, 'Multiple time slots tied for first.', '至少两个时段并列第一。')
    else {
      const start = hour[0].id
      const range = [start, start + 2].map((h) => String(h).padStart(2, '0') + ':00').join('–')
      give(
        Math.floor(start / 6),
        range + ' led your two-hour chart.',
        range + ' 是提问最多的时段。',
      )
    }
    if (active === 12) give(7, 'Prompts recorded in every month.', '全年每个月都有提问记录。')
    if (hour.length === 12)
      give(5, 'Active in all 12 two-hour slots.', '全天 12 个时段都留下过提问。')
    if (active >= 3 && month[0].count * 2 >= total)
      give(
        6,
        'One month held at least half the prompts across 3+ months.',
        '至少有 3 个月的记录，其中一个月占比达到一半。',
      )
    if (day.length >= 7 && day[0].count * 4 >= total)
      give(
        8,
        'One day held at least a quarter of prompts across 7+ days.',
        '至少有 7 天的记录，其中一天占比达到四分之一。',
      )
    return out
  }
  return { list, size: catalog.length }
})()
if (typeof module !== 'undefined') module.exports = Honors
