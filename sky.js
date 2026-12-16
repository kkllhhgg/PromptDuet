// Stable Fibonacci-sphere slots prevent stars jumping when a new month appears.
const Sky = (() => {
  const tau = 2 * Math.PI
  const colors = ['#bdaaff', '#8ce8fd', '#ffb2d7', '#e2ffa3', '#ffc488', '#8bffe4']
  const color = (id) => colors[id % colors.length]
  function project(node, size, yaw, pitch, zoom) {
    const a = node.id * 2.399963 + 0.65 + yaw
    const y = 1 - (2 * (((node.id * 7) % size) + 0.5)) / size
    const r = Math.sqrt(1 - y * y)
    const z = r * Math.sin(a)
    const depth = z * Math.cos(pitch) + y * Math.sin(pitch)
    const scale = (zoom * 3) / (3 - depth)
    return {
      x: r * Math.cos(a) * scale,
      y: (y * Math.cos(pitch) - z * Math.sin(pitch)) * scale,
      depth,
      scale,
    }
  }
  function draw(canvas, graph, view, lang, labels = true) {
    const g = canvas.getContext('2d'),
      w = canvas.width,
      h = canvas.height
    const unit = Math.min(w, h) / 740,
      wide = Math.min(w / h, 1.7)
    const cx = w / 2,
      cy = h / 2
    const { yaw, pitch, zoom, selected } = view
    function disk(x, y, r, c) {
      g.beginPath()
      g.arc(x, y, r, 0, tau)
      g.fillStyle = c
      g.fill()
    }
    function glow(x, y, r, c) {
      const fill = g.createRadialGradient(x, y, 0, x, y, r)
      fill.addColorStop(0, c)
      fill.addColorStop(1, c.slice(0, 7) + '00')
      disk(x, y, r, fill)
    }
    g.fillStyle = '#0a0920'
    g.fillRect(0, 0, w, h)
    glow(cx, cy, 515 * unit, '#422676bf')
    glow(cx * 0.42, cy * 1.2, 330 * unit, '#14467375')
    glow(cx * 1.57, cy * 0.55, 310 * unit, '#70266355')
    let seed = 475
    const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    for (let i = 0; i < 1100; i++)
      disk(rand() * w, rand() * h, (rand() ** 4 * 1.5 + 0.4) * unit, i % 9 ? '#b7b7ff69' : '#ffffffbd')
    g.save()
    g.translate(cx, cy)
    g.rotate(-0.38)
    for (let i = 0; i < 6; i++) {
      g.beginPath()
      g.ellipse(0, 0, (205 + 48 * i) * unit, (85 + 22 * i) * unit, 0, 0, tau)
      g.strokeStyle = '#b8aaff24'
      g.lineWidth = unit
      g.stroke()
    }
    g.restore()
    const max = graph.nodes[0]?.count || 1
    const stars = graph.nodes.map((n) => {
      const v = project(n, Topics.size, yaw, pitch, zoom)
      return {
        ...n,
        x: graph.nodes.length === 1 ? cx : cx + v.x * unit * 282 * wide,
        y: graph.nodes.length === 1 ? cy : cy + v.y * unit * 275,
        z: v.depth,
        r: (5 + 11 * Math.sqrt(n.count / max)) * unit * Math.sqrt(v.scale),
      }
    })
    const byId = new Map(stars.map((s) => [s.id, s]))
    const linked = new Set([selected])
    for (const e of graph.edges) {
      const active = e.a === selected || e.b === selected
      if (active) {
        linked.add(e.a)
        linked.add(e.b)
      }
      const p = byId.get(e.a),
        q = byId.get(e.b)
      g.beginPath()
      g.moveTo(p.x, p.y)
      g.lineTo(q.x, q.y)
      g.strokeStyle = active ? '#f0edffc0' : '#b3a0ff32'
      g.lineWidth = unit * (active ? 1.7 : 0.75) * (1 + Math.sqrt(e.weight / graph.edges[0].weight))
      g.stroke()
    }
    stars.sort((a, b) => a.z - b.z)
    for (const s of stars) {
      const c = color(s.id),
        active = s.id === selected
      g.globalAlpha = linked.has(s.id) ? 1 : 0.67
      glow(s.x, s.y, s.r * 4, c + '80')
      const ball = g.createRadialGradient(s.x - s.r * 0.38, s.y - s.r * 0.45, 0, s.x, s.y, s.r)
      ball.addColorStop(0, '#ffffff')
      ball.addColorStop(0.48, c)
      ball.addColorStop(1, c + '95')
      disk(s.x, s.y, s.r, ball)
      g.globalAlpha = 1
      if (active) {
        g.beginPath()
        g.arc(s.x, s.y, s.r + 8 * unit, 0, tau)
        g.lineWidth = 2.5 * unit
        g.strokeStyle = '#e0ff89'
        g.stroke()
        const d = s.r + 15 * unit
        for (const dir of [-1, 1]) {
          g.fillStyle = '#e0ff89'
          g.fillRect(s.x + dir * d - unit, s.y - 3 * unit, 2 * unit, 6 * unit)
        }
      }
    }
    if (labels) {
      const occupied = []
      const fs = Math.max(15 * unit, w * 0.017, canvas.clientWidth ? (w / canvas.clientWidth) * 12 : 0)
      g.font = '600 ' + fs + 'px "Segoe UI",sans-serif'
      g.textBaseline = 'middle'
      g.textAlign = 'center'
      const order = [...stars].sort(
        (a, b) => Number(b.id === selected) - Number(a.id === selected) || b.count - a.count,
      )
      for (const s of order.slice(0, w / h < 1.1 ? 9 : 15)) {
        const title = Topics.label(s.id, lang)
        const width = g.measureText(title).width + fs,
          height = fs * 1.55
        const x = Math.max(4, Math.min(w - width - 4, s.x - width / 2))
        for (const dir of [1, -1]) {
          const y = s.y + dir * (s.r + fs * 1.55) - height / 2
          if (y < 0 || y + height > h) continue
          if (
            s.id !== selected &&
            (occupied.some(
              (b) => x < b.x + b.width && x + width > b.x && y < b.y + height && y + height > b.y,
            ) ||
              stars.some(
                (o) =>
                  o.id !== s.id &&
                  o.x + o.r > x &&
                  o.x - o.r < x + width &&
                  o.y + o.r > y &&
                  o.y - o.r < y + height,
              ))
          )
            continue
          occupied.push({ x, y, width })
          g.fillStyle = s.id === selected ? '#dcfa8c' : '#100e29ec'
          g.beginPath()
          g.roundRect(x, y, width, height, fs * 0.45)
          g.fill()
          g.fillStyle = s.id === selected ? '#151323' : '#f7f2ff'
          g.fillText(title, x + width / 2, y + height / 2)
          break
        }
      }
    }
    return stars
  }
  return { draw, project, color }
})()
if (typeof module !== 'undefined') module.exports = Sky
