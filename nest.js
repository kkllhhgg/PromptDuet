function paintNest(canvas, artist, rank, time, jump) {
  const g = canvas.getContext('2d'),
    c = artist.light
  g.save()
  g.scale(2, 2)
  const grad = g.createLinearGradient(0, 0, 0, 238)
  grad.addColorStop(0, '#171030')
  grad.addColorStop(0.62, artist.dark)
  grad.addColorStop(1, '#f5ad99')
  g.fillStyle = grad
  g.fillRect(0, 0, 380, 240)
  function oval(x, y, w, h, color) {
    g.fillStyle = color
    g.beginPath()
    g.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    g.fill()
  }
  oval(297, 65, 33, 33, '#fff2bf')
  for (let i = 1; i < 39; i++) {
    const x = (i * 137) % 379,
      y = (i * i * 37) % 126
    g.globalAlpha = 0.65 + 0.3 * Math.sin(i + time * 2)
    g.fillStyle = '#fffadc'
    g.fillRect(x, y, 2, 2)
    if (i % 5 === 0) {
      g.fillRect(x - 3, y, 8, 2)
      g.fillRect(x, y - 3, 2, 8)
    }
  }
  g.globalAlpha = 1
  for (let i = 0; i < 22; i++) {
    const x = i * 19,
      y = 109 + ((i * 37) % 59)
    g.fillStyle = i % 2 ? '#36275b' : '#493767'
    g.fillRect(x, y, 18, 95)
    for (let j = 0; j < 7; j++)
      if ((i + j) % 3) {
        g.fillStyle = (i + j) % 2 ? '#ffca9a' : '#b599d3'
        g.fillRect(x + 4, y + 6 + j * 10, 4, 4)
      }
  }
  g.fillStyle = '#211835'
  g.fillRect(0, 180, 380, 60)
  g.fillStyle = c
  g.fillRect(0, 180, 380, 3)
  oval(190, 206, 107, 21, '#100c22')
  oval(190, 202, 85, 15, c)
  oval(190, 201, 81, 13, '#372153')
  for (let i = 0; i < rank; i++) {
    const x = [55, 324, 77, 302, 190][i],
      y = [132, 128, 61, 158, 23][i] + Math.sin(time * 2 + i) * 4
    g.fillStyle = '#fff6b7'
    g.font = 'bold 24px system-ui'
    g.fillText('✦', x - 10, y)
  }
  if (rank >= 3) {
    for (const x of [24, 311]) {
      g.fillStyle = '#100e21'
      g.fillRect(x, 160, 45, 55)
      oval(x + 22, 185, 17, 17, artist.dark)
      oval(x + 22, 185, 9, 9, c)
    }
  }
  const bounce = Math.sin(time * 2) * 3 - 26 * jump
  drawPerformer(g, artist, 190, 117 + bounce, 189 + 8 * jump)
  if (jump > 0) {
    g.font = '24px system-ui'
    g.fillStyle = '#fff4bd'
    g.fillText('♫', 264, 93 - 30 * jump)
    g.fillText('♥', 93, 83 - 18 * jump)
  }
  g.restore()
}
