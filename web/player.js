const el = id => document.getElementById(id)
const music = el('music')
const repo = 'https://github.com/kkllhhgg/PromptDuet'
let lang = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
const labels = {
  edition: ['WEB SAMPLER', '在线体验版'],
  header: ['Full studio on GitHub ↗', 'GitHub 完整版 ↗'],
  starButton: ['Tap ⭐', '点⭐'],
  next: ['Meet your AI persona · Free on GitHub ↗', '测测 AI 人格 · 去 GitHub 获取完整版 ↗'],
  collection: ['Flip the record.', '翻到 B 面，听见更多。'],
  preview: ['Preview six tracks from the free full studio. Once downloaded, import your chats again to make them yours.', '点开下方封套，预览完整版的六种玩法。下载后重新导入记录，就能生成你自己的结果。'],
  peek: ['FULL STUDIO · PREVIEW', '完整版 · 玩法预览'],
  download: ['Get the free studio on GitHub ↗', '去 GitHub 免费下载完整版 ↗'],
  formats: ['Choose the offline HTML or Windows app in the README.', '在仓库首页选择离线 HTML 或 Windows 客户端，双击打开。'],
  starHint: ['Give PromptDuet a ⭐ on GitHub (opens a new tab)', '去 GitHub 点⭐收藏 PromptDuet（新标签页打开）'],
  star: ['Enjoyed the record? Give PromptDuet a ⭐ to find it again.', '喜欢这张唱片？欢迎点⭐收藏 PromptDuet。'],
  title: ['Your AI chats,', '把 AI 对话'],
  vinyl: ['on vinyl.', '变成唱片。'],
  intro: ['Each second plays two hours of your chat activity. Hear the demo, then make your own 12-second mix.', '把一天浓缩成 12 秒，每秒对应两小时的提问节奏。先听听示例，再做一张自己的。'],
  import: ['Import chats', '导入记录'],
  draw: ['✎ Draw a record', '✎ 手绘唱片'],
  privacy: ['Processed on this device · No uploads or account', '仅在本机处理 · 无需上传或注册'],
  pair: ['Add a friend', '与朋友合奏'],
  png: ['Cover ↓', '封面 ↓'],
  wav: ['WAV ↓', '音频 ↓'],
  reset: ['Reset demo', '恢复示例'],
  demo: ['Demo mix', '示例唱片'],
  own: ['My record', '我的唱片'],
  count: ['prompts', '条提问'],
  overlap: ['overlap', '重合度'],
  play: ['Play 12s', '试听 12 秒'],
  pause: ['Pause', '暂停'],
  close: ['Close', '关闭'],
  sources: ['Choose a ChatGPT, Claude or DeepSeek export, or a Codex or Claude Code log. JSON, JSONL or ZIP, up to 32 MiB of decoded conversations.', '选择 ChatGPT、Claude、DeepSeek 导出文件或 Codex、Claude Code 日志。支持 JSON、JSONL、ZIP，解压后的对话合计不超过 32 MiB。'],
  local: ['Only timing counts are used. A successful import replaces this mix. Refresh to clear it.', '只用时段统计制作唱片。导入成功后替换当前混音，刷新即可清空。'],
  browse: ['Choose files…', '选择文件…'],
  busy: ['Reading locally…', '正在本地读取…'],
  large: ['Over 32 MiB. Choose fewer or smaller files.', '超过 32 MiB，请减少文件数量或选择较小的文件。'],
  failed: ['No readable chats. Check the format or try an extracted conversation file.', '未能读取对话，请检查格式或尝试解压后选择对话文件。'],
  caution: ['Send your code to a friend, or paste theirs below. Codes reveal daily activity patterns, including the demo if selected.', '把自己的短码发给朋友，或粘贴对方的短码。短码会透露你的作息节奏，使用示例时分享的是示例节奏。'],
  mine: ['Your code', '你的短码'],
  paste: ["Friend’s code", '朋友的短码'],
  combine: ['Mix records', '生成合奏'],
  solo: ['Play solo', '切回独奏'],
  invalid: ['Check the full PD1 code.', '请检查 PD1 短码是否完整。'],
  pressTitle: ['Draw a record', '手绘唱片'],
  pressClear: ['Clear', '清空'],
  pressPrivacy: ['Just a sketch. It won’t change your mix.', '仅在本次页面保留，不会改动主唱片。'],
  drawPair: ['Duet code', '合奏短码'],
  audioFail: ['Playback failed. Try the WAV download.', '无法播放，请尝试下载 WAV。'],
}
const t = key => labels[key][lang === 'zh' ? 1 : 0]
const demo = [6, 2, 1, 3, 10, 7, 4, 9, 5, 8, 15, 11]
let a = demo, b = null, count = 0, url
function download(href, name) {
  const link = document.createElement('a')
  link.href = href
  link.download = 'PromptDuet-' + name
  link.click()
}
function saveCanvas(canvas, name) {
  download(canvas.toDataURL('image/png'), name)
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let frame
function spin() {
  el('disc').style.transform = 'rotate(' + (reduceMotion.matches ? 0 : music.currentTime * 30) + 'deg)'
  if (!music.paused && !reduceMotion.matches) frame = requestAnimationFrame(spin)
}
function state() {
  const playing = !music.paused
  const label = t(playing ? 'pause' : 'play')
  el('play').textContent = (playing ? 'Ⅱ ' : '▶ ') + label
  el('record').setAttribute('aria-label', label)
  cancelAnimationFrame(frame)
  spin()
  el('time').value = '0:' + String(Math.floor(music.currentTime)).padStart(2, '0')
  Array.from(el('meter').children).forEach((bar, i) => bar.classList.toggle('lit', i < music.currentTime))
}
function describe() {
  el('track').textContent = a === demo ? t('demo') : t('own')
  el('reset').hidden = a === demo && !b
  el('status').textContent = [
    count && count.toLocaleString(lang) + ' ' + t('count'),
    b && Duet.overlap(a, b) + '% ' + t('overlap'),
  ].filter(Boolean).join(' · ')
  state()
}
function render() {
  music.pause()
  music.removeAttribute('src')
  music.load()
  if (url) URL.revokeObjectURL(url)
  url = null
  album(el('art'), a, b, 'All hours', b ? Duet.overlap(a, b) + '% OVERLAP' : 'SOLO MIX', a === demo, el('disc'))
  el('meter').replaceChildren(...a.map((level, i) => {
    const bar = document.createElement('i')
    bar.style.height = 12 + Math.max(level, b?.[i] || 0) * 5.8 + '%'
    return bar
  }))
  describe()
}
function recording() {
  if (!url) url = URL.createObjectURL(new Blob([Score.wav(Score.mix(a, b))], {type: 'audio/wav'}))
  return url
}
music.onplay = music.onpause = music.ontimeupdate = state
reduceMotion.onchange = state
el('play').onclick = el('record').onclick = async () => {
  if (!music.paused) return music.pause()
  if (!music.src) music.src = recording()
  try {
    await music.play()
  } catch (e) {
    if (e.name !== 'AbortError') el('status').textContent = t('audioFail')
  }
}
el('wav').onclick = () => download(recording(), 'record.wav')
el('png').onclick = () => saveCanvas(el('art'), 'cover.png')
el('reset').onclick = () => {
  a = demo
  b = null
  count = 0
  render()
}
el('pair').onclick = () => {
  el('code').value = Duet.encode(a)
  el('solo').hidden = !b
  el('friend').showModal()
}
el('friend').onclose = () => {
  el('code').value = el('other').value = el('error').textContent = ''
}
el('code').onclick = e => e.target.select()
el('mix').onsubmit = e => {
  e.preventDefault()
  try {
    b = Duet.decode(el('other').value)
  } catch {
    el('error').textContent = t('invalid')
    return
  }
  el('friend').close()
  render()
}
el('solo').onclick = () => {
  b = null
  el('friend').close()
  render()
}
let request = 0
el('choose').onclick = () => el('importRoom').showModal()
el('browse').onclick = () => el('files').click()
el('importRoom').onclose = () => {
  request++
  el('feedback').textContent = ''
  el('browse').disabled = false
}
el('files').onchange = async e => {
  const files = Array.from(e.target.files)
  e.target.value = ''
  if (!files.length) return
  const turn = ++request
  el('browse').disabled = true
  el('feedback').textContent = t('busy')
  const lib = Duet.library()
  try {
    for await (const text of ChatArchive.texts(files)) {
      if (turn !== request) return
      lib.ingest(text)
    }
    if (turn !== request || !el('importRoom').open) return
    if (!lib.months.size) throw Error('empty')
    const totals = Duet.aggregate(lib.months)
    a = Duet.quantize(totals)
    count = Duet.sum(totals)
  } catch (error) {
    if (turn === request) {
      el('feedback').textContent = t(error.message === 'large' ? 'large' : 'failed')
      el('browse').disabled = false
    }
    return
  }
  b = null
  el('importRoom').close()
  render()
}
function translate() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  el('language').textContent = lang === 'zh' ? 'EN' : '中文'
  el('githubStar').title = t('starHint')
  el('githubStar').setAttribute('aria-label', t('starHint'))
  el('fullStudio').setAttribute('aria-label', t('header'))
  document.querySelectorAll('[data-i]').forEach(node => node.textContent = t(node.dataset.i))
  document.querySelectorAll('.close').forEach(btn => btn.setAttribute('aria-label', t('close')))
  showSleeves()
  describe()
}
function route() {
  document.querySelector('dialog[open]')?.close()
  if (location.hash === '#draw') el('pressOpen').click()
  const sleeve = sleeves.find(item => '#' + item.id === location.hash)
  if (sleeve) preview(sleeve)
}
document.querySelectorAll('.repo').forEach(link => {
  link.href = repo
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
})
document.querySelectorAll('.close').forEach(btn => btn.onclick = () => btn.closest('dialog').close())
el('language').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh'
  translate()
}
installPress()
for (const room of ['studio', 'pressRoom']) {
  const section = el(room)
  const reveal = () => { section.querySelector('.nudge').hidden = false }
  section.querySelector('audio').addEventListener('ended', reveal)
  section.querySelectorAll(room === 'studio' ? '#png, #wav' : '#pressPNG, #pressWAV')
    .forEach(button => button.addEventListener('click', reveal))
}
render()
translate()
window.onhashchange = route
route()
