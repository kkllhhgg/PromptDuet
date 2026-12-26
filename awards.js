function installAwards() {
  const room = el('awardRoom'),
    year = el('awardYear'),
    poster = el('awardPoster')
  const tr = (en, cn) => (lang === 'zh' ? cn : en)
  let chart, titles, selected, tab
  const fallback = el('awardFallback'),
    feedback = el('awardFeedback')
  let revision = 0
  function clearInvite() {
    revision++
    feedback.textContent = fallback.value = ''
    fallback.hidden = true
  }
  function invitation() {
    const { name, line } = titles[selected]
    return (
      (months === sample ? tr('[Demo] ', '【演示】') : '') +
      tr(
        'My ' +
          chart.year +
          ' AI title: ' +
          name +
          '! ' +
          line +
          ' What’s yours? Reply with your title and let’s form a band.',
        '我的 ' +
          chart.year +
          ' AI 年度称号是「' +
          name +
          '」。' +
          line +
          ' 晒出你的称号，看看我们能组一支什么乐队！',
      ) +
      '\n#PromptDuet https://kkllhhgg.github.io/PromptDuet/#awards'
    )
  }
  el('awardCopy').onclick = async () => {
    clearInvite()
    const token = revision,
      text = invitation()
    try {
      await navigator.clipboard.writeText(text)
      if (token === revision) feedback.textContent = tr('Invitation copied', '组队邀请已复制')
    } catch {
      if (token !== revision) return
      feedback.textContent = tr('Select and copy your invitation', '请手动复制组队邀请')
      fallback.value = text
      fallback.hidden = false
      fallback.focus()
      fallback.select()
    }
  }
  el('awardSend').onclick = () => {
    clearInvite()
    const token = revision,
      text = invitation()
    poster.toBlob(async (blob) => {
      if (token !== revision || !room.open) return
      try {
        if (!blob) throw Error()
        const file = new File([blob], 'PromptDuet.' + chart.year + '.png', { type: 'image/png' })
        await navigator.share({ files: [file], text })
      } catch (e) {
        if (token === revision && e.name !== 'AbortError')
          feedback.textContent = tr(
            'Save the PNG to share it manually.',
            '请先保存 PNG，再手动分享。',
          )
      }
    })
  }
  function paint() {
    clearInvite()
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
    el('awardCopy').textContent = tr('Copy invite', '复制组队邀请')
    fallback.setAttribute('aria-label', el('awardCopy').textContent)
    el('awardSend').textContent = tr('Share', '分享')
    el('awardSend').hidden = true
    try {
      el('awardSend').hidden = !(
        navigator.share &&
        navigator.canShare?.({ files: [new File(['x'], 'award.png', { type: 'image/png' })] })
      )
    } catch {}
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
    clearInvite()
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
