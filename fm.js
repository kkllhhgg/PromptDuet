function installProfile() {
  const room = el('fmRoom'),
    preview = el('fmArt'),
    activity = el('fmActivity'),
    theme = el('fmTheme'),
    motion = el('fmMotion')
  let counts, svg
  const embed = el('fmEmbed'),
    feedback = el('fmFeedback')
  let guest = -1
  function snippet() {
    const zh = lang === 'zh'
    const link =
      'https://github.com/kkllhhgg/PromptDuet' +
      (zh ? '/blob/main/README.zh-CN.md#找到你的乐队搭档' : '#find-your-bandmate')
    const alt = zh ? 'PromptDuet FM · 来组乐队吧' : 'PromptDuet FM · Find your bandmate'
    embed.value = '[![' + alt + '](./PromptDuet.fm.svg)](' + link + ')'
    feedback.textContent = ''
    el('fmClear').hidden = guest < 0
    if (guest < 0) return
    const me = SignalCard.describe(counts, { lang }).artist
    const other = Lineup.member(Cast.ids[guest], lang)
    const band = Band.create(me.id, other.id, lang)
    const invitation = zh
      ? `我是${me.name}。寻找${other.name}，一起组建「${band.name}」！`
      : `I’m ${me.name}. Looking for ${other.name} to form **${band.name}**!`
    embed.value += '\n\n' + (months === sample ? 'DEMO · ' : '') + invitation
    feedback.textContent = invitation.replaceAll('**', '')
  }
  el('fmRoll').onclick = () => {
    guest =
      (guest + 1 + Math.floor(Math.random() * (Cast.ids.length - (guest < 0 ? 0 : 1)))) % Cast.ids.length
    snippet()
  }
  el('fmClear').onclick = () => {
    guest = -1
    snippet()
  }
  el('fmCopy').onclick = async () => {
    const text = embed.value
    try {
      await navigator.clipboard.writeText(text)
      if (room.open && embed.value === text) feedback.textContent = t('fmDone')
    } catch {
      if (!room.open || embed.value !== text) return
      embed.focus()
      embed.select()
      feedback.textContent = t('fmManual')
    }
  }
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
    guest = -1
    snippet()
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
    embed.value = feedback.textContent = ''
    preview.removeAttribute('src')
    preview.alt = ''
    el('fmRange').textContent = ''
    activity.checked = false
  }
}
