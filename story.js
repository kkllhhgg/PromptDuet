// Narrative copy consumes one annual summary and has no access to chat files.
function storyChapters(report, lang) {
  const { total, active, peakHours, peakMonths, counts, totals, first, last, duet } = report
  const zh = lang === 'zh'
  const n = (x) => x.toLocaleString('en-US')
  const prompts = (x) => (zh ? n(x) + ' 次提问' : n(x) + (x === 1 ? ' prompt' : ' prompts'))
  const month = (i) =>
    zh
      ? i + 1 + ' 月'
      : 'January February March April May June July August September October November December'.split(
          ' ',
        )[i]
  const clock = (h) => String(h).padStart(2, '0') + ':00'
  const h = peakHours[0],
    m = peakMonths[0]
  const time = clock(h) + '–' + clock(h + 2)
  const tied = peakHours.length > 1
  const chapters = [
    {
      id: 'intro',
      title: zh ? '一年的节奏' : 'Your year in prompts',
      value: n(total),
      caption: zh
        ? '次提问，谱成一首歌。'
        : total === 1
          ? 'One prompt. One note to begin.'
          : 'prompts, woven into a track of your own.',
      detail: zh
        ? '在有记录的 ' + active + ' 个月里，每两个小时的提问汇成一个音符。'
        : 'Across ' +
          active +
          (active === 1 ? ' recorded month' : ' recorded months') +
          ', each two-hour window becomes a note.',
    },
    {
      id: 'clock',
      title: tied
        ? zh
          ? '并列高峰之一'
          : 'One of your peak slots'
        : zh
          ? '一天中最忙的两小时'
          : 'Your busiest two hours',
      value: time,
      caption: zh
        ? '这个时段里，有 ' + prompts(counts[h / 2]) + '。'
        : prompts(counts[h / 2]) + ' in this window.',
      detail: tied
        ? zh
          ? '按本地时间统计，共有 ' + peakHours.length + ' 个时段并列第一。'
          : 'One of ' + peakHours.length + ' tied peaks in local time.'
        : zh
          ? '把所有有记录的日子叠在一起，这是提问最多的本地时段。'
          : 'Across all recorded days, this local time slot came out on top.',
    },
    {
      id: 'months',
      title: zh ? '月度节拍' : 'Month by month',
      value: month(m),
      caption: zh ? '这个月有 ' + prompts(totals[m]) + '。' : prompts(totals[m]) + ' this month.',
      detail:
        active === 1
          ? zh
            ? '目前只有这一个月的记录，暂时以独奏收尾。'
            : 'Just one month on record, so this track ends with a solo.'
          : peakMonths.length > 1
            ? zh
              ? '共有 ' + peakMonths.length + ' 个月并列第一。'
              : 'One of ' + peakMonths.length + ' months tied for the lead.'
            : zh
              ? '这是记录中提问最多的一个月。'
              : 'Your most active month on record.',
    },
  ]
  if (duet)
    chapters.push({
      id: 'duet',
      title: zh ? '和过去的自己合奏' : 'A duet with yourself',
      value: duet.overlap + '%',
      caption: zh
        ? month(first) + '与 ' + month(last) + '的节奏重合度。'
        : 'rhythm overlap between ' + month(first) + ' and ' + month(last) + '.',
      detail: zh
        ? '对比最早和最晚有记录的月份，听听提问时段有多相似。'
        : 'Listen for similar hours in your first and last recorded months.',
    })
  const boundaries = [0, 6, 12, 24, 36]
  return chapters.map((scene, i) => ({ ...scene, start: boundaries[i], end: boundaries[i + 1] }))
}
if (typeof module !== 'undefined') module.exports = storyChapters
