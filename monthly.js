// Only compare adjacent calendar months. A gap does not imply zero activity.
const Monthly = ((duet, cast) => {
  function dates(months) {
    return [...months.keys()].sort().reverse()
  }
  function preferred(months, period) {
    const sorted = dates(months)
    return sorted.find((m) => m.startsWith(period)) ?? sorted[0]
  }
  function summarize(months, key) {
    const row = months.get(key)
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(key) || !row) throw Error('month')
    const counts = row.slice()
    const { id, total, peak } = cast.identify(counts)
    const peaks = counts.flatMap((v, i) => (v === peak ? [2 * i] : []))
    const previousKey = duet.previous(key)
    const past = months.get(previousKey)
    let comparison = null
    if (past) {
      const previous = cast.identify(past)
      comparison = {
        key: previousKey,
        counts: past.slice(),
        role: previous.id,
        total: previous.total,
        delta: total - previous.total,
        overlap: duet.overlap(duet.quantize(counts), duet.quantize(past)),
      }
    }
    return { key, counts, total, role: id, peaks, comparison }
  }
  return { dates, preferred, summarize }
})(
  typeof module !== 'undefined' ? require('./core.js') : Duet,
  typeof module !== 'undefined' ? require('./cast.js') : Cast,
)
if (typeof module !== 'undefined') module.exports = Monthly
