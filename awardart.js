function awardPoster(canvas, award, year, lang, demo, detail = '') {
  const g = canvas.getContext('2d'),
    zh = lang === 'zh'
  const { color, role, name, line, id } = award
  g.save()
  g.setTransform(1, 0, 0, 1, 0, 0)
  const fill = g.createLinearGradient(0, 0, 900, 1350)
  fill.addColorStop(0, '#171328')
  fill.addColorStop(0.48, '#372350')
  fill.addColorStop(1, '#111020')
  g.fillStyle = fill
  g.fillRect(0, 0, 1080, 1350)
  const text = (s, x, y, size, c = '#fff6dc', weight = 700, font = 'system-ui') => {
    g.fillStyle = c
    g.font = weight + ' ' + size + 'px ' + font
    g.textAlign = 'center'
    g.fillText(s, x, y, 946)
  }
  function ring(x, y, r, c, w) {
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    if (w) {
      g.strokeStyle = c
      g.lineWidth = w
      g.stroke()
    } else {
      g.fillStyle = c
      g.fill()
    }
  }
  function star(x, y, r, c) {
    g.fillStyle = c
    g.beginPath()
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        d = i % 2 ? r * 0.25 : r
      g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d)
    }
    g.closePath()
    g.fill()
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24
    g.beginPath()
    g.moveTo(540, 552)
    for (const b of [a, a + 0.055]) g.lineTo(540 + Math.cos(b) * 1260, 552 + Math.sin(b) * 1260)
    g.closePath()
    g.fillStyle = color + '0b'
    g.fill()
  }
  for (const inset of [25, 38]) {
    g.strokeStyle = color
    g.lineWidth = inset === 25 ? 4 : 1
    g.beginPath()
    g.roundRect(inset, inset, 1080 - 2 * inset, 1350 - 2 * inset, 48)
    g.stroke()
  }
  text(
    'P R O M P T D U E T    /    ' + year + (demo ? '    ·    DEMO' : ''),
    540,
    118,
    33,
    color,
    700,
    'monospace',
  )
  text(zh ? '年 度 乐 手 大 赏' : 'THE ANNUAL MUSIC AWARDS', 540, 195, 48)
  ring(540, 557, 294, '#0f0c20')
  for (let i = 0; i < 32; i++)
    ring(540, 557, 290 - i * 5, i % 6 === 0 ? color + '52' : color + '22', 2)
  ring(540, 557, 301, color, 5)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const a = i * 0.126 + 0.05
      g.save()
      g.translate(540 + side * 355 * Math.cos(a), 520 + 355 * Math.sin(a))
      g.rotate(side * (a - 0.6))
      g.fillStyle = color
      g.beginPath()
      g.ellipse(0, 0, 13, 36, 0, 0, Math.PI * 2)
      g.fill()
      g.restore()
    }
    star(540 + side * 360, 377, 61, color)
    star(540 + side * 424, 445, 21, '#fff7cc')
    star(540 + side * 276, 275, 15, '#fff7cc')
  }
  drawPerformer(g, Lineup.member(role, lang), 540, 563, 570)
  g.fillStyle = color
  g.beginPath()
  g.roundRect(386, 813, 308, 67, 34)
  g.fill()
  text(
    'PRESS  ' + String(id + 1).padStart(2, '0') + ' / 10',
    540,
    857,
    31,
    '#221627',
    800,
    'monospace',
  )
  text(name, 540, 1018, zh ? 103 : 87, color, 900)
  text(line, 540, 1100, 42, '#fff5e6', 550)
  if (detail) text(detail, 540, 1175, 34, color)
  text(
    zh ? '✦    你的年度称号是什么？    ✦' : '✦    WHAT’S YOUR TITLE?    ✦',
    540,
    1262,
    34,
    '#fcf1d8',
  )
  g.restore()
}
