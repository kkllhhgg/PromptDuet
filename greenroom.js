function installPassRoom() {
  const room = el('passRoom'),
    range = el('passRange'),
    canvas = el('passCanvas'),
    strip = el('castMonths')
  let collection, member
  const teaser = el('teaser')
  drawPerformer(teaser.getContext('2d'), Lineup.member('fox', 'en'), 78, 78, 156)
  function renderPass() {
    const profile = Cast.identify(Duet.aggregate(months, range.value))
    member = Lineup.member(profile.id, lang)
    const demo = months === sample
    room.style.setProperty('--tint', member.light)
    el('passLabel').textContent = 'AI BAND / ' + t(demo ? 'sample' : 'local')
    el('artistName').textContent = member.name
    el('whyArtist').textContent = Lineup.reason(profile, lang)
    paintPass(canvas, member, lang, demo)
    canvas.setAttribute(
      'aria-label',
      member.name + ' · ' + member.line + ' · ' + t(demo ? 'sample' : 'local'),
    )
    for (const button of strip.children)
      button.setAttribute('aria-pressed', button.value === range.value)
  }
  function showTimeline() {
    const rows = collection.timeline
    el('historyPanel').hidden = rows.length < 2
    strip.replaceChildren()
    // Keep the active year or month visible without rendering years of canvases.
    const last = rows.findLastIndex((row) => row.key.startsWith(range.value))
    const end = Math.min(rows.length, Math.max(12, last + 1))
    for (const row of rows.slice(end - 12, end).reverse()) {
      const who = Lineup.member(row.id, lang)
      const button = document.createElement('button')
      button.value = row.key
      label(button, row.key + ' · ' + who.name)
      button.onclick = () => {
        range.value = row.key
        renderPass()
      }
      const icon = document.createElement('canvas')
      icon.setAttribute('aria-hidden', 'true')
      icon.className = 'castThumb'
      icon.width = icon.height = 136
      drawPerformer(icon.getContext('2d'), who, 68, 68, 136)
      button.append(icon, row.key)
      strip.append(button)
    }
    strip.scrollLeft = 0
  }
  el('meet').onclick = () => {
    music.pause()
    collection = Achievements.collect(months)
    range.replaceChildren(...Array.from(el('period').options, (o) => o.cloneNode(true)))
    range.value = key
    showTimeline()
    renderPass()
    room.showModal()
    room.scrollTop = 0
  }
  range.onchange = () => {
    showTimeline()
    renderPass()
  }
  el('savePass').onclick = () => saveCanvas(canvas, 'band.' + member.id + '.png')
  el('passClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    collection = member = null
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    canvas.removeAttribute('aria-label')
    strip.replaceChildren()
    range.replaceChildren()
    for (const id of ['artistName', 'whyArtist', 'passLabel']) el(id).textContent = ''
  }
}
