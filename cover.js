// A pair of interpolated radial traces. One revolution represents 24 local hours.
function album(canvas, a, b, caption, tag, example, vinyl, drawing = false, preview = false) {
  const ctx = canvas.getContext('2d')
  const pi = Math.PI,
    turn = pi * 2
  ctx.setTransform(1.35, 0, 0, 1.35, 0, 0)
  ctx.fillStyle = '#15122c'
  ctx.fillRect(0, 0, 1000, 1000)
  const bg = ctx.createLinearGradient(0, 100, 880, 950)
  bg.addColorStop(0, '#41388e')
  bg.addColorStop(0.48, '#221851')
  bg.addColorStop(1, '#0f0c25')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1000, 1000)
  ctx.save()
  ctx.translate(500, 504)
  const disc = ctx.createRadialGradient(0, 0, 20, 0, 0, 491)
  disc.addColorStop(0, '#272254')
  disc.addColorStop(0.59, '#0b0923')
  disc.addColorStop(1, '#09071b')
  const circle = (r, fill) => {
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, turn)
    ctx.fillStyle = fill
    ctx.fill()
  }
  circle(449, disc)
  ctx.lineWidth = 1
  for (let r = 110; r < 450; r += 4) {
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, turn)
    ctx.strokeStyle = r % 12 === 2 ? '#e4dfff20' : '#e4dfff0f'
    ctx.stroke()
  }
  function sample(bins, f) {
    const index = (f * 12 + 12) % 12
    const i = Math.floor(index)
    const k = 0.5 - 0.5 * Math.cos((index - i) * pi)
    return (bins[i] * (1 - k) + bins[(i + 1) % 12] * k) / 15
  }
  function weave(bins, second) {
    const glow = ctx.createLinearGradient(-300, -230, 200, 300)
    const colors = second ? ['#ffb46f', '#ff73bb', '#b57dff'] : ['#76ebff', '#dcff65', '#64f7ba']
    colors.forEach((c, i) => glow.addColorStop(i / 2, c))
    ctx.strokeStyle = glow
    ctx.globalCompositeOperation = 'lighter'
    for (let line = 0; line < 84; line++) {
      const z = line / 83
      ctx.beginPath()
      for (let j = 0; j <= 540; j++) {
        const f = j / 540
        const v = sample(bins, f)
        const theta = f * turn - pi / 2
        const swirl = Math.sin(theta * (second ? 5 : 4) + z * 4 + (second ? 1 : 0))
        const r =
          141 + z * 128 + (78 + 57 * z) * v + swirl * (21 + z * 12) + 23 * Math.cos(theta * 2 + z * 5)
        const phi = theta + (second ? -1 : 1) * (0.1 + z * 0.34) * Math.sin(3 * theta + z * 2)
        ctx.lineTo(r * Math.cos(phi), r * Math.sin(phi))
      }
      ctx.globalAlpha = 0.32 + 0.5 * z
      ctx.lineWidth = line % 9 === 0 ? 2.3 : 1.2
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  }
  weave(a, false)
  if (b) weave(b, true)
  circle(113, '#15132d')
  circle(100, '#f8f1db')
  ctx.fillStyle = '#20192d'
  ctx.textAlign = 'center'
  ctx.font = 'bold 23px Arial'
  ctx.fillText(drawing ? 'PD—02' : 'PD—01', 0, -43)
  ctx.font = 'bold 15px monospace'
  ctx.fillText(b ? 'S T E R E O' : 'S O L O', 0, 58)
  circle(14, '#121025')
  ctx.restore()
  // Reproducible paper grain, generated locally.
  let seed = 486
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  ctx.fillStyle = '#ffffff27'
  if (!preview)
    for (let i = 0; i < 40000; i++) ctx.fillRect(rand() * 1000, rand() * 1000, 1.2, 1.2)
  if (vinyl) vinyl.getContext('2d').drawImage(canvas, 75, 80, 1200, 1200, 0, 0, 1200, 1200)
  ctx.fillStyle = '#faf4e8'
  ctx.textAlign = 'left'
  ctx.font = 'bold 28px Arial'
  ctx.fillText('PromptDuet', 45, 63)
  ctx.textAlign = 'right'
  ctx.font = '21px monospace'
  ctx.fillText(example ? 'DEMO / 120 BPM' : '12 SEC / 120 BPM', 955, 62)
  ctx.textAlign = 'left'
  ctx.font = 'bold 70px Arial'
  ctx.letterSpacing = '-3px'
  ctx.fillText(caption, 42, 949, 690)
  ctx.letterSpacing = '0px'
  ctx.textAlign = 'right'
  ctx.font = 'bold 26px monospace'
  ctx.fillText(tag, 953, 944, 260)
}
