// A two-colour gig poster. Both halves come from public role IDs.
function paintBand(canvas, band, lang, demo) {
  const {
    artists: [a, b],
    name,
    number,
  } = band
  const g = canvas.getContext('2d'),
    ink = '#171328',
    white = '#fff6df'
  const zh = lang === 'zh'
  g.save()
  g.scale(canvas.width / 1080, canvas.height / 1350)
  const text = (s, x, y, size, color, width, weight = 800) => {
    g.font = weight + ' ' + size + 'px "Segoe UI",Arial,"Microsoft YaHei",sans-serif'
    g.fillStyle = color
    g.textAlign = 'center'
    g.fillText(s, x, y, width)
  }
  g.fillStyle = ink
  g.fillRect(0, 0, 1080, 1350)
  const grad = g.createLinearGradient(0, 0, 1080, 0)
  grad.addColorStop(0, a.light)
  grad.addColorStop(1, b.light)
  g.fillStyle = grad
  g.fillRect(0, 0, 1080, 114)
  text('✳ PromptDuet', 214, 78, 53, ink, 350)
  text(
    (demo ? 'DEMO   /   ' : '') + 'BAND    ' + String(number).padStart(2, '0') + '   /   36',
    800,
    73,
    36,
    ink,
    450,
  )
  text(name, 540, 295, zh ? 141 : 152, white, 978, 900)
  text(a.name + '   ×   ' + b.name, 540, 380, 55, white, 950, 650)
  g.save()
  g.beginPath()
  g.rect(0, 429, 1080, 633)
  g.clip()
  g.fillStyle = grad
  g.fillRect(0, 429, 1080, 633)
  g.translate(540, 747)
  for (let i = 0; i < 40; i++) {
    g.rotate(Math.PI / 20)
    g.fillStyle = '#fff9e960'
    g.beginPath()
    g.moveTo(0, 0)
    g.lineTo(900, -41)
    g.lineTo(900, 41)
    g.fill()
  }
  for (const [dir, who] of [
    [-1, a],
    [1, b],
  ]) {
    g.save()
    g.translate(dir * 255, 0)
    g.rotate(-dir * 0.12)
    for (const [r, color] of [
      [288, ink],
      [267, white],
      [257, ink],
      [238, who.dark],
    ]) {
      g.fillStyle = color
      g.beginPath()
      g.arc(0, 0, r, 0, Math.PI * 2)
      g.fill()
    }
    drawPerformer(g, who, 0, 12, 532)
    g.restore()
  }
  g.fillStyle = ink
  g.beginPath()
  g.arc(0, 0, 63, 0, Math.PI * 2)
  g.fill()
  text('✦', 0, 33, 90, white, 96)
  g.restore()
  text(zh ? '下一场，谁来合奏？' : 'Who’s playing the next show?', 540, 1193, 56, white, 970)
  text('github.com/kkllhhgg/PromptDuet', 540, 1280, 38, a.light, 950, 600)
  g.restore()
}
