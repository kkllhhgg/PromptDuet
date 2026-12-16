function installAtlas() {
  const room = el('atlas'),
    sky = el('sky'),
    pick = el('topicPick'),
    status = el('atlasStatus')
  let model,
    graph,
    demo,
    points = [],
    drag,
    version = 0,
    frame
  const view = { selected: null }
  const name = (id) => Topics.label(id, lang)
  function draw() {
    if (!room.open || !graph) return
    const scale = Math.min(2, devicePixelRatio || 1)
    const width = Math.round(sky.clientWidth * scale),
      height = Math.round(sky.clientHeight * scale)
    if (!width || !height) return
    if (sky.width !== width || sky.height !== height) {
      sky.width = width
      sky.height = height
    }
    points = Sky.draw(sky, graph, view, lang)
  }
  function schedule() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(draw)
  }
  function reset() {
    Object.assign(view, { yaw: 0.3, pitch: -0.15, zoom: 1 })
    schedule()
  }
  function select(id) {
    view.selected = id
    pick.value = String(id)
    const node = graph.nodes.find((n) => n.id === id)
    const links = graph.edges.filter((e) => e.a === id || e.b === id)
    const zh = lang === 'zh'
    el('orbitCount').textContent = (node?.count ?? 0).toLocaleString('en-US')
    el('topicSummary').textContent = node
      ? zh
        ? '条提问提到了「' + name(id) + '」。' + (links.length ? '最常一起出现的主题' : '暂无关联主题')
        : (node.count === 1 ? 'prompt mentions ' : 'prompts mention ') +
          name(id) +
          '. ' +
          (links.length ? 'Top co-occurrences' : 'No shared prompts')
      : t('atlasNone')
    el('atlasLinks').replaceChildren(
      ...links.slice(0, 4).map((edge) => {
        const other = edge.a === id ? edge.b : edge.a
        const button = document.createElement('button'),
          weight = document.createElement('span')
        weight.textContent = edge.weight
        button.style.color = Sky.color(other)
        button.append(name(other), weight)
        button.onclick = () => {
          select(other)
          pick.focus({ preventScroll: true })
        }
        return button
      }),
    )
    schedule()
  }
  const slider = el('skyMonth'),
    play = el('skyPlay')
  let months = [],
    timer
  function stop() {
    clearInterval(timer)
    timer = null
    play.textContent = lang === 'zh' ? '▶ 回放' : '▶ Play'
  }
  slider.oninput = () => {
    stop()
    display()
  }
  play.onclick = () => {
    if (timer) return stop()
    if (+slider.value === months.length - 1) {
      slider.value = 0
      display()
    }
    play.textContent = lang === 'zh' ? 'Ⅱ 暂停' : 'Ⅱ Pause'
    timer = setInterval(() => {
      slider.stepUp()
      display()
      if (+slider.value === months.length - 1) stop()
    }, 1200)
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
  function display() {
    const month = months[+slider.value]
    el('skyDate').textContent = (lang === 'zh' ? '截至 ' : 'Through ') + month
    slider.setAttribute('aria-valuetext', month)
    graph = model.snapshot(month)
    el('skySave').disabled = !graph.hits
    el('atlasSource').textContent =
      t(demo ? 'sample' : 'local') +
      ' · ' +
      graph.hits +
      '/' +
      graph.seen +
      (lang === 'zh' ? ' 条匹配' : ' matched')
    pick.replaceChildren(...graph.nodes.map((n) => new Option(name(n.id) + ' · ' + n.count, n.id)))
    pick.disabled = !graph.nodes.length
    select(
      graph.nodes.some((n) => n.id === view.selected) ? view.selected : (graph.nodes[0]?.id ?? null),
    )
  }
  el('skySave').onclick = () => {
    stop()
    const poster = document.createElement('canvas'),
      art = document.createElement('canvas')
    poster.width = art.width = art.height = 1080
    poster.height = 1350
    Sky.draw(art, graph, { ...view, zoom: 1, selected: null }, lang, el('skyNames').checked)
    const g = poster.getContext('2d')
    g.fillStyle = '#100d21'
    g.fillRect(0, 0, 1080, 1350)
    g.drawImage(art, 0, 154)
    g.fillStyle = '#eff4ff'
    g.font = 'bold 68px system-ui'
    g.fillText(t('atlasTitle'), 58, 100)
    g.font = 'bold 34px system-ui'
    g.fillStyle = '#dbff78'
    g.fillText('✳  PromptDuet', 58, 1301)
    g.textAlign = 'right'
    g.fillStyle = '#c8baf4'
    g.fillText(demo ? t('sample') : lang === 'zh' ? '我的星图' : 'Personal edition', 1022, 1301)
    saveCanvas(poster, 'galaxy.png')
  }
  function open(data, isDemo) {
    model = data
    el('skyNames').checked = false
    stop()
    months = model.dates()
    slider.max = months.length - 1
    slider.value = slider.max
    play.disabled = slider.disabled = months.length < 2
    view.selected = null
    demo = isDemo
    status.textContent = ''
    reset()
    display()
  }
  el('atlasOpen').onclick = () => {
    music.pause()
    room.showModal()
    room.scrollTop = 0
    open(Topics.demo(), true)
  }
  pick.onchange = () => select(Number(pick.value))
  el('atlasClose').onclick = () => room.close()
  el('skyReset').onclick = reset
  function zoom(factor) {
    view.zoom = Math.min(2, Math.max(0.6, view.zoom * factor))
    schedule()
  }
  el('zoomIn').onclick = () => zoom(1.15)
  el('zoomOut').onclick = () => zoom(1 / 1.15)
  sky.onkeydown = (e) => {
    const steps = {
      ArrowLeft: [-0.16, 0],
      ArrowRight: [0.16, 0],
      ArrowUp: [0, -0.16],
      ArrowDown: [0, 0.16],
    }
    const step = steps[e.key]
    if (!step) return
    e.preventDefault()
    view.yaw += step[0]
    view.pitch += step[1]
    schedule()
  }
  sky.onpointerdown = (e) => {
    if (!e.isPrimary) return
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, yaw: view.yaw, pitch: view.pitch }
    sky.setPointerCapture(e.pointerId)
  }
  sky.onpointermove = (e) => {
    if (e.pointerId !== drag?.id) return
    view.yaw = drag.yaw + (e.clientX - drag.x) * 0.008
    view.pitch = drag.pitch + (e.clientY - drag.y) * 0.008
    schedule()
  }
  sky.onpointerup = (e) => {
    if (e.pointerId !== drag?.id) return
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) {
      const rect = sky.getBoundingClientRect(),
        ratio = sky.width / rect.width
      const x = (e.clientX - rect.left) * ratio,
        y = (e.clientY - rect.top) * ratio
      const hit = points
        .slice()
        .reverse()
        .find((p) => Math.hypot(p.x - x, p.y - y) < Math.max(p.r + 6, 16 * ratio))
      if (hit) select(hit.id)
    }
    drag = null
  }
  sky.onpointercancel = () => {
    drag = null
  }
  new ResizeObserver(schedule).observe(sky)
  el('atlasImport').onclick = () => el('atlasFiles').click()
  el('atlasFiles').onchange = async (e) => {
    const files = Array.from(e.target.files)
    e.target.value = ''
    if (!files.length) return
    const token = ++version
    stop()
    const data = Topics.create(),
      lib = Duet.library(data.record)
    status.textContent = t('busy')
    try {
      for await (const text of ChatArchive.texts(files)) {
        if (!room.open || token !== version) return
        lib.ingest(text)
      }
      if (!room.open || token !== version) return
      if (!data.snapshot().hits) {
        status.textContent = t('atlasNone')
        return
      }
      open(data, false)
    } catch (err) {
      if (token === version && room.open)
        status.textContent = t(
          ['large', 'invalidZip', 'unsupportedZip', 'missingZip'].includes(err.message)
            ? err.message
            : 'failed',
        )
    }
  }
  room.onclose = () => {
    if (room.open) return
    version++
    el('skyNames').checked = false
    stop()
    months = []
    slider.max = slider.value = 0
    slider.removeAttribute('aria-valuetext')
    el('skyDate').textContent = ''
    cancelAnimationFrame(frame)
    model = graph = drag = null
    points = []
    view.selected = null
    sky.width = 1
    for (const id of [
      'atlasSource',
      'topicSummary',
      'topicPick',
      'orbitCount',
      'atlasLinks',
      'atlasStatus',
    ])
      el(id).replaceChildren()
  }
}
