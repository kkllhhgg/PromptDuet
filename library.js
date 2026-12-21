function installLibrary() {
  const room = el('libraryDialog'),
    input = el('libraryFile'),
    preview = el('libraryPreview')
  const restore = el('libraryRestore')
  const checkpoints = new WeakMap(),
    logFile = el('logFile')
  let updating = false
  let remembered
  const save = el('saveLog'),
    resume = el('resumeLog'),
    erase = el('eraseLog'),
    notice = el('saveStatus')
  function sourceButtons() {
    const active = checkpoints.get(months)?.handle
    save.hidden = !active || active === remembered
    resume.hidden = !remembered || !!active
    erase.hidden = !remembered
  }
  savedLog('read')
    .then((handle) => {
      remembered = handle
      sourceButtons()
    })
    .catch(() => {})
  async function storeLink(handle) {
    save.disabled = erase.disabled = true
    try {
      await savedLog(handle ? 'save' : 'erase', handle)
      remembered = handle
      notice.textContent = t(handle ? 'savedLog' : 'erasedLog')
    } catch {
      notice.textContent = t('saveFailed')
    } finally {
      save.disabled = erase.disabled = false
      sourceButtons()
    }
  }
  save.onclick = () => {
    const handle = checkpoints.get(months)?.handle
    if (handle) storeLink(handle)
  }
  erase.onclick = () => storeLink(null)
  resume.onclick = async () => {
    reset()
    const request = version,
      handle = remembered,
      source = months
    try {
      if (
        handle.requestPermission &&
        (await handle.requestPermission({ mode: 'read' })) !== 'granted'
      )
        throw Error('denied')
      if (!room.open || version !== request || source !== months || handle !== remembered) return
      const file = await handle.getFile()
      if (room.open && version === request && source === months && handle === remembered)
        await previewLog(file, false, handle)
    } catch {
      if (room.open && request === version) preview.textContent = t('logDenied')
    }
  }
  const badge = el('liveBadge'),
    toggle = el('watchLog')
  let observed,
    status = { status: 'idle' }
  const watcher = createLogWatch(Logbook.preview, (next) => {
    status = next
    refresh()
  })
  function refresh() {
    sourceButtons()
    const current = checkpoints.get(months)
    if (observed !== current) {
      watcher.stop()
      observed = current
      status = { status: 'idle' }
    }
    const linked = !!current?.handle
    const message = t(status.status) + (status.status === 'ready' ? ' +' + status.added : '')
    badge.textContent = !linked ? t('liveOpen') : status.status === 'idle' ? t('linked') : message
    badge.dataset.live = String(watcher.active())
    toggle.checked = watcher.active()
    el('watchOption').hidden = !linked
    el('watchState').textContent = linked ? message : ''
  }
  toggle.onchange = () => {
    const base = checkpoints.get(months)
    watcher.stop()
    status = { status: 'idle' }
    if (toggle.checked && base?.handle) {
      status = { status: 'watching' }
      watcher.start(base)
    }
    refresh()
  }
  window.addEventListener('pagehide', () => {
    watcher.stop()
    status = { status: 'idle' }
    refresh()
  })
  badge.onclick = () => {
    el('libraryOpen').click()
    room.classList.add('signal')
    el('libraryHeading').textContent = t('logTitle')
    el('logPanel').open = true
    el('logPanel').scrollIntoView({ block: 'nearest' })
    if (status.status === 'ready') el('logConnect').click()
  }
  let pending,
    version = 0
  function reset() {
    el('delta').hidden = true
    el('deltaBars').replaceChildren()
    el('deltaBars').removeAttribute('aria-label')
    el('deltaPeak').textContent = el('deltaDetail').textContent = ''
    version++
    pending = null
    input.value = ''
    restore.hidden = true
    restore.textContent = t('libraryRestore')
    preview.textContent = ''
  }
  function showDelta({ slots, days, duplicates }) {
    const max = Math.max(...slots)
    const hour = (i) => String(i * 2).padStart(2, '0') + ':00'
    const times = slots.map((n, i) => hour(i) + '–' + hour(i + 1) + ' +' + n)
    const bars = el('deltaBars')
    bars.setAttribute('aria-label', times.join(', '))
    bars.replaceChildren(
      ...slots.map((n, i) => {
        const bar = document.createElement('i')
        bar.title = times[i]
        bar.classList.toggle('empty', !n)
        bar.style.height = (100 * n) / (max || 1) + '%'
        return bar
      }),
    )
    el('deltaPeak').textContent = max ? times[slots.indexOf(max)] : ''
    el('deltaDetail').textContent =
      lang === 'zh'
        ? '涉及 ' + days + ' 天 · 已跳过重复 ID ' + duplicates + ' 条'
        : 'Days affected · ' + days + '   /   Duplicate IDs skipped · ' + duplicates
    el('delta').hidden = false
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
    notice.textContent = ''
    room.classList.remove('signal')
    el('libraryHeading').textContent = t('libraryTitle')
    reset()
    const demo = months === sample
    el('libraryCurrent').textContent = demo ? t('sample') : describe(months)
    el('librarySave').hidden = demo
    el('dayOption').hidden = demo || !days.size
    el('includeDays').checked = false
    el('logUpdate').hidden = !checkpoints.has(months)
    syncLink()
    el('logPanel').open = checkpoints.has(months)
    room.showModal()
  }
  el('librarySave').onclick = () => {
    if (months === sample) return
    const raw =
      days.size && el('includeDays').checked
        ? RhythmHistory.withDays(months, days)
        : RhythmHistory.encode(months)
    const file = new Blob([raw], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    download(url, 'library.json')
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
  el('libraryChoose').onclick = () => input.click()
  function pickLog(update) {
    reset()
    updating = update
    logFile.value = ''
    logFile.click()
  }
  el('logStart').onclick = () => pickLog(false)
  el('logUpdate').onclick = () => pickLog(true)
  const link = el('logConnect'),
    forget = el('logForget')
  function syncLink() {
    const linked = checkpoints.get(months)?.handle
    link.hidden = !linked && typeof window.showOpenFilePicker !== 'function'
    link.textContent = t(linked ? 'logRead' : 'logConnect')
    forget.hidden = !linked
  }
  forget.onclick = () => {
    reset()
    const checkpoint = checkpoints.get(months)
    if (checkpoint) delete checkpoint.handle
    watcher.stop()
    status = { status: 'idle' }
    refresh()
    syncLink()
    preview.textContent = t('logUnlinked')
  }
  link.onclick = async () => {
    reset()
    const request = version,
      source = months,
      existing = checkpoints.get(source)?.handle
    try {
      const handle =
        existing ??
        (
          await window.showOpenFilePicker({
            multiple: false,
            types: [{ description: 'JSONL', accept: { 'application/json': ['.jsonl'] } }],
          })
        )[0]
      if (request !== version || !room.open || source !== months) return
      const file = await handle.getFile()
      if (request !== version || !room.open || source !== months) return
      await previewLog(file, !!existing, handle)
    } catch (err) {
      if (request === version && room.open && err.name !== 'AbortError')
        preview.textContent = t('logDenied')
    }
  }
  logFile.onchange = async () => {
    const file = logFile.files[0]
    logFile.value = ''
    await previewLog(file, updating)
  }
  async function previewLog(file, update, handle) {
    if (!file || !room.open) return
    reset()
    const source = months,
      request = version,
      base = update ? checkpoints.get(source) : null
    if (update && !base) return
    preview.textContent = t('busy')
    try {
      const log = await Logbook.preview(file, base)
      if (request !== version || !room.open || months !== source) return
      if (log.unchanged) {
        preview.textContent = t('logSame')
        return
      }
      const { months: rows, days } = log.lib
      if (handle) log.handle = handle
      pending = { months: rows, days, log, source, update }
      preview.textContent = t('logAdded') + ' +' + log.added + '\n' + describe(rows)
      restore.textContent = t(base ? 'logApply' : 'logNew')
      if (base) showDelta(log.delta)
      restore.hidden = false
      restore.scrollIntoView({ block: 'nearest' })
    } catch (err) {
      if (request === version && room.open)
        preview.textContent = t(
          err.message === 'changed'
            ? 'logChanged'
            : err.message === 'large'
              ? 'large'
              : 'logInvalid',
        )
    }
  }
  input.onchange = async () => {
    const file = input.files[0]
    if (!file) return
    reset()
    const request = version
    preview.textContent = t('busy')
    try {
      const rows = await RhythmHistory.restore(file)
      if (request !== version || !room.open) return
      pending = rows
      preview.textContent = describe(rows.months) + (rows.days.size ? ' · ' + t('hasDays') : '')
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
    if (data.log) {
      if (data.source !== months) return
      checkpoints.set(data.months, data.log)
      const resume = watcher.active() && data.log.handle && data.log.handle === observed?.handle
      openLibrary(data.months, { ...data.log.lib.summary(), emptyFiles: 0 }, data.days, data.update)
      if (resume) {
        toggle.checked = true
        toggle.onchange()
      }
    } else openLibrary(data.months, null, data.days)
  }
  el('libraryClose').onclick = () => room.close()
  room.onclose = () => {
    if (room.open) return
    reset()
    el('libraryCurrent').textContent = ''
  }
  return refresh
}
