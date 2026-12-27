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
    hit = -Infinity,
    quiet = false
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const walk = Stroll.start()
  let image, motion = 0, action
  function tick() {
    if (!room.open && !mini) return
    const now = performance.now()
    const still = quiet || reduced.matches
    if (still || now - last >= 50) {
      const phase = Math.min(1, (now - hit) / 900)
      if (!still && phase === 1) Stroll.advance(walk, (now - last) / 1000, state.pace)
      else walk.walking = false
      if (!still) motion += Math.min(.1, (now - last) / 1000)
      paintNest(
        mini?.canvas ?? canvas,
        artist,
        Bond.level(state),
        still ? 0 : motion,
        still || phase === 1 ? 0 : Math.sin(phase * Math.PI) ** 2,
        state, {walk, image, action, phase},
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
    const level = PetLife.level(state), next = PetLife.thresholds[level], xp = PetLife.xp(state)
    const done = PetLife.today(state)
    tourBook(state,done,tr)
    el('buddyRank').textContent = 'Lv.' + level + ' · ' + state.days +
      tr(state.days === 1 ? ' day' : ' days',' 天') + ' · ★ ' + state.stars
    el('petXP').textContent = xp + (next ? ' / ' + next : '') + ' XP'
    const unlock = tr(['','Outfits','Colors & scenery','Custom artwork','Crown & aurora','Velvet','Halo'],
      ['','换装与表情','毛色与场景','自定义画室','皇冠与极光','丝绒礼服','星环'])[level]
    el('buddyNext').textContent = next
      ? tr((next-xp) + ' XP to ' + unlock, '再得 ' + (next-xp) + ' XP 解锁' + unlock)
      : tr('Legendary duo', '传奇搭档')
    el('buddyBar').max = next || xp
    el('buddyBar').value = xp
    for(const [i,id,en,cn] of [[1,'petPat','Pet','摸摸头'],[4,'petBall','Play ball','玩球']]) {
      el(id).textContent = tr(en,cn) + (done&i ? '  ✓' : '  +3')
      el(id).dataset.done = !!(done&i)
    }
    el('petMenu').textContent = tr('Snack bar · ♥ Today’s pick','投喂小铺 · ♥ 今日最爱') + (done&2?'  ✓':'  +3')
    Array.from(el('petSnacks').children).forEach((btn,i)=>{
      btn.dataset.fave = favorite() === i
      btn.lastChild.textContent = (favorite() === i ? '♥ ' : '') +
        tr(['Donut','Onigiri','Mint jelly'],['甜甜圈','小饭团','薄荷冻'])[i]
    })
    el('petTip').textContent = tr('Daily visit +5 · Each activity +3 · Echo win +4',
      '每日首次陪伴 +5 · 三项互动各 +3 · 回声获胜 +4')
    el('petNotice').textContent = remember.checked ? '' :
      tr('Session only. Enable saving to keep your levels.', '当前只在本次保留，展开陪伴存档可记住进度。')
  }
  const remember = el('rememberBuddy'),
    result = el('buddyResult'),
    file = el('buddyFile')
  let initialized = false, dayTimer, lastDate
  function refreshDay() {
    const today = Bond.day()
    if (today !== lastDate && (room.open || mini)) {
      lastDate = today
      stats()
    }
  }
  document.addEventListener('visibilitychange',refreshDay)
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
  remember.onchange = () => { persist(true); stats() }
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
      dress(true)
      stats()
      draw()
      hello()
      result.textContent = tr('Restored', '已恢复')
      if (remember.checked) persist()
    } catch {
      result.textContent = tr('Invalid buddy save', '无效的伙伴存档')
    }
  }
  function play(kind = 'pat', food = 0) {
    const previous = state
    action = kind
    state = PetLife.interact(state, kind, Bond.day(), food)
    if (PetLife.level(state) !== PetLife.level(previous)) {
      refresh(false,artist.light)
      art()
    }
    if (remember.checked) persist()
    hit = performance.now()
    stats()
    draw()
    return previous
  }
  const hello = () => say(state.line.trim() || artist.line)
  const refresh = installCloset(tr, () => state, customize, () => {
    if (sequence) { finish(); hello() }
  })
  const art = installPetArt(tr, () => state, customize)
  function customize(patch) {
    state = PetLife.validate({...state, ...patch})
    dress()
    if (remember.checked) persist()
    hello()
    stats()
    draw()
  }
  function dress(reset=false) {
    if (reset) {
      finish()
      Object.assign(walk, Stroll.start())
      hit = -Infinity
    }
    const id = ['auto','custom'].includes(state.kind) ?
      Cast.identify(Duet.aggregate(months,key)).id : state.kind
    artist = Lineup.member(id,lang)
    el('buddyName').textContent = state.name.trim() || (state.kind==='custom' ? tr('My buddy','我的伙伴') : artist.name)
    stage.style.setProperty('--tint', artist.light)
    el('petRoam').textContent = tr('Windows pet ↓','桌面漫游 ↓')
    el('roamHelp').textContent = tr(
      'Windows · Drag the .pet file onto PromptDuet.exe v1.6+. Right-click the pet to pause or exit.',
      'Windows · 把 .pet 文件拖到 v1.6 以上的 PromptDuet.exe 图标上。右键宠物可暂停或退出。')
    refresh(reset,artist.light)
    image = art(reset)
  }
  el('petCard').onclick = () => {
    if ((state.name || state.line || image) &&
        !confirm(tr('Save a PNG including your buddy, name and greeting?', '保存含伙伴形象、昵称与口头禅的 PNG 卡片？'))) return
    saveCanvas(portrait(artist,state,image,el('buddyName').textContent),'buddy.png')
  }
  el('petRoam').onclick = () => {
    const url = URL.createObjectURL(walkingSkin(artist,state,image))
    download(url,'pet')
    setTimeout(()=>URL.revokeObjectURL(url),30000)
    say(tr('Drag the .pet file onto PromptDuet.exe','把 .pet 文件拖到 PromptDuet.exe 图标上'))
  }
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
        const before = play('echo')
        say(
          before.stars === state.stars
            ? tr('Encore! Another star tomorrow.', '返场成功，明天再拿星星！')
            : tr('Perfect duet! +1 ★', '合奏成功！+1 ★'),
        )
      }),
  )
  el('buddyPet').onclick = e => {
    if (e.detail && !quiet && !reduced.matches) {
      const rect = (mini?.canvas ?? canvas).getBoundingClientRect()
      const width = Math.min(rect.width, rect.height * 380 / 240)
      const x = 190 + 380 * (e.clientX - rect.left - rect.width / 2) / width
      if (Math.abs(x - walk.x) > 62) {
        Stroll.call(walk, x)
        if (!sequence) say(tr('Coming over!', '等我跑过来！'))
        return
      }
    }
    if (sequence) finish()
    care('pat')
  }
  function favorite() {
    return (Bond.day() + Cast.ids.indexOf(artist.id)) % 3
  }
  function care(kind, i) {
    finish()
    const before = play(kind, i)
    const gain = PetLife.xp(state) - PetLife.xp(before)
    const message = kind === 'feed'
      ? (i === favorite() ? tr('You remembered my favorite!', '你居然记得我最爱吃这个！') :
          tr(['Pink frosting on my nose!', 'Rice ball encore!', 'Minty little clouds.'],
             ['鼻尖沾了粉色糖霜！','饭团也能安可吗？','薄荷味的小云朵。'])[i])
      : kind === 'ball' ? tr('Catch it on the downbeat!', '看我踩着拍子接住它！')
      : tr(['That tickles!', 'I saved you a seat.', 'Tiny paws. Big sound.'],
           ['好痒呀！','前排给你留了座。','爪子很小，音量很大。'])[Math.floor(Math.random()*3)]
    say(message + (gain ? '  +' + gain + ' XP' : '') +
      (state.shows > before.shows ? tr('  ✦ Stamp!', '  ✦ 新印章！') : '') +
      (PetLife.level(state) > PetLife.level(before) ? '  ✦ Lv.' + PetLife.level(state) : ''))
  }
  el('petPat').onclick = () => care('pat')
  el('petBall').onclick = () => care('ball')
  setupSnacks(i => care('feed',i))
  el('buddyQuiet').onclick = () => {
    quiet = !quiet
    el('buddyQuiet').setAttribute('aria-pressed', String(quiet))
    if (!sequence) quiet ? say(tr('I’ll wait here.', '我在这里安静等你。')) : hello()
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
        el('buddyName').textContent,
        t('buddyHint'),
        tr('Studio', '回工作区'),
        event => el('buddyPet').onclick(event),
        () => el('buddyOpen').click(),
        (child) => {
          if (mini?.child === child) {
            clearInterval(dayTimer)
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
    clearInterval(dayTimer)
    lastDate = Bond.day()
    dayTimer = setInterval(refreshDay,15000)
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
    dress(true)
    el('buddySource').textContent = t(months === sample ? 'sample' : 'local') + ' · ' + (key || t('all'))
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
    if (!room.open && !mini) {
      clearInterval(dayTimer)
      cancelAnimationFrame(frame)
    }
  }
}
