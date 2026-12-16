function installProfile() {
  const room = el('fmRoom'),
    preview = el('fmArt'),
    activity = el('fmActivity'),
    theme = el('fmTheme'),
    motion = el('fmMotion')
  let counts, svg
  function update() {
    const options = {
      lang,
      theme: theme.value,
      motion: motion.checked,
      activity: activity.checked,
      demo: months === sample,
    }
    svg = SignalCard.render(counts, options)
    preview.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
    preview.alt = SignalCard.describe(counts, options).artist.name + ' · PromptDuet FM'
    el('fmNote').textContent = t(activity.checked ? 'fmWarn' : 'fmSafe')
  }
  el('fmOpen').onclick = () => {
    music.pause()
    counts = Duet.aggregate(months, key)
    activity.checked = false
    motion.checked = !matchMedia('(prefers-reduced-motion: reduce)').matches
    el('fmRange').textContent = t(months === sample ? 'sample' : 'local') + ' / ' + (key || t('all'))
    update()
    room.showModal()
    room.scrollTop = 0
  }
  for (const input of [theme, motion, activity]) input.onchange = update
  el('fmSave').onclick = () => {
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    download(url, 'fm.svg')
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
  el('fmClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    counts = svg = null
    preview.removeAttribute('src')
    preview.alt = ''
    el('fmRange').textContent = ''
    activity.checked = false
  }
}
