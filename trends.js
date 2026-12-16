function installTrends() {
  const room = el('trendsDialog'),
    select = el('trendPeriod'),
    chart = el('trendChart')
  const C = RhythmCalendar
  let weekly
  const fmt = (n) => (n === null ? '—' : n.toLocaleString('en-US'))
  function paint() {
    const zh = lang === 'zh',
      k = select.value
    const current = weekly ? C.week(days, k) : null
    const previous = weekly ? C.week(days, C.shift(k, -7)) : null
    const rows = weekly
      ? current.values.map((total, i) => ({ key: C.shift(k, i), total }))
      : C.annualWindow(months, k)
    const total = rows.reduce((n, r) => n + (r.total ?? 0), 0)
    const recorded = rows.filter((r) => r.total !== null)
    const high = Math.max(...recorded.map((r) => r.total))
    el('trendSpan').textContent = rows[0].key + '  →  ' + rows.at(-1).key
    el('trendTotal').textContent = fmt(total)
    el('trendUnit').textContent = zh ? '次提问' : total === 1 ? 'prompt' : 'prompts'
    el('trendCount').textContent = zh
      ? '有记录的' + (weekly ? '天数' : '月份') + '  ' + recorded.length + ' / ' + rows.length
      : recorded.length + ' / ' + rows.length + (weekly ? ' days recorded' : ' months recorded')
    el('trendCompare').textContent = weekly
      ? previous.total === null
        ? t('noPriorWeek')
        : (zh ? '上周 ' : 'Previous week ') +
          fmt(previous.total) +
          '  ·  Δ ' +
          (total > previous.total ? '+' : '') +
          fmt(total - previous.total)
      : (zh ? '最高月提问量 ' : 'Monthly high ') + fmt(high)
    chart.classList.toggle('week', weekly)
    const labels = zh ? '一二三四五六日'.split('') : 'Mon Tue Wed Thu Fri Sat Sun'.split(' ')
    chart.replaceChildren(
      ...rows.map(({ key, total }, i) => {
        const item = document.createElement('li')
        const block = document.createElement('div'),
          bar = document.createElement('i'),
          count = document.createElement('b'),
          date = document.createElement('span')
        count.textContent = fmt(total)
        const height = total ? Math.max(3, (100 * total) / high) : 0
        bar.style.height = height + '%'
        count.style.bottom = height + '%'
        if (total === high) item.className = 'top'
        if (total === null) item.className = 'gap'
        date.textContent = weekly ? labels[i] : key.slice(5)
        const info = key + ' · ' + (total === null ? t('noEntry') : fmt(total))
        label(item, info)
        block.append(bar, count)
        item.append(block, date)
        return item
      }),
    )
    el('trendTable').replaceChildren(
      ...rows.map((row) => {
        const tr = document.createElement('tr'),
          th = document.createElement('th'),
          td = document.createElement('td')
        th.scope = 'row'
        th.textContent = row.key
        td.textContent = row.total === null ? t('noEntry') : fmt(row.total)
        tr.append(th, td)
        return tr
      }),
    )
  }
  function change(isWeek) {
    weekly = isWeek
    el('trendDetails').open = false
    el('weekTab').setAttribute('aria-pressed', weekly)
    el('yearTab').setAttribute('aria-pressed', !weekly)
    const dates = weekly ? C.weeks(days) : Monthly.dates(months)
    const preferred = weekly
      ? [...days.keys()]
          .filter((d) => d.startsWith(key))
          .sort()
          .at(-1)
      : Monthly.preferred(months, key)
    select.replaceChildren(
      ...dates.map((date) => new Option(weekly ? date + ' – ' + C.shift(date, 6) : date, date)),
    )
    if (preferred) select.value = weekly ? C.monday(preferred) : preferred
    label(select, t(weekly ? 'weekTab' : 'endMonth'))
    paint()
  }
  el('trendsOpen').onclick = () => {
    music.pause()
    el('trendHeading').textContent = t('trends') + ' · ' + t(months === sample ? 'sample' : 'local')
    el('weekTab').disabled = !days.size
    el('noDays').hidden = !!days.size
    change(!!days.size)
    room.showModal()
    room.scrollTop = 0
  }
  el('weekTab').onclick = () => change(true)
  el('yearTab').onclick = () => change(false)
  select.onchange = paint
  el('trendClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    for (const id of [
      'trendSpan',
      'trendTotal',
      'trendCount',
      'trendCompare',
      'trendChart',
      'trendTable',
      'trendPeriod',
    ])
      el(id).replaceChildren()
  }
}
