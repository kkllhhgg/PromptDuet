// Only coarse public attributes may cross into the artwork.
const SignalCard = ((cast, lineup) => {
  function describe(counts, { lang, theme, motion = true, activity = false, demo = false } = {}) {
    const zh = lang === 'zh'
    const { id, blocks, total } = cast.identify(counts)
    const artist = lineup.member(id, zh ? 'zh' : 'en')
    const palette =
      theme === 'paper'
        ? ['#faf3e2', '#221936', '#63359d']
        : theme === 'pool'
          ? ['#042c34', '#eefff8', '#77fbd3']
          : ['#151027', '#fffaff', artist.light]
    const levels = activity ? blocks.map((n) => Math.round((n * 4) / total)) : null
    return { zh, artist, palette, levels, motion: !!motion, demo: !!demo }
  }
  function render(counts, options) {
    const {
      artist,
      levels,
      zh,
      palette: [bg, ink, accent],
      motion,
      demo,
    } = describe(counts, options)
    const label = (demo ? (zh ? '演示 · ' : 'DEMO · ') : '') + artist.name
    const style = motion
      ? `<style>@media (prefers-reduced-motion:no-preference){
      .disc{transform-origin:126px 126px;animation:spin 14s linear infinite}
      .meter{transform-origin:center;transform-box:fill-box;animation:pulse .84s ease-in-out infinite alternate}
      @keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{to{transform:scaleY(.32)}}
    }</style>`
      : ''
    const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
    const bars = levels
      ? levels
          .map(
            (v, i) =>
              `<rect x="${270 + i * 97}" y="187" rx="4" width="84" height="8" opacity=".19"/><rect x="${270 + i * 97}" y="187" rx="4" width="${21 * v}" height="8"/><text x="${270 + i * 97}" y="218" font-size="15">${['00–06', '06–12', '12–18', '18–24'][i]}</text>`,
          )
          .join('')
      : repeat(44, (i) => {
          const h = 7 + Math.round(34 * Math.sin(i * 0.38) ** 2 * Math.cos(i * 0.11) ** 2)
          return `<rect class="meter" x="${270 + 9 * i}" y="${198 - h / 2}" width="5" height="${h}" rx="2.5" style="animation-delay:-${(i * 137) % 840}ms"/>`
        })
    return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="252" viewBox="0 0 760 252" role="img" aria-labelledby="title">
    <title id="title">PromptDuet · ${label} · ${artist.line}</title>${style}
    <rect width="760" height="252" rx="24" fill="${bg}"/>
    <g fill="${accent}"><circle cx="126" cy="126" r="107"/>
    <g class="disc"><circle cx="126" cy="126" r="103" fill="#121020"/>
    ${repeat(13, (i) => `<circle cx="126" cy="126" r="${51 + 4 * i}" stroke="${accent}" stroke-opacity=".26" fill="none"/>`)}
    <path d="M126 126L50 63Q77 29 110 29ZM126 126L202 189Q175 223 142 223Z" opacity=".25"/>
    <circle cx="126" cy="37" r="6"/></g>
    <circle cx="126" cy="126" r="47"/><path d="M111 114v10m30-10v10m-33 13q18 20 36 0" fill="none" stroke="#161321" stroke-width="6" stroke-linecap="round"/>
    <path d="M214 25q1 20 21 22-20 2-21 22-2-20-21-22 19-2 21-22"/>
    </g>
    <g font-family="system-ui,sans-serif" fill="${accent}">
    <text x="268" y="51" font-size="17" font-weight="700" letter-spacing="2">PROMPTDUET / FM ${demo ? ' · DEMO' : ''}</text>
    <text x="266" y="117" font-weight="850" font-size="52" fill="${ink}">${artist.name}</text>
    <text x="269" y="153" fill="${ink}" font-size="20">${artist.line}</text>
    ${bars}
    <path stroke="${accent}" opacity=".45" stroke-dasharray="4 6" d="M686 12V240"/>
    <text transform="translate(729 126) rotate(-90)" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="2">${zh ? '你是哪位乐手？' : 'YOUR ROLE?'}</text></g></svg>`
  }
  return { describe, render }
})(
  typeof module === 'undefined' ? Cast : require('./cast.js'),
  typeof module === 'undefined' ? Lineup : require('./lineup.js'),
)
if (typeof module !== 'undefined') module.exports = SignalCard
