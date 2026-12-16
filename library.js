function installLibrary() {
  const room = el('libraryDialog'),
    input = el('libraryFile'),
    preview = el('libraryPreview')
  const restore = el('libraryRestore')
  let pending,
    version = 0
  function reset() {
    version++
    pending = null
    input.value = ''
    restore.hidden = true
    preview.textContent = ''
  }
  function describe(rows) {
    const keys = [...rows.keys()].sort()
    const span = keys.length === 1 ? keys[0] : keys[0] + ' → ' + keys.at(-1)
    const total = Duet.sum(Duet.aggregate(rows)).toLocaleString('en-US')
    return (
      span +
      ' · ' +
      (lang === 'zh'
        ? keys.length + ' 个月 · ' + total + ' 次提问'
        : keys.length +
          (keys.length === 1 ? ' month' : ' months') +
          ' · ' +
          total +
          (total === '1' ? ' prompt' : ' prompts'))
    )
  }
  el('libraryOpen').onclick = () => {
    reset()
    const demo = months === sample
    el('libraryCurrent').textContent = demo ? t('sample') : describe(months)
    el('librarySave').hidden = demo
    room.showModal()
  }
  el('librarySave').onclick = () => {
    if (months === sample) return
    const file = new Blob([RhythmHistory.encode(months)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    download(url, 'library.json')
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
  el('libraryChoose').onclick = () => input.click()
  input.onchange = async () => {
    const file = input.files[0]
    if (!file) return
    reset()
    const request = version
    preview.textContent = t('busy')
    try {
      const rows = await RhythmHistory.read(file)
      if (request !== version || !room.open) return
      pending = rows
      preview.textContent = describe(rows)
      restore.hidden = false
    } catch {
      if (request === version && room.open) preview.textContent = t('libraryError')
    }
  }
  restore.onclick = () => {
    if (!pending) return
    const data = pending
    reset()
    room.close()
    openLibrary(data)
  }
  el('libraryClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    reset()
    el('libraryCurrent').textContent = ''
  }
}
