const YearCharts = ((duet) => {
  function rank(pairs) {
    const rows = pairs
      .filter(([, n]) => n > 0)
      .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : a > b ? 1 : 0))
    let place = 0
    return rows.map(([id, count], i) => {
      if (!i || count !== rows[i - 1][1]) place = i + 1
      return { id, count, place, tie: count === rows[i - 1]?.[1] || count === rows[i + 1]?.[1] }
    })
  }
  function build(months, days, year) {
    const report = duet.yearly(months, year)
    const byDay = rank([...days].filter(([key]) => key.startsWith(year + '-')))
    return {
      year,
      total: report.total,
      active: report.active,
      month: rank(report.totals.map((n, i) => [i + 1, n])),
      hour: rank(report.counts.map((n, i) => [i * 2, n])),
      day: byDay.reduce((sum, x) => sum + x.count, 0) === report.total ? byDay : [],
    }
  }
  return { build }
})(typeof module === 'undefined' ? Duet : require('./core.js'))
if (typeof module !== 'undefined') module.exports = YearCharts
