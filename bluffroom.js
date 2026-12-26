function installBluff() {
  const room = el('bluffRoom'),
    year = el('bluffYear'),
    card = el('bluffCard'),
    picks = el('bluffPicks'),
    status = el('bluffStatus')
  const tr = (en, zh) => (lang === 'zh' ? zh : en)
  let round
  const fallback = el('bluffText'),
    feedback = el('bluffFeedback'),
    reveal = el('bluffReveal')
  let revealed = false
  function clearText() {
    feedback.textContent = fallback.value = ''
    fallback.hidden = true
  }
  el('bluffCopy').onclick = async () => {
    const current = round
    if (!current) return
    clearText()
    const text = [
      (months === sample ? '[DEMO] ' : '') +
        year.value +
        tr(' · My AI prompts: two truths, one lie', ' · 我的 AI 提问，两真一假'),
      ...current.lines.map((s, i) => 'ABC'[i] + ' · ' + s),
      tr('Reply A, B or C. Then challenge me!', '回复 A、B 或 C。猜完换你出题！'),
      '#PromptDuet https://kkllhhgg.github.io/PromptDuet/#challenge',
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      if (current === round)
        feedback.textContent = tr('Clues copied without the answer.', '题面已复制，不含答案。')
    } catch {
      if (current !== round || !room.open) return
      feedback.textContent = tr('Copy these clues manually.', '请手动复制题面。')
      fallback.value = text
      fallback.hidden = false
      fallback.focus()
      fallback.select()
    }
  }
  function save(answer) {
    if (!round) return
    const out = document.createElement('canvas')
    out.width = 1080
    out.height = 1350
    bluffCard(out, round, year.value, lang === 'zh', months === sample, answer)
    saveCanvas(out, 'bluff.' + year.value + (answer ? '.answer.png' : '.question.png'))
  }
  el('bluffSave').onclick = () => save(false)
  reveal.onclick = () => (revealed ? save(true) : guess(-1))
  function paint(reveal) {
    bluffCard(card, round, year.value, lang === 'zh', months === sample, reveal)
    card.setAttribute(
      'aria-label',
      (months === sample ? 'DEMO · ' : '') +
        year.value +
        ' · ' +
        round.lines.map((s, i) => 'ABC'[i] + ' ' + s).join(' · ') +
        (reveal ? ' · ' + status.textContent : ''),
    )
  }
  function guess(i) {
    clearText()
    revealed = true
    reveal.textContent = tr('Save answer PNG', '保存答案图')
    const win = i === round.lie
    status.textContent =
      (i < 0
        ? ''
        : win
          ? tr('You caught me! ', '猜中了！')
          : tr('That one was true. ', '这句是真的。')) +
      'ABC'[round.lie] +
      tr(' was the lie. ', ' 才是假话。') +
      round.correction
    Array.from(picks.children).forEach((b, j) => {
      b.disabled = true
      b.classList.toggle('hit', j === round.lie)
    })
    paint(true)
  }
  function deal() {
    clearText()
    revealed = false
    reveal.textContent = tr('Reveal answer', '揭晓答案')
    round = Bluff.deal(YearCharts.build(months, days, year.value), lang)
    card.width = 1080
    card.hidden = !round
    el('bluffTools').hidden = !round
    card.removeAttribute('aria-label')
    picks.replaceChildren()
    el('bluffAgain').disabled = !round
    status.textContent = round
      ? tr('Which clue is false? Pick A, B or C.', '哪句话是假的？选择 A、B 或 C。')
      : tr('Choose a year with at least 12 recorded prompts.', '请选择至少有 12 条提问记录的年份。')
    if (!round) return
    round.lines.forEach((line, i) => {
      const b = document.createElement('button')
      b.textContent = 'ABC'[i]
      b.setAttribute('aria-label', b.textContent + ' · ' + line)
      b.onclick = () => guess(i)
      picks.append(b)
    })
    paint(false)
  }
  el('bluffOpen').onclick = () => {
    music.pause()
    year.replaceChildren(...Array.from(el('year').options, (o) => o.cloneNode(true)))
    if (key) year.value = key.slice(0, 4)
    year.setAttribute('aria-label', tr('Year', '年份'))
    el('bluffClose').setAttribute('aria-label', tr('Close', '关闭'))
    el('bluffAgain').textContent = tr('Shuffle clues', '换一轮')
    el('bluffSave').textContent = tr('Save quiz PNG', '保存题面图')
    el('bluffCopy').textContent = tr('Copy quiz', '复制题面')
    fallback.setAttribute('aria-label', el('bluffCopy').textContent)
    el('bluffHint').textContent = tr(
      'Based on recorded prompts only. Clues can reveal habits.',
      '仅根据已有记录出题，题面可能透露作息。',
    )
    deal()
    room.showModal()
    room.scrollTop = 0
  }
  year.onchange = el('bluffAgain').onclick = deal
  el('bluffClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    round = null
    clearText()
    card.width = 1080
    card.removeAttribute('aria-label')
    picks.replaceChildren()
    year.replaceChildren()
    status.textContent = ''
  }
}
