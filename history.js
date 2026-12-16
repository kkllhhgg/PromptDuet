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
  function checkDays(months, rows) {
    if (!Array.isArray(rows) || rows.length > 37000) throw Error('days')
    const days = new Map(),
      totals = new Map([...months].map(([m, counts]) => [m, counts.reduce((a, b) => a + b, 0)]))
    for (const row of rows) {
      if (!Array.isArray(row) || row.length !== 2) throw Error('day')
      const [key, n] = row
      if (
        typeof key !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(key) ||
        days.has(key) ||
        !Number.isSafeInteger(n) ||
        n <= 0 ||
        new Date(key + 'T00:00:00Z').toISOString().slice(0, 10) !== key
      )
        throw Error('day')
      const month = key.slice(0, 7)
      if (!totals.has(month) || n > totals.get(month)) throw Error('mismatch')
      totals.set(month, totals.get(month) - n)
      days.set(key, n)
    }
    if ([...totals.values()].some(Boolean)) throw Error('mismatch')
    return days
  }
  function withDays(months, days) {
    const data = JSON.parse(encode(months))
    return JSON.stringify({
      ...data,
      format: 'promptduet/daily-v2',
      days: [...checkDays(months, [...days])].sort(([a], [b]) => a.localeCompare(b)),
    })
  }
  async function restore(file) {
    if (file.size > 2 * 1024 * 1024) throw Error('size')
    const data = JSON.parse(await file.text())
    const daily = data?.format === 'promptduet/daily-v2'
    if (!daily && (data?.format !== format || file.size > maxBytes)) throw Error('format')
    if (Object.keys(data).length !== (daily ? 3 : 2)) throw Error('format')
    const months = validate(data.months)
    return { months, days: daily ? checkDays(months, data.days) : new Map() }
  }
  async function read(file) {
    if (file.size > maxBytes) throw Error('size')
    return (await restore(file)).months
  }
  // Without permanent message IDs, a shared month cannot safely be summed.
  function append(current, incoming) {
    const months = new Map(current.months)
    const added = []
    let skipped = 0
    for (const [key, row] of incoming.months) {
      if (months.has(key)) {
        skipped++
        continue
      }
      months.set(key, row.slice())
      added.push(key)
    }
    const checked = validate([...months])
    const days = new Map()
    if (current.days.size && incoming.days.size) {
      for (const [d, n] of current.days) days.set(d, n)
      for (const [d, n] of incoming.days) if (!current.months.has(d.slice(0, 7))) days.set(d, n)
      checkDays(checked, [...days])
    }
    return { months: checked, days, added: added.sort(), skipped }
  }
  return { encode, read, withDays, restore, append }
})()
if (typeof module !== 'undefined') module.exports = RhythmHistory
