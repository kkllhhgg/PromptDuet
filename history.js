// A portable library contains month labels and twelve local counts per row.
// Never serialize application state, raw messages, friend codes or identifiers.
const RhythmHistory = (() => {
  const format = 'promptduet/months-v1'
  const maxBytes = 256 * 1024
  function validate(rows) {
    if (!Array.isArray(rows) || !rows.length || rows.length > 101 * 12) throw Error('months')
    const months = new Map()
    let total = 0
    for (const pair of rows) {
      if (!Array.isArray(pair) || pair.length !== 2) throw Error('row')
      const [key, counts] = pair
      if (typeof key !== 'string' || !/^(20\d\d|2100)-(0[1-9]|1[0-2])$/.test(key) || months.has(key))
        throw Error('month')
      if (
        !Array.isArray(counts) ||
        counts.length !== 12 ||
        !counts.some(Boolean) ||
        !counts.every((n) => Number.isSafeInteger(n) && n >= 0)
      )
        throw Error('counts')
      total += counts.reduce((sum, n) => sum + n, 0)
      if (total > Number.MAX_SAFE_INTEGER / 1000) throw Error('total')
      months.set(key, [...counts])
    }
    return months
  }
  function encode(months) {
    const rows = [...validate([...months])].sort(([a], [b]) => a.localeCompare(b))
    return JSON.stringify({ format, months: rows })
  }
  async function read(file) {
    if (file.size > maxBytes) throw Error('size')
    const data = JSON.parse(await file.text())
    if (data?.format !== format || Object.keys(data).length !== 2) throw Error('format')
    return validate(data.months)
  }
  return { encode, read }
})()
if (typeof module !== 'undefined') module.exports = RhythmHistory
