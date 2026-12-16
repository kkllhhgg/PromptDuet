// One scale for both series preserves absolute volume differences.
function drawMonth(canvas, report, lang, demo) {
  const { key, total, role, peaks, counts, comparison: prev } = report
  const zh = lang === 'zh',
    artist = Lineup.member(role, lang)
  const accent = artist.light,
    paper = '#fff9ed',
    ink = '#171426',
    muted = '#c7c2d6',
    past = ['owl', 'cat', 'bear'].includes(role) ? '#ffd282' : '#ae99ff'
  const g = canvas.getContext('2d')
  const num = (n) => n.toLocaleString('en-US')
  function text(s, x, y, size, color = paper, width = 950, align = 'left', weight = 650) {
    g.font = weight + ' ' + size + 'px "Segoe UI",Arial,"Microsoft YaHei",sans-serif'
    g.fillStyle = color
    g.textAlign = align
    g.fillText(s, x, y, width)
  }
  const box = (x, y, w, h, r, color) => {
    g.fillStyle = color
    g.beginPath()
    g.roundRect(x, y, w, h, r)
    g.fill()
  }
  g.fillStyle = ink
  g.fillRect(0, 0, 1080, 1350)
  box(0, 0, 1080, 118, 0, accent)
  text('✳ PromptDuet', 58, 78, 54, ink, 470)
  text(
    (demo ? (zh ? '演示  /  ' : 'DEMO  /  ') : '') + (zh ? '节奏月报' : 'MONTHLY MIX'),
    1022,
    77,
    38,
    ink,
    490,
    'right',
  )
  text(key, 56, 244, 100, accent, 585)
  text(artist.name, 60, 321, 54)
  text(num(total), 50, 488, 141, paper, 580, 'left', 800)
  text(zh ? '次提问' : total === 1 ? 'prompt' : 'prompts', 62, 552, 38, muted)
  for (let i = 0; i < 11; i++) {
    g.beginPath()
    g.arc(823, 366, 146 + i * 9, 0, Math.PI * 2)
    g.lineWidth = 3
    g.strokeStyle = accent + '6a'
    g.stroke()
  }
  drawPerformer(g, artist, 823, 366, 439)
  box(42, 614, 996, 424, 36, '#27233c')
  text(key, 85, 687, 38, accent)
  if (prev) text(prev.key, 995, 687, 38, past, 400, 'right')
  const max = Math.max(...counts, ...(prev?.counts ?? []))
  counts.forEach((n, i) => {
    const x = 112 + i * 78
    function bar(v, offset, color) {
      if (!v) return
      const h = Math.max(6, (213 * v) / max)
      box(x + offset, 953 - h, 27, h, 12, color)
    }
    bar(n, prev ? -30 : -13, accent)
    if (prev) bar(prev.counts[i], 3, past)
    text(String(i * 2).padStart(2, '0'), x, 1000, 29, muted, 65, 'center')
  })
  const hh = (h) => String(h).padStart(2, '0') + ':00'
  const peak = hh(peaks[0]) + '–' + hh(peaks[0] + 2)
  const peakLabel =
    peaks.length > 1 ? (zh ? '并列高峰之一' : 'One peak window') : zh ? '活跃高峰' : 'Peak hours'
  text(peakLabel, 62, 1121, 35, muted)
  text(peak, 62, 1201, 55, paper, 430)
  if (prev) {
    text(zh ? '提问变化' : 'Change', 552, 1121, 35, muted)
    text((prev.delta > 0 ? '+' : '') + num(prev.delta), 552, 1201, 55, accent, 218)
    text(zh ? '节奏重合' : 'Overlap', 1018, 1121, 35, muted, 215, 'right')
    text(prev.overlap + '%', 1018, 1201, 55, past, 215, 'right')
  } else
    text(zh ? '上月无记录，暂不比较' : 'No prior month on record', 1018, 1170, 36, muted, 480, 'right')
  text(
    zh
      ? '仅统计已有记录  ·  横轴为每两小时的起点'
      : 'Recorded prompts only   /   Each label starts a two-hour slot',
    62,
    1302,
    30,
    muted,
  )
}
