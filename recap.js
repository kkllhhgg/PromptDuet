// Calendar artwork uses only the selected person's data, never the duet partner.
function paintYear(canvas, report, lang, demo) {
  const zh = lang === 'zh'
  const { year, total, active, peakHour, totals, peakMonths, bins } = report
  const clock = (n) => String(n).padStart(2, '0') + ':00'
  const range = clock(peakHour) + '–' + clock(peakHour + 2)
  const tie = report.peakHours.length > 1
  const peakLabel = tie
    ? zh
      ? '并列高峰之一'
      : 'One of the peak slots'
    : zh
      ? '活跃高峰'
      : 'Peak hours'
  const number = total.toLocaleString('en-US')
  const g = canvas.getContext('2d')
  const white = '#f5f0e6',
    lime = '#d4fb70',
    pink = '#fd96c4'
  const text = (s, x, y, size, color = white, weight = 600, align = 'left', max = 950) => {
    g.fillStyle = color
    g.font = weight + ' ' + size + 'px "Segoe UI", Arial, sans-serif'
    g.textAlign = align
    g.fillText(s, x, y, max)
  }
  g.fillStyle = '#141029'
  g.fillRect(0, 0, 1080, 1440)
  const record = document.createElement('canvas')
  record.width = record.height = 1350
  album(record, bins, null, '', '', demo)
  g.save()
  g.beginPath()
  g.arc(770, 427, 420, 0, 2 * Math.PI)
  g.clip()
  g.drawImage(record, 291, -52, 958, 958)
  g.restore()
  const shade = g.createLinearGradient(0, 0, 770, 0)
  shade.addColorStop(0, '#141029')
  shade.addColorStop(0.55, '#141029ee')
  shade.addColorStop(1, '#14102900')
  g.fillStyle = shade
  g.fillRect(0, 0, 1080, 870)
  text('PromptDuet', 64, 90, 44)
  text(demo ? (zh ? '示例数据' : 'DEMO DATA') : 'AI WRAPPED', 1016, 86, 30, white, 600, 'right')
  text(year, 54, 283, 165, lime, 750)
  text(zh ? '我的 AI 节奏' : 'My AI rhythm', 65, 359, 55)
  text(number, 60, 571, 113, white, 700, 'left', 526)
  text(zh ? '次提问' : 'prompts', 66, 627, 38)
  text(range, 65, 770, 56, pink)
  text(peakLabel, 66, 826, 35)
  g.fillStyle = '#292346'
  g.beginPath()
  g.roundRect(49, 899, 982, 413, 40)
  g.fill()
  text(zh ? '月度提问量' : 'Monthly prompts', 90, 978, 38)
  text(
    zh ? active + ' 个活跃月' : active + (active === 1 ? ' active month' : ' active months'),
    982,
    978,
    31,
    lime,
    600,
    'right',
  )
  const peak = Math.max(...totals)
  totals.forEach((v, i) => {
    const x = 126 + 75 * i
    const h = v ? Math.max(5, Math.round((154 * v) / peak)) : 3
    const color = peakMonths.includes(i) ? pink : v ? lime : '#686081'
    g.fillStyle = color
    g.beginPath()
    g.roundRect(x - 22, 1214 - h, 44, h, Math.min(h / 2, 10))
    g.fill()
    if (v) text(v, x, 1200 - h, 23, white, 500, 'center', 70)
    text(String(i + 1).padStart(2, '0'), x, 1260, 26, v ? white : '#a39bbd', 500, 'center')
  })
  text(
    zh ? '仅统计导入记录  ·  横线表示未记录' : 'Imported activity only   /   Dashes mark missing months',
    65,
    1388,
    29,
    '#c6bedf',
    500,
  )
  canvas.setAttribute(
    'aria-label',
    zh
      ? year + ' 年，共 ' + number + ' 次提问，活跃 ' + active + ' 个月，' + peakLabel + ' ' + range
      : year +
          ', ' +
          number +
          (total === 1 ? ' prompt, ' : ' prompts, ') +
          active +
          (active === 1 ? ' active month, ' : ' active months, ') +
          peakLabel +
          ' ' +
          range,
  )
}
