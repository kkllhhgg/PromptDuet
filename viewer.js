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
  viewer.onclose = () => {
    if (viewer.open) return
    chapters = report = null
    art.getContext('2d').clearRect(0, 0, art.width, art.height)
    for (const id of ['track', 'chapter', 'value', 'caption', 'detail', 'storySource'])
      el(id).textContent = ''
  }
}
