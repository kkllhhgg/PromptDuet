// Original performers in a 600-unit square. Shared geometry keeps the silhouettes
// recognizable at thumbnail size and on large printed passes.
function drawPerformer(g, member, x, y, size) {
  const { id, light, dark } = member
  const ink = '#171328',
    milk = '#fff6db',
    black = '#302845'
  g.save()
  g.translate(x, y)
  g.scale(size / 600, size / 600)
  g.lineJoin = g.lineCap = 'round'
  const gradient = (top, bottom, from = -180, to = 175) => {
    const fill = g.createLinearGradient(0, from, 0, to)
    fill.addColorStop(0, top)
    fill.addColorStop(1, bottom)
    return fill
  }
  const paint = (fill, stroke = ink, w = 10) => {
    if (fill) {
      g.fillStyle = fill
      g.fill()
    }
    if (stroke) {
      g.strokeStyle = stroke
      g.lineWidth = w
      g.stroke()
    }
  }
  const oval = (x, y, rx, ry, fill, stroke, w) => {
    g.beginPath()
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    paint(fill, stroke, w)
  }
  const path = (p, fill, stroke, w) => {
    const shape = new Path2D(p)
    if (fill) {
      g.fillStyle = fill
      g.fill(shape)
    }
    if (stroke) {
      g.strokeStyle = stroke
      g.lineWidth = w
      g.stroke(shape)
    }
  }
  const box = (x, y, w, h, r, fill, stroke, sw) => {
    g.beginPath()
    g.roundRect(x, y, w, h, r)
    paint(fill, stroke, sw)
  }
  const mirror = (draw) => {
    for (const sign of [-1, 1]) {
      g.save()
      g.scale(sign, 1)
      draw(sign)
      g.restore()
    }
  }
  const fur = gradient(light, dark)
  // Padded headphone arch, tucked behind the ears.
  path('M-220 26 Q-218 -216 0 -216 Q218 -216 220 26', null, ink, 44)
  path('M-220 26 Q-218 -216 0 -216 Q218 -216 220 26', null, '#554b78', 25)
  path('M-201 -72 Q-150 -220 14 -222', null, '#d8ccff', 5)
  if (id === 'jelly') {
    for (let i = -2; i <= 2; i++) {
      g.save()
      g.translate(i * 64, 0)
      const p = 'M0 97 C-58 165 44 172 0 ' + (221 - Math.abs(i) * 16)
      path(p, null, ink, 46)
      path(p, null, i % 2 ? light : dark, 30)
      g.restore()
    }
    path(
      'M-201 64 C-189 -254 189 -254 201 64 Q210 168 133 134 Q66 180 0 136 Q-62 180 -132 136 Q-210 168 -201 64Z',
      fur,
    )
  } else if (id === 'egg') {
    path('M0 -191 C176 -191 281 196 0 196 C-281 196 -176 -191 0 -191Z', gradient(milk, light))
  } else {
    mirror(() => {
      if (id === 'bear') {
        oval(143, -113, 75, 74, fur)
        oval(143, -113, 42, 40, '#ffcbbe', ink, 7)
      }
      if (id === 'finch') path('M65 -90 Q106 -201 26 -202 Q-4 -200 0 -117', fur)
      if (id === 'rabbit') {
        g.rotate(0.24)
        oval(95, -164, 55, 130, light)
        oval(95, -181, 25, 83, '#ffede9', null)
      }
      if (['fox', 'cat', 'owl'].includes(id)) {
        const ear =
          id === 'owl'
            ? 'M48 -104 L197 -178 Q197 -91 160 -31Z'
            : 'M45 -97 Q157 -270 181 -212 Q201 -154 177 -24Z'
        path(ear, fur)
        if (id !== 'owl') path('M97 -98 L158 -179 L151 -68Z', id === 'fox' ? ink : '#ffb3cf', null)
      }
    })
    if (id === 'fox' || id === 'cat')
      path(
        'M0 -137 Q169 -140 188 30 L227 83 Q171 179 0 193 Q-171 179 -227 83 L-188 30 Q-169 -140 0 -137Z',
        fur,
      )
    else oval(0, 23, 199, 167, fur)
    if (id === 'fox')
      path('M-203 79 Q-102 27 0 113 Q102 27 203 79 Q152 173 0 187 Q-152 173 -203 79', milk, null)
    if (id === 'cat') path('M-9 -128 Q-12 -24 -37 40 L-69 111 Q-7 155 69 111 Q6 0 9 -128Z', milk, null)
    if (id === 'bear' || id === 'rabbit') oval(0, 103, 79, 56, milk, null)
    if (id === 'finch') oval(0, 129, 109, 50, milk, null)
  }
  // Over-ear monitors with ribbed cups.
  mirror(() => {
    box(179, -45, 71, 154, 30, black, ink, 11)
    box(220, -23, 48, 112, 20, gradient('#796d9f', '#3c355f', -23, 93), ink, 9)
    box(197, -24, 10, 104, 5, '#80749c', null)
    box(237, 5, 12, 51, 6, light, null)
  })
  mirror((sign) => {
    if (id === 'owl') oval(78, 18, 80, 85, milk, ink, 7)
    const eyeX = id === 'owl' ? 78 : 82
    const eyeY = id === 'owl' ? 21 : 26
    const wink = (id === 'fox' || id === 'finch') && sign === 1
    if (wink) path('M54 34 Q81 -6 112 34', null, ink, 17)
    else {
      const radius = id === 'owl' ? 50 : 32
      oval(eyeX, eyeY, radius, radius + 10, ink, null)
      oval(eyeX - 8 * sign, eyeY - 16, 11, 13, milk, null)
      oval(eyeX + 10 * sign, eyeY + 10, 5, 5, light, null)
    }
    oval(id === 'owl' ? 128 : 123, id === 'owl' ? 102 : 87, 24, 11, '#ff7995', null)
    if (id === 'cat') {
      path('M135 63 L177 58 M136 80 L170 88', null, ink, 6)
    }
  })
  if (id === 'finch' || id === 'owl') path('M-34 65 Q0 42 34 65 L0 96Z', '#ffb521', ink, 8)
  else if (id === 'egg' || id === 'jelly') path('M-27 64 Q0 104 27 64', null, ink, 10)
  else {
    path('M-31 95 Q-10 107 0 85 Q10 107 31 95', null, ink, 8)
    path('M-18 69 Q-19 54 0 56 Q19 54 18 69 L0 87Z', ink, null)
  }
  if (id === 'egg') path('M-70 -155 L-39 -133 L-50 -108 L-12 -80', null, ink, 9)
  else if (id === 'cat') path('M-71 -103 L-64 -69 M-46 -112 L-39 -77', null, dark, 13)
  else if (id === 'jelly') oval(-66, -91, 35, 12, milk, null)
  else path('M-25 -87 L-3 -87 L-12 -58 L27 -102 L5 -102 L15 -124Z', milk, null)
  g.restore()
}
