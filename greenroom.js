function installPassRoom() {
  const room = el('passRoom'),
    range = el('passRange'),
    canvas = el('passCanvas'),
    strip = el('castMonths')
  let collection, member
  let inspected, pinned
  function switchPanel(id) {
    for (const [button, panel] of [
      ['myRole', 'rolePanel'],
      ['myAwards', 'badgePanel'],
    ]) {
      el(button).setAttribute('aria-pressed', id === button)
      el(panel).hidden = id !== button
    }
  }
  el('myRole').onclick = () => switchPanel('myRole')
  el('myAwards').onclick = () => switchPanel('myAwards')
  function inspect(badge) {
    inspected = badge
    const [name, hint] = Achievements.describe(badge, lang)
    el('badgeWhy').textContent = name + ' · ' + hint
    el('pin').disabled = !badge.earned
    el('revisit').hidden = !badge.earned
    el('revisit').textContent = badge.earned
      ? (lang === 'zh' ? '回看达成月 ' : 'Revisit ') + badge.month + ' ↗'
      : ''
    el('pin').textContent = t(!badge.earned ? 'locked' : pinned === badge ? 'detach' : 'attach')
    for (const tile of el('badgeTiles').children)
      tile.setAttribute('aria-pressed', tile.value === badge.key)
  }
  function showBadges() {
    const earned = collection.badges.filter((b) => b.earned)
    el('myAwards').textContent = t('myAwards') + ' ' + earned.length + '/' + collection.badges.length
    const symbols = ['♪', 'Ⅲ', '✿', '✦', '◎', '12', '↗', '★']
    const palette = [
      '#ffbd95',
      '#e5aaee',
      '#dbf992',
      '#8fe8dc',
      '#a7beff',
      '#ffd767',
      '#ffa7d7',
      '#f6e9bf',
    ]
    el('badgeTiles').replaceChildren(
      ...collection.badges.map((badge, i) => {
        const tile = document.createElement('button')
        tile.value = badge.key
        tile.dataset.earned = badge.earned
        const [name] = Achievements.describe(badge, lang)
        const medallion = document.createElement('b')
        medallion.textContent = badge.earned ? symbols[i] : '?'
        medallion.style.setProperty('--medal', palette[i])
        const status = document.createElement('small')
        status.textContent = badge.earned ? '✓ ' + t('earned') : badge.count + ' / ' + badge.goal
        tile.append(medallion, name, status)
        tile.onclick = () => inspect(badge)
        return tile
      }),
    )
    inspect(earned.at(-1) ?? collection.badges[0])
  }
  function setPin(badge) {
    pinned = badge?.earned ? badge : null
    inspect(inspected)
    renderPass()
  }
  el('pin').onclick = () => setPin(pinned === inspected ? null : inspected)
  el('pinLabel').onclick = () => setPin(null)
  el('revisit').onclick = () => {
    if (!inspected?.month) return
    range.value = inspected.month
    range.onchange()
    switchPanel('myRole')
    el('myRole').focus()
  }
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
    const badgeName = pinned ? Achievements.describe(pinned, lang)[0] : ''
    el('pinLabel').hidden = !pinned
    el('pinLabel').textContent = pinned ? '★ ' + badgeName + '  ×' : ''
    label(el('pinLabel'), t('detach') + ' ' + badgeName)
    paintPass(canvas, member, lang, demo, badgeName)
    canvas.setAttribute(
      'aria-label',
      member.name + ' · ' + member.line + ' · ' + t(demo ? 'sample' : 'local') + ' ' + badgeName,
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
    pinned = null
    switchPanel('myRole')
    showBadges()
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
    pinned = inspected = null
    el('revisit').textContent = ''
    el('badgeTiles').replaceChildren()
    for (const id of ['pinLabel', 'badgeWhy', 'myAwards', 'pin']) el(id).textContent = ''
    el('pinLabel').removeAttribute('aria-label')
    el('pinLabel').removeAttribute('title')
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    canvas.removeAttribute('aria-label')
    strip.replaceChildren()
    range.replaceChildren()
    for (const id of ['artistName', 'whyArtist', 'passLabel']) el(id).textContent = ''
  }
}
