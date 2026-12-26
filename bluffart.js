function bluffCard(canvas, round, year, zh, demo, reveal) {
  const g = canvas.getContext('2d'),
    ink = '#151339',
    lime = '#e0fc64',
    paper = '#fff7df',
    blue = '#5043eb',
    pink = '#ff9fc5'
  const tr = (en, cn) => (zh ? cn : en)
  function box(x, y, w, h, r, c) {
    g.fillStyle = c
    g.beginPath()
    g.roundRect(x, y, w, h, r)
    g.fill()
  }
  function circle(x, y, r, c) {
    g.fillStyle = c
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g.fill()
  }
  function type(text, x, y, size, color, width, align = 'left') {
    g.fillStyle = color
    g.textAlign = align
    g.textBaseline = 'middle'
    g.font = '900 ' + size + 'px system-ui,sans-serif'
    g.fillText(text, x, y, width)
  }
  g.save()
  box(0, 0, 1080, 1350, 0, blue)
  for (let x = 15; x < 1080; x += 24)
    for (let y = 12; y < 1350; y += 24) circle(x, y, 2, '#ffffff29')
  box(56, 54, 968, 1242, 40, ink)
  box(56, 54, 968, 370, 40, lime)
  box(56, 384, 968, 40, 0, lime)
  type('PROMPTDUET   /   ' + year + (demo ? '   •   DEMO' : ''), 99, 120, 32, ink, 590)
  type(tr('TWO TRUTHS', '两句真话'), 95, 229, 90, ink, 530)
  type(tr('ONE LIE.', '一句假话。'), 95, 334, 110, blue, 580)
  // A winking record with a scalloped pink rim.
  g.save()
  g.translate(832, 240)
  g.rotate(-0.2)
  for (let i = 0; i < 24; i++) {
    g.rotate(Math.PI / 12)
    circle(0, -146, 26, pink)
  }
  circle(0, 0, 149, ink)
  for (let i = 0; i < 6; i++) {
    circle(0, 0, 135 - i * 8, '#49416e')
    circle(0, 0, 132 - i * 8, ink)
  }
  circle(0, 0, 86, pink)
  box(-41, -40, 17, 46, 9, ink)
  box(20, -23, 37, 12, 6, ink)
  g.beginPath()
  g.arc(0, 9, 43, 0.2, Math.PI - 0.2)
  g.strokeStyle = ink
  g.lineWidth = 11
  g.stroke()
  g.restore()
  type(
    tr('MY AI PROMPTS   /   FIND THE LIE', '我的 AI 提问记录   /   猜猜哪句是假的'),
    102,
    494,
    37,
    paper,
    880,
  )
  round.lines.forEach((line, i) => {
    const y = 555 + i * 162,
      hit = reveal && i === round.lie
    box(96, y, 888, 138, 26, hit ? pink : paper)
    circle(173, y + 69, 43, hit ? ink : blue)
    type('ABC'[i], 173, y + 69, 48, paper, 64, 'center')
    type(line, 244, y + 69, 43, ink, 708)
  })
  for (let x = 90; x < 1000; x += 30) box(x, 1068, 16, 3, 1, '#786fa9')
  for (const x of [56, 1024]) circle(x, 1070, 24, blue)
  type(
    reveal
      ? tr('THE LIE   /   ', '假话   /   ') + 'ABC'[round.lie]
      : tr('REPLY   /   A, B OR C?', '回复 A、B 或 C，押哪句？'),
    100,
    1145,
    48,
    reveal ? pink : lime,
    880,
  )
  type(
    reveal
      ? tr('Truth: ', '真相：') + round.correction
      : tr(
          'Make yours  •  github.com/kkllhhgg/PromptDuet',
          '来出题  •  github.com/kkllhhgg/PromptDuet',
        ),
    100,
    1222,
    35,
    paper,
    880,
  )
  g.restore()
}
