function installViewer() {
  const viewer = el('story'),
    year = el('storyYear'),
    stage = el('stage'),
    art = el('art')
  let chapters, report, current
  function go(index) {
    current = index
    const scene = chapters[index]
    viewer.dataset.scene = scene.id
    el('track').textContent =
      'AI WRAPPED  /  ' + report.year + '   ·   0' + (index + 1) + ' / 0' + chapters.length
    el('chapter').textContent = scene.title
    for (const id of ['value', 'caption', 'detail']) el(id).textContent = scene[id]
    el('value').className = scene.value.length > 11 ? 'extra' : scene.value.length > 6 ? 'long' : ''
    el('back').disabled = index === 0
    el('forward').textContent = t(index === chapters.length - 1 ? 'replay' : 'next')
    el('storyProgress').replaceChildren(
      ...chapters.map((_, i) => {
        const bar = document.createElement('i')
        if (i <= index) bar.className = 'read'
        return bar
      }),
    )
    paintMovement(art, report, scene.id)
    stage.classList.remove('enter')
    void stage.offsetWidth
    stage.classList.add('enter')
  }
  function loadYear() {
    report = Duet.yearly(months, year.value)
    chapters = storyChapters(report, lang)
    go(0)
  }
  el('review').onclick = () => {
    music.pause()
    if (key) year.value = key.slice(0, 4)
    else year.selectedIndex = 0
    el('storySource').textContent = t(months === sample ? 'sample' : 'local')
    viewer.showModal()
    loadYear()
  }
  year.onchange = loadYear
  el('storyClose').onclick = () => viewer.close()
  el('back').onclick = () => go(current - 1)
  el('forward').onclick = () => go((current + 1) % chapters.length)
  function step(direction) {
    const target = current + direction
    if (target >= 0 && target < chapters.length) go(target)
  }
  viewer.onkeydown = (event) => {
    if (event.target === year || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }
  let start
  stage.onpointerdown = (event) => {
    start = event.isPrimary && event.pointerType === 'touch' ? event : null
  }
  stage.onpointercancel = () => (start = null)
  stage.onpointerup = (event) => {
    if (!start || event.pointerId !== start.pointerId) return
    const dx = event.clientX - start.clientX
    const dy = event.clientY - start.clientY
    start = null
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1)
  }
  viewer.onclose = () => {
    if (viewer.open) return
    start = null
    chapters = report = null
    art.getContext('2d').clearRect(0, 0, art.width, art.height)
    for (const id of ['track', 'chapter', 'value', 'caption', 'detail', 'storySource'])
      el(id).textContent = ''
  }
}
