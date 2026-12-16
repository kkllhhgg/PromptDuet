function installViewer() {
  const viewer = el('story'),
    year = el('storyYear'),
    stage = el('stage'),
    art = el('art')
  let chapters, report, current
  el('storyCard').onclick = () => {
    const scene = chapters[current]
    const card = storyCard(scene, report, lang, months === sample, art)
    saveCanvas(card, report.year + '.' + scene.id + '.png')
  }
  const score = el('score'),
    play = el('storyPlay')
  let url, frame, beat, soundtrack
  function audioFile() {
    return (soundtrack ??= new Blob([Score.annual(report)], { type: 'audio/wav' }))
  }
  el('storyWav').onclick = () => {
    // A short-lived download URL survives closing the viewer during a save.
    const href = URL.createObjectURL(audioFile())
    download(href, report.year + '.story.wav')
    setTimeout(() => URL.revokeObjectURL(href), 30000)
  }
  const stamp = (t) => '0:' + String(Math.floor(t)).padStart(2, '0')
  function position(time) {
    const scene = chapters[current]
    const progress = Math.min(1, Math.max(0, (time - scene.start) / (scene.end - scene.start)))
    const tick = Math.floor(time)
    if (beat !== tick) {
      beat = tick
      el('storyTime').textContent = stamp(time) + ' / ' + stamp(chapters.at(-1).end)
      markBeat(el('needle'), scene.id, !url || time >= scene.end ? null : tick % 12)
    }
    const bar = el('storyProgress').children[current]
    bar.classList.toggle('playing', progress > 0 && progress < 1)
    bar.style.setProperty('--progress', progress * 100 + '%')
    if (scene.id === 'intro') art.style.setProperty('--angle', time * 9 + 'deg')
  }
  function go(index, seek = true) {
    current = index
    beat = null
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
    if (seek && url) score.currentTime = scene.start
    position(scene.start)
    stage.classList.remove('enter')
    void stage.offsetWidth
    stage.classList.add('enter')
  }
  // Audio is the clock. Dropped animation frames never extend a scene.
  function sync() {
    cancelAnimationFrame(frame)
    if (!viewer.open || !url || !chapters) return
    const time = score.currentTime
    const index = chapters.findLastIndex((scene) => time >= scene.start)
    if (index !== current) go(index, false)
    position(time)
    if (!score.paused) frame = requestAnimationFrame(sync)
  }
  function transport() {
    play.textContent = score.paused ? '▶  ' + t('filmPlay') : 'Ⅱ  ' + t('filmPause')
    sync()
  }
  function clearAudio() {
    cancelAnimationFrame(frame)
    score.pause()
    if (url) URL.revokeObjectURL(url)
    url = null
    soundtrack = null
    score.removeAttribute('src')
    score.load()
    el('storyError').textContent = ''
    transport()
  }
  play.onclick = async () => {
    if (!score.paused) return score.pause()
    el('storyError').textContent = ''
    if (!url) {
      url = URL.createObjectURL(audioFile())
      score.src = url
      beat = null
      score.currentTime = chapters[current].start
    }
    if (score.ended) go(0)
    try {
      await score.play()
    } catch (error) {
      if (error.name !== 'AbortError' && viewer.open) el('storyError').textContent = t('audioFail')
    }
  }
  score.onplay = score.onpause = score.onended = transport
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) score.pause()
  })
  function loadYear() {
    clearAudio()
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
    clearAudio()
    start = null
    chapters = report = null
    markBeat(el('needle'), '', null)
    art.getContext('2d').clearRect(0, 0, art.width, art.height)
    for (const id of ['track', 'chapter', 'value', 'caption', 'detail', 'storySource'])
      el(id).textContent = ''
  }
}
