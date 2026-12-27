function installBuddy() {
  const room = el('buddyRoom'),
    stage = el('buddyStage'),
    canvas = el('buddyCanvas')
  let mini,
    clock = window
  const say = (s) => {
    el('buddyLine').textContent = s
    if (mini) mini.message.textContent = s
  }
  const tr = (en, cn) => (lang === 'zh' ? cn : en)
  let state = PetLife.fresh(),
    artist,
    frame,
    last = 0,
    hit = -1000,
    quiet = false
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function tick() {
    if (!room.open && !mini) return
    const now = performance.now()
    const still = quiet || reduced.matches
    if (still || now - last >= 50) {
      const phase = Math.min(1, (now - hit) / 640)
      paintNest(
        mini?.canvas ?? canvas,
        artist,
        Bond.level(state),
        still ? 0 : now / 1000,
        still ? 0 : Math.sin(phase * Math.PI) ** 2,
      )
      last = now
    }
    if (!still) frame = clock.requestAnimationFrame(tick)
  }
  function draw() {
    clock.cancelAnimationFrame(frame)
    clock = mini?.child ?? window
    last = -100
    tick()
  }
  reduced.addEventListener('change', draw)
  function stats() {
    const rank = Bond.level(state),
      next = Bond.milestones[rank + 1]
    const titles = tr(
      ['First sound', 'Busker', 'Opening act', 'Club star', 'Headliner', 'Legend'],
      ['初次见面', '街头歌手', '暖场嘉宾', '驻场明星', '领衔主唱', '传奇乐手'],
    )
    el('buddyRank').textContent =
      titles[rank] +
      ' · ' +
      state.days +
      tr(state.days === 1 ? ' day' : ' days', ' 天') +
      ' · ★ ' +
      state.stars
    const left = next - state.days
    el('buddyNext').textContent = next
      ? tr(left + (left === 1 ? ' day' : ' days') + ' to level up', '再陪伴 ' + left + ' 天升级')
      : tr('Top stage reached', '已登上最高舞台')
    el('buddyBar').max = next || 30
    el('buddyBar').value = Math.min(state.days, next || 30)
  }
  const remember = el('rememberBuddy'),
    result = el('buddyResult'),
    file = el('buddyFile')
  let initialized = false
  function storageError() {
    result.textContent = tr(
      'Storage unavailable. Export a save instead.',
      '浏览器存档不可用，请导出文件。',
    )
  }
  function persist(change) {
    try {
      BuddySave.save(localStorage, remember.checked ? state : null)
      result.textContent = remember.checked
        ? tr('Saved locally', '已在本机保存')
        : tr('Browser copy removed', '浏览器存档已删除')
    } catch {
      if (change) remember.checked = !remember.checked
      storageError()
    }
  }
  remember.onchange = persist
  el('buddySave').onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }))
    download(url, 'buddy.json')
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
  el('buddyLoad').onclick = () => file.click()
  file.onchange = async () => {
    const item = file.files[0]
    file.value = ''
    if (!item) return
    try {
      if (item.size > BuddySave.limit) throw Error('size')
      const loaded = BuddySave.upgrade(BuddySave.parse(await item.text()))
      if (
        !room.open ||
        !confirm(
          tr(
            'Replace progress with ' + loaded.days + ' days and ' + loaded.stars + ' stars?',
            '将进度替换为 ' + loaded.days + ' 天、' + loaded.stars + ' 颗星？',
          ),
        )
      )
        return
      state = loaded
      finish()
      stats()
      draw()
      hello()
      result.textContent = tr('Restored', '已恢复')
      if (remember.checked) persist()
    } catch {
      result.textContent = tr('Invalid buddy save', '无效的伙伴存档')
    }
  }
  function play(won = false) {
    const previous = state
    state = PetLife.interact(state, won ? 'echo' : 'pat')
    if (remember.checked) persist()
    hit = performance.now()
    stats()
    draw()
    return previous
  }
  const hello = () => say(artist.line)
  let timer, sequence, attempt, day, context
  const start = el('echoStart'),
    pads = Array.from(el('echoPads').children)
  function finish() {
    clearInterval(timer)
    sequence = null
    for (const pad of pads) {
      pad.disabled = true
      pad.classList.remove('lit')
    }
    start.textContent = tr('♫ Daily echo', '♫ 每日回声')
  }
  function sound(i) {
    if (!context || quiet || !el('echoAudio').checked) return
    const note = context.createOscillator(),
      gain = context.createGain(),
      now = context.currentTime
    note.frequency.value = [392, 440, 523.25, 659.25][i]
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)
    note.connect(gain).connect(context.destination)
    note.start()
    note.stop(now + 0.31)
  }
  start.onclick = () => {
    finish()
    if (el('echoAudio').checked && !quiet && window.AudioContext) {
      context ??= new AudioContext()
      context.resume().catch(() => {})
    }
    day = Bond.day()
    sequence = EchoGame.phrase(day, Cast.ids.indexOf(artist.id))
    attempt = []
    start.textContent = tr('↻ Replay', '↻ 重播')
    let cursor = 0
    function step() {
      pads.forEach((p) => p.classList.remove('lit'))
      if (cursor === sequence.length) {
        clearInterval(timer)
        pads.forEach((p) => (p.disabled = false))
        say(tr('Your turn!', '轮到你啦！'))
        return
      }
      const i = sequence[cursor++]
      pads[i].classList.add('lit')
      say(tr('Remember ', '记住 ') + cursor + '/' + sequence.length + ' · ' + (i + 1))
      sound(i)
    }
    step()
    timer = setInterval(step, 740)
  }
  pads.forEach(
    (pad, i) =>
      (pad.onclick = () => {
        if (!sequence || pad.disabled) return
        sound(i)
        attempt.push(i)
        const result = EchoGame.match(sequence, attempt)
        if (result === 'more') {
          say(attempt.map((n) => n + 1).join(' · ') + ' …')
          return
        }
        finish()
        if (result === 'miss') {
          say(tr('Almost! Replay the tune.', '差一点，再听一次吧。'))
          return
        }
        if (day !== Bond.day()) {
          say(tr('A new tune is ready.', '新一天的曲子已更新。'))
          return
        }
        const before = play(true)
        say(
          before.stars === state.stars
            ? tr('Encore! Another star tomorrow.', '返场成功，明天再拿星星！')
            : tr('Perfect duet! +1 ★', '合奏成功！+1 ★'),
        )
      }),
  )
  el('buddyPet').onclick = () => {
    if (sequence) finish()
    const before = play()
    say(
      before.days !== state.days
        ? tr('A new day together! ✦', '今天的陪伴星亮了！✦')
        : tr(
            ['One more song?', 'I saved you a seat.', 'Tiny paws. Big sound.'],
            ['要不要再来一首？', '前排给你留了座。', '爪子很小，音量很大。'],
          )[Math.floor(Math.random() * 3)],
    )
  }
  el('buddyQuiet').onclick = () => {
    quiet = !quiet
    el('buddyQuiet').setAttribute('aria-pressed', String(quiet))
    if (!sequence) say(quiet ? tr('I’ll wait here.', '我在这里安静等你。') : artist.line)
    draw()
  }
  function unpin() {
    const w = mini?.child
    mini = null
    if (!w) return
    if (!w.closed) {
      w.cancelAnimationFrame(frame)
      w.close()
    }
    clock = window
  }
  window.addEventListener('pagehide', unpin)
  const pin = el('buddyPin')
  pin.onclick = async () => {
    pin.disabled = true
    try {
      const result = await buddyWindow(
        artist.name,
        t('buddyHint'),
        tr('Studio', '回工作区'),
        () => el('buddyPet').click(),
        () => el('buddyOpen').click(),
        (child) => {
          if (mini?.child === child) {
            mini = null
            clock = window
          }
        },
      )
      if (!room.open) {
        result.child.close()
        return
      }
      mini = result
      room.close()
      draw()
    } catch {
      say(tr('Window blocked. Allow pop-ups and retry.', '小窗未打开，请允许弹窗后重试。'))
    } finally {
      pin.disabled = false
    }
  }
  el('buddyOpen').onclick = () => {
    unpin()
    music.pause()
    if (!initialized) {
      initialized = true
      try {
        const saved = BuddySave.load(localStorage)
        remember.checked = !!saved
        if (saved) state = BuddySave.upgrade(saved)
      } catch {
        storageError()
      }
    }
    artist = Lineup.member(Cast.identify(Duet.aggregate(months, key)).id, lang)
    el('buddyName').textContent = artist.name
    el('buddySource').textContent = t(months === sample ? 'sample' : 'local') + ' · ' + (key || t('all'))
    stage.style.setProperty('--tint', artist.light)
    room.showModal()
    finish()
    room.scrollTop = 0
    hello()
    stats()
    draw()
  }
  el('buddyClose').onclick = () => room.close()
  room.onclose = () => {
    if (!room.open) finish()
    if (!room.open && !mini) cancelAnimationFrame(frame)
  }
}
