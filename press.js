function installPress() {
  const room = el('pressRoom'),
    pad = el('pressPad'),
    player = el('pressAudio'),
    vinyl = el('pressDisc'),
    art = el('pressArt')
  const tr = (en, cn) => (lang === 'zh' ? cn : en)
  const hour = (i) => String(i * 2).padStart(2, '0')
  const code = el('pressCode'),
    note = el('pressNote')
  function hideCode() {
    code.hidden = note.hidden = true
    code.value = note.textContent = ''
  }
  let bins = Groove.preset(2),
    preset = 2,
    stroke,
    url,
    wav,
    frame
  function stop() {
    wav = null
    player.pause()
    if (url) {
      player.removeAttribute('src')
      player.load()
      URL.revokeObjectURL(url)
      url = null
    }
  }
  function labels() {
    const names = tr(
      ['Sunrise', 'Daylight', 'Sunset', 'Midnight'],
      ['晨光', '午后', '日落', '深夜'],
    )
    Array.from(el('pressStyles').children).forEach((btn, i) => {
      btn.textContent = names[i]
      btn.setAttribute('aria-pressed', preset === i)
    })
    el('pressName').textContent = preset === null ? tr('Freestyle', '自由绘制') : names[preset]
  }
  function paint() {
    if (!room.open) return
    const empty = !bins.some(Boolean)
    vinyl.style.opacity = empty ? '.25' : '1'
    if (empty) {
      vinyl.width = 1200
      art.width = 1350
      return
    }
    album(
      art,
      Duet.quantize(bins),
      null,
      preset === null ? 'Freestyle' : ['Sunrise', 'Daylight', 'Sunset', 'Midnight'][preset],
      'HAND DRAWN',
      false,
      vinyl,
      true,
      Boolean(stroke),
    )
  }
  function update() {
    hideCode()
    stop()
    labels()
    const empty = !bins.some(Boolean)
    el('pressPlay').disabled = empty
    for (const button of el('pressExports').children) button.disabled = empty
    el('pressHint').textContent = empty
      ? tr('Draw a line to begin.', '画一条线，开始制作。')
      : tr(
          'Drag across the bars. Higher means more active.',
          '左右划出一天的节奏，越高代表越活跃。',
        )
    Array.from(pad.children).forEach((slot, i) => {
      slot.style.setProperty('--level', (bins[i] / 15) * 100 + '%')
      const input = slot.firstElementChild
      input.value = bins[i]
      input.setAttribute('aria-label', hour(i) + ':00–' + hour(i + 1) + ':00')
    })
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(paint)
  }
  function edit(e) {
    const r = pad.getBoundingClientRect()
    const point = Groove.point((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    preset = null
    bins = Groove.draw(bins, stroke.last || point, point)
    stroke.last = point
    update()
  }
  pad.onpointerdown = (e) => {
    if (stroke || e.button !== 0) return
    e.preventDefault()
    pad.setPointerCapture(e.pointerId)
    stroke = { id: e.pointerId }
    edit(e)
  }
  pad.onpointermove = (e) => {
    if (e.pointerId === stroke?.id) edit(e)
  }
  pad.onlostpointercapture = (e) => {
    if (e.pointerId === stroke?.id) {
      stroke = null
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(paint)
    }
  }
  for (let i = 0; i < 12; i++) {
    const slot = document.createElement('div'),
      input = document.createElement('input')
    input.type = 'range'
    input.min = 0
    input.max = 15
    input.oninput = () => {
      preset = null
      bins[i] = Number(input.value)
      update()
    }
    slot.append(input)
    pad.append(slot)
  }
  for (let i = 0; i < 4; i++) {
    const btn = document.createElement('button')
    btn.onclick = () => {
      preset = i
      bins = Groove.preset(i)
      update()
    }
    el('pressStyles').append(btn)
  }
  function state() {
    room.classList.toggle('rolling', !player.paused)
    el('pressPlay').textContent = player.paused
      ? tr('▶  Play 12s', '▶  试听 12 秒')
      : tr('Ⅱ  Pause', 'Ⅱ  暂停')
  }
  player.onplay = state
  player.ontimeupdate = () => {
    Array.from(pad.children).forEach((slot, i) =>
      slot.classList.toggle('on', !player.paused && i === Math.floor(player.currentTime)),
    )
  }
  player.onpause = () => {
    state()
    player.ontimeupdate()
  }
  function recording() {
    if (!wav)
      wav = new Blob([Score.wav(Score.mix(Duet.quantize(bins), null))], { type: 'audio/wav' })
    return wav
  }
  function prepareAudio() {
    if (!url) {
      url = URL.createObjectURL(recording())
      player.src = url
    }
  }
  el('pressWAV').onclick = () => {
    const copy = URL.createObjectURL(recording())
    download(copy, 'draw.wav')
    setTimeout(() => URL.revokeObjectURL(copy), 30000)
  }
  el('pressPNG').onclick = () => {
    paint()
    saveCanvas(art, 'draw.png')
  }
  el('pressPair').onclick = () => {
    code.hidden = note.hidden = false
    code.value = Duet.encode(Duet.quantize(bins))
    code.setAttribute('aria-label', t('drawPair'))
    note.textContent = tr(
      'Copy this pattern to a friend. Paste it in Add a friend. Your drawing is visible in the code.',
      '复制给朋友，在「与朋友合奏」里粘贴。短码会透露你画的节奏。',
    )
    code.focus()
    code.select()
  }
  el('pressPlay').onclick = async () => {
    if (!player.paused) return player.pause()
    prepareAudio()
    try {
      await player.play()
    } catch (e) {
      if (e.name !== 'AbortError') el('pressHint').textContent = t('audioFail')
    }
  }
  el('pressClear').onclick = () => {
    preset = null
    bins = Array(12).fill(0)
    update()
  }
  el('pressOpen').onclick = () => {
    music.pause()
    el('pressClose').setAttribute('aria-label', tr('Close', '关闭'))
    room.showModal()
    room.scrollTop = 0
    update()
    state()
  }
  el('pressClose').onclick = () => room.close()
  room.onclose = () => {
    if (!room.open) {
      stroke = null
      stop()
      hideCode()
      cancelAnimationFrame(frame)
    }
  }
}
