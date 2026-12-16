// The poster renderer receives a character, never raw counts or an activity code.
function paintPass(canvas, member, lang, demo, badgeName = '') {
  const g = canvas.getContext('2d')
  const zh = lang === 'zh'
  const ink = '#171328',
    paper = '#fff8e7',
    accent = member.light
  const number = String(Cast.ids.indexOf(member.id) + 1).padStart(2, '0')
  g.save()
  g.scale(canvas.width / 1080, canvas.height / 1350)
  const type = (
    str,
    x,
    y,
    size,
    color = ink,
    weight = 700,
    max = 965,
    align = 'center',
    mono = false,
  ) => {
    const font = (n) =>
      weight +
      ' ' +
      n +
      'px ' +
      (mono ? 'Consolas, monospace' : '"Segoe UI",Arial,"Microsoft YaHei",sans-serif')
    g.font = font(size)
    if (g.measureText(str).width > max)
      g.font = font(Math.floor((size * max) / g.measureText(str).width))
    g.textAlign = align
    g.fillStyle = color
    g.fillText(str, x, y)
  }
  const disk = (x, y, r, color) => {
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g.fillStyle = color
    g.fill()
  }
  const spark = (x, y, r, color) => {
    g.save()
    g.translate(x, y)
    g.beginPath()
    g.moveTo(0, -r)
    for (let i = 0; i < 4; i++) {
      g.quadraticCurveTo(0, 0, r, 0)
      g.rotate(Math.PI / 2)
    }
    g.fillStyle = color
    g.fill()
    g.restore()
  }
  g.fillStyle = accent
  g.fillRect(0, 0, 1080, 1350)
  const wash = g.createRadialGradient(540, 625, 120, 540, 625, 640)
  wash.addColorStop(0, paper)
  wash.addColorStop(1, accent)
  g.fillStyle = wash
  g.fillRect(0, 0, 1080, 1134)
  for (let j = 0; j < 32; j++)
    for (let i = 0; i < 44; i++) {
      const x = i * 26,
        y = j * 26 + 248
      const size = 3 * Math.max(0, 1 - Math.abs(y - 653) / 400)
      disk(x, y, size, '#17132835')
    }
  g.fillStyle = ink
  g.fillRect(0, 0, 1080, 114)
  type('✳ PromptDuet', 54, 78, 54, paper, 800, 545, 'left')
  type(
    (demo ? 'DEMO  /  ' : '') + 'AI BAND   ' + number + ' / 08',
    1025,
    73,
    33,
    accent,
    700,
    535,
    'right',
    true,
  )
  type(member.name, 540, 287, zh ? 141 : 158, ink, 900)
  disk(540, 660, 323, ink)
  for (let r = 138; r <= 315; r += 9) {
    g.beginPath()
    g.arc(540, 660, r, 0, Math.PI * 2)
    g.strokeStyle = '#fdf4ff24'
    g.lineWidth = 2
    g.stroke()
  }
  disk(540, 660, 272, paper)
  drawPerformer(g, member, 540, 687, 744)
  spark(158, 475, 81, ink)
  spark(906, 826, 85, ink)
  spark(910, 457, 38, ink)
  spark(171, 846, 34, ink)
  type('“' + member.line + '”', 540, 1077, 50)
  g.fillStyle = paper
  g.fillRect(0, 1135, 1080, 215)
  g.strokeStyle = ink
  g.lineWidth = 4
  g.setLineDash([13, 12])
  g.beginPath()
  g.moveTo(0, 1135)
  g.lineTo(1080, 1135)
  g.stroke()
  disk(0, 1135, 33, ink)
  disk(1080, 1135, 33, ink)
  type(
    badgeName ? '★ ' + badgeName : zh ? '和我组队吗？' : 'Who’s in your band?',
    56,
    1232,
    59,
    ink,
    800,
    735,
    'left',
  )
  type('github.com/kkllhhgg/PromptDuet', 57, 1301, 34, ink, 600, 740, 'left', true)
  for (let i = 0; i < 12; i++) {
    const h = 36 + 78 * Math.abs(Math.sin(i * 0.78 + Number(number)))
    g.fillStyle = ink
    g.fillRect(814 + 18 * i, 1241 - h / 2, 11, h)
  }
  g.restore()
}
