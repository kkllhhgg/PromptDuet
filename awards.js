function installAwards() {
  const room = el('awardRoom'),
    year = el('awardYear'),
    poster = el('awardPoster')
  const tr = (en, cn) => (lang === 'zh' ? cn : en)
  let chart, titles, selected, tab
  function paint() {
    const title = titles[selected]
    const detail = el('awardDetails').checked
      ? chart.total.toLocaleString('en-US') + tr(' prompts', ' 次提问')
      : ''
    awardPoster(poster, title, chart.year, lang, months === sample, detail)
    poster.setAttribute('aria-label', title.name + ' · ' + title.line)
    el('awardReason').textContent = title.reason
    room.style.setProperty('--prize', title.color)
    Array.from(el('awardChoices').children).forEach((btn, i) =>
      btn.setAttribute('aria-pressed', i === selected),
    )
  }
  function labelOf(id) {
    if (tab === 'day') return id.slice(5)
    if (tab === 'hour') return [id, id + 2].map((x) => String(x).padStart(2, '0') + ':00').join('–')
    return tr(
      [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ][id - 1],
      id + ' 月',
    )
  }
  function ranking(type) {
    tab = type
    for (const btn of el('awardTabs').children)
      btn.setAttribute('aria-pressed', btn.dataset.chart === type)
    const list = el('awardRows'),
      rows = chart[type]
    list.replaceChildren(
      ...rows.map((item) => {
        const li = document.createElement('li')
        const rank = document.createElement('b'),
          name = document.createElement('span'),
          count = document.createElement('strong')
        rank.textContent = (item.tie ? '=' : '#') + item.place
        name.textContent = labelOf(item.id)
        count.textContent = item.count.toLocaleString('en-US')
        li.style.setProperty('--amount', (item.count / rows[0].count) * 100 + '%')
        if (item.place === 1) li.className = 'gold'
        li.append(rank, name, count)
        return li
      }),
    )
    if (!rows.length)
      list.textContent = tr(
        'Import a log or a library with daily totals to see this chart.',
        '导入日志或含每日明细的资料库后可查看单日榜。',
      )
    list.scrollTop = 0
  }
  function loadYear() {
    el('awardConsent').textContent = tr(
      'Show annual prompt count on poster',
      '在海报上显示全年提问量',
    )
    el('awardSave').textContent = tr('Save PNG', '保存海报 PNG')
    el('awardDetails').checked = false
    chart = YearCharts.build(months, days, year.value)
    titles = Honors.list(chart, lang)
    selected = 0
    el('awardScope').textContent =
      t(months === sample ? 'sample' : 'local') +
      ' · ' +
      chart.active +
      tr('/12 months · ', '/12 个月 · ') +
      chart.total.toLocaleString('en-US') +
      tr(' prompts', ' 次提问')
    el('awardCount').textContent =
      tr('Your titles', '已解锁称号') + '   ' + titles.length + ' / ' + Honors.size
    el('awardChoices').replaceChildren(
      ...titles.map((a, i) => {
        const btn = document.createElement('button')
        btn.textContent = a.name
        btn.onclick = () => {
          selected = i
          paint()
        }
        return btn
      }),
    )
    paint()
    ranking(tab)
  }
  for (const btn of el('awardTabs').children) btn.onclick = () => ranking(btn.dataset.chart)
  el('awardOpen').onclick = () => {
    music.pause()
    year.replaceChildren(...Array.from(el('year').options, (o) => o.cloneNode(true)))
    if (key) year.value = key.slice(0, 4)
    tab = 'month'
    loadYear()
    room.showModal()
    room.scrollTop = 0
  }
  year.onchange = loadYear
  el('awardDetails').onchange = paint
  el('awardSave').onclick = () => saveCanvas(poster, 'awards.' + chart.year + '.png')
  el('awardClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    chart = titles = null
    for (const id of [
      'awardScope',
      'awardCount',
      'awardChoices',
      'awardReason',
      'awardRows',
      'awardYear',
    ])
      el(id).replaceChildren()
    poster.removeAttribute('aria-label')
    poster.width = 1080
  }
}
