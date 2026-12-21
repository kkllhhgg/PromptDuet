const test = require('node:test'),
  assert = require('node:assert/strict')
const charts = require('../charts.js')
const honors = require('../honors.js')
test('short and tied histories never invent a single peak', () => {
  const titles = (counts) =>
    honors.list(charts.build(new Map([['2026-01', counts]]), new Map(), '2026'), 'zh')
  assert.deepEqual(
    titles(bins(11)).map((x) => x.id),
    [9],
  )
  assert.equal(titles(bins(6, 6))[0].id, 4)
  for (let i = 0; i < 12; i++) {
    const values = Array(12).fill(0)
    values[i] = 12
    assert.equal(titles(values)[0].id, Math.floor(i / 3))
  }
})
test('special titles require observed coverage and inclusive thresholds', () => {
  const months = new Map(
    Array.from({ length: 12 }, (_, i) => [
      '2026-' + String(i + 1).padStart(2, '0'),
      i ? bins(2) : [11, ...Array(11).fill(1)],
    ]),
  )
  const days = new Map([
    ['2026-01-01', 11],
    ['2026-01-02', 11],
    ...[...months.keys()].slice(1).map((m) => [m + '-01', 2]),
  ])
  const chart = charts.build(months, days, '2026')
  for (const lang of ['en', 'zh'])
    assert.deepEqual(
      honors.list(chart, lang).map((x) => x.id),
      [0, 7, 5, 6, 8],
    )
})
const bins = (a, b = 0) => [a, b, ...Array(10).fill(0)]
const data = new Map([
  ['2026-12', bins(3)],
  ['2026-02', bins(2, 1)],
  ['2026-07', bins(1)],
  ['2025-10', bins(99)],
])
test('personal charts isolate years, omit gaps and rank ties 1,1,3 chronologically', () => {
  const result = charts.build(data, new Map(), '2026')
  assert.deepEqual(
    result.month.map((x) => [x.place, x.id, x.tie]),
    [
      [1, 2, true],
      [1, 12, true],
      [3, 7, false],
    ],
  )
  assert.equal(result.total, 7)
  assert.deepEqual(
    result.hour.map((x) => x.count),
    [6, 1],
  )
  assert.deepEqual(result.day, [])
  assert.throws(() => charts.build(data, new Map(), '2024'))
})
test('days must cover the year before they can compete', () => {
  const days = new Map([
    ['2026-12-03', 3],
    ['2026-02-28', 3],
    ['2025-10-01', 99],
  ])
  assert.deepEqual(charts.build(data, days, '2026').day, [])
  days.set('2026-07-01', 1)
  assert.equal(charts.build(data, days, '2026').day[0].id, '2026-02-28')
})
