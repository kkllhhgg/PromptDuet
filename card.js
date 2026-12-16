// Render one self-contained 9:16 card. Never sample the screen or the studio mix.
function storyCard(scene, report, lang, demo, art) {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1920
  const g = canvas.getContext('2d')
  const zh = lang === 'zh'
  const accent = scene.id === 'months' ? '#ff92c6' : '#d4fb70'
  const white = '#fffaf0'
  const bg = g.createRadialGradient(635, 520, 10, 540, 780, 1200)
  bg.addColorStop(0, scene.id === 'months' ? '#602348' : '#392560')
  bg.addColorStop(1, '#0f0e1c')
  g.fillStyle = bg
  g.fillRect(0, 0, 1080, 1920)
  function text(str, x, y, size, color = white, weight = 600, limit = 940, align = 'center') {
    const font = (px) => weight + ' ' + px + 'px "Segoe UI", Arial, "Microsoft YaHei", sans-serif'
    g.font = font(size)
    const width = g.measureText(str).width
    if (width > limit) g.font = font(Math.floor((size * limit) / width))
    g.fillStyle = color
    g.textAlign = align
    g.fillText(str, x, y)
  }
  text('✳ PromptDuet', 68, 118, 52, white, 750, 550, 'left')
  text(demo ? (zh ? '演示数据' : 'DEMO DATA') : 'AI WRAPPED', 1012, 114, 34, accent, 650, 415, 'right')
  g.drawImage(art, 60, 166, 960, 960)
  text('AI WRAPPED   /   ' + report.year, 540, 1230, 36, accent)
  text(scene.title, 540, 1340, 65)
  text(scene.value, 540, 1555, 193, accent, 800)
  text(scene.caption, 540, 1668, 48, white)
  g.fillStyle = '#ffffff38'
  g.fillRect(68, 1762, 944, 2)
  text('github.com/kkllhhgg/PromptDuet', 540, 1840, 34, '#d8d3e9', 500)
  return canvas
}
