// Keys already represent local civil dates. UTC arithmetic here avoids DST drift.
const RhythmCalendar = (() => {
  const iso = (date) => date.toISOString().slice(0, 10)
  function shift(day, n) {
    const d = new Date(day + 'T00:00:00Z')
    d.setUTCDate(d.getUTCDate() + n)
    return iso(d)
  }
  function monday(day) {
    const d = new Date(day + 'T00:00:00Z')
    return shift(day, -((d.getUTCDay() + 6) % 7))
  }
  function week(days, start) {
    const values = Array.from({ length: 7 }, (_, i) => days.get(shift(start, i)) ?? null)
    const total = values.reduce((a, b) => a + (b ?? 0), 0)
    return {
      start,
      end: shift(start, 6),
      values,
      total: total || null,
      active: values.filter(Boolean).length,
    }
  }
  function weeks(days) {
    return [...new Set([...days.keys()].map(monday))].sort().reverse()
  }
  function annualWindow(months, end) {
    const [y, m] = end.split('-').map(Number)
    return Array.from({ length: 12 }, (_, i) => {
      const key = iso(new Date(Date.UTC(y, m - 12 + i, 1))).slice(0, 7)
      const counts = months.get(key)
      return { key, total: counts ? counts.reduce((a, b) => a + b, 0) : null }
    })
  }
  // Fixture for the built-in demo only. Never interpolate dates for real data.
  function demoDays(sample) {
    const out = new Map()
    for (const [key, counts] of sample) {
      const n = counts.reduce((a, b) => a + b, 0)
      for (let i = 0; i < n; i++) {
        const slot = (i * 17 + Math.floor(i / 9) * 3) % 40
        const day =
          key +
          '-' +
          String(
            1 + (slot < 27 ? slot : [1, 4, 9, 13, 16, 22, 22, 23, 23, 23, 25, 25, 26][slot - 27]),
          ).padStart(2, '0')
        out.set(day, (out.get(day) ?? 0) + 1)
      }
    }
    return out
  }
  return { week, weeks, shift, monday, annualWindow, demoDays }
})()
if (typeof module !== 'undefined') module.exports = RhythmCalendar
