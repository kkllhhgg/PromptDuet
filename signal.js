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
  return { describe }
})(
  typeof module === 'undefined' ? Cast : require('./cast.js'),
  typeof module === 'undefined' ? Lineup : require('./lineup.js'),
)
if (typeof module !== 'undefined') module.exports = SignalCard
