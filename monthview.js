function installMonthView() {
  const dialog = el('monthDialog'),
    picker = el('monthPicker'),
    canvas = el('monthCanvas')
  function refresh() {
    const data = Monthly.summarize(months, picker.value)
    const prev = data.comparison
    const name = (id) => Lineup.member(id, lang).name
    const zh = lang === 'zh'
    el('monthArtists').textContent = prev ? name(prev.role) + ' → ' + name(data.role) : name(data.role)
    const summary = [
      data.key,
      t('total') + ' ' + data.total,
      t('peak') + ' ' + data.peaks.map((h) => h + ':00–' + (h + 2) + ':00').join(', '),
    ]
    if (prev) summary.push(prev.key + ' ' + prev.total, t('match') + ' ' + prev.overlap + '%')
    else summary.push(t('missingMonth'))
    canvas.setAttribute('aria-label', summary.join(' · '))
    drawMonth(canvas, data, lang, months === sample)
    el('monthListen').textContent = prev ? t('compareStudio') : t('soloStudio')
    el('monthExplanation').textContent = prev
      ? zh
        ? '两个月用相同刻度。提问量从 ' +
          prev.total +
          ' 变为 ' +
          data.total +
          '，节奏重合度按相对分布计算。'
        : 'Same scale for both months. Prompts went from ' +
          prev.total +
          ' to ' +
          data.total +
          '. Overlap compares relative rhythms.'
      : t('missingMonth')
  }
  el('monthOpen').onclick = () => {
    music.pause()
    picker.replaceChildren(...Monthly.dates(months).map((k) => new Option(k, k)))
    picker.value = Monthly.preferred(months, key)
    refresh()
    dialog.showModal()
  }
  picker.onchange = refresh
  el('monthSave').onclick = () => saveCanvas(canvas, picker.value + '.monthly.png')
  el('monthListen').onclick = () => {
    key = picker.value
    mode = months.has(Duet.previous(key)) ? 'past' : 'solo'
    dialog.close()
    localize()
    el('play').focus()
  }
  el('monthClose').onclick = () => dialog.close()
  dialog.onclose = () => {
    if (dialog.open) return
    picker.replaceChildren()
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    canvas.removeAttribute('aria-label')
    el('monthArtists').textContent = el('monthExplanation').textContent = ''
  }
}
