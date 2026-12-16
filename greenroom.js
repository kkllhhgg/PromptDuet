function installPassRoom() {
  const room = el('passRoom'),
    range = el('passRange'),
    canvas = el('passCanvas'),
    strip = el('castMonths')
  let collection, member
  let inspected, pinned
  let partnerId, band
  function switchPanel(id) {
    for (const [button, panel] of [
      ['myRole', 'rolePanel'],
      ['myAwards', 'badgePanel'],
      ['formBand', 'bandPanel'],
    ]) {
      el(button).setAttribute('aria-pressed', id === button)
      el(panel).hidden = id !== button
    }
    if (member) renderPass()
  }
  function thumbnail(who) {
    const icon = document.createElement('canvas')
    icon.setAttribute('aria-hidden', 'true')
    icon.className = 'castThumb'
    icon.width = icon.height = 136
    drawPerformer(icon.getContext('2d'), who, 68, 68, 136)
    return icon
  }
  function chooseArtists() {
    el('lineup').replaceChildren(
      ...Cast.ids.map((id) => {
        const who = Lineup.member(id, lang)
        const button = document.createElement('button')
        button.value = id
        button.append(thumbnail(who), who.name)
        button.onclick = () => {
          partnerId = partnerId === id ? null : id
          renderPass()
        }
        return button
      }),
    )
  }
  el('formBand').onclick = () => switchPanel('formBand')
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
    clearInvite()
    const profile = Cast.identify(Duet.aggregate(months, range.value))
    member = Lineup.member(profile.id, lang)
    const demo = months === sample
    room.style.setProperty('--tint', member.light)
    el('passLabel').textContent = 'AI BAND / ' + t(demo ? 'sample' : 'local')
    el('artistName').textContent = member.name
    el('whyArtist').textContent = Lineup.reason(profile, lang)
    const badgeName = pinned ? Achievements.describe(pinned, lang)[0] : ''
    band = partnerId && !el('bandPanel').hidden ? Band.create(member.id, partnerId, lang) : null
    el('pinLabel').hidden = !pinned || !!band
    el('pinLabel').textContent = pinned ? '★ ' + badgeName + '  ×' : ''
    label(el('pinLabel'), t('detach') + ' ' + badgeName)
    for (const button of el('lineup').children)
      button.setAttribute('aria-pressed', button.value === partnerId)
    el('bandName').textContent = band ? band.name : ''
    el('savePass').textContent = t(band ? 'saveBand' : 'savePass')
    label(el('savePass'), el('savePass').textContent)
    if (band) paintBand(canvas, band, lang, demo)
    else paintPass(canvas, member, lang, demo, badgeName)
    const description = band
      ? band.name + ' · ' + band.artists.map((a) => a.name).join(' × ')
      : member.name + ' · ' + member.line + ' ' + badgeName
    canvas.setAttribute('aria-label', description + ' · ' + t(demo ? 'sample' : 'local'))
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
      button.append(thumbnail(who), row.key)
      strip.append(button)
    }
    strip.scrollLeft = 0
  }
  el('meet').onclick = () => {
    music.pause()
    el('sendPass').hidden = !canSend()
    collection = Achievements.collect(months)
    pinned = partnerId = member = null
    chooseArtists()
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
  const fileName = () => (band ? 'tour.' + band.number : 'band.' + member.id) + '.png'
  el('savePass').onclick = () => saveCanvas(canvas, fileName())
  let revision = 0
  function clearInvite() {
    revision++
    el('shareStatus').textContent = ''
    el('inviteText').hidden = true
    el('inviteText').value = ''
  }
  function canSend() {
    try {
      return (
        !!navigator.share &&
        navigator.canShare({ files: [new File([''], 'pass.png', { type: 'image/png' })] })
      )
    } catch {
      return false
    }
  }
  const caption = () => invitation(member, band, lang, months === sample)
  el('copyInvite').onclick = async () => {
    clearInvite()
    const ticket = revision,
      text = caption()
    try {
      await navigator.clipboard.writeText(text)
      if (room.open && ticket === revision) el('shareStatus').textContent = t('copied')
    } catch {
      if (!room.open || ticket !== revision) return
      el('shareStatus').textContent = t('copyHelp')
      const area = el('inviteText')
      area.hidden = false
      area.value = text
      area.focus()
      area.select()
    }
  }
  el('sendPass').onclick = async () => {
    clearInvite()
    const ticket = revision
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
      if (!room.open || ticket !== revision) return
      if (!blob) throw Error('png')
      const files = [new File([blob], 'PromptDuet.' + fileName(), { type: 'image/png' })]
      if (!navigator.canShare({ files })) throw Error('share')
      await navigator.share({ files, text: caption() })
    } catch (error) {
      if (ticket === revision && room.open && error.name !== 'AbortError')
        el('shareStatus').textContent = t('sendHelp')
    }
  }
  el('passClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    clearInvite()
    collection = member = null
    partnerId = band = null
    el('bandName').textContent = ''
    el('lineup').replaceChildren()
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
