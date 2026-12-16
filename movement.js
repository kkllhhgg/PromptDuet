// Keep the playback marker separate so the artwork can stay cached.
function markBeat(canvas, id, second) {
  const g = canvas.getContext('2d')
  g.clearRect(0, 0, 1000, 1000)
  if (second === null || id === 'intro') return
  g.save()
  g.fillStyle = '#fffaf0'
  g.shadowColor = '#ffffff'
  g.shadowBlur = 16
  if (id === 'clock') {
    g.translate(500, 500)
    g.rotate((Math.PI * (second + 0.5)) / 6)
    g.beginPath()
    g.arc(0, -426, 12, 0, 2 * Math.PI)
    g.fill()
  } else if (id === 'months') {
    g.fillRect(48 + second * 78, 895, 46, 7)
  } else {
    g.fillRect(36 + second * 84, 140, 5, 720)
  }
  g.restore()
}

// Square artwork for each movement. Every quantity comes from the selected year.
function paintMovement(canvas, report, scene) {
  const g = canvas.getContext('2d')
  const tau = Math.PI * 2
  const lime = '#d4fb70',
    pink = '#ff92c6',
    lilac = '#ac98ff',
    white = '#fffaf0'
  g.clearRect(0, 0, canvas.width, canvas.height)
  g.save()
  g.scale(canvas.width / 1000, canvas.height / 1000)
  g.translate(500, 500)
  const ring = (x, y, r, color, w) => {
    g.beginPath()
    g.arc(x, y, r, 0, tau)
    if (w) {
      g.strokeStyle = color
      g.lineWidth = w
      g.stroke()
    } else {
      g.fillStyle = color
      g.fill()
    }
  }
  const label = (s, x, y, size, color = white) => {
    g.font = 'bold ' + size + 'px "Segoe UI", sans-serif'
    g.fillStyle = color
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(s, x, y)
  }
  const flare = (x, y, r, color) => {
    g.save()
    g.translate(x, y)
    g.fillStyle = color
    g.beginPath()
    g.moveTo(0, -r)
    for (let i = 0; i < 4; i++) {
      g.quadraticCurveTo(0, 0, r, 0)
      g.rotate(tau / 4)
    }
    g.fill()
    g.restore()
  }
  const { bins, counts, totals, peakHours, peakMonths, duet } = report
  if (scene === 'intro') {
    // Stack elliptical grooves into a twisted, translucent record.
    const colors = [lime, '#68ffe0', lilac, pink, '#ff9661', lime]
    const steps = 360
    for (let i = 0; i < steps; i++) {
      const f = i / steps,
        a = tau * f
      const j = Math.floor(12 * f)
      const blend = (1 - Math.cos((12 * f - j) * Math.PI)) / 2
      const v = (bins[j] * (1 - blend) + bins[(j + 1) % 12] * blend) / 15
      const radius = 300 + 28 * Math.sin(3 * a)
      g.save()
      g.translate(radius * Math.sin(a), -radius * Math.cos(a))
      g.rotate(a + 1.18 * Math.cos(2 * a))
      const grad = g.createLinearGradient(-160, -95, 160, 95)
      const k = Math.floor(f * 4)
      grad.addColorStop(0, colors[k])
      grad.addColorStop(1, colors[k + 1])
      g.beginPath()
      g.ellipse(0, 0, 112 + 82 * v, 66 + 25 * v, 0, 0, tau)
      g.fillStyle = '#0f0d2112'
      g.fill()
      g.lineWidth = 2.6
      g.strokeStyle = grad
      g.stroke()
      g.restore()
    }
    flare(0, 0, 78, white)
    flare(-378, -330, 40, lime)
    flare(360, 349, 54, pink)
  } else if (scene === 'clock') {
    ring(0, 0, 437, '#ffffff35', 2)
    ring(0, 0, 218, '#ffffff40', 2)
    for (let i = 0; i < 120; i++) {
      g.save()
      g.rotate((tau * i) / 120)
      g.fillStyle = i % 10 ? '#ffffff60' : white
      g.fillRect(-2, -435, 4, i % 10 ? 9 : 24)
      g.restore()
    }
    counts.forEach((v, i) => {
      const angle = (tau * (i + 0.5)) / 12 - Math.PI / 2
      const color = peakHours.includes(2 * i) ? lime : lilac
      g.save()
      g.rotate(angle)
      const r = 221 + (172 * v) / Math.max(...counts)
      const grad = g.createLinearGradient(218, 0, r, 0)
      grad.addColorStop(0, color + '48')
      grad.addColorStop(1, color)
      g.beginPath()
      g.arc(0, 0, r, -0.24, 0.24)
      g.arc(0, 0, 218, 0.24, -0.24, true)
      g.fillStyle = grad
      if (v) g.fill()
      g.restore()
      const start = angle - tau / 24
      label(String(2 * i).padStart(2, '0'), 475 * Math.cos(start), 475 * Math.sin(start), 31)
    })
    const theta = (tau * (peakHours[0] + 1)) / 24 - Math.PI / 2
    ring(0, 0, 30, lime)
    ring(0, 0, 12, '#121222')
    g.rotate(theta)
    g.fillStyle = lime
    g.fillRect(22, -5, 164, 10)
    ring(186, 0, 11, lime)
  } else if (scene === 'months') {
    const peak = Math.max(...totals)
    totals.forEach((v, i) => {
      const x = 78 * i - 429
      const h = v ? Math.max(10, (550 * v) / peak) : 4
      const color = peakMonths.includes(i) ? lime : v ? pink : '#ffffff55'
      const grad = g.createLinearGradient(0, 300 - h, 0, 300)
      grad.addColorStop(0, color)
      grad.addColorStop(1, v ? color + '30' : color)
      g.beginPath()
      g.roundRect(x - 30, 300 - h, 60, h, 30)
      g.fillStyle = grad
      g.fill()
      if (peakMonths.includes(i)) flare(x, 245 - h, 34, lime)
      label(String(i + 1).padStart(2, '0'), x, 355, 30, v ? white : '#9994aa')
    })
  } else if (scene === 'duet') {
    for (const [k, notes] of [duet.start, duet.end].entries()) {
      const col = k ? pink : lime
      for (let l = 0; l < 48; l++) {
        g.beginPath()
        for (let i = 0; i <= 440; i++) {
          const x = i / 40
          const j = Math.floor(x),
            f = (1 - Math.cos(Math.PI * (x - j))) / 2
          const value = (notes[j] * (1 - f) + notes[Math.min(11, j + 1)] * f) / 15
          const y =
            (k ? 1 : -1) * (70 + value * (246 - l * 3) + 56 * Math.sin(x * 0.86 + l * 0.047) - l * 2.3)
          g.lineTo((x - 5.5) * 84, y)
        }
        g.lineWidth = 2.6
        g.strokeStyle = col
        g.stroke()
      }
      label(String((k ? report.last : report.first) + 1).padStart(2, '0'), 0, k ? 423 : -423, 48, col)
    }
  }
  g.restore()
}
